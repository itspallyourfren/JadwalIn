// src/data/patchNotesData.ts - Static Patch Notes & Character Spotlight Data for Campus Bulletin (Warta Kampus v2.0)

export interface CardPatchNote {
  name: string;
  type: 'BUFF' | 'ADJUST' | 'REWORK';
  param: string;
  before: string;
  after: string;
  reason: string;
}

export const CARD_PATCH_NOTES: CardPatchNote[] = [
  {
    name: 'Pomodoro Technique',
    type: 'BUFF',
    param: 'Bonus Pemahaman Materi',
    before: '+14%',
    after: '+15%',
    reason: 'Pembulatan naik agar efisien di mata kuliah SKS tinggi (minimal +1 poin).',
  },
  {
    name: 'Temptation Bundling',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Tinggi (Biasa)',
    reason: 'Lebih mudah didapatkan di awal semester untuk membantu kestabilan mood dan semangat belajar.',
  },
  {
    name: 'The Zeigarnik Effect',
    type: 'BUFF',
    param: 'Lonjakan Pemahaman & Kelangkaan',
    before: '+16 Poin (Langka)',
    after: '+20 Poin (Biasa)',
    reason: 'Mencegah kebuntuan di awal semester saat materi masih di bawah 30 poin, serta lebih sering muncul.',
  },
  {
    name: 'Seinfeld Strategy',
    type: 'ADJUST',
    param: 'Rantai Beruntun & Jaminan Tarik',
    before: 'Ke-1: +8, Ke-2: +18, Ke-3: +24 (Epik)',
    after: '8 + (n × 2) poin beruntun (Langka)',
    reason: 'Formula disederhanakan dan kartu dijamin 100% muncul di tangan jika streak rantai aktif.',
  },
  {
    name: 'The 85% Rule',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Rendah (Epik)',
    reason: 'Dinaikkan ke tier Epik karena potensi kumpul nekat tugas akhir sangat krusial.',
  },
  {
    name: 'Ulysses Pact',
    type: 'BUFF',
    param: 'Pengali Progres Malam',
    before: '2.0x (+100%) (Langka)',
    after: '2.5x (+150%) (Epik)',
    reason: 'Mengimbangi biaya tinggi 6⚡, 4 Stres, dan syarat khusus babak malam.',
  },
  {
    name: 'The 10-Minute Rule',
    type: 'BUFF',
    param: 'Syarat Pemicu & Hadiah',
    before: 'Joy > 5 (+15% / +10%) (Epik)',
    after: 'Joy > 3 (+30 Progres / +25 Pemahaman) (Langka)',
    reason: 'Syarat dipermudah dan efek diubah ke poin flat agar lonjakannya instan terasa.',
  },
  {
    name: 'Eat That Frog!',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Rendah (Epik)',
    reason: 'Disesuaikan ke tier Epik sebagai penyelesai tugas besar di pagi hari.',
  },
  {
    name: 'Prinsip Pareto (80/20)',
    type: 'BUFF',
    param: 'Cap Maksimal Materi Inti',
    before: 'Maksimal +12 Poin',
    after: 'Maksimal +25 Poin',
    reason: 'Memberi imbalan besar saat fokus mendalami mata kuliah materi inti.',
  },
  {
    name: 'The 1-3-5 Rule',
    type: 'BUFF',
    param: 'Suntikan Tugas Lain & Istirahat',
    before: '+3 ke 1 tugas, rehat 2x',
    after: '+7 ke 2 tugas, Energi rehat 2x',
    reason: 'Memperkuat efisiensi prioritas pagi hari ke tugas-tugas aktif di meja.',
  },
  {
    name: 'Time Blocking',
    type: 'ADJUST',
    param: 'Efek Progres & Penalti Rehat',
    before: 'Progres +35%, Rehat -50% (Paripurna)',
    after: 'Progres +25%, Rehat -25% (Langka)',
    reason: 'Penalti pemulihan istirahat diperingan agar tidak menjebak pemain dalam spiral kelelahan.',
  },
  {
    name: 'WOOP Framework',
    type: 'ADJUST',
    param: 'Durasi Kunci Batas Stres',
    before: '3 Babak',
    after: '2 Babak',
    reason: 'Menyeimbangkan durasi kebal stres agar fase tantangan tetap berbobot.',
  },
  {
    name: 'Premortem Analysis',
    type: 'BUFF',
    param: 'Pengali Belajar saat Stres 9',
    before: '1.5x (+50%)',
    after: '1.75x (+75%)',
    reason: 'Strategi taruhan risiko tinggi di ambang batas burnout mendapat imbalan belajar masif.',
  },
  {
    name: 'Metode Feynman',
    type: 'BUFF',
    param: 'Bonus Poin Pemahaman',
    before: '+20% (3 Babak)',
    after: '+25% (3 Babak)',
    reason: 'Penguatan pemahaman materi secara konsisten di seluruh aktivitas belajar.',
  },
  {
    name: 'Active Recall & Flashcard',
    type: 'BUFF',
    param: 'Bonus Pemahaman Mandiri',
    before: '+12% (Biasa)',
    after: '+17% (Langka)',
    reason: 'Uji ingatan mandiri kini memberikan lonjakan pemahaman yang jauh lebih solid.',
  },
  {
    name: 'SQ3R Method',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Rendah (Epik)',
    after: 'Sedang (Langka)',
    reason: 'Dipindahkan ke tier Langka agar lebih sering muncul saat pemain menyusun strategi bacaan.',
  },
  {
    name: 'The Blurting Method',
    type: 'BUFF',
    param: 'Suntikan Progres per Pemahaman',
    before: '+2 Kemajuan per 1 Pemahaman',
    after: '+4 Kemajuan per 1 Pemahaman',
    reason: 'Setiap penyerapan materi kuliah melipatgandakan progres seluruh tugas aktif di meja.',
  },
  {
    name: 'Interleaving Method',
    type: 'BUFF',
    param: 'Bonus Pergantian Mata Kuliah',
    before: '+50% Pemahaman & +4 Progres',
    after: '+15 Pemahaman & +10 Progres (+5 tiap ganti)',
    reason: 'Belajar silang antar-matkul kini memberi bonus bertingkat yang terus membesar.',
  },
  {
    name: 'Leitner System',
    type: 'BUFF',
    param: 'Skala Kotak Hafalan Bertingkat',
    before: 'Kotak 1: +8, Kotak 2: +12, Kotak 3: +16',
    after: 'Kotak 1: +10, Kotak 2: +15, Kotak 3: +20',
    reason: 'Penguasaan hafalan materi jangka panjang menerima peningkatan nilai poin di tiap kotak.',
  },
  {
    name: 'Mind Mapping',
    type: 'ADJUST',
    param: 'Kelangkaan Kartu',
    before: 'Sedang (Langka)',
    after: 'Tinggi (Biasa)',
    reason: 'Mempermudah pemain pemula mendapatkan kartu pemetaan materi sejak chapter awal.',
  },
  {
    name: 'Dual Coding',
    type: 'BUFF',
    param: 'Salinan Pemahaman ke Matkul Lain',
    before: 'Salin +6 Pemahaman',
    after: 'Salin +10 Pemahaman',
    reason: 'Paduan visual dan teks menyebarkan pemahaman lebih banyak ke matkul lain secara acak.',
  },
  {
    name: 'Sistem Kebut Semalam (SKS)',
    type: 'REWORK',
    param: 'Waktu & Mekanik Eksekusi',
    before: 'Khusus Malam & Tugas Akhir',
    after: 'Bebas Babak, kumpul otomatis/paksa, jaminan Hari 16',
    reason: 'Menjadi kartu pamungkas yang pasti muncul di hari ke-16 untuk menuntaskan sisa beban kuliah.',
  },
  {
    name: 'Matriks Eisenhower',
    type: 'BUFF',
    param: 'Bonus Pasif Pengerjaan Tugas',
    before: 'Flat +4 (3 Babak)',
    after: 'Flat +8 (3 Babak)',
    reason: 'Pengerjaan tugas di 3 babak ke depan menerima suntikan progres ganda.',
  },
  {
    name: 'Structured Procrastination',
    type: 'BUFF',
    param: 'Cicilan Tugas Tambahan',
    before: '+12% ke 2 tugas meja (Langka)',
    after: 'Flat +15 ke 2 tugas acak (meja/laci, Epik)',
    reason: 'Cicilan tugas kini menembus tugas yang tersimpan di dalam Laci Tugas tanpa perlu ditaruh di meja.',
  },
  {
    name: 'Action Method Sprint',
    type: 'BUFF',
    param: 'Syarat Energi & Lonjakan Kilat',
    before: 'Energi > 7 (Bonus +8)',
    after: 'Energi ≥ 8 (Bonus +10, Total +21)',
    reason: 'Menghargai stamina optimal untuk lonjakan progres instan dalam menyelesaikan tugas mendesak.',
  },
  {
    name: 'Ivy Lee Method',
    type: 'BUFF',
    param: 'Suntikan Tugas Malam',
    before: '+6 Kemajuan (Langka)',
    after: '+10 Kemajuan (Epik)',
    reason: 'Perencanaan 6 prioritas malam memberi bekal tugas yang lebih mantap untuk pagi berikutnya.',
  },
  {
    name: 'Flow State Sprint',
    type: 'BUFF',
    param: 'Syarat Stres, Progres, & Kunci',
    before: 'Stres < 6, +6 Progres, Kunci 1 Babak',
    after: 'Stres < 4, +10 Progres, Kunci 2 Babak',
    reason: 'Peningkatan imersi fokus konsentrasi tinggi tanpa penambahan stres selama 2 babak penuh.',
  },
  {
    name: 'Kanban Focus',
    type: 'BUFF',
    param: 'Pengali Tugas Aktif di Meja',
    before: '4x per tugas aktif',
    after: '6x per tugas aktif (1: +6, 2: +12, 3: +18)',
    reason: 'Mengapresiasi pemain yang berani mengelola banyak tugas aktif sekaligus di atas meja belajar.',
  },
  {
    name: 'Rubber Duck Debugging',
    type: 'BUFF',
    param: 'Biaya & Kombo Masuk Kuliah',
    before: 'Biaya 4⚡, Pemahaman 2x (Langka)',
    after: 'Biaya 0⚡ (GRATIS), Pemahaman 2x, +2⚡, -3 Stres, +2 Joy (Epik)',
    reason: 'Sangat memuaskan jika dimainkan sehabis jam perkuliahan atau belajar intensif.',
  },
  {
    name: 'Biological Prime Time',
    type: 'BUFF',
    param: 'Skala Nilai Ritme Tubuh',
    before: 'Nilai kecil (+2 Joy, +6 Progres) (Langka)',
    after: 'Pagi +5J/+15U, Siang +15P/+20U, Sore +6⚡/-4S, Malam -10S/-5J/+6⚡ (Epik)',
    reason: 'Lonjakan angka masif mengikuti ritme jam biologis alami tubuh mahasiswa sepanjang hari.',
  },
  {
    name: 'Hukum Parkinson',
    type: 'BUFF',
    param: 'Syarat Deadline & Lonjakan Panik',
    before: 'Sisa ≤ 1 Hari (Bonus +10) (Langka)',
    after: 'Sisa ≤ 2 Hari (Bonus +12, Total +26) (Epik)',
    reason: 'Jendela aktivasi diperlonggar hingga 8 babak untuk eksekusi tugas mepet deadline.',
  },
  {
    name: 'Habit Stacking',
    type: 'BUFF',
    param: 'Akumulasi Cicilan per Penggunaan',
    before: 'Bonus +4 / stack (Langka)',
    after: 'Bonus +6 / stack (+6 di ke-2, +12 di ke-3, +18 di ke-4) (Epik)',
    reason: 'Peningkatan nilai eksponensial bagi pemain yang konsisten mempertahankan kebiasaan belajar.',
  },
];

export interface ExpertSpotlight {
  name: string;
  major: string;
  gimmick: string;
  desc: string;
  badgeBg: string;
  badgeText: string;
}

export const EXPERT_SPOTLIGHTS: ExpertSpotlight[] = [
  {
    name: 'Bhumi',
    major: 'S1 Psikologi',
    gimmick: 'Cadangan Energi Adaptif',
    desc: 'Menyimpan kelebihan energi rehat ke dalam tabung cadangan untuk meredam biaya kartu berat.',
    badgeBg: 'bg-[#EFF6FF] border-[#93C5FD]',
    badgeText: 'text-[#1D4ED8]',
  },
  {
    name: 'Mahika',
    major: 'S1 Kedokteran',
    gimmick: 'Ritme Triage & Code Blue',
    desc: 'Tugas berantai dengan prasyarat klinis ketat serta kondisi darurat Code Blue saat stres memuncak.',
    badgeBg: 'bg-[#FEF2F2] border-[#FCA5A5]',
    badgeText: 'text-[#B91C1C]',
  },
  {
    name: 'Rendra',
    major: 'S1 Ilmu Hukum',
    gimmick: "The Devil's Court",
    desc: 'Sidang malam hari dengan taruhan kartu Tarot yang menggandakan imbalan atau memberi penalti.',
    badgeBg: 'bg-[#F3E8FF] border-[#D8B4FE]',
    badgeText: 'text-[#6B21A8]',
  },
  {
    name: 'Rasheed',
    major: 'S1 Teknik Robotika',
    gimmick: 'AI Otonom & Sudoku 4×4',
    desc: 'Asisten AI otomatis mencicil tugas, namun jika sistem crash wajib di-debug lewat mini-game Sudoku.',
    badgeBg: 'bg-[#E0F2FE] border-[#7DD3FC]',
    badgeText: 'text-[#0369A1]',
  },
  {
    name: 'Nindya',
    major: 'S1 Arsitektur',
    gimmick: 'Studio Charrette & Kunci Skala',
    desc: 'Wajib menuntaskan 4 maket skala kecil sebelum maket skala besar terbuka di meja gambar.',
    badgeBg: 'bg-[#FEF3C7] border-[#FCD34D]',
    badgeText: 'text-[#B45309]',
  },
  {
    name: 'Pia',
    major: 'S1 Kimia Murni',
    gimmick: 'Sintesis Trifecta 3 Reagen',
    desc: 'Meracik kombinasi 3 reagen laboratorium di awal chapter untuk menciptakan efek katalis belajar.',
    badgeBg: 'bg-[#DCFCE7] border-[#86EFAC]',
    badgeText: 'text-[#166534]',
  },
];

export type V21CardGroup = 'RECOVERY' | 'COGNITIVE' | 'EXEC_SOCIAL' | 'FALLACY';

export interface V21NewCardNote {
  name: string;
  group: V21CardGroup;
  categoryLabel: string;
  time: string;
  tierLabel: string;
  statsSummary: string;
  desc: string;
}

export const V21_NEW_CARDS: V21NewCardNote[] = [
  {
    name: 'Sleep Consolidation',
    group: 'RECOVERY',
    categoryLabel: 'Kesehatan & Pemulihan',
    time: 'Malam',
    tierLabel: 'Paripurna',
    statsSummary: '+3⚡ · +1 Joy · -3 Stres',
    desc: 'Mengunci Beban Mental di meja jadi 1 seharian besok, menghapus Sleep Debt, dan memberi suntikan Pemahaman pagi sesuai sesi belajar hari ini (1x per Bab).',
  },
  {
    name: 'Power Nap (NSDR)',
    group: 'RECOVERY',
    categoryLabel: 'Kesehatan & Pemulihan',
    time: 'Siang',
    tierLabel: 'Langka',
    statsSummary: '+4⚡ · -2 Stres · +2 Pemahaman',
    desc: 'Tidur siang singkat yang menyegarkan kepala dan memperkuat penyerapan Pemahaman pada aksi belajar berikutnya.',
  },
  {
    name: 'Exercise Snack',
    group: 'RECOVERY',
    categoryLabel: 'Kesehatan & Pemulihan',
    time: 'Bebas',
    tierLabel: 'Biasa',
    statsSummary: '-1⚡ · +2 Joy · -3 Stres · +1 Pemahaman',
    desc: 'Peregangan singkat di sela belajar yang menambah +1 kartu di tangan pada babak berikutnya dan meningkatkan Progres aksi pertama.',
  },
  {
    name: 'Nature Break',
    group: 'RECOVERY',
    categoryLabel: 'Kesehatan & Pemulihan',
    time: 'Bebas',
    tierLabel: 'Biasa',
    statsSummary: '+1⚡ · +3 Joy · -3 Stres',
    desc: 'Menghirup udara segar taman kampus untuk mendapat 1 Cari Ide Lain gratis di babak berikutnya (bonus ekstra jika habis belajar).',
  },
  {
    name: 'Incubation Walk',
    group: 'RECOVERY',
    categoryLabel: 'Kesehatan & Pemulihan',
    time: 'Sore',
    tierLabel: 'Epik',
    statsSummary: '-2⚡ · +2 Joy · -2 Stres · +6 Pem / +25 Prog',
    desc: 'Jalan sore membiarkan alam bawah sadar mengurai kebuntuan tugas menengah-besar; peluang ide cemerlang melonjak sehabis istirahat.',
  },
  {
    name: 'Peer Teaching',
    group: 'EXEC_SOCIAL',
    categoryLabel: 'Belajar Bersama & Bantuan',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-5⚡ · +2 Joy · +2 Stres · +12 Pem · +5 Prog',
    desc: 'Mengajari teman sekelas; jika baru saja mempelajari matkul yang sama, perolehan Pemahaman melonjak 1,5x lipat.',
  },
  {
    name: 'Study Group',
    group: 'EXEC_SOCIAL',
    categoryLabel: 'Belajar Bersama & Bantuan',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-4⚡ · +3 Joy · -1 Stres · +7 Pem · +12 Prog',
    desc: 'Kerja kelompok yang memajukan tugas pilihanmu sekaligus mencicil 1 tugas matkul lain di meja (hati-hati terdistraksi ngobrol!).',
  },
  {
    name: 'Office Hours',
    group: 'EXEC_SOCIAL',
    categoryLabel: 'Belajar Bersama & Bantuan',
    time: 'Siang',
    tierLabel: 'Langka',
    statsSummary: '-3⚡ · +1 Joy · -2 Stres · +5 Pem · +6 Prog',
    desc: 'Konsultasi langsung ke ruang dosen di siang hari; menjamin 1 kartu Kognitif/Metakognisi di babak berikutnya dan membuka kombo Deliberate Practice.',
  },
  {
    name: 'If-Then Plan',
    group: 'EXEC_SOCIAL',
    categoryLabel: 'Strategi Eksekusi & Fokus',
    time: 'Pagi',
    tierLabel: 'Epik',
    statsSummary: '-2⚡ · -1 Stres · +4 Progres (+12 saat janji tuntas)',
    desc: 'Menetapkan 1 komitmen pagi hari (mis. langsung nugas sehabis kuliah); begitu janji terpenuhi dalam 2 hari, tugas otomatis maju pesat.',
  },
  {
    name: 'Environment Design',
    group: 'EXEC_SOCIAL',
    categoryLabel: 'Strategi Eksekusi & Fokus',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-2⚡ · +1 Joy · -1 Stres (3 Babak)',
    desc: 'Merapikan meja belajar dan menjauhkan ponsel; selama 3 babak ke depan semua kartu belajar mendapat tambahan Progres dan potongan Stres.',
  },
  {
    name: 'Freewriting Sprint',
    group: 'EXEC_SOCIAL',
    categoryLabel: 'Strategi Eksekusi & Fokus',
    time: 'Bebas',
    tierLabel: 'Biasa',
    statsSummary: '-4⚡ · +1 Joy · -2 Stres · +14 Progres',
    desc: 'Menulis draf kasar tanpa sensor untuk memecah kebuntuan halaman kosong; Progres meningkat 1,5x lipat jika tugas masih 0%.',
  },
  {
    name: 'Self-Compassion Break',
    group: 'RECOVERY',
    categoryLabel: 'Regulasi Diri & Psikologi',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '+1⚡ · +2 Joy · -5 Stres',
    desc: 'Berdamai dengan diri sendiri saat kewalahan; meredakan Stres secara drastis dan menghapus 1 Beban Pikiran (Task Freeze, Stres Tinggi, atau Sleep Debt).',
  },
  {
    name: 'Error Log',
    group: 'COGNITIVE',
    categoryLabel: 'Metakognisi & Refleksi',
    time: 'Bebas',
    tierLabel: 'Langka',
    statsSummary: '-3⚡ · -1 Joy · +4 Pemahaman · +3 Progres',
    desc: 'Membedah letak kesalahan secara mendalam; mempersempit tangan babak berikutnya menjadi fokus tunggal dengan lonjakan Pemahaman 1,5x.',
  },
  {
    name: 'Practice Test',
    group: 'COGNITIVE',
    categoryLabel: 'Metakognisi & Refleksi',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-5⚡ · -2 Joy · +2 Stres · Pilih Tingkat Soal',
    desc: 'Simulasi ujian mandiri dengan pilihan tingkat soal Mudah, Sedang, atau Sulit; peluang lulus semakin tinggi seiring Pemahaman matkulmu.',
  },
  {
    name: 'Judgment of Learning',
    group: 'COGNITIVE',
    categoryLabel: 'Metakognisi & Refleksi',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-3⚡ · +1 Stres · Tebak Penguasaan Materi',
    desc: 'Menguji kepekaan metakognisi dengan menebak tingkat pemahamanmu (Sudah Yakin, Masih Ragu, Belum Paham) untuk panen Pemahaman & Cari Ide Lain gratis.',
  },
  {
    name: 'Elaborative Interrogation',
    group: 'COGNITIVE',
    categoryLabel: 'Metode Belajar Kognitif',
    time: 'Bebas',
    tierLabel: 'Langka',
    statsSummary: '-4⚡ · -2 Joy · +2 Stres · +7 s.d. +14 Pemahaman',
    desc: 'Menggali alasan di balik konsep kuliah lewat 3 pilihan pertanyaan kritis untuk menyerap pemahaman mendalam.',
  },
  {
    name: 'Cornell Notes',
    group: 'COGNITIVE',
    categoryLabel: 'Metode Belajar Kognitif',
    time: 'Bebas',
    tierLabel: 'Langka',
    statsSummary: '-4⚡ · -1 Joy · +1 Stres · +7 Pem · +8 Prog',
    desc: 'Mencatat terstruktur dengan kolom kata kunci dan ringkasan; menjamin 1 kartu belajar dari tumpukan buangan kembali ke tanganmu di babak berikutnya.',
  },
  {
    name: 'Spaced Echo',
    group: 'COGNITIVE',
    categoryLabel: 'Metode Belajar Kognitif',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-3⚡ · -1 Joy · +1 Stres · +9 Pem (+3 tiap kembali)',
    desc: 'Kartu gema belajar berjarak yang kembali ke tangan setiap pagi berikutnya dengan poin Pemahaman yang terus membesar hingga 3 kali.',
  },
  {
    name: 'Desirable Difficulty',
    group: 'COGNITIVE',
    categoryLabel: 'Metode Belajar Kognitif',
    time: 'Bebas',
    tierLabel: 'Epik',
    statsSummary: '-6⚡ · -3 Joy · +3 Stres · Zona Pas +18 Pemahaman',
    desc: 'Menantang otak pada mata kuliah yang berada di zona penguasaan menantang (20%–70%) untuk lonjakan Pemahaman masif.',
  },
  {
    name: 'Deliberate Practice',
    group: 'COGNITIVE',
    categoryLabel: 'Metode Belajar Kognitif',
    time: 'Bebas',
    tierLabel: 'Paripurna',
    statsSummary: '-8⚡ · -4 Joy · +4 Stres · +22 Pem · +10 Prog',
    desc: 'Latihan terfokus tingkat tinggi (syarat Pemahaman ≥ 60%); bersinergi dengan Office Hours untuk mengaktifkan efek permanen Jam Terbang.',
  },
  {
    name: 'Ad Hominem (Menyerang Pribadi)',
    group: 'FALLACY',
    categoryLabel: 'Logical Fallacy (Pasif di Tangan)',
    time: 'Pasif',
    tierLabel: 'Beban Pikiran',
    statsSummary: 'Pasif di Tangan: Stres Kartu Belajar +2',
    desc: 'Menyalahkan sifat dosen sebagai alasan malas mengerjakan tugas; membuat saraf makin tegang setiap kali kamu belajar di babak ini.',
  },
  {
    name: 'Straw Man (Mendistorsi Masalah)',
    group: 'FALLACY',
    categoryLabel: 'Logical Fallacy (Pasif di Tangan)',
    time: 'Pasif',
    tierLabel: 'Beban Pikiran',
    statsSummary: 'Pasif di Tangan: Poin Pemahaman Jadi 0',
    desc: 'Menganggap tugas kuliah cuma akal-akalan tanpa guna sehingga dikerjakan asal jadi tanpa ada ilmu yang terserap di kepala.',
  },
  {
    name: 'Survivorship Bias (Bias Kesintasan)',
    group: 'FALLACY',
    categoryLabel: 'Logical Fallacy (Pasif di Tangan)',
    time: 'Pasif',
    tierLabel: 'Beban Pikiran',
    statsSummary: 'Pasif di Tangan: Progres Tugas Dipotong 50%',
    desc: 'Meniru segelintir orang yang beruntung lulus meski menunda-nunda, sehingga kualitas cicilan tugasmu melambat drastis.',
  },
  {
    name: 'Appeal to Authority (Menelan Mentah)',
    group: 'FALLACY',
    categoryLabel: 'Logical Fallacy (Pasif di Tangan)',
    time: 'Pasif',
    tierLabel: 'Beban Pikiran',
    statsSummary: 'Pasif di Tangan: Biaya Energi Kartu +2⚡',
    desc: 'Menelan mentah-mentah kata senior tanpa mengecek silabus dosen, membuatmu bekerja dua kali lebih boros energi.',
  },
  {
    name: 'False Dilemma (Dilema Hitam-Putih)',
    group: 'FALLACY',
    categoryLabel: 'Logical Fallacy (Pasif di Tangan)',
    time: 'Pasif',
    tierLabel: 'Beban Pikiran',
    statsSummary: 'Pasif di Tangan: Joy Anjlok -2 Saat Belajar',
    desc: 'Berpikir ekstrem antara sempurna hari ini atau gagal total selamanya, melenyapkan rasa bahagia setiap kali mencoba belajar.',
  },
];

export const MOBILE_SHOWCASE_FEATURES = [
  {
    title: '1-Tap Card Throw (Sekali Sentuh)',
    badge: 'KONTROL RESPONSIF',
    desc: 'Tidak perlu drag-and-drop yang rumit di layar kecil. Cukup ketuk kartu teknik belajar untuk melihat inspektor, lalu ketuk tombol eksekusi untuk langsung melempar kartu ke meja belajar!',
    tip: 'Mendukung pembatalan pilihan kartu cukup dengan mengetuk area kosong.',
  },
  {
    title: 'Kanvas 16:9 Otomatis & Anti-Gepeng',
    badge: 'PROPORSI PRESISI',
    desc: 'Seluruh tata letak meja belajar, papan tugas aktif, dan laci akademik terkunci secara proporsional di mode landscape ponsel maupun tablet tanpa ada teks yang terpotong.',
    tip: 'Gunakan fitur Layar Penuh (Fullscreen) di menu Pengaturan untuk pengalaman maksimal.',
  },
  {
    title: 'Mode Hemat Kuota & Penyimpanan Lokal',
    badge: 'RINGAN & CEPAT',
    desc: 'Seluruh ilustrasi kartu dan aset kampus telah dikompresi ke format WebP ringan. Progres semester otomatis tersimpan di perangkatmu setiap pergantian babak.',
    tip: 'Aman dimainkan sembari menunggu dosen masuk kelas atau di kereta komuter.',
  },
] as const;

export interface AchievementBulletinHighlight {
  tier: 'Perunggu' | 'Perak' | 'Emas' | 'Paripurna';
  count: number;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  title: string;
  desc: string;
  examples: string[];
}

export const ACHIEVEMENT_BULLETIN_HIGHLIGHTS: AchievementBulletinHighlight[] = [
  {
    tier: 'Perunggu',
    count: 38,
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#B45309]',
    badgeBorder: 'border-[#FCD34D]',
    title: 'Langkah Awal & Fondasi Belajar',
    desc: 'Diberikan saat kamu mulai membentuk kebiasaan belajar sehat: mencoba teknik baru, mencicil tugas sebelum malam, dan istirahat tepat waktu.',
    examples: ['Langkah Pertama di Kampus', 'Mencicil Sebelum Panik', 'Rehat Sejenak'],
  },
  {
    tier: 'Perak',
    count: 52,
    badgeBg: 'bg-[#F1F5F9]',
    badgeText: 'text-[#475569]',
    badgeBorder: 'border-[#CBD5E1]',
    title: 'Konsistensi & Manajemen Waktu',
    desc: 'Apresiasi bagi yang berhasil mengikat komitmen: memadukan kombo teknik belajar, menjaga semangat (Joy) tetap stabil, dan bebas prokrastinasi.',
    examples: ['Ahli Ritme Belajar', 'Komitmen Ditepati', 'Tangkas Atasi Distraksi'],
  },
  {
    tier: 'Emas',
    count: 44,
    badgeBg: 'bg-[#FEF9C3]',
    badgeText: 'text-[#854D0E]',
    badgeBorder: 'border-[#FACC15]',
    title: 'Ketahanan Mental & Prestasi Unggul',
    desc: 'Gelar kehormatan akademik tinggi: IPK 4.00 bulat, presensi sempurna tanpa bolos, serta ketahanan mental keluar dari zona stres tinggi.',
    examples: ['Transkrip Idaman (IPK 4.00)', 'Presensi Paripurna', 'Lolos dari Jurang Burnout'],
  },
  {
    tier: 'Paripurna',
    count: 24,
    badgeBg: 'bg-[#F3E8FF]',
    badgeText: 'text-[#6B21A8]',
    badgeBorder: 'border-[#D8B4FE]',
    title: 'Legenda Kampus & Aksi 12 Mahasiswa',
    desc: 'Tantangan puncak mahasiswa mahir: Mahika keluar dari Code Blue, Rendra menang di sidang The Court, Rasheed tuntaskan Sudoku, dan 10 Ending tamat.',
    examples: ['Bintang Meja Hijau', 'Dokter Tanggap Darurat', 'Penemu Algoritma', 'Sejarawan Kampus'],
  },
];

export interface AchievementSampleItem {
  title: string;
  tier: 'Perunggu' | 'Perak' | 'Emas' | 'Paripurna';
  category: string;
  desc: string;
}

export const ACHIEVEMENT_SAMPLE_ITEMS: AchievementSampleItem[] = [
  {
    title: 'Transkrip Idaman',
    tier: 'Emas',
    category: 'Rekor Akademik',
    desc: 'Meraih IPK 4.00 bulat sempurna dengan seluruh mata kuliah semester bernilai A.',
  },
  {
    title: 'Presensi Paripurna',
    tier: 'Emas',
    category: 'Kedisiplinan',
    desc: 'Menuntaskan seluruh 16 hari kuliah tanpa pernah bolos sekalipun (0 Absen).',
  },
  {
    title: 'Dokter Tanggap Darurat',
    tier: 'Paripurna',
    category: 'Karakter Mahir',
    desc: 'Berhasil membawa Mahika keluar dari kondisi kritis Code Blue tanpa mengalami kegagalan.',
  },
  {
    title: 'Bintang Meja Hijau',
    tier: 'Paripurna',
    category: 'Karakter Mahir',
    desc: 'Menuntaskan sidang malam The Court bersama Rendra dan memenangkan seluruh putusan.',
  },
  {
    title: 'Ahli Ritme Belajar',
    tier: 'Perak',
    category: 'Masteri Teknik',
    desc: 'Memanfaatkan teknik Pomodoro minimal 5 kali dalam satu semester.',
  },
  {
    title: 'Langkah Pertama di Kampus',
    tier: 'Perunggu',
    category: 'Orientasi',
    desc: 'Memulai semester baru dan mengeksekusi kartu teknik belajar pertama di meja.',
  },
  {
    title: 'Sejarawan Kampus',
    tier: 'Paripurna',
    category: 'Eksplorasi',
    desc: 'Membuka seluruh 10 ragam catatan akhir cerita semester (Ending 1 s.d. 10).',
  },
  {
    title: 'Rehat Sejenak',
    tier: 'Perunggu',
    category: 'Kesehatan Diri',
    desc: 'Mengambil waktu istirahat sejenak saat energi menipis sebelum memaksakan belajar.',
  },
];
