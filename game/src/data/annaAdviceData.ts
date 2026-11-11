// src/data/annaAdviceData.ts - Categorized contextual advice notes from Anna

import type { AnnaPose } from './annaSprites';

export interface AnnaAdviceEntry {
  id: string;
  category: 'burnout' | 'exhausted' | 'apathy' | 'attendance' | 'final_project' | 'reroll_empty' | 'night' | 'steady';
  pose: AnnaPose;
  title: string;
  text: string;
}

export const ANNA_ADVICE_ENTRIES: AnnaAdviceEntry[] = [
  // 1. Burnout Risk (Stres >= 8)
  {
    id: 'adv-burnout-1',
    category: 'burnout',
    pose: 'marah',
    title: 'Kepala Mau Pecah?!',
    text: 'Stresmu udah tembus batas aman! Jangan nekat begadang, ambil istirahat sejenak biar nggak kolaps kena drop out.',
  },
  {
    id: 'adv-burnout-2',
    category: 'burnout',
    pose: 'marah_serius',
    title: 'Hati-hati Burnout!',
    text: 'Beban pikiranmu numpuk banget! Coba pakai kartu pereda stres atau rehat dulu, jangan dipaksa.',
  },

  // 2. Exhausted (Energi <= 2)
  {
    id: 'adv-exhausted-1',
    category: 'exhausted',
    pose: 'ngantuk',
    title: 'Mata Udah Sepet...',
    text: 'Energi belajarmu tinggal sisa-sisa tenaga. Kalau dipaksa, kartu teknik yang bagus pun nggak bakal kekejar biayanya.',
  },
  {
    id: 'adv-exhausted-2',
    category: 'exhausted',
    pose: 'ngantuk',
    title: 'Baterai Nyaris Habis',
    text: 'Minum air putih dulu yuk, terus ambil rehat santai biar babak berikutnya energimu pulih segar.',
  },

  // 3. Apathy Risk (Joy <= 2)
  {
    id: 'adv-apathy-1',
    category: 'apathy',
    pose: 'berpikir',
    title: 'Hampa Banget?',
    text: 'Kuliah emang penting, tapi kalau Joy sampai nol empat babak berturut-turut, kamu bisa patah semangat dan mogok kuliah!',
  },
  {
    id: 'adv-apathy-2',
    category: 'apathy',
    pose: 'menyapa',
    title: 'Cari Hiburan Kecil',
    text: 'Sempatkan aktivitas menyenangkan atau pilih kartu yang ningkatin Joy biar mood belajarmu balik hidup.',
  },

  // 4. Attendance Warning (Bolos >= 1)
  {
    id: 'adv-attendance-1',
    category: 'attendance',
    pose: 'kaget',
    title: 'Presensi Kampus Goyah!',
    text: 'Kamu udah bolos sekali! Dosen bakal langsung ngasih surat peringatan dan ancaman gagal semester kalau bolos sekali lagi.',
  },

  // 5. Final Project Alert (Tugas Akhir aktif & belum 85%)
  {
    id: 'adv-final-project-1',
    category: 'final_project',
    pose: 'semangat',
    title: 'Fokus Skripsi / TA!',
    text: 'Tugas Akhir sudah masuk meja belajar! Ingat Aturan 85%, begitu progres tembus 85% kamu bisa kumpul nekat kalau waktu mepet.',
  },
  {
    id: 'adv-final-project-2',
    category: 'final_project',
    pose: 'menjelaskan',
    title: 'Cicil Tugas Akhir',
    text: 'Beban mental Tugas Akhir itu 4 poin. Kalau meja belajarmu kepenuhan tugas kecil lain, kepalamu bakal gampang pening!',
  },

  // 6. Reroll Empty (Reroll = 0)
  {
    id: 'adv-reroll-empty-1',
    category: 'reroll_empty',
    pose: 'berpikir',
    title: 'Ide Belajar Terkunci',
    text: 'Kuota cari ide lain hari ini sudah habis. Maksimalkan kartu di tanganmu atau gunakan tombol Istirahat Sejenak jika terdesak.',
  },

  // 7. Night Phase (Babak Malam)
  {
    id: 'adv-night-1',
    category: 'night',
    pose: 'menjelaskan',
    title: 'Waspada Babak Malam',
    text: 'Malam hari godaan prokrastinasi makin kencang. Pastikan kamu nggak tidur larut kalau besok pagi ada jadwal kuliah penting.',
  },

  // 8. Steady / Normal
  {
    id: 'adv-steady-1',
    category: 'steady',
    pose: 'percaya_diri',
    title: 'Ritme Belajar Pas!',
    text: 'Kondisi fisik dan mentalmu seimbang. Cicil tugas di meja satu per satu dan jangan lupa perhatikan target pemahaman matkul.',
  },
  {
    id: 'adv-steady-2',
    category: 'steady',
    pose: 'semangat',
    title: 'Tetap Konsisten!',
    text: 'Bagus banget! Kunci lulus dengan predikat memuaskan itu bukan kebut semalam, tapi ritme harian yang terjaga.',
  },
];
