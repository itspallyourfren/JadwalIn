// src/store/useGameStore.ts - Ironman Run State Machine & Archive Store
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { APATHY_STREAK, PHASES } from '../data/constants'
import type {
  ActiveModalType, ActiveRunState, CampusEventChoice, CharacterId, GameStoreState,
  Phase, RestId, RunCommitmentPlan, TaskId, TechniqueId, TrainingRunBackup, TrainingSessionState,
} from '../data/types'
import { sanitizeDeckPiles } from '../engine/deck'
import { resolvePhaseHand, resolveRerollHand } from '../engine/handPipeline'
import { resolveDelayedEffectsForPhase, resolveChapterTransitionEffects } from '../engine/cardEffects'
import { createTechniqueChoiceState } from '../engine/techniqueChoice'
import { calcSemesterRemainingBabak, calcMentalBurden, checkBurnoutTrigger, clampStat, getChapter } from '../engine/formula'
import { clampCourseUnderstanding, isRasheedEventImmune, rollDevilEffect } from '../engine/expertMechanics'
import { getTechniqueData } from '../engine/technique'
import { createRng } from '../engine/rng'
import { resolveChapterTransitionStoryId, resolvePrologueStoryId } from '../engine/story'
import { getNextEligibleArrivalTask } from '../engine/taskSpawn'
import { processMandatoryTaskRolls, rollOptionalTaskOffer } from '../engine/tasks'
import {
  applyAcceptArrivalTask, applyCampusEventChoice, applyDropTask, applyLectureAttendance,
  applyLockGroupCharacter, applyPinTask, applySaveRunCommitmentPlan, applySelectTask,
  applySubmitClutch, applySwapPinnedSlot, applyTurnInTask, applyUnlockGroupCharacter,
  applyUnpinTask, checkForcedLectureSkip, sanitizePinsAndSelected,
} from './gameActionsHelper'
import {
  applyAcceptOptionalTask,
  applyEnterClosingPhase,
  applyFinishSemesterEarly,
  applyHomecomingSkip,
  applyRejectOptionalTask,
  applyResolveCompetitionContinue,
  syncEndgameTrigger,
} from './taskV2ActionsHelper'
import { createInitialRunState } from './gameInit'
import { advanceNightTransition } from './gameNight'
import { rollCampusEvent } from '../engine/campusEvent'
import {
  applyRestToRun, applyTechniqueToRun, checkLectureScheduled,
  decrementConditionsCountdown, decrementTasksCountdown, evaluatePhaseConditions,
} from './gameTurn'
import { resolveFinalRunState } from './runResolution'
import { pruneArchiveRuns, toggleArchivePin } from '../engine/mapsReflection'
import { finishTutorialState, startTutorialState } from './gameTutorial'
import { useSettingsStore } from './useSettingsStore'
import type { ExpertActions } from './expertActionsHelper'
import * as expert from './expertActionsHelper'
import {
  trackCardPlayAchievements,
  trackChoiceAchievements,
  trackRestAchievements,
  trackTaskTurnInAchievements,
  triggerAchievementUnlock,
} from './achievementActionsHelper'
import { reconcileRetroactiveAchievements } from '../engine/achievement'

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
  resolveTechniqueChoice: (choiceOptionId: string) => void
  dismissTechniqueChoice: () => void
  executeQuickRest: () => void
  clearLastRestResult: () => void
  clearPendingFloatingAlerts: () => void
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
  togglePinRun: (runId: string) => 'PINNED' | 'UNPINNED' | 'LIMIT_REACHED'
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
  dismissAchievementToast: () => void
  acceptOptionalTask: () => void
  rejectOptionalTask: () => void
  resolveCompetitionContinue: (shouldContinue: boolean) => void
  finishSemesterEarly: () => void
  enterClosingPhase: () => void
} & ExpertActions

export const useGameStore = create<GameStoreState & GameActions>()(
  persist(
    (set, get) => ({
      currentRun: null,
      archive: {
        unlockedEndings: [],
        completedRuns: [],
        unlockedAchievements: [],
        achievementUnlockDates: {},
        lifetimeTechniquesUsed: [],
        lifetimeUniqueRestsUsed: [],
        lifetimeUniqueFallaciesExperienced: [],
        consecutiveTierSStreak: 0,
        consecutiveZeroAbsenceStreak: 0,
        hasEarnedLegendaryStatus: false,
      },
      activeAchievementToast: null,
      dismissAchievementToast: () => set({ activeAchievementToast: null }),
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
        // Cek rekonsiliasi retroaktif capaian
        const retro = reconcileRetroactiveAchievements(get().archive)
        if (retro.length > 0) {
          triggerAchievementUnlock(retro, get, set)
        }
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

        const phaseIdx = PHASES.indexOf(run.phase)
        const rng = createRng(run.seed + run.cycle * 100 + phaseIdx * 19 + run.hand.length * 7 + run.discardPile.length)
        const phaseHandRes = resolvePhaseHand(run, get().isTutorialMode, rng)
        const nextRunState = phaseHandRes.run

        let activeConditions = [...(nextRunState.activeConditions ?? [])]
        let nirmalaCycleTriggered = nextRunState.nirmalaInAMoodCycleTriggered
        if (nextRunState.characterId === 'CHR-02' && nirmalaCycleTriggered !== nextRunState.cycle && rng() < 0.15) {
          nirmalaCycleTriggered = nextRunState.cycle
          activeConditions = [
            ...activeConditions.filter((c) => c.key !== 'in_a_mood'),
            { key: 'in_a_mood', name: 'In A Mood (+15% Progres & Pemahaman)', durationTurns: 1 },
          ]
        }

        const forcedLectureCheck = checkForcedLectureSkip(
          { ...nextRunState, activeConditions, nirmalaInAMoodCycleTriggered: nirmalaCycleTriggered },
          get().isTutorialMode
        )
        if (forcedLectureCheck.isForcedSkip) {
          set({ currentRun: forcedLectureCheck.nextRun })
          if (forcedLectureCheck.isGameOver) get().resolveFinalRun()
          else get().advancePhase()
          return
        }

        const { isScheduled, course } = get().isTutorialMode
          ? { isScheduled: false, course: undefined }
          : checkLectureScheduled(nextRunState.characterId, nextRunState.cycle, nextRunState.phase)

        set({
          currentRun: {
            ...nextRunState,
            activeConditions,
            malamRerollCount: phaseHandRes.malamRerollCount,
            devilDisguise: phaseHandRes.disguise,
            nirmalaInAMoodCycleTriggered: nirmalaCycleTriggered,
            lectureActive: isScheduled,
            scheduledLectureCourse: isScheduled ? (course ?? null) : null,
            decisionStartedAt: Date.now(),
            gameState:
              run.gameState === 'STATE_CHAPTER_TRANSITION' || run.gameState === 'STATE_SEMESTER_INIT'
                ? run.gameState
                : run.pendingEventId
                ? 'STATE_CAMPUS_EVENT'
                : run.endgamePhase?.isActive && run.endgamePhase.choiceMode === 'CONTINUE'
                ? 'STATE_CLOSING_PHASE'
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
        if (['TEK_47', 'TEK_48', 'TEK_49', 'TEK_55', 'TEK_57'].includes(techniqueId)) {
          const choiceState = createTechniqueChoiceState(techniqueId, run, targetTaskId ?? run.selectedTaskId, handIndex)
          const currentQueue = run.modalQueue ?? []
          set({
            currentRun: {
              ...run,
              activeTechniqueChoice: choiceState,
              modalQueue: currentQueue.includes('TECHNIQUE_CHOICE')
                ? currentQueue
                : [...currentQueue, 'TECHNIQUE_CHOICE'],
            },
          })
          return
        }
        const { nextRun, skipNextPhase } = applyTechniqueToRun(run, techniqueId, targetTaskId ?? run.selectedTaskId, false, { handIndex: handIndex ?? undefined })
        const { nextRun: achievementRun, newlyUnlocked } = trackCardPlayAchievements(nextRun, techniqueId, get().archive)

        if (techniqueId === 'TEK_59') {
          const { nextRun: skippedRun, reachedFinale } = applyHomecomingSkip(achievementRun)
          set({ currentRun: skippedRun })
          if (newlyUnlocked.length > 0) {
            triggerAchievementUnlock(newlyUnlocked, get, set)
          }
          if (reachedFinale) {
            get().resolveFinalRun()
          } else {
            get().drawPhaseHand()
          }
          return
        }

        const syncedRun = syncEndgameTrigger(achievementRun)
        set({ currentRun: syncedRun })
        if (newlyUnlocked.length > 0) {
          triggerAchievementUnlock(newlyUnlocked, get, set)
        }
        if (syncedRun.pendingEndgameChoice) {
          return
        }
        get().advancePhase(false, skipNextPhase)
      },

      resolveTechniqueChoice: (choiceOptionId: string) => {
        const run = get().currentRun
        if (!run || !run.activeTechniqueChoice) return
        const choice = run.activeTechniqueChoice
        const { nextRun, skipNextPhase } = applyTechniqueToRun(
          run,
          choice.techniqueId,
          choice.targetTaskId,
          false,
          { handIndex: choice.handIndex, choiceOptionId }
        )
        const { nextRun: achievementRun, newlyUnlocked: cardUnlocked } = trackCardPlayAchievements(nextRun, choice.techniqueId, get().archive)
        const choiceUnlocked = trackChoiceAchievements(achievementRun, get().archive, {
          practiceTestHardSuccess: achievementRun.practiceTestHardSuccess,
          judgmentAccurate: (achievementRun.judgmentOfLearningAccurateCount ?? 0) > (run.judgmentOfLearningAccurateCount ?? 0),
          ifThenFulfilled: (achievementRun.ifThenPlanFulfilledCount ?? 0) > (run.ifThenPlanFulfilledCount ?? 0),
          freewritingClearedFreeze: achievementRun.freewritingBrokeTaskFreeze,
          selfCompassionUsed: achievementRun.selfCompassionUsedAfterStall,
          deliberateRaisedLowest: achievementRun.deliberatePracticeRaisedLowestCourse,
        })
        const allUnlocked = Array.from(new Set([...cardUnlocked, ...choiceUnlocked]))
        if (allUnlocked.length > 0) {
          triggerAchievementUnlock(allUnlocked, get, set)
        }
        const nextModalQueue = (achievementRun.modalQueue ?? []).filter((m) => m !== 'TECHNIQUE_CHOICE')

        const choiceLog = achievementRun.actionHistory?.[0]
        const choiceFloatingItems: Array<{ text: string; type: 'gain' | 'loss' | 'stress' | 'progress' | 'info' }> = []
        if (choiceLog) {
          choiceLog.deltaProgress?.forEach((p) => {
            choiceFloatingItems.push({ text: `+${p.delta} Progres`, type: 'progress' })
          })
          choiceLog.deltaUnderstanding?.forEach((u) => {
            choiceFloatingItems.push({ text: `${u.delta > 0 ? '+' : ''}${u.delta} Pemahaman`, type: 'gain' })
          })
          const ds = choiceLog.deltaStats
          if (ds?.energy && ds.energy !== 0) {
            choiceFloatingItems.push({ text: `${ds.energy > 0 ? '+' : ''}${ds.energy} Energi`, type: ds.energy > 0 ? 'gain' : 'loss' })
          }
          if (ds?.joy && ds.joy !== 0) {
            choiceFloatingItems.push({ text: `${ds.joy > 0 ? '+' : ''}${ds.joy} Joy`, type: ds.joy > 0 ? 'gain' : 'loss' })
          }
          if (ds?.stress && ds.stress !== 0) {
            choiceFloatingItems.push({ text: `${ds.stress > 0 ? '+' : ''}${ds.stress} Stres`, type: ds.stress < 0 ? 'gain' : 'stress' })
          }
          if (choiceLog.description?.includes('Tebakan metakognisi tepat') || choiceLog.description?.includes('Tebakan Akurat')) {
            choiceFloatingItems.push({ text: '🎯 Tebakan Akurat (+1 Cari Ide Lain)', type: 'gain' })
          } else if (choiceLog.description?.includes('Terlalu percaya diri') || choiceLog.description?.includes('Terlalu Percaya Diri')) {
            choiceFloatingItems.push({ text: '⚠️ Tebakan Meleset (Terlalu Percaya Diri)', type: 'loss' })
          } else if (choiceLog.description?.includes('Kalibrasi meleset')) {
            choiceFloatingItems.push({ text: '⚠️ Kalibrasi Meleset', type: 'info' })
          } else if (choiceLog.description?.includes('Janji komitmen') || choiceLog.description?.includes('Komitmen Diikat')) {
            choiceFloatingItems.push({ text: '📝 Janji Komitmen Diikat', type: 'info' })
          }
        }

        set({
          currentRun: {
            ...achievementRun,
            pendingFloatingAlerts: [
              ...(achievementRun.pendingFloatingAlerts ?? []),
              ...choiceFloatingItems,
            ],
            activeTechniqueChoice: null,
            modalQueue: nextModalQueue,
          },
        })
        get().advancePhase(false, skipNextPhase)
      },

      dismissTechniqueChoice: () => {
        const run = get().currentRun
        if (!run) return
        const nextModalQueue = (run.modalQueue ?? []).filter((m) => m !== 'TECHNIQUE_CHOICE')
        set({
          currentRun: {
            ...run,
            activeTechniqueChoice: null,
            modalQueue: nextModalQueue,
          },
        })
      },

      executeQuickRest: () => {
        const run = get().currentRun
        if (!run || run.isTheCourt || (run.courtCards && run.courtCards.length > 0)) return
        const { nextRun, tookSleepRest, skipNextPhase } = applyRestToRun(run)
        const restId = (nextRun.lastRestResult?.id ?? 'IST_01') as RestId
        const { nextRun: achievementRun, newlyUnlocked } = trackRestAchievements(nextRun, restId, get().archive)
        set({ currentRun: achievementRun })
        if (newlyUnlocked.length > 0) {
          triggerAchievementUnlock(newlyUnlocked, get, set)
        }
        get().advancePhase(tookSleepRest, skipNextPhase, true)
      },

      clearLastRestResult: () => {
        const run = get().currentRun
        if (run) set({ currentRun: { ...run, lastRestResult: null, decisionStartedAt: Date.now() } })
      },

      clearPendingFloatingAlerts: () => {
        const run = get().currentRun
        if (run) set({ currentRun: { ...run, pendingFloatingAlerts: [] } })
      },

      rerollHandAction: () => {
        const run = get().currentRun
        if (!run || run.isStudioCharrette || run.rerollsLeft <= 0 || run.isTheCourt || (run.courtCards && run.courtCards.length > 0)) return
        const rng = createRng(run.seed + run.cycle * 77 + run.rerollsLeft * 13)
        const rerollRes = resolveRerollHand(run, rng)
        set({
          currentRun: {
            ...rerollRes.run,
            devilDisguise: rerollRes.disguise,
            rerollsLeft: Math.max(0, run.rerollsLeft - 1),
            malamRerollCount: rerollRes.nextMalamRerollCount,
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
        let updatedTasks = decrementTasksCountdown(run.activeTasks, step, semBabak)
        let updatedConditions = evaluatePhaseConditions(
          run.stats, targetPhase, updatedTasks, decrementConditionsCountdown(run.activeConditions, step), run.courseUnderstanding, run.characterId
        )

        // Check newly expired optional Perlombaan tasks -> temporary Stres +1 for 2 cycles (8 phases)
        const newlyExpiredComp = updatedTasks.filter((t) => {
          if (!t.isOptionalTask || t.optionalCategory !== 'Perlombaan' || t.status !== 'EXPIRED') return false
          const prev = run.activeTasks.find((p) => p.id === t.id)
          return prev && prev.status === 'ACTIVE'
        })
        let compFailAlerts: Array<{ text: string; type: 'gain' | 'loss' | 'stress' | 'progress' | 'info' }> = []
        let nextStatsFromOptFail = run.stats
        if (newlyExpiredComp.length > 0) {
          nextStatsFromOptFail = { ...run.stats, stress: clampStat(run.stats.stress + 1) }
          updatedConditions = [
            ...updatedConditions.filter((c) => c.key !== 'competition_fail_stress'),
            { key: 'competition_fail_stress', name: 'Tekanan Pasca-Lomba (+1 Stres selama 2 Siklus)', durationTurns: 8 },
          ]
          compFailAlerts.push({ text: '⚠️ Lomba Kedaluwarsa: +1 Stres (2 Siklus)', type: 'stress' })
        }

        if (willTriggerSleepDebt) {
          const sleepDebtCond = { key: 'sleepDebt', name: 'Sleep Debt (Terlambat Bangun: Skip Pagi)', durationTurns: 1 }
          const idx = updatedConditions.findIndex((c) => c.key === 'sleepDebt')
          if (idx >= 0) updatedConditions[idx] = sleepDebtCond
          else updatedConditions.push(sleepDebtCond)
        }

        // V2 Mandatory Task Window Rolls (every phase, guaranteed beat overrides desk capacity)
        const rollRng = createRng(run.seed + nextCycle * 43 + PHASES.indexOf(targetPhase) * 11)
        const v2Alerts: Array<{ text: string; type: 'gain' | 'loss' | 'stress' | 'progress' | 'info' }> = [...compFailAlerts]
        let extraPinnedFromGuaranteed: TaskId[] = []
        let windowArrivalTask = null as typeof run.pendingTaskArrival

        if (!get().isTutorialMode && !run.endgamePhase?.isActive && nextCycle <= 16) {
          const { newlyAppeared, guaranteedIds } = processMandatoryTaskRolls(
            updatedTasks,
            nextCycle,
            targetPhase,
            rollRng
          )
          if (newlyAppeared.length > 0) {
            const appearedMap = new Map(newlyAppeared.map((t) => [t.id, t]))
            updatedTasks = updatedTasks.map((t) => appearedMap.get(t.id) ?? t)
            for (const t of newlyAppeared) {
              if (guaranteedIds.includes(t.id)) {
                extraPinnedFromGuaranteed.push(t.id)
                v2Alerts.push({ text: `⚠️ ${t.name} harus segera dikerjakan!`, type: 'stress' })
              } else {
                v2Alerts.push({ text: `📋 Tugas Baru Masuk: ${t.name}`, type: 'info' })
                if (!windowArrivalTask && !run.pendingTaskArrival) {
                  windowArrivalTask = t
                }
              }
            }
            if (run.characterId === 'CHR-22') {
              nextStatsFromOptFail = {
                ...nextStatsFromOptFail,
                stress: clampStat(nextStatsFromOptFail.stress + newlyAppeared.length),
              }
              v2Alerts.push({ text: `🧘 Beban Tugas Baru: +${newlyAppeared.length} Stres`, type: 'stress' })
            }
          }
        }

        const arrivalTask =
          windowArrivalTask ??
          (isNightCrossed && nextCycle <= 13
            ? getNextEligibleArrivalTask(updatedTasks, run.characterId, nextCycle)
            : null)

        const eventRng = createRng(run.seed + nextCycle * 31 + PHASES.indexOf(targetPhase) * 7)
        let rolledEvent = !get().isTutorialMode && !run.pendingEventId && nextCycle <= 16 ? rollCampusEvent(nextCycle, targetPhase, eventRng) : null
        if (rolledEvent && run.characterId === 'CHR-10' && isRasheedEventImmune(rolledEvent)) {
          rolledEvent = null
        }

        // Universal Optional Task Roll (Organisasi / Penelitian / Perlombaan)
        const optRng = createRng(run.seed + nextCycle * 53 + PHASES.indexOf(targetPhase) * 17)
        const isClosingMode = Boolean(run.endgamePhase?.isActive && run.endgamePhase.choiceMode === 'CONTINUE')
        const hasActiveMandatoryTasks = updatedTasks.some(
          (t) => (t.status === 'ACTIVE' || t.status === 'QUEUED') && !t.isOptionalTask && !t.isCourseStudyTask
        )
        const offeredOpt =
          !rolledEvent &&
          !arrivalTask &&
          !run.pendingTaskArrival &&
          !run.pendingOptionalTaskOffer &&
          !run.pendingEndgameChoice
            ? rollOptionalTaskOffer(
                nextCycle,
                run.offeredOptionalDefinitionIds ?? [],
                run.activeOptionalTasks ?? [],
                get().isTutorialMode,
                isClosingMode,
                optRng,
                undefined,
                hasActiveMandatoryTasks
              )
            : null

        if (isNightCrossed) {
          const { nextRun, isGameOver, isClimax } = advanceNightTransition(
            { ...run, stats: nextStatsFromOptFail }, updatedTasks, tookSleepRest || didRest, targetPhase, willTriggerSleepDebt
          )
          const expNight = expert.applyExpertNightTransition(run, nextRun, updatedConditions)
          const expNightTasks = expNight.tasks ?? nextRun.activeTasks
          const mergedPinInput = Array.from(new Set([...(nextRun.pinnedTaskIds ?? run.pinnedTaskIds ?? []), ...extraPinnedFromGuaranteed]))
          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected, aiSlotTaskId: cleanedAiSlot } = sanitizePinsAndSelected(
            expNightTasks, mergedPinInput, nextRun.selectedTaskId ?? run.selectedTaskId, nextRun.aiSlotTaskId ?? run.aiSlotTaskId, run.characterId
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

          let v2NightState: ActiveRunState = {
            ...nextRun,
            pinnedTaskIds: cleanedPins,
            aiSlotTaskId: cleanedAiSlot,
            selectedTaskId: cleanedSelected,
            cycle: nextRun.cycle,
            activeTasks: expNightTasks,
            courseUnderstanding: expNight.courseUnderstanding ?? nextRun.courseUnderstanding,
            stats: expNight.stats ?? nextRun.stats,
            studyActionsToday: 0,
            longTermMemoryPile: nextRun.longTermMemoryPile ?? run.longTermMemoryPile,
            pendingEffects: nextRun.pendingEffects ?? run.pendingEffects,
            deferredReturnCards: nextRun.deferredReturnCards ?? run.deferredReturnCards,
            echoStages: nextRun.echoStages ?? run.echoStages,
          }
          if (isNewChapter) {
            v2NightState = resolveChapterTransitionEffects(v2NightState).run
          }
          const delayedNight = resolveDelayedEffectsForPhase(v2NightState)
          v2NightState = delayedNight.run

          const nextModalQueueNight = offeredOpt
            ? [...(expNight.modalQueue ?? []).filter((m) => m !== 'OPTIONAL_TASK_ARRIVAL'), 'OPTIONAL_TASK_ARRIVAL' as const]
            : expNight.modalQueue

          const finalNightCandidate: ActiveRunState = {
            ...v2NightState,
            aiDriftRisk: expNight.aiDriftRisk ?? nextRun.aiDriftRisk,
            isAiCatastrophicCrash: expNight.isAiCatastrophicCrash ?? nextRun.isAiCatastrophicCrash,
            isSudokuDebugOpen: (expNight.isAiCatastrophicCrash ?? nextRun.isAiCatastrophicCrash) || (nextModalQueueNight?.includes('SUDOKU_DEBUG') ?? false),
            actionHistory: expNight.aiLogEntry ? [expNight.aiLogEntry, ...(v2NightState.actionHistory ?? [])] : v2NightState.actionHistory,
            activeConditions: expNight.conditions,
            modalQueue: nextModalQueueNight,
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
            pendingOptionalTaskOffer: offeredOpt ?? run.pendingOptionalTaskOffer,
            pendingEventId: rolledEvent ?? nextRun.pendingEventId,
            pendingFloatingAlerts: [
              ...(v2NightState.pendingFloatingAlerts ?? []),
              ...v2Alerts,
              ...(expNight.easyAiAlert ? [expNight.easyAiAlert] : []),
            ],
            gameState: nextGameState,
            activeStoryId: chapterStoryId,
          }

          set({
            currentRun: (isGameOver || isClimax) ? finalNightCandidate : syncEndgameTrigger(finalNightCandidate),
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
            { ...run, stats: nextStatsFromOptFail }, targetPhase, updatedTasks, nextStatsFromOptFail, run.modalQueue ?? [],
            run.aiDriftRisk ?? 0, run.isAiCatastrophicCrash ?? false,
            run.criticalStacks ?? 0, run.isCodeBlue ?? false,
            run.rerollsLeft, run.devilStacks ?? 0
          )
          const currentTasks = expTurn.tasks
          const currentStats = expTurn.stats
          const currentModalQueue = offeredOpt
            ? [...expTurn.modalQueue.filter((m) => m !== 'OPTIONAL_TASK_ARRIVAL'), 'OPTIONAL_TASK_ARRIVAL' as const]
            : expTurn.modalQueue
          const nextDriftRisk = expTurn.driftRisk
          const nextIsCrash = expTurn.isCrash
          const nextCriticalStacks = expTurn.criticalStacks
          const nextIsCodeBlue = expTurn.isCodeBlue
          const nextRerolls = expTurn.rerolls
          const nextDevilStacks = expTurn.devilStacks

          const mergedDayPins = Array.from(new Set([...(run.pinnedTaskIds ?? []), ...extraPinnedFromGuaranteed]))
          const { pinnedTaskIds: cleanedPins, selectedTaskId: cleanedSelected, aiSlotTaskId: cleanedAiSlot } = sanitizePinsAndSelected(
            currentTasks, mergedDayPins, run.selectedTaskId, run.aiSlotTaskId, run.characterId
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

          const dayPreDelayed = {
            ...run, stats: currentStats, phase: targetPhase, activeTasks: currentTasks,
            pinnedTaskIds: cleanedPins, aiSlotTaskId: cleanedAiSlot, selectedTaskId: cleanedSelected, activeConditions: updatedConditions,
            courseUnderstanding: expTurn.courseUnderstanding ?? run.courseUnderstanding,
          }
          const delayedDay = resolveDelayedEffectsForPhase(dayPreDelayed)
          const finalDayRun = delayedDay.run

          set({
            currentRun: syncEndgameTrigger({
              ...finalDayRun,
              actionHistory: expTurn.aiLogEntry ? [expTurn.aiLogEntry, ...(finalDayRun.actionHistory ?? [])] : finalDayRun.actionHistory,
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
              pendingTaskArrival: arrivalTask ?? run.pendingTaskArrival,
              pendingOptionalTaskOffer: offeredOpt ?? run.pendingOptionalTaskOffer,
              pendingEventId: rolledEvent ?? run.pendingEventId,
              pendingFloatingAlerts: [
                ...(finalDayRun.pendingFloatingAlerts ?? []),
                ...v2Alerts,
                ...(expTurn.easyAiAlert ? [expTurn.easyAiAlert] : []),
              ],
            }),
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
        if (run && expert.expertCanClutchSubmit(run)) {
          const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE')
          const nextRun = applySubmitClutch(run)
          set({ currentRun: nextRun })
          if (taTask && nextRun.isClutchSubmitted) {
            const newlyUnlocked = trackTaskTurnInAchievements(nextRun, taTask.id, get().archive)
            if (newlyUnlocked.length > 0) {
              triggerAchievementUnlock(newlyUnlocked, get, set)
            }
          }
        }
      },

      turnInTask: (taskId) => {
        const run = get().currentRun
        if (run) {
          const nextRun = applyTurnInTask(run, taskId)
          set({ currentRun: nextRun })
          const newlyUnlocked = trackTaskTurnInAchievements(nextRun, taskId, get().archive)
          if (newlyUnlocked.length > 0) {
            triggerAchievementUnlock(newlyUnlocked, get, set)
          }
        }
      },

      dropTask: (taskId) => {
        const run = get().currentRun
        if (run) set({ currentRun: applyDropTask(run, taskId) })
      },

      resolveFinalRun: () => {
        const nextState = resolveFinalRunState(get())
        if (nextState) set(nextState)
      },

      togglePinRun: (runId) => {
        const stateTree = get()
        const res = toggleArchivePin(stateTree.archive?.completedRuns ?? [], runId)
        if (res.status !== 'LIMIT_REACHED') {
          set({ archive: { ...stateTree.archive, completedRuns: res.runs } })
        }
        return res.status
      },

      setActiveTrainingSession: (session) =>
        set({ activeTrainingSession: session, trainingSessionState: { isActive: Boolean(session) } }),

      lockGroupCharacter: (groupCode, characterId) =>
        set((s) => ({ groupCharacterLocks: applyLockGroupCharacter(s.groupCharacterLocks, groupCode, characterId) })),

      unlockGroupCharacterByFacilitator: (groupCode) =>
        set((s) => applyUnlockGroupCharacter(s.groupCharacterLocks, s.trainingArchive, groupCode)),

      saveRunCommitmentPlan: (groupCode, plan) => {
        const stateTree = get()
        const res = applySaveRunCommitmentPlan(stateTree.trainingArchive, stateTree.archive.completedRuns, groupCode, plan)
        set({ trainingArchive: res.trainingArchive, archive: { ...stateTree.archive, completedRuns: res.completedRuns } })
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

      acceptOptionalTask: () => {
        const run = get().currentRun
        if (run) set({ currentRun: applyAcceptOptionalTask(run) })
      },
      rejectOptionalTask: () => {
        const run = get().currentRun
        if (run) set({ currentRun: applyRejectOptionalTask(run) })
      },
      resolveCompetitionContinue: (shouldContinue) => {
        const run = get().currentRun
        if (run) set({ currentRun: applyResolveCompetitionContinue(run, shouldContinue) })
      },
      finishSemesterEarly: () => {
        const run = get().currentRun
        if (!run) return
        set({ currentRun: applyFinishSemesterEarly(run) })
        get().resolveFinalRun()
      },
      enterClosingPhase: () => {
        const run = get().currentRun
        if (!run) return
        set({ currentRun: applyEnterClosingPhase(run) })
        get().drawPhaseHand()
      },
    }),
    {
      name: 'jadwalin-run',
      version: 5,
      migrate: (persistedState: unknown) => {
        const s = (persistedState as Partial<GameStoreState>) ?? {}
        let cur = s.currentRun ?? null
        if (cur && cur.characterId !== 'CHR-09') {
          const sanitized = sanitizeDeckPiles(
            cur.deck,
            cur.hand,
            cur.drawPile,
            cur.discardPile,
            cur.exhaustPile,
            cur.characterId,
            false,
            cur.longTermMemoryPile,
            (cur.deferredReturnCards || []).map((d) => d.techniqueId)
          )
          cur = { ...cur, deck: sanitized.deck, hand: sanitized.hand, drawPile: sanitized.drawPile, discardPile: sanitized.discardPile }
        }
        if (cur) {
          cur = {
            ...cur,
            pendingEffects: cur.pendingEffects ?? [],
            longTermMemoryPile: cur.longTermMemoryPile ?? [],
            pendingHandMods: cur.pendingHandMods ?? null,
            reservedHandCards: cur.reservedHandCards ?? [],
            riskFailStreak: cur.riskFailStreak ?? 0,
            deferredReturnCards: cur.deferredReturnCards ?? [],
            echoStages: cur.echoStages ?? {},
            studyActionsToday: cur.studyActionsToday ?? 0,
            recentOfficeHoursCycle: cur.recentOfficeHoursCycle ?? null,
            activeTechniqueChoice: cur.activeTechniqueChoice ?? null,
            activeMandatoryTasks: cur.activeMandatoryTasks ?? cur.activeTasks,
            pendingMandatoryTasks: cur.pendingMandatoryTasks ?? [],
            allMandatoryTasksCompleted: cur.allMandatoryTasksCompleted ?? false,
            activeOptionalTasks: cur.activeOptionalTasks ?? [],
            offeredOptionalDefinitionIds: cur.offeredOptionalDefinitionIds ?? [],
            pendingOptionalTaskOffer: cur.pendingOptionalTaskOffer ?? null,
            pendingCompetitionContinue: cur.pendingCompetitionContinue ?? null,
            competitionIpkBonus: cur.competitionIpkBonus ?? 0,
            endgamePhase: cur.endgamePhase ?? null,
            pendingEndgameChoice: cur.pendingEndgameChoice ?? false,
          }
        }
        return {
          currentRun: cur,
          archive: s.archive ?? { unlockedEndings: [], completedRuns: [] },
          trainingArchive: s.trainingArchive ?? {},
          groupCharacterLocks: s.groupCharacterLocks ?? {},
          activeTrainingSession: s.activeTrainingSession ?? null,
        }
      },
      onRehydrateStorage: () => (state) => {
        if (state?.currentRun) {
          const cur = state.currentRun
          const sanitizedPins = sanitizePinsAndSelected(
            cur.activeTasks,
            cur.pinnedTaskIds ?? [],
            cur.selectedTaskId,
            cur.aiSlotTaskId,
            cur.characterId
          )
          let updatedRun: ActiveRunState = {
            ...cur,
            pinnedTaskIds: sanitizedPins.pinnedTaskIds,
            selectedTaskId: sanitizedPins.selectedTaskId,
            aiSlotTaskId: sanitizedPins.aiSlotTaskId,
          }
          if (cur.characterId !== 'CHR-09' && (new Set(cur.hand).size < cur.hand.length || new Set(cur.deck).size < cur.deck.length)) {
            const sanitized = sanitizeDeckPiles(cur.deck, cur.hand, cur.drawPile, cur.discardPile, cur.exhaustPile, cur.characterId, false)
            updatedRun = { ...updatedRun, deck: sanitized.deck, hand: sanitized.hand, drawPile: sanitized.drawPile, discardPile: sanitized.discardPile }
          }
          state.currentRun = updatedRun
        }
        if (state?.archive?.completedRuns?.length) {
          state.archive = { ...state.archive, completedRuns: pruneArchiveRuns(state.archive.completedRuns) }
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
