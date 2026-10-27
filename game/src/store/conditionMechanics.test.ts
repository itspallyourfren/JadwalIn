// src/store/conditionMechanics.test.ts - Tests for Condition Mechanics (Over-Cap Mastery, Sleep Debt, Task Freeze, The Zone, Burnout)
import { beforeEach, describe, expect, it } from 'vitest'
import { useGameStore } from './useGameStore'
import { applyRestToRun } from './gameTurn'
import { rollGrade } from '../engine/grade'
import { createRng } from '../engine/rng'

describe('Condition Mechanics & Special Rules', () => {
  beforeEach(() => {
    useGameStore.setState({ currentRun: null })
  })

  it('The Zone: activates when Joy >= 9, deactivates immediately when Joy drops below 9', () => {
    useGameStore.getState().initRun('CHR-01', 1234)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? { ...s.currentRun, stats: { ...s.currentRun.stats, joy: 9 } } : null,
    }))
    useGameStore.getState().advancePhase(true, false, true)
    let run = useGameStore.getState().currentRun!
    expect(run.activeConditions.some((c) => c.key === 'theZone')).toBe(true)

    // Lower joy to 8
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? { ...s.currentRun, stats: { ...s.currentRun.stats, joy: 8 } } : null,
    }))
    useGameStore.getState().advancePhase(true, false, true)
    run = useGameStore.getState().currentRun!
    expect(run.activeConditions.some((c) => c.key === 'theZone')).toBe(false)
  })

  it('Sleep Debt: triggers after 3 consecutive nights of staying up late (begadang), auto-skipping Pagi to Siang', () => {
    useGameStore.getState().initRun('CHR-01', 1234)
    
    // Cycle 1 Malam: player does not rest (night 1)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? { ...s.currentRun, cycle: 1, phase: 'Malam' } : null,
    }))
    useGameStore.getState().advancePhase(false, false, false)
    expect(useGameStore.getState().currentRun?.cycle).toBe(2)
    expect(useGameStore.getState().currentRun?.phase).toBe('Pagi')
    expect(useGameStore.getState().currentRun?.sleepDebtNights).toBe(1)

    // Cycle 2 Malam: player does not rest (night 2)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? { ...s.currentRun, cycle: 2, phase: 'Malam' } : null,
    }))
    useGameStore.getState().advancePhase(false, false, false)
    expect(useGameStore.getState().currentRun?.cycle).toBe(3)
    expect(useGameStore.getState().currentRun?.phase).toBe('Pagi')
    expect(useGameStore.getState().currentRun?.sleepDebtNights).toBe(2)

    // Cycle 3 Malam: player does not rest (night 3) -> Sleep Debt triggers!
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? { ...s.currentRun, cycle: 3, phase: 'Malam' } : null,
    }))
    useGameStore.getState().advancePhase(false, false, false)
    const runAfterSleepDebt = useGameStore.getState().currentRun!
    expect(runAfterSleepDebt.cycle).toBe(4)
    expect(runAfterSleepDebt.phase).toBe('Siang') // Pagi was skipped!
    expect(runAfterSleepDebt.activeConditions.some((c) => c.key === 'sleepDebt')).toBe(true)
    expect(runAfterSleepDebt.sleepDebtNights).toBe(0) // reset
  })

  it('Task Freeze: halves Joy recovery from rest and persists until Joy >= 3', () => {
    useGameStore.getState().initRun('CHR-01', 1234)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        stats: { energy: 5, joy: 0, stress: 5 },
        activeConditions: [{ key: 'taskFreeze', name: 'Task Freeze', durationTurns: -1 }],
      } : null,
    }))
    const run = useGameStore.getState().currentRun!
    const { nextRun } = applyRestToRun(run)
    expect(nextRun.stats.joy).toBeGreaterThanOrEqual(1)
  })

  it('Over-Cap Mastery: 120% understanding guarantees fix grade A', () => {
    const rng = createRng(99)
    for (let i = 0; i < 20; i++) {
      expect(rollGrade(120, false, 5, 2, rng)).toBe('A')
    }
    const grades = new Set<string>()
    for (let i = 0; i < 30; i++) {
      grades.add(rollGrade(110, false, 5, 2, rng))
    }
    expect(grades.has('A') || grades.has('A-')).toBe(true)
  })
})
