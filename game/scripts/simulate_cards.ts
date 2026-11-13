// game/scripts/simulate_cards.ts - Comprehensive Technique Cards Verification (V1 + V2)
import teknikJson from '../src/data/teknik.json'
import type {
  ActiveRunState,
  TaskId,
  TaskRunState,
  TechniqueData,
  TechniqueId,
} from '../src/data/types'
import { calculateTechniqueEffect, getTechniqueData } from '../src/engine/technique'
import { calcEffectiveCardStats } from '../src/engine/techniqueStats'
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
  extremeLockPassed: boolean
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
  lifespanBabak: 20,
  remainingBabak: 20,
  probability: 'Pasti',
  spawnRange: { minCycle: 1, maxCycle: 16 },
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
    courseUnderstanding: { 'Komunikasi Massa': 40, 'Mata Kuliah Lain': 20 },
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

  // 1. Iterate all cards (V1 TEK_01..TEK_38 + V2 TEK_39..TEK_58): execution & formula verification
  for (const card of cards) {
    const cardNotes: string[] = []
    let cardPassed = true
    let cardAssertions = 0

    try {
      const rng = createRng(1001)
      const cardNum = parseInt(card.id.replace('TEK_', ''), 10)
      const isV2 = cardNum >= 39
      const baseRun = isV2
        ? createMockRun({ courseUnderstanding: { 'Komunikasi Massa': 72, 'Mata Kuliah Lain': 20 } })
        : createMockRun()

      let deltaSummary = ''
      if (isV2) {
        const preview = calcEffectiveCardStats(card, baseRun, baseRun.selectedTaskId)
        cardAssertions++
        if (!Number.isFinite(preview.progress) || !Number.isFinite(preview.understanding) || typeof preview.energy !== 'number') {
          cardPassed = false
          cardNotes.push(`Invalid V2 WYSIWYG stats for ${card.id}`)
        }
        cardAssertions++
        deltaSummary = `Preview: ${preview.progress >= 0 ? '+' : ''}${preview.progress} prog, ${preview.understanding >= 0 ? '+' : ''}${preview.understanding} und`
      } else {
        const res = calculateTechniqueEffect(baseRun, card.id, baseRun.selectedTaskId, rng)
        cardAssertions++

        if (res.progressGain < 0) {
          cardPassed = false
          cardNotes.push(`Negative progressGain: ${res.progressGain}`)
        }

        if (typeof res.energyCost !== 'number') {
          cardPassed = false
          cardNotes.push(`Invalid energyCost: ${res.energyCost}`)
        }
        cardAssertions++

        // Card-specific deterministic formula verifications
        switch (card.id) {
          case 'TEK_01':
            if (res.extraUnderstanding !== card.understanding + Math.max(1, Math.round(40 * 0.15))) {
              cardPassed = false
              cardNotes.push('TEK_01 formula mismatch')
            }
            break
          case 'TEK_03':
            if (res.nextJoy !== baseRun.stats.joy + 3 || res.nextStress !== baseRun.stats.stress - 2 || !res.newConditions.some((c) => c.key === 'buff_temptation_bundling')) {
              cardPassed = false
              cardNotes.push('TEK_03 joy loss immunity buff failed')
            }
            break
          case 'TEK_04': {
            const lowUndRun = createMockRun({ courseUnderstanding: { 'Komunikasi Massa': 25 } })
            const resLow = calculateTechniqueEffect(lowUndRun, 'TEK_04', lowUndRun.selectedTaskId, createRng(1))
            if (resLow.extraUnderstanding !== card.understanding + 20) {
              cardPassed = false
              cardNotes.push('TEK_04 <30 understanding bonus failed')
            }
            break
          }
          case 'TEK_07': {
            const nightRun = createMockRun({ phase: 'Malam' })
            const resNight = calculateTechniqueEffect(nightRun, 'TEK_07', nightRun.selectedTaskId, createRng(1))
            if (resNight.progressGain <= res.progressGain) {
              cardPassed = false
              cardNotes.push('TEK_07 night doubling failed')
            }
            break
          }
          case 'TEK_10': {
            const lowRun = createMockRun({ courseUnderstanding: { 'Komunikasi Massa': 20 } })
            const resLow = calculateTechniqueEffect(lowRun, 'TEK_10', lowRun.selectedTaskId, createRng(1))
            if (resLow.extraUnderstanding !== card.understanding + Math.min(25, Math.round(20 * 0.5))) {
              cardPassed = false
              cardNotes.push('TEK_10 pareto bonus failed')
            }
            break
          }
          case 'TEK_26':
            if (res.nextJoy < baseRun.stats.joy + 2) {
              cardPassed = false
              cardNotes.push('TEK_26 joy bonus failed')
            }
            break
          case 'TEK_27': {
            const lowEnergyRun = createMockRun({ stats: { energy: 6, joy: 6, stress: 3 } })
            const resLow = calculateTechniqueEffect(lowEnergyRun, 'TEK_27', lowEnergyRun.selectedTaskId, createRng(1))
            if (res.progressGain !== resLow.progressGain + 10) {
              cardPassed = false
              cardNotes.push('TEK_27 >=8 energy sprint bonus failed')
            }
            break
          }
          case 'TEK_34': {
            const deadlineTask = createMockTask({ remainingBabak: 3 })
            const dlRun = createMockRun({ activeTasks: [deadlineTask], selectedTaskId: deadlineTask.id })
            const resDL = calculateTechniqueEffect(dlRun, 'TEK_34', deadlineTask.id, createRng(1))
            if (resDL.progressGain !== res.progressGain + 12) {
              cardPassed = false
              cardNotes.push('TEK_34 deadline sprint bonus failed')
            }
            break
          }
        }
        cardAssertions++
        deltaSummary = `Delta: +${res.progressGain} prog, ${res.extraUnderstanding} und`
      }

      // Turn logic & pile verification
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

      if (card.id === 'TEK_24' || card.id === 'TEK_58') {
        if (!turnRes.nextRun.exhaustPile.includes(card.id)) {
          cardPassed = false
          cardNotes.push(`${card.id} was not moved to exhaustPile`)
        }
      } else if (card.id === 'TEK_39') {
        if (!(turnRes.nextRun.longTermMemoryPile ?? []).includes('TEK_39')) {
          cardPassed = false
          cardNotes.push('TEK_39 was not moved to longTermMemoryPile')
        }
      } else if (card.id === 'TEK_54') {
        if (!(turnRes.nextRun.deferredReturnCards ?? []).some((d) => d.techniqueId === 'TEK_54')) {
          cardPassed = false
          cardNotes.push('TEK_54 was not queued in deferredReturnCards')
        }
      } else {
        if (!turnRes.nextRun.discardPile.includes(card.id)) {
          cardPassed = false
          cardNotes.push(`${card.id} was not moved to discardPile`)
        }
      }
      cardAssertions++

      cardNotes.push(`Resolved cleanly. ${deltaSummary}`)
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

  // Test buff_feynman (+25% understanding)
  {
    const feynmanRun = createMockRun({
      activeConditions: [{ key: 'buff_feynman', name: 'Feynman', durationTurns: 3 }],
    })
    const resBase = calculateTechniqueEffect(createMockRun(), 'TEK_01', null, createRng(1))
    const resFeynman = calculateTechniqueEffect(feynmanRun, 'TEK_01', null, createRng(1))
    if (resFeynman.extraUnderstanding <= resBase.extraUnderstanding) {
      buffTestsPassed = false
    }
  }

  // Test buff_mind_mapping (+33% progress) & buff_eisenhower (+8 flat progress)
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
    if (resMM.progressGain <= resBase.progressGain || resEisen.progressGain !== resBase.progressGain + 8) {
      buffTestsPassed = false
    }
  }

  // Test buff_flow_state (stress locked)
  {
    const flowRun = createMockRun({
      stats: { energy: 8, joy: 6, stress: 4 },
      activeConditions: [{ key: 'buff_flow_state', name: 'Flow State', durationTurns: 2 }],
    })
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
    if (resStreak.progressGain !== 19) {
      buffTestsPassed = false
    }
  }

  // Test habit_stacking_count (TEK_35)
  {
    const habitRun = createMockRun({
      activeConditions: [{ key: 'habit_stacking_count', name: 'Habit Stacking x2', durationTurns: -1 }],
    })
    const resHabit = calculateTechniqueEffect(habitRun, 'TEK_35', habitRun.selectedTaskId, createRng(1))
    if (resHabit.progressGain !== 22) {
      buffTestsPassed = false
    }
  }

  // Test buff_blurting & buff_interleaving
  {
    const blurtingRun = createMockRun({
      activeConditions: [{ key: 'buff_blurting', name: 'Blurting', durationTurns: 2 }],
    })
    const resBlurting = calculateTechniqueEffect(blurtingRun, 'TEK_01', blurtingRun.selectedTaskId, createRng(1))
    if (!resBlurting.splashProgress || resBlurting.splashProgress !== Math.max(1, Math.round(resBlurting.extraUnderstanding * 4))) {
      buffTestsPassed = false
    }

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
      resDiff.progressGain !== resBase.progressGain + 10 ||
      resDiff.extraUnderstanding !== resBase.extraUnderstanding + 15 ||
      resSame.progressGain !== resBase.progressGain
    ) {
      buffTestsPassed = false
    }
  }

  // Verify all cards that spawn active conditions
  const conditionSpawners: Array<{ id: TechniqueId; expectedKey: string; stateOverrides?: Partial<ActiveRunState> }> = [
    { id: 'TEK_03', expectedKey: 'buff_temptation_bundling' },
    { id: 'TEK_05', expectedKey: 'seinfeld_streak' },
    { id: 'TEK_11', expectedKey: 'buff_135_rule' },
    { id: 'TEK_12', expectedKey: 'buff_time_blocking' },
    { id: 'TEK_13', expectedKey: 'buff_woop' },
    { id: 'TEK_14', expectedKey: 'buff_premortem' },
    { id: 'TEK_15', expectedKey: 'buff_feynman' },
    { id: 'TEK_18', expectedKey: 'buff_blurting' },
    { id: 'TEK_19', expectedKey: 'buff_interleaving' },
    { id: 'TEK_20', expectedKey: 'leitner_box_count' },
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
      console.log('Condition spawner missing:', item.id, item.expectedKey, res.newConditions)
      buffTestsPassed = false
    }
  }

  // 3. Situational Special Mechanics Verification
  let specialMechanicsPassed = true

  // TEK_06 (85% Finisher)
  {
    const taskLow = createMockTask({ progress: 80, targetProgress: 100 })
    const taskHigh = createMockTask({ progress: 85, targetProgress: 100 })
    const runLow = createMockRun({ activeTasks: [taskLow], selectedTaskId: taskLow.id })
    const runHigh = createMockRun({ activeTasks: [taskHigh], selectedTaskId: taskHigh.id })
    const resLow = calculateTechniqueEffect(runLow, 'TEK_06', taskLow.id, createRng(1))
    const resHigh = calculateTechniqueEffect(runHigh, 'TEK_06', taskHigh.id, createRng(1))
    if (Boolean(resLow.targetCompletedInstant) !== false || Boolean(resHigh.targetCompletedInstant) !== true) {
      specialMechanicsPassed = false
    }
  }

  // TEK_33 (Adaptive Circadian Boost)
  {
    const phases = ['Pagi', 'Siang', 'Sore', 'Malam'] as const
    for (const p of phases) {
      const runPhase = createMockRun({ characterId: 'CHR-03', phase: p })
      const res = calculateTechniqueEffect(runPhase, 'TEK_33', runPhase.selectedTaskId, createRng(1))
      if (p === 'Pagi' && (res.nextJoy !== Math.min(10, runPhase.stats.joy + 5) || (res.extraUnderstanding !== 15 && !res.splashCourse))) specialMechanicsPassed = false
      if (p === 'Siang' && (res.energyCost !== 0 || (res.progressGain !== 15 && !res.otherTasksBonus))) specialMechanicsPassed = false
      if (p === 'Sore' && (res.energyCost !== 6 || res.nextStress !== Math.max(0, runPhase.stats.stress - 4))) specialMechanicsPassed = false
      if (p === 'Malam' && (res.energyCost !== 6 || res.nextStress !== 0 || res.nextJoy !== 1)) specialMechanicsPassed = false
    }
  }

  // TEK_17 (SQ3R: Deep Night Session) & TEK_02 (Chunking) & TEK_32 (Rubber Duck combo)
  {
    const tek17 = getTechniqueData('TEK_17')
    if (tek17?.timeRequirement !== 'Malam' || tek17?.energy !== -5) specialMechanicsPassed = false

    const baseRun = createMockRun()
    const resChunk = calculateTechniqueEffect(baseRun, 'TEK_02', baseRun.selectedTaskId, createRng(1))
    if (!resChunk.chunkedTasks || resChunk.chunkedTasks.length !== 3) specialMechanicsPassed = false

    // TEK_32 Rubber Duck Debugging study combo
    const studyActionRun = createMockRun({
      actionHistory: [{ id: '1', cycle: 1, phase: 'Pagi', type: 'CARD', techniqueId: 'TEK_01', title: 'Mainkan: Pomodoro Technique', description: 'Pomodoro played' }],
    })
    const resStudyDuck = calculateTechniqueEffect(studyActionRun, 'TEK_32', studyActionRun.selectedTaskId, createRng(1))
    const resNoStudyDuck = calculateTechniqueEffect(baseRun, 'TEK_32', baseRun.selectedTaskId, createRng(1))
    if (resStudyDuck.extraUnderstanding <= resNoStudyDuck.extraUnderstanding) specialMechanicsPassed = false
  }

  // 4. Reviewer Attack Vector: Extreme Priority Stat Lock
  // Test buff_premortem (lock stress 9) + buff_woop (cap stress +1) + CHR-03 (low progress +1) + TEK_32 (-3 stress)
  let extremeLockPassed = true
  {
    const attackRun = createMockRun({
      characterId: 'CHR-03',
      stats: { energy: 8, joy: 6, stress: 3 },
      activeConditions: [
        { key: 'buff_premortem', name: 'Premortem', durationTurns: 3 },
        { key: 'buff_woop', name: 'WOOP', durationTurns: 3 },
      ],
      actionHistory: [{ id: '1', cycle: 1, phase: 'Pagi', type: 'CARD', techniqueId: 'TEK_01', title: 'Mainkan: Pomodoro Technique', description: 'Pomodoro played' }],
    })
    const resAttack = calculateTechniqueEffect(attackRun, 'TEK_32', attackRun.selectedTaskId, createRng(1))
    const turnAttack = applyTechniqueToRun({ ...attackRun, hand: ['TEK_32'] }, 'TEK_32', attackRun.selectedTaskId)
    if (resAttack.nextStress !== 9 || turnAttack.nextRun.stats.stress !== 9) {
      extremeLockPassed = false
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
    extremeLockPassed,
  }
}

if (process.argv[1]?.includes('simulate_cards.ts')) {
  const report = runCardSimulations()
  console.log(`--- Running ${report.totalCardsTested} Technique Cards Verification Suite ---`)
  console.log(`Cards Tested: ${report.totalCardsTested}`)
  console.log(`Passed: ${report.passedCardsCount} / ${report.totalCardsTested}`)
  console.log(`Buff Tests Passed: ${report.buffTestsPassed}`)
  console.log(`Special Mechanics Passed: ${report.specialMechanicsPassed}`)
  console.log(`Extreme Lock Attack Vector Passed: ${report.extremeLockPassed}`)
  if (report.failedCardsCount > 0 || !report.extremeLockPassed) {
    console.error('Failed Cards:', report.results.filter((r) => !r.passed))
    process.exit(1)
  } else {
    console.log(`All ${report.totalCardsTested} Technique Cards passed deterministic verification 100%!`)
  }
}
