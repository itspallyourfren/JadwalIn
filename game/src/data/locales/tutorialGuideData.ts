// src/data/locales/tutorialGuideData.ts - Multi-Language Guidebook Data Registry
import type { LocaleId } from './types'
import type { AcademicGuideContent } from './guidebookTypes'
import { GUIDEBOOK_ID } from './guidebook_id'
import { GUIDEBOOK_EN } from './guidebook_en'
import { GUIDEBOOK_EN_SLANG } from './guidebook_en_slang'
import { GUIDEBOOK_ZH } from './guidebook_zh'
import { GUIDEBOOK_JA } from './guidebook_ja'
import { GUIDEBOOK_ES_MX } from './guidebook_es_mx'

export type { AcademicGuideContent } from './guidebookTypes'

export const ACADEMIC_GUIDE_DATA: Record<LocaleId, AcademicGuideContent> = {
  id: GUIDEBOOK_ID,
  en: GUIDEBOOK_EN,
  'en-slang': GUIDEBOOK_EN_SLANG,
  zh: GUIDEBOOK_ZH,
  ja: GUIDEBOOK_JA,
  'es-MX': GUIDEBOOK_ES_MX,
}
