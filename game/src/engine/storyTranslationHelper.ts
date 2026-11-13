// src/engine/storyTranslationHelper.ts - Visual Novel Scene Translation Helper
import type { LocaleId } from '../data/locales/types';
import type { StoryDialogueLine } from '../data/types';
import { getActiveLocale } from './i18n';

interface LocaleStoryData {
  speakers?: Record<string, string>;
  scenes?: Record<string, { speaker?: string; text: string }[]>;
  textFallbacks?: Record<string, string>;
}

const storyLocaleCache: Partial<Record<LocaleId, LocaleStoryData>> = {};
const storyLocalePromises: Partial<Record<LocaleId, Promise<void>>> = {};

export function preloadStoryLocale(locale: LocaleId): Promise<void> {
  if (locale === 'id' || storyLocaleCache[locale]) return Promise.resolve();
  if (storyLocalePromises[locale]) return storyLocalePromises[locale]!;

  const loader = (() => {
    switch (locale) {
      case 'en':
        return import('../data/locales/story_en.json').then((m) => {
          storyLocaleCache.en = m.default as unknown as LocaleStoryData;
        });
      case 'en-slang':
        return import('../data/locales/story_en_slang.json').then((m) => {
          storyLocaleCache['en-slang'] = m.default as unknown as LocaleStoryData;
        });
      case 'zh':
        return import('../data/locales/story_zh.json').then((m) => {
          storyLocaleCache.zh = m.default as unknown as LocaleStoryData;
        });
      case 'ja':
        return import('../data/locales/story_ja.json').then((m) => {
          storyLocaleCache.ja = m.default as unknown as LocaleStoryData;
        });
      case 'es-MX':
        return import('../data/locales/story_es_mx.json').then((m) => {
          storyLocaleCache['es-MX'] = m.default as unknown as LocaleStoryData;
        });
      default:
        return Promise.resolve();
    }
  })();

  storyLocalePromises[locale] = loader;
  return loader;
}

export function translateStoryLine(line: StoryDialogueLine, locale: LocaleId = getActiveLocale()): StoryDialogueLine {
  if (locale === 'id') return line;

  const localeData = storyLocaleCache[locale];
  if (!localeData) {
    void preloadStoryLocale(locale);
    return line;
  }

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
