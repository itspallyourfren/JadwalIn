// src/engine/mapsReflection.test.ts - Unit Tests for MAPS-15 Evaluation
import { describe, expect, it } from 'vitest'
import type { ActiveRunState, TaskRunState } from '../data/types'
import { evaluateMaps15 } from './mapsReflection'

const createMockRun = (overrides?: Partial<ActiveRunState>): ActiveRunState => ({
  seed: 12345,
  rngState: 12345,
  gameState: 'STATE_RUN_COMPLETE',
  characterId: 'CHR-01',
  cycle: 16,
  phase: 'Malam',
  stats: { energy: 5, joy: 5, stress: 3 },
  activeTasks: [
    {
      id: 'TSK-0101',
      characterId: 'CHR-01',
      course: 'Psikologi Umum',
      name: 'Makalah Teori Belajar',
      scale: 'Sedang',
      targetUnderstanding: 40,
      targetProgress: 50,
      progress: 50,
      lifespanBabak: 28,
      remainingBabak: 10,
      status: 'COMPLETED',
      spawnRange: { minCycle: 1, maxCycle: 4 },
      probability: 'Pasti',
      firstTouchedDelayBabak: 1,
      unstartedBabakCount: 1,
    },
    {
      id: 'TSK-0102',
      characterId: 'CHR-01',
      course: 'Statistika Psikologi',
      name: 'Analisis Korelasi Pearson',
      scale: 'Kecil',
      targetUnderstanding: 30,
      targetProgress: 30,
      progress: 30,
      lifespanBabak: 20,
      remainingBabak: 8,
      status: 'COMPLETED',
      spawnRange: { minCycle: 3, maxCycle: 6 },
      probability: 'Pasti',
      firstTouchedDelayBabak: 2,
      unstartedBabakCount: 2,
    },
  ],
  courseUnderstanding: {
    'Psikologi Umum': 50,
    'Statistika Psikologi': 40,
  },
  deck: ['TEK_01', 'TEK_02', 'TEK_31'],
  drawPile: [],
  hand: [],
  discardPile: [],
  exhaustPile: [],
  rerollsLeft: 2,
  thinningUsed: false,
  absenceCount: 0,
  burnoutStreak: 0,
  apathyStreak: 0,
  activeConditions: [],
  selectedTaskId: null,
  lectureActive: false,
  pendingEventId: null,
  actionHistory: [
    {
      id: 'act-1',
      cycle: 1,
      phase: 'Pagi',
      type: 'CARD',
      techniqueId: 'TEK_31',
      title: 'Mainkan: 5-Second Rule',
      description: 'Mulai instan',
      deltaProgress: [
        {
          taskName: 'Makalah Teori Belajar',
          delta: 10,
          prevProgress: 0,
          newProgress: 10,
          targetProgress: 50,
          remainingBabak: 27,
        },
      ],
    },
    {
      id: 'act-2',
      cycle: 2,
      phase: 'Siang',
      type: 'CARD',
      techniqueId: 'TEK_01',
      title: 'Mainkan: Teknik Pomodoro',
      description: 'Fokus intensif',
      deltaProgress: [
        {
          taskName: 'Makalah Teori Belajar',
          delta: 15,
          prevProgress: 10,
          newProgress: 25,
          targetProgress: 50,
          remainingBabak: 24,
        },
      ],
    },
  ],
  finalEndingId: 'END_01',
  finalGpa: 3.85,
  finalScore: 1250,
  ...overrides,
})

describe('evaluateMaps15', () => {
  it('calculates optimal self regulation for proactive disciplined play', () => {
    const run = createMockRun()
    const result = evaluateMaps15(run)

    expect(result.initiation.score).toBeGreaterThanOrEqual(75)
    expect(result.initiation.label).toBe('Regulasi Optimal')
    expect(result.timeManagement.score).toBeGreaterThanOrEqual(75)
    expect(result.timeManagement.label).toBe('Regulasi Optimal')
    expect(result.focusPersistence.score).toBeGreaterThanOrEqual(75)
    expect(result.focusPersistence.label).toBe('Regulasi Optimal')
    expect(result.overallSelfRegulation).toBeGreaterThanOrEqual(75)
  })

  it('detects severe procrastination and initiation drag', () => {
    const procrastinatingTasks: TaskRunState[] = [
      {
        id: 'TSK-0101',
        characterId: 'CHR-01',
        course: 'Psikologi',
        name: 'Tugas Terbengkalai 1',
        scale: 'Besar',
        targetUnderstanding: 40,
        targetProgress: 75,
        progress: 0,
        lifespanBabak: 40,
        remainingBabak: 0,
        status: 'EXPIRED',
        spawnRange: { minCycle: 1, maxCycle: 4 },
        probability: 'Pasti',
        unstartedBabakCount: 12,
      },
      {
        id: 'TSK-0102',
        characterId: 'CHR-01',
        course: 'Statistika',
        name: 'Tugas Terbengkalai 2',
        scale: 'Sedang',
        targetUnderstanding: 30,
        targetProgress: 50,
        progress: 0,
        lifespanBabak: 28,
        remainingBabak: 0,
        status: 'EXPIRED',
        spawnRange: { minCycle: 1, maxCycle: 4 },
        probability: 'Pasti',
        unstartedBabakCount: 8,
      },
    ]

    const run = createMockRun({
      activeTasks: procrastinatingTasks,
      actionHistory: [
        {
          id: 'act-night-1',
          cycle: 2,
          phase: 'Malam',
          type: 'NIGHT',
          title: 'Malam',
          description: 'Beban Mental >= 8 (Overload)',
        },
        {
          id: 'act-night-2',
          cycle: 3,
          phase: 'Malam',
          type: 'NIGHT',
          title: 'Malam',
          description: 'Beban Mental >= 8 (Overload)',
        },
        {
          id: 'act-panic-card',
          cycle: 4,
          phase: 'Malam',
          type: 'CARD',
          title: 'SKS Panik',
          description: 'Aksi pengerjaan panik',
          deltaProgress: [{ taskName: 'Tugas Terbengkalai 1', delta: 5, prevProgress: 0, newProgress: 5, targetProgress: 75, remainingBabak: 2 }],
        },
        {
          id: 'act-event-distract',
          cycle: 4,
          phase: 'Sore',
          type: 'EVENT',
          title: 'Nongkrong Malam',
          description: 'Memilih nongkrong',
          deltaProgress: [{ taskName: 'Tugas Terbengkalai 1', delta: -5, prevProgress: 0, newProgress: 0, targetProgress: 75 }],
        },
      ],
    })

    const result = evaluateMaps15(run)
    expect(result.initiation.score).toBeLessThan(50)
    expect(result.initiation.label).toBe('Perlu Perhatian')
    expect(result.initiation.secondaryFact).toContain('2 tugas yang mengendap')

    expect(result.timeManagement.score).toBeLessThan(50)
    expect(result.timeManagement.label).toBe('Perlu Perhatian')
    expect(result.timeManagement.secondaryFact).toContain('2 malam')

    expect(result.focusPersistence.secondaryFact).toContain('1 dilema kampus')
  })
})
