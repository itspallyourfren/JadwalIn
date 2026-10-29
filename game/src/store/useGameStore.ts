// src/store/useGameStore.ts - Ironman Run State Machine & Archive Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APATHY_STREAK, BURNOUT_STREAK, PHASES } from '../data/constants'
import type {
  ActiveModalType,
  CampusEventChoice,
  CharacterId,
  GameStoreState,
  Phase,
  RunCommitmentPlan,
  TaskId,
  TechniqueId,
  TrainingRunBackup,
  TrainingSessionState,
} from '../data/types'
import { drawHand, rerollHand } from '../engine/deck'
import { calcSemesterRemainingBabak, calcMentalBurden, getChapter } from '../engine/formula'
import { createRng } from '../engine/rng'
import { resolveChapterTransitionStoryId, resolvePrologueStoryId } from '../engine/story'
import { getNextEligibleArrivalTask } from '../engine/taskSpawn'
import {
  applyAcceptArrivalTask,
  applyCampusEventChoice,
  applyDropTask,
  applyLectureAttendance,
  applyPinTask,
  applySelectTask,
  applySubmitClutch,
  applySwapPinnedSlot,
  applyTurnInTask,
  applyUnpinTask,
  sanitizePinsAndSelected,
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
import { useSettingsStore } from './useSettingsStore'

const isFastSkipEnabled = (): boolean => {
  try {
    return useSettingsStore.getState().isStoryEnabled === false
  } catch {
    return false
  }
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
  advancePhase: (tookSleepRest?: boolean, skipPhase?: boolean, didRest?: boolean) => void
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
  abandonCurrentRun: () => void
  clearArchive: () => void
  startTutorialRun: () => void
  finishTutorialRun: () => void
  quitTutorialRun: () => void
  startStoryAction: (storyId: string) => void
  dismissStoryAction: () => void
  setActiveTrainingSession: (session: TrainingSessionState | null) => void
  saveRunCommitmentPlan: (groupCode: string, plan: RunCommitmentPlan) => void
  restoreRun1Backup: (backup: TrainingRunBackup) => void
}

export const useGameStore = create<GameStoreState & GameActions>()(
  persist(
    (set, get) => ({
      currentRun: null,
      archive: { unlockedEndings: [], completedRuns: [] },
      trainingArchive: {},
      activeTrainingSession: null,
      isTutorialMode: false,
      backupRun: null,

      initRun: (characterId, seed) => {
        const runSeed = seed ?? (Date.now() ^ Math.floor(Math.random() * 0x1000000))
        const activeSession = get().activeTrainingSession
        const initialRun = {
          ...createInitialRunState(characterId, runSeed),
          trainingSession: activeSession ?? null,
        }
        set({ currentRun: initialRun })
        get().drawPhaseHand()
        const isFastSkip = isFastSkipEnabled()
        if (!isFastSkip) {
          const rng = createRng(initialRun.seed)
          const prolStoryId = resolvePrologueStoryId(characterId, rng)
          set((s) => ({
            currentRun: s.currentRun
              ? { ...s.currentRun, gameState: 'STATE_SEMESTER_INIT', activeStoryId: prolStoryId }
              : null,
          }))
        }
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

        // Exhaust SKS (TEK_24): 10% chance in Cycle 16 Malam for TA emergency (only if TA active & unfinished, disabled for Celyn)
        const isNotCelyn = run.characterId !== 'CHR-03'
        const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
        const isTaActiveAndUnfinished = taTask && taTask.status === 'ACTIVE' && taTask.progress < taTask.targetProgress
        let malamRerollCount = run.malamRerollCount ?? 0
        if (run.cycle === 16 && run.phase === 'Malam') {
          malamRerollCount = 0
          if (isNotCelyn && isTaActiveAndUnfinished && !run.exhaustPile.includes('TEK_24') && !hand.includes('TEK_24') && hand.length > 0) {
            if (rng() < 0.10) {
              const bumpedCard = hand[hand.length - 1]
              drawPile = [bumpedCard, ...drawPile]
              hand = [...hand.slice(0, hand.length - 1), 'TEK_24']
            }
          }
        }

        if (get().isTutorialMode && !hand.includes('TEK_01') && hand.length > 0) {
          hand = ['TEK_01', ...hand.slice(1)]
        }

        let activeConditions = [...(run.activeConditions ?? [])]
        let nirmalaCycleTriggered = run.nirmalaInAMoodCycleTriggered
        if (
          run.characterId === 'CHR-02' &&
          nirmalaCycleTriggered !== run.cycle &&
          rng() < 0.15
        ) {
          nirmalaCycleTriggered = run.cycle
          activeConditions = [
            ...activeConditions.filter((c) => c.key !== 'in_a_mood'),
            { key: 'in_a_mood', name: 'In A Mood (+15% Progres & Pemahaman)', durationTurns: 1 },
          ]
        }

        const { isScheduled, course } = get().isTutorialMode
          ? { isScheduled: false, course: undefined }
          : checkLectureScheduled(run.characterId, run.cycle, run.phase)
        set({
          currentRun: {
            ...run,
            hand,
            drawPile,
            discardPile,
            activeConditions,
            malamRerollCount,
            nirmalaInAMoodCycleTriggered: nirmalaCycleTriggered,
            lectureActive: isScheduled,
            scheduledLectureCourse: isScheduled ? (course ?? null) : null,
            decisionStartedAt: Date.now(),
            gameState:
              run.gameState === 'STATE_CHAPTER_TRANSITION' || run.gameState === 'STATE_SEMESTER_INIT'
                ? run.gameState
                : run.pendingEventId
                ? 'STATE_CAMPUS_EVENT'
                : 'STATE_ACTION_SELECT',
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
        get().advancePhase(tookSleepRest, skipNextPhase, true)
      },

      clearLastRestResult: () => {
        const run = get().currentRun
        if (!run) return
        set({ currentRun: { ...run, lastRestResult: null, decisionStartedAt: Date.now() } })
      },

      rerollHandAction: () => {
        const run = get().currentRun
        if (!run || run.rerollsLeft <= 0) return
        const rng = createRng(run.seed + run.cycle * 77 + run.rerollsLeft * 13)
        const handSize = getHandSizeForPhase(run.characterId, run.phase)

        // Reroll kartu di tangan secara normal (jika TEK_24 ada di tangan, ikut ter-reroll)
        let { hand, drawPile, discardPile } = rerollHand(
          run.hand,
          run.drawPile,
          run.discardPile,
          handSize,
          rng,
          run.phase
        )

        // Dynamic SKS chance in Cycle 16 Malam:
        // Reroll 1: 15%, Reroll 2+: 20%
        const isCycle16Malam = run.cycle === 16 && run.phase === 'Malam'
        const nextMalamRerollCount = isCycle16Malam ? (run.malamRerollCount ?? 0) + 1 : (run.malamRerollCount ?? 0)
        const isNotCelyn = run.characterId !== 'CHR-03'
        const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
        const isTaActiveAndUnfinished = taTask && taTask.status === 'ACTIVE' && taTask.progress < taTask.targetProgress

        if (
          isCycle16Malam &&
          isNotCelyn &&
          isTaActiveAndUnfinished &&
          !run.exhaustPile.includes('TEK_24') &&
          !hand.includes('TEK_24') &&
          hand.length > 0
        ) {
          const sksChance = nextMalamRerollCount === 1 ? 0.15 : 0.20
          const sksRng = createRng(run.seed + run.cycle * 91 + nextMalamRerollCount * 37 + run.rerollsLeft * 11)
          if (sksRng() < sksChance) {
            const bumpedCard = hand[hand.length - 1]
            drawPile = [bumpedCard, ...drawPile]
            hand = [...hand.slice(0, hand.length - 1), 'TEK_24']
          }
        }

        set({
          currentRun: {
            ...run,
            hand,
            drawPile,
            discardPile,
            rerollsLeft: run.rerollsLeft - 1,
            malamRerollCount: nextMalamRerollCount,
          },
        })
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

      advancePhase: (tookSleepRest = false, skipPhase = false, didRest = false) => {
        const run = get().currentRun
        if (!run) return
        const willTriggerSleepDebt = run.phase === 'Malam' && !tookSleepRest && !didRest && ((run.sleepDebtNights ?? 0) + 1 >= 3)
        const effectiveSkipPhase = skipPhase || willTriggerSleepDebt
        const curPhaseIdx = PHASES.indexOf(run.phase)
        const step = effectiveSkipPhase ? 2 : 1
        const targetIdx = curPhaseIdx + step
        const isNightCrossed = targetIdx >= PHASES.length
        const targetPhase = PHASES[targetIdx % PHASES.length] as Phase
        const cycleAdvance = Math.floor(targetIdx / PHASES.length)
        const nextCycle = run.cycle + cycleAdvance
        const semBabak = calcSemesterRemainingBabak(nextCycle, targetPhase)
        const updatedTasks = decrementTasksCountdown(run.activeTasks, step, semBabak)
        let updatedConditions = evaluatePhaseConditions(
          run.stats,
          targetPhase,
          updatedTasks,
          decrementConditionsCountdown(run.activeConditions, step),
          run.courseUnderstanding
        )
        if (willTriggerSleepDebt) {
          const sleepDebtCond = { key: 'sleepDebt', name: 'Sleep Debt (Terlambat Bangun: Skip Pagi)', durationTurns: 1 }
          const idx = updatedConditions.findIndex((c) => c.key === 'sleepDebt')
          if (idx >= 0) updatedConditions[idx] = sleepDebtCond
          else updatedConditions.push(sleepDebtCond)
        }
        const arrivalTask = isNightCrossed && nextCycle <= 13 ? getNextEligibleArrivalTask(updatedTasks, run.characterId, nextCycle) : null
        const eventRng = createRng(run.seed + nextCycle * 31 + PHASES.indexOf(targetPhase) * 7)
        const rolledEvent = !get().isTutorialMode && !run.pendingEventId && nextCycle <= 16 ? rollCampusEvent(nextCycle, targetPhase, eventRng) : null

        if (isNightCrossed) {
          const { nextRun, isGameOver, isClimax } = advanceNightTransition(
            run,
            updatedTasks,
            tookSleepRest || didRest,
            targetPhase,
            willTriggerSleepDebt
          )
          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected } = sanitizePinsAndSelected(
            nextRun.activeTasks,
            nextRun.pinnedTaskIds ?? run.pinnedTaskIds,
            nextRun.selectedTaskId ?? run.selectedTaskId
          )
          const isNewChapter = getChapter(nextRun.cycle) !== getChapter(run.cycle)
          const isFastSkip = isFastSkipEnabled()
          let chapterStoryId: string | null = null
          let nextGameState = nextRun.gameState

          if (!isGameOver && !isClimax && isNewChapter && nextRun.cycle <= 16 && !isFastSkip) {
            const rng = createRng(
              run.seed + nextRun.cycle * 71 + nextRun.stats.stress * 17 + nextRun.stats.joy * 13 + nextRun.stats.energy * 7
            )
            const burden = calcMentalBurden(nextRun.activeTasks, nextRun.activeConditions)
            chapterStoryId = resolveChapterTransitionStoryId(
              run.characterId,
              getChapter(run.cycle),
              nextRun.stats,
              burden,
              rng
            )
            nextGameState = 'STATE_CHAPTER_TRANSITION'
          }

          set({
            currentRun: {
              ...nextRun,
              pinnedTaskIds: cleanedPins,
              selectedTaskId: cleanedSelected,
              cycle: nextRun.cycle,
              activeConditions: updatedConditions,
              pendingTaskArrival: arrivalTask ?? nextRun.pendingTaskArrival,
              pendingEventId: rolledEvent ?? nextRun.pendingEventId,
              gameState: nextGameState,
              activeStoryId: chapterStoryId,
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
              pendingTaskArrival: run.pendingTaskArrival,
              pendingEventId: rolledEvent ?? run.pendingEventId,
            },
          })
        }
        get().drawPhaseHand()
      },

      setSelectedTaskId: (id) => {
        const run = get().currentRun
        if (run) set({ currentRun: applySelectTask(run, id) })
      },

      acceptArrivalTask: () => {
        const run = get().currentRun
        if (run) set({ currentRun: applyAcceptArrivalTask(run) })
      },

      pinTask: (taskId) => {
        const run = get().currentRun
        if (!run) return false
        const { nextRun, pinned } = applyPinTask(run, taskId)
        set({ currentRun: nextRun })
        return pinned
      },

      unpinTask: (taskId) => {
        const run = get().currentRun
        if (run) set({ currentRun: applyUnpinTask(run, taskId) })
      },

      swapPinnedSlot: (indexToReplace, newTaskId) => {
        const run = get().currentRun
        if (run) set({ currentRun: applySwapPinnedSlot(run, indexToReplace, newTaskId) })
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
        const { endingId, gpa, finalScore, summary, isVictory, gradedTasks, courseGrades } = computeRunResolution(run)
        const stateTree = get()
        const nextTrainingArchive = { ...(stateTree.trainingArchive ?? {}) }

        if (run.trainingSession?.runNumber === 1 && summary.maps15) {
          const grp = run.trainingSession.groupCode
          const existingPlan = nextTrainingArchive[grp]?.plan
          const weakest = [
            {
              k: 'initiation' as const,
              s: summary.maps15.initiation.score,
              ifC: 'Tugas baru diterima dari dosen',
              thenA: 'Langsung kerjakan minimal 1 babak di hari yang sama',
            },
            {
              k: 'timeManagement' as const,
              s: summary.maps15.timeManagement.score,
              ifC: 'Beban pikiran mendekati batas aman (>= 6)',
              thenA: 'Pecah tugas dengan Task Chunking atau susun prioritas',
            },
            {
              k: 'focusPersistence' as const,
              s: summary.maps15.focusPersistence.score,
              ifC: 'Muncul ajakan nongkrong atau dilema kampus mendadak',
              thenA: 'Pasang kartu komitmen/perisai fokus dan tolak jalan pintas merugikan',
            },
          ].sort((a, b) => a.s - b.s)[0]

          const defaultPlan: RunCommitmentPlan = existingPlan ?? {
            focusDimension: weakest.k,
            ifCondition: weakest.ifC,
            thenAction: weakest.thenA,
            committedCardIds: ['TEK_31', 'TEK_02', 'TEK_01'],
          }

          summary.commitmentPlan = defaultPlan
          nextTrainingArchive[grp] = {
            groupCode: grp,
            characterId: run.characterId,
            endingId,
            finalGpa: gpa,
            finalScore,
            finalStress: run.stats.stress,
            completedTasksCount: summary.completedTasksCount,
            initiationScore: summary.maps15.initiation.score,
            timeScore: summary.maps15.timeManagement.score,
            focusScore: summary.maps15.focusPersistence.score,
            overallScore: summary.maps15.overallSelfRegulation,
            archetypeShortCode: summary.maps15.archetype.shortCode,
            indicators: summary.maps15.indicators,
            plan: defaultPlan,
          }
        }

        set({
          currentRun: {
            ...run,
            activeTasks: gradedTasks,
            finalEndingId: endingId,
            finalGpa: gpa,
            finalScore,
            courseGrades,
            gameState: isVictory ? 'STATE_RUN_COMPLETE' : 'STATE_GAME_OVER',
          },
          archive: {
            unlockedEndings: Array.from(new Set([...stateTree.archive.unlockedEndings, endingId])),
            completedRuns: [summary, ...stateTree.archive.completedRuns],
          },
          trainingArchive: nextTrainingArchive,
        })
      },

      setActiveTrainingSession: (session) => set({ activeTrainingSession: session }),

      saveRunCommitmentPlan: (groupCode, plan) => {
        const stateTree = get()
        const cleanGroup = groupCode.trim().toUpperCase() || '01'
        const existingBackup = stateTree.trainingArchive?.[cleanGroup]
        const nextTrainingArchive = { ...(stateTree.trainingArchive ?? {}) }
        if (existingBackup) {
          nextTrainingArchive[cleanGroup] = { ...existingBackup, groupCode: cleanGroup, plan }
        } else {
          const latest = stateTree.archive.completedRuns[0]
          if (latest?.maps15) {
            nextTrainingArchive[cleanGroup] = {
              groupCode: cleanGroup,
              characterId: latest.characterId,
              endingId: latest.endingId,
              finalGpa: latest.finalGpa,
              finalScore: latest.finalScore,
              finalStress: latest.finalStress ?? 5,
              completedTasksCount: latest.completedTasksCount,
              initiationScore: latest.maps15.initiation.score,
              timeScore: latest.maps15.timeManagement.score,
              focusScore: latest.maps15.focusPersistence.score,
              overallScore: latest.maps15.overallSelfRegulation,
              archetypeShortCode: latest.maps15.archetype.shortCode,
              indicators: latest.maps15.indicators,
              plan,
            }
          }
        }
        const nextCompletedRuns = stateTree.archive.completedRuns.map((r, idx) =>
          idx === 0 ? { ...r, commitmentPlan: plan } : r
        )
        set({
          trainingArchive: nextTrainingArchive,
          archive: {
            ...stateTree.archive,
            completedRuns: nextCompletedRuns,
          },
        })
      },

      restoreRun1Backup: (backup) => {
        const stateTree = get()
        set({
          trainingArchive: {
            ...(stateTree.trainingArchive ?? {}),
            [backup.groupCode]: backup,
          },
        })
      },

      startStoryAction: (storyId: string) => {
        const run = get().currentRun
        if (!run) return
        set({
          currentRun: {
            ...run,
            activeStoryId: storyId,
            gameState: 'STATE_CHAPTER_TRANSITION',
          },
        })
      },

      dismissStoryAction: () => {
        const run = get().currentRun
        if (!run) return
        set({
          currentRun: {
            ...run,
            activeStoryId: null,
            gameState: run.pendingEventId ? 'STATE_CAMPUS_EVENT' : 'STATE_ACTION_SELECT',
            decisionStartedAt: Date.now(),
          },
        })
      },

      quitToMainMenu: () => {
        if (get().isTutorialMode) {
          set(finishTutorialState(get()))
        } else {
          const stateTree = get()
          const run = stateTree.currentRun
          if (run && (run.gameState === 'STATE_RUN_COMPLETE' || run.gameState === 'STATE_GAME_OVER')) {
            const activeSess = stateTree.activeTrainingSession
            const nextSession =
              activeSess && activeSess.runNumber === 1
                ? {
                    code: `JI-${activeSess.groupCode}-2`,
                    groupCode: activeSess.groupCode,
                    runNumber: 2 as const,
                  }
                : activeSess
            set({ currentRun: null, activeTrainingSession: nextSession })
          }
        }
      },

      abandonCurrentRun: () => set({ currentRun: null }),

      clearArchive: () => set({ archive: { unlockedEndings: [], completedRuns: [] }, trainingArchive: {} }),
      startTutorialRun: () => set(startTutorialState(get())),
      finishTutorialRun: () => set(finishTutorialState(get())),
      quitTutorialRun: () => set(finishTutorialState(get())),
    }),
    {
      name: 'jadwalin-run',
      version: 2,
      migrate: (persistedState: unknown) => {
        const s = (persistedState as Partial<GameStoreState>) ?? {}
        return {
          currentRun: s.currentRun ?? null,
          archive: s.archive ?? { unlockedEndings: [], completedRuns: [] },
          trainingArchive: s.trainingArchive ?? {},
          activeTrainingSession: s.activeTrainingSession ?? null,
        }
      },
      partialize: (state) => ({
        currentRun: state.isTutorialMode ? state.backupRun : state.currentRun,
        archive: state.archive,
        trainingArchive: state.trainingArchive,
        activeTrainingSession: state.activeTrainingSession,
      }),
    }
  )
)
