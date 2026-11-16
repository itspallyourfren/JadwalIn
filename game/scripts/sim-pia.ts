// game/scripts/sim-pia.ts — Headless 1,000-run seeded simulation gate for Pia (CHR-12) 10 reactions
const origWarn = console.warn
console.warn = (...args: unknown[]) => {
  if (String(args[0] ?? '').includes('zustand persist')) return
  origWarn(...args)
}
const memStorage = new Map<string, string>()
Object.defineProperty(globalThis, 'localStorage', {
  value: {
    getItem: (k: string) => memStorage.get(k) ?? null,
    setItem: (k: string, v: string) => { memStorage.set(k, v) },
    removeItem: (k: string) => { memStorage.delete(k) },
    clear: () => { memStorage.clear() },
  },
  configurable: true,
})

import { calcEffectiveCardStats } from '../src/engine/techniqueStats'
import { canClutchSubmitTask } from '../src/engine/formula'
import { createRng } from '../src/engine/rng'
import { getTechniqueData } from '../src/engine/technique'
import { synthesizePiaReagents, type ReagentType } from '../src/engine/expertMechanics'
import { getCampusEventData } from '../src/engine/campusEvent'
import { isFallacyCard } from '../src/data/fallacyCards'

async function main() {
  const { useGameStore } = await import('../src/store/useGameStore')

  const REACTION_COMBOS: Array<[ReagentType, ReagentType, ReagentType]> = [
    ['H+', 'H+', 'H+'],
    ['OH-', 'OH-', 'OH-'],
    ['Cat', 'Cat', 'Cat'],
    ['H+', 'H+', 'OH-'],
    ['Cat', 'H+', 'H+'],
    ['H+', 'OH-', 'OH-'],
    ['Cat', 'OH-', 'OH-'],
    ['Cat', 'Cat', 'H+'],
    ['Cat', 'Cat', 'OH-'],
    ['Cat', 'H+', 'OH-'],
  ]

  const RUNS_PER_REACTION = Number(process.env.SIM_RUNS ?? 1000)

  function simulateOneRun(combo: [ReagentType, ReagentType, ReagentType], seed: number) {
    useGameStore.setState({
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
    })

    useGameStore.getState().initRun('CHR-12', seed)
    const rng = createRng(seed + 777)

    for (let step = 0; step < 280; step++) {
      let run = useGameStore.getState().currentRun
      if (!run || run.gameState === 'STATE_RUN_COMPLETE' || run.gameState === 'STATE_GAME_OVER') {
        break
      }
      if (run.gameState === 'STATE_EVALUATION_IPK' || run.gameState === 'STATE_FINALE_CLIMAX') {
        useGameStore.getState().resolveFinalRun()
        break
      }

      if (run.activeStoryId) {
        useGameStore.getState().dismissStoryAction()
        run = useGameStore.getState().currentRun
        if (!run) break
      }

      if ((run.modalQueue ?? []).includes('PIA_REAGENT')) {
        useGameStore.getState().synthesizePiaReaction(combo)
        run = useGameStore.getState().currentRun
        if (!run) break
      }

      if (run.pendingTaskArrival) {
        useGameStore.getState().acceptArrivalTask()
        run = useGameStore.getState().currentRun
        if (!run) break
      }

      if (run.pendingOptionalTaskOffer) {
        useGameStore.getState().rejectOptionalTask()
        run = useGameStore.getState().currentRun
        if (!run) break
      }

      if (run.pendingEventId) {
        const evt = getCampusEventData(run.pendingEventId)
        if (evt) {
          useGameStore.getState().resolveCampusEvent(rng() < 0.5 ? evt.choiceA : evt.choiceB, evt.title)
        }
        run = useGameStore.getState().currentRun
        if (!run) break
      }

      if (run.endgamePhase?.isActive) {
        useGameStore.getState().finishSemesterEarly()
        break
      }

      if (run.lastRestResult) {
        useGameStore.getState().clearLastRestResult()
      }

      // Turn in completed or clutch-ready tasks
      for (const t of run.activeTasks) {
        if (t.status !== 'ACTIVE') continue
        if (t.progress >= t.targetProgress) {
          useGameStore.getState().turnInTask(t.id)
        } else if (canClutchSubmitTask(run, t)) {
          useGameStore.getState().submitClutchFinalProject()
        }
      }
      run = useGameStore.getState().currentRun
      if (!run || run.gameState === 'STATE_RUN_COMPLETE' || run.gameState === 'STATE_GAME_OVER') break

      // Handle lecture
      if (run.lectureActive) {
        const mustAttend = run.absenceCount >= 1
        const wantAttend = mustAttend || (run.stats.energy >= 3 && run.stats.stress < 9)
        useGameStore.getState().handleLectureAction(wantAttend)
        continue
      }

      // Pin TA + urgent tasks up to 3, and smartly prioritize TA vs urgent deadlines
      const activeTasks = run.activeTasks
        .filter((t) => t.status === 'ACTIVE')
        .sort((a, b) => {
          const aUrgent = a.remainingBabak <= 8 ? 0 : 1
          const bUrgent = b.remainingBabak <= 8 ? 0 : 1
          if (aUrgent !== bUrgent) return aUrgent - bUrgent
          if (a.scale === 'Tugas Akhir' && b.scale !== 'Tugas Akhir') return -1
          if (b.scale === 'Tugas Akhir' && a.scale !== 'Tugas Akhir') return 1
          return a.remainingBabak - b.remainingBabak
        })
      for (const t of activeTasks) {
        const cur = useGameStore.getState().currentRun!
        if ((cur.pinnedTaskIds ?? []).length >= 3) break
        if (!(cur.pinnedTaskIds ?? []).includes(t.id)) {
          useGameStore.getState().pinTask(t.id)
        }
      }
      run = useGameStore.getState().currentRun!
      const pinnedActive = run.activeTasks
        .filter((t) => (run!.pinnedTaskIds ?? []).includes(t.id) && t.status === 'ACTIVE' && t.progress < t.targetProgress)
        .sort((a, b) => {
          const aUrgent = a.remainingBabak <= 6 ? 0 : 1
          const bUrgent = b.remainingBabak <= 6 ? 0 : 1
          if (aUrgent !== bUrgent) return aUrgent - bUrgent
          if (run!.cycle >= 10 && a.scale === 'Tugas Akhir') return -1
          if (run!.cycle >= 10 && b.scale === 'Tugas Akhir') return 1
          return a.remainingBabak - b.remainingBabak
        })
      const selectedTarget = pinnedActive[0] ?? activeTasks[0]
      if (selectedTarget && run.selectedTaskId !== selectedTarget.id) {
        useGameStore.getState().setSelectedTaskId(selectedTarget.id)
        run = useGameStore.getState().currentRun!
      }

      // Choose best playable card vs rest
      const needRestForSurvival =
        run.hand.length === 0 ||
        run.stats.stress >= 9 ||
        run.stats.joy <= 1 ||
        (run.piaActiveReaction === 'acidicTitrationCurve' && run.phase === 'Sore' && run.stats.joy <= 2) ||
        (run.phase === 'Malam' && (run.sleepDebtNights ?? 0) >= 2)

      let chosenIdx = -1
      let bestScore = -1e9

      if (!needRestForSurvival) {
        run.hand.forEach((cardId, idx) => {
          if (isFallacyCard(cardId)) return
          const tek = getTechniqueData(cardId)
          if (!tek) return
          if (cardId === 'TEK_56' && selectedTarget?.scale === 'Kecil') return
          if (cardId === 'TEK_58' && selectedTarget && (run!.courseUnderstanding[selectedTarget.course] ?? 0) < 72) return
          const eff = calcEffectiveCardStats(tek, run!, selectedTarget?.id ?? null)
          const netEnergyNeeded = eff.energy < 0 ? Math.abs(eff.energy) : 0
          if (netEnergyNeeded > run!.stats.energy + (run!.energyReserve ?? 0)) return
          if (run!.stats.stress + eff.stress >= 10 && eff.stress > 0) return
          const val = eff.progress * 1.4 + eff.understanding * 0.7 + eff.joy * 1.2 - eff.stress * 2.0 + eff.energy * 0.8
          if (val > bestScore) {
            bestScore = val
            chosenIdx = idx
          }
        })
      }

      if (chosenIdx >= 0) {
        const cardId = run.hand[chosenIdx]
        useGameStore.getState().executePlayCard(cardId, selectedTarget?.id, chosenIdx)
        const afterPlay = useGameStore.getState().currentRun
        if (afterPlay?.activeTechniqueChoice && afterPlay.activeTechniqueChoice.options.length > 0) {
          useGameStore.getState().resolveTechniqueChoice(afterPlay.activeTechniqueChoice.options[0].id)
        }
      } else {
        useGameStore.getState().executeQuickRest()
      }
    }

    let state = useGameStore.getState()
    if (!state.archive.completedRuns[0] && state.currentRun) {
      useGameStore.getState().resolveFinalRun()
      state = useGameStore.getState()
    }
    const finished = state.archive.completedRuns[0]
    return {
      finalScore: finished?.finalScore ?? 0,
      gpa: finished?.finalGpa ?? 0,
      isDefeat: finished ? !finished.isVictory : true,
      endingId: finished?.endingId ?? 'NONE',
    }
  }

  function median(nums: number[]): number {
    const s = [...nums].sort((a, b) => a - b)
    const mid = Math.floor(s.length / 2)
    return s.length % 2 === 0 ? (s[mid - 1] + s[mid]) / 2 : s[mid]
  }

  console.log(`Running Pia 10-reaction simulation (${RUNS_PER_REACTION} seeded runs each)...`)
  const results: Array<{
    key: string
    name: string
    meanScore: number
    medianRunScore: number
    failRatePct: number
    meanGpa: number
    endings: Record<string, number>
  }> = []

  for (const combo of REACTION_COMBOS) {
    const def = synthesizePiaReagents(combo)
    let totalScore = 0
    let totalGpa = 0
    let fails = 0
    const scores: number[] = []
    const endings: Record<string, number> = {}
    for (let i = 0; i < RUNS_PER_REACTION; i++) {
      const r = simulateOneRun(combo, 5000 + i)
      totalScore += r.finalScore
      totalGpa += r.gpa
      if (r.isDefeat) fails++
      endings[r.endingId] = (endings[r.endingId] ?? 0) + 1
      scores.push(r.finalScore)
    }
    results.push({
      key: def.key,
      name: def.name,
      meanScore: totalScore / RUNS_PER_REACTION,
      medianRunScore: median(scores),
      failRatePct: (fails / RUNS_PER_REACTION) * 100,
      meanGpa: totalGpa / RUNS_PER_REACTION,
      endings,
    })
  }

  const medianMeanScore = median(results.map((r) => r.meanScore))
  const medianFailPct = median(results.map((r) => r.failRatePct))

  console.log(`\nMedian Mean Score: ${medianMeanScore.toFixed(1)} | Median Fail Rate: ${medianFailPct.toFixed(1)}%`)
  console.log('Reaction                           | MeanScore | Dev%   | Fail%  | FailDiff | MeanGPA | Gate | Endings')
  console.log('-----------------------------------|-----------|--------|--------|----------|---------|------|--------')
  let allPass = true
  for (const r of results) {
    const devPct = ((r.meanScore - medianMeanScore) / medianMeanScore) * 100
    const failDiff = r.failRatePct - medianFailPct
    const pass = Math.abs(devPct) <= 10.0 && failDiff <= 15.0
    if (!pass) allPass = false
    console.log(
      `${r.name.padEnd(34)} | ${r.meanScore.toFixed(1).padStart(9)} | ${(devPct >= 0 ? '+' : '') + devPct.toFixed(1).padStart(5)}% | ${r.failRatePct.toFixed(1).padStart(5)}% | ${(failDiff >= 0 ? '+' : '') + failDiff.toFixed(1).padStart(6)}pp | ${r.meanGpa.toFixed(2).padStart(7)} | ${pass ? 'PASS' : 'FAIL'} | ${JSON.stringify(r.endings)}`
    )
  }
  console.log(`\nOverall T9b Gate: ${allPass ? 'ALL PASS' : 'NEEDS TUNING'}`)
}

main()
