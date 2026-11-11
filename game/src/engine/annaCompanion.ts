// src/engine/annaCompanion.ts - Pure Contextual Evaluator for Reactive Anna Companion
import type { ActiveRunState, Phase } from '../data/types';
import {
  ANNA_CHARACTER_TIPS,
  type AnnaSpeechEntry,
} from '../data/annaCompanionData';

const PHASE_ORDER: Record<Phase, number> = {
  Pagi: 0,
  Siang: 1,
  Sore: 2,
  Malam: 3,
};

/**
 * Menghitung selisih jarak babak absolut antara dua titik waktu run
 */
export const getBabakDifference = (
  c1: number,
  p1: Phase,
  c2: number,
  p2: Phase
): number => {
  const t1 = (c1 - 1) * 4 + PHASE_ORDER[p1];
  const t2 = (c2 - 1) * 4 + PHASE_ORDER[p2];
  return Math.abs(t2 - t1);
};

/**
 * Mengevaluasi apakah Anna harus berbicara secara otomatis di babak saat ini.
 * Mengembalikan objek pesan dan pose jika kondisi terpenuhi, atau null jika masih dalam cooldown / hening.
 */
export const evaluateAnnaCompanionSpeech = (
  run: ActiveRunState,
  lastSpeechBabak: { cycle: number; phase: Phase } | null,
  alreadyTriggeredSet: Set<string> = new Set()
): AnnaSpeechEntry | null => {
  const { stats, absenceCount, activeTasks, cycle, phase, characterId } = run;

  // Jarak babak sejak Anna terakhir kali berbicara
  const babakDiff = lastSpeechBabak
    ? getBabakDifference(lastSpeechBabak.cycle, lastSpeechBabak.phase, cycle, phase)
    : 999;

  // 1. Kondisi Darurat Ekstrim (Bypass Cooldown Normal jika Stres >= 9)
  if (stats.stress >= 9) {
    const key = `burnout-severe-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'burnout',
        pose: 'hmm',
        title: 'Beban Stres Kritis!',
        message: 'Kepalamu panas banget! Jangan nekat begadang, luangkan rehat sejenak biar nggak tumbang.',
      };
    }
  }

  // Cooldown Normal: minimal jeda 3 babak agar tidak cerewet
  if (babakDiff < 3) {
    return null;
  }

  // 2. Presensi Kampus Goyah (Bolos = 1)
  if (absenceCount === 1) {
    const key = `absence-warn-${absenceCount}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'attendance',
        pose: 'hmm',
        title: 'Presensi Kuliah Goyah',
        message: 'Kamu sudah dapat 1 tanda presensi merah. Hati-hati ya, bolos sekali lagi bisa langsung dikeluarkan dari kampus!',
      };
    }
  }

  // 3. Stres Tinggi (Ambang Stres >= 8)
  if (stats.stress >= 8) {
    const key = `stress-high-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'burnout',
        pose: 'hmm',
        title: 'Stres Mendekati Batas',
        message: 'Tingkat stresmu tinggi. Kalau ada kartu penenang pikiran atau waktu rehat, pakai sekarang yuk.',
      };
    }
  }

  // 4. Energi Kritis (<= 2)
  if (stats.energy <= 2) {
    const key = `energy-low-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'exhausted',
        pose: 'thumb',
        title: 'Baterai Nyaris Habis',
        message: 'Tenagamu tinggal sedikit. Ambil rehat sejenak sebelum kartu teknik bagusmu terkunci karena kekurangan energi.',
      };
    }
  }

  // 5. Joy Kritis (<= 2)
  if (stats.joy <= 2) {
    const key = `joy-low-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'apathy',
        pose: 'thumb',
        title: 'Semangat Meredup',
        message: 'Kuliah emang penting, tapi jangan lupa hiburan kecil. Joy yang habis bisa bikin kamu mogok belajar!',
      };
    }
  }

  // 6. Pengingat Akhir Chapter (Cycle 4, 8, 12 babak Malam)
  if ((cycle === 4 || cycle === 8 || cycle === 12) && phase === 'Malam') {
    const key = `chapter-eve-${cycle}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'chapter_eve',
        pose: 'ngomong',
        title: 'Penghujung Chapter',
        message: 'Babak malam ini penutup chapter! Rapikan meja belajarmu sebelum sesi kuliah dan tugas baru tiba besok pagi.',
      };
    }
  }

  // 7. Pengingat Tugas Akhir (Saat TA pertama kali aktif)
  const finalProject = activeTasks.find(
    (t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE'
  );
  if (finalProject && (finalProject.progress / Math.max(1, finalProject.targetProgress)) < 0.3) {
    const key = `ta-alert-${finalProject.id}`;
    if (!alreadyTriggeredSet.has(key)) {
      return {
        id: key,
        category: 'final_project',
        pose: 'ngomong',
        title: 'Tugas Akhir Tiba!',
        message: 'Tugas Akhir sudah masuk meja belajar! Ingat ada Aturan 85%, cicil pemahaman materinya pelan-pelan.',
      };
    }
  }

  // 8. Tips Khusus Karakter (Di awal run Cycle 1 babak Pagi atau Siang)
  if (cycle === 1 && (phase === 'Pagi' || phase === 'Siang')) {
    const key = `char-tip-${characterId}`;
    if (!alreadyTriggeredSet.has(key) && ANNA_CHARACTER_TIPS[characterId]) {
      const tip = ANNA_CHARACTER_TIPS[characterId];
      return {
        id: key,
        category: 'character_tip',
        pose: tip.pose,
        title: tip.title,
        message: tip.message,
      };
    }
  }

  return null;
};
