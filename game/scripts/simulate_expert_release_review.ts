// game/scripts/simulate_expert_release_review.ts
// Authoritative 250x Simulation Suite for Expert Characters (CHR-07 Bhumi, CHR-08 Mahika, CHR-09 Rendra)
import './mock_storage'
import * as fs from 'fs'
import * as path from 'path'
import { useGameStore } from '../src/store/useGameStore'
import { checkLectureScheduled } from '../src/store/gameTurn'
import { generateDraftOptions } from '../src/engine/deck'
import { createRng } from '../src/engine/rng'
import { getChapter } from '../src/engine/formula'
import characterData from '../src/data/karakter.json'
import techniquesData from '../src/data/teknik.json'
import eventData from '../src/data/event_kampus.json'
import type { CampusEventData, CharacterId, EndingId, TechniqueId } from '../src/data/types'
import { expertCanPinTask } from '../src/store/expertActionsHelper'

export type PersonaType = 'Prudent Academic' | 'Aggressive Overachiever' | 'Casual Player' | 'Stress Tester'

export const PERSONA_DISTRIBUTION: { persona: PersonaType; count: number }[] = [
  { persona: 'Prudent Academic', count: 100 },
  { persona: 'Aggressive Overachiever', count: 75 },
  { persona: 'Casual Player', count: 50 },
  { persona: 'Stress Tester', count: 25 },
]

export interface CharacterRunMetrics {
  runIndex: number
  characterId: CharacterId
  characterName: string
  persona: PersonaType
  seed: number
  cyclesSurvived: number
  finalState: string
  endingId: EndingId | null
  isVictory: boolean
  gpa: number
  finalScore: number
  tasksCompleted: number
  tasksDropped: number
  absences: number
  finalStats: { energy: number; joy: number; stress: number }
  stepsTaken: number
  status: 'NORMAL' | 'ERROR'
  errorNote?: string

  // Mahika telemetry
  codeBlueCount?: number
  revivalCount?: number
  isCodeBlueRelapse?: boolean
  osceCompleted?: boolean

  // Bhumi telemetry
  adaptPlayedCount?: number
  overwhelmedCount?: number
  overwhelmedSurvivedCount?: number
  energyReservePeak?: number
  burdenPeak?: number

  // Rendra telemetry
  theCourtCount?: number
  courtVariants?: string[]
  carpeDiemCount?: number
  judgementCount?: number
  neutralCourtCount?: number
  devilStacksPeak?: number
  taCompleted?: boolean
}

export async function simulateExpertRun(
  charId: CharacterId,
  runIndex: number,
  seed: number,
  persona: PersonaType
): Promise<CharacterRunMetrics> {
  const store = useGameStore.getState()
  store.quitToMainMenu()
  store.initRun(charId, seed)

  let steps = 0
  const maxSteps = 550
  const charName = characterData.find((c) => c.id === charId)?.name ?? charId

  // Telemetry
  let codeBlueTriggers = 0
  let revivalPlays = 0
  let isCodeBlueRelapse = false
  let adaptPlays = 0
  let overwhelmedTriggers = 0
  let overwhelmedSurvived = 0
  let energyReservePeak = 0
  let burdenPeak = 0
  let theCourtTriggers = 0
  const courtVariants: string[] = []
  let carpeDiemCount = 0
  let judgementCount = 0
  let neutralCourtCount = 0
  let devilStacksPeak = 0

  let prevWasOverwhelmed = false

  while (steps < maxSteps) {
    steps++
    const run = useGameStore.getState().currentRun
    if (!run) break

    // Terminal states
    if (run.gameState === 'STATE_GAME_OVER' || run.gameState === 'STATE_RUN_COMPLETE') {
      break
    }

    if (run.gameState === 'STATE_FINALE_CLIMAX') {
      store.resolveFinalRun()
      break
    }

    // Dynamic telemetry updates
    if (charId === 'CHR-07') {
      energyReservePeak = Math.max(energyReservePeak, run.energyReserve ?? 0)
      burdenPeak = Math.max(burdenPeak, run.burdenStacks ?? 0)
      if (run.isOverwhelmed && !prevWasOverwhelmed) {
        overwhelmedTriggers++
      }
      if (!run.isOverwhelmed && prevWasOverwhelmed) {
        overwhelmedSurvived++
      }
      prevWasOverwhelmed = run.isOverwhelmed ?? false
    }

    if (charId === 'CHR-08') {
      if (run.isCodeBlue) {
        codeBlueTriggers = Math.max(codeBlueTriggers, 1)
      }
      if (run.finalEndingId === 'END_07' && (run.codeBluePhasesCount ?? 0) >= 8) {
        isCodeBlueRelapse = true
      }
    }

    if (charId === 'CHR-09') {
      devilStacksPeak = Math.max(devilStacksPeak, run.devilStacks ?? 0)
    }

    // 0. Card Draft
    if (run.cycle % 2 === 0 && run.lastDraftCycle !== run.cycle) {
      const rng = createRng(run.seed + run.cycle * 999)
      const chapter = getChapter(run.cycle)
      const options = generateDraftOptions(run.deck, rng, undefined, chapter)
      if (options.length > 0) {
        const sorted = [...options].sort((a, b) => {
          const score = (c: typeof a) => {
            if (persona === 'Stress Tester') return c.stress * 4 - c.joy * 2 + c.progress
            if (persona === 'Aggressive Overachiever') return c.progress * 2.5 + c.understanding * 2.0 - c.stress * 1.5
            return c.progress * 1.5 + c.understanding * 2.0 + c.joy * 3.0 - (c.stress > 0 ? c.stress * 2.5 : c.stress * -2.0)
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
        useGameStore.setState((s) => ({
          currentRun: s.currentRun ? { ...s.currentRun, lastDraftCycle: s.currentRun.cycle } : null,
        }))
      }
      continue
    }

    // 1. Campus Event
    if (run.pendingEventId) {
      const campusEvents = eventData as unknown as CampusEventData[]
      const evt = campusEvents.find((e) => e.id === run.pendingEventId) ?? campusEvents[0]
      let choice = evt.choiceA
      if (persona === 'Stress Tester') {
        choice = evt.choiceA.stress >= evt.choiceB.stress ? evt.choiceA : evt.choiceB
      } else if (run.stats.stress >= 7) {
        choice = evt.choiceA.stress <= evt.choiceB.stress ? evt.choiceA : evt.choiceB
      } else if (run.stats.joy <= 2) {
        choice = evt.choiceA.joy >= evt.choiceB.joy ? evt.choiceA : evt.choiceB
      } else {
        choice = evt.choiceA.joy >= evt.choiceB.joy ? evt.choiceA : evt.choiceB
      }
      store.resolveCampusEvent(choice, evt.title)
      continue
    }

    // 2. Task Arrival
    if (run.pendingTaskArrival) {
      store.acceptArrivalTask()
      continue
    }

    // 3. Special Character Mechanics
    // 3.1 Rendra: The Court
    if (charId === 'CHR-09' && (run.isTheCourt || (run.courtCards && run.courtCards.length > 0))) {
      theCourtTriggers++
      if (run.courtVariant) courtVariants.push(run.courtVariant)
      const cards = run.courtCards ?? []
      let chosenIdx = 0
      if (persona === 'Prudent Academic' || persona === 'Aggressive Overachiever') {
        const carpeIdx = cards.findIndex((c) => c.outcome === 'CARPE_DIEM')
        if (carpeIdx >= 0) chosenIdx = carpeIdx
        else {
          const nonJudgementIdx = cards.findIndex((c) => c.outcome !== 'JUDGEMENT')
          chosenIdx = nonJudgementIdx >= 0 ? nonJudgementIdx : 0
        }
      } else {
        chosenIdx = steps % (cards.length || 1)
      }

      const pickedCard = cards[chosenIdx]
      if (pickedCard?.outcome === 'CARPE_DIEM') carpeDiemCount++
      else if (pickedCard?.outcome === 'JUDGEMENT') judgementCount++
      else neutralCourtCount++

      store.resolveCourtChoice(chosenIdx)
      continue
    }

    // 3.2 Mahika: Code Blue Revival
    if (charId === 'CHR-08' && run.isCodeBlue) {
      if (run.hand.includes('TEK_37')) {
        revivalPlays++
        store.activateRevival()
        continue
      }
      // No revival yet in hand -> rest defensively to survive next phase
      store.executeQuickRest()
      continue
    }

    // 3.3 Bhumi: Morning Adapt Play
    if (charId === 'CHR-07' && run.phase === 'Pagi' && !run.isOverwhelmed && run.hand.includes('TEK_36') && run.stats.stress > 0) {
      if (persona !== 'Stress Tester' || run.stats.stress >= 3) {
        adaptPlays++
        store.activateAdapt()
        continue
      }
    }

    // 4. Task Turn-In
    const activeTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE')
    const completedRegular = activeTasks.find((t) => t.scale !== 'Tugas Akhir' && t.progress >= t.targetProgress)
    if (completedRegular) {
      store.turnInTask(completedRegular.id)
      continue
    }

    const taTask = activeTasks.find((t) => t.scale === 'Tugas Akhir')
    if (taTask && taTask.progress >= taTask.targetProgress) {
      store.turnInTask(taTask.id)
      continue
    }

    // 5. Pin & Select Tasks
    const validCandidates = activeTasks.filter((t) => expertCanPinTask(run, t.id))
    let targetTask = validCandidates.find((t) => (run.pinnedTaskIds ?? []).includes(t.id))

    if (!targetTask && validCandidates.length > 0) {
      const urgentNonTa = validCandidates
        .filter((t) => t.scale !== 'Tugas Akhir')
        .sort((a, b) => a.remainingBabak - b.remainingBabak)

      targetTask = urgentNonTa[0] ?? validCandidates[0]
      if (targetTask) {
        const pinned = run.pinnedTaskIds ?? []
        if (!pinned.includes(targetTask.id)) {
          if (pinned.length < 3) store.pinTask(targetTask.id)
          else store.swapPinnedSlot(0, targetTask.id)
        }
        store.setSelectedTaskId(targetTask.id)
      }
    }

    // 6. Scheduled Lecture
    const { isScheduled } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
    if (isScheduled) {
      const shouldAttend = persona === 'Stress Tester' ? run.stats.stress < 9 : run.stats.stress <= 8
      store.handleLectureAction(shouldAttend)
      continue
    }

    // 7. Night Phase Sleep Decision
    if (run.phase === 'Malam') {
      const shouldSleep =
        persona === 'Prudent Academic'
          ? run.stats.energy <= 7 || run.stats.stress >= 4 || run.stats.joy <= 3
          : persona === 'Aggressive Overachiever'
          ? run.stats.energy <= 5 || run.stats.stress >= 6 || run.stats.joy <= 2
          : persona === 'Casual Player'
          ? run.stats.energy <= 6 || run.stats.stress >= 5 || run.stats.joy <= 3
          : run.stats.energy <= 3

      if (shouldSleep) {
        store.advancePhase(true)
        continue
      }
    }

    // 8. Vitality & Apathy Defense (Rest if Energy <= 2, Stress >= 7, or Joy <= 2)
    const availableEnergy = run.stats.energy + (run.energyReserve ?? 0)
    const needsRest =
      persona === 'Prudent Academic'
        ? availableEnergy <= 2 || run.stats.stress >= 7 || run.stats.joy <= 2 || (run.isOverwhelmed && run.stats.stress >= 6)
        : persona === 'Aggressive Overachiever'
        ? availableEnergy <= 1 || run.stats.stress >= 9 || run.stats.joy <= 1
        : persona === 'Casual Player'
        ? availableEnergy <= 2 || run.stats.stress >= 8 || run.stats.joy <= 2
        : availableEnergy <= 0

    if (needsRest) {
      if (run.phase === 'Malam') store.advancePhase(true)
      else store.executeQuickRest()
      continue
    }

    // 9. Play Card Action
    const playableCards = run.hand
      .map((id, index) => ({ id, index, data: techniquesData.find((t) => t.id === id) }))
      .filter((c) => {
        if (!c.data) return false
        if (c.id === 'TEK_36') return false
        if (c.id === 'TEK_37') return false
        const cost = c.id === 'TEK_17' ? 4 : c.id === 'TEK_33' ? (run.phase === 'Pagi' ? 2 : 0) : c.data.energy < 0 ? Math.abs(c.data.energy) : 0
        if (availableEnergy < cost) return false
        return c.data.timeRequirement === 'Bebas' || c.data.timeRequirement === run.phase
      })

    if (playableCards.length > 0) {
      playableCards.sort((a, b) => {
        const score = (item: typeof a) => {
          const c = item.data!
          if (c.id === 'TEK_38') {
            if (charId === 'CHR-09' && (run.devilStacks ?? 0) >= 3) return 50
            return 10
          }
          let s = c.progress * 2.0 + c.understanding * 2.0 + c.joy * 3.0
          if (run.stats.joy <= 3 && c.joy > 0) s += c.joy * 15 // Strong anti-apathy bias
          if (run.stats.stress >= 6 && c.stress > 0) s -= c.stress * 10
          if (c.stress < 0) s += Math.abs(c.stress) * 6
          return s
        }
        return score(b) - score(a)
      })

      const chosen = playableCards[0]
      store.executePlayCard(chosen.id as TechniqueId, targetTask?.id ?? run.selectedTaskId ?? undefined, chosen.index)
      continue
    }

    // 10. No Playable Card: Reroll or Rest
    if (run.rerollsLeft > 0 && run.phase !== 'Malam' && availableEnergy >= 2) {
      store.rerollHandAction()
      continue
    }

    // Fallback: Rest or Advance
    if (run.phase === 'Malam') {
      store.advancePhase(true)
    } else {
      store.executeQuickRest()
    }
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
    absences: finalRun?.absenceCount ?? 0,
    finalStats: {
      energy: finalRun?.stats.energy ?? 0,
      joy: finalRun?.stats.joy ?? 0,
      stress: finalRun?.stats.stress ?? 0,
    },
    stepsTaken: steps,
    status: steps < maxSteps ? 'NORMAL' : 'ERROR',
    errorNote: steps >= maxSteps ? 'Exceeded max steps (possible deadlock)' : undefined,

    // Telemetry
    codeBlueCount: codeBlueTriggers,
    revivalCount: revivalPlays,
    isCodeBlueRelapse,
    osceCompleted: osceDone,

    adaptPlayedCount: adaptPlays,
    overwhelmedCount: overwhelmedTriggers,
    overwhelmedSurvivedCount: overwhelmedSurvived,
    energyReservePeak,
    burdenPeak,

    theCourtCount: theCourtTriggers,
    courtVariants,
    carpeDiemCount,
    judgementCount,
    neutralCourtCount,
    devilStacksPeak,
    taCompleted: taDone,
  }
}

export interface CharacterBatchSummary {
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
  scoreMin: number
  scoreMax: number
  cyclesSurvivedMean: number
  fullSemesterPct: number
  tasksCompletedMean: number
  tasksDroppedMean: number
  finalStatsMean: { energy: number; joy: number; stress: number }
  errorsCount: number

  // Character specific
  specificMetrics: Record<string, any>
}

export function computeSummary(charId: CharacterId, runs: CharacterRunMetrics[]): CharacterBatchSummary {
  const charName = runs[0]?.characterName ?? charId
  const total = runs.length
  const victories = runs.filter((r) => r.isVictory).length
  const defeats = total - victories
  const victoryRatePct = Number(((victories / total) * 100).toFixed(1))

  const endingCounts: Record<string, number> = {}
  for (const r of runs) {
    const k = r.endingId ?? 'NONE'
    endingCounts[k] = (endingCounts[k] ?? 0) + 1
  }

  const gpas = runs.map((r) => r.gpa).sort((a, b) => a - b)
  const gpaMean = Number((gpas.reduce((s, g) => s + g, 0) / total).toFixed(2))
  const gpaMedian = gpas[Math.floor(total / 2)]
  const gpaMin = gpas[0]
  const gpaMax = gpas[total - 1]
  const variance = gpas.reduce((s, g) => s + Math.pow(g - gpaMean, 2), 0) / total
  const gpaStdDev = Number(Math.sqrt(variance).toFixed(2))

  const scores = runs.map((r) => r.finalScore)
  const scoreMean = Math.round(scores.reduce((s, sc) => s + sc, 0) / total)
  const scoreMin = Math.min(...scores)
  const scoreMax = Math.max(...scores)

  const cycles = runs.map((r) => r.cyclesSurvived)
  const cyclesSurvivedMean = Number((cycles.reduce((s, c) => s + c, 0) / total).toFixed(1))
  const fullSemesterPct = Number(((runs.filter((r) => r.cyclesSurvived >= 16).length / total) * 100).toFixed(1))

  const tasksCompletedMean = Number((runs.reduce((s, r) => s + r.tasksCompleted, 0) / total).toFixed(1))
  const tasksDroppedMean = Number((runs.reduce((s, r) => s + r.tasksDropped, 0) / total).toFixed(1))

  const finalStatsMean = {
    energy: Number((runs.reduce((s, r) => s + r.finalStats.energy, 0) / total).toFixed(1)),
    joy: Number((runs.reduce((s, r) => s + r.finalStats.joy, 0) / total).toFixed(1)),
    stress: Number((runs.reduce((s, r) => s + r.finalStats.stress, 0) / total).toFixed(1)),
  }

  const errorsCount = runs.filter((r) => r.status === 'ERROR').length

  const specificMetrics: Record<string, any> = {}
  if (charId === 'CHR-08') {
    const codeBlueRuns = runs.filter((r) => (r.codeBlueCount ?? 0) > 0).length
    const revivalTotal = runs.reduce((s, r) => s + (r.revivalCount ?? 0), 0)
    const relapseRuns = runs.filter((r) => r.isCodeBlueRelapse).length
    const osceDoneCount = runs.filter((r) => r.osceCompleted).length
    specificMetrics['runsWithCodeBlue'] = codeBlueRuns
    specificMetrics['codeBlueTriggerRatePct'] = Number(((codeBlueRuns / total) * 100).toFixed(1))
    specificMetrics['totalRevivalPlays'] = revivalTotal
    specificMetrics['revivalPerCodeBlue'] = codeBlueRuns > 0 ? Number((revivalTotal / codeBlueRuns).toFixed(2)) : 0
    specificMetrics['codeBlueRelapseBurnoutDeaths'] = relapseRuns
    specificMetrics['osceCompletionCount'] = osceDoneCount
    specificMetrics['osceCompletionRatePct'] = Number(((osceDoneCount / total) * 100).toFixed(1))
  } else if (charId === 'CHR-07') {
    const adaptTotal = runs.reduce((s, r) => s + (r.adaptPlayedCount ?? 0), 0)
    const overwhelmedRuns = runs.filter((r) => (r.overwhelmedCount ?? 0) > 0).length
    const overwhelmedTotal = runs.reduce((s, r) => s + (r.overwhelmedCount ?? 0), 0)
    const overwhelmedSurvivedTotal = runs.reduce((s, r) => s + (r.overwhelmedSurvivedCount ?? 0), 0)
    const reservePeakMean = Number((runs.reduce((s, r) => s + (r.energyReservePeak ?? 0), 0) / total).toFixed(1))
    const burdenPeakMean = Number((runs.reduce((s, r) => s + (r.burdenPeak ?? 0), 0) / total).toFixed(1))
    specificMetrics['totalAdaptPlays'] = adaptTotal
    specificMetrics['adaptPlaysPerRunMean'] = Number((adaptTotal / total).toFixed(1))
    specificMetrics['runsWithOverwhelmed'] = overwhelmedRuns
    specificMetrics['overwhelmedRunRatePct'] = Number(((overwhelmedRuns / total) * 100).toFixed(1))
    specificMetrics['totalOverwhelmedEpisodes'] = overwhelmedTotal
    specificMetrics['totalOverwhelmedSurvived'] = overwhelmedSurvivedTotal
    specificMetrics['overwhelmedSurvivalRatePct'] = overwhelmedTotal > 0 ? Number(((overwhelmedSurvivedTotal / overwhelmedTotal) * 100).toFixed(1)) : 100
    specificMetrics['energyReservePeakMean'] = reservePeakMean
    specificMetrics['burdenPeakMean'] = burdenPeakMean
  } else if (charId === 'CHR-09') {
    const courtRuns = runs.filter((r) => (r.theCourtCount ?? 0) > 0).length
    const courtTotal = runs.reduce((s, r) => s + (r.theCourtCount ?? 0), 0)
    const carpeTotal = runs.reduce((s, r) => s + (r.carpeDiemCount ?? 0), 0)
    const judgeTotal = runs.reduce((s, r) => s + (r.judgementCount ?? 0), 0)
    const neutralTotal = runs.reduce((s, r) => s + (r.neutralCourtCount ?? 0), 0)
    const taCompletedCount = runs.filter((r) => r.taCompleted).length
    const devilPeakMean = Number((runs.reduce((s, r) => s + (r.devilStacksPeak ?? 0), 0) / total).toFixed(1))

    const variantCounts: Record<string, number> = {}
    for (const r of runs) {
      for (const v of r.courtVariants ?? []) {
        variantCounts[v] = (variantCounts[v] ?? 0) + 1
      }
    }

    specificMetrics['runsWithTheCourt'] = courtRuns
    specificMetrics['theCourtRunRatePct'] = Number(((courtRuns / total) * 100).toFixed(1))
    specificMetrics['totalCourtTrials'] = courtTotal
    specificMetrics['courtTrialsPerRunMean'] = Number((courtTotal / total).toFixed(1))
    specificMetrics['courtOutcomes'] = {
      carpeDiem: carpeTotal,
      judgement: judgeTotal,
      neutral: neutralTotal,
    }
    specificMetrics['courtVariantsBreakdown'] = variantCounts
    specificMetrics['devilStacksPeakMean'] = devilPeakMean
    specificMetrics['taCompletedCount'] = taCompletedCount
    specificMetrics['taCompletionRatePct'] = Number(((taCompletedCount / total) * 100).toFixed(1))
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
    scoreMin,
    scoreMax,
    cyclesSurvivedMean,
    fullSemesterPct,
    tasksCompletedMean,
    tasksDroppedMean,
    finalStatsMean,
    errorsCount,
    specificMetrics,
  }
}

async function run250BatchForCharacter(charId: CharacterId): Promise<{ runs: CharacterRunMetrics[]; summary: CharacterBatchSummary }> {
  const runs: CharacterRunMetrics[] = []
  let globalIndex = 0

  console.log(`\n============================================================`)
  console.log(`Starting 250x Simulation for ${charId}...`)
  console.log(`============================================================`)

  for (const dist of PERSONA_DISTRIBUTION) {
    console.log(`  > Persona [${dist.persona}]: Running ${dist.count} simulations...`)
    for (let i = 0; i < dist.count; i++) {
      globalIndex++
      const seed = 50000 + globalIndex * 173 + (charId === 'CHR-07' ? 1000 : charId === 'CHR-08' ? 2000 : 3000)
      const metric = await simulateExpertRun(charId, globalIndex, seed, dist.persona)
      runs.push(metric)
    }
  }

  const summary = computeSummary(charId, runs)
  console.log(`Finished ${charId} (${summary.characterName}): Victory Rate: ${summary.victoryRatePct}%, Mean GPA: ${summary.gpaMean}, Errors: ${summary.errorsCount}`)
  return { runs, summary }
}

async function runAllExpertSimulations() {
  const characters: CharacterId[] = ['CHR-07', 'CHR-08', 'CHR-09']
  const allSummaries: Record<string, CharacterBatchSummary> = {}
  const allRuns: Record<string, CharacterRunMetrics[]> = {}

  const startTime = Date.now()

  for (const c of characters) {
    const { runs, summary } = await run250BatchForCharacter(c)
    allSummaries[c] = summary
    allRuns[c] = runs
  }

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(1)
  console.log(`\nAll 750 simulations completed in ${durationSec} seconds.`)

  // Save report to disk
  const outputPath = path.resolve(process.cwd(), 'simulation_expert_250x_report.json')
  fs.writeFileSync(outputPath, JSON.stringify({ metadata: { totalSimulations: 750, date: new Date().toISOString(), durationSeconds: durationSec }, summaries: allSummaries, sampleRuns: { 'CHR-07': allRuns['CHR-07'].slice(0, 10), 'CHR-08': allRuns['CHR-08'].slice(0, 10), 'CHR-09': allRuns['CHR-09'].slice(0, 10) } }, null, 2))
  console.log(`Summary report written to: ${outputPath}`)
}

if (process.argv[1]?.includes('simulate_expert_release_review.ts')) {
  runAllExpertSimulations()
}
