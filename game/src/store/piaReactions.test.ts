// game/src/store/piaReactions.test.ts
// Comprehensive TDD & Verification Suite for Pia (CHR-12) Chemical Reactions
import { describe, it, expect, beforeEach } from 'vitest'
import { useGameStore } from './useGameStore'
import { getHandSizeForPhase } from './gameTurn'
import { REACTION_DEFINITIONS } from '../engine/expertMechanics'

describe('Pia (CHR-12) Chemical Reactions Verification & Fixes', () => {
  beforeEach(() => {
    useGameStore.setState({ currentRun: null })
  })

  // 1. Ziegler-Natta Polymerization (Cat,Cat,Cat): Hand Size 4
  it('1.1: Ziegler-Natta Polymerization sets hand size to 4 and draws 4 cards each phase', () => {
    useGameStore.getState().initRun('CHR-12', 123)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        piaActiveReaction: 'zieglerNattaPolymerization',
      } : null,
    }))

    const run = useGameStore.getState().currentRun!
    const handSize = getHandSizeForPhase(run.characterId, run.phase, run)
    expect(handSize).toBe(4)

    useGameStore.getState().drawPhaseHand()
    const hand = useGameStore.getState().currentRun!.hand
    expect(hand.length).toBe(4)

    // Check REACTION_DEFINITIONS description
    const def = REACTION_DEFINITIONS['Cat,Cat,Cat']
    expect(def.positiveEffect).toContain('4 kartu')
  })

  // 2. Le Chatelier Equilibrium (Cat,H+,OH-): Extinction when Stress >= 8
  it('2.1: Le Chatelier becomes extinguished permanently for the chapter when stress touches 8, even after stress drops back', () => {
    useGameStore.getState().initRun('CHR-12', 456)
    const targetTaskId = useGameStore.getState().currentRun!.activeTasks[0].id

    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        piaActiveReaction: 'leChatelierEquilibrium',
        isLeChatelierExtinguished: false,
        stats: { energy: 10, joy: 5, stress: 7 }, // Stress 7 (buff active)
        hand: ['TEK_01'], // Base progress 9, stress cost +1 -> will push stress to 8
        selectedTaskId: targetTaskId,
        pinnedTaskIds: [targetTaskId],
      } : null,
    }))

    // TEK_01 play pushes stress to 8
    useGameStore.getState().executePlayCard('TEK_01')
    let run = useGameStore.getState().currentRun!
    expect(run.stats.stress).toBe(8)
    // Must now be marked as extinguished!
    expect(run.isLeChatelierExtinguished).toBe(true)

    // Now player rests, reducing stress to 6 (below 8)
    useGameStore.getState().executeQuickRest()
    run = useGameStore.getState().currentRun!
    expect(run.stats.stress).toBeLessThan(8)
    // MUST REMAIN EXTINGUISHED for the rest of the chapter!
    expect(run.isLeChatelierExtinguished).toBe(true)

    // Playing card when stress is 5 should NOT receive +15% bonus because reaction is extinguished
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        hand: ['TEK_01'],
        stats: { ...s.currentRun.stats, energy: 10 },
      } : null,
    }))
    const prevProg = run.activeTasks.find((t) => t.id === targetTaskId)!.progress
    useGameStore.getState().executePlayCard('TEK_01')
    const postRun = useGameStore.getState().currentRun!
    const postProg = postRun.activeTasks.find((t) => t.id === targetTaskId)!.progress
    // Base TEK_01 progress with understanding is 10 (without Le Chatelier 1.15x bonus, which would give 12)
    expect(postProg - prevProg).toBe(10)
  })

  it('2.2: Le Chatelier does NOT grant energy reserve on card play; only grants +1 reserve upon night transition if not extinguished', () => {
    useGameStore.getState().initRun('CHR-12', 789)
    const targetTaskId = useGameStore.getState().currentRun!.activeTasks[0].id

    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        piaActiveReaction: 'leChatelierEquilibrium',
        isLeChatelierExtinguished: false,
        energyReserve: 0,
        stats: { energy: 10, joy: 5, stress: 3 },
        hand: ['TEK_01'],
        selectedTaskId: targetTaskId,
        pinnedTaskIds: [targetTaskId],
      } : null,
    }))

    // Card play should NOT increment reserve
    useGameStore.getState().executePlayCard('TEK_01')
    let run = useGameStore.getState().currentRun!
    expect(run.energyReserve).toBe(0)

    // Advance across night at stress 3 (active) -> reserve becomes 1
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        phase: 'Malam',
        stats: { ...s.currentRun.stats, stress: 3 },
      } : null,
    }))
    useGameStore.getState().advancePhase(true)
    run = useGameStore.getState().currentRun!
    expect(run.energyReserve).toBe(1)
  })

  // 3. Acidic Titration Curve (H+,H+,OH-): -2 Joy when entering Malam
  it('3.1: Acidic Titration Curve deducts 2 Joy when transitioning into Malam phase', () => {
    useGameStore.getState().initRun('CHR-12', 101)
    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        phase: 'Sore',
        piaActiveReaction: 'acidicTitrationCurve',
        stats: { energy: 8, joy: 6, stress: 2 },
      } : null,
    }))

    // Advance from Sore to Malam
    useGameStore.getState().advancePhase()
    const run = useGameStore.getState().currentRun!
    expect(run.phase).toBe('Malam')
    // Joy was 6, penalized by -2 to 4
    expect(run.stats.joy).toBe(4)
  })

  // 4. applyTurnInTask integration with Fischer Esterification and Grignard Reagent Synthesis
  it('4.1: turnInTask triggers Fischer Esterification 30% splash to other desk tasks and +1 stress', () => {
    useGameStore.getState().initRun('CHR-12', 202)
    const [task1, task2] = useGameStore.getState().currentRun!.activeTasks

    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        piaActiveReaction: 'fischerEsterification',
        stats: { energy: 8, joy: 5, stress: 2 },
        pinnedTaskIds: [task1.id, task2.id],
        activeTasks: [
          { ...task1, progress: task1.targetProgress }, // Ready for turn-in
          { ...task2, progress: 10, targetProgress: 40 },
          ...s.currentRun.activeTasks.slice(2),
        ],
      } : null,
    }))

    useGameStore.getState().turnInTask(task1.id)
    const run = useGameStore.getState().currentRun!
    const turnedIn = run.activeTasks.find((t) => t.id === task1.id)!
    const splashed = run.activeTasks.find((t) => t.id === task2.id)!

    expect(turnedIn.status).toBe('COMPLETED')
    // Task 2 receives 30% of 40 = +12 progress -> 10 + 12 = 22
    expect(splashed.progress).toBe(22)
    // Player receives +1 stress: 2 + 1 = 3
    expect(run.stats.stress).toBe(3)
  })

  it('4.2: turnInTask triggers Grignard Reagent Synthesis (+1 reroll & +15 understanding)', () => {
    useGameStore.getState().initRun('CHR-12', 303)
    const task1 = useGameStore.getState().currentRun!.activeTasks[0]
    const initialCourseU = useGameStore.getState().currentRun!.courseUnderstanding[task1.course] ?? 0

    useGameStore.setState((s) => ({
      currentRun: s.currentRun ? {
        ...s.currentRun,
        piaActiveReaction: 'grignardReagentSynthesis',
        rerollsLeft: 2,
        activeTasks: [
          { ...task1, progress: task1.targetProgress },
          ...s.currentRun.activeTasks.slice(1),
        ],
      } : null,
    }))

    useGameStore.getState().turnInTask(task1.id)
    const run = useGameStore.getState().currentRun!
    expect(run.rerollsLeft).toBe(3) // +1 reroll
    expect(run.courseUnderstanding[task1.course]).toBe(initialCourseU + 15) // +15 understanding
  })
})
