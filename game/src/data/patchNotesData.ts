// src/data/patchNotesData.ts — Centralized Localized Developer Update Notes Resolver
import type { LocaleId } from './locales/types';
import type { WartaLocaleContent } from './locales/wartaTypes';
import { WARTA_ID } from './locales/warta_id';
import { WARTA_EN } from './locales/warta_en';
import { WARTA_EN_SLANG } from './locales/warta_en_slang';
import { WARTA_ZH } from './locales/warta_zh';
import { WARTA_JA } from './locales/warta_ja';
import { WARTA_ES_MX } from './locales/warta_es_mx';

const WARTA_BY_LOCALE: Record<LocaleId, WartaLocaleContent> = {
  id: WARTA_ID,
  en: WARTA_EN,
  'en-slang': WARTA_EN_SLANG,
  zh: WARTA_ZH,
  ja: WARTA_JA,
  'es-MX': WARTA_ES_MX,
};

export function getWartaContent(locale: LocaleId): WartaLocaleContent {
  return WARTA_BY_LOCALE[locale] ?? WARTA_ID;
}
