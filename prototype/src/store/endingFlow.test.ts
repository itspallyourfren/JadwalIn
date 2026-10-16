import { beforeEach, describe, expect, it } from 'vitest'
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
})
