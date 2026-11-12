// src/engine/i18n.ts - Pure TypeScript Multi-Language Engine
import { UI_ID } from '../data/locales/ui_id';
import { UI_EN } from '../data/locales/ui_en';
import { UI_EN_SLANG } from '../data/locales/ui_en_slang';
import { UI_ZH } from '../data/locales/ui_zh';
import { UI_JA } from '../data/locales/ui_ja';
import { UI_ES_MX } from '../data/locales/ui_es_mx';
import dataEn from '../data/locales/data_en.json';
import dataEnSlang from '../data/locales/data_en_slang.json';
import dataZh from '../data/locales/data_zh.json';
import dataJa from '../data/locales/data_ja.json';
import dataEsMx from '../data/locales/data_es_mx.json';
import type {
  LocaleId,
  TranslationKey,
  TranslationParams,
  LocaleDataOverlay,
} from '../data/locales/types';
import type { CardTier, Phase, Rarity, TaskScale } from '../data/types';

function getInitialLocale(): LocaleId {
  try {
    if (typeof globalThis !== 'undefined' && 'localStorage' in globalThis) {
      const raw = globalThis.localStorage.getItem('jadwalin-settings');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.state?.locale) {
          return parsed.state.locale as LocaleId;
        }
      }
    }
  } catch {}
  return 'id';
}

let activeLocale: LocaleId = getInitialLocale();

export function setActiveLocale(locale: LocaleId): void {
  activeLocale = locale;
}

export function getActiveLocale(): LocaleId {
  return activeLocale;
}

// In-memory registry for loaded data overlays
const dataOverlays: Partial<Record<LocaleId, LocaleDataOverlay>> = {
  en: dataEn as LocaleDataOverlay,
  'en-slang': dataEnSlang as LocaleDataOverlay,
  zh: dataZh as LocaleDataOverlay,
  ja: dataJa as LocaleDataOverlay,
  'es-MX': dataEsMx as LocaleDataOverlay,
};

export function registerDataOverlay(locale: LocaleId, overlay: LocaleDataOverlay): void {
  dataOverlays[locale] = overlay;
}

export function getDataOverlay(locale: LocaleId): LocaleDataOverlay | undefined {
  return dataOverlays[locale];
}

const UI_DICTIONARIES: Record<LocaleId, Record<string, unknown>> = {
  id: UI_ID as unknown as Record<string, unknown>,
  en: UI_EN as unknown as Record<string, unknown>,
  'en-slang': UI_EN_SLANG as unknown as Record<string, unknown>,
  zh: UI_ZH as unknown as Record<string, unknown>,
  ja: UI_JA as unknown as Record<string, unknown>,
  'es-MX': UI_ES_MX as unknown as Record<string, unknown>,
};

function getNestedValue(obj: Record<string, unknown>, path: string): string | undefined {
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

export function interpolate(template: string, params?: TranslationParams): string {
  if (!params) return template;
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (_, key) => {
    return key in params ? String(params[key]) : `{{${key}}}`;
  });
}

/**
 * Pure translation resolver with fallback chain:
 * locale -> en (if slang) -> id -> key fallback
 */
export function t(key: TranslationKey, params?: TranslationParams, locale: LocaleId = activeLocale): string {
  // 1. Try target locale
  const dict = UI_DICTIONARIES[locale];
  if (dict) {
    const val = getNestedValue(dict, key);
    if (val !== undefined) return interpolate(val, params);
  }

  // 2. Fallback for en-slang to standard en
  if (locale === 'en-slang') {
    const enDict = UI_DICTIONARIES.en;
    if (enDict) {
      const val = getNestedValue(enDict, key);
      if (val !== undefined) return interpolate(val, params);
    }
  }

  // 3. Fallback to base Indonesian (id)
  if (locale !== 'id') {
    const baseDict = UI_DICTIONARIES.id;
    if (baseDict) {
      const val = getNestedValue(baseDict, key);
      if (val !== undefined) return interpolate(val, params);
    }
  }

  // 4. Return raw key if completely missing
  return interpolate(key, params);
}

export function tPhase(phase: Phase, locale: LocaleId = activeLocale): string {
  return t(`phases.${phase}`, undefined, locale);
}

export function tScale(scale: TaskScale, locale: LocaleId = activeLocale): string {
  return t(`scales.${scale}`, undefined, locale);
}

export function tTier(tier: CardTier, locale: LocaleId = activeLocale): string {
  return t(`tiers.${tier}`, undefined, locale);
}

export function tRarity(rarity: Rarity, locale: LocaleId = activeLocale): string {
  return t(`rarities.${rarity}`, undefined, locale);
}

const DAY_TRANSLATIONS: Record<string, Partial<Record<LocaleId, string>>> = {
  Senin: { en: 'Monday', 'en-slang': 'Monday', zh: '周一', ja: '月曜日', 'es-MX': 'Lunes' },
  Selasa: { en: 'Tuesday', 'en-slang': 'Tuesday', zh: '周二', ja: '火曜日', 'es-MX': 'Martes' },
  Rabu: { en: 'Wednesday', 'en-slang': 'Wednesday', zh: '周三', ja: '水曜日', 'es-MX': 'Miércoles' },
  Kamis: { en: 'Thursday', 'en-slang': 'Thursday', zh: '周四', ja: '木曜日', 'es-MX': 'Jueves' },
  Jumat: { en: 'Friday', 'en-slang': 'Friday', zh: '周五', ja: '金曜日', 'es-MX': 'Viernes' },
  Sabtu: { en: 'Saturday', 'en-slang': 'Saturday', zh: '周六', ja: '土曜日', 'es-MX': 'Sábado' },
  Minggu: { en: 'Sunday', 'en-slang': 'Sunday', zh: '周日', ja: '日曜日', 'es-MX': 'Domingo' },
};

export function tDay(dayName: string, locale: LocaleId = activeLocale): string {
  if (locale === 'id') return dayName;
  return DAY_TRANSLATIONS[dayName]?.[locale] ?? dayName;
}

export function tCourse(courseName: string, locale: LocaleId = activeLocale): string {
  if (locale === 'id') return courseName;
  const overlay = dataOverlays[locale];
  if (overlay?.courses && courseName in overlay.courses) {
    return overlay.courses[courseName]!;
  }
  return courseName;
}

export function localizeTechnique<T extends { id: string; name: string; description: string; specialEffect?: string }>(
  technique: T,
  locale: LocaleId = activeLocale
): T {
  if (locale === 'id') return technique;
  const overlay = dataOverlays[locale]?.techniques?.[technique.id];
  if (!overlay) return technique;

  return {
    ...technique,
    name: overlay.name ?? technique.name,
    description: overlay.description ?? technique.description,
    specialEffect: overlay.specialEffect ?? technique.specialEffect,
  };
}

export function localizeTask<T extends { id: string; name?: string; title?: string; course: string }>(
  task: T,
  locale: LocaleId = activeLocale
): T & { name: string; title: string } {
  const defaultVal = task.name ?? task.title ?? '';
  if (locale === 'id') {
    return {
      ...task,
      name: defaultVal,
      title: defaultVal,
    };
  }
  const overlay = dataOverlays[locale]?.tasks?.[task.id];
  const translatedCourse = tCourse(task.course, locale);
  const localizedVal = overlay?.title ?? defaultVal;

  return {
    ...task,
    name: localizedVal,
    title: localizedVal,
    course: overlay?.course ?? translatedCourse,
  };
}

export function localizeRest<T extends { id?: string; name: string; description?: string }>(
  rest: T,
  locale: LocaleId = activeLocale
): T {
  if (locale === 'id' || !rest.id) return rest;
  const overlay = dataOverlays[locale]?.rests?.[rest.id];
  if (!overlay) return rest;
  return {
    ...rest,
    name: overlay.name ?? rest.name,
    description: overlay.description ?? rest.description,
  };
}

export function localizeCharacter<T extends {
  id: string;
  name: string;
  major: string;
  faculty?: string;
  traitName?: string;
  positiveTrait?: string;
  negativeTrait?: string;
  finalProjectSpawn?: string;
  description?: string;
}>(char: T, locale: LocaleId = activeLocale): T {
  if (locale === 'id') return char;
  const overlay = dataOverlays[locale]?.characters?.[char.id];
  if (!overlay) return char;
  return {
    ...char,
    name: overlay.name ?? char.name,
    major: overlay.major ?? char.major,
    faculty: overlay.faculty ?? char.faculty,
    traitName: overlay.traitName ?? char.traitName,
    positiveTrait: overlay.positiveTrait ?? char.positiveTrait,
    negativeTrait: overlay.negativeTrait ?? char.negativeTrait,
    finalProjectSpawn: overlay.finalProjectSpawn ?? char.finalProjectSpawn,
    description: overlay.description ?? char.description,
  };
}

export function localizeAchievement<T extends {
  id: string;
  name: string;
  desc: string;
  hint?: string;
  category?: string;
  sub_category?: string;
}>(ach: T, locale: LocaleId = activeLocale): T {
  if (locale === 'id') return ach;
  const overlay = dataOverlays[locale]?.achievements?.[ach.id];
  if (!overlay) return ach;
  return {
    ...ach,
    name: overlay.name ?? ach.name,
    desc: overlay.desc ?? ach.desc,
    hint: overlay.hint ?? ach.hint,
    category: overlay.category ?? ach.category,
    sub_category: overlay.sub_category ?? ach.sub_category,
  };
}

export function localizeBriefing<T extends {
  characterId: string;
  extendedLore: string;
  laymanSkill: {
    skillName: string;
    summary: string;
    coreMechanicTitle: string;
    coreMechanicDesc: string;
    advantageTitle: string;
    advantageDesc: string;
    challengeTitle: string;
    challengeDesc: string;
    studentAdvice: string;
  };
}>(briefing: T, locale: LocaleId = activeLocale): T {
  if (locale === 'id') return briefing;
  const overlay = dataOverlays[locale]?.characters?.[briefing.characterId];
  if (!overlay) return briefing;

  return {
    ...briefing,
    extendedLore: overlay.extendedLore ?? briefing.extendedLore,
    laymanSkill: {
      ...briefing.laymanSkill,
      skillName: overlay.skillName ?? overlay.traitName ?? briefing.laymanSkill.skillName,
      summary: overlay.summary ?? overlay.positiveTrait ?? briefing.laymanSkill.summary,
      coreMechanicDesc: overlay.coreMechanicDesc ?? briefing.laymanSkill.coreMechanicDesc,
      advantageDesc: overlay.advantageDesc ?? briefing.laymanSkill.advantageDesc,
      challengeDesc: overlay.challengeDesc ?? briefing.laymanSkill.challengeDesc,
      studentAdvice: overlay.studentAdvice ?? briefing.laymanSkill.studentAdvice,
    },
  };
}

export function localizeEvent<T extends { id: string; title: string; narrative?: string; description?: string; choiceA?: any; choiceB?: any; optionA?: string; optionB?: string }>(
  event: T,
  locale: LocaleId = activeLocale
): T {
  if (locale === 'id') return event;
  const overlay = dataOverlays[locale]?.events?.[event.id] as any;
  if (!overlay) return event;
  return {
    ...event,
    title: overlay.title ?? event.title,
    narrative: overlay.description ?? event.narrative,
    description: overlay.description ?? event.description,
    choiceA: event.choiceA ? {
      ...event.choiceA,
      label: overlay.optionA ?? event.choiceA.label,
      text: overlay.optionA ?? event.choiceA.text,
      thought: overlay.thoughtA ?? event.choiceA.thought,
    } : event.choiceA,
    choiceB: event.choiceB ? {
      ...event.choiceB,
      label: overlay.optionB ?? event.choiceB.label,
      text: overlay.optionB ?? event.choiceB.text,
      thought: overlay.thoughtB ?? event.choiceB.thought,
    } : event.choiceB,
    optionA: overlay.optionA ?? event.optionA,
    optionB: overlay.optionB ?? event.optionB,
  };
}

export function localizeEnding<T extends { id: string; title: string }>(
  ending: T,
  locale: LocaleId = activeLocale
): T {
  if (locale === 'id') return ending;
  const overlay = dataOverlays[locale]?.endings?.[ending.id];
  if (!overlay) return ending;
  return {
    ...ending,
    title: overlay.title ?? ending.title,
    epilogue: overlay.description ?? (ending as any).epilogue,
    reflection: overlay.conditionDescription ?? (ending as any).reflection,
    description: overlay.description ?? (ending as any).description,
    conditionDescription: overlay.conditionDescription ?? (ending as any).conditionDescription,
  };
}

