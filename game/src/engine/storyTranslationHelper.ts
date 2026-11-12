// src/engine/storyTranslationHelper.ts - Visual Novel Scene Translation Helper
import type { LocaleId } from '../data/locales/types';
import type { StoryDialogueLine } from '../data/types';
import storyDialogues from '../data/locales/story_dialogues.json';
import { getActiveLocale } from './i18n';

interface LocaleStoryData {
  speakers?: Record<string, string>;
  scenes?: Record<string, { speaker?: string; text: string }[]>;
  textFallbacks?: Record<string, string>;
}

export function translateStoryLine(line: StoryDialogueLine, locale: LocaleId = getActiveLocale()): StoryDialogueLine {
  if (locale === 'id') return line;

  const localeData = (storyDialogues as Record<string, LocaleStoryData>)[locale];
  if (!localeData) return line;

  // 1. Direct scene match (e.g. STR_PRO_01_VAR2 line 1)
  const directScene = localeData.scenes?.[line.Story_Id];
  if (directScene && directScene[line.Urutan_Dialog - 1]) {
    const match = directScene[line.Urutan_Dialog - 1];
    return {
      ...line,
      Nama_Pembicara: match.speaker ?? localeData.speakers?.[line.Nama_Pembicara] ?? line.Nama_Pembicara,
      Teks_Dialog: match.text ?? line.Teks_Dialog,
    };
  }

  // 2. Base scene fallback (strip _VAR2, _A, etc. e.g. STR_PRO_01_VAR2 -> STR_PRO_01)
  const baseStoryId = line.Story_Id.replace(/_VAR\d+|_A|_B/g, '');
  const baseScene = localeData.scenes?.[baseStoryId];
  if (baseScene && baseScene[line.Urutan_Dialog - 1]) {
    const match = baseScene[line.Urutan_Dialog - 1];
    return {
      ...line,
      Nama_Pembicara: match.speaker ?? localeData.speakers?.[line.Nama_Pembicara] ?? line.Nama_Pembicara,
      Teks_Dialog: match.text ?? line.Teks_Dialog,
    };
  }

  // 3. Sentence-level fallback
  const fallbackText = localeData.textFallbacks?.[line.Teks_Dialog];

  return {
    ...line,
    Nama_Pembicara: localeData.speakers?.[line.Nama_Pembicara] ?? line.Nama_Pembicara,
    Teks_Dialog: fallbackText ?? line.Teks_Dialog,
  };
}
