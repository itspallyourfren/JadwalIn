// src/engine/playStyle.ts - Game-based & Theory-informed Play Style Profile Evaluator
import type { RunSummary } from '../data/types';

export interface PlayStyleDimension {
  key: string;
  label: string;
  value: string;
  description: string;
  score: number; // 0 - 100
}

export interface PlayStyleProfile {
  title: string;
  tagline: string;
  description: string;
  badgeColor: string;
  dimensions: PlayStyleDimension[];
  dominantCategory: 'KONSISTEN' | 'DEADLINER' | 'STRATEGIS' | 'REHAT' | 'SEIMBANG';
}

/**
 * Menganalisis riwayat aksi, dek akhir, dan metrik run untuk menghasilkan
 * profil gaya main / gaya belajar yang ramah game dan berakar dari perilaku nyata pemain.
 */
export const evaluatePlayStyle = (summary: RunSummary): PlayStyleProfile => {
  const history = summary.actionHistory ?? [];
  const cardActions = history.filter((a) => a.type === 'CARD');
  const restActions = history.filter((a) => a.type === 'REST');
  const totalActions = Math.max(1, cardActions.length + restActions.length);

  // 1. Pacing & Rest Ratio (Ritme Belajar vs Rehat)
  const restRatio = restActions.length / totalActions;
  const isHighRest = restRatio >= 0.35;
  const isLowRest = restRatio <= 0.15;

  // 2. Deadline / Clutch Timing (Aksi di babak akhir atau malam hari)
  const nightActions = history.filter((a) => a.phase === 'Malam' && a.type === 'CARD');
  const nightRatio = cardActions.length > 0 ? nightActions.length / cardActions.length : 0;
  const isNightOwl = nightRatio >= 0.35;

  // 3. Clutch Submissions
  const clutchTurnIns = history.filter((a) => a.type === 'TURN_IN' && a.title.toLowerCase().includes('nekat'));
  const hasClutch = clutchTurnIns.length > 0;

  // 4. Decision Speed (Latensi Pikir)
  const avgDecision = summary.avgCardDecisionMs ?? 0;
  const isIntuitive = avgDecision > 0 && avgDecision < 2500;
  const isContemplative = avgDecision >= 6000;

  // 5. Academic vs Task Bias (Pemahaman vs Progres)
  let totalProgChange = 0;
  let totalUndChange = 0;
  for (const a of history) {
    if (a.deltaProgress) {
      for (const p of a.deltaProgress) totalProgChange += p.delta;
    }
    if (a.deltaUnderstanding) {
      for (const u of a.deltaUnderstanding) totalUndChange += u.delta;
    }
  }

  // Tentukan Profil Utama
  let dominantCategory: PlayStyleProfile['dominantCategory'] = 'SEIMBANG';
  let title = 'Pelajar Fleksibel (Adaptive Balancer)';
  let tagline = 'Adaptif Menyelaraskan Tugas & Energi';
  let description =
    'Kamu bermain dengan tempo seimbang, tahu kapan harus mengejar target tugas dan kapan harus menjaga kondisi fisik agar tetap stabil.';
  let badgeColor = 'bg-amber-100 border-amber-300 text-amber-900';

  if (hasClutch || (isNightOwl && isLowRest)) {
    dominantCategory = 'DEADLINER';
    title = 'Penunggang Adrenalin (The Clutch Deadliner)';
    tagline = 'Daya Ledak Maksimal Menjelang Tenggat';
    description =
      'Kamu menyukai sensasi urgensi! Fokus belajarmu meledak di detik-detik genting atau babak malam, memanfaatkan momentum Aturan 85% untuk menuntaskan semester.';
    badgeColor = 'bg-rose-100 border-rose-300 text-rose-900';
  } else if (isHighRest) {
    dominantCategory = 'REHAT';
    title = 'Penjaga Kesejahteraan (Wellness Guardian)';
    tagline = 'Mengutamakan Kebugaran & Anti-Burnout';
    description =
      'Bagi kamu, kesehatan mental dan stamina adalah kunci utama. Kamu sangat berhati-hati dengan tingkat stres dan selalu memastikan energi tetap prima.';
    badgeColor = 'bg-teal-100 border-teal-300 text-teal-900';
  } else if (isContemplative || (totalUndChange > totalProgChange * 1.5)) {
    dominantCategory = 'STRATEGIS';
    title = 'Perancang Terstruktur (Strategic Tactician)';
    tagline = 'Perhitungan Matang di Setiap Babak';
    description =
      'Setiap kartu yang kamu mainkan dipertimbangkan dengan cermat. Kamu gemar membangun pemahaman materi kuliah secara menyeluruh sebelum mengeksekusi tugas besar.';
    badgeColor = 'bg-indigo-100 border-indigo-300 text-indigo-900';
  } else if (isLowRest && summary.completedTasksCount >= 5) {
    dominantCategory = 'KONSISTEN';
    title = 'Spesialis Eksekusi (High-Volume Finisher)';
    tagline = 'Gerak Cepat Menguras Laci Tugas';
    description =
      'Fokusmu adalah mencentang daftar tugas secepat mungkin. Produktivitas tinggi dan efisiensi waktu menjadi senjatamu menghadapi tantangan semester.';
    badgeColor = 'bg-emerald-100 border-emerald-300 text-emerald-900';
  }

  // Dimensi Rapor
  const dimensions: PlayStyleDimension[] = [
    {
      key: 'tempo',
      label: 'Ritme & Pemulihan',
      value: isHighRest ? 'Santai & Sehat' : isLowRest ? 'Intensif Tanpa Jeda' : 'Teratur Berimbang',
      description: `Porsi rehat selama run: ${Math.round(restRatio * 100)}% dari total aksi.`,
      score: Math.min(100, Math.round(restRatio * 200)),
    },
    {
      key: 'timing',
      label: 'Zona Efektivitas',
      value: isNightOwl ? 'Nokturnal (Malam Hari)' : 'Pagi & Siang Aktif',
      description: `${Math.round(nightRatio * 100)}% aksi kartu dimainkan pada babak malam.`,
      score: Math.min(100, Math.round(nightRatio * 100)),
    },
    {
      key: 'decision',
      label: 'Kecepatan Mengambil Keputusan',
      value: isIntuitive ? 'Intuitif & Kilat' : isContemplative ? 'Teliti & Penuh Taktik' : 'Ponderasi Wajar',
      description: avgDecision > 0 ? `Rata-rata waktu pikir per aksi: ${(avgDecision / 1000).toFixed(1)} detik.` : 'Keputusan diambil secara dinamis.',
      score: Math.min(100, Math.max(10, Math.round((avgDecision / 6000) * 100))),
    },
    {
      key: 'focus',
      label: 'Prioritas Akademik',
      value: totalUndChange > totalProgChange ? 'Penguasaan Materi (Pemahaman)' : 'Tuntas Tugas (Progres)',
      description: `Rasio pemahaman diperoleh vs progres tugas terkumpul.`,
      score: totalUndChange + totalProgChange > 0 ? Math.round((totalUndChange / (totalUndChange + totalProgChange)) * 100) : 50,
    },
  ];

  return {
    title,
    tagline,
    description,
    badgeColor,
    dimensions,
    dominantCategory,
  };
};
