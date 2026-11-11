// src/data/annaCompanionData.ts - Square Mascot Assets & Contextual Dialogue Data

export type AnnaCompanionPose = 'biasa' | 'celebrate' | 'hmm' | 'ngomong' | 'thumb';

export const ANNA_SQUARE_SPRITES: Record<AnnaCompanionPose, string> = {
  biasa: '/assets/char/anna_square/anna biasa.png',
  celebrate: '/assets/char/anna_square/anna celebrate.png',
  hmm: '/assets/char/anna_square/anna hmm.png',
  ngomong: '/assets/char/anna_square/anna ngomong.png',
  thumb: '/assets/char/anna_square/anna thumb.png',
};

export interface AnnaSpeechEntry {
  id: string;
  category:
    | 'burnout'
    | 'apathy'
    | 'exhausted'
    | 'attendance'
    | 'chapter_eve'
    | 'final_project'
    | 'character_tip'
    | 'steady';
  pose: AnnaCompanionPose;
  title: string;
  message: string;
}

export const ANNA_CHARACTER_TIPS: Record<string, { pose: AnnaCompanionPose; title: string; message: string }> = {
  'CHR-01': {
    pose: 'biasa',
    title: 'Tips untuk Raden',
    message: 'Sebagai Raden, kopi hitam dan kartu Pomodoro membantumu mencicil tugas sebelum stres menumpuk.',
  },
  'CHR-02': {
    pose: 'biasa',
    title: 'Tips untuk Nirmala',
    message: 'Nirmala punya ketelitian tinggi. Selesaikan tugas berurutan agar energimu tidak terpecah.',
  },
  'CHR-03': {
    pose: 'thumb',
    title: 'Tips untuk Celyn',
    message: 'Jadwal manggung Celyn padat! Jangan sampai Joy habis karena lupa rehat di sela-sela latihan.',
  },
  'CHR-04': {
    pose: 'ngomong',
    title: 'Tips untuk Fabian',
    message: 'Fokus bidikan kamera Fabian tajam. Manfaatkan kartu berbiaya ringan untuk menyelesaikan tugas cepat.',
  },
  'CHR-05': {
    pose: 'thumb',
    title: 'Tips untuk Divan',
    message: 'Adrenalin gaming Divan tinggi, tapi begadang berlebih bikin energi babak pagi jebol.',
  },
  'CHR-06': {
    pose: 'biasa',
    title: 'Tips untuk Sheva',
    message: 'Kalkulasi rumus Sheva presisi. Perhatikan target pemahaman matkul agar IPK tetap stabil di puncak.',
  },
  'CHR-07': {
    pose: 'thumb',
    title: 'Tips untuk Bhumi',
    message: 'Stamina Bhumi luar biasa kuat! Simpan cadangan tenaga untuk babak-babak praktikum lapangan.',
  },
  'CHR-08': {
    pose: 'ngomong',
    title: 'Tips untuk Mahika',
    message: 'Tuntutan kedokteran Mahika berat. Utamakan tugas darurat sebelum beban mental menekan pikiran.',
  },
  'CHR-09': {
    pose: 'hmm',
    title: 'Tips untuk Rendra',
    message: 'Intuisi kartu tarot Rendra misterius. Waspada saat malam tiba agar langkah belajarmu tidak meleset.',
  },
  'CHR-10': {
    pose: 'ngomong',
    title: 'Tips untuk Rasheed',
    message: 'Bantuan AI Rasheed sangat cepat, tapi jangan sampai model AI mengalami crash di tengah babak.',
  },
  'CHR-11': {
    pose: 'biasa',
    title: 'Tips untuk Nindya',
    message: 'Desain arsitektur Nindya butuh fokus. Selesaikan draf tugas kecil agar skala terkunci terbuka rapi.',
  },
  'CHR-12': {
    pose: 'celebrate',
    title: 'Tips untuk Pia',
    message: 'Eksperimen sintesis reagen Pia seru banget! Racik ramuan di awal chapter untuk bonus belajar optimal.',
  },
};
