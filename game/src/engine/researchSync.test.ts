// src/engine/researchSync.test.ts - Unit Tests for Research Data Sync
import { describe, expect, it } from 'vitest'
import type { ActiveRunState, Maps15Evaluation } from '../data/types'
import {
  DEFAULT_RESEARCH_WEBHOOK_URL,
  buildResearchPayload,
} from './researchSync'

describe('Research Sync Engine', () => {
  it('has valid default Google Apps Script Webhook URL', () => {
    expect(DEFAULT_RESEARCH_WEBHOOK_URL).toContain('script.google.com/macros/s/AKfycbxHM_GlA9')
  })

  it('builds canonical research sync payload correctly', () => {
    const mockRun: ActiveRunState = {
      seed: 1234,
      rngState: 1234,
      gameState: 'STATE_RUN_COMPLETE',
      characterId: 'CHR-01',
      stats: { energy: 7, joy: 8, stress: 3 },
      phase: 'Pagi',
      cycle: 16,
      deck: [],
      drawPile: [],
      discardPile: [],
      exhaustPile: [],
      hand: [],
      rerollsLeft: 2,
      thinningUsed: false,
      courseUnderstanding: { 'Komunikasi Massa': 80 },
      absenceCount: 0,
      burnoutStreak: 0,
      apathyStreak: 0,
      activeConditions: [],
      selectedTaskId: null,
      lectureActive: false,
      pendingEventId: null,
      actionHistory: [],
      activeTasks: [
        {
          id: 'TSK-0101',
          characterId: 'CHR-01',
          name: 'Makalah Komunikasi',
          course: 'Komunikasi Massa',
          scale: 'Sedang',
          targetProgress: 50,
          targetUnderstanding: 60,
          progress: 50,
          status: 'COMPLETED',
          spawnRange: { minCycle: 1, maxCycle: 5 },
          probability: 'Pasti',
          lifespanBabak: 28,
          remainingBabak: 10,
        },
      ],
      finalGpa: 3.85,
      finalScore: 88,
      finalEndingId: 'END_01',
      trainingSession: {
        code: 'TEST-SESSION',
        groupCode: 'KEL-04',
        runNumber: 1,
      },
    }

    const mockEval: Maps15Evaluation = {
      overallSelfRegulation: 78,
      initiation: { score: 80, label: 'Kuat', primaryFact: '', secondaryFact: '' },
      timeManagement: { score: 75, label: 'Kuat', primaryFact: '', secondaryFact: '' },
      focusPersistence: { score: 79, label: 'Kuat', primaryFact: '', secondaryFact: '' },
      topCards: [{ id: 'TEK_01', count: 4 }],
      categoryCounts: { init: 5, plan: 6, shield: 7 },
      actionCounts: { card: 18, rest: 5, lecture: 12 },
      latency: {
        avgDecisionSeconds: 2.4,
        chapterAvgSeconds: [2.1, 2.3, 2.5, 2.6],
        impulsiveRate: 10,
        impulsiveCount: 2,
        hesitationRate: 5,
        hesitationCount: 1,
        deliberationScore: 85,
        tempoLabel: 'Deliberatif-Seimbang',
      },
      indicators: {
        startPosition: 0.8,
        lateStartRate: 0.1,
        neverStartedRate: 0.0,
        deadlineClustering: 0.2,
        missedRate: 0.0,
        overloadNightRate: 0.1,
        switchRate: 0.1,
        abandonRate: 0.0,
        distractionRate: 0.1,
      },
      taskSwitchCount: 2,
      archetype: {
        id: 'ARCH_STRATEGIC',
        shortCode: 'STRATEGIC',
        title: 'Strategic Student',
        subtitle: 'Terstruktur',
        psychologicalRoot: 'Akar',
        strengthFact: 'Kuat',
        blindSpotFact: 'Titik Lemah',
        discussionPrompt: 'Pertanyaan',
      },
    }

    const payload = buildResearchPayload(mockRun, mockEval, 'JADWALIN-V2|TEST')

    expect(payload.groupCode).toBe('KEL-04')
    expect(payload.runNumber).toBe(1)
    expect(payload.characterId).toBe('CHR-01')
    expect(payload.finalGpa).toBe(3.85)
    expect(payload.finalEndingId).toBe('END_01')
    expect(payload.completedTasksCount).toBe(1)
    expect(payload.overallSelfRegulation).toBe(78)
    expect(payload.avgLatencySeconds).toBe(2.4)
    expect(payload.archetypeId).toBe('ARCH_STRATEGIC')
    expect(payload.topCards).toBe('TEK_01:4')
    expect(payload.telemetryCode).toBe('JADWALIN-V2|TEST')
  })
})
