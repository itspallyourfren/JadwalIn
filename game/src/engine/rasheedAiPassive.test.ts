import { describe, it, expect } from 'vitest'
import {
  calcRasheedAiContinuousUnderstanding,
  rollRasheedAiDrift,
  clampCourseUnderstanding,
} from './expertMechanics'
import { getCourseUnderstandingCap } from './formula'
import { createRng } from './rng'
import { useGameStore } from '../store/useGameStore'
import tugasJson from '../data/tugas_karakter.json'
import type { TaskRunState } from '../data/types'

describe('Rasheed (CHR-10) AI Continuous Understanding, Target Rebalance & Slot Isolation', () => {
  it('1. verifies calcRasheedAiContinuousUnderstanding returns strictly 8-20 when active, 5-15 when idle', () => {
    for (let s = 1; s <= 200; s++) {
      const rng1 = createRng(s * 17)
      const uActive = calcRasheedAiContinuousUnderstanding(true, rng1)
      expect(uActive).toBeGreaterThanOrEqual(8)
      expect(uActive).toBeLessThanOrEqual(20)

      const rng2 = createRng(s * 31)
      const uIdle = calcRasheedAiContinuousUnderstanding(false, rng2)
      expect(uIdle).toBeGreaterThanOrEqual(5)
      expect(uIdle).toBeLessThanOrEqual(15)
    }
  })

  it('2. guarantees 100% Catastrophic Crash when drift risk reaches or exceeds 100%', () => {
    for (let s = 1; s <= 500; s++) {
      const rng = createRng(s * 97)
      const res100 = rollRasheedAiDrift(100, rng)
      expect(res100.outcome).toBe('CATASTROPHIC_CRASH')

      const res120 = rollRasheedAiDrift(120, rng)
      expect(res120.outcome).toBe('CATASTROPHIC_CRASH')
    }
  })

  it('3. validates CHR-10 Course Understanding Cap is calibrated to 160', () => {
    expect(getCourseUnderstandingCap('CHR-10')).toBe(160)
    expect(clampCourseUnderstanding(150, 'CHR-10')).toBe(150)
    expect(clampCourseUnderstanding(160, 'CHR-10')).toBe(160)
    expect(clampCourseUnderstanding(180, 'CHR-10')).toBe(160)
  })

  it('4. verifies all 26 Rasheed tasks have rebalanced targetUnderstanding (+15%)', () => {
    const rasheedTasks = (tugasJson as any[]).filter((t) => t.id.startsWith('TSK-10'))
    expect(rasheedTasks).toHaveLength(26)

    // Baseline checks: TSK-1001 (25 -> 29), TSK-1026 final project (120 -> 138)
    const tsk1001 = rasheedTasks.find((t) => t.id === 'TSK-1001')
    expect(tsk1001?.targetUnderstanding).toBe(29)

    const tsk1026 = rasheedTasks.find((t) => t.id === 'TSK-1026')
    expect(tsk1026?.targetUnderstanding).toBe(138)

    // Ensure all tasks have targetUnderstanding > 0 and <= 160
    for (const t of rasheedTasks) {
      expect(t.targetUnderstanding).toBeGreaterThan(0)
      expect(t.targetUnderstanding).toBeLessThanOrEqual(160)
    }
  })

  it('5. enforces AI slot isolation: manual task selection cannot select Slot 2 AI task', () => {
    useGameStore.getState().initRun('CHR-10', 42)
    const run = useGameStore.getState().currentRun!

    const manualTask: TaskRunState = {
      ...run.activeTasks[0],
      id: 'TSK-1002',
      name: 'Dokumentasi Arsitektur Model',
      course: 'Kecerdasan Buatan & Jaringan Saraf Tiruan',
      status: 'ACTIVE',
    }

    const aiTask: TaskRunState = {
      ...run.activeTasks[1],
      id: 'TSK-1001',
      name: 'Pipeline Preprocessing Dataset Citra [AI]',
      course: 'Kecerdasan Buatan & Jaringan Saraf Tiruan',
      isAiCompatible: true,
      status: 'ACTIVE',
    }

    useGameStore.setState((s) => ({
      currentRun: s.currentRun
        ? {
            ...s.currentRun,
            activeTasks: [manualTask, aiTask],
            pinnedTaskIds: ['TSK-1002'],
            aiSlotTaskId: 'TSK-1001',
            selectedTaskId: 'TSK-1002',
          }
        : null,
    }))

    // Player attempts to select AI task directly for manual cards
    useGameStore.getState().setSelectedTaskId('TSK-1001')
    const stateAfterAttempt = useGameStore.getState().currentRun!
    // Must remain TSK-1002 or reject selection of TSK-1001
    expect(stateAfterAttempt.selectedTaskId).not.toBe('TSK-1001')
    expect(stateAfterAttempt.selectedTaskId).toBe('TSK-1002')
  })

  it('6. validates continuous AI understanding gain during advancePhase()', () => {
    useGameStore.getState().initRun('CHR-10', 88)
    const run = useGameStore.getState().currentRun!

    const aiTask: TaskRunState = {
      ...run.activeTasks[0],
      id: 'TSK-1001',
      name: 'Pipeline Preprocessing Dataset Citra [AI]',
      course: 'Kecerdasan Buatan & Jaringan Saraf Tiruan',
      isAiCompatible: true,
      status: 'ACTIVE',
    }

    const targetCourse = aiTask.course

    useGameStore.setState((s) => ({
      currentRun: s.currentRun
        ? {
            ...s.currentRun,
            cycle: 1,
            phase: 'Pagi',
            activeTasks: [aiTask],
            aiSlotTaskId: 'TSK-1001',
            courseUnderstanding: { [targetCourse]: 10 },
          }
        : null,
    }))

    // Daytime advance (Pagi -> Siang) triggers applyExpertPhaseAdvance
    useGameStore.getState().advancePhase()
    const stateAfterAdvance = useGameStore.getState().currentRun!
    const uAfter = stateAfterAdvance.courseUnderstanding[targetCourse] ?? 0

    // Understanding must increase by at least 8 (8 to 20 range)
    expect(uAfter).toBeGreaterThanOrEqual(18)
    expect(uAfter).toBeLessThanOrEqual(30)
  })
})
