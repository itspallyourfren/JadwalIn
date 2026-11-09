// src/store/useGameStore.ts - Ironman Run State Machine & Archive Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APATHY_STREAK, PHASES } from '../data/constants'
import type {
  ActiveModalType, CampusEventChoice, CharacterId, GameStoreState,
  Phase, RunCommitmentPlan, TaskId, TechniqueId, TrainingRunBackup, TrainingSessionState,
} from '../data/types'
import { drawHand, rerollHand } from '../engine/deck'
import { calcSemesterRemainingBabak, calcMentalBurden, checkBurnoutTrigger, clampStat, getChapter } from '../engine/formula'
import { clampCourseUnderstanding, isRasheedEventImmune, rollDevilEffect, applyNindyaStudioClamps } from '../engine/expertMechanics'
import { getTechniqueData } from '../engine/technique'
import { createRng } from '../engine/rng'
import { resolveChapterTransitionStoryId, resolvePrologueStoryId } from '../engine/story'
import { getNextEligibleArrivalTask } from '../engine/taskSpawn'
import {
  applyAcceptArrivalTask, applyCampusEventChoice, applyDropTask, applyLectureAttendance,
  applyPinTask, applySelectTask, applySubmitClutch, applySwapPinnedSlot, applyTurnInTask,
  applyUnpinTask, checkForcedLectureSkip, sanitizePinsAndSelected,
} from './gameActionsHelper'
import { createInitialRunState } from './gameInit'
import { advanceNightTransition } from './gameNight'
import { rollCampusEvent } from '../engine/campusEvent'
import {
  applyRestToRun, applyTechniqueToRun, checkLectureScheduled,
  decrementConditionsCountdown, decrementTasksCountdown, evaluatePhaseConditions, getHandSizeForPhase,
} from './gameTurn'
import { computeRunResolution } from './runResolution'
import { finishTutorialState, startTutorialState } from './gameTutorial'
import { useSettingsStore } from './useSettingsStore'
import type { ExpertActions } from './expertActionsHelper'
import * as expert from './expertActionsHelper'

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
  executePlayCard: (techniqueId: TechniqueId, targetTaskId?: TaskId, handIndex?: number) => void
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
  lockGroupCharacter: (groupCode: string, characterId: CharacterId) => void
  unlockGroupCharacterByFacilitator: (groupCode: string) => void
  saveRunCommitmentPlan: (groupCode: string, plan: RunCommitmentPlan) => void
  restoreRun1Backup: (backup: TrainingRunBackup) => void
} & ExpertActions

export const useGameStore = create<GameStoreState & GameActions>()(
  persist(
    (set, get) => ({
      currentRun: null,
      archive: { unlockedEndings: [], completedRuns: [] },
      trainingArchive: {},
      groupCharacterLocks: {},
      activeTrainingSession: null,
      trainingSessionState: { isActive: false },
      isTutorialMode: false,
      backupRun: null,

      ...expert.createExpertActions(set, get),

      initRun: (characterId, seed) => {
        const runSeed = seed ?? (Date.now() ^ Math.floor(Math.random() * 0x1000000))
        const activeSession = get().activeTrainingSession
        const initialRun = {
          ...createInitialRunState(characterId, runSeed),
          trainingSession: activeSession ?? null,
        }
        set({ currentRun: initialRun })
        get().drawPhaseHand()
        if (!isFastSkipEnabled()) {
          const rng = createRng(initialRun.seed)
          const prolStoryId = resolvePrologueStoryId(characterId, rng)
          set((s) => ({
            currentRun: s.currentRun ? { ...s.currentRun, gameState: 'STATE_SEMESTER_INIT', activeStoryId: prolStoryId } : null,
          }))
        }
      },

      drawPhaseHand: () => {
        const run = get().currentRun
        if (!run) return

        // Nindya CHR-11 Studio Charrette:
        if (run.characterId === 'CHR-11' && run.isStudioCharrette) {
          if (run.phase !== 'Pagi') {
            // Babak Siang, Sore, Malam: TIDAK draw kartu baru, pertahankan 5 kartu terpilih!
            return
          }
          // Pagi: Draw 5 kartu unik dari deck
          const rng = createRng(run.seed + run.cycle * 100 + 42)
          const uniqueDeck = Array.from(new Set(run.deck || []))
          const shuffled = [...uniqueDeck]
          for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(rng() * (i + 1))
            const temp = shuffled[i]
            shuffled[i] = shuffled[j]
            shuffled[j] = temp
          }
          const studioHand = shuffled.slice(0, 5)
          const studioDrawPile = shuffled.slice(5)
          set({
            currentRun: {
              ...run,
              hand: studioHand,
              drawPile: studioDrawPile,
              discardPile: [],
              rerollsLeft: 0,
              stats: applyNindyaStudioClamps(run.stats),
            },
          })
          return
        }

        const phaseIdx = PHASES.indexOf(run.phase)
        const rng = createRng(run.seed + run.cycle * 100 + phaseIdx * 19 + run.hand.length * 7 + run.discardPile.length)
        const handSize = getHandSizeForPhase(run.characterId, run.phase, run)
        const isRendra = run.characterId === 'CHR-09'
        const isCourtActive = isRendra && (run.isTheCourt || (run.courtCards && run.courtCards.length > 0))

        const handToDiscard = isCourtActive
          ? []
          : run.hand.filter((id) => !['TEK_24', 'TEK_36', 'TEK_37'].includes(id))

        let cleanDiscard = [
          ...run.discardPile.filter((id) => !['TEK_24', 'TEK_36', 'TEK_37'].includes(id)),
          ...handToDiscard,
        ]
        let cleanDrawPile = run.drawPile.filter((id) => !['TEK_24', 'TEK_36', 'TEK_37'].includes(id))

        if (isRendra) {
          let devilSeen = false
          cleanDiscard = cleanDiscard.filter((id) => {
            if (id === 'TEK_38') {
              if (devilSeen) return false
              devilSeen = true
              return true
            }
            return true
          })
          cleanDrawPile = cleanDrawPile.filter((id) => {
            if (id === 'TEK_38') {
              if (devilSeen) return false
              devilSeen = true
              return true
            }
            return true
          })
        }

        const currentTotal = cleanDrawPile.length + cleanDiscard.length
        if (currentTotal < handSize && run.deck && run.deck.length > 0) {
          const allDeck = [...run.deck]
          const currentDeck = [...cleanDrawPile, ...cleanDiscard]
          for (const c of allDeck) {
            const countInCurrent = currentDeck.filter((x) => x === c).length
            const countInDeck = allDeck.filter((x) => x === c).length
            if (countInCurrent < countInDeck) {
              cleanDiscard.push(c)
              currentDeck.push(c)
            }
          }
        }

        let { hand, drawPile, discardPile } = drawHand(cleanDrawPile, cleanDiscard, handSize, rng, run.phase)

        if (isCourtActive) {
          discardPile = [...discardPile, ...hand.filter((id) => id !== 'TEK_38')]
        }

        const modified = expert.expertModifyDrawnHand(run, hand, rng, false)
        hand = modified.hand
        const disguise = modified.disguise

        // Seinfeld Strategy (TEK_05): 100% chance to appear in hand if streak is active
        if (run.activeConditions?.some((c) => c.key === 'seinfeld_streak') && !hand.includes('TEK_05') && hand.length > 0) {
          const drawIdx = drawPile.indexOf('TEK_05')
          const discardIdx = discardPile.indexOf('TEK_05')
          const replaceCandidateIdx = hand.findIndex((id) => id !== 'TEK_36' && id !== 'TEK_37')
          const replaceIdx = replaceCandidateIdx !== -1 ? replaceCandidateIdx : hand.length - 1
          const replacedCard = hand[replaceIdx]
          if (drawIdx !== -1) {
            drawPile = [...drawPile.slice(0, drawIdx), replacedCard, ...drawPile.slice(drawIdx + 1)]
            hand = [...hand.slice(0, replaceIdx), 'TEK_05', ...hand.slice(replaceIdx + 1)]
          } else if (discardIdx !== -1) {
            discardPile = [...discardPile.slice(0, discardIdx), replacedCard, ...discardPile.slice(discardIdx + 1)]
            hand = [...hand.slice(0, replaceIdx), 'TEK_05', ...hand.slice(replaceIdx + 1)]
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
              const replaceCandidateIdx = hand.findIndex((id) => id !== 'TEK_36' && id !== 'TEK_37')
              const replaceIdx = replaceCandidateIdx !== -1 ? replaceCandidateIdx : hand.length - 1
              const replacedCard = hand[replaceIdx]
              drawPile = [replacedCard, ...drawPile]
              hand = [...hand.slice(0, replaceIdx), 'TEK_24', ...hand.slice(replaceIdx + 1)]
            }
          }
        }

        if (get().isTutorialMode && !hand.includes('TEK_01') && hand.length > 0) {
          hand = ['TEK_01', ...hand.slice(1)]
        }

        // Invariant guard for CHR-07 Bhumi: hand must NEVER exceed standard handSize unless TEK_36 (Adapt) is present
        if (run.characterId === 'CHR-07') {
          if (!hand.includes('TEK_36') && hand.length > handSize) {
            const excess = hand.slice(handSize)
            hand = hand.slice(0, handSize)
            discardPile = [...discardPile, ...excess]
          }
        }

        let activeConditions = [...(run.activeConditions ?? [])]
        let nirmalaCycleTriggered = run.nirmalaInAMoodCycleTriggered
        if (run.characterId === 'CHR-02' && nirmalaCycleTriggered !== run.cycle && rng() < 0.15) {
          nirmalaCycleTriggered = run.cycle
          activeConditions = [
            ...activeConditions.filter((c) => c.key !== 'in_a_mood'),
            { key: 'in_a_mood', name: 'In A Mood (+15% Progres & Pemahaman)', durationTurns: 1 },
          ]
        }

        const forcedLectureCheck = checkForcedLectureSkip(run, get().isTutorialMode)
        if (forcedLectureCheck.isForcedSkip) {
          set({ currentRun: forcedLectureCheck.nextRun })
          if (forcedLectureCheck.isGameOver) get().resolveFinalRun()
          else get().advancePhase()
          return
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
            devilDisguise: disguise,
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

      executePlayCard: (techniqueId, targetTaskId, handIndex) => {
        const run = get().currentRun
        if (!run) return
        if (techniqueId === 'TEK_36') {
          get().activateAdapt()
          return
        }
        if (techniqueId === 'TEK_37') {
          get().activateRevival()
          return
        }
        if (techniqueId === 'TEK_38') {
          if (run.isTheCourt || (run.courtCards && run.courtCards.length > 0)) {
            get().resolveCourtChoice(handIndex ?? 0)
            return
          }

          const isDisguisedSlot = run.devilDisguise && (handIndex === undefined || handIndex === null || run.devilDisguise.slotIndex === handIndex)
          if (isDisguisedSlot && !run.devilDisguise?.isRealDevil && run.devilDisguise?.originalTechniqueId) {
            const originalId = run.devilDisguise.originalTechniqueId
            const originalTek = getTechniqueData(originalId)
            const { nextRun, skipNextPhase } = applyTechniqueToRun(
              run,
              originalId,
              targetTaskId ?? run.selectedTaskId,
              true,
              { skipDevilStack: true, handIndex: handIndex ?? undefined }
            )
            const dStats = {
              energy: nextRun.stats.energy - run.stats.energy,
              joy: nextRun.stats.joy - run.stats.joy,
              stress: nextRun.stats.stress - run.stats.stress,
            }
            const origName = originalTek?.name ?? originalId
            const origDesc = nextRun.actionHistory?.[0]?.description ?? ''
            const modifiedLog = {
              ...(nextRun.actionHistory?.[0] ?? {
                id: `log_devil_${Date.now()}`, cycle: run.cycle, phase: run.phase, type: 'CARD' as const, techniqueId: 'TEK_38' as const,
              }),
              title: `The Devil: Menyamar Sebagai ${origName}`,
              description: `🎭 Penyamaran Terbongkar!\nKartu The Devil ternyata kartu '${origName}' (Bebas Biaya Energi).\n${origDesc}`,
            }
            const updatedHistory = nextRun.actionHistory && nextRun.actionHistory.length > 0
              ? [modifiedLog, ...nextRun.actionHistory.slice(1)]
              : [modifiedLog]

            set({
              currentRun: {
                ...nextRun,
                devilDisguise: null,
                lastDevilOutcome: {
                  isTheCourt: false,
                  isDisguised: true,
                  originalTechniqueId: originalId,
                  originalTechniqueName: origName,
                  multiplier: 1,
                  deltaStats: dStats,
                  deltaProgress: nextRun.actionHistory?.[0]?.deltaProgress?.[0]?.delta,
                  deltaUnderstanding: nextRun.actionHistory?.[0]?.deltaUnderstanding?.[0]?.delta,
                },
                actionHistory: updatedHistory,
              },
            })
            get().advancePhase(false, skipNextPhase)
            return
          }

          const rng = createRng(run.seed + run.cycle * 71 + run.stats.stress * 13)
          const effect = run.devilDisguise?.devilEffect ?? rollDevilEffect(false, rng)
          let nextStats = { ...run.stats }
          let nextUnderstanding = { ...run.courseUnderstanding }
          let nextRerolls = run.rerollsLeft ?? 0
          if (effect?.delta) {
            if (effect.delta.energy) nextStats.energy = clampStat(nextStats.energy + effect.delta.energy)
            if (effect.delta.joy) nextStats.joy = clampStat(nextStats.joy + effect.delta.joy)
            if (effect.delta.stress) nextStats.stress = clampStat(nextStats.stress + effect.delta.stress)
            if (effect.delta.reroll) nextRerolls += effect.delta.reroll
            if (effect.delta.understanding) {
              const targetCourse = run.activeTasks.find((t) => run.pinnedTaskIds?.includes(t.id))?.course ?? run.activeTasks[0]?.course ?? 'Hukum Pidana'
              const curU = nextUnderstanding[targetCourse] ?? 0
              nextUnderstanding[targetCourse] = clampCourseUnderstanding(curU + effect.delta.understanding, 'CHR-09')
            }
          }

          const nextHand = [...run.hand]
          if (handIndex !== undefined && handIndex !== null && handIndex >= 0 && handIndex < nextHand.length) {
            nextHand.splice(handIndex, 1)
          } else {
            const idx = nextHand.indexOf('TEK_38')
            if (idx >= 0) nextHand.splice(idx, 1)
          }

          const nextDiscard: TechniqueId[] = [...(run.discardPile ?? []), 'TEK_38']

          const targetCourse = run.activeTasks.find((t) => run.pinnedTaskIds?.includes(t.id))?.course ?? run.activeTasks[0]?.course ?? 'Hukum Pidana'
          const logEntry = {
            id: `log_devil_${Date.now()}`,
            cycle: run.cycle,
            phase: run.phase,
            type: 'CARD' as const,
            techniqueId: 'TEK_38' as const,
            title: 'The Devil Himself: Takdir Terbuka',
            description: `😈 Efek Devil: ${effect?.desc ?? 'Takdir Terbuka'}`,
            deltaStats: {
              energy: nextStats.energy - run.stats.energy,
              joy: nextStats.joy - run.stats.joy,
              stress: nextStats.stress - run.stats.stress,
            },
            deltaUnderstanding: effect?.delta?.understanding
              ? [{ course: targetCourse, delta: effect.delta.understanding, prevUnderstanding: run.courseUnderstanding[targetCourse] ?? 0, newUnderstanding: nextUnderstanding[targetCourse] }]
              : undefined,
          }

          set({
            currentRun: {
              ...run,
              stats: nextStats,
              courseUnderstanding: nextUnderstanding,
              rerollsLeft: nextRerolls,
              hand: nextHand,
              discardPile: nextDiscard,
              devilDisguise: null,
              lastDevilOutcome: {
                isTheCourt: false,
                isDisguised: false,
                devilDesc: effect?.desc ?? 'Takdir Terbuka',
                multiplier: 1,
                deltaStats: {
                  energy: nextStats.energy - run.stats.energy,
                  joy: nextStats.joy - run.stats.joy,
                  stress: nextStats.stress - run.stats.stress,
                },
                deltaUnderstanding: effect?.delta?.understanding,
              },
              actionHistory: [logEntry, ...(run.actionHistory ?? [])],
            },
          })
          get().advancePhase()
          return
        }
        const { nextRun, skipNextPhase } = applyTechniqueToRun(run, techniqueId, targetTaskId ?? run.selectedTaskId, false, { handIndex: handIndex ?? undefined })
        set({ currentRun: nextRun })
        get().advancePhase(false, skipNextPhase)
      },

      executeQuickRest: () => {
        const run = get().currentRun
        if (!run || run.isTheCourt || (run.courtCards && run.courtCards.length > 0)) return
        const { nextRun, tookSleepRest, skipNextPhase } = applyRestToRun(run)
        set({ currentRun: nextRun })
        get().advancePhase(tookSleepRest, skipNextPhase, true)
      },

      clearLastRestResult: () => {
        const run = get().currentRun
        if (run) set({ currentRun: { ...run, lastRestResult: null, decisionStartedAt: Date.now() } })
      },

      rerollHandAction: () => {
        const run = get().currentRun
        if (!run || run.isStudioCharrette || run.rerollsLeft <= 0 || run.isTheCourt || (run.courtCards && run.courtCards.length > 0)) return
        const rng = createRng(run.seed + run.cycle * 77 + run.rerollsLeft * 13)
        const handSize = getHandSizeForPhase(run.characterId, run.phase, run)

        // Bhumi CHR-07: Adapt card TEK_36 is preserved in hand and NEVER discarded
        const hadBhumiAdapt = run.characterId === 'CHR-07' && run.hand.includes('TEK_36')

        const cleanHand = run.hand.filter((id) => !['TEK_36', 'TEK_37'].includes(id))
        const cleanDraw = run.drawPile.filter((id) => !['TEK_36', 'TEK_37'].includes(id))
        let cleanDiscard = run.discardPile.filter((id) => !['TEK_36', 'TEK_37'].includes(id))

        const currentRerollTotal = cleanDraw.length + cleanDiscard.length + cleanHand.length
        if (currentRerollTotal < handSize && run.deck && run.deck.length > 0) {
          const allDeck = [...run.deck]
          const currentDeck = [...cleanDraw, ...cleanDiscard, ...cleanHand]
          for (const c of allDeck) {
            const countInCurrent = currentDeck.filter((x) => x === c).length
            const countInDeck = allDeck.filter((x) => x === c).length
            if (countInCurrent < countInDeck) {
              cleanDiscard.push(c)
              currentDeck.push(c)
            }
          }
        }

        let { hand, drawPile, discardPile } = rerollHand(
          cleanHand, cleanDraw, cleanDiscard, handSize, rng, run.phase
        )

        const isCycle16Malam = run.cycle === 16 && run.phase === 'Malam'
        const nextMalamRerollCount = isCycle16Malam ? (run.malamRerollCount ?? 0) + 1 : (run.malamRerollCount ?? 0)
        const isNotCelyn = run.characterId !== 'CHR-03'
        const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
        const isTaActiveAndUnfinished = taTask && taTask.status === 'ACTIVE' && taTask.progress < taTask.targetProgress

        if (isCycle16Malam && isNotCelyn && isTaActiveAndUnfinished && !run.exhaustPile.includes('TEK_24') && !hand.includes('TEK_24') && hand.length > 0) {
          const sksChance = nextMalamRerollCount === 1 ? 0.15 : 0.20
          const sksRng = createRng(run.seed + run.cycle * 91 + nextMalamRerollCount * 37 + run.rerollsLeft * 11)
          if (sksRng() < sksChance) {
            drawPile = [hand[hand.length - 1], ...drawPile]
            hand = [...hand.slice(0, hand.length - 1), 'TEK_24']
          }
        }

        const modified = expert.expertModifyDrawnHand(run, hand, rng, true)
        hand = modified.hand
        const disguise = modified.disguise

        if (run.characterId === 'CHR-07') {
          if (hadBhumiAdapt && !hand.includes('TEK_36')) {
            hand = [...hand.slice(0, handSize), 'TEK_36']
          } else if (!hadBhumiAdapt) {
            hand = hand.filter((id) => id !== 'TEK_36')
            if (hand.length > handSize) {
              const excess = hand.slice(handSize)
              hand = hand.slice(0, handSize)
              discardPile = [...discardPile, ...excess]
            }
          }
        }

        set({
          currentRun: {
            ...run, hand, drawPile, discardPile,
            devilDisguise: disguise,
            rerollsLeft: run.rerollsLeft - 1,
            malamRerollCount: nextMalamRerollCount,
          },
        })
      },

      resolveCampusEvent: (choice, eventTitle) => {
        const run = get().currentRun
        if (run) set({ currentRun: applyCampusEventChoice(run, choice, eventTitle) })
      },

      handleLectureAction: (attended) => {
        const run = get().currentRun
        if (!run) return
        const { nextRun, isGameOver } = applyLectureAttendance(run, attended)
        set({ currentRun: nextRun })
        if (isGameOver) get().resolveFinalRun()
        else if (attended) get().advancePhase()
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
          run.stats, targetPhase, updatedTasks, decrementConditionsCountdown(run.activeConditions, step), run.courseUnderstanding
        )
        if (willTriggerSleepDebt) {
          const sleepDebtCond = { key: 'sleepDebt', name: 'Sleep Debt (Terlambat Bangun: Skip Pagi)', durationTurns: 1 }
          const idx = updatedConditions.findIndex((c) => c.key === 'sleepDebt')
          if (idx >= 0) updatedConditions[idx] = sleepDebtCond
          else updatedConditions.push(sleepDebtCond)
        }
        const arrivalTask = isNightCrossed && nextCycle <= 13 ? getNextEligibleArrivalTask(updatedTasks, run.characterId, nextCycle) : null
        const eventRng = createRng(run.seed + nextCycle * 31 + PHASES.indexOf(targetPhase) * 7)
        let rolledEvent = !get().isTutorialMode && !run.pendingEventId && nextCycle <= 16 ? rollCampusEvent(nextCycle, targetPhase, eventRng) : null
        if (rolledEvent && run.characterId === 'CHR-10' && isRasheedEventImmune(rolledEvent)) {
          rolledEvent = null
        }

        if (isNightCrossed) {
          const { nextRun, isGameOver, isClimax } = advanceNightTransition(
            run, updatedTasks, tookSleepRest || didRest, targetPhase, willTriggerSleepDebt
          )
          const expNight = expert.applyExpertNightTransition(run, nextRun, updatedConditions)
          const expNightTasks = expNight.tasks ?? nextRun.activeTasks
          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected, aiSlotTaskId: cleanedAiSlot } = sanitizePinsAndSelected(
            expNightTasks, nextRun.pinnedTaskIds ?? run.pinnedTaskIds, nextRun.selectedTaskId ?? run.selectedTaskId, nextRun.aiSlotTaskId ?? run.aiSlotTaskId, run.characterId
          )
          const isNewChapter = getChapter(nextRun.cycle) !== getChapter(run.cycle)
          let chapterStoryId: string | null = null
          let nextGameState = nextRun.gameState

          if (!isGameOver && !isClimax && isNewChapter && nextRun.cycle <= 16 && !isFastSkipEnabled()) {
            const rng = createRng(run.seed + nextRun.cycle * 71 + nextRun.stats.stress * 17 + nextRun.stats.joy * 13 + nextRun.stats.energy * 7)
            const burden = calcMentalBurden(expNightTasks, expNight.conditions, cleanedPins)
            chapterStoryId = resolveChapterTransitionStoryId(run.characterId, getChapter(run.cycle), expNight.stats ?? nextRun.stats, burden, rng)
            nextGameState = 'STATE_CHAPTER_TRANSITION'
          }

          let nextCarpeDiem = run.carpeDiemCyclesLeft ?? 0
          let nextCarpeDiemActiveCycle = run.carpeDiemActiveCycle
          if (nextCarpeDiem > 0) {
            if (run.carpeDiemActiveCycle === run.cycle) {
              nextCarpeDiem = Math.max(0, nextCarpeDiem - 1)
              nextCarpeDiemActiveCycle = undefined
            } else {
              nextCarpeDiemActiveCycle = nextRun.cycle
            }
          }

          let nextJudgement = run.judgementCyclesLeft ?? 0
          let nextJudgementActiveCycle = run.judgementActiveCycle
          if (nextJudgement > 0) {
            if (run.judgementActiveCycle === run.cycle) {
              nextJudgement = Math.max(0, nextJudgement - 1)
              nextJudgementActiveCycle = undefined
            } else {
              nextJudgementActiveCycle = nextRun.cycle
              nextRun.stats.energy = 0
            }
          }

          set({
            currentRun: {
              ...nextRun,
              pinnedTaskIds: cleanedPins,
              aiSlotTaskId: cleanedAiSlot,
              selectedTaskId: cleanedSelected,
              cycle: nextRun.cycle,
              activeTasks: expNightTasks,
              courseUnderstanding: expNight.courseUnderstanding ?? nextRun.courseUnderstanding,
              stats: expNight.stats ?? nextRun.stats,
              aiDriftRisk: expNight.aiDriftRisk ?? nextRun.aiDriftRisk,
              isAiCatastrophicCrash: expNight.isAiCatastrophicCrash ?? nextRun.isAiCatastrophicCrash,
              isSudokuDebugOpen: (expNight.isAiCatastrophicCrash ?? nextRun.isAiCatastrophicCrash) || (expNight.modalQueue?.includes('SUDOKU_DEBUG') ?? false),
              actionHistory: expNight.aiLogEntry ? [expNight.aiLogEntry, ...(nextRun.actionHistory ?? [])] : nextRun.actionHistory,
              activeConditions: expNight.conditions,
              modalQueue: expNight.modalQueue,
              energyReserve: expNight.energyReserve,
              isOverwhelmed: expNight.overwhelmed,
              overwhelmedCyclesLeft: expNight.overwhelmedCyclesLeft,
              carpeDiemCyclesLeft: nextCarpeDiem,
              carpeDiemActiveCycle: nextCarpeDiemActiveCycle,
              judgementCyclesLeft: nextJudgement,
              judgementActiveCycle: nextJudgementActiveCycle,
              isStudioCharrette: expNight.isStudioCharrette,
              isStudioHangover: expNight.isStudioHangover,
              isLeChatelierExtinguished: expNight.isLeChatelierExtinguished ?? run.isLeChatelierExtinguished,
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

          const expTurn = expert.applyExpertPhaseAdvance(
            run, targetPhase, updatedTasks, run.stats, run.modalQueue ?? [],
            run.aiDriftRisk ?? 0, run.isAiCatastrophicCrash ?? false,
            run.criticalStacks ?? 0, run.isCodeBlue ?? false,
            run.rerollsLeft, run.devilStacks ?? 0
          )
          const currentTasks = expTurn.tasks
          const currentStats = expTurn.stats
          const currentModalQueue = expTurn.modalQueue
          const nextDriftRisk = expTurn.driftRisk
          const nextIsCrash = expTurn.isCrash
          const nextCriticalStacks = expTurn.criticalStacks
          const nextIsCodeBlue = expTurn.isCodeBlue
          const nextRerolls = expTurn.rerolls
          const nextDevilStacks = expTurn.devilStacks

          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected, aiSlotTaskId: cleanedAiSlot } = sanitizePinsAndSelected(
            currentTasks, run.pinnedTaskIds, run.selectedTaskId, run.aiSlotTaskId, run.characterId
          )

          // Code Blue relapse (8 babak / 2 cycle tanpa Revival) triggers Burnout Ending (END_07)
          if (expTurn.isCodeBlueBurnoutRelapse) {
            set({
              currentRun: {
                ...run, stats: currentStats, phase: targetPhase, activeTasks: currentTasks,
                pinnedTaskIds: cleanedPins, aiSlotTaskId: cleanedAiSlot, selectedTaskId: cleanedSelected, activeConditions: updatedConditions,
                burnoutStreak, codeBluePhasesCount: expTurn.codeBluePhasesCount,
                gameState: 'STATE_GAME_OVER', finalEndingId: 'END_07',
              },
            })
            get().resolveFinalRun()
            return
          }

          // Code Blue overrides burnout Game Over
          if (checkBurnoutTrigger(burnoutStreak, run.characterId, nextIsCodeBlue)) {
            set({
              currentRun: {
                ...run, stats: currentStats, phase: targetPhase, activeTasks: currentTasks,
                pinnedTaskIds: cleanedPins, aiSlotTaskId: cleanedAiSlot, selectedTaskId: cleanedSelected, activeConditions: updatedConditions,
                burnoutStreak, gameState: 'STATE_GAME_OVER', finalEndingId: 'END_07',
              },
            })
            get().resolveFinalRun()
            return
          }

          if (apathyStreak >= APATHY_STREAK) {
            set({
              currentRun: {
                ...run, stats: currentStats, phase: targetPhase, activeTasks: currentTasks,
                pinnedTaskIds: cleanedPins, aiSlotTaskId: cleanedAiSlot, selectedTaskId: cleanedSelected, activeConditions: updatedConditions,
                apathyStreak, gameState: 'STATE_GAME_OVER', finalEndingId: 'END_08',
              },
            })
            get().resolveFinalRun()
            return
          }

          set({
            currentRun: {
              ...run, stats: currentStats, phase: targetPhase, activeTasks: currentTasks,
              pinnedTaskIds: cleanedPins, aiSlotTaskId: cleanedAiSlot, selectedTaskId: cleanedSelected, activeConditions: updatedConditions,
              courseUnderstanding: expTurn.courseUnderstanding ?? run.courseUnderstanding,
              actionHistory: expTurn.aiLogEntry ? [expTurn.aiLogEntry, ...(run.actionHistory ?? [])] : run.actionHistory,
              modalQueue: currentModalQueue, aiDriftRisk: nextDriftRisk, isAiCatastrophicCrash: nextIsCrash,
              isSudokuDebugOpen: nextIsCrash || (currentModalQueue?.includes('SUDOKU_DEBUG') ?? false),
              currentAiIssue: expTurn.currentAiIssue ?? run.currentAiIssue,
              criticalStacks: nextCriticalStacks, isCodeBlue: nextIsCodeBlue,
              codeBluePhasesCount: expTurn.codeBluePhasesCount ?? run.codeBluePhasesCount,
              rerollsLeft: nextRerolls,
              devilStacks: nextDevilStacks, burnoutStreak, apathyStreak,
              isOverwhelmed: expTurn.isOverwhelmed ?? run.isOverwhelmed,
              overwhelmedCyclesLeft: expTurn.overwhelmedCyclesLeft ?? run.overwhelmedCyclesLeft,
              burdenStacks: expTurn.burdenStacks ?? run.burdenStacks,
              energyReserve: expTurn.energyReserve ?? run.energyReserve,
              isTheCourt: expTurn.isTheCourt ?? run.isTheCourt,
              courtVariant: expTurn.courtVariant ?? run.courtVariant,
              courtCards: expTurn.courtCards ?? run.courtCards,
              isLeChatelierExtinguished: expTurn.isLeChatelierExtinguished ?? run.isLeChatelierExtinguished,
              isAiCalibratedPhase: false,
              pendingTaskArrival: run.pendingTaskArrival, pendingEventId: rolledEvent ?? run.pendingEventId,
            },
          })
        }
        get().drawPhaseHand()
      },

      setSelectedTaskId: (id) => {
        const run = get().currentRun
        if (run && (!id || expert.expertCanPinTask(run, id))) set({ currentRun: applySelectTask(run, id) })
      },

      acceptArrivalTask: () => {
        const run = get().currentRun
        if (run) set({ currentRun: applyAcceptArrivalTask(run) })
      },

      pinTask: (taskId) => {
        const run = get().currentRun
        if (!run || !expert.expertCanPinTask(run, taskId)) return false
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
        if (run && expert.expertCanClutchSubmit(run)) set({ currentRun: applySubmitClutch(run) })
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
          const m = summary.maps15
          const weakest = [
            { k: 'initiation' as const, s: m.initiation.score, ifC: 'Tugas baru diterima dari dosen', thenA: 'Langsung kerjakan minimal 1 babak di hari yang sama' },
            { k: 'timeManagement' as const, s: m.timeManagement.score, ifC: 'Beban pikiran mendekati batas aman (>= 6)', thenA: 'Pecah tugas dengan Task Chunking atau susun prioritas' },
            { k: 'focusPersistence' as const, s: m.focusPersistence.score, ifC: 'Muncul ajakan nongkrong atau dilema kampus mendadak', thenA: 'Pasang kartu komitmen/perisai fokus dan tolak jalan pintas merugikan' },
          ].sort((a, b) => a.s - b.s)[0]
          const defaultPlan: RunCommitmentPlan = nextTrainingArchive[grp]?.plan ?? {
            focusDimension: weakest.k, ifCondition: weakest.ifC, thenAction: weakest.thenA, committedCardIds: ['TEK_31', 'TEK_02', 'TEK_01'],
          }
          summary.commitmentPlan = defaultPlan
          nextTrainingArchive[grp] = {
            groupCode: grp, characterId: run.characterId, endingId, finalGpa: gpa, finalScore,
            finalStress: run.stats.stress, completedTasksCount: summary.completedTasksCount,
            initiationScore: m.initiation.score, timeScore: m.timeManagement.score, focusScore: m.focusPersistence.score,
            overallScore: m.overallSelfRegulation, archetypeShortCode: m.archetype.shortCode, indicators: m.indicators, plan: defaultPlan,
          }
        }

        const nextGroupLocks = { ...(stateTree.groupCharacterLocks ?? {}) }
        if (run.trainingSession?.groupCode && !run.trainingSession.isAdmin) {
          nextGroupLocks[run.trainingSession.groupCode] = run.characterId
        }

        set({
          currentRun: {
            ...run, activeTasks: gradedTasks, finalEndingId: endingId, finalGpa: gpa, finalScore, courseGrades,
            gameState: isVictory ? 'STATE_RUN_COMPLETE' : 'STATE_GAME_OVER',
          },
          archive: {
            unlockedEndings: Array.from(new Set([...stateTree.archive.unlockedEndings, endingId])),
            completedRuns: [summary, ...stateTree.archive.completedRuns],
          },
          trainingArchive: nextTrainingArchive,
          groupCharacterLocks: nextGroupLocks,
        })
      },

      setActiveTrainingSession: (session) =>
        set({ activeTrainingSession: session, trainingSessionState: { isActive: Boolean(session) } }),

      lockGroupCharacter: (groupCode, characterId) => {
        const cleanCode = groupCode.trim().padStart(2, '0')
        set((s) => ({
          groupCharacterLocks: {
            ...(s.groupCharacterLocks ?? {}),
            [cleanCode]: characterId,
          },
        }))
      },

      unlockGroupCharacterByFacilitator: (groupCode) => {
        const cleanCode = groupCode.trim().padStart(2, '0')
        const rawCode = groupCode.trim()
        set((s) => {
          const nextLocks = { ...(s.groupCharacterLocks ?? {}) }
          delete nextLocks[cleanCode]
          delete nextLocks[rawCode]
          const nextArchive = { ...(s.trainingArchive ?? {}) }
          delete nextArchive[cleanCode]
          delete nextArchive[rawCode]
          return {
            groupCharacterLocks: nextLocks,
            trainingArchive: nextArchive,
          }
        })
      },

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
              groupCode: cleanGroup, characterId: latest.characterId, endingId: latest.endingId,
              finalGpa: latest.finalGpa, finalScore: latest.finalScore, finalStress: latest.finalStress ?? 5,
              completedTasksCount: latest.completedTasksCount, initiationScore: latest.maps15.initiation.score,
              timeScore: latest.maps15.timeManagement.score, focusScore: latest.maps15.focusPersistence.score,
              overallScore: latest.maps15.overallSelfRegulation, archetypeShortCode: latest.maps15.archetype.shortCode,
              indicators: latest.maps15.indicators, plan,
            }
          }
        }
        const nextCompletedRuns = stateTree.archive.completedRuns.map((r, idx) =>
          idx === 0 ? { ...r, commitmentPlan: plan } : r
        )
        set({
          trainingArchive: nextTrainingArchive,
          archive: { ...stateTree.archive, completedRuns: nextCompletedRuns },
        })
      },

      restoreRun1Backup: (backup) => {
        const stateTree = get()
        set({
          trainingArchive: { ...(stateTree.trainingArchive ?? {}), [backup.groupCode]: backup },
          groupCharacterLocks: { ...(stateTree.groupCharacterLocks ?? {}), [backup.groupCode]: backup.characterId },
        })
      },

      startStoryAction: (storyId: string) => {
        const run = get().currentRun
        if (run) set({ currentRun: { ...run, activeStoryId: storyId, gameState: 'STATE_CHAPTER_TRANSITION' } })
      },

      dismissStoryAction: () => {
        const run = get().currentRun
        if (run) set({
          currentRun: {
            ...run, activeStoryId: null,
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
            const nextSession = activeSess && activeSess.runNumber === 1
              ? {
                  code: activeSess.isAdmin ? 'JI-ADMIN-02' : `JI-${activeSess.groupCode}-2`,
                  groupCode: activeSess.groupCode,
                  runNumber: 2 as const,
                  isAdmin: activeSess.isAdmin,
                }
              : null
            set({ currentRun: null, activeTrainingSession: nextSession })
          }
        }
      },

      abandonCurrentRun: () => set({ currentRun: null }),
      clearArchive: () =>
        set({
          archive: { unlockedEndings: [], completedRuns: [] },
          trainingArchive: {},
          groupCharacterLocks: {},
        }),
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
          groupCharacterLocks: s.groupCharacterLocks ?? {},
          activeTrainingSession: s.activeTrainingSession ?? null,
        }
      },
      partialize: (state) => ({
        currentRun: state.isTutorialMode ? state.backupRun : state.currentRun,
        archive: state.archive,
        trainingArchive: state.trainingArchive,
        groupCharacterLocks: state.groupCharacterLocks ?? {},
        activeTrainingSession: state.activeTrainingSession,
      }),
    }
  )
)
