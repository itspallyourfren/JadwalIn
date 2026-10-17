import { beforeEach, describe, expect, it } from 'vitest'
import { evaluateMaps15, generateTelemetryCode } from '../engine/mapsReflection'
import { advanceNightTransition } from './gameNight'
import { useGameStore } from './useGameStore'

describe('Ending & Return to Main Menu Flow', () => {
  beforeEach(() => {
    useGameStore.setState({
      currentRun: null,
      archive: { unlockedEndings: [], completedRuns: [] },
      isTutorialMode: false,
    })
  })

  it('resolves final run and transitions to STATE_RUN_COMPLETE', () => {
    useGameStore.getState().initRun('CHR-01', 9999)
    useGameStore.getState().resolveFinalRun()

    const run = useGameStore.getState().currentRun
    expect(run).not.toBeNull()
    expect(['STATE_RUN_COMPLETE', 'STATE_GAME_OVER']).toContain(run?.gameState)
    expect(run?.finalEndingId).toBeDefined()
    expect(run?.finalGpa).toBeGreaterThanOrEqual(0)
    expect(run?.finalScore).toBeGreaterThanOrEqual(0)

    const archive = useGameStore.getState().archive
    expect(archive.unlockedEndings.length).toBeGreaterThan(0)
    expect(archive.completedRuns.length).toBe(1)
  })

  it('quitToMainMenu safely resets currentRun to null while preserving unlocked archive', () => {
    useGameStore.getState().initRun('CHR-01', 9999)
    useGameStore.getState().resolveFinalRun()

    const endingId = useGameStore.getState().currentRun?.finalEndingId
    expect(endingId).toBeDefined()

    // Player clicks 'KEMBALI KE MENU UTAMA'
    useGameStore.getState().quitToMainMenu()

    // Current run is null (ready for main menu)
    expect(useGameStore.getState().currentRun).toBeNull()

    // Archive retains unlocked endings
    const archive = useGameStore.getState().archive
    expect(archive.unlockedEndings).toContain(endingId)
    expect(archive.completedRuns.length).toBe(1)
  })

  it('records both lecture skips in actionHistory when triggering END_09 and evaluates MAPS-15 telemetry with TOP:NONE', () => {
    useGameStore.getState().initRun('CHR-01', 1234)
    useGameStore.getState().handleLectureAction(false)
    expect(useGameStore.getState().currentRun?.absenceCount).toBe(1)
    expect(useGameStore.getState().currentRun?.actionHistory).toHaveLength(1)

    useGameStore.getState().handleLectureAction(false)
    const run = useGameStore.getState().currentRun!
    expect(run.gameState).toBe('STATE_GAME_OVER')
    expect(run.finalEndingId).toBe('END_09')
    expect(run.actionHistory).toHaveLength(2)
    expect(run.actionHistory[0].decisionTimeMs).toBeGreaterThanOrEqual(100)

    const evalData = evaluateMaps15(run)
    expect(evalData.actionCounts).toEqual({ card: 0, rest: 0, lecture: 2 })
    expect(evalData.topCards).toEqual([])
    const code = generateTelemetryCode(run, evalData, 'KEL-04', 1)
    expect(code).toContain('JADWALIN-V2|KEL:04|R:1|CHR:CHR-01|')
    expect(code).toContain('|RATIO:0C/0R/2L|TOP:NONE|')
  })

  it('advanceNightTransition logs Overload (>= 8) in specialEffects and evaluateMaps15 counts overloadNights', () => {
    useGameStore.getState().initRun('CHR-01', 1234)
    const run = useGameStore.getState().currentRun!
    const overloadedTasks = run.activeTasks.map((t, idx) =>
      idx < 4 ? { ...t, status: 'ACTIVE' as const, scale: 'Besar' as const, progress: 10, firstTouchedDelayBabak: 0 } : t
    )
    const { nextRun } = advanceNightTransition({ ...run, activeTasks: overloadedTasks }, overloadedTasks, true, 'Pagi')
    const evalData = evaluateMaps15(nextRun)
    expect(evalData.timeManagement.secondaryFact).toContain('1 malam dengan tumpukan Beban Mental berlebih (Overload ≥ 8)')
  })
})
