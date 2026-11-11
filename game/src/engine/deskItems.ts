// src/engine/deskItems.ts - Desk Collectibles Unlock Evaluator
import type { GameStoreState } from '../data/types';
import { DESK_ITEMS_DATA, type DeskItemDefinition } from '../data/deskItemsData';

export interface UnlockedDeskItem extends DeskItemDefinition {
  isUnlocked: boolean;
}

/**
 * Mengevaluasi seluruh koleksi pernak-pernik meja (gantungan kunci, stiker, plakat)
 * berdasarkan isi arsip run lampau dan pencapaian pemain.
 */
export const getEvaluatedDeskItems = (
  archive: GameStoreState['archive'],
  unlockedAchievementIds: string[] = []
): UnlockedDeskItem[] => {
  const completedRuns = archive?.completedRuns ?? [];
  const characterRunsSet = new Set(completedRuns.map((r) => r.characterId));
  const endingsSet = new Set(completedRuns.map((r) => r.endingId));
  const achSet = new Set(unlockedAchievementIds);

  return DESK_ITEMS_DATA.map((item) => {
    let isUnlocked = false;

    // Syarat Karakter
    if (item.requiredCharacterId) {
      if (characterRunsSet.has(item.requiredCharacterId)) {
        isUnlocked = true;
      }
    }

    // Syarat Ending
    if (item.requiredEndingId) {
      if (endingsSet.has(item.requiredEndingId)) {
        isUnlocked = true;
      } else if (item.requiredEndingId === 'END_01' && endingsSet.has('END_02')) {
        // Toleransi kelulusan cum laude
        isUnlocked = true;
      } else if (
        item.requiredEndingId === 'END_03' &&
        (endingsSet.has('END_04') || endingsSet.has('END_05') || endingsSet.has('END_06'))
      ) {
        // Toleransi kelulusan survivor
        isUnlocked = true;
      }
    }

    // Syarat Jumlah Run
    if (item.requiredRunsCount !== undefined) {
      if (completedRuns.length >= item.requiredRunsCount) {
        isUnlocked = true;
      }
    }

    // Syarat Piagam
    if (item.requiredAchievementId) {
      if (achSet.has(item.requiredAchievementId)) {
        isUnlocked = true;
      }
    }

    return {
      ...item,
      isUnlocked,
    };
  });
};
