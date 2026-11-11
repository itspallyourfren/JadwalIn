// src/engine/deskItems.test.ts
import { describe, it, expect } from 'vitest';
import { getEvaluatedDeskItems } from './deskItems';
import { DESK_ITEMS_DATA } from '../data/deskItemsData';
import type { GameStoreState } from '../data/types';

describe('Desk Items & Keychains Evaluator Engine', () => {
  const emptyArchive: GameStoreState['archive'] = {
    completedRuns: [],
    pinnedRuns: [],
    runHistory: [],
    totalRuns: 0,
    totalVictories: 0,
    unlockedEndings: [],
    bestGpa: 0,
    bestScore: 0,
  };

  it('keeps items locked when archive is empty', () => {
    const items = getEvaluatedDeskItems(emptyArchive, []);
    const unlocked = items.filter((i) => i.isUnlocked);
    expect(unlocked.length).toBe(0);
  });

  it('unlocks Raden keychain when CHR-01 run is completed', () => {
    const archive: GameStoreState['archive'] = {
      ...emptyArchive,
      completedRuns: [
        {
          runId: '1',
          characterId: 'CHR-01',
          endingId: 'END_01',
          finalGpa: 3.9,
          finalScore: 1000,
          completedTasksCount: 5,
          date: '2026-11-11',
        },
      ],
    };
    const items = getEvaluatedDeskItems(archive, []);
    const radenItem = items.find((i) => i.id === 'keychain_raden');
    expect(radenItem?.isUnlocked).toBe(true);

    const nirmalaItem = items.find((i) => i.id === 'keychain_nirmala');
    expect(nirmalaItem?.isUnlocked).toBe(false);
  });

  it('unlocks ending stickers and trophies correctly based on runs and endings', () => {
    const archive: GameStoreState['archive'] = {
      ...emptyArchive,
      completedRuns: [
        {
          runId: '1',
          characterId: 'CHR-02',
          endingId: 'END_01',
          finalGpa: 4.0,
          finalScore: 1500,
          completedTasksCount: 6,
          date: '2026-11-11',
        },
      ],
    };
    const items = getEvaluatedDeskItems(archive, []);
    const cumLaudeSticker = items.find((i) => i.id === 'sticker_ending_cumlaude');
    expect(cumLaudeSticker?.isUnlocked).toBe(true);

    const perdanaTrophy = items.find((i) => i.id === 'trophy_perdana');
    expect(perdanaTrophy?.isUnlocked).toBe(true);

    const alumniTrophy = items.find((i) => i.id === 'trophy_alumni');
    expect(alumniTrophy?.isUnlocked).toBe(false);
  });

  it('complies strictly with Rule 13: NO code IDs or the word Ending in desk items data', () => {
    const codeIdRegex = /\b(TEK_\d+|FAL_\d+|CHR-\d+|END_\d+|TSK-\d+|ACH_\d+|IST_\d+|ACT_\d+|EVT_\d+)\b/i;

    for (const item of DESK_ITEMS_DATA) {
      expect(item.name).not.toMatch(codeIdRegex);
      expect(item.description).not.toMatch(codeIdRegex);
      expect(item.sourceText).not.toMatch(codeIdRegex);
      // Di sourceText, kata Ending hanya diizinkan format ramah: Ending 1 s.d. Ending 10
      if (item.sourceText.includes('Ending')) {
        expect(item.sourceText).toMatch(/Ending [1-9]|Ending 10/);
      }
    }
  });
});
