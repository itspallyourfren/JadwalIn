// src/data/locales/types.ts - Type Definitions for Multi-Language (i18n) Architecture
export type LocaleId = 'id' | 'en' | 'en-slang' | 'zh' | 'ja' | 'es-MX';

export type LocaleOption = {
  id: LocaleId;
  label: string;
  nativeLabel: string;
  flag: string;
  tagline: string;
};

export const LOCALE_OPTIONS: readonly LocaleOption[] = [
  {
    id: 'id',
    label: 'Bahasa Indonesia',
    nativeLabel: 'Bahasa Indonesia',
    flag: '🇮🇩',
    tagline: 'Santai & ramah mahasiswa kampus',
  },
  {
    id: 'en',
    label: 'English (Standard)',
    nativeLabel: 'English',
    flag: '🇬🇧',
    tagline: 'Formal & proper academic tone',
  },
  {
    id: 'en-slang',
    label: 'English (Campus Slang)',
    nativeLabel: 'Street English',
    flag: '🔥',
    tagline: 'Urban Gen-Z, unhinged & gritty ("Ey yo!")',
  },
  {
    id: 'zh',
    label: 'Chinese (Simplified)',
    nativeLabel: '简体中文',
    flag: '🇨🇳',
    tagline: '当代大学校园生活体（期末不破防）',
  },
  {
    id: 'ja',
    label: 'Japanese',
    nativeLabel: '日本語',
    flag: '🇯🇵',
    tagline: '学園ノベル＆アニメRPGテイスト',
  },
  {
    id: 'es-MX',
    label: 'Español (México)',
    nativeLabel: 'Español Mexicano',
    flag: '🇲🇽',
    tagline: 'Chido, auténtico y universitario ("¡Órale!")',
  },
] as const;

export type TranslationKey = string;
export type TranslationParams = Record<string, string | number>;

export type TechniqueDataOverlay = {
  name?: string;
  description?: string;
  specialEffect?: string;
};

export type TaskDataOverlay = {
  title?: string;
  name?: string;
  course?: string;
};

export type RestDataOverlay = {
  name?: string;
  description?: string;
};

export type EventDataOverlay = {
  title?: string;
  description?: string;
  optionA?: string;
  optionB?: string;
};

export type EndingDataOverlay = {
  title?: string;
  description?: string;
  conditionDescription?: string;
};

export type AchievementDataOverlay = {
  title?: string;
  description?: string;
  loreQuote?: string;
  name?: string;
  desc?: string;
  hint?: string;
  category?: string;
  sub_category?: string;
};

export type CharacterDataOverlay = {
  name?: string;
  nickname?: string;
  major?: string;
  faculty?: string;
  personality?: string;
  traitName?: string;
  positiveTrait?: string;
  negativeTrait?: string;
  finalProjectSpawn?: string;
  traitDesc?: string;
  quote?: string;
  playStyleTitle?: string;
  playStyleDesc?: string;
  description?: string;
  extendedLore?: string;
  skillName?: string;
  summary?: string;
  coreMechanicDesc?: string;
  advantageDesc?: string;
  challengeDesc?: string;
  studentAdvice?: string;
};

export type LocaleDataOverlay = {
  techniques?: Record<string, TechniqueDataOverlay>;
  tasks?: Record<string, TaskDataOverlay>;
  courses?: Record<string, string>;
  rests?: Record<string, RestDataOverlay>;
  events?: Record<string, EventDataOverlay>;
  endings?: Record<string, EndingDataOverlay>;
  achievements?: Record<string, AchievementDataOverlay>;
  characters?: Record<string, CharacterDataOverlay>;
};
