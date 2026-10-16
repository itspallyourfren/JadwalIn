// src/engine/ending.ts - Top-Down Sequential Ending Resolver
import {
  ABSENCE_TOLERANCE,
  APATHY_STREAK,
  BURNOUT_STREAK,
  CLUTCH_SUBMIT_THRESHOLD,
} from '../data/constants'
import type { ActiveRunState, EndingId } from '../data/types'

export const resolveEnding = (
  state: ActiveRunState,
  gpa: number
): EndingId => {
  // 1. DEFEAT MUTLAK (Prioritas 1)
  // Presensi: bolos >= 2x (toleransi 1x)
  if (state.absenceCount > ABSENCE_TOLERANCE) {
    return 'END_09'
  }

  // Total Burnout: stres >= 10 selama 3 babak berturut-turut
  if (state.burnoutStreak >= BURNOUT_STREAK) {
    return 'END_07'
  }

  // Apathy Drop-Out: joy == 0 selama 4 babak berturut-turut
  if (state.apathyStreak >= APATHY_STREAK) {
    return 'END_08'
  }

  // Cari status Tugas Akhir
  const finalProject = state.activeTasks.find((t) => t.scale === 'Tugas Akhir')
  const finalProjectProgress = finalProject ? finalProject.progress : 0
  const isFinalProjectDone = finalProject?.status === 'COMPLETED'
  const isCelyn = state.characterId === 'CHR-03'

  // TA tidak tuntas & tidak memenuhi syarat clutch submit (atau Celyn yang dilarang clutch submit)
  const canClutch = !isCelyn && (state.isClutchSubmitted || (!isFinalProjectDone && finalProjectProgress >= CLUTCH_SUBMIT_THRESHOLD))
  if (!isFinalProjectDone && !canClutch) {
    return 'END_10'
  }

  // Syarat minimal kelulusan IPK >= 2.00 (Mekanik_Game: IPK < 2.00 dinyatakan gagal/Game Over)
  // Grace rounding: Toleransi IPK >= 1.95 jika TA tuntas/clutch agar tidak Game Over akibat pembulatan desimal
  if (gpa < 1.95) {
    return 'END_10'
  }

  // 2. KELULUSAN CLUTCH (Prioritas 2 - Celyn dilarang clutch submit)
  if (canClutch && (state.isClutchSubmitted || !isFinalProjectDone)) {
    return 'END_05'
  }

  // 3. KELULUSAN STANDAR (Prioritas 3 - TA 100% Selesai & IPK >= 2.00)
  const { joy, stress } = state.stats

  // S: Mahakarya Paripurna
  if (gpa >= 3.51 && joy >= 7 && stress <= 4) {
    return 'END_01'
  }

  // A: Kemenangan yang Hampa
  if (gpa >= 3.51 && (joy <= 3 || stress >= 8)) {
    return 'END_02'
  }

  // A: Harmoni Kehidupan
  if (gpa >= 3.0 && joy >= 6 && stress <= 7) {
    return 'END_03'
  }

  // B: Pragmatis Bertahan
  if (gpa >= 2.76 && joy >= 4 && joy <= 6 && stress <= 7) {
    return 'END_04'
  }

  // C: Lulus Tertatih (Fallback Kelulusan Standar)
  return 'END_06'
}
