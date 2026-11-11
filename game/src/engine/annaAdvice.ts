// src/engine/annaAdvice.ts - Pure Contextual Advice Evaluator for Anna Memo
import type { ActiveRunState } from '../data/types';
import { ANNA_ADVICE_ENTRIES, type AnnaAdviceEntry } from '../data/annaAdviceData';

/**
 * Menentukan saran kontekstual Anna berdasarkan kondisi run saat ini.
 * Bersifat murni tanpa side-effect, deterministik berdasarkan cycle, phase, dan stat pemain.
 */
export const pickAnnaAdvice = (run: ActiveRunState): AnnaAdviceEntry => {
  const { stats, absenceCount, activeTasks, phase, rerollsLeft } = run;

  // 1. Burnout Risk (Prioritas Tertinggi)
  if (stats.stress >= 8) {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'burnout');
    return pool[run.cycle % pool.length];
  }

  // 2. Attendance Warning (Presensi Goyah)
  if (absenceCount >= 1) {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'attendance');
    return pool[0];
  }

  // 3. Exhausted (Energi Kritis)
  if (stats.energy <= 2) {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'exhausted');
    return pool[run.cycle % pool.length];
  }

  // 4. Apathy Risk (Joy Kritis)
  if (stats.joy <= 2) {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'apathy');
    return pool[run.cycle % pool.length];
  }

  // 5. Final Project In-Progress (Tugas Akhir aktif & belum selesai)
  const finalProject = activeTasks.find((t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE');
  if (finalProject && (finalProject.progress / Math.max(1, finalProject.targetProgress)) < 0.85) {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'final_project');
    return pool[run.cycle % pool.length];
  }

  // 6. Reroll Empty
  if (rerollsLeft === 0) {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'reroll_empty');
    return pool[0];
  }

  // 7. Night Phase
  if (phase === 'Malam') {
    const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'night');
    return pool[0];
  }

  // 8. Steady / Default
  const pool = ANNA_ADVICE_ENTRIES.filter((e) => e.category === 'steady');
  return pool[run.cycle % pool.length];
};
