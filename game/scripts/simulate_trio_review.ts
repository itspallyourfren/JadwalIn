// game/scripts/simulate_trio_review.ts
// 300x Simulation Suite for Expert Characters CHR-08 Mahika, CHR-09 Rendra, and CHR-10 Rasheed
import './mock_storage'
import * as fs from 'fs'
import * as path from 'path'
import { useGameStore } from '../src/store/useGameStore'
import { useSettingsStore } from '../src/store/useSettingsStore'
import { checkLectureScheduled } from '../src/store/gameTurn'
import { generateDraftOptions } from '../src/engine/deck'
import { createRng } from '../src/engine/rng'
import { getChapter } from '../src/engine/formula'
import characterData from '../src/data/karakter.json'
import techniquesData from '../src/data/teknik.json'
import eventData from '../src/data/event_kampus.json'
import type { CampusEventData, CharacterId, EndingId, TechniqueId } from '../src/data/types'
import { getMahikaTaskTriageInfo } from '../src/engine/expertMechanics'
import { expertCanPinTask, expertCanClutchSubmit } from '../src/store/expertActionsHelper'

export type GeneralPersona =
  | 'Mahasiswa Seimbang'
  | 'Mahasiswa Ambisius'
  | 'Mahasiswa Santai'
  | 'Mahasiswa Deadliner'

export const PERSONA_CONFIGS: { persona: GeneralPersona; count: number }[] = [
  { persona: 'Mahasiswa Seimbang', count: 100 },
  { persona: 'Mahasiswa Ambisius', count: 80 },
  { persona: 'Mahasiswa Santai', count: 60 },
  { persona: 'Mahasiswa Deadliner', count: 60 },
]

export interface TrioRunMetrics {
  runIndex: number
  characterId: CharacterId
  characterName: string
  persona: GeneralPersona
  seed: number
  cyclesSurvived: number
  finalState: string
  endingId: EndingId | null
  isVictory: boolean
  gpa: number
  finalScore: number
  tasksCompleted: number
  tasksDropped: number
  taCompleted: boolean
  isClutchSubmitted: boolean
  absences: number
  finalStats: { energy: number; joy: number; stress: number }
  stepsTaken: number
  status: 'NORMAL' | 'ERROR'
  codeBlueCount?: number
  revivalCount?: number
  isCodeBlueRelapse?: boolean
  osceCompleted?: boolean
  triageDistribution?: { urgent: number; critical: number; alert: number; stable: number }
  theCourtCount?: number
  courtVariants?: string[]
  carpeDiemCount?: number
  judgementCount?: number
  neutralCourtCount?: number
  devilStacksPeak?: number
  aiSlotTaskCount?: number
  aiCrashCount?: number
  sudokuDebugResolved?: number
  aiDriftPeak?: number
}

export async function simulateTrioRun(
  charId: CharacterId,
  runIndex: number,
  seed: number,
  persona: GeneralPersona
): Promise<TrioRunMetrics> {
  useSettingsStore.getState().setStoryEnabled(false)
  const store = useGameStore.getState()
  store.quitToMainMenu()
  store.initRun(charId, seed)

  let steps = 0
  const maxSteps = 600
  const charName = characterData.find((c) => c.id === charId)?.name ?? charId

  let codeBlueTriggers = 0
  let revivalPlays = 0
  let isCodeBlueRelapse = false
  const triageStats = { urgent: 0, critical: 0, alert: 0, stable: 0 }

  let theCourtTriggers = 0
  const courtVariants: string[] = []
  let carpeDiemCount = 0
  let judgementCount = 0
  let neutralCourtCount = 0
  let devilStacksPeak = 0

  let aiSlotTaskCount = 0
  let aiCrashCount = 0
  let sudokuDebugResolved = 0
  let aiDriftPeak = 0
  let prevWasCrash = false

  while (steps < maxSteps) {
    steps++
    const run = useGameStore.getState().currentRun
    if (!run) break

    if (run.gameState === 'STATE_GAME_OVER' || run.gameState === 'STATE_RUN_COMPLETE') break
    if (run.gameState === 'STATE_FINALE_CLIMAX') {
      store.resolveFinalRun()
      break
    }

    if (charId === 'CHR-08') {
      if (run.isCodeBlue) codeBlueTriggers = Math.max(codeBlueTriggers, 1)
      if (run.finalEndingId === 'END_07' && (run.codeBluePhasesCount ?? 0) >= 8) isCodeBlueRelapse = true
    } else if (charId === 'CHR-09') {
      devilStacksPeak = Math.max(devilStacksPeak, run.devilStacks ?? 0)
    } else if (charId === 'CHR-10') {
      aiDriftPeak = Math.max(aiDriftPeak, run.aiDriftRisk ?? 0)
      if (run.isAiCatastrophicCrash && !prevWasCrash) aiCrashCount++
      prevWasCrash = run.isAiCatastrophicCrash ?? false
    }

    // 0. Card Draft
    if (run.cycle % 2 === 0 && run.lastDraftCycle !== run.cycle) {
      const rng = createRng(run.seed + run.cycle * 888)
      const chapter = getChapter(run.cycle)
      const options = generateDraftOptions(run.deck, rng, undefined, chapter)
      if (options.length > 0) {
        const sorted = [...options].sort((a, b) => {
          const score = (c: typeof a) => {
            if (persona === 'Mahasiswa Ambisius') return c.progress * 2.5 + c.understanding * 2.5 + c.joy * 1.5 - c.stress * 1.0
            if (persona === 'Mahasiswa Santai') return c.joy * 3.5 - (c.stress > 0 ? c.stress * 3.0 : c.stress * -2.0) + c.understanding * 1.5 + c.progress * 1.0
            if (persona === 'Mahasiswa Deadliner') return c.progress * 3.0 + c.understanding * 1.5 + c.joy * 1.5 - c.stress * 1.5
            return c.progress * 2.0 + c.understanding * 2.0 + c.joy * 2.5 - (c.stress > 0 ? c.stress * 2.0 : c.stress * -1.5)
          }
          return score(b) - score(a)
        })
        const picked = sorted[0]
        useGameStore.setState((s) => ({
          currentRun: s.currentRun ? {
            ...s.currentRun,
            deck: [...s.currentRun.deck, picked.id],
            drawPile: [...s.currentRun.drawPile, picked.id],
            lastDraftCycle: s.currentRun.cycle,
          } : null,
        }))
      } else {
        useGameStore.setState((s) => ({ currentRun: s.currentRun ? { ...s.currentRun, lastDraftCycle: s.currentRun.cycle } : null }))
      }
      continue
    }

    // 1. Campus Event
    if (run.pendingEventId) {
      const campusEvents = eventData as unknown as CampusEventData[]
      const evt = campusEvents.find((e) => e.id === run.pendingEventId) ?? campusEvents[0]
      let choice = evt.choiceA
      if (run.stats.stress >= 7) choice = evt.choiceA.stress <= evt.choiceB.stress ? evt.choiceA : evt.choiceB
      else if (run.stats.joy <= 2) choice = evt.choiceA.joy >= evt.choiceB.joy ? evt.choiceA : evt.choiceB
      else if (persona === 'Mahasiswa Ambisius') choice = evt.choiceA.understanding >= evt.choiceB.understanding ? evt.choiceA : evt.choiceB
      else if (persona === 'Mahasiswa Santai') choice = evt.choiceA.joy >= evt.choiceB.joy ? evt.choiceA : evt.choiceB
      else choice = (evt.choiceA.joy - evt.choiceA.stress >= evt.choiceB.joy - evt.choiceB.stress) ? evt.choiceA : evt.choiceB
      store.resolveCampusEvent(choice, evt.title)
      continue
    }

    // 2. Task Arrival
    if (run.pendingTaskArrival) {
      store.acceptArrivalTask()
      continue
    }

    // 3. Expert Resolvers
    if (charId === 'CHR-10' && (run.isAiCatastrophicCrash || run.isSudokuDebugOpen)) {
      sudokuDebugResolved++
      store.resolveSudokuDebug(true)
      continue
    }

    if (charId === 'CHR-08' && run.isCodeBlue) {
      if (run.hand.includes('TEK_37')) {
        revivalPlays++
        store.activateRevival()
        continue
      }
      store.executeQuickRest()
      continue
    }

    if (charId === 'CHR-09' && (run.isTheCourt || (run.courtCards && run.courtCards.length > 0))) {
      theCourtTriggers++
      if (run.courtVariant) courtVariants.push(run.courtVariant)
      const cards = run.courtCards ?? []
      let chosenIdx = 0
      const carpeIdx = cards.findIndex((c) => c.outcome === 'CARPE_DIEM')
      if (carpeIdx >= 0) {
        chosenIdx = carpeIdx
      } else {
        const safeIdx = cards.findIndex((c) => c.outcome !== 'JUDGEMENT')
        chosenIdx = safeIdx >= 0 ? safeIdx : 0
      }
      const picked = cards[chosenIdx]
      if (picked?.outcome === 'CARPE_DIEM') carpeDiemCount++
      else if (picked?.outcome === 'JUDGEMENT') judgementCount++
      else neutralCourtCount++
      store.resolveCourtChoice(chosenIdx)
      continue
    }

    // 4. Task Turn-In
    const activeTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE')
    const completedRegular = activeTasks.find((t) => t.scale !== 'Tugas Akhir' && t.progress >= t.targetProgress)
    if (completedRegular) {
      if (charId === 'CHR-08') {
        const triage = getMahikaTaskTriageInfo(completedRegular.remainingBabak, completedRegular.lifespanBabak || 28)
        if (triage.label === 'DARURAT') triageStats.urgent++
        else if (triage.label === 'KRITIS') triageStats.critical++
        else if (triage.label === 'WASPADA') triageStats.alert++
        else triageStats.stable++
      }
      store.turnInTask(completedRegular.id)
      continue
    }

    const taTask = activeTasks.find((t) => t.scale === 'Tugas Akhir')
    if (taTask && taTask.progress >= taTask.targetProgress) {
      store.turnInTask(taTask.id)
      continue
    }

    if (taTask && expertCanClutchSubmit(run) && taTask.progress / taTask.targetProgress >= 0.85) {
      if (run.cycle >= 15 || (persona === 'Mahasiswa Deadliner' && run.cycle >= 13)) {
        store.submitClutchFinalProject()
        continue
      }
    }

    // 5. Pin / Select Tasks
    let targetTaskId: string | null = null
    if (charId === 'CHR-10') {
      const currentAiTask = run.activeTasks.find((t) => t.id === run.aiSlotTaskId && t.status === 'ACTIVE')
      if (!currentAiTask) {
        const availableAi = activeTasks.find(
          (t) => (t.isAiCompatible || t.name.includes('[AI]')) && expertCanPinTask(run, t.id) && t.id !== run.pinnedTaskIds?.[0]
        )
        if (availableAi) {
          store.assignRasheedDocketSlot(2, availableAi.id)
          aiSlotTaskCount++
        }
      }
      const currentSlot1 = run.activeTasks.find((t) => run.pinnedTaskIds?.[0] === t.id && t.status === 'ACTIVE')
      if (currentSlot1) {
        targetTaskId = currentSlot1.id
      } else {
        const eligible = activeTasks.filter((t) => expertCanPinTask(run, t.id) && t.id !== run.aiSlotTaskId)
        if (eligible.length > 0) {
          eligible.sort((a, b) => a.remainingBabak - b.remainingBabak)
          const chosen = eligible[0]
          store.assignRasheedDocketSlot(1, chosen.id)
          targetTaskId = chosen.id
        }
      }
    } else if (charId === 'CHR-08') {
      const validCandidates = activeTasks.filter((t) => expertCanPinTask(run, t.id))
      if (validCandidates.length > 0) {
        validCandidates.sort((a, b) => {
          const tA = getMahikaTaskTriageInfo(a.remainingBabak, a.lifespanBabak || 28)
          const tB = getMahikaTaskTriageInfo(b.remainingBabak, b.lifespanBabak || 28)
          const scoreMap: Record<string, number> = { DARURAT: 4, KRITIS: 3, WASPADA: 2, STABIL: 1 }
          const sA = scoreMap[tA.label] ?? 1
          const sB = scoreMap[tB.label] ?? 1
          if (sA !== sB) return sB - sA
          return a.remainingBabak - b.remainingBabak
        })
        const topUrgent = validCandidates[0]
        const pinned = run.pinnedTaskIds ?? []
        if (!pinned.includes(topUrgent.id)) {
          if (pinned.length < 3) store.pinTask(topUrgent.id)
          else store.swapPinnedSlot(0, topUrgent.id)
        }
        store.setSelectedTaskId(topUrgent.id)
        targetTaskId = topUrgent.id
      }
    } else {
      const validCandidates = activeTasks.filter((t) => expertCanPinTask(run, t.id))
      let targetTask = validCandidates.find((t) => (run.pinnedTaskIds ?? []).includes(t.id))
      if (!targetTask && validCandidates.length > 0) {
        const sorted = [...validCandidates].sort((a, b) => {
          if (a.scale === 'Tugas Akhir') return run.cycle >= 9 ? -1 : 1
          if (b.scale === 'Tugas Akhir') return run.cycle >= 9 ? 1 : -1
          return a.remainingBabak - b.remainingBabak
        })
        targetTask = sorted[0]
        if (targetTask) {
          const pinned = run.pinnedTaskIds ?? []
          if (!pinned.includes(targetTask.id)) {
            if (pinned.length < 3) store.pinTask(targetTask.id)
            else store.swapPinnedSlot(0, targetTask.id)
          }
          store.setSelectedTaskId(targetTask.id)
        }
      }
      targetTaskId = targetTask?.id ?? run.selectedTaskId ?? null
    }

    // 6. Lecture Attendance
    const { isScheduled } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
    if (isScheduled) {
      let shouldAttend = true
      if (persona === 'Mahasiswa Ambisius') shouldAttend = run.stats.stress < 10
      else if (persona === 'Mahasiswa Santai') shouldAttend = run.stats.stress <= 7
      else shouldAttend = run.stats.stress <= 8
      store.handleLectureAction(shouldAttend)
      continue
    }

    // 7. Night Phase Sleep
    if (run.phase === 'Malam') {
      let shouldSleep = false
      if (persona === 'Mahasiswa Ambisius') shouldSleep = run.stats.energy <= 4 || run.stats.stress >= 7 || run.stats.joy <= 2
      else if (persona === 'Mahasiswa Santai') shouldSleep = run.stats.energy <= 7 || run.stats.stress >= 4 || run.stats.joy <= 4
      else if (persona === 'Mahasiswa Deadliner') shouldSleep = run.stats.energy <= 5 || run.stats.stress >= 6
      else shouldSleep = run.stats.energy <= 6 || run.stats.stress >= 5 || run.stats.joy <= 3
      if (shouldSleep) {
        store.advancePhase(true)
        continue
      }
    }

    // 8. Vitality & Mental Health Defense
    const availableEnergy = run.stats.energy + (run.energyReserve ?? 0)
    let needsRest = false
    if (persona === 'Mahasiswa Ambisius') needsRest = availableEnergy <= 1 || run.stats.stress >= 9 || run.stats.joy <= 1
    else if (persona === 'Mahasiswa Santai') needsRest = availableEnergy <= 3 || run.stats.stress >= 6 || run.stats.joy <= 3
    else if (persona === 'Mahasiswa Deadliner') needsRest = availableEnergy <= 2 || run.stats.stress >= 8 || run.stats.joy <= 2
    else needsRest = availableEnergy <= 2 || run.stats.stress >= 7 || run.stats.joy <= 2

    if (needsRest) {
      if (run.phase === 'Malam') store.advancePhase(true)
      else store.executeQuickRest()
      continue
    }

    // 9. Play Card Action
    const playableCards = run.hand
      .map((id, index) => ({ id, index, data: techniquesData.find((t) => t.id === id) }))
      .filter((c) => {
        if (!c.data || c.id === 'TEK_36' || c.id === 'TEK_37') return false
        const cost = c.id === 'TEK_17' ? 4 : c.id === 'TEK_33' ? (run.phase === 'Pagi' ? 2 : 0) : c.data.energy < 0 ? Math.abs(c.data.energy) : 0
        if (availableEnergy < cost) return false
        return c.data.timeRequirement === 'Bebas' || c.data.timeRequirement === run.phase
      })

    if (playableCards.length > 0) {
      playableCards.sort((a, b) => {
        const score = (item: typeof a) => {
          const c = item.data!
          if (c.id === 'TEK_38') return charId === 'CHR-09' && (run.devilStacks ?? 0) >= 3 ? 40 : 8
          let s = c.progress * 2.0 + c.understanding * 2.0 + c.joy * 2.5
          if (persona === 'Mahasiswa Ambisius') s = c.progress * 2.8 + c.understanding * 2.5 + c.joy * 1.5
          else if (persona === 'Mahasiswa Santai') {
            s = c.progress * 1.2 + c.understanding * 1.5 + c.joy * 4.0
            if (c.stress < 0) s += Math.abs(c.stress) * 8
          } else if (persona === 'Mahasiswa Deadliner') s = c.progress * 3.5 + c.understanding * 1.5 + c.joy * 1.5
          if (run.stats.joy <= 3 && c.joy > 0) s += c.joy * 20
          if (run.stats.stress >= 6 && c.stress > 0) s -= c.stress * 12
          if (c.stress < 0) s += Math.abs(c.stress) * 6
          return s
        }
        return score(b) - score(a)
      })
      const chosen = playableCards[0]
      store.executePlayCard(chosen.id as TechniqueId, (targetTaskId as any) ?? undefined, chosen.index)
      continue
    }

    // 10. Reroll or Rest
    if (run.rerollsLeft > 0 && run.phase !== 'Malam' && availableEnergy >= 2) {
      store.rerollHandAction()
      continue
    }
    if (run.phase === 'Malam') store.advancePhase(true)
    else store.executeQuickRest()
  }

  const finalRun = useGameStore.getState().currentRun
  const completedTasks = finalRun?.activeTasks.filter((t) => t.status === 'COMPLETED').length ?? 0
  const droppedTasks = finalRun?.activeTasks.filter((t) => t.status === 'DROPPED').length ?? 0
  const taDone = finalRun?.activeTasks.some((t) => t.scale === 'Tugas Akhir' && t.status === 'COMPLETED') ?? false
  const osceDone = finalRun?.activeTasks.some((t) => t.id === 'TSK-0824' && t.status === 'COMPLETED') ?? false

  return {
    runIndex,
    characterId: charId,
    characterName: charName,
    persona,
    seed,
    cyclesSurvived: Math.min(16, finalRun?.cycle ?? 1),
    finalState: finalRun?.gameState ?? 'UNKNOWN',
    endingId: finalRun?.finalEndingId ?? null,
    isVictory: finalRun?.gameState === 'STATE_RUN_COMPLETE',
    gpa: finalRun?.finalGpa ?? 0,
    finalScore: finalRun?.finalScore ?? 0,
    tasksCompleted: completedTasks,
    tasksDropped: droppedTasks,
    taCompleted: taDone || osceDone,
    isClutchSubmitted: finalRun?.isClutchSubmitted ?? false,
    absences: finalRun?.absenceCount ?? 0,
    finalStats: {
      energy: finalRun?.stats.energy ?? 0,
      joy: finalRun?.stats.joy ?? 0,
      stress: finalRun?.stats.stress ?? 0,
    },
    stepsTaken: steps,
    status: steps < maxSteps ? 'NORMAL' : 'ERROR',
    codeBlueCount: codeBlueTriggers,
    revivalCount: revivalPlays,
    isCodeBlueRelapse,
    osceCompleted: osceDone,
    triageDistribution: triageStats,
    theCourtCount: theCourtTriggers,
    courtVariants,
    carpeDiemCount,
    judgementCount,
    neutralCourtCount,
    devilStacksPeak,
    aiSlotTaskCount,
    aiCrashCount,
    sudokuDebugResolved,
    aiDriftPeak,
  }
}

export interface TrioBatchSummary {
  characterId: CharacterId
  characterName: string
  totalRuns: number
  victories: number
  defeats: number
  victoryRatePct: number
  endingCounts: Record<string, number>
  gpaMean: number
  gpaMedian: number
  gpaMin: number
  gpaMax: number
  gpaStdDev: number
  scoreMean: number
  cyclesSurvivedMean: number
  fullSemesterPct: number
  tasksCompletedMean: number
  tasksDroppedMean: number
  taCompletedPct: number
  clutchSubmitPct: number
  finalStatsMean: { energy: number; joy: number; stress: number }
  personaBreakdown: Record<string, { total: number; victories: number; winRate: number; gpaMean: number }>
  characterSpecific: Record<string, any>
}

export function computeTrioSummary(charId: CharacterId, runs: TrioRunMetrics[]): TrioBatchSummary {
  const charName = runs[0]?.characterName ?? charId
  const total = runs.length
  const victories = runs.filter((r) => r.isVictory).length
  const defeats = total - victories
  const victoryRatePct = Number(((victories / total) * 100).toFixed(1))

  const endingCounts: Record<string, number> = {}
  for (const r of runs) {
    const k = r.endingId ?? r.finalState
    endingCounts[k] = (endingCounts[k] ?? 0) + 1
  }

  const gpas = runs.map((r) => r.gpa).sort((a, b) => a - b)
  const gpaMean = Number((gpas.reduce((acc, v) => acc + v, 0) / total).toFixed(2))
  const gpaMedian = Number((gpas[Math.floor(total / 2)] ?? 0).toFixed(2))
  const gpaMin = Number((gpas[0] ?? 0).toFixed(2))
  const gpaMax = Number((gpas[total - 1] ?? 0).toFixed(2))
  const variance = gpas.reduce((acc, v) => acc + Math.pow(v - gpaMean, 2), 0) / total
  const gpaStdDev = Number(Math.sqrt(variance).toFixed(2))

  const scores = runs.map((r) => r.finalScore)
  const scoreMean = Math.round(scores.reduce((a, b) => a + b, 0) / total)

  const cyclesSurvived = runs.map((r) => r.cyclesSurvived)
  const cyclesSurvivedMean = Number((cyclesSurvived.reduce((a, b) => a + b, 0) / total).toFixed(1))
  const fullSemesterPct = Number(((runs.filter((r) => r.cyclesSurvived === 16).length / total) * 100).toFixed(1))

  const tasksCompletedMean = Number((runs.reduce((a, b) => a + b.tasksCompleted, 0) / total).toFixed(1))
  const tasksDroppedMean = Number((runs.reduce((a, b) => a + b.tasksDropped, 0) / total).toFixed(1))
  const taCompletedPct = Number(((runs.filter((r) => r.taCompleted).length / total) * 100).toFixed(1))
  const clutchSubmitPct = Number(((runs.filter((r) => r.isClutchSubmitted).length / total) * 100).toFixed(1))

  const finalStatsMean = {
    energy: Number((runs.reduce((a, b) => a + b.finalStats.energy, 0) / total).toFixed(1)),
    joy: Number((runs.reduce((a, b) => a + b.finalStats.joy, 0) / total).toFixed(1)),
    stress: Number((runs.reduce((a, b) => a + b.finalStats.stress, 0) / total).toFixed(1)),
  }

  const personaBreakdown: Record<string, { total: number; victories: number; winRate: number; gpaMean: number }> = {}
  for (const cfg of PERSONA_CONFIGS) {
    const pRuns = runs.filter((r) => r.persona === cfg.persona)
    const pWins = pRuns.filter((r) => r.isVictory).length
    const pGpas = pRuns.map((r) => r.gpa)
    const pGpaMean = pGpas.length > 0 ? Number((pGpas.reduce((a, b) => a + b, 0) / pGpas.length).toFixed(2)) : 0
    personaBreakdown[cfg.persona] = {
      total: pRuns.length,
      victories: pWins,
      winRate: pRuns.length > 0 ? Number(((pWins / pRuns.length) * 100).toFixed(1)) : 0,
      gpaMean: pGpaMean,
    }
  }

  const characterSpecific: Record<string, any> = {}
  if (charId === 'CHR-08') {
    const codeBlueRuns = runs.filter((r) => (r.codeBlueCount ?? 0) > 0)
    characterSpecific.codeBlueOccurrences = codeBlueRuns.length
    characterSpecific.codeBlueRatePct = Number(((codeBlueRuns.length / total) * 100).toFixed(1))
    characterSpecific.revivalTotal = runs.reduce((a, b) => a + (b.revivalCount ?? 0), 0)
    characterSpecific.codeBlueRelapseCount = runs.filter((r) => r.isCodeBlueRelapse).length
    characterSpecific.osceCompletedPct = Number(((runs.filter((r) => r.osceCompleted).length / total) * 100).toFixed(1))
    characterSpecific.totalUrgentTriage = runs.reduce((a, b) => a + (b.triageDistribution?.urgent ?? 0), 0)
    characterSpecific.totalCriticalTriage = runs.reduce((a, b) => a + (b.triageDistribution?.critical ?? 0), 0)
  } else if (charId === 'CHR-09') {
    const courtRuns = runs.filter((r) => (r.theCourtCount ?? 0) > 0)
    characterSpecific.theCourtOccurrences = courtRuns.length
    characterSpecific.theCourtRatePct = Number(((courtRuns.length / total) * 100).toFixed(1))
    characterSpecific.totalTheCourtTriggers = runs.reduce((a, b) => a + (b.theCourtCount ?? 0), 0)
    characterSpecific.carpeDiemTotal = runs.reduce((a, b) => a + (b.carpeDiemCount ?? 0), 0)
    characterSpecific.judgementTotal = runs.reduce((a, b) => a + (b.judgementCount ?? 0), 0)
    characterSpecific.neutralCourtTotal = runs.reduce((a, b) => a + (b.neutralCourtCount ?? 0), 0)
    characterSpecific.avgDevilPeak = Number((runs.reduce((a, b) => a + (b.devilStacksPeak ?? 0), 0) / total).toFixed(1))
  } else if (charId === 'CHR-10') {
    const crashRuns = runs.filter((r) => (r.aiCrashCount ?? 0) > 0)
    characterSpecific.aiCrashOccurrences = crashRuns.length
    characterSpecific.aiCrashRatePct = Number(((crashRuns.length / total) * 100).toFixed(1))
    characterSpecific.totalAiCrashes = runs.reduce((a, b) => a + (b.aiCrashCount ?? 0), 0)
    characterSpecific.sudokuDebugResolvedTotal = runs.reduce((a, b) => a + (b.sudokuDebugResolved ?? 0), 0)
    characterSpecific.aiSlotTasksTotal = runs.reduce((a, b) => a + (b.aiSlotTaskCount ?? 0), 0)
    characterSpecific.avgAiDriftPeak = Number((runs.reduce((a, b) => a + (b.aiDriftPeak ?? 0), 0) / total).toFixed(1))
  }

  return {
    characterId: charId,
    characterName: charName,
    totalRuns: total,
    victories,
    defeats,
    victoryRatePct,
    endingCounts,
    gpaMean,
    gpaMedian,
    gpaMin,
    gpaMax,
    gpaStdDev,
    scoreMean,
    cyclesSurvivedMean,
    fullSemesterPct,
    tasksCompletedMean,
    tasksDroppedMean,
    taCompletedPct,
    clutchSubmitPct,
    finalStatsMean,
    personaBreakdown,
    characterSpecific,
  }
}

export async function runAllTrioSimulations(): Promise<{
  summaries: TrioBatchSummary[]
  allRuns: Record<CharacterId, TrioRunMetrics[]>
}> {
  const characters: CharacterId[] = ['CHR-08', 'CHR-09', 'CHR-10']
  const allSummaries: TrioBatchSummary[] = []
  const allRuns: Record<string, TrioRunMetrics[]> = {}

  console.log('🚀 Starting 300x General Player Simulation for Trio: Mahika, Rendra, and Rasheed...')
  for (const charId of characters) {
    const charName = characterData.find((c) => c.id === charId)?.name ?? charId
    console.log(`\n▶ Simulating ${charName} (${charId}) - 300 runs across 4 General Player Personas...`)
    const charRuns: TrioRunMetrics[] = []
    let runCounter = 0

    for (const pConfig of PERSONA_CONFIGS) {
      for (let i = 0; i < pConfig.count; i++) {
        runCounter++
        const seed = 50000 + runCounter * 17 + i * 31
        const metrics = await simulateTrioRun(charId, runCounter, seed, pConfig.persona)
        charRuns.push(metrics)
        if (runCounter % 50 === 0 || runCounter === 300) {
          console.log(`  [${charName}] ${runCounter}/300 runs completed (${metrics.persona} - ${metrics.isVictory ? 'WIN' : 'LOSS'}, GPA: ${metrics.gpa.toFixed(2)})`)
        }
      }
    }

    const summary = computeTrioSummary(charId, charRuns)
    allSummaries.push(summary)
    allRuns[charId] = charRuns
    console.log(`✔ Finished ${charName}: Win Rate ${summary.victoryRatePct}%, Avg GPA: ${summary.gpaMean}, Full Semester: ${summary.fullSemesterPct}%`)
  }

  const outputPath = path.resolve(process.cwd(), 'scripts', 'trio_simulation_results.json')
  fs.writeFileSync(outputPath, JSON.stringify({ summaries: allSummaries, timestamp: new Date().toISOString() }, null, 2), 'utf-8')
  console.log(`\n💾 Saved detailed batch metrics to ${outputPath}`)
  console.log('\n=== DETAILED SUMMARY JSON ===')
  console.log(JSON.stringify(allSummaries, null, 2))
  return { summaries: allSummaries, allRuns: allRuns as Record<CharacterId, TrioRunMetrics[]> }
}

if (process.argv[1]?.includes('simulate_trio_review')) {
  runAllTrioSimulations()
    .then(() => {
      console.log('\n🎉 All 900 simulations completed successfully!')
      process.exit(0)
    })
    .catch((err) => {
      console.error('Fatal simulation error:', err)
      process.exit(1)
    })
}
