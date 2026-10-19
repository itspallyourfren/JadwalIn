// src/data/constants.ts - Balancing Constants & Thresholds
import type { Grade, Phase, TaskScale } from './types'

export const TOTAL_CYCLES = 16
export const CYCLES_PER_CHAPTER = 4
export const PHASES: readonly Phase[] = ['Pagi', 'Siang', 'Sore', 'Malam'] as const

export const STAT_MIN = 0
export const STAT_MAX = 10
export const UNDERSTANDING_CAP = 120

export const STARTER_DECK_SIZE = 7
export const HAND_SIZE = 3
export const REROLLS_PER_CYCLE = 2
export const DRAFT_OPTION_COUNT = 3
export const THINNING_PER_CHAPTER = 1

export const MENTAL_BURDEN_BY_SCALE: Record<TaskScale, number> = {
  Kecil: 1,
  Sedang: 2,
  Besar: 3,
  'Tugas Akhir': 4,
}

export const BASE_PROGRESS_BY_SCALE: Record<TaskScale, number> = {
  Kecil: 30,
  Sedang: 50,
  Besar: 75,
  'Tugas Akhir': 100,
}

export const LIFESPAN_BABAK_BY_SCALE: Record<TaskScale, number> = {
  Kecil: 20,      // 5 Cycle (20 Babak)
  Sedang: 28,     // 7 Cycle (28 Babak)
  Besar: 40,      // 10 Cycle (40 Babak)
  'Tugas Akhir': 64, // s/d Cycle 16 Malam
}

export const MENTAL_BURDEN_THRESHOLD = 6
export const HIGH_STRESS_THRESHOLD = 8
export const CLUTCH_SUBMIT_THRESHOLD = 85
export const ABSENCE_TOLERANCE = 1
export const BURNOUT_STREAK = 3
export const APATHY_STREAK = 5

export const GRADE_POINT_MAP: Record<Grade, number> = {
  A: 4.0,
  'A-': 3.7,
  'B+': 3.3,
  B: 3.0,
  'B-': 2.7,
  'C+': 2.3,
  C: 2.0,
  'C-': 1.7,
  D: 1.0,
  E: 0.0,
  L: 0.0,
}

export const GRADE_HIERARCHY: readonly Grade[] = [
  'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E'
] as const
