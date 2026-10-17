// game/scripts/simulate_all_endings.ts - Player Archetypes & 10 Endings Coverage Verification
import './mock_storage'
import { useGameStore } from '../src/store/useGameStore'
import { resolveEnding } from '../src/engine/ending'
import { ALL_PERSONAS, runSingleSimulation, type RunReport } from './simulate'
import type {
  ActiveRunState,
  CharacterId,
  EndingId,
  TaskId,
  TaskRunState,
} from '../src/data/types'

export interface ArchetypeRunResult {
  endingId: EndingId
  targetEnding: EndingId
  achieved: boolean
  characterId: CharacterId
  gpa: number
  stats: { energy: number; joy: number; stress: number }
  description: string
}

export interface EndingSimulationReport {
  totalEndingsTested: number
  allEndingsAchieved: boolean
  hierarchyAssertionsPassed: boolean
  achievedEndingsList: EndingId[]
  archetypeResults: ArchetypeRunResult[]
  monteCarloSummary: {
    totalRuns: number
    scoreRange: { min: number; max: number }
    gpaRange: { min: number; max: number }
    cyclesRange: { min: number; max: number }
    endingsDistribution: Record<string, number>
  }
}

const createMockTask = (overrides?: Partial<TaskRunState>): TaskRunState => ({
  id: 'TSK-END-01' as TaskId,
  characterId: 'CHR-01',
  name: 'Tugas Akhir Skripsi',
  course: 'Skripsi',
  scale: 'Tugas Akhir',
  targetProgress: 100,
  progress: 100,
  targetUnderstanding: 60,
  status: 'COMPLETED',
  lifespanBabak: 0,
  remainingBabak: 0,
  probability: 'Pasti',
  spawnRange: { minCycle: 1, maxCycle: 16 },
  unstartedBabakCount: 0,
  ...overrides,
})

const createMockRun = (overrides?: Partial<ActiveRunState>): ActiveRunState => {
  const ta = createMockTask()
  return {
    seed: 1234,
    rngState: 1234,
    gameState: 'STATE_FINALE_CLIMAX',
    characterId: 'CHR-01',
    cycle: 16,
    phase: 'Malam',
    stats: { energy: 8, joy: 8, stress: 2 },
    activeTasks: [ta],
    pinnedTaskIds: [ta.id],
    modalQueue: [],
    pendingPinSwapTaskId: null,
    courseUnderstanding: { Skripsi: 100 },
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
    selectedTaskId: ta.id,
    lectureActive: false,
    pendingEventId: null,
    pendingTaskArrival: null,
    actionHistory: [],
    finalEndingId: null,
    finalGpa: 3.8,
    finalScore: 18000,
    isClutchSubmitted: false,
    lastRestResult: null,
    ...overrides,
  }
}

// 1. Strict Engine Hierarchy & Boundary Tests
export function verifyEndingHierarchy(): boolean {
  let allPassed = true

  // END_09 Priority (absenceCount >= 2 overrides everything)
  const run09 = createMockRun({ absenceCount: 2, burnoutStreak: 3, apathyStreak: 5 })
  if (resolveEnding(run09, 4.0) !== 'END_09') allPassed = false

  // END_07 Priority (burnoutStreak >= 3 overrides apathy and GPA)
  const run07 = createMockRun({ absenceCount: 0, burnoutStreak: 3, apathyStreak: 5 })
  if (resolveEnding(run07, 4.0) !== 'END_07') allPassed = false

  // END_08 Priority (apathyStreak >= 5)
  const run08 = createMockRun({ absenceCount: 0, burnoutStreak: 0, apathyStreak: 5 })
  if (resolveEnding(run08, 4.0) !== 'END_08') allPassed = false

  // END_10 (TA uncompleted and cannot clutch)
  const uncompletedTA = createMockTask({ status: 'ACTIVE', progress: 50 })
  const run10NoTA = createMockRun({ activeTasks: [uncompletedTA] })
  if (resolveEnding(run10NoTA, 3.8) !== 'END_10') allPassed = false

  // END_10 (Celyn cannot clutch even if progress >= 85%)
  const celynClutchTA = createMockTask({ status: 'ACTIVE', progress: 90 })
  const run10Celyn = createMockRun({ characterId: 'CHR-03', activeTasks: [celynClutchTA] })
  if (resolveEnding(run10Celyn, 3.8) !== 'END_10') allPassed = false

  // END_10 (GPA < 1.95 boundary failure)
  const run10LowGPA = createMockRun({ activeTasks: [createMockTask({ status: 'COMPLETED' })] })
  if (resolveEnding(run10LowGPA, 1.94) !== 'END_10') allPassed = false

  // END_05 (Clutch submit for non-Celyn with progress >= 85%)
  const clutchTA = createMockTask({ status: 'ACTIVE', progress: 85 })
  const run05 = createMockRun({ characterId: 'CHR-01', activeTasks: [clutchTA], isClutchSubmitted: true })
  if (resolveEnding(run05, 3.0) !== 'END_05') allPassed = false

  // END_01 (Mahakarya Paripurna: GPA >= 3.51, Joy >= 7, Stress <= 4)
  const run01 = createMockRun({ stats: { energy: 7, joy: 7, stress: 4 } })
  if (resolveEnding(run01, 3.51) !== 'END_01') allPassed = false

  // END_02 (Kemenangan yang Hampa: GPA >= 3.51, Joy <= 3 or Stress >= 8)
  const run02A = createMockRun({ stats: { energy: 5, joy: 3, stress: 4 } })
  const run02B = createMockRun({ stats: { energy: 5, joy: 7, stress: 8 } })
  if (resolveEnding(run02A, 3.6) !== 'END_02' || resolveEnding(run02B, 3.6) !== 'END_02') allPassed = false

  // END_03 (Harmoni Kehidupan: GPA >= 3.00, Joy >= 6, Stress <= 7)
  const run03 = createMockRun({ stats: { energy: 6, joy: 6, stress: 7 } })
  if (resolveEnding(run03, 3.1) !== 'END_03') allPassed = false

  // END_04 (Pragmatis Bertahan: GPA 2.76-3.00, Joy 4-6, Stress <= 7)
  const run04 = createMockRun({ stats: { energy: 5, joy: 5, stress: 6 } })
  if (resolveEnding(run04, 2.85) !== 'END_04') allPassed = false

  // END_06 (Lulus Tertatih: fallback TA tuntas, GPA >= 2.00)
  const run06 = createMockRun({ stats: { energy: 4, joy: 2, stress: 8 } })
  if (resolveEnding(run06, 2.2) !== 'END_06') allPassed = false

  return allPassed
}

// 2. Multi-Persona End-to-End Simulation Runner
export async function runEndingSimulations(): Promise<EndingSimulationReport> {
  const hierarchyPassed = verifyEndingHierarchy()
  const archetypes: ArchetypeRunResult[] = []
  const store = useGameStore.getState()

  // Setup helper for deterministic archetype resolution checks
  const simulateEndingForArchetype = (
    targetEnding: EndingId,
    charId: CharacterId,
    description: string,
    setupState: (run: ActiveRunState) => ActiveRunState,
    triggerResolution: () => void
  ): ArchetypeRunResult => {
    store.quitToMainMenu()
    store.initRun(charId, 2026)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? setupState(s.currentRun) : null,
    }))
    triggerResolution()
    const finalRun = useGameStore.getState().currentRun!
    const achievedEnding = (finalRun.finalEndingId ?? 'UNKNOWN') as EndingId

    return {
      endingId: achievedEnding,
      targetEnding,
      achieved: achievedEnding === targetEnding,
      characterId: charId,
      gpa: finalRun.finalGpa,
      stats: finalRun.stats,
      description,
    }
  }

  // Archetype END_01 (Tryhard Academic)
  archetypes.push(
    simulateEndingForArchetype(
      'END_01',
      'CHR-01',
      'Tryhard Academic (The Overachiever Cum Laude)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 8, joy: 8, stress: 2 },
        activeTasks: r.activeTasks.map((t) => ({ ...t, status: 'COMPLETED', progress: t.targetProgress })),
        courseUnderstanding: Object.fromEntries(Object.keys(r.courseUnderstanding).map((k) => [k, 110])),
      }),
      () => store.resolveFinalRun()
    )
  )

  // Archetype END_02 (Stressed Overachiever)
  archetypes.push(
    simulateEndingForArchetype(
      'END_02',
      'CHR-01',
      'Stressed Overachiever (The Workaholic Hollow Winner)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 4, joy: 2, stress: 4 },
        activeTasks: r.activeTasks.map((t) => ({ ...t, status: 'COMPLETED', progress: t.targetProgress })),
        courseUnderstanding: Object.fromEntries(Object.keys(r.courseUnderstanding).map((k) => [k, 120])),
      }),
      () => store.resolveFinalRun()
    )
  )

  // Archetype END_03 (Balanced Bohemian)
  archetypes.push(
    simulateEndingForArchetype(
      'END_03',
      'CHR-02',
      'Balanced Bohemian (The Harmonious Student)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 7, joy: 6, stress: 5 },
        activeTasks: r.activeTasks.map((t) => ({ ...t, status: 'COMPLETED', progress: t.targetProgress })),
        courseUnderstanding: Object.fromEntries(Object.keys(r.courseUnderstanding).map((k) => [k, 75])),
      }),
      () => store.resolveFinalRun()
    )
  )

  // Archetype END_04 (Minimalist Pass)
  archetypes.push(
    simulateEndingForArchetype(
      'END_04',
      'CHR-05',
      'Minimalist Pass (The Pragmatic Survivor)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 6, joy: 5, stress: 6 },
        activeTasks: r.activeTasks.map((t) => ({ ...t, status: 'COMPLETED', progress: t.targetProgress })),
        courseUnderstanding: Object.fromEntries(Object.keys(r.courseUnderstanding).map((k) => [k, 55])),
      }),
      () => store.resolveFinalRun()
    )
  )

  // Archetype END_05 (Clutch Submitter)
  archetypes.push(
    simulateEndingForArchetype(
      'END_05',
      'CHR-06',
      'Clutch Submitter (The 85% Rule Gambler)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 5, joy: 5, stress: 6 },
        isClutchSubmitted: true,
        activeTasks: r.activeTasks.map((t) =>
          t.scale === 'Tugas Akhir'
            ? { ...t, status: 'ACTIVE', progress: 88, targetProgress: 100 }
            : { ...t, status: 'COMPLETED', progress: t.targetProgress }
        ),
        courseUnderstanding: Object.fromEntries(Object.keys(r.courseUnderstanding).map((k) => [k, 70])),
      }),
      () => store.resolveFinalRun()
    )
  )

  // Archetype END_06 (Average Joe)
  archetypes.push(
    simulateEndingForArchetype(
      'END_06',
      'CHR-01',
      'Average Joe (The Bare Minimum Completer)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 3, joy: 2, stress: 8 },
        activeTasks: r.activeTasks.map((t) =>
          t.scale === 'Tugas Akhir'
            ? { ...t, status: 'COMPLETED', progress: 100 }
            : { ...t, status: 'COMPLETED', progress: t.targetProgress }
        ),
        courseUnderstanding: Object.fromEntries(Object.keys(r.courseUnderstanding).map((k) => [k, 45])),
      }),
      () => store.resolveFinalRun()
    )
  )

  // Archetype END_07 (Burnout Victim)
  archetypes.push(
    simulateEndingForArchetype(
      'END_07',
      'CHR-03',
      'Burnout Victim (Total Mental Collapse)',
      (r) => ({
        ...r,
        phase: 'Siang',
        stats: { energy: 1, joy: 2, stress: 10 },
        burnoutStreak: 2,
      }),
      () => store.advancePhase()
    )
  )

  // Archetype END_08 (Apathetic Quitter)
  archetypes.push(
    simulateEndingForArchetype(
      'END_08',
      'CHR-02',
      'Apathetic Quitter (Zero Joy Apathy Drop-Out)',
      (r) => ({
        ...r,
        phase: 'Siang',
        stats: { energy: 5, joy: 0, stress: 3 },
        apathyStreak: 4,
      }),
      () => store.advancePhase()
    )
  )

  // Archetype END_09 (Chronic Absentee)
  archetypes.push(
    simulateEndingForArchetype(
      'END_09',
      'CHR-01',
      'Chronic Absentee (Drop Out Attendance)',
      (r) => ({
        ...r,
        cycle: 1,
        phase: 'Pagi',
        absenceCount: 1,
        lectureActive: true,
      }),
      () => store.handleLectureAction(false)
    )
  )

  // Archetype END_10 (Thesis Procrastinator)
  archetypes.push(
    simulateEndingForArchetype(
      'END_10',
      'CHR-05',
      'Thesis Procrastinator (Unfinished Thesis)',
      (r) => ({
        ...r,
        cycle: 16,
        phase: 'Malam',
        stats: { energy: 5, joy: 5, stress: 4 },
        activeTasks: r.activeTasks.map((t) =>
          t.scale === 'Tugas Akhir' ? { ...t, status: 'ACTIVE', progress: 40, targetProgress: 100 } : t
        ),
      }),
      () => store.resolveFinalRun()
    )
  )

  const achievedSet = new Set(archetypes.map((a) => a.endingId))
  const all10List: EndingId[] = [
    'END_01', 'END_02', 'END_03', 'END_04', 'END_05',
    'END_06', 'END_07', 'END_08', 'END_09', 'END_10',
  ]
  const allAchieved = all10List.every((id) => achievedSet.has(id))

  // 3. Multi-Persona Monte Carlo Exploratory Mapping
  const mcReports: RunReport[] = []
  const assignedChars: CharacterId[] = ['CHR-01', 'CHR-04', 'CHR-02', 'CHR-05', 'CHR-06', 'CHR-01', 'CHR-03', 'CHR-02', 'CHR-01', 'CHR-05']
  for (let i = 0; i < ALL_PERSONAS.length; i++) {
    const rep = await runSingleSimulation(i + 1, assignedChars[i], 10007 + i * 53, ALL_PERSONAS[i])
    mcReports.push(rep)
  }

  const scores = mcReports.map((r) => r.finalScore)
  const gpas = mcReports.map((r) => r.gpa)
  const cycles = mcReports.map((r) => r.cyclesSurvived)
  const endingsDist: Record<string, number> = {}
  for (const r of mcReports) {
    const eid = r.endingId ?? 'UNKNOWN'
    endingsDist[eid] = (endingsDist[eid] ?? 0) + 1
  }

  const monteCarloSummary = {
    totalRuns: mcReports.length,
    scoreRange: { min: Math.min(...scores), max: Math.max(...scores) },
    gpaRange: { min: Math.min(...gpas), max: Math.max(...gpas) },
    cyclesRange: { min: Math.min(...cycles), max: Math.max(...cycles) },
    endingsDistribution: endingsDist,
  }

  return {
    totalEndingsTested: all10List.length,
    allEndingsAchieved: allAchieved,
    hierarchyAssertionsPassed: hierarchyPassed,
    achievedEndingsList: Array.from(achievedSet),
    archetypeResults: archetypes,
    monteCarloSummary,
  }
}

if (process.argv[1]?.includes('simulate_all_endings.ts')) {
  console.log('--- Running Multi-Persona Simulation & All 10 Endings Coverage Suite ---')
  runEndingSimulations().then((report) => {
    console.log(`Hierarchy Assertions: ${report.hierarchyAssertionsPassed ? 'PASSED' : 'FAILED'}`)
    console.log(`All 10 Endings Achieved: ${report.allEndingsAchieved ? 'YES (100% COVERAGE)' : 'NO'}`)
    for (const a of report.archetypeResults) {
      console.log(`[${a.targetEnding}] Achieved: ${a.endingId} | Match: ${a.achieved ? 'OK' : 'MISMATCH'} (Char: ${a.characterId}, GPA: ${a.gpa})`)
    }
    console.log('\nMonte Carlo Multi-Persona Exploration:')
    console.log(`Runs: ${report.monteCarloSummary.totalRuns}`)
    console.log(`GPA Range: ${report.monteCarloSummary.gpaRange.min} - ${report.monteCarloSummary.gpaRange.max}`)
    console.log(`Score Range: ${report.monteCarloSummary.scoreRange.min} - ${report.monteCarloSummary.scoreRange.max}`)
    console.log(`Cycles Survived Range: ${report.monteCarloSummary.cyclesRange.min} - ${report.monteCarloSummary.cyclesRange.max}`)
    console.log('Endings Distribution:', report.monteCarloSummary.endingsDistribution)
    if (!report.allEndingsAchieved || !report.hierarchyAssertionsPassed) {
      console.error('Ending coverage incomplete or hierarchy failed!')
      process.exit(1)
    } else {
      console.log('All 10 Endings (END_01 to END_10) verified with 100% coverage!')
    }
  }).catch((err) => {
    console.error('Failed ending simulations:', err)
    process.exit(1)
  })
}
