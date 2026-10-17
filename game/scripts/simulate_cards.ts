// game/scripts/simulate_cards.ts - Comprehensive 35 Technique Cards Verification
import teknikJson from '../src/data/teknik.json'
import type {
  ActiveRunState,
  ConditionState,
  PlayerStats,
  TaskId,
  TaskRunState,
  TechniqueData,
  TechniqueId,
} from '../src/data/types'
import { calculateTechniqueEffect, getTechniqueData } from '../src/engine/technique'
import { applyTechniqueToRun } from '../src/store/gameTurn'
import { createRng } from '../src/engine/rng'

export interface CardSimulationResult {
  id: TechniqueId
  name: string
  passed: boolean
  assertionsCount: number
  notes: string[]
}

export interface CardSimulationReport {
  totalCardsTested: number
  passedCardsCount: number
  failedCardsCount: number
  results: CardSimulationResult[]
  buffTestsPassed: boolean
  specialMechanicsPassed: boolean
}

const createMockTask = (overrides?: Partial<TaskRunState>): TaskRunState => ({
  id: 'TSK-TEST-01' as TaskId,
  characterId: 'CHR-01',
  name: 'Tugas Kuliah Standar',
  course: 'Komunikasi Massa',
  scale: 'Sedang',
  targetProgress: 100,
  progress: 20,
  targetUnderstanding: 60,
  status: 'ACTIVE',
  remainingBabak: 20,
  probability: 1.0,
  minCycle: 1,
  maxCycle: 16,
  unstartedBabakCount: 0,
  ...overrides,
})

const createMockRun = (overrides?: Partial<ActiveRunState>): ActiveRunState => {
  const task = createMockTask()
  return {
    seed: 42,
    rngState: 42,
    gameState: 'STATE_ACTION_SELECT',
    characterId: 'CHR-01',
    cycle: 1,
    phase: 'Pagi',
    stats: { energy: 8, joy: 6, stress: 3 },
    activeTasks: [task],
    pinnedTaskIds: [task.id],
    modalQueue: [],
    pendingPinSwapTaskId: null,
    courseUnderstanding: { 'Komunikasi Massa': 40 },
    deck: ['TEK_01'],
    drawPile: [],
    hand: ['TEK_01'],
    discardPile: [],
    exhaustPile: [],
    rerollsLeft: 2,
    thinningUsed: false,
    absenceCount: 0,
    burnoutStreak: 0,
    apathyStreak: 0,
    activeConditions: [],
    selectedTaskId: task.id,
    lectureActive: false,
    pendingEventId: null,
    pendingTaskArrival: null,
    actionHistory: [],
    finalEndingId: null,
    finalGpa: 0,
    finalScore: 0,
    isClutchSubmitted: false,
    lastRestResult: null,
    ...overrides,
  }
}

export function runCardSimulations(): CardSimulationReport {
  const cards = teknikJson as TechniqueData[]
  const results: CardSimulationResult[] = []
  let totalAssertions = 0

  // 1. Iterate all 35 cards: basic execution & formula verification
  for (const card of cards) {
    const cardNotes: string[] = []
    let cardPassed = true
    let cardAssertions = 0

    try {
      // Direct effect calculation
      const rng = createRng(1001)
      const baseRun = createMockRun()
      const res = calculateTechniqueEffect(baseRun, card.id, baseRun.selectedTaskId, rng)
      cardAssertions++

      if (res.progressGain < 0) {
        cardPassed = false
        cardNotes.push(`Negative progressGain: ${res.progressGain}`)
      }

      // Energy verification
      if (typeof res.energyCost !== 'number') {
        cardPassed = false
        cardNotes.push(`Invalid energyCost: ${res.energyCost}`)
      }
      cardAssertions++

      // Play via store turn logic
      const turnRes = applyTechniqueToRun(
        { ...baseRun, hand: [card.id] },
        card.id,
        baseRun.selectedTaskId
      )
      cardAssertions++

      if (!turnRes.nextRun) {
        cardPassed = false
        cardNotes.push('Failed to produce nextRun')
      }

      // Exhaust check for TEK_24
      if (card.id === 'TEK_24') {
        if (!turnRes.nextRun.exhaustPile.includes('TEK_24')) {
          cardPassed = false
          cardNotes.push('TEK_24 was not moved to exhaustPile')
        }
        cardAssertions++
      } else {
        if (!turnRes.nextRun.discardPile.includes(card.id)) {
          cardPassed = false
          cardNotes.push(`${card.id} was not moved to discardPile`)
        }
        cardAssertions++
      }

      cardNotes.push(`Resolved cleanly. Delta: +${res.progressGain} prog, ${res.extraUnderstanding} und`)
    } catch (err: any) {
      cardPassed = false
      cardNotes.push(`Error executing: ${err.message}`)
    }

    totalAssertions += cardAssertions
    results.push({
      id: card.id,
      name: card.name,
      passed: cardPassed,
      assertionsCount: cardAssertions,
      notes: cardNotes,
    })
  }

  // 2. Specific Buff Multipliers & Conditions Verification
  let buffTestsPassed = true

  // Test buff_time_blocking (+35% progress, -1 energy cost)
  {
    const baseRun = createMockRun({ activeConditions: [] })
    const buffRun = createMockRun({
      activeConditions: [{ key: 'buff_time_blocking', name: 'Time Blocking', durationTurns: 2 }],
    })
    const resBase = calculateTechniqueEffect(baseRun, 'TEK_01', baseRun.selectedTaskId, createRng(1))
    const resBuff = calculateTechniqueEffect(buffRun, 'TEK_01', buffRun.selectedTaskId, createRng(1))
    if (resBuff.progressGain <= resBase.progressGain || resBuff.energyCost !== resBase.energyCost + 1) {
      buffTestsPassed = false
    }
  }

  // Test buff_premortem (+50% progress, 1.5x und, lock stress to 9)
  {
    const baseRun = createMockRun({ stats: { energy: 8, joy: 6, stress: 2 } })
    const buffRun = createMockRun({
      stats: { energy: 8, joy: 6, stress: 2 },
      activeConditions: [{ key: 'buff_premortem', name: 'Premortem', durationTurns: 3 }],
    })
    const resBase = calculateTechniqueEffect(baseRun, 'TEK_01', baseRun.selectedTaskId, createRng(1))
    const resBuff = calculateTechniqueEffect(buffRun, 'TEK_01', buffRun.selectedTaskId, createRng(1))
    if (resBuff.progressGain <= resBase.progressGain || resBuff.nextStress !== 9) {
      buffTestsPassed = false
    }
  }

  // Test buff_feynman (+20% understanding) & buff_leitner (+15% understanding)
  {
    const feynmanRun = createMockRun({
      activeConditions: [{ key: 'buff_feynman', name: 'Feynman', durationTurns: 3 }],
    })
    const leitnerRun = createMockRun({
      activeConditions: [{ key: 'buff_leitner', name: 'Leitner', durationTurns: 3 }],
    })
    const resBase = calculateTechniqueEffect(createMockRun(), 'TEK_01', null, createRng(1))
    const resFeynman = calculateTechniqueEffect(feynmanRun, 'TEK_01', null, createRng(1))
    const resLeitner = calculateTechniqueEffect(leitnerRun, 'TEK_01', null, createRng(1))
    if (resFeynman.extraUnderstanding <= resBase.extraUnderstanding || resLeitner.extraUnderstanding <= resBase.extraUnderstanding) {
      buffTestsPassed = false
    }
  }

  // Test buff_mind_mapping (+33% progress) & buff_eisenhower (+4 flat progress)
  {
    const mmRun = createMockRun({
      activeConditions: [{ key: 'buff_mind_mapping', name: 'Mind Mapping', durationTurns: 3 }],
    })
    const eisenRun = createMockRun({
      activeConditions: [{ key: 'buff_eisenhower', name: 'Eisenhower', durationTurns: 3 }],
    })
    const resBase = calculateTechniqueEffect(createMockRun(), 'TEK_01', null, createRng(1))
    const resMM = calculateTechniqueEffect(mmRun, 'TEK_01', null, createRng(1))
    const resEisen = calculateTechniqueEffect(eisenRun, 'TEK_01', null, createRng(1))
    if (resMM.progressGain <= resBase.progressGain || resEisen.progressGain !== resBase.progressGain + 4) {
      buffTestsPassed = false
    }
  }

  // Test buff_flow_state (stress locked)
  {
    const flowRun = createMockRun({
      stats: { energy: 8, joy: 6, stress: 4 },
      activeConditions: [{ key: 'buff_flow_state', name: 'Flow State', durationTurns: 2 }],
    })
    // TEK_02 has stress +2 -> nextStress should remain 4 due to lock
    const resFlow = calculateTechniqueEffect(flowRun, 'TEK_02', flowRun.selectedTaskId, createRng(1))
    if (resFlow.nextStress !== 4) {
      buffTestsPassed = false
    }
  }

  // Test buff_ivy_lee (-50% energy cost next morning)
  {
    const ivyRun = createMockRun({
      phase: 'Pagi',
      activeConditions: [{ key: 'buff_ivy_lee', name: 'Ivy Lee', durationTurns: 2 }],
    })
    // TEK_02 costs -4 energy -> half cost is -2
    const resIvy = calculateTechniqueEffect(ivyRun, 'TEK_02', ivyRun.selectedTaskId, createRng(1))
    if (resIvy.energyCost !== -2 || !resIvy.consumeIvyLee) {
      buffTestsPassed = false
    }
  }

  // Test seinfeld_streak
  {
    const streakRun = createMockRun({
      activeConditions: [{ key: 'seinfeld_streak', name: 'Seinfeld Streak x3', durationTurns: 2 }],
    })
    const resStreak = calculateTechniqueEffect(streakRun, 'TEK_05', streakRun.selectedTaskId, createRng(1))
    // x3 means 3 streaks, next streak is x4 -> bonus is (4-1)*7 = 21 progress
    if (resStreak.progressGain < 21) {
      buffTestsPassed = false
    }
  }

  // Test habit_stacking_count (TEK_35)
  {
    const habitRun = createMockRun({
      activeConditions: [{ key: 'habit_stacking_count', name: 'Habit Stacking x2', durationTurns: -1 }],
    })
    const resHabit = calculateTechniqueEffect(habitRun, 'TEK_35', habitRun.selectedTaskId, createRng(1))
    // x2 existing -> next is x3 -> bonus is 3 * 4 = 12 progress
    if (resHabit.progressGain < 12) {
      buffTestsPassed = false
    }
  }

  // Test buff_blurting (splash progress = 2x extraUnderstanding)
  {
    const blurtingRun = createMockRun({
      activeConditions: [{ key: 'buff_blurting', name: 'Blurting', durationTurns: 2 }],
    })
    const resBlurting = calculateTechniqueEffect(blurtingRun, 'TEK_01', blurtingRun.selectedTaskId, createRng(1))
    if (!resBlurting.splashProgress || resBlurting.splashProgress !== Math.max(1, Math.round(resBlurting.extraUnderstanding * 2))) {
      buffTestsPassed = false
    }
  }

  // Test buff_interleaving (different course vs same course)
  {
    const interRunDiff = createMockRun({
      lastStudiedCourse: 'Mata Kuliah Lain',
      activeConditions: [{ key: 'buff_interleaving', name: 'Interleaving', durationTurns: 4 }],
    })
    const interRunSame = createMockRun({
      lastStudiedCourse: 'Komunikasi Massa',
      activeConditions: [{ key: 'buff_interleaving', name: 'Interleaving', durationTurns: 4 }],
    })
    const baseRun = createMockRun()
    const resBase = calculateTechniqueEffect(baseRun, 'TEK_01', baseRun.selectedTaskId, createRng(1))
    const resDiff = calculateTechniqueEffect(interRunDiff, 'TEK_01', interRunDiff.selectedTaskId, createRng(1))
    const resSame = calculateTechniqueEffect(interRunSame, 'TEK_01', interRunSame.selectedTaskId, createRng(1))
    if (
      resDiff.progressGain !== resBase.progressGain + 4 ||
      resDiff.extraUnderstanding <= resBase.extraUnderstanding ||
      !resSame.consumeInterleaving
    ) {
      buffTestsPassed = false
    }
  }

  // Verify all cards that spawn active conditions
  const conditionSpawners: Array<{ id: TechniqueId; expectedKey: string; stateOverrides?: Partial<ActiveRunState> }> = [
    { id: 'TEK_05', expectedKey: 'seinfeld_streak' },
    { id: 'TEK_11', expectedKey: 'buff_135_rule' },
    { id: 'TEK_12', expectedKey: 'buff_time_blocking' },
    { id: 'TEK_13', expectedKey: 'buff_woop' },
    { id: 'TEK_14', expectedKey: 'buff_premortem' },
    { id: 'TEK_15', expectedKey: 'buff_feynman' },
    { id: 'TEK_18', expectedKey: 'buff_blurting' },
    { id: 'TEK_19', expectedKey: 'buff_interleaving' },
    { id: 'TEK_20', expectedKey: 'buff_leitner' },
    { id: 'TEK_21', expectedKey: 'buff_mind_mapping' },
    { id: 'TEK_23', expectedKey: 'buff_side_hustle' },
    { id: 'TEK_25', expectedKey: 'buff_eisenhower' },
    { id: 'TEK_28', expectedKey: 'buff_ivy_lee' },
    { id: 'TEK_29', expectedKey: 'buff_flow_state', stateOverrides: { stats: { energy: 8, joy: 6, stress: 3 } } },
    { id: 'TEK_35', expectedKey: 'habit_stacking_count' },
  ]

  for (const item of conditionSpawners) {
    const run = createMockRun(item.stateOverrides)
    const res = calculateTechniqueEffect(run, item.id, run.selectedTaskId, createRng(1))
    if (!res.newConditions.some((c) => c.key === item.expectedKey)) {
      buffTestsPassed = false
    }
  }

  // 3. Situational Special Mechanics Verification
  let specialMechanicsPassed = true

  // TEK_06 (The 85% Rule finisher)
  {
    const taskLow = createMockTask({ progress: 80, targetProgress: 100 })
    const taskHigh = createMockTask({ progress: 85, targetProgress: 100 })
    const runLow = createMockRun({ activeTasks: [taskLow], selectedTaskId: taskLow.id })
    const runHigh = createMockRun({ activeTasks: [taskHigh], selectedTaskId: taskHigh.id })
    const resLow = calculateTechniqueEffect(runLow, 'TEK_06', taskLow.id, createRng(1))
    const resHigh = calculateTechniqueEffect(runHigh, 'TEK_06', taskHigh.id, createRng(1))
    if (resLow.targetCompletedInstant !== false || resHigh.targetCompletedInstant !== true) {
      specialMechanicsPassed = false
    }
  }

  // TEK_33 (Biological Prime Time 4 Trade-off Phases)
  {
    const phases = ['Pagi', 'Siang', 'Sore', 'Malam'] as const
    for (const p of phases) {
      // Use CHR-03 which has no phase energy/understanding modifier
      const runPhase = createMockRun({ characterId: 'CHR-03', phase: p })
      const res = calculateTechniqueEffect(runPhase, 'TEK_33', runPhase.selectedTaskId, createRng(1))
      if (p === 'Pagi' && (res.energyCost !== -2 || res.extraUnderstanding !== 6)) specialMechanicsPassed = false
      if (p === 'Siang' && (res.energyCost !== 4 || res.progressGain !== 4)) specialMechanicsPassed = false
      if (p === 'Sore' && (res.energyCost !== 3 || res.extraUnderstanding !== -4)) specialMechanicsPassed = false
      if (p === 'Malam' && (res.energyCost !== 4 || res.progressGain !== 0)) specialMechanicsPassed = false
    }
  }

  // TEK_17 (SQ3R: Deep Night Session)
  {
    const tek17 = getTechniqueData('TEK_17')
    if (tek17?.timeRequirement !== 'Malam' || tek17?.energy !== -5) {
      specialMechanicsPassed = false
    }
  }

  // TEK_02 (Chunking: split into 3 sub-tasks)
  {
    const baseRun = createMockRun()
    const resChunk = calculateTechniqueEffect(baseRun, 'TEK_02', baseRun.selectedTaskId, createRng(1))
    if (!resChunk.chunkedTasks || resChunk.chunkedTasks.length !== 3) {
      specialMechanicsPassed = false
    }
  }

  const passedCount = results.filter((r) => r.passed).length
  return {
    totalCardsTested: cards.length,
    passedCardsCount: passedCount,
    failedCardsCount: cards.length - passedCount,
    results,
    buffTestsPassed,
    specialMechanicsPassed,
  }
}

if (process.argv[1]?.includes('simulate_cards.ts')) {
  console.log('--- Running 35 Technique Cards Verification Suite ---')
  const report = runCardSimulations()
  console.log(`Cards Tested: ${report.totalCardsTested}`)
  console.log(`Passed: ${report.passedCardsCount} / ${report.totalCardsTested}`)
  console.log(`Buff Tests Passed: ${report.buffTestsPassed}`)
  console.log(`Special Mechanics Passed: ${report.specialMechanicsPassed}`)
  if (report.failedCardsCount > 0) {
    console.error('Failed Cards:', report.results.filter((r) => !r.passed))
    process.exit(1)
  } else {
    console.log('All 35 Technique Cards passed deterministic verification 100%!')
  }
}
