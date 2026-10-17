// src/store/useGameStore.ts - Ironman Run State Machine & Archive Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APATHY_STREAK, BURNOUT_STREAK, PHASES } from '../data/constants'
import type { ActiveModalType, CampusEventChoice, CharacterId, GameStoreState, Phase, TaskId, TaskRunState, TechniqueId } from '../data/types'
import { drawHand, rerollHand } from '../engine/deck'
import { calcSemesterRemainingBabak } from '../engine/formula'
import { createRng } from '../engine/rng'
import { getNextEligibleArrivalTask } from '../engine/taskSpawn'
import {
  applyAcceptArrivalTask,
  applyCampusEventChoice,
  applyDropTask,
  applyLectureAttendance,
  applySubmitClutch,
  applyTurnInTask,
} from './gameActionsHelper'
import { createInitialRunState } from './gameInit'
import { advanceNightTransition } from './gameNight'
import { rollCampusEvent } from '../engine/campusEvent'
import {
  applyRestToRun,
  applyTechniqueToRun,
  checkLectureScheduled,
  decrementConditionsCountdown,
  decrementTasksCountdown,
  evaluatePhaseConditions,
  getHandSizeForPhase,
} from './gameTurn'
import { computeRunResolution } from './runResolution'
import { finishTutorialState, startTutorialState } from './gameTutorial'

const sanitizePinsAndSelected = (tasks: TaskRunState[], pinnedIds: TaskId[] = [], selectedId: TaskId | null) => {
  const activeIds = new Set(tasks.filter((t) => t.status === 'ACTIVE').map((t) => t.id))
  const cleanedPins = pinnedIds.filter((id) => activeIds.has(id))
  let cleanedSelected = selectedId
  if (cleanedSelected && !activeIds.has(cleanedSelected)) {
    cleanedSelected = cleanedPins[0] ?? tasks.find((t) => t.status === 'ACTIVE')?.id ?? null
  }
  return { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected }
}

export type GameActions = {
  initRun: (characterId: CharacterId, seed?: number) => void
  drawPhaseHand: () => void
  executePlayCard: (techniqueId: TechniqueId, targetTaskId?: TaskId) => void
  executeQuickRest: () => void
  clearLastRestResult: () => void
  rerollHandAction: () => void
  handleLectureAction: (attended: boolean) => void
  resolveCampusEvent: (choice: CampusEventChoice, eventTitle: string) => void
  advancePhase: (tookSleepRest?: boolean, skipPhase?: boolean) => void
  submitClutchFinalProject: () => void
  turnInTask: (taskId: TaskId) => void
  dropTask: (taskId: TaskId) => void
  setSelectedTaskId: (taskId: TaskId | null) => void
  acceptArrivalTask: () => void
  pinTask: (taskId: TaskId) => boolean
  unpinTask: (taskId: TaskId) => void
  swapPinnedSlot: (indexToReplace: number, newTaskId: TaskId) => void
  setPendingPinSwapTaskId: (taskId: TaskId | null) => void
  pushModal: (modal: ActiveModalType) => void
  popModal: () => void
  resolveFinalRun: () => void
  quitToMainMenu: () => void
  clearArchive: () => void
  startTutorialRun: () => void
  finishTutorialRun: () => void
  quitTutorialRun: () => void
}

export const useGameStore = create<GameStoreState & GameActions>()(
  persist(
    (set, get) => ({
      currentRun: null,
      archive: { unlockedEndings: [], completedRuns: [] },
      isTutorialMode: false,
      backupRun: null,

      initRun: (characterId, seed) => {
        set({ currentRun: createInitialRunState(characterId, seed) })
        get().drawPhaseHand()
      },

      drawPhaseHand: () => {
        const run = get().currentRun
        if (!run) return
        const phaseIdx = PHASES.indexOf(run.phase)
        const rng = createRng(run.seed + run.cycle * 100 + phaseIdx * 19 + run.hand.length * 7 + run.discardPile.length)
        const handSize = getHandSizeForPhase(run.characterId, run.phase)
        const cleanDiscard = [...run.discardPile, ...run.hand.filter((id) => id !== 'TEK_24')]
        let { hand, drawPile, discardPile } = drawHand(run.drawPile, cleanDiscard, handSize, rng, run.phase)

        // Seinfeld Strategy (TEK_05): 100% chance to appear in hand if streak is active
        if (run.activeConditions?.some((c) => c.key === 'seinfeld_streak') && !hand.includes('TEK_05') && hand.length > 0) {
          const drawIdx = drawPile.indexOf('TEK_05')
          const discardIdx = discardPile.indexOf('TEK_05')
          const replacedCard = hand[hand.length - 1]
          if (drawIdx !== -1) {
            drawPile = [...drawPile.slice(0, drawIdx), replacedCard, ...drawPile.slice(drawIdx + 1)]
            hand = [...hand.slice(0, hand.length - 1), 'TEK_05']
          } else if (discardIdx !== -1) {
            discardPile = [...discardPile.slice(0, discardIdx), replacedCard, ...discardPile.slice(discardIdx + 1)]
            hand = [...hand.slice(0, hand.length - 1), 'TEK_05']
          }
        }

        // Exhaust SKS (TEK_24): 25% chance in Cycle 14-16 for TA emergency (only if TA active & unfinished)
        const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
        const isTaActiveAndUnfinished = taTask && taTask.status === 'ACTIVE' && taTask.progress < taTask.targetProgress
        if (run.cycle >= 14 && run.cycle <= 16 && isTaActiveAndUnfinished && !run.exhaustPile.includes('TEK_24') && !hand.includes('TEK_24') && hand.length > 0) {
          if (rng() < 0.25) {
            const bumpedCard = hand[hand.length - 1]
            drawPile = [bumpedCard, ...drawPile]
            hand = [...hand.slice(0, hand.length - 1), 'TEK_24']
          }
        }

        const { isScheduled } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
        set({
          currentRun: {
            ...run,
            hand,
            drawPile,
            discardPile,
            lectureActive: isScheduled,
            gameState: run.pendingEventId ? 'STATE_CAMPUS_EVENT' : 'STATE_ACTION_SELECT',
          },
        })
      },

      executePlayCard: (techniqueId, targetTaskId) => {
        const run = get().currentRun
        if (!run) return
        const { nextRun, skipNextPhase } = applyTechniqueToRun(run, techniqueId, targetTaskId ?? run.selectedTaskId)
        set({ currentRun: nextRun })
        get().advancePhase(false, skipNextPhase)
      },

      executeQuickRest: () => {
        const run = get().currentRun
        if (!run) return
        const { nextRun, tookSleepRest, skipNextPhase } = applyRestToRun(run)
        set({ currentRun: nextRun })
        get().advancePhase(tookSleepRest, skipNextPhase)
      },

      clearLastRestResult: () => {
        const run = get().currentRun
        if (!run) return
        set({ currentRun: { ...run, lastRestResult: null } })
      },

      rerollHandAction: () => {
        const run = get().currentRun
        if (!run || run.rerollsLeft <= 0) return
        const rng = createRng(run.seed + run.cycle * 77 + run.rerollsLeft * 13)
        const handSize = getHandSizeForPhase(run.characterId, run.phase)
        const cleanHand = run.hand.filter((id) => id !== 'TEK_24')
        const { hand, drawPile, discardPile } = rerollHand(cleanHand, run.drawPile, run.discardPile, handSize, rng, run.phase)
        set({ currentRun: { ...run, hand, drawPile, discardPile, rerollsLeft: run.rerollsLeft - 1 } })
      },

      resolveCampusEvent: (choice, eventTitle) => {
        const run = get().currentRun
        if (!run) return
        set({ currentRun: applyCampusEventChoice(run, choice, eventTitle) })
      },

      handleLectureAction: (attended) => {
        const run = get().currentRun
        if (!run) return
        const { nextRun, isGameOver } = applyLectureAttendance(run, attended)
        set({ currentRun: nextRun })
        if (isGameOver) {
          get().resolveFinalRun()
        } else {
          get().advancePhase()
        }
      },

      advancePhase: (tookSleepRest = false, skipPhase = false) => {
        const run = get().currentRun
        if (!run) return
        const curPhaseIdx = PHASES.indexOf(run.phase)
        const step = skipPhase ? 2 : 1
        const targetIdx = curPhaseIdx + step
        const isNightCrossed = targetIdx >= PHASES.length
        const targetPhase = PHASES[targetIdx % PHASES.length] as Phase
        const cycleAdvance = Math.floor(targetIdx / PHASES.length)
        const nextCycle = run.cycle + cycleAdvance
        const semBabak = calcSemesterRemainingBabak(nextCycle, targetPhase)
        const updatedTasks = decrementTasksCountdown(run.activeTasks, step, semBabak)
        const updatedConditions = evaluatePhaseConditions(
          run.stats,
          targetPhase,
          updatedTasks,
          decrementConditionsCountdown(run.activeConditions, step)
        )
        const arrivalTask = isNightCrossed && nextCycle <= 13 ? getNextEligibleArrivalTask(updatedTasks, run.characterId, nextCycle) : null
        const eventRng = createRng(run.seed + nextCycle * 31 + PHASES.indexOf(targetPhase) * 7)
        const rolledEvent = !run.pendingEventId && nextCycle <= 16 ? rollCampusEvent(nextCycle, targetPhase, eventRng) : null

        if (isNightCrossed) {
          const { nextRun, isGameOver, isClimax } = advanceNightTransition(run, updatedTasks, tookSleepRest, targetPhase)
          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected } = sanitizePinsAndSelected(
            nextRun.activeTasks,
            nextRun.pinnedTaskIds ?? run.pinnedTaskIds,
            nextRun.selectedTaskId ?? run.selectedTaskId
          )
          set({
            currentRun: {
              ...nextRun,
              pinnedTaskIds: cleanedPins,
              selectedTaskId: cleanedSelected,
              cycle: nextRun.cycle,
              activeConditions: updatedConditions,
              pendingTaskArrival: arrivalTask ?? nextRun.pendingTaskArrival,
              pendingEventId: rolledEvent ?? nextRun.pendingEventId,
            },
          })
          if (isGameOver || isClimax) {
            get().resolveFinalRun()
            return
          }
        } else {
          const hasPremortem = updatedConditions?.some((c) => c.key === 'buff_premortem')
          const burnoutStreak = (run.stats.stress >= 10 && !hasPremortem) ? run.burnoutStreak + 1 : 0
          const apathyStreak = run.stats.joy === 0 ? run.apathyStreak + 1 : 0

          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected } = sanitizePinsAndSelected(
            updatedTasks,
            run.pinnedTaskIds,
            run.selectedTaskId
          )

          if (burnoutStreak >= BURNOUT_STREAK) {
            set({
              currentRun: {
                ...run,
                phase: targetPhase,
                activeTasks: updatedTasks,
                pinnedTaskIds: cleanedPins,
                selectedTaskId: cleanedSelected,
                activeConditions: updatedConditions,
                burnoutStreak,
                gameState: 'STATE_GAME_OVER',
                finalEndingId: 'END_07',
              },
            })
            get().resolveFinalRun()
            return
          }

          if (apathyStreak >= APATHY_STREAK) {
            set({
              currentRun: {
                ...run,
                phase: targetPhase,
                activeTasks: updatedTasks,
                pinnedTaskIds: cleanedPins,
                selectedTaskId: cleanedSelected,
                activeConditions: updatedConditions,
                apathyStreak,
                gameState: 'STATE_GAME_OVER',
                finalEndingId: 'END_08',
              },
            })
            get().resolveFinalRun()
            return
          }

          set({
            currentRun: {
              ...run,
              phase: targetPhase,
              activeTasks: updatedTasks,
              pinnedTaskIds: cleanedPins,
              selectedTaskId: cleanedSelected,
              activeConditions: updatedConditions,
              burnoutStreak,
              apathyStreak,
              // Transisi intra-day (Pagi -> Siang -> Sore) TIDAK memunculkan tugas baru
              pendingTaskArrival: run.pendingTaskArrival,
              pendingEventId: rolledEvent ?? run.pendingEventId,
            },
          })
        }
        get().drawPhaseHand()
      },

      setSelectedTaskId: (id) => {
        const run = get().currentRun
        if (!run) return
        if (!id) {
          set({ currentRun: { ...run, selectedTaskId: null } })
          return
        }

        const targetTask = run.activeTasks.find((t) => t.id === id)
        // Hanya tugas yang berstatus ACTIVE yang dapat dijadikan target aktif
        if (!targetTask || targetTask.status !== 'ACTIVE') {
          return
        }

        // Rule: Tugas yang aktif/target harus dipin ke meja belajar
        const { pinnedTaskIds: currentPins } = sanitizePinsAndSelected(run.activeTasks, run.pinnedTaskIds, run.selectedTaskId)
        if (currentPins.includes(id)) {
          set({
            currentRun: {
              ...run,
              pinnedTaskIds: currentPins,
              selectedTaskId: id,
            },
          })
          return
        }

        // Auto-pin active task jika belum tersemat
        let nextPins: TaskId[]
        if (currentPins.length < 3) {
          nextPins = [...currentPins, id]
        } else {
          // Gantikan slot selain target sebelumnya, default slot ke-3 (index 2)
          const replaceIdx = currentPins.findIndex((pid) => pid !== run.selectedTaskId)
          const slotToSwap = replaceIdx >= 0 ? replaceIdx : 2
          nextPins = [...currentPins]
          nextPins[slotToSwap] = id
        }

        set({
          currentRun: {
            ...run,
            selectedTaskId: id,
            pinnedTaskIds: nextPins.slice(0, 3),
          },
        })
      },

      acceptArrivalTask: () => {
        const run = get().currentRun
        if (!run) return
        set({ currentRun: applyAcceptArrivalTask(run) })
      },

      pinTask: (taskId) => {
        const run = get().currentRun
        if (!run) return false
        const targetTask = run.activeTasks.find((t) => t.id === taskId)
        // Hanya tugas berstatus ACTIVE yang dapat disematkan ke meja belajar
        if (!targetTask || targetTask.status !== 'ACTIVE') {
          return false
        }

        const { pinnedTaskIds: currentPins } = sanitizePinsAndSelected(run.activeTasks, run.pinnedTaskIds, run.selectedTaskId)
        if (currentPins.includes(taskId)) return true
        if (currentPins.length < 3) {
          const nextSelected = run.selectedTaskId && currentPins.includes(run.selectedTaskId) ? run.selectedTaskId : taskId
          set({
            currentRun: {
              ...run,
              pinnedTaskIds: [...currentPins, taskId],
              selectedTaskId: nextSelected,
            },
          })
          return true
        }
        set({
          currentRun: {
            ...run,
            pinnedTaskIds: currentPins,
            pendingPinSwapTaskId: taskId,
            modalQueue: [...(run.modalQueue ?? []).filter((m) => m !== 'PIN_REPLACE'), 'PIN_REPLACE'],
          },
        })
        return false
      },

      unpinTask: (taskId) => {
        const run = get().currentRun
        if (!run) return
        const remainingPins = (run.pinnedTaskIds ?? []).filter((id) => id !== taskId)
        let nextSelectedId = run.selectedTaskId

        // Jika tugas yang dilepas pin adalah tugas aktif, target aktif dialihkan ke pin lain yang tersisa
        if (run.selectedTaskId === taskId) {
          nextSelectedId = remainingPins.length > 0 ? remainingPins[0] : null
        }

        set({
          currentRun: {
            ...run,
            pinnedTaskIds: remainingPins,
            selectedTaskId: nextSelectedId,
          },
        })
      },

      swapPinnedSlot: (indexToReplace, newTaskId) => {
        const run = get().currentRun
        if (!run) return
        const targetTask = run.activeTasks.find((t) => t.id === newTaskId)
        if (!targetTask || targetTask.status !== 'ACTIVE') {
          return
        }

        const { pinnedTaskIds: currentPins } = sanitizePinsAndSelected(run.activeTasks, run.pinnedTaskIds, run.selectedTaskId)
        const nextPins = [...currentPins]
        if (indexToReplace >= 0 && indexToReplace < 3) {
          nextPins[indexToReplace] = newTaskId
        } else {
          nextPins.push(newTaskId)
        }
        set({
          currentRun: {
            ...run,
            pinnedTaskIds: nextPins.slice(0, 3),
            selectedTaskId: newTaskId,
            pendingPinSwapTaskId: null,
            modalQueue: (run.modalQueue ?? []).filter((m) => m !== 'PIN_REPLACE'),
          },
        })
      },

      setPendingPinSwapTaskId: (taskId) => {
        const run = get().currentRun
        if (run) set({ currentRun: { ...run, pendingPinSwapTaskId: taskId } })
      },

      pushModal: (modal) => {
        const run = get().currentRun
        if (!run || modal === 'NONE') return
        const queue = run.modalQueue ?? []
        if (!queue.includes(modal)) set({ currentRun: { ...run, modalQueue: [...queue, modal] } })
      },

      popModal: () => {
        const run = get().currentRun
        if (run) set({ currentRun: { ...run, modalQueue: (run.modalQueue ?? []).slice(1) } })
      },

      submitClutchFinalProject: () => {
        const run = get().currentRun
        if (run) set({ currentRun: applySubmitClutch(run) })
      },

      turnInTask: (taskId) => {
        const run = get().currentRun
        if (run) set({ currentRun: applyTurnInTask(run, taskId) })
      },

      dropTask: (taskId) => {
        const run = get().currentRun
        if (run) set({ currentRun: applyDropTask(run, taskId) })
      },

      resolveFinalRun: () => {
        const run = get().currentRun
        if (!run) return
        const { endingId, gpa, finalScore, summary, isVictory, gradedTasks } = computeRunResolution(run)
        const stateTree = get()
        set({
          currentRun: {
            ...run,
            activeTasks: gradedTasks,
            finalEndingId: endingId,
            finalGpa: gpa,
            finalScore,
            gameState: isVictory ? 'STATE_RUN_COMPLETE' : 'STATE_GAME_OVER',
          },
          archive: {
            unlockedEndings: Array.from(new Set([...stateTree.archive.unlockedEndings, endingId])),
            completedRuns: [summary, ...stateTree.archive.completedRuns],
          },
        })
      },

      quitToMainMenu: () => {
        if (get().isTutorialMode) set(finishTutorialState(get()))
        else set({ currentRun: null })
      },

      clearArchive: () => set({ archive: { unlockedEndings: [], completedRuns: [] } }),
      startTutorialRun: () => set(startTutorialState(get())),
      finishTutorialRun: () => set(finishTutorialState(get())),
      quitTutorialRun: () => set(finishTutorialState(get())),
    }),
    {
      name: 'jadwalin-run',
      partialize: (state) => ({
        currentRun: state.isTutorialMode ? state.backupRun : state.currentRun,
        archive: state.archive,
      }),
    }
  )
)
