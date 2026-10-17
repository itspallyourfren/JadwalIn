// game/scripts/simulate.ts - Headless Automated Simulation & Analytics
import './mock_storage'
import { useGameStore } from '../src/store/useGameStore'
import { checkLectureScheduled } from '../src/store/gameTurn'
import { generateDraftOptions } from '../src/engine/deck'
import { createRng } from '../src/engine/rng'
import { getChapter } from '../src/engine/formula'
import characterData from '../src/data/karakter.json'
import techniquesData from '../src/data/teknik.json'
import eventData from '../src/data/event_kampus.json'
import type { CampusEventData, CharacterId, EndingId, TechniqueId } from '../src/data/types'

const characters: CharacterId[] = ['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06']

export interface RunReport {
  runIndex: number
  characterId: CharacterId
  characterName: string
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
  status: 'NORMAL' | 'ERROR'
  errorNote?: string
}

export async function runSingleSimulation(runIndex: number, charId: CharacterId, seed: number): Promise<RunReport> {
  const store = useGameStore.getState()
  store.quitToMainMenu()
  store.initRun(charId, seed)

  let steps = 0
  const maxSteps = 450
  const charName = characterData.find((c) => c.id === charId)?.name ?? charId

  while (steps < maxSteps) {
    steps++
    const run = useGameStore.getState().currentRun
    if (!run) break

    // End condition
    if (run.gameState === 'STATE_GAME_OVER' || run.gameState === 'STATE_RUN_COMPLETE') {
      break
    }

    // 0. Handle Card Draft if due
    if (run.cycle % 2 === 0 && run.lastDraftCycle !== run.cycle) {
      const rng = createRng(run.seed + run.cycle * 999)
      const chapter = getChapter(run.cycle)
      const options = generateDraftOptions(run.deck, rng, undefined, chapter)
      if (options.length > 0) {
        const scored = [...options].sort((a, b) => {
          const scoreCard = (c: typeof a) => {
            let score =
              c.progress * 1.5 +
              c.understanding * 3.0 +
              c.joy * 4.0 -
              Math.abs(c.energy) * 1.5 -
              (c.stress > 0 ? c.stress * 2.0 : c.stress * -4.0)
            if (['TEK_03', 'TEK_15', 'TEK_22', 'TEK_26', 'TEK_33'].includes(c.id)) {
              score += 25
            }
            return score
          }
          return scoreCard(b) - scoreCard(a)
        })
        const picked = scored[0]
        useGameStore.setState((s) => {
          if (!s.currentRun) return s
          return {
            currentRun: {
              ...s.currentRun,
              deck: [...s.currentRun.deck, picked.id],
              drawPile: [...s.currentRun.drawPile, picked.id],
              lastDraftCycle: s.currentRun.cycle,
            },
          }
        })
      } else {
        useGameStore.setState((s) => {
          if (!s.currentRun) return s
          return {
            currentRun: {
              ...s.currentRun,
              lastDraftCycle: s.currentRun.cycle,
            },
          }
        })
      }
      continue
    }

    // 1. Handle Pending Campus Event
    if (run.pendingEventId) {
      const campusEvents = eventData as unknown as CampusEventData[]
      const evt = campusEvents.find((e) => e.id === run.pendingEventId) ?? campusEvents[0]
      const choice = run.stats.stress >= 7 ? evt.choiceB : evt.choiceA
      store.resolveCampusEvent(choice, evt.title)
      continue
    }

    // 2. Handle Pending Task Arrival
    if (run.pendingTaskArrival) {
      store.acceptArrivalTask()
      continue
    }

    // 3. Pin Active Tasks & Prioritize Tasks (Smart Academic Strategy)
    const activeTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE')
    const taTask = activeTasks.find((t) => t.scale === 'Tugas Akhir')

    // Find if any task is urgent (remainingBabak <= 8) or close to completion
    const urgentOrCloseTasks = activeTasks
      .filter((t) => t.scale !== 'Tugas Akhir')
      .sort((a, b) => {
        // Priority 1: close to finish (needs <= 20 progress)
        const aNeeded = a.targetProgress - a.progress
        const bNeeded = b.targetProgress - b.progress
        if (aNeeded <= 20 && bNeeded > 20) return -1
        if (bNeeded <= 20 && aNeeded > 20) return 1
        // Priority 2: deadline urgency
        return a.remainingBabak - b.remainingBabak
      })

    const targetToSelect = (urgentOrCloseTasks.length > 0 && (urgentOrCloseTasks[0].remainingBabak <= 8 || (urgentOrCloseTasks[0].targetProgress - urgentOrCloseTasks[0].progress) <= 25))
      ? urgentOrCloseTasks[0]
      : (taTask ?? urgentOrCloseTasks[0] ?? activeTasks[0])

    if (targetToSelect) {
      const pinned = run.pinnedTaskIds ?? []
      if (!pinned.includes(targetToSelect.id)) {
        if (pinned.length < 3) {
          store.pinTask(targetToSelect.id)
        } else {
          store.swapPinnedSlot(0, targetToSelect.id)
        }
      }
      if (run.selectedTaskId !== targetToSelect.id) {
        store.setSelectedTaskId(targetToSelect.id)
      }
    }

    // Keep TA pinned if exists
    const pinnedAfter = run.pinnedTaskIds ?? []
    if (taTask && !pinnedAfter.includes(taTask.id) && pinnedAfter.length < 3) {
      store.pinTask(taTask.id)
    }

    // 4. Turn in completed regular tasks
    const readyTasks = run.activeTasks.filter(
      (t) => t.status === 'ACTIVE' && t.scale !== 'Tugas Akhir' && t.progress >= t.targetProgress
    )
    if (readyTasks.length > 0) {
      store.turnInTask(readyTasks[0].id)
      continue
    }

    // 5. Check completion or clutch submit for Final Project
    if (taTask) {
      if (taTask.progress >= taTask.targetProgress) {
        store.turnInTask(taTask.id)
        continue
      }
      const isClutchAllowed = run.characterId !== 'CHR-03'
      // Only clutch submit if it's the very last turn of semester (Cycle 16 Malam)
      const isFinalTurn = run.cycle === 16 && run.phase === 'Malam'
      if (isClutchAllowed && isFinalTurn && taTask.progress >= 85) {
        store.submitClutchFinalProject()
        continue
      }
    }

    // 6. Check Scheduled Lecture
    const { isScheduled } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
    if (isScheduled) {
      // Attend lectures to build course understanding towards 100+ for 'A' grades
      const shouldAttend = run.absenceCount >= 1 || run.stats.stress <= 9
      store.handleLectureAction(shouldAttend)
      continue
    }

    // 7. Night Phase (Malam) -> Sound Sleep restores energy and cleans stress for END_01
    const isTaDone = !taTask || taTask.status === 'COMPLETED'
    if (run.phase === 'Malam') {
      if (run.stats.energy <= 6 || run.stats.stress >= 5 || (isTaDone && run.stats.joy < 8)) {
        store.advancePhase(true)
        continue
      }
    }

    // 8. Resource Recovery / Mental Health Grooming: Rest if exhausted, stressed, or prepping for END_01
    if (run.stats.energy <= 3 || run.stats.stress >= 7 || (isTaDone && (run.stats.joy < 7 || run.stats.stress > 4))) {
      store.executeQuickRest()
      continue
    }

    // 9. Play Card Action or Reroll
    let played = false
    const playableCards = run.hand
      .map((id) => techniquesData.find((t) => t.id === id))
      .filter((c): c is typeof techniquesData[0] => {
        if (!c) return false
        const cost = c.id === 'TEK_17' ? 4 : c.id === 'TEK_33' ? (run.phase === 'Pagi' ? 2 : 0) : c.energy < 0 ? Math.abs(c.energy) : 0
        if (run.stats.energy < cost) return false
        return c.timeRequirement === 'Bebas' || c.timeRequirement === run.phase
      })

    if (playableCards.length > 0) {
      const selectedTask = run.activeTasks.find((t) => t.id === run.selectedTaskId)
      const curUnd = selectedTask ? (run.courseUnderstanding[selectedTask.course] ?? 0) : 0
      const taskRatio = selectedTask && selectedTask.targetProgress > 0 ? selectedTask.progress / selectedTask.targetProgress : 0

      playableCards.sort((a, b) => {
        const scorePlay = (c: typeof a) => {
          let score = c.progress * 1.5 + c.understanding * 2.5 + c.joy * 3.5
          if (c.id === 'TEK_06' && taskRatio >= 0.85) score += 40
          if (c.id === 'TEK_33') {
            score += run.phase === 'Pagi' ? 25 : run.stats.energy <= 5 ? 35 : 15
          }
          if (curUnd < 80 && c.understanding > 0) score += 25
          if (c.joy > 0) score += c.joy * 5
          if (c.stress < 0) score += Math.abs(c.stress) * 6
          if (run.stats.stress >= 6 && c.stress > 0) {
            score -= c.stress * 12
          }
          if (run.stats.energy <= 3) {
            score -= Math.abs(c.energy) * 3
          }
          return score
        }
        return scorePlay(b) - scorePlay(a)
      })

      const bestCard = playableCards[0]
      store.executePlayCard(bestCard.id as TechniqueId, run.selectedTaskId ?? undefined)
      played = true
    }

    if (!played) {
      if (run.rerollsLeft > 0 && run.phase !== 'Malam' && run.stats.energy >= 3) {
        store.rerollHandAction()
        continue
      }
      if (run.phase === 'Malam') {
        store.advancePhase(true)
      } else {
        store.executeQuickRest()
      }
    }
  }

  const finalRun = useGameStore.getState().currentRun
  const completedTasks = finalRun?.activeTasks.filter((t) => t.status === 'COMPLETED').length ?? 0
  const droppedTasks = finalRun?.activeTasks.filter((t) => t.status === 'DROPPED').length ?? 0
  const isVictory = finalRun?.gameState === 'STATE_RUN_COMPLETE'

  return {
    runIndex,
    characterId: charId,
    characterName: charName,
    seed,
    cyclesSurvived: finalRun?.cycle ?? 1,
    finalState: finalRun?.gameState ?? 'UNKNOWN',
    endingId: finalRun?.finalEndingId ?? null,
    isVictory,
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
    status: steps < maxSteps ? 'NORMAL' : 'ERROR',
    errorNote: steps >= maxSteps ? 'Exceeded max steps (possible loop)' : undefined,
  }
}

async function main() {
  const TOTAL_RUNS = parseInt(process.argv[2] ?? '100', 10) || 100
  const reports: RunReport[] = []

  console.log(`Starting headless simulation of ${TOTAL_RUNS} runs...`)

  for (let i = 0; i < TOTAL_RUNS; i++) {
    const charId = characters[i % characters.length]
    const seed = (i + 1) * 113 + 7
    try {
      const rep = await runSingleSimulation(i + 1, charId, seed)
      reports.push(rep)
    } catch (err: any) {
      reports.push({
        runIndex: i + 1,
        characterId: charId,
        characterName: charId,
        seed,
        cyclesSurvived: 0,
        finalState: 'CRASH',
        endingId: null,
        isVictory: false,
        gpa: 0,
        finalScore: 0,
        tasksCompleted: 0,
        tasksDropped: 0,
        absences: 0,
        finalStats: { energy: 0, joy: 0, stress: 0 },
        status: 'ERROR',
        errorNote: err?.message ?? String(err),
      })
    }
  }

  // Analytics Computation
  const victoryCount = reports.filter((r) => r.isVictory).length
  const defeatCount = reports.filter((r) => !r.isVictory).length
  const winRate = ((victoryCount / TOTAL_RUNS) * 100).toFixed(1)

  const endingCounts: Record<string, number> = {}
  for (const r of reports) {
    const id = r.endingId ?? 'UNKNOWN'
    endingCounts[id] = (endingCounts[id] ?? 0) + 1
  }

  const avgGpa = (reports.reduce((acc, r) => acc + r.gpa, 0) / TOTAL_RUNS).toFixed(2)
  const avgScore = Math.round(reports.reduce((acc, r) => acc + r.finalScore, 0) / TOTAL_RUNS)
  const avgTasks = (reports.reduce((acc, r) => acc + r.tasksCompleted, 0) / TOTAL_RUNS).toFixed(1)
  const avgCycles = (reports.reduce((acc, r) => acc + r.cyclesSurvived, 0) / TOTAL_RUNS).toFixed(1)

  const earlyApathyCount = reports.filter((r) => r.endingId === 'END_08' && r.cyclesSurvived <= 4).length
  const burnoutCount = reports.filter((r) => r.endingId === 'END_07').length
  const unfinishedCount = reports.filter((r) => r.endingId === 'END_10').length

  const charStats: Record<string, { total: number; wins: number; avgGpa: number; totalScore: number }> = {}
  for (const r of reports) {
    if (!charStats[r.characterName]) {
      charStats[r.characterName] = { total: 0, wins: 0, avgGpa: 0, totalScore: 0 }
    }
    const c = charStats[r.characterName]
    c.total += 1
    if (r.isVictory) c.wins += 1
    c.avgGpa += r.gpa
    c.totalScore += r.finalScore
  }

  const analyticsSummary = {
    totalRuns: TOTAL_RUNS,
    victoryCount,
    defeatCount,
    winRate: `${winRate}%`,
    earlyApathyCount,
    burnoutCount,
    unfinishedCount,
    averages: {
      gpa: avgGpa,
      finalScore: avgScore,
      tasksCompleted: avgTasks,
      cyclesSurvived: avgCycles,
    },
    endingDistribution: endingCounts,
    characterBreakdown: Object.entries(charStats).map(([name, data]) => ({
      name,
      runs: data.total,
      wins: data.wins,
      winRate: `${((data.wins / data.total) * 100).toFixed(1)}%`,
      avgGpa: (data.avgGpa / data.total).toFixed(2),
      avgScore: Math.round(data.totalScore / data.total),
    })),
  }

  console.log('=== ANALYTICS_SUMMARY_START ===')
  console.log(JSON.stringify(analyticsSummary, null, 2))
  console.log('=== ANALYTICS_SUMMARY_END ===')

  try {
    const fs = await import('fs')
    const path = await import('path')
    const outPath = path.resolve(process.cwd(), '../docs/SIMULATION_REPORT.json')
    fs.writeFileSync(outPath, JSON.stringify({ summary: analyticsSummary, reports }, null, 2), 'utf-8')
    console.log(`Saved full report to ${outPath}`)
  } catch (err) {
    console.warn('Could not write JSON file to disk:', err)
  }
}

if (process.argv[1]?.includes('simulate.ts')) {
  main()
}
