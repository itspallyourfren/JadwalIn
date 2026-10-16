import { describe, expect, it } from 'vitest'
import { calculateTechniqueEffect } from './technique'
import { evaluatePhaseConditions } from '../store/gameTurn'
import type { ActiveRunState, TaskRunState } from '../data/types'

const createMockRun = (overrides?: Partial<ActiveRunState>): ActiveRunState => {
  const mockTask: TaskRunState = {
    id: 'TSK-0101', characterId: 'CHR-01', course: 'Komunikasi Massa', name: 'Paper Analisis Media',
    scale: 'Kecil', targetUnderstanding: 30, targetProgress: 40, progress: 10, lifespanBabak: 8, remainingBabak: 8, status: 'ACTIVE',
    spawnRange: { minCycle: 1, maxCycle: 4 }, probability: 'Pasti',
  }
  return {
    seed: 12345, rngState: 1, gameState: 'STATE_ACTION_SELECT', characterId: 'CHR-01', cycle: 1, phase: 'Siang',
    stats: { energy: 8, joy: 6, stress: 2 }, activeTasks: [mockTask],
    courseUnderstanding: { 'Komunikasi Massa': 20, 'Metode Penelitian': 10 },
    deck: ['TEK_01', 'TEK_02'], drawPile: ['TEK_01'], hand: ['TEK_01', 'TEK_02'], discardPile: [], exhaustPile: [],
    rerollsLeft: 2, thinningUsed: false, absenceCount: 0, burnoutStreak: 0, apathyStreak: 0, activeConditions: [],
    selectedTaskId: 'TSK-0101', lectureActive: false, pendingEventId: null, actionHistory: [], finalEndingId: null,
    finalGpa: 0, finalScore: 0, ...overrides,
  }
}

describe('calculateTechniqueEffect engine - TEK_01 to TEK_35', () => {
  const rng = () => 0.5

  it('calculates TEK_01 Pomodoro with 0.14 scaling understanding bonus', () => {
    const run = createMockRun()
    const res = calculateTechniqueEffect(run, 'TEK_01', 'TSK-0101', rng)
    // base und 4 + round(20 * 0.14 = 2.8 -> 3) = 7
    expect(res.extraUnderstanding).toBe(7)
    expect(res.energyCost).toBe(-3)
  })

  it('calculates TEK_02 Task Chunking splitting task into 3 sub-tasks with progressGain bonus', () => {
    const run = createMockRun()
    run.activeTasks[0].targetProgress = 30
    run.activeTasks[0].progress = 5
    const res = calculateTechniqueEffect(run, 'TEK_02', 'TSK-0101', rng)
    expect(res.chunkedTasks?.length).toBe(3)
    expect(res.chunkedTasks?.[0].targetProgress).toBe(10) // 30 / 3 = 10
    expect(res.chunkedTasks?.[0].progress).toBe(7) // ceil((5 + 15) / 3) = 7
    expect(res.chunkedTasks?.[0].name).toContain('[Chunk-1]')
  })

  it('does not re-chunk already chunked tasks', () => {
    const run = createMockRun()
    run.activeTasks[0].name = '[Chunk-1] Makalah Teori Belajar'
    const res = calculateTechniqueEffect(run, 'TEK_02', 'TSK-0101', rng)
    expect(res.chunkedTasks).toBeUndefined()
  })

  it('does not allow TEK_02 to chunk Tugas Akhir', () => {
    const taTask: TaskRunState = {
      id: 'TSK-0104', characterId: 'CHR-01', course: 'Tugas Akhir Skripsi', name: 'Skripsi Akhir',
      scale: 'Tugas Akhir', targetUnderstanding: 60, targetProgress: 100, progress: 20,
      lifespanBabak: 16, remainingBabak: 16, status: 'ACTIVE',
      spawnRange: { minCycle: 8, maxCycle: 12 }, probability: 'Pool TA (Pasti)',
    }
    const run = createMockRun({ activeTasks: [taTask] })
    const res = calculateTechniqueEffect(run, 'TEK_02', 'TSK-0104', rng)
    expect(res.chunkedTasks).toBeUndefined()
  })

  it('calculates TEK_03 Temptation Bundling locking Joy to 7 and Stress to 3', () => {
    const run = createMockRun({ stats: { energy: 7, joy: 2, stress: 9 } })
    const res = calculateTechniqueEffect(run, 'TEK_03', 'TSK-0101', rng)
    expect(res.nextJoy).toBe(7)
    expect(res.nextStress).toBe(3)
  })

  it('calculates TEK_04 Zeigarnik bonus +16 when understanding < 30', () => {
    const run = createMockRun()
    const res = calculateTechniqueEffect(run, 'TEK_04', 'TSK-0101', rng)
    // base und 3 + 16 = 19
    expect(res.extraUnderstanding).toBe(19)
  })

  it('calculates TEK_05 Seinfeld streak bonus on progress', () => {
    const run = createMockRun({
      activeConditions: [{ key: 'seinfeld_streak', name: 'Seinfeld Streak x1', durationTurns: 1 }],
    })
    const res = calculateTechniqueEffect(run, 'TEK_05', 'TSK-0101', rng)
    // streak 2: extra progress +7 (formula: Math.round(7 * 1.2) + 7 = 8 + 7 = 15)
    expect(res.progressGain).toBe(15)
    expect(res.extraUnderstanding).toBe(3)
    expect(res.newConditions[0].durationTurns).toBe(2)
  })

  it('calculates TEK_06 85% rule auto completes task reaching 85%', () => {
    const run = createMockRun()
    run.activeTasks[0].progress = 30
    const res = calculateTechniqueEffect(run, 'TEK_06', 'TSK-0101', rng)
    expect(res.targetCompletedInstant).toBe(true)
  })

  it('calculates TEK_07 Ulysses Pact doubling progress at night', () => {
    const run = createMockRun({ phase: 'Malam' })
    const res = calculateTechniqueEffect(run, 'TEK_07', 'TSK-0101', rng)
    expect(res.progressGain).toBeGreaterThanOrEqual(20)
  })

  it('calculates TEK_08 10-Minute Rule 50:50 RNG roll when Joy > 5', () => {
    const run = createMockRun({ stats: { energy: 8, joy: 7, stress: 2 } })
    // Branch A: rng < 0.5 -> +15% target progress to random task
    const rngProg = () => 0.2
    const resProg = calculateTechniqueEffect(run, 'TEK_08', 'TSK-0101', rngProg)
    // target task targetProgress = 40; 40 * 0.15 = 6 bonus; base progress: 8 * 1.2 = 10 + 6 = 16
    expect(resProg.progressGain).toBe(16)

    // Branch B: rng >= 0.5 -> +10% understanding to random course
    const rngUnd = () => 0.8
    const resUnd = calculateTechniqueEffect(run, 'TEK_08', 'TSK-0101', rngUnd)
    expect(resUnd.extraUnderstanding + (resUnd.splashCourse?.amount ?? 0)).toBeGreaterThanOrEqual(1)
  })

  it('calculates TEK_09 Eat That Frog bonus +7 understanding when progress < 20%', () => {
    const run = createMockRun()
    run.activeTasks[0].progress = 5 // 5/40 = 12.5% < 20%
    const res = calculateTechniqueEffect(run, 'TEK_09', 'TSK-0101', rng)
    // base und 4 + 7 = 11
    expect(res.extraUnderstanding).toBe(11)
  })

  it('calculates TEK_09 Eat That Frog bonus +13% progress when progress >= 20%', () => {
    const run = createMockRun()
    run.activeTasks[0].progress = 10 // 10/40 = 25% >= 20%
    const res = calculateTechniqueEffect(run, 'TEK_09', 'TSK-0101', rng)
    // base progress 17 * 1.2 = 20 + round(40 * 0.13 = 5.2 -> 5) = 25
    expect(res.progressGain).toBe(25)
  })

  it('calculates TEK_10 Pareto 80/20 scaling bonus max 12', () => {
    const run = createMockRun({ courseUnderstanding: { 'Komunikasi Massa': 15 } })
    const res = calculateTechniqueEffect(run, 'TEK_10', 'TSK-0101', rng)
    // base und 5 + round(15 * 0.5 = 7.5 -> 8) = 13
    expect(res.extraUnderstanding).toBe(13)
  })

  it('calculates TEK_13 WOOP Framework adds stress cap buff', () => {
    const run = createMockRun()
    const res = calculateTechniqueEffect(run, 'TEK_13', 'TSK-0101', rng)
    expect(res.newConditions.some((c) => c.key === 'buff_woop')).toBe(true)
  })

  it('calculates TEK_14 Premortem locking stress to 9 and buffing', () => {
    const run = createMockRun({ stats: { energy: 7, joy: 5, stress: 3 } })
    const res = calculateTechniqueEffect(run, 'TEK_14', 'TSK-0101', rng)
    expect(res.nextStress).toBe(9)
    expect(res.newConditions.some((c) => c.key === 'buff_premortem')).toBe(true)
  })

  it('calculates TEK_15 Feynman buffing understanding by +20%', () => {
    const run = createMockRun({
      activeConditions: [{ key: 'buff_feynman', name: 'Metode Feynman (+20% Paham)', durationTurns: 3 }],
    })
    const res = calculateTechniqueEffect(run, 'TEK_15', 'TSK-0101', rng)
    // base und 10 * 1.2 = 12
    expect(res.extraUnderstanding).toBe(12)
  })

  it('calculates TEK_16 Active Recall bonus 3% understanding', () => {
    const run = createMockRun({ courseUnderstanding: { 'Komunikasi Massa': 100 } })
    const res = calculateTechniqueEffect(run, 'TEK_16', 'TSK-0101', rng)
    // base und 6 + round(100 * 0.03 = 3) = 9
    expect(res.extraUnderstanding).toBe(9)
  })

  it('calculates TEK_17 SQ3R Method granting +20 instant progress and skipping next phase', () => {
    const run = createMockRun({ phase: 'Malam' })
    const res = calculateTechniqueEffect(run, 'TEK_17', 'TSK-0101', rng)
    expect(res.skipNextPhase).toBe(true)
    expect(res.progressGain).toBeGreaterThanOrEqual(28) // base 7*1.2 = 8 + 20 = 28
  })

  it('calculates TEK_18 Blurting providing 2x understanding splash progress to active tasks', () => {
    const run = createMockRun({
      activeConditions: [{ key: 'buff_blurting', name: 'Blurting', durationTurns: 2 }],
    })
    // TEK_01 extraUnderstanding is 7, so splashProgress = 7 * 2 = 14
    const res = calculateTechniqueEffect(run, 'TEK_01', 'TSK-0101', rng)
    expect(res.splashProgress).toBe(14)
  })

  it('calculates TEK_20 Leitner buffing understanding by +15%', () => {
    const run = createMockRun({
      activeConditions: [{ key: 'buff_leitner', name: 'Leitner (+15% Paham)', durationTurns: 3 }],
    })
    const res = calculateTechniqueEffect(run, 'TEK_20', 'TSK-0101', rng)
    // base und 6 * 1.15 = 6.9 -> 7
    expect(res.extraUnderstanding).toBe(7)
  })

  it('calculates TEK_22 Dual Coding splashing 30% understanding to other course', () => {
    const run = createMockRun()
    const res = calculateTechniqueEffect(run, 'TEK_22', 'TSK-0101', rng)
    expect(res.splashCourse).toBeDefined()
    expect(res.splashCourse?.course).toBe('Metode Penelitian')
    expect(res.splashCourse?.amount).toBe(2) // 6 * 0.3 = 1.8 -> 2
  })

  it('calculates TEK_23 Side Hustle exclusive reducing mental burden', () => {
    const run = createMockRun({ characterId: 'CHR-04' })
    const res = calculateTechniqueEffect(run, 'TEK_23', 'TSK-0101', rng)
    expect(res.newConditions.some((c) => c.key === 'buff_side_hustle')).toBe(true)
  })

  it('calculates TEK_24 Exhaust SKS targeting Tugas Akhir with base 30 progress', () => {
    const taTask: TaskRunState = {
      id: 'TSK-0104', characterId: 'CHR-01', course: 'Tugas Akhir Skripsi', name: 'Skripsi Akhir',
      scale: 'Tugas Akhir', targetUnderstanding: 60, targetProgress: 100, progress: 20,
      lifespanBabak: 16, remainingBabak: 16, status: 'ACTIVE',
      spawnRange: { minCycle: 8, maxCycle: 12 }, probability: 'Pool TA (Pasti)',
    }
    const run = createMockRun({
      activeTasks: [taTask, ...createMockRun().activeTasks],
      phase: 'Malam',
    })
    const res = calculateTechniqueEffect(run, 'TEK_24', 'TSK-0101', rng)
    expect(res.course).toBe('Tugas Akhir Skripsi')
    expect(res.progressGain).toBeGreaterThanOrEqual(30)
  })

  it('calculates TEK_21 Mind Mapping +33% progress multiplier', () => {
    const run = createMockRun({
      activeConditions: [{ key: 'buff_mind_mapping', name: 'Mind Mapping (+33% Progres)', durationTurns: 3 }],
    })
    const res = calculateTechniqueEffect(run, 'TEK_01', 'TSK-0101', rng)
    // base progress 9 * (1.2 * 1.33 = 1.596) = 14
    expect(res.progressGain).toBe(14)
  })

  // 11 New Techniques Tests
  it('calculates TEK_25 Matriks Eisenhower adding +4 flat progress condition', () => {
    const run = createMockRun()
    const res = calculateTechniqueEffect(run, 'TEK_25', 'TSK-0101', rng)
    expect(res.newConditions.some((c) => c.key === 'buff_eisenhower')).toBe(true)

    // Verify when buff_eisenhower is active, action progress gets +4 flat
    const runWithBuff = createMockRun({
      activeConditions: [{ key: 'buff_eisenhower', name: 'Matriks Eisenhower (+4 Progres)', durationTurns: 3 }],
    })
    const resAction = calculateTechniqueEffect(runWithBuff, 'TEK_01', 'TSK-0101', rng)
    // base progress for TEK_01 is 9 * 1.2 = 11; with Eisenhower +4 = 15
    expect(resAction.progressGain).toBe(15)
  })

  it('calculates TEK_26 Structured Procrastination giving +3 Joy and +30% target progress to up to 2 other active tasks', () => {
    const task2: TaskRunState = {
      id: 'TSK-0102', characterId: 'CHR-01', course: 'Metode Penelitian', name: 'Tugas Riset',
      scale: 'Sedang', targetUnderstanding: 40, targetProgress: 50, progress: 10, lifespanBabak: 8, remainingBabak: 8, status: 'ACTIVE',
      spawnRange: { minCycle: 1, maxCycle: 6 }, probability: 'Sedang',
    }
    const run = createMockRun({ activeTasks: [createMockRun().activeTasks[0], task2], stats: { energy: 8, joy: 5, stress: 2 } })
    const res = calculateTechniqueEffect(run, 'TEK_26', 'TSK-0101', rng)
    // Joy: 5 + 1 (base) + 3 (instant) = 9
    expect(res.nextJoy).toBe(9)
    expect(res.otherTasksBonus).toBeDefined()
    expect(res.otherTasksBonus?.length).toBe(1)
    expect(res.otherTasksBonus?.[0].taskId).toBe('TSK-0102')
    expect(res.otherTasksBonus?.[0].progressDelta).toBe(15) // 50 * 0.30 = 15
  })

  it('calculates TEK_27 Action Method Sprint doubling progress when energy > 7', () => {
    const runHighEnergy = createMockRun({ stats: { energy: 8, joy: 6, stress: 2 } })
    const resHigh = calculateTechniqueEffect(runHighEnergy, 'TEK_27', 'TSK-0101', rng)
    // 12 * 1.2 = 14 * 2 = 28 (or 12*2 = 24 with mult)
    expect(resHigh.progressGain).toBeGreaterThanOrEqual(24)
    expect(resHigh.extraUnderstanding).toBe(0)

    const runLowEnergy = createMockRun({ stats: { energy: 6, joy: 6, stress: 2 } })
    const resLow = calculateTechniqueEffect(runLowEnergy, 'TEK_27', 'TSK-0101', rng)
    expect(resLow.progressGain).toBeLessThan(resHigh.progressGain)
  })

  it('calculates TEK_28 Ivy Lee Method adding buff and halving morning energy cost', () => {
    const runMalam = createMockRun({ phase: 'Malam' })
    const res = calculateTechniqueEffect(runMalam, 'TEK_28', 'TSK-0101', rng)
    expect(res.newConditions.some((c) => c.key === 'buff_ivy_lee')).toBe(true)

    // Next morning with buff_ivy_lee
    const runPagi = createMockRun({
      phase: 'Pagi',
      activeConditions: [{ key: 'buff_ivy_lee', name: 'Ivy Lee Method', durationTurns: 1 }],
    })
    // TEK_09 base energy cost is -6; halved is -3
    const resAction = calculateTechniqueEffect(runPagi, 'TEK_09', 'TSK-0101', rng)
    expect(resAction.energyCost).toBe(-3)
  })

  it('calculates TEK_29 Flow State Sprint adding +10 progress and locking stress when stress < 6', () => {
    const runLowStress = createMockRun({ stats: { energy: 8, joy: 6, stress: 3 } })
    const res = calculateTechniqueEffect(runLowStress, 'TEK_29', 'TSK-0101', rng)
    // base progress 19 * 1.2 = 23 + 10 = 33
    expect(res.progressGain).toBe(33)
    expect(res.newConditions.some((c) => c.key === 'buff_flow_state')).toBe(true)

    // Next turn with buff_flow_state locks stress from increasing
    const runLocked = createMockRun({
      stats: { energy: 8, joy: 6, stress: 3 },
      activeConditions: [{ key: 'buff_flow_state', name: 'Flow State (Stres Terkunci)', durationTurns: 1 }],
    })
    // TEK_04 base stress is +3; with lock nextStress stays at 3
    const resCard = calculateTechniqueEffect(runLocked, 'TEK_04', 'TSK-0101', rng)
    expect(resCard.nextStress).toBe(3)
  })

  it('calculates TEK_30 Kanban Focus boosting progress by active task count to all active tasks', () => {
    const task2: TaskRunState = {
      id: 'TSK-0102', characterId: 'CHR-01', course: 'Metode Penelitian', name: 'Tugas 2',
      scale: 'Kecil', targetUnderstanding: 20, targetProgress: 30, progress: 0, lifespanBabak: 8, remainingBabak: 8, status: 'ACTIVE',
      spawnRange: { minCycle: 1, maxCycle: 6 }, probability: 'Pasti',
    }
    const run = createMockRun({ activeTasks: [createMockRun().activeTasks[0], task2] })
    const res = calculateTechniqueEffect(run, 'TEK_30', 'TSK-0101', rng)
    // 2 active tasks: target gets +2 and splashProgress is 2
    expect(res.splashProgress).toBe(2)
    // base progress 13 * 1.2 = 16 + 2 = 18
    expect(res.progressGain).toBe(18)
  })

  it('calculates TEK_31 5-Second Rule doubling progress and 0 energy when progress < 10%', () => {
    const runFresh = createMockRun()
    runFresh.activeTasks[0].progress = 2 // 2/40 = 5% < 10%
    const res = calculateTechniqueEffect(runFresh, 'TEK_31', 'TSK-0101', rng)
    // base 7 * 1.2 = 8 -> 8 * 2 = 16
    expect(res.progressGain).toBeGreaterThanOrEqual(14)
    expect(res.energyCost).toBe(0) // free energy cost!
  })

  it('calculates TEK_32 Rubber Duck Debugging doubling understanding and reducing stress if previous action was study', () => {
    const runAfterStudy = createMockRun({
      actionHistory: [{
        id: '1', cycle: 1, phase: 'Pagi', type: 'CARD', title: 'Mainkan: Pomodoro', description: '+4 Paham',
      }],
      stats: { energy: 6, joy: 5, stress: 5 },
    })
    const res = calculateTechniqueEffect(runAfterStudy, 'TEK_32', 'TSK-0101', rng)
    // base und 7 * 2 = 14
    expect(res.extraUnderstanding).toBe(14)
    // base energy -4 + 1 = -3
    expect(res.energyCost).toBe(-3)
    // base stress +4, but reduced by 1 -> nextStress = 5 + 4 - 1 = 8
    expect(res.nextStress).toBe(8)
  })

  it('calculates TEK_33 Biological Prime Time adaptive bonus per phase', () => {
    const resPagi = calculateTechniqueEffect(createMockRun({ phase: 'Pagi', stats: { energy: 5, joy: 5, stress: 5 } }), 'TEK_33', 'TSK-0101', rng)
    expect(resPagi.nextJoy).toBe(9) // 5 + 1 (base) + 3 (Pagi bonus) = 9

    const resSiang = calculateTechniqueEffect(createMockRun({ phase: 'Siang', stats: { energy: 5, joy: 5, stress: 5 } }), 'TEK_33', 'TSK-0101', rng)
    expect(resSiang.nextStress).toBe(3) // 5 + 2 (base) - 4 (Siang bonus) = 3

    const resSore = calculateTechniqueEffect(createMockRun({ phase: 'Sore', stats: { energy: 5, joy: 5, stress: 5 } }), 'TEK_33', 'TSK-0101', rng)
    expect(resSore.energyCost).toBe(-2)
    expect(resSore.nextJoy).toBe(8) // 5 + 1 + 2 = 8
    expect(resSore.nextStress).toBe(5) // 5 + 2 - 2 = 5

    const resMalam = calculateTechniqueEffect(createMockRun({ characterId: 'CHR-03', phase: 'Malam', stats: { energy: 5, joy: 5, stress: 5 } }), 'TEK_33', 'TSK-0101', rng)
    expect(resMalam.energyCost).toBe(0) // -5 base + 5 Malam refund = 0 (free to play)
  })

  it('calculates TEK_34 Hukum Parkinson granting 2x progress (52 total) and +3 stress when deadline <= 1 cycle', () => {
    const runTight = createMockRun({ stats: { energy: 8, joy: 5, stress: 4 } })
    runTight.activeTasks[0].remainingBabak = 3 // <= 4 (1 cycle)
    const res = calculateTechniqueEffect(runTight, 'TEK_34', 'TSK-0101', rng)
    // base progress 22 * 1.2 = 26; doubled = 52
    expect(res.progressGain).toBe(52)
    expect(res.nextStress).toBe(10) // 4 + 5 (base) + 3 (deadline panic) = 12 -> clamped to 10
  })

  it('calculates TEK_35 Habit Stacking cumulative permanent stacking', () => {
    const runFirst = createMockRun()
    const res1 = calculateTechniqueEffect(runFirst, 'TEK_35', 'TSK-0101', rng)
    // 1st play: base 7 * 1.2 = 8 + 3 = 11 progress
    expect(res1.progressGain).toBe(11)
    expect(res1.newConditions.some((c) => c.key === 'habit_stacking_count' && c.name.includes('x1'))).toBe(true)

    // 2nd play: existing stack x1
    const runSecond = createMockRun({
      activeConditions: [{ key: 'habit_stacking_count', name: 'Habit Stacking x1', durationTurns: -1 }],
    })
    const res2 = calculateTechniqueEffect(runSecond, 'TEK_35', 'TSK-0101', rng)
    // 2nd play: base 7 * 1.2 = 8 + 6 = 14 progress
    expect(res2.progressGain).toBe(14)
    expect(res2.newConditions.some((c) => c.key === 'habit_stacking_count' && c.name.includes('x2'))).toBe(true)
  })

  it('calculates TEK_19 Interleaving bonus on different course and expires on consecutive same course', () => {
    // 1. First study or different course: applies +50% understanding
    const runDiff = createMockRun({
      lastStudiedCourse: 'Algoritma',
      activeConditions: [{ key: 'buff_interleaving', name: 'Interleaving', durationTurns: 5 }],
    })
    // target task course is 'Matematika Dasar' !== 'Algoritma'
    const resDiff = calculateTechniqueEffect(runDiff, 'TEK_01', 'TSK-0101', rng)
    expect(resDiff.extraUnderstanding).toBe(9) // base 4 * 1.5 = 6 + 3 (Pomodoro) = 9
    expect(resDiff.consumeInterleaving).toBeFalsy()

    // 2. Same course consecutively: bonus fails, consumeInterleaving = true
    const runSame = createMockRun({
      lastStudiedCourse: 'Komunikasi Massa',
      activeConditions: [{ key: 'buff_interleaving', name: 'Interleaving', durationTurns: 5 }],
    })
    const resSame = calculateTechniqueEffect(runSame, 'TEK_01', 'TSK-0101', rng)
    expect(resSame.consumeInterleaving).toBe(true)
  })

  it('calculates TEK_32 Rubber Duck when previous action was LECTURE', () => {
    const runAfterLecture = createMockRun({
      actionHistory: [{
        id: '2', cycle: 1, phase: 'Pagi', type: 'LECTURE', title: 'Hadir Kuliah Wajib', description: '+15 Paham',
      }],
      stats: { energy: 6, joy: 5, stress: 5 },
    })
    const res = calculateTechniqueEffect(runAfterLecture, 'TEK_32', 'TSK-0101', rng)
    expect(res.extraUnderstanding).toBe(14)
    expect(res.energyCost).toBe(-3)
    expect(res.nextStress).toBe(8)
  })

  it('locks stress to 9 under TEK_14 Premortem during subsequent card actions', () => {
    const runPremortem = createMockRun({
      stats: { energy: 8, joy: 5, stress: 9 },
      activeConditions: [{ key: 'buff_premortem', name: 'Premortem', durationTurns: 3 }],
    })
    // Playing a high-stress card (e.g. TEK_24 SKS or TEK_34 Parkinson with +5 stress)
    const res = calculateTechniqueEffect(runPremortem, 'TEK_34', 'TSK-0101', rng)
    expect(res.nextStress).toBe(9) // locked to 9
  })

  it('consumes buff_ivy_lee when applying 50% energy discount in Pagi', () => {
    const runIvy = createMockRun({
      phase: 'Pagi',
      stats: { energy: 8, joy: 5, stress: 4 },
      activeConditions: [{ key: 'buff_ivy_lee', name: 'Ivy Lee', durationTurns: 2 }],
    })
    const res = calculateTechniqueEffect(runIvy, 'TEK_01', 'TSK-0101', rng)
    expect(res.energyCost).toBe(-1) // base -2 -> -1
    expect(res.consumeIvyLee).toBe(true)
  })

  // Condition Buffs: The Zone, Adrenaline Rush, Calm Noon
  it('applies The Zone universal bonus +4 progress and reduces energy cost by 1', () => {
    const runZone = createMockRun({
      activeConditions: [{ key: 'theZone', name: 'The Zone', durationTurns: 2 }],
    })
    const res = calculateTechniqueEffect(runZone, 'TEK_01', 'TSK-0101', rng)
    // TEK_01 base progress 9 * 1.2 = 11 + 4 (The Zone) = 15
    expect(res.progressGain).toBe(15)
    // TEK_01 base energy is -3; reduced cost by 1 -> -2
    expect(res.energyCost).toBe(-2)
  })

  it('applies Adrenaline Rush doubling progress in Malam phase', () => {
    const runAdrenaline = createMockRun({
      phase: 'Malam',
      activeConditions: [{ key: 'adrenalineRush', name: 'Adrenaline Rush', durationTurns: 1 }],
    })
    const res = calculateTechniqueEffect(runAdrenaline, 'TEK_01', 'TSK-0101', rng)
    // TEK_01 base progress 9. Additive multiplier: base 1.2 + adrenalineRush 1.0 = 2.2 -> round(9 * 2.2) = 20
    expect(res.progressGain).toBe(20)
  })

  it('ensures TEK_06 The 85% Rule does NOT auto-complete Tugas Akhir', () => {
    const taTask: TaskRunState = {
      id: 'TSK-0105', characterId: 'CHR-01', course: 'Tugas Akhir', name: 'Skripsi',
      scale: 'Tugas Akhir', targetUnderstanding: 80, targetProgress: 100, progress: 85,
      lifespanBabak: 64, remainingBabak: 30, status: 'ACTIVE',
      spawnRange: { minCycle: 1, maxCycle: 16 }, probability: 'Pool TA (Pasti)',
    }
    const runTA = createMockRun({ activeTasks: [taTask] })
    const res = calculateTechniqueEffect(runTA, 'TEK_06', 'TSK-0105', rng)
    expect(res.targetCompletedInstant).toBeFalsy()
  })

  it('applies Calm Noon granting +6 progress to active tasks in Malam phase', () => {
    const runCalm = createMockRun({
      phase: 'Malam',
      activeConditions: [{ key: 'calmNoon', name: 'Calm Noon', durationTurns: 1 }],
    })
    const res = calculateTechniqueEffect(runCalm, 'TEK_01', 'TSK-0101', rng)
    // targetTask gets +6 progress: 9 * 1.2 = 11 + 6 = 17
    expect(res.progressGain).toBe(17)
  })

  it('evaluatePhaseConditions triggers The Zone when Joy >= 8 and Stress <= 3', () => {
    const tasks = createMockRun().activeTasks
    const conds = evaluatePhaseConditions({ energy: 5, joy: 8, stress: 3 }, 'Pagi', tasks, [])
    expect(conds.some((c) => c.key === 'theZone' && c.durationTurns === 2)).toBe(true)
  })

  it('evaluatePhaseConditions triggers Adrenaline Rush in Malam when task <= 4 babak remaining', () => {
    const tasks = createMockRun().activeTasks
    tasks[0].remainingBabak = 4
    const conds = evaluatePhaseConditions({ energy: 5, joy: 5, stress: 5 }, 'Malam', tasks, [])
    expect(conds.some((c) => c.key === 'adrenalineRush' && c.durationTurns === 1)).toBe(true)
  })
})
