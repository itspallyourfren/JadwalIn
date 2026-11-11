// src/engine/annaAdvice.test.ts
import { describe, it, expect } from 'vitest';
import { pickAnnaAdvice } from './annaAdvice';
import { ANNA_ADVICE_ENTRIES } from '../data/annaAdviceData';
import type { ActiveRunState } from '../data/types';

describe('Anna Contextual Advisor Engine', () => {
  const createMockRun = (overrides: Partial<ActiveRunState> = {}): ActiveRunState => {
    return {
      characterId: 'CHR-01',
      cycle: 1,
      phase: 'Pagi',
      stats: { energy: 8, joy: 8, stress: 2 },
      activeTasks: [],
      pinnedTaskIds: [],
      activeConditions: [],
      absenceCount: 0,
      rerollsLeft: 2,
      courseUnderstanding: {},
      deck: [],
      hand: [],
      drawPile: [],
      discardPile: [],
      ...overrides,
    } as unknown as ActiveRunState;
  };

  it('prioritizes burnout when stress >= 8', () => {
    const run = createMockRun({ stats: { energy: 8, joy: 8, stress: 9 } });
    const advice = pickAnnaAdvice(run);
    expect(advice.category).toBe('burnout');
  });

  it('warns about attendance when absenceCount >= 1', () => {
    const run = createMockRun({ absenceCount: 1, stats: { energy: 8, joy: 8, stress: 3 } });
    const advice = pickAnnaAdvice(run);
    expect(advice.category).toBe('attendance');
  });

  it('warns about low energy when energy <= 2', () => {
    const run = createMockRun({ stats: { energy: 1, joy: 8, stress: 3 } });
    const advice = pickAnnaAdvice(run);
    expect(advice.category).toBe('exhausted');
  });

  it('warns about apathy when joy <= 2', () => {
    const run = createMockRun({ stats: { energy: 6, joy: 2, stress: 3 } });
    const advice = pickAnnaAdvice(run);
    expect(advice.category).toBe('apathy');
  });

  it('alerts about active Final Project if below 85%', () => {
    const run = createMockRun({
      activeTasks: [
        {
          id: 'TSK-0101',
          name: 'Skripsi',
          scale: 'Tugas Akhir',
          status: 'ACTIVE',
          progress: 50,
          targetProgress: 100,
        } as any,
      ],
    });
    const advice = pickAnnaAdvice(run);
    expect(advice.category).toBe('final_project');
  });

  it('complies strictly with Rule 13: NO code IDs or the word Ending in any advice text', () => {
    const codeIdRegex = /\b(TEK_\d+|FAL_\d+|CHR-\d+|END_\d+|TSK-\d+|ACH_\d+|IST_\d+|ACT_\d+|EVT_\d+)\b/i;
    const endingWordRegex = /\bending\b/i;

    for (const entry of ANNA_ADVICE_ENTRIES) {
      expect(entry.title).not.toMatch(codeIdRegex);
      expect(entry.text).not.toMatch(codeIdRegex);
      expect(entry.title).not.toMatch(endingWordRegex);
      expect(entry.text).not.toMatch(endingWordRegex);
    }
  });
});
