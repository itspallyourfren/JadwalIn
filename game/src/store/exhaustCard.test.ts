// src/store/exhaustCard.test.ts - Unit Tests for Exhaust Card (TEK_24) Mechanics
import { beforeEach, describe, expect, it } from 'vitest'
import type { TaskRunState } from '../data/types'
import { useGameStore } from './useGameStore'

describe('Exhaust Card (TEK_24) Mechanics', () => {
  beforeEach(() => {
    useGameStore.setState({ currentRun: null, isTutorialMode: false })
  })

  it('rerolls TEK_24 naturally when player chooses Cari Ide Lain [R] without pinning', () => {
    useGameStore.getState().initRun('CHR-01', 9999)
    const run = useGameStore.getState().currentRun!
    useGameStore.setState({
      currentRun: {
        ...run,
        cycle: 10,
        phase: 'Pagi',
        hand: ['TEK_01', 'TEK_02', 'TEK_24'],
        rerollsLeft: 2,
        drawPile: ['TEK_03', 'TEK_04', 'TEK_05'],
        discardPile: [],
      },
    })

    useGameStore.getState().rerollHandAction()
    const updated = useGameStore.getState().currentRun!

    expect(updated.rerollsLeft).toBe(1)
    expect(updated.hand.length).toBe(3)
    // In normal cycle, TEK_24 is rerolled into discard and not pinned in hand
    expect(updated.discardPile).toContain('TEK_24')
    expect(updated.hand).not.toContain('TEK_24')
  })

  it('increments malamRerollCount during Cycle 16 Malam rerolls', () => {
    useGameStore.getState().initRun('CHR-01', 1234)
    const run = useGameStore.getState().currentRun!
    const taTask: TaskRunState = {
      id: 'TSK-0104', characterId: 'CHR-01', course: 'Tugas Akhir Skripsi', name: 'Skripsi Akhir',
      scale: 'Tugas Akhir', targetUnderstanding: 60, targetProgress: 100, progress: 40,
      lifespanBabak: 16, remainingBabak: 1, status: 'ACTIVE',
      spawnRange: { minCycle: 8, maxCycle: 12 }, probability: 'Pool TA (Pasti)',
    }

    useGameStore.setState({
      currentRun: {
        ...run,
        cycle: 16,
        phase: 'Malam',
        activeTasks: [taTask],
        hand: ['TEK_01', 'TEK_02', 'TEK_03'],
        rerollsLeft: 2,
        malamRerollCount: 0,
      },
    })

    useGameStore.getState().rerollHandAction()
    expect(useGameStore.getState().currentRun?.malamRerollCount).toBe(1)
    expect(useGameStore.getState().currentRun?.rerollsLeft).toBe(1)

    useGameStore.getState().rerollHandAction()
    expect(useGameStore.getState().currentRun?.malamRerollCount).toBe(2)
    expect(useGameStore.getState().currentRun?.rerollsLeft).toBe(0)
  })

  it('automatically applies flat +39 progress to Tugas Akhir and completes it via Clutch Submit if >= 85%', () => {
    useGameStore.getState().initRun('CHR-01', 8888)
    const run = useGameStore.getState().currentRun!

    const regularTask: TaskRunState = {
      id: 'TSK-0101', characterId: 'CHR-01', course: 'Dasar Pemrograman', name: 'Tugas Lab 1',
      scale: 'Kecil', targetUnderstanding: 30, targetProgress: 40, progress: 10,
      lifespanBabak: 8, remainingBabak: 8, status: 'ACTIVE',
      spawnRange: { minCycle: 1, maxCycle: 4 }, probability: 'Pasti',
    }

    const taTask: TaskRunState = {
      id: 'TSK-0104', characterId: 'CHR-01', course: 'Tugas Akhir Skripsi', name: 'Skripsi Akhir',
      scale: 'Tugas Akhir', targetUnderstanding: 60, targetProgress: 100, progress: 50,
      lifespanBabak: 16, remainingBabak: 16, status: 'ACTIVE',
      spawnRange: { minCycle: 8, maxCycle: 12 }, probability: 'Pool TA (Pasti)',
    }

    useGameStore.setState({
      currentRun: {
        ...run,
        activeTasks: [regularTask, taTask],
        selectedTaskId: 'TSK-0101', // Targeting a different task
        hand: ['TEK_24', 'TEK_02', 'TEK_03'],
        stats: { energy: 10, joy: 8, stress: 2 },
        exhaustPile: [],
        discardPile: [],
      },
    })

    // Player plays TEK_24 targeting Tugas Akhir (TSK-0104)
    useGameStore.getState().executePlayCard('TEK_24', 'TSK-0104')
    const updated = useGameStore.getState().currentRun!

    // Tugas Akhir must receive flat +39 (50 + 39 = 89 >= 85%) -> COMPLETED & isClutchSubmitted
    const updatedTa = updated.activeTasks.find((t) => t.scale === 'Tugas Akhir')!
    expect(updatedTa.progress).toBe(89)
    expect(updatedTa.status).toBe('COMPLETED')
    expect(updated.isClutchSubmitted).toBe(true)

    // The regular task must remain untouched
    const updatedRegular = updated.activeTasks.find((t) => t.id === 'TSK-0101')!
    expect(updatedRegular.progress).toBe(10)

    // TEK_24 must be in exhaustPile, not in discardPile
    expect(updated.exhaustPile).toContain('TEK_24')
    expect(updated.discardPile).not.toContain('TEK_24')
  })

  it('applies flat +39 progress to non-TA task and forcefully completes it without setting isClutchSubmitted', () => {
    useGameStore.getState().initRun('CHR-01', 8888)
    const run = useGameStore.getState().currentRun!

    const regularTask: TaskRunState = {
      id: 'TSK-0101', characterId: 'CHR-01', course: 'Dasar Pemrograman', name: 'Tugas Lab 1',
      scale: 'Kecil', targetUnderstanding: 30, targetProgress: 100, progress: 10,
      lifespanBabak: 8, remainingBabak: 8, status: 'ACTIVE',
      spawnRange: { minCycle: 1, maxCycle: 4 }, probability: 'Pasti',
    }

    useGameStore.setState({
      currentRun: {
        ...run,
        activeTasks: [regularTask],
        hand: ['TEK_24', 'TEK_02', 'TEK_03'],
        stats: { energy: 10, joy: 8, stress: 2 },
        exhaustPile: [],
        discardPile: [],
      },
    })

    // Player plays TEK_24 targeting non-TA task (10 + 39 = 49 / 100 -> forcefully completed)
    useGameStore.getState().executePlayCard('TEK_24', 'TSK-0101')
    const updated = useGameStore.getState().currentRun!

    const updatedTask = updated.activeTasks.find((t) => t.id === 'TSK-0101')!
    expect(updatedTask.progress).toBe(49)
    expect(updatedTask.status).toBe('COMPLETED')
    expect(updatedTask.submittedProgress).toBe(49)
    // Non-TA task must NOT trigger clutch submit ending flag
    expect(updated.isClutchSubmitted).toBeFalsy()
    expect(updated.exhaustPile).toContain('TEK_24')
  })

  it('applies flat +39 progress to Tugas Akhir but does not submit if total < 85%', () => {
    useGameStore.getState().initRun('CHR-01', 8888)
    const run = useGameStore.getState().currentRun!

    const taTask: TaskRunState = {
      id: 'TSK-0104', characterId: 'CHR-01', course: 'Tugas Akhir Skripsi', name: 'Skripsi Akhir',
      scale: 'Tugas Akhir', targetUnderstanding: 60, targetProgress: 100, progress: 20,
      lifespanBabak: 16, remainingBabak: 16, status: 'ACTIVE',
      spawnRange: { minCycle: 8, maxCycle: 12 }, probability: 'Pool TA (Pasti)',
    }

    useGameStore.setState({
      currentRun: {
        ...run,
        activeTasks: [taTask],
        hand: ['TEK_24', 'TEK_02', 'TEK_03'],
        stats: { energy: 10, joy: 8, stress: 2 },
        exhaustPile: [],
      },
    })

    useGameStore.getState().executePlayCard('TEK_24', undefined)
    const updated = useGameStore.getState().currentRun!

    // 20 + 39 = 59 < 85% -> ACTIVE, not submitted
    const updatedTa = updated.activeTasks.find((t) => t.scale === 'Tugas Akhir')!
    expect(updatedTa.progress).toBe(59)
    expect(updatedTa.status).toBe('ACTIVE')
    expect(updated.isClutchSubmitted).toBeFalsy()
  })

  it('drawPhaseHand spawns TEK_24 throughout Cycle 16 (Pagi s.d. Malam) for non-Celyn and non-Mahika until exhausted', () => {
    useGameStore.getState().initRun('CHR-01', 7777)
    const run = useGameStore.getState().currentRun!

    const taTask: TaskRunState = {
      id: 'TSK-0104', characterId: 'CHR-01', course: 'Tugas Akhir Skripsi', name: 'Skripsi Akhir',
      scale: 'Tugas Akhir', targetUnderstanding: 60, targetProgress: 100, progress: 40,
      lifespanBabak: 16, remainingBabak: 1, status: 'ACTIVE',
      spawnRange: { minCycle: 8, maxCycle: 12 }, probability: 'Pool TA (Pasti)',
    }

    // 1. Cycle 15 Malam: must never spawn TEK_24
    useGameStore.setState({
      currentRun: { ...run, cycle: 15, phase: 'Malam', activeTasks: [taTask], exhaustPile: [] },
    })
    useGameStore.getState().drawPhaseHand()
    expect(useGameStore.getState().currentRun?.hand).not.toContain('TEK_24')

    // 2. Cycle 16 Siang: MUST spawn TEK_24 (Day 16 throughout all phases)
    useGameStore.setState({
      currentRun: { ...run, cycle: 16, phase: 'Siang', activeTasks: [taTask], exhaustPile: [] },
    })
    useGameStore.getState().drawPhaseHand()
    expect(useGameStore.getState().currentRun?.hand).toContain('TEK_24')

    // 3. Cycle 16 for Celyn (CHR-03): must never spawn TEK_24
    useGameStore.setState({
      currentRun: { ...run, characterId: 'CHR-03', cycle: 16, phase: 'Malam', activeTasks: [taTask], exhaustPile: [] },
    })
    useGameStore.getState().drawPhaseHand()
    expect(useGameStore.getState().currentRun?.hand).not.toContain('TEK_24')

    // 4. Cycle 16 for Mahika (CHR-08): must never spawn TEK_24
    useGameStore.setState({
      currentRun: { ...run, characterId: 'CHR-08', cycle: 16, phase: 'Malam', activeTasks: [taTask], exhaustPile: [] },
    })
    useGameStore.getState().drawPhaseHand()
    expect(useGameStore.getState().currentRun?.hand).not.toContain('TEK_24')

    // 5. Cycle 16 when TEK_24 is already exhausted: must never spawn TEK_24
    useGameStore.setState({
      currentRun: { ...run, characterId: 'CHR-01', cycle: 16, phase: 'Malam', activeTasks: [taTask], exhaustPile: ['TEK_24'] },
    })
    useGameStore.getState().drawPhaseHand()
    expect(useGameStore.getState().currentRun?.hand).not.toContain('TEK_24')
  })

  it('locks TEK_24 in hand during Day 16 rerolls until exhausted', () => {
    useGameStore.getState().initRun('CHR-01', 7777)
    const run = useGameStore.getState().currentRun!

    useGameStore.setState({
      currentRun: {
        ...run,
        cycle: 16,
        phase: 'Pagi',
        hand: ['TEK_01', 'TEK_02', 'TEK_24'],
        rerollsLeft: 2,
        drawPile: ['TEK_03', 'TEK_04', 'TEK_05'],
        discardPile: [],
        exhaustPile: [],
      },
    })

    useGameStore.getState().rerollHandAction()
    const updated = useGameStore.getState().currentRun!

    expect(updated.rerollsLeft).toBe(1)
    expect(updated.hand.length).toBe(3)
    // SKS must remain locked in hand on Day 16
    expect(updated.hand).toContain('TEK_24')
    expect(updated.discardPile).not.toContain('TEK_24')
  })
})
