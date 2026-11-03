// src/store/groupLock.test.ts - Unit tests for Group Character Locking in Training Sessions
import { beforeEach, describe, expect, it } from 'vitest'
import { useGameStore } from './useGameStore'

describe('Group Character Lock State Machine', () => {
  beforeEach(() => {
    useGameStore.getState().clearArchive()
    useGameStore.getState().setActiveTrainingSession(null)
  })

  it('allows locking a character for a group and persists it', () => {
    useGameStore.getState().lockGroupCharacter('03', 'CHR-04')
    expect(useGameStore.getState().groupCharacterLocks?.['03']).toBe('CHR-04')
  })

  it('normalizes single digit group codes into 2 digits', () => {
    useGameStore.getState().lockGroupCharacter('7', 'CHR-01')
    expect(useGameStore.getState().groupCharacterLocks?.['07']).toBe('CHR-01')
  })

  it('allows facilitator to unlock group character with emergency action', () => {
    useGameStore.getState().lockGroupCharacter('04', 'CHR-03')
    expect(useGameStore.getState().groupCharacterLocks?.['04']).toBe('CHR-03')

    useGameStore.getState().unlockGroupCharacterByFacilitator('04')
    expect(useGameStore.getState().groupCharacterLocks?.['04']).toBeUndefined()
  })

  it('automatically sets group character lock when restoring Run 1 backup', () => {
    useGameStore.getState().restoreRun1Backup({
      groupCode: '09',
      characterId: 'CHR-02',
      endingId: 'END_01',
      finalGpa: 3.8,
      finalScore: 4000,
      finalStress: 3,
      completedTasksCount: 6,
      initiationScore: 80,
      timeScore: 85,
      focusScore: 90,
      overallScore: 85,
      archetypeShortCode: 'STRATEGIC',
      indicators: {
        startPosition: 0.8,
        lateStartRate: 0.1,
        neverStartedRate: 0,
        deadlineClustering: 0.1,
        missedRate: 0,
        overloadNightRate: 0,
        switchRate: 0.1,
        abandonRate: 0,
        distractionRate: 0.1,
      },
    })

    expect(useGameStore.getState().groupCharacterLocks?.['09']).toBe('CHR-02')
  })
})
