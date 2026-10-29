// game/scripts/simulate_casual_1000.ts - 1000x Casual Player Simulation & Distribution Analysis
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

export type CasualSubtype =
  | 'Balanced Casual'
  | 'Pragmatic Deadline Casual'
  | 'Wellness Casual'
  | 'Diligent Study Casual'
  | 'Intuitive Standard Casual'

const CASUAL_SUBTYPES: CasualSubtype[] = [
  'Balanced Casual',
  'Pragmatic Deadline Casual',
  'Wellness Casual',
  'Diligent Study Casual',
  'Intuitive Standard Casual',
]

const CHARACTERS: CharacterId[] = ['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06']

export interface CasualRunReport {
  runIndex: number
  characterId: CharacterId
  characterName: string
  casualSubtype: CasualSubtype
  seed: number
  cyclesSurvived: number
  finalState: string
  endingId: EndingId | null
  isVictory: boolean
  gpa: number
  finalScore: number
  tasksCompleted: number
  tasksDropped: number
  taStatus: '100% COMPLETED' | '85% CLUTCH SUBMIT' | 'FAILED'
  absences: number
  finalStats: { energy: number; joy: number; stress: number }
  status: 'NORMAL' | 'ERROR'
  playedCards: TechniqueId[]
  draftedCards: TechniqueId[]
}

export async function runSingleCasualSimulation(
  runIndex: number,
  charId: CharacterId,
  seed: number,
  subtype: CasualSubtype
): Promise<CasualRunReport> {
  const store = useGameStore.getState()
  store.quitToMainMenu()
  store.clearArchive()
  store.initRun(charId, seed)

  let steps = 0
  const maxSteps = 450
  const charName = characterData.find((c) => c.id === charId)?.name ?? charId
  const playedCards: TechniqueId[] = []
  const draftedCards: TechniqueId[] = []

  while (steps < maxSteps) {
    steps++
    const run = useGameStore.getState().currentRun
    if (!run) break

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
            let s = c.progress * 1.5 + c.understanding * 2.5 + c.joy * 3.5
            if (c.stress < 0) s += Math.abs(c.stress) * 5
            if (c.stress > 0) s -= c.stress * 4
            if (c.energy > 0) s += c.energy * 2
            if (c.energy < 0) s -= Math.abs(c.energy) * 2

            // Subtype nuances
            if (subtype === 'Wellness Casual') {
              s += c.joy * 4 - (c.stress > 0 ? c.stress * 6 : 0) + (c.stress < 0 ? Math.abs(c.stress) * 7 : 0)
            } else if (subtype === 'Diligent Study Casual') {
              s += c.understanding * 3 + c.progress * 2
            } else if (subtype === 'Pragmatic Deadline Casual') {
              s += c.progress * 3
              if (['TEK_06', 'TEK_24', 'TEK_27', 'TEK_34'].includes(c.id)) s += 20
            }

            // High synergy cards recognized by players
            if (['TEK_03', 'TEK_15', 'TEK_22', 'TEK_26', 'TEK_33'].includes(c.id)) s += 20
            return s
          }
          return scoreCard(b) - scoreCard(a)
        })
        const picked = scored[0]
        draftedCards.push(picked.id as TechniqueId)
        useGameStore.setState((s) => ({
          currentRun: s.currentRun
            ? {
                ...s.currentRun,
                deck: [...s.currentRun.deck, picked.id],
                drawPile: [...s.currentRun.drawPile, picked.id],
                lastDraftCycle: s.currentRun.cycle,
              }
            : null,
        }))
      } else {
        useGameStore.setState((s) => ({
          currentRun: s.currentRun ? { ...s.currentRun, lastDraftCycle: s.currentRun.cycle } : null,
        }))
      }
      continue
    }

    // 1. Handle Pending Campus Event
    if (run.pendingEventId) {
      const campusEvents = eventData as unknown as CampusEventData[]
      const evt = campusEvents.find((e) => e.id === run.pendingEventId) ?? campusEvents[0]
      let choice = evt.choiceA

      // Casual player event choices based on well-being and subtype
      if (run.stats.stress >= 7 || run.stats.energy <= 2) {
        // Pick choice with lower stress or higher joy/energy
        const aDelta = evt.choiceA.joy - evt.choiceA.stress + evt.choiceA.energy
        const bDelta = evt.choiceB.joy - evt.choiceB.stress + evt.choiceB.energy
        choice = bDelta >= aDelta ? evt.choiceB : evt.choiceA
      } else if (subtype === 'Wellness Casual') {
        choice = evt.choiceA.joy >= evt.choiceB.joy ? evt.choiceA : evt.choiceB
      } else if (subtype === 'Diligent Study Casual') {
        choice = evt.choiceA.understanding >= evt.choiceB.understanding ? evt.choiceA : evt.choiceB
      } else {
        // Natural preference: balanced
        choice = evt.choiceA.stress <= evt.choiceB.stress ? evt.choiceA : evt.choiceB
      }
      store.resolveCampusEvent(choice, evt.title)
      continue
    }

    // 2. Handle Pending Task Arrival
    if (run.pendingTaskArrival) {
      store.acceptArrivalTask()
      continue
    }

    // 3. Pin Active Tasks & Prioritize Tasks
    const activeTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE')
    const taTask = activeTasks.find((t) => t.scale === 'Tugas Akhir')

    // Find urgent regular tasks (expiring soon or close to done)
    const urgentTasks = activeTasks
      .filter((t) => t.scale !== 'Tugas Akhir')
      .sort((a, b) => a.remainingBabak - b.remainingBabak)

    const trulyUrgent = urgentTasks.find(
      (t) => t.remainingBabak <= 14 || t.targetProgress - t.progress <= 15
    )

    let targetToSelect =
      trulyUrgent ??
      (taTask && taTask.status === 'ACTIVE' && taTask.progress < taTask.targetProgress
        ? taTask
        : urgentTasks[0] ?? activeTasks[0])

    if (targetToSelect) {
      const pinned = run.pinnedTaskIds ?? []
      if (!pinned.includes(targetToSelect.id)) {
        if (pinned.length < 3) store.pinTask(targetToSelect.id)
        else store.swapPinnedSlot(0, targetToSelect.id)
      }
      if (run.selectedTaskId !== targetToSelect.id) {
        store.setSelectedTaskId(targetToSelect.id)
      }
    }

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

    // 5. TA Turn-in or Clutch Submit
    if (taTask && taTask.status === 'ACTIVE') {
      if (taTask.progress >= taTask.targetProgress) {
        store.turnInTask(taTask.id)
        continue
      }

      // Clutch rule (Aturan 85%): Celyn CHR-03 is strictly prohibited from clutch
      const isClutchAllowed = run.characterId !== 'CHR-03'
      if (isClutchAllowed && taTask.progress >= 85) {
        // Pragmatic casual players submit clutch on Cycle 15-16 to guarantee degree
        const isCycle15Plus = run.cycle >= 15
        const isCycle16Late = run.cycle === 16 && (run.phase === 'Sore' || run.phase === 'Malam')
        const isStressedOrTired = run.stats.stress >= 7 || run.stats.energy <= 3

        if (
          isCycle16Late ||
          (isCycle15Plus && (subtype === 'Pragmatic Deadline Casual' || isStressedOrTired)) ||
          (run.cycle === 16 && taTask.progress >= 90)
        ) {
          store.submitClutchFinalProject()
          continue
        }
      }
    }

    // 6. Scheduled Lecture
    const { isScheduled } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
    if (isScheduled) {
      // Normal casual players attend lectures to avoid getting kicked out (END_09)
      // Only skip if at 10 stress and 0 prior absences, but generally 98% attend
      const shouldAttend = run.absenceCount >= 1 || run.stats.stress <= 9
      store.handleLectureAction(shouldAttend)
      continue
    }

    // 7. Night Phase (Malam)
    const isTaDone = !taTask || taTask.status === 'COMPLETED' || run.isClutchSubmitted
    if (run.phase === 'Malam') {
      const needsSleep =
        run.stats.energy <= 6 ||
        run.stats.stress >= 5 ||
        (isTaDone && run.stats.joy < 8) ||
        subtype === 'Wellness Casual'
      if (needsSleep) {
        store.advancePhase(true)
        continue
      }
    }

    // 8. Resource Recovery / Rest
    const restThresholdEnergy = subtype === 'Wellness Casual' ? 4 : 3
    const restThresholdStress = subtype === 'Wellness Casual' ? 6 : 7

    if (
      run.stats.energy <= restThresholdEnergy ||
      run.stats.stress >= restThresholdStress ||
      (isTaDone && (run.stats.joy < 7 || run.stats.stress > 4))
    ) {
      store.executeQuickRest()
      continue
    }

    // 9. Play Card Action or Reroll
    let played = false
    const playableCards = run.hand
      .map((id) => techniquesData.find((t) => t.id === id))
      .filter((c): c is typeof techniquesData[0] => {
        if (!c) return false
        const cost =
          c.id === 'TEK_17' ? 4 : c.id === 'TEK_33' ? (run.phase === 'Pagi' ? 2 : 0) : c.energy < 0 ? Math.abs(c.energy) : 0
        if (run.stats.energy < cost) return false
        return c.timeRequirement === 'Bebas' || c.timeRequirement === run.phase
      })

    if (playableCards.length > 0) {
      const selectedTask = run.activeTasks.find((t) => t.id === run.selectedTaskId)
      const curUnd = selectedTask ? run.courseUnderstanding[selectedTask.course] ?? 0 : 0
      const taskRatio =
        selectedTask && selectedTask.targetProgress > 0
          ? selectedTask.progress / selectedTask.targetProgress
          : 0

      playableCards.sort((a, b) => {
        const scorePlay = (c: typeof a) => {
          let score = c.progress * 1.5 + c.understanding * 2.5 + c.joy * 3.5

          // Bonus for clutch card TEK_06 on 85%+ task
          if (c.id === 'TEK_06' && taskRatio >= 0.85) score += 40

          // Power card TEK_33 (Power Nap / Coffee)
          if (c.id === 'TEK_33') {
            score += run.phase === 'Pagi' ? 25 : run.stats.energy <= 5 ? 35 : 15
          }

          // Course understanding priority when below 80
          if (curUnd < 80 && c.understanding > 0) score += 25

          // Joy & Stress values
          if (c.joy > 0) score += c.joy * 5
          if (c.stress < 0) score += Math.abs(c.stress) * 6
          if (run.stats.stress >= 6 && c.stress > 0) score -= c.stress * 12
          if (run.stats.energy <= 3) score -= Math.abs(c.energy) * 3

          // Subtype adjustments
          if (subtype === 'Wellness Casual') {
            score += (c.stress < 0 ? Math.abs(c.stress) * 8 : 0) - (c.stress > 0 ? c.stress * 15 : 0) + c.joy * 4
          } else if (subtype === 'Pragmatic Deadline Casual') {
            score += c.progress * 2.5
            if (['TEK_24', 'TEK_27', 'TEK_34'].includes(c.id)) score += 25
          } else if (subtype === 'Diligent Study Casual') {
            score += c.understanding * 3.5
          }

          return score
        }
        return scorePlay(b) - scorePlay(a)
      })

      const bestCard = playableCards[0]
      const playTargetId = run.selectedTaskId
      store.executePlayCard(bestCard.id as TechniqueId, playTargetId ?? undefined)
      playedCards.push(bestCard.id as TechniqueId)
      played = true
    }

    if (!played) {
      // Use reroll if available and player has energy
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

  const finalTa = finalRun?.activeTasks.find((t) => t.scale === 'Tugas Akhir')
  let taStatus: '100% COMPLETED' | '85% CLUTCH SUBMIT' | 'FAILED' = 'FAILED'
  if (finalRun?.isClutchSubmitted) {
    taStatus = '85% CLUTCH SUBMIT'
  } else if (finalTa?.status === 'COMPLETED') {
    taStatus = '100% COMPLETED'
  }

  return {
    runIndex,
    characterId: charId,
    characterName: charName,
    casualSubtype: subtype,
    seed,
    cyclesSurvived: Math.min(16, finalRun?.cycle ?? 1),
    finalState: finalRun?.gameState ?? 'UNKNOWN',
    endingId: finalRun?.finalEndingId ?? null,
    isVictory,
    gpa: finalRun?.finalGpa ?? 0,
    finalScore: finalRun?.finalScore ?? 0,
    tasksCompleted: completedTasks,
    tasksDropped: droppedTasks,
    taStatus,
    absences: finalRun?.absenceCount ?? 0,
    finalStats: {
      energy: finalRun?.stats.energy ?? 0,
      joy: finalRun?.stats.joy ?? 0,
      stress: finalRun?.stats.stress ?? 0,
    },
    status: steps < maxSteps ? 'NORMAL' : 'ERROR',
    playedCards,
    draftedCards,
  }
}

function calcStats(nums: number[]): { min: number; max: number; mean: number; median: number } {
  if (nums.length === 0) return { min: 0, max: 0, mean: 0, median: 0 }
  const sorted = [...nums].sort((a, b) => a - b)
  const min = sorted[0]
  const max = sorted[sorted.length - 1]
  const mean = parseFloat((sorted.reduce((a, b) => a + b, 0) / sorted.length).toFixed(2))
  const mid = Math.floor(sorted.length / 2)
  const median =
    sorted.length % 2 === 0
      ? parseFloat(((sorted[mid - 1] + sorted[mid]) / 2).toFixed(2))
      : sorted[mid]
  return { min, max, mean, median }
}

async function main() {
  const TOTAL_RUNS = 1000
  console.log(`=================================================================`)
  console.log(`Starting 1,000x Casual Player Simulation (Normal Students Only)`)
  console.log(`=================================================================`)

  const reports: CasualRunReport[] = []
  const cardCounts: Record<TechniqueId, number> = {}
  const draftCounts: Record<TechniqueId, number> = {}

  const startTime = Date.now()

  for (let i = 0; i < TOTAL_RUNS; i++) {
    const charId = CHARACTERS[i % CHARACTERS.length]
    const subtype = CASUAL_SUBTYPES[i % CASUAL_SUBTYPES.length]
    const seed = 20000 + i * 313 + (i % 7) * 79

    const rep = await runSingleCasualSimulation(i + 1, charId, seed, subtype)
    reports.push(rep)

    for (const card of rep.playedCards) {
      cardCounts[card] = (cardCounts[card] ?? 0) + 1
    }
    for (const card of rep.draftedCards) {
      draftCounts[card] = (draftCounts[card] ?? 0) + 1
    }

    if ((i + 1) % 100 === 0 || i === TOTAL_RUNS - 1) {
      const elapsed = ((Date.now() - startTime) / 1000).toFixed(1)
      const currentWins = reports.filter((r) => r.isVictory).length
      const currentWinRate = ((currentWins / (i + 1)) * 100).toFixed(1)
      console.log(
        `[Progress ${i + 1}/1000 (${elapsed}s)] Current Win Rate: ${currentWinRate}% | Last: ${rep.characterName} -> ${rep.endingId} (GPA ${rep.gpa})`
      )
    }
  }

  const durationSec = ((Date.now() - startTime) / 1000).toFixed(2)
  console.log(`\nSimulation Completed in ${durationSec}s! Calculating aggregates...`)

  // Aggregates
  const victories = reports.filter((r) => r.isVictory)
  const defeats = reports.filter((r) => !r.isVictory)
  const winRate = ((victories.length / TOTAL_RUNS) * 100).toFixed(2)

  const gpaAll = calcStats(reports.map((r) => r.gpa))
  const gpaVictories = calcStats(victories.map((r) => r.gpa))
  const scoreStats = calcStats(reports.map((r) => r.finalScore))

  // Ending Distribution
  const endingDistribution: Record<string, number> = {}
  for (const r of reports) {
    const key = r.endingId ?? 'UNKNOWN'
    endingDistribution[key] = (endingDistribution[key] ?? 0) + 1
  }

  // GPA Brackets
  const gpaBrackets = {
    cumLaude: reports.filter((r) => r.gpa >= 3.51).length,
    sangatMemuaskan: reports.filter((r) => r.gpa >= 3.0 && r.gpa < 3.51).length,
    memuaskan: reports.filter((r) => r.gpa >= 2.76 && r.gpa < 3.0).length,
    cukup: reports.filter((r) => r.gpa >= 2.0 && r.gpa < 2.76).length,
    gagal: reports.filter((r) => r.gpa < 2.0).length,
  }

  // Tugas Akhir Status
  const taBreakdown = {
    completed100: reports.filter((r) => r.taStatus === '100% COMPLETED').length,
    clutch85: reports.filter((r) => r.taStatus === '85% CLUTCH SUBMIT').length,
    failed: reports.filter((r) => r.taStatus === 'FAILED').length,
  }

  // Subtype Breakdown
  const subtypeBreakdown = CASUAL_SUBTYPES.map((st) => {
    const subset = reports.filter((r) => r.casualSubtype === st)
    const wins = subset.filter((r) => r.isVictory).length
    const avgGpa = parseFloat((subset.reduce((acc, r) => acc + r.gpa, 0) / subset.length).toFixed(2))
    const avgScore = Math.round(subset.reduce((acc, r) => acc + r.finalScore, 0) / subset.length)
    return {
      subtype: st,
      totalRuns: subset.length,
      wins,
      winRate: `${((wins / subset.length) * 100).toFixed(1)}%`,
      avgGpa,
      avgScore,
    }
  })

  // Character Breakdown
  const characterBreakdown = CHARACTERS.map((cid) => {
    const subset = reports.filter((r) => r.characterId === cid)
    const wins = subset.filter((r) => r.isVictory).length
    const cName = subset[0]?.characterName ?? cid
    const avgGpa = parseFloat((subset.reduce((acc, r) => acc + r.gpa, 0) / subset.length).toFixed(2))
    const minGpa = Math.min(...subset.map((r) => r.gpa))
    const maxGpa = Math.max(...subset.map((r) => r.gpa))
    const avgScore = Math.round(subset.reduce((acc, r) => acc + r.finalScore, 0) / subset.length)
    const avgTasks = parseFloat((subset.reduce((acc, r) => acc + r.tasksCompleted, 0) / subset.length).toFixed(1))
    const endDist: Record<string, number> = {}
    for (const r of subset) {
      const k = r.endingId ?? 'UNKNOWN'
      endDist[k] = (endDist[k] ?? 0) + 1
    }
    return {
      characterId: cid,
      name: cName,
      totalRuns: subset.length,
      wins,
      defeats: subset.length - wins,
      winRate: `${((wins / subset.length) * 100).toFixed(1)}%`,
      gpa: { min: minGpa, max: maxGpa, avg: avgGpa },
      avgScore,
      avgTasksCompleted: avgTasks,
      endings: endDist,
    }
  })

  // Top 10 Most Played Cards
  const topPlayedCards = Object.entries(cardCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([id, count]) => {
      const tek = techniquesData.find((t) => t.id === id)
      return { id, name: tek?.name ?? id, count }
    })

  // Top 10 Most Drafted Cards
  const topDraftedCards = Object.entries(draftCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([id, count]) => {
      const tek = techniquesData.find((t) => t.id === id)
      return { id, name: tek?.name ?? id, count }
    })

  // Average final stats
  const avgEnergy = parseFloat((reports.reduce((a, b) => a + b.finalStats.energy, 0) / TOTAL_RUNS).toFixed(1))
  const avgJoy = parseFloat((reports.reduce((a, b) => a + b.finalStats.joy, 0) / TOTAL_RUNS).toFixed(1))
  const avgStress = parseFloat((reports.reduce((a, b) => a + b.finalStats.stress, 0) / TOTAL_RUNS).toFixed(1))
  const avgTasksCompleted = parseFloat((reports.reduce((a, b) => a + b.tasksCompleted, 0) / TOTAL_RUNS).toFixed(1))
  const avgTasksDropped = parseFloat((reports.reduce((a, b) => a + b.tasksDropped, 0) / TOTAL_RUNS).toFixed(1))

  const finalSummary = {
    totalRuns: TOTAL_RUNS,
    executionTimeSeconds: durationSec,
    winRate: `${winRate}%`,
    victories: victories.length,
    defeats: defeats.length,
    gpaOverall: gpaAll,
    gpaVictories,
    scoreStats,
    endingDistribution,
    gpaBrackets,
    taBreakdown,
    averages: {
      tasksCompleted: avgTasksCompleted,
      tasksDropped: avgTasksDropped,
      energy: avgEnergy,
      joy: avgJoy,
      stress: avgStress,
    },
    subtypeBreakdown,
    characterBreakdown,
    topPlayedCards,
    topDraftedCards,
  }

  // Save JSON report for docs / analysis
  const outputPath = path.resolve(process.cwd(), '../docs/CASUAL_1000_SIMULATION_REPORT.json')
  fs.writeFileSync(outputPath, JSON.stringify(finalSummary, null, 2), 'utf-8')
  console.log(`\nDetailed summary successfully written to: ${outputPath}`)

  // Print readable summary
  console.log(`\n=================== 1,000x CASUAL SIMULATION RESULTS ===================`)
  console.log(`Total Runs: ${TOTAL_RUNS} | Duration: ${durationSec}s`)
  console.log(`Win Rate (Kelulusan): ${winRate}% (${victories.length} Lulus, ${defeats.length} Gagal)`)
  console.log(`IPK Overall: Min ${gpaAll.min} | Max ${gpaAll.max} | Mean ${gpaAll.mean} | Median ${gpaAll.median}`)
  console.log(`IPK Kelulusan (Wins Only): Min ${gpaVictories.min} | Max ${gpaVictories.max} | Mean ${gpaVictories.mean} | Median ${gpaVictories.median}`)
  console.log(`Score: Min ${scoreStats.min} | Max ${scoreStats.max} | Mean ${scoreStats.mean} | Median ${scoreStats.median}`)
  console.log(`\n--- Ending Distribution ---`)
  for (const [endId, cnt] of Object.entries(endingDistribution).sort((a, b) => b[1] - a[1])) {
    const pct = ((cnt / TOTAL_RUNS) * 100).toFixed(1)
    console.log(`  ${endId}: ${cnt} runs (${pct}%)`)
  }
  console.log(`\n--- GPA Brackets ---`)
  console.log(`  Cum Laude / S (>= 3.51): ${gpaBrackets.cumLaude} (${((gpaBrackets.cumLaude / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`  Sangat Memuaskan / A (3.00 - 3.50): ${gpaBrackets.sangatMemuaskan} (${((gpaBrackets.sangatMemuaskan / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`  Memuaskan / B (2.76 - 2.99): ${gpaBrackets.memuaskan} (${((gpaBrackets.memuaskan / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`  Cukup / C (2.00 - 2.75): ${gpaBrackets.cukup} (${((gpaBrackets.cukup / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`  Gagal (< 2.00): ${gpaBrackets.gagal} (${((gpaBrackets.gagal / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`\n--- Tugas Akhir (Skripsi) Status ---`)
  console.log(`  100% Selesai Sempurna: ${taBreakdown.completed100} (${((taBreakdown.completed100 / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`  85% Kumpul Nekat (Clutch Submit): ${taBreakdown.clutch85} (${((taBreakdown.clutch85 / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`  Gagal / Tidak Kumpul: ${taBreakdown.failed} (${((taBreakdown.failed / TOTAL_RUNS) * 100).toFixed(1)}%)`)
  console.log(`\n--- Character Breakdown ---`)
  for (const c of characterBreakdown) {
    console.log(`  ${c.name} (${c.characterId}): Win Rate ${c.winRate} | IPK Avg ${c.gpa.avg} (Min ${c.gpa.min}, Max ${c.gpa.max}) | Score Avg ${c.avgScore} | Tasks Avg ${c.avgTasksCompleted}`)
  }
  console.log(`\n--- Top 5 Most Played Cards ---`)
  for (const c of topPlayedCards.slice(0, 5)) {
    console.log(`  ${c.name} (${c.id}): ${c.count} plays`)
  }
}

if (process.argv[1]?.includes('simulate_casual_1000.ts')) {
  main().catch((err) => {
    console.error('Fatal error during simulation:', err)
    process.exit(1)
  })
}
