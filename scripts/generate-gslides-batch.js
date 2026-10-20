// scripts/generate-gslides-batch.js
// Script to generate a complete, 25-slide presentation batch JSON for Jadwal-In!

import fs from 'fs';
import path from 'path';

const SLIDE_W = 720;
const SLIDE_H = 405;

const PALETTE = {
  darkBg: '#2C1E14',
  lightBg: '#FAF6EE',
  cardBg: '#FFFFFF',
  cardAltBg: '#F3EADF',
  placeholderBg: '#EFE7DA',
  placeholderBorder: '#A68A70',
  textDark: '#2C1E14',
  textMuted: '#6D5039',
  textLight: '#FAF6EE',
  accentGold: '#D9822B',
  accentBlue: '#1F5E89',
  accentGreen: '#2D7D46',
  accentRed: '#A62626',
  accentPurple: '#6B3074',
};

const slides = [
  // SLIDE 1: COVER
  {
    type: 'dark',
    title: 'JADWAL-IN!',
    subtitle: 'Panduan Lengkap Permainan RPG Simulasi Mahasiswa & Roguelike Deckbuilding Akademik',
    kicker: 'BUKU PETUNJUK UTAMA MAHASISWA — END TO END (A TO Z)',
    author: 'Tim Pengembang Jadwal-In! · FIP UPI Psikologi 2026',
    notes: 'Slide 1 (Cover): Pembuka presentasi. Jelaskan bahwa dokumen dan slide ini adalah panduan komprehensif dari membuka game hingga wisuda/evaluasi akhir.'
  },

  // SLIDE 2: KONSEP DASAR & PREMIS CERITA
  {
    type: 'light_2col',
    title: 'Konsep Dasar & Premis Permainan',
    subtitle: 'Simulasi Dinamika Kehidupan Mahasiswa dalam Menghadapi Deadline dan Kesehatan Mental',
    cards: [
      {
        title: 'Apa Itu Jadwal-In!?',
        body: '• Game Roguelike Deckbuilding & RPG Simulasi Akademik.\n• Pemain menjalani 1 semester penuh (16 Hari / 64 Babak).\n• Mengambil keputusan aksi, mengelola kartu teknik belajar, kuliah, dan istirahat.\n• Estetika Kertas Lembaran Mahasiswa (School Utility & Student Notebook) tanpa elemen neon/web modern.',
        color: PALETTE.cardBg
      },
      {
        title: 'Tujuan & Kondisi Kemenangan',
        body: '• Kemenangan (Victory):\n  1. Menyelesaikan Tugas Akhir (Skripsi) minimal 85% atau 100%.\n  2. Meraih IPK akhir minimal 2.00.\n• Menghindari Kekalahan Fatal:\n  1. Tidak Burnout (Stres 10 selama 3 babak).\n  2. Tidak Drop-out apatis (Joy 0 selama 4-5 babak).\n  3. Tidak terkena DO presensi (Bolos kuliah ≥ 2 kali).',
        color: PALETTE.cardAltBg
      }
    ],
    notes: 'Slide 2: Konsep dasar dan tujuan game. Tekankan pentingnya keseimbangan antara IPK tinggi dan kesehatan mental.'
  },

  // SLIDE 3: STRUKTUR SEMESTER & SIKLUS WAKTU
  {
    type: 'light_2col',
    title: 'Struktur Waktu: 16 Cycle & 4 Chapter',
    subtitle: 'Kalender Semester Terbagi Secara Berimbang ke Dalam 64 Babak Keputusan',
    cards: [
      {
        title: 'Pembagian 4 Chapter Akademik',
        body: '• Chapter 1: Orientasi (Cycle 1 s.d. 4)\n  Pondasi materi kuliah & tugas skala kecil/sedang.\n• Chapter 2: Midterm / UTS (Cycle 5 s.d. 8)\n  Ujian tengah semester, beban tugas meningkat.\n• Chapter 3: Peak / Masa Kritis (Cycle 9 s.d. 12)\n  Tugas Akhir (skripsi) mulai muncul di meja.\n• Chapter 4: Finale / UAS & Deadline (Cycle 13 s.d. 16)\n  Klimaks pengerjaan skripsi & evaluasi KHS.',
        color: PALETTE.cardBg
      },
      {
        title: '4 Babak Waktu per Hari (Cycle)',
        body: '1. Pagi (07.00 - 11.00):\n   Stamina segar, ideal untuk kartu inisiasi & kuliah pagi.\n2. Siang (11.00 - 15.00):\n   Jam kuliah utama, energi mulai menurun.\n3. Sore (15.00 - 18.00):\n   Waktu transisi, tugas kelompok, atau Power Nap.\n4. Malam (18.00 - 22.00 / Larut):\n   Pilihan: lembur tugas, Night Surge, atau Tidur Nyenyak.',
        color: PALETTE.cardAltBg
      }
    ],
    notes: 'Slide 3: Struktur waktu. Jelaskan bagaimana setiap hari memiliki 4 babak dan 1 semester diselesaikan dalam 16 hari.'
  },

  // SLIDE 4: TRANSISI MALAM & 3 ZONA BEBAN MENTAL
  {
    type: 'light_2col',
    title: 'Transisi Pergantian Hari & Beban Mental',
    subtitle: 'Pengaruh Pengelolaan Tugas Aktif Terhadap Pemulihan Fisik dan Tekanan Stres Malam',
    cards: [
      {
        title: 'Mekanisme Transisi Malam ke Pagi',
        body: '• Pemulihan Energi: +3 Energi secara alami.\n• Bonus Tidur: Jika tidur malam (Tidur Nyenyak/Nap), Energi pulih PENUH ke 10/10!\n• Pengurangan Joy Pasif: Joy berkurang -1 poin.\n• Kuota Reroll: Kuota kocok ulang direset menjadi 2x.',
        color: PALETTE.cardBg
      },
      {
        title: '3 Zona Dinamika Stres Malam Hari',
        body: '• Zona 1: Terkendali (Beban Mental ≤ 5)\n  Tugas dikelola rapi → Stres Berkurang -1.\n• Zona 2: Waspada (Beban Mental 6 - 7)\n  Ambang batas toleransi → Stres Netral (0).\n• Zona 3: Overload (Beban Mental ≥ 8)\n  Terlalu banyak tugas menumpuk → Stres Pasif +1!\n*Tips: Segera kumpulkan tugas kecil agar beban turun!',
        color: PALETTE.cardAltBg
      }
    ],
    notes: 'Slide 4: Transisi harian. Jelaskan aturan 3 Zona Beban Mental yang menjadi inti strategi bertahan hidup mahasiswa.'
  },

  // SLIDE 5: SISTEM VITALS MAHASISWA
  {
    type: 'light_3col',
    title: 'Sistem Vitals: Energi, Joy, & Stres',
    subtitle: 'Tiga Indikator Utama yang Mengatur Batasan Aksi dan Ambang Kritis Mahasiswa (Skala 0-10)',
    cards: [
      {
        title: '⚡ Energi (0 - 10)',
        body: '• Bahan bakar untuk beraksi.\n• Kartu teknik butuh 2-5⚡.\n• Jika energi habis, kartu tidak dapat dimainkan.\n• Pulihkan lewat aksi istirahat atau tidur malam.',
        color: '#FFF8E7'
      },
      {
        title: '😊 Joy (0 - 10)',
        body: '• Kebahagiaan & motivasi.\n• Joy ≥ 8: Membuka Confidence Boost (reroll grade terendah).\n• Joy = 0 (4-5 babak): Game Over (Apathy Drop-Out).',
        color: '#FDF0ED'
      },
      {
        title: '🔥 Stres (0 - 10)',
        body: '• Tekanan & kecemasan.\n• Stres ≥ 8: High Stress (efisiensi nugas turun jadi 0.75x).\n• Stres = 10 (3 babak): Game Over (Total Burnout).',
        color: '#F4EFF7'
      }
    ],
    notes: 'Slide 5: Vitals utama. Tekankan bahwa mengabaikan Joy atau membiarkan Stres 10 akan langsung berakibat fatal.'
  },

  // SLIDE 6: 6 KARAKTER MAHASISWA (PART 1)
  {
    type: 'light_3col',
    title: 'Karakter Mahasiswa (1): Raden, Nirmala, Celyn',
    subtitle: 'Profil, Jurusan, Kepribadian MBTI, dan Trait Psikologis Unik',
    cards: [
      {
        title: 'Raden (CHR-01)',
        body: '• Humas (FIKOM) · ENFJ · 20 SKS\n• Awal: 9⚡ · 6 Joy · 0 Stres\n• Trait: Social Butterfly\n• (+) Nongkrong memberi bonus +2 Joy & +7 Pemahaman acak.\n• (-) Konsumsi energi +1⚡ lebih boros saat belajar di babak Malam.',
        color: PALETTE.cardBg
      },
      {
        title: 'Nirmala (CHR-02)',
        body: '• Sastra (FIB) · INFP · 21 SKS\n• Awal: 7⚡ · 5 Joy · 1 Stres\n• Trait: Nocturnal Muse\n• (+) Babak Malam melipatgandakan progres & pemahaman 1.75x!\n• (-) Babak Pagi kartu sisa 2 dan pemulihan istirahat dipotong 50%.',
        color: PALETTE.cardBg
      },
      {
        title: 'Celyn (CHR-03)',
        body: '• DKV (FSRD) · ISFP · 22 SKS\n• Awal: 9⚡ · 5 Joy · 3 Stres\n• Trait: Perfectionist Touch\n• (+) Progres tugas bisa tembus 120% (Jaminan Nilai A Mutlak).\n• (-) Stres +1 tiap main kartu progres besar; progres skripsi -5%.',
        color: PALETTE.cardBg
      }
    ],
    notes: 'Slide 6: Karakter bagian 1. Jelaskan Raden (sosial), Nirmala (malam), dan Celyn (perfeksionis).'
  },

  // SLIDE 7: 6 KARAKTER MAHASISWA (PART 2)
  {
    type: 'light_3col',
    title: 'Karakter Mahasiswa (2): Fabian, Divan, Sheva',
    subtitle: 'Profil, Jurusan, Kepribadian MBTI, dan Trait Psikologis Unik',
    cards: [
      {
        title: 'Fabian (CHR-04)',
        body: '• Manajemen (FEB) · ENTJ · 24 SKS\n• Awal: 10⚡ · 4 Joy · 1 Stres\n• Trait: Pragmatic Hustler\n• (+) Starter deck 8 kartu (Side Hustle: kans joki A- & bonus stat).\n• (-) Jika 1 hari penuh tidak istirahat sama sekali, pagi -2 Energi.',
        color: PALETTE.cardBg
      },
      {
        title: 'Divan (CHR-05)',
        body: '• Pend. B. Inggris · ESFJ · 21 SKS\n• Awal: 8⚡ · 7 Joy · 0 Stres\n• Trait: Reflective Learner\n• (+) Pemahaman dari istirahat naik 2.5x dan semua istirahat +2⚡.\n• (-) Kartu progres murni tanpa pemahaman dipotong -15% efisiensi.',
        color: PALETTE.cardBg
      },
      {
        title: 'Sheva (CHR-06)',
        body: '• Informatika · INTJ · 23 SKS\n• Awal: 8⚡ · 5 Joy · 2 Stres\n• Trait: Deep Architect\n• (+) Saat The Zone aktif: efisiensi +30% & diskon konsumsi -2⚡.\n• (-) Nongkrong mengurangi -1⚡; tugas kecil +10% progres.',
        color: PALETTE.cardBg
      }
    ],
    notes: 'Slide 7: Karakter bagian 2. Jelaskan Fabian (hustler), Divan (reflektif), dan Sheva (arsitek analitis).'
  },

  // SLIDE 8: LAYAR MENU UTAMA (PG-01)
  {
    type: 'light_with_ss',
    title: 'Layar Menu Utama (PG-01: Main Menu)',
    subtitle: 'Titik Masuk Utama Pemain ke Dalam Pengalaman Belajar Jadwal-In!',
    explanation: '• Mulai Semester Baru: Memulai petualangan 16 hari dari pemilihan karakter.\n• Lanjut Semester: Melanjutkan simpanan aktif yang tersimpan otomatis.\n• Cara Bermain: Pilihan membaca panduan cepat atau masuk Mode Tutorial Interaktif.\n• Galeri Ending & Arsip: Memeriksa koleksi 10 kartu ending dan riwayat semester lalu.\n• Pengaturan Audio: Mengatur volume dan 4 varian preset ambience kamar kos.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Layar Menu Utama (PG-01) di Sini]',
      detail: 'Tangkapan layar halaman depan game menampilkan meja belajar kayu, buku catatan, dan 5 tombol menu utama.'
    },
    notes: 'Slide 8: Menu utama. Beri tahu audiens bahwa screenshot PG-01 dapat dipasang di kotak kanan.'
  },

  // SLIDE 9: LAYAR PEMILIHAN KARAKTER (PG-02)
  {
    type: 'light_with_ss',
    title: 'Layar Pemilihan Karakter (PG-02)',
    subtitle: 'Menentukan Gaya Bermain, Beban SKS, dan Strategi Menghadapi Semester',
    explanation: '• Pemilihan Mahasiswa: Klik salah satu dari 6 kartu avatar mahasiswa.\n• Panel Dossier: Menampilkan rincian MBTI, fakultas, dan keunggulan/kelemahan trait.\n• Inspeksi SKS: Melihat daftar mata kuliah wajib dan total beban SKS (20-24 SKS).\n• Jadwal Skripsi: Mengetahui di chapter berapa Tugas Akhir karakter akan mulai muncul.\n• Konfirmasi: Klik tombol "Pilih Karakter & Masuk Semester" untuk memulai hari pertama.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Layar Pemilihan Karakter (PG-02) di Sini]',
      detail: 'Tangkapan layar layar pemilihan 6 karakter, lembar bio dossier mahasiswa, dan daftar mata kuliah.'
    },
    notes: 'Slide 9: Layar pemilihan karakter. Jelaskan perbedaan beban SKS dan pengaruh trait terhadap gaya bermain.'
  },

  // SLIDE 10: PANGGUNG UTAMA GAMEPLAY (PG-03)
  {
    type: 'light_with_ss',
    title: 'Panggung Utama Permainan (PG-03: Gameplay)',
    subtitle: 'Tata Letak Panggung Tetap 16:9 Meja Belajar Mahasiswa Tanpa Scroll Halaman',
    explanation: '• HUD Atas: Kalender semester (Cycle & Babak), Bar Vitals (⚡, Joy, Stres), dan Beban Mental.\n• Area Tengah: Tray Kondisi aktif (The Zone/High Stress) dan Daftar Tugas Aktif dengan bar progres.\n• Area Bawah: Kipas 3 kartu tangan, Inspektur Kartu, tombol Istirahat Cepat, Reroll, dan tombol "Kerjakan!".\n• Dock Kanan: Tab Action Log, Deck Tracker, dan tombol shortcut [Tab] Transkrip KHS.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Panggung Gameplay (PG-03) di Sini]',
      detail: 'Tangkapan layar antarmuka gameplay utuh: HUD atas, tugas di tengah, kartu di bawah, dan dock kanan.'
    },
    notes: 'Slide 10: Gameplay utama. Jelaskan anatomi tata letak panggung 16:9 yang menyerupai meja belajar nyata.'
  },

  // SLIDE 11: MEKANIKA KARTU TEKNIK & SIKLUS DECK
  {
    type: 'light_2col',
    title: 'Mekanika Kartu Teknik & Siklus Deck',
    subtitle: 'Bagaimana Kartu Ditarik, Dikelola, dan Dimainkan untuk Menyelesaikan Tugas',
    cards: [
      {
        title: 'Siklus Penarikan Kartu (Deck Cycle)',
        body: '• Starter Deck: 7 kartu teknik dasar (8 untuk Fabian).\n• Draw Hand: 3 kartu ditarik setiap awal babak.\n• Reroll Kuota: 2x kocok ulang kartu tangan per hari.\n• Auto-Reshuffle: Discard pile otomatis dikocok kembali ke draw pile saat kartu habis (deterministik seeded RNG).',
        color: PALETTE.cardBg
      },
      {
        title: 'Anatomi & Efek Kartu Teknik',
        body: '• Biaya Energi: Mengurangi 2-5⚡ stamina.\n• Progres Masuk: Menambah progres tugas sasaran.\n• Poin Pemahaman: Menambah wawasan materi matkul.\n• Syarat Waktu: Pagi, Siang, Sore, Malam, atau Bebas.\n• Efek Prioritas: Mengunci nilai stat karakter dan kebal penalti di babak tersebut (mis. Temptation Bundling).',
        color: PALETTE.cardAltBg
      }
    ],
    notes: 'Slide 11: Sistem kartu teknik. Tekankan pentingnya memperhatikan syarat waktu dan biaya energi pada kartu.'
  },

  // SLIDE 12: AKSI ISTIRAHAT CEPAT (QUICK REST)
  {
    type: 'light_with_ss',
    title: 'Aksi Istirahat Cepat (Quick Rest Modal)',
    subtitle: 'Solusi Pemulihan Stamina Saat Kehabisan Energi atau Mengalami Kejenuhan Mental',
    explanation: '• Pilihan Pemulihan Utama:\n  - Power Nap: +5⚡, +2 Joy, -3 Stres (Sangat kuat di babak Siang).\n  - Tidur Nyenyak: +10⚡ (Penuh), +4 Joy, -6 Stres (Efek 1.5x di babak Malam).\n  - Nongkrong Bareng Teman: +5⚡, +6 Joy, -5 Stres (Langsung set Joy = 8 jika Joy < 5).\n  - Podcast Berwawasan: +3⚡, +3 Joy, -3 Stres, +6 Pemahaman matkul acak.\n• Waspadai Resiko Negatif:\n  - Doomscrolling: -2⚡, +4 Stres, efektivitas belajar turun 20%.\n  - Nongkrong Kemaleman: -5⚡, babak berikutnya konsumsi energi 2x lipat.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Modal Istirahat Cepat (Quick Rest) di Sini]',
      detail: 'Tangkapan layar modal istirahat cepat yang menampilkan kartu Power Nap, Nongkrong, dan Tidur Nyenyak.'
    },
    notes: 'Slide 12: Istirahat cepat. Ingatkan pemain agar tidak terjebak doomscrolling saat stres.'
  },

  // SLIDE 13: SISTEM TUGAS & SHARED COURSE POOL
  {
    type: 'light_2col',
    title: 'Sistem Tugas & Shared Course Pool',
    subtitle: 'Hubungan Antara Pengerjaan Tugas dan Pengumpulan Poin Pemahaman per Mata Kuliah',
    cards: [
      {
        title: '4 Skala Tugas & Masa Aktif (Lifespan)',
        body: '• Skala Kecil: Target 30 pt · Beban 1 · Batas 20 Babak.\n• Skala Sedang: Target 50 pt · Beban 2 · Batas 28 Babak.\n• Skala Besar: Target 75 pt · Beban 3 · Batas 40 Babak.\n• Tugas Akhir: Target 100 pt · Beban 4 · Hingga Akhir.\n*Penting: Tugas yang melewati batas waktu akan GUGUR (EXPIRED) dan bernilai E!',
        color: PALETTE.cardBg
      },
      {
        title: 'Shared Course Pool & Multiplier',
        body: '• Pemahaman Mata Kuliah (0 - 120 pt):\n  Tiap mata kuliah memiliki tabungan pemahaman bersama yang dipakai oleh semua tugas matkul tersebut.\n• Multiplier Kecepatan Nugas:\n  - Pemahaman 0-30 pt: 1.0x kecepatan dasar.\n  - Pemahaman 31-70 pt: 1.35x lebih cepat.\n  - Pemahaman 71-100 pt: 1.70x lebih cepat.\n  - Pemahaman 101-120 pt: 2.0x (Puncak Produktivitas)!',
        color: PALETTE.cardAltBg
      }
    ],
    notes: 'Slide 13: Sistem tugas dan pemahaman. Jelaskan konsep Shared Course Pool di mana rajin kuliah mempercepat nugas.'
  },

  // SLIDE 14: NORMAL SUBMIT VS THE 85% RULE
  {
    type: 'light_with_ss',
    title: 'Penyerahan Tugas: Normal vs The 85% Rule',
    subtitle: 'Strategi Mengumpulkan Tugas Tuntas 100% atau Mengambil Opsi Kompromi Cepat',
    explanation: '• Normal Submit (Progres 100%):\n  - Tugas diserahkan sempurna.\n  - Nilai huruf diundi berdasarkan pemahaman matkul di Shared Course Pool.\n  - Membuka peluang predikat nilai A dan A-.\n• The 85% Rule / Clutch Submit (Khusus Tugas Akhir):\n  - Aktif di Chapter 4 (Cycle 13-16) jika progres skripsi minimal 85%.\n  - Opsi darurat untuk menyelamatkan kelulusan saat waktu kritis.\n  - Penalti: Nilai akhir skripsi diturunkan 1 tier (misal A menjadi B+).\n  - Slogan: "Done is better than perfect!"',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Pop-up Penyerahan Tugas (Turn In) di Sini]',
      detail: 'Tangkapan layar pop-up konfirmasi pengumpulan tugas lengkap dengan tombol Submit 100% dan The 85% Rule.'
    },
    notes: 'Slide 14: Penyerahan tugas. Tekankan bahwa The 85% Rule adalah penyelamat kelulusan yang sah.'
  },

  // SLIDE 15: PERKULIAHAN & PRESENSI (PG-08)
  {
    type: 'light_with_ss',
    title: 'Perkuliahan & Presensi (PG-08: Lecture Banner)',
    subtitle: 'Menghadiri Kuliah untuk Poin Pemahaman Tinggi vs Bahaya Drop Out Presensi',
    explanation: '• Spanduk Perkuliahan (Lecture Banner):\n  - Muncul di babak tertentu mengumumkan kelas tatap muka.\n  - Menghadiri kelas mengonsumsi 2⚡ dan memberi +10 s.d. +15 poin pemahaman seketika!\n• Menimbang Pilihan Bolos Kuliah:\n  - Pemain dapat memilih bolos untuk memakai babak tersebut tidur atau mengejar deadline lain.\n• Toleransi Presensi Sangat Ketat:\n  - Kampus hanya memberi toleransi bolos MAKSIMAL 1 KALI.\n  - Bolos untuk kedua kalinya (≥ 2x bolos) langsung memicu Drop Out Presensi (END_09)!',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Spanduk Perkuliahan (PG-08) di Sini]',
      detail: 'Tangkapan layar banner perkuliahan emas di atas layar yang menampilkan info kelas dan tombol hadir/bolos.'
    },
    notes: 'Slide 15: Kuliah dan presensi. Ingatkan aturan mutlak: jangan pernah bolos kuliah lebih dari 1 kali.'
  },

  // SLIDE 16: EVENT KAMPUS & PERISAI DIRI (PG-07)
  {
    type: 'light_with_ss',
    title: 'Event Kampus Dinamis & Perisai Mental (PG-07)',
    subtitle: 'Ujian Regulasi Diri Melalui Pilihan Buta Kualitatif dan Mitigasi Distraksi',
    explanation: '• Dilema Nyata Kampus:\n  - Ajakan teman, wifi mati, godaan promo, kendala laptop, tawaran organisasi.\n• Sistem Pilihan Buta (Covert Blind Choice):\n  - Angka pasti disembunyikan; hanya menampilkan indikator kualitatif (⚡, Mood, Akademik) agar pemain memilih sesuai regulasi diri alaminya.\n• Perisai Mental Pelindung:\n  - WOOP Framework (TEK_13): Menahan lonjakan stres event maksimal menjadi +1.\n  - Premortem Analysis (TEK_14): Mencegah kehilangan stamina akibat insiden tak terduga.\n  - Flow State (TEK_29): Kebal terhadap distraksi sosial.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Modal Kejadian Kampus (PG-07) di Sini]',
      detail: 'Tangkapan layar modal event kampus dengan narasi cerita, badge ikon kualitatif, dan 2-3 tombol pilihan.'
    },
    notes: 'Slide 16: Event kampus. Jelaskan bahwa event ini melatih ketegasan mahasiswa dalam mengelola prioritas.'
  },

  // SLIDE 17: TRANSISI CHAPTER: DRAFTING & THINNING
  {
    type: 'light_with_ss',
    title: 'Transisi Chapter: Card Draft & Thinning',
    subtitle: 'Memperkuat dan Merampingkan Deck di Akhir Chapter 1, Chapter 2, dan Chapter 3',
    explanation: '• Card Drafting (PG-05):\n  - Sistem menyajikan 3 kartu teknik baru secara acak.\n  - Pemain memilih 1 kartu untuk memperkuat strategi belajar ke depan.\n  - Prioritaskan kartu yang menutup kelemahan karakter (misal kartu penurun stres atau inisiasi).\n• Deck Thinning (PG-06):\n  - Pemain dapat memilih 1 kartu yang membebani untuk dihapus permanen dari deck.\n  - Membuang kartu berbiaya tinggi membuat kartu-kartu unggulan lebih sering muncul di tangan.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Modal Card Drafting (PG-05) di Sini]',
      detail: 'Tangkapan layar modal draft kartu menampilkan 3 kartu teknik besar beserta tombol pilih kartu.'
    },
    notes: 'Slide 17: Transisi chapter. Jelaskan manfaat merampingkan deck (deck thinning) untuk efisiensi penarikan kartu.'
  },

  // SLIDE 18: SIDEBAR AKADEMIK & KHS (PG-04)
  {
    type: 'light_with_ss',
    title: 'Sidebar Akademik & Transkrip KHS (PG-04)',
    subtitle: 'Akses Cepat Meninjau Nilai Sementara, SKS, dan Progres Skripsi Kapan Saja via [Tab]',
    explanation: '• Navigasi Praktis:\n  - Tekan tombol [Tab] pada keyboard kapan saja untuk membuka/menutup laci transkrip.\n• Informasi yang Ditampilkan:\n  - Indeks Prestasi Kumulatif (IPK) sementara.\n  - Rincian seluruh mata kuliah semester ini beserta bobot SKS.\n  - Poin pemahaman materi yang telah terkumpul (0-120 pt) per mata kuliah.\n  - Estimasi nilai huruf sementara (A s.d. E).\n  - Bar pelacak progres penyelesaian Tugas Akhir (skripsi).',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Drawer Sidebar Akademik (PG-04) di Sini]',
      detail: 'Tangkapan layar drawer transkrip nilai akademik dari sisi kanan layar lengkap dengan tabel KHS.'
    },
    notes: 'Slide 18: Sidebar KHS. Ajarkan pemain untuk rutin mengecek nilai via shortcut [Tab].'
  },

  // SLIDE 19: TUTORIAL INTERAKTIF: 8 LANGKAH TOUR
  {
    type: 'light_with_ss',
    title: 'Tutorial Interaktif: Tur UI 8 Langkah',
    subtitle: 'Sorotan Terpandu Menggunakan Driver.js Bertema Lembaran Kertas Mahasiswa',
    explanation: '• 8 Langkah Pengenalan Antarmuka:\n  1. Vitals Bar (#tutorial-vitals): Bar Energi, Joy, Stres, dan Beban Mental.\n  2. Kalender Semester (#tutorial-cycle-phase): Hari 1-16 dan 4 Babak Waktu.\n  3. Tugas Aktif (#tutorial-active-tasks): Memilih tugas sasaran belajar.\n  4. Tangan Kartu (#tutorial-hand-cards): 3 kartu teknik yang ditarik.\n  5. Inspektur Kartu (#tutorial-card-inspector): Rincian biaya & efek kartu.\n  6. Aksi Cepat (#tutorial-quick-actions): Tombol Istirahat Cepat & Reroll.\n  7. Tombol Eksekusi (#tutorial-execute-button): Tombol "Kerjakan!".\n  8. Edge Dock (#tutorial-edge-dock): Deck tracker, log aksi, dan KHS [Tab].',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Popover Tur Tutorial Driver.js di Sini]',
      detail: 'Tangkapan layar salah satu langkah popover tutorial Driver.js dengan bingkai sorotan dan tombol Lanjut.'
    },
    notes: 'Slide 19: Tur tutorial. Jelaskan 8 langkah orientasi awal bagi pemain baru.'
  },

  // SLIDE 20: TUTORIAL INTERAKTIF: GUIDED DEMO
  {
    type: 'light_2col',
    title: 'Tutorial Interaktif: Praktik Siklus 1 Hari',
    subtitle: 'Simulasi Terpandu Memainkan Cycle 1 Penuh (Pagi hingga Malam) Sebelum Game Asli',
    cards: [
      {
        title: 'Misi Praktik 4 Babak Terpandu',
        body: '1. Pagi: Klik kartu Pomodoro, pilih tugas Rangkuman Jurnal, klik "Kerjakan!".\n2. Siang: Perhatikan energi yang berkurang; ambil Istirahat Cepat (Power Nap) untuk mengisi ulang stamina.\n3. Sore: Mainkan kartu belajar sekali lagi hingga tugas mencapai 100%, lalu klik "Kumpulkan!".\n4. Malam: Akhiri hari dengan istirahat malam (Tidur Nyenyak) untuk menyambut hari ke-2.',
        color: PALETTE.cardBg
      },
      {
        title: 'Sandbox Aman & Penyelesaian',
        body: '• Data Asli Aman 100%:\n  Mode tutorial berjalan di memori sandbox terpisah tanpa mengubah save game aktif pemain.\n• Tutorial Completion Modal:\n  Menampilkan ucapan selamat dan menyediakan dua opsi navigasi:\n  1. "Mulai Semester Baru" (langsung ke seleksi karakter).\n  2. "Kembali ke Menu Utama".',
        color: PALETTE.cardAltBg
      }
    ],
    notes: 'Slide 20: Guided demo cycle 1. Tekankan bahwa mode tutorial memberi pengalaman nyata tanpa risiko.'
  },

  // SLIDE 21: EVALUASI AKHIR: 6 ENDING KEMENANGAN
  {
    type: 'light_3col',
    title: 'Evaluasi Akhir: 6 Ending Kemenangan',
    subtitle: 'Predikat Kelulusan Mahasiswa Berdasarkan Capaian IPK Akhir dan Keseimbangan Batin',
    cards: [
      {
        title: 'END_01: Golden Graduate',
        body: '• Tier S (Cum Laude)\n• TA Tuntas (100%)\n• IPK ≥ 3.51 · Joy ≥ 7 · Stres ≤ 4\n• Lulus sempurna dengan tubuh bugar dan jiwa bahagia!',
        color: '#E8F5E9'
      },
      {
        title: 'END_02: Hollow Achiever',
        body: '• Tier A (Kemenangan Hampa)\n• TA Tuntas (100%) · IPK ≥ 3.51\n• Krisis batin: Joy ≤ 3 atau Stres ≥ 8\n• IPK tinggi dibayar dengan separuh jiwa yang hancur.',
        color: '#FFF8E1'
      },
      {
        title: 'END_03: Balanced Journey',
        body: '• Tier A (Harmoni Kehidupan)\n• TA Tuntas (100%)\n• IPK 3.00 - 3.50 · Joy ≥ 6 · Stres ≤ 7\n• Nilai sangat baik dengan persahabatan & hati yang utuh.',
        color: '#E0F2FE'
      }
    ],
    notes: 'Slide 21: Ending kemenangan bagian atas (END_01, END_02, END_03).'
  },

  // SLIDE 22: EVALUASI AKHIR: 4 ENDING KEKALAHAN
  {
    type: 'light_2col',
    title: 'Evaluasi Akhir: 4 Ending Kekalahan (Defeat)',
    subtitle: 'Empat Skenario Kegagalan Fatal yang Wajib Dihindari Sepanjang Semester',
    cards: [
      {
        title: 'END_07: The Total Burnout (Tier F)',
        body: '• Pemicu: Nilai Stres mencapai angka 10 selama 3 babak berturut-turut.\n• Dampak: Karakter tumbang secara medis akibat kelelahan ekstrem dan dipaksa istirahat total oleh dokter.',
        color: '#FFEBEE'
      },
      {
        title: 'END_08: The Apathy Drop-Out (Tier F)',
        body: '• Pemicu: Nilai Joy berada di angka 0 selama 4 hingga 5 babak berturut-turut.\n• Dampak: Kehilangan motivasi belajar total (mati rasa) dan membiarkan semester terlewat begitu saja.',
        color: '#F3E5F5'
      },
      {
        title: 'END_09: The Attendance Trap (Tier F)',
        body: '• Pemicu: Bolos kuliah tatap muka sebanyak 2 kali atau lebih.\n• Dampak: Nama dicoret dari daftar ujian dan mata kuliah utama gugur dengan nilai E otomatis!',
        color: '#FFF3E0'
      },
      {
        title: 'END_10: The Unfinished Semester (Tier F)',
        body: '• Pemicu: Cycle 16 berakhir namun progres Tugas Akhir masih di bawah 85%.\n• Dampak: Skripsi menggantung dan pemain harus mengulang semester depan.',
        color: '#ECEFF1'
      }
    ],
    notes: 'Slide 22: Ending kekalahan. Ingatkan pemain batas-batas kritis yang memicu game over.'
  },

  // SLIDE 23: LAYAR ENDING & CERMIN MAPS-15 (PG-11)
  {
    type: 'light_with_ss',
    title: 'Layar Ending & Cermin MAPS-15 (PG-11)',
    subtitle: 'Klimaks Evaluasi Akhir: Piagam Kelulusan, Transkrip KHS, dan Refleksi Regulasi Diri',
    explanation: '• Komponen Evaluasi di Layar Hasil Akhir:\n  1. Piagam Gelar Kelulusan: Menampilkan kartu ending, tier kelulusan, dan kutipan refleksi.\n  2. Transkrip KHS Final: Tabel resmi nilai akhir mata kuliah dan angka mutlak IPK.\n  3. Cermin Perilaku MAPS-15: Mengukur 3 dimensi (Inisiasi Tugas, Manajemen Waktu, Ketekunan Fokus) lengkap dengan bukti perilaku bermain konkret.\n  4. Kode Telemetri: Kode ringkas untuk disalin ke Google Form evaluasi pelatihan.',
    ss_box: {
      label: '[CATATAN SCREENSHOT: Masukkan Screenshot Layar Hasil Akhir (PG-11) di Sini]',
      detail: 'Tangkapan layar layar ending lengkap dengan piagam kelulusan, transkrip KHS, dan tab cermin MAPS-15.'
    },
    notes: 'Slide 23: Layar ending PG-11. Tekankan nilai edukatif dari Cermin Perilaku MAPS-15.'
  },

  // SLIDE 24: FITUR PENDUKUNG & QUALITY OF LIFE
  {
    type: 'light_3col',
    title: 'Fitur Pendukung & Quality of Life (QoL)',
    subtitle: 'Berbagai Fasilitas Tambahan untuk Kenyamanan dan Kedalaman Pengalaman Bermain',
    cards: [
      {
        title: 'Web Audio & Preset',
        body: '• Audio sintetis tanpa file eksternal berat.\n• 4 Preset Ambience:\n  1. Lo-Fi Cozy Study\n  2. Kafe Kampus Ramai\n  3. Hujan & Perpustakaan\n  4. Hening Malam Kamar Kos\n• Fitur Focus Ducking otomatis.',
        color: PALETTE.cardBg
      },
      {
        title: 'Dock & Log Pelacak',
        body: '• Action Log: Mencatat riwayat setiap aksi kartu, istirahat, dan event secara kronologis.\n• Deck Tracker: Memeriksa isi Draw Pile, Discard Pile, dan Exhaust Pile secara langsung.',
        color: PALETTE.cardBg
      },
      {
        title: 'Shortcut & Galeri',
        body: '• Tombol [Tab]: Membuka KHS.\n• Tombol [Esc]: Pause Menu.\n• Galeri Ending: Koleksi kartu 10 ending yang pernah diraih.\n• Arsip Run: Rekap riwayat semester lampau.',
        color: PALETTE.cardBg
      }
    ],
    notes: 'Slide 24: Side features. Jelaskan fitur-fitur QoL seperti preset musik ambience dan shortcut keyboard.'
  },

  // SLIDE 25: 5 GOLDEN RULES MAHASISWA
  {
    type: 'dark',
    title: '5 Golden Rules Mahasiswa Berprestasi',
    subtitle: 'Rangkuman Kunci Menaklukkan Satu Semester Penuh di Jadwal-In!',
    kicker: 'STRATEGI EMAS KELULUSAN CUM LAUDE',
    rules: [
      '1. Presensi Mutlak: Jangan pernah bolos kuliah tatap muka lebih dari 1 kali.',
      '2. Kendalikan Beban: Jaga Beban Mental selalu ≤ 6 agar tidur malam mengurangi stres.',
      '3. Tidur Berkualitas: Ambil istirahat malam agar Energi terisi penuh 10/10 setiap pagi.',
      '4. Kompromi Skripsi: Done is better than perfect! Pakai The 85% Rule jika waktu kritis.',
      '5. Rawat Jiwa: IPK 4.00 tidak ada artinya jika berakhir di ranjang rumah sakit akibat Burnout!'
    ],
    author: 'Selamat Belajar & Raih Mahakarya Paripurnamu di Jadwal-In!',
    notes: 'Slide 25 (Closing): Rangkuman 5 aturan emas. Tutup presentasi dan buka sesi tanya jawab.'
  }
];

function generateOps() {
  const ops = [];

  // Remove default elements from first slide 'p'
  ops.push({ op: 'delete-element', element: 'i0' });
  ops.push({ op: 'delete-element', element: 'i1' });

  slides.forEach((slide, index) => {
    const slideId = index === 0 ? 'p' : `SLIDE_${index}`;

    if (index > 0) {
      ops.push({ op: 'add-slide', layout: 'BLANK', id: slideId });
    }

    if (slide.type === 'dark') {
      ops.push({ op: 'set-background', slide: slideId, color: PALETTE.darkBg });

      if (slide.kicker) {
        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: slide.kicker,
          x: 40,
          y: 40,
          width: 640,
          height: 25,
          font_size: 11,
          bold: true,
          color: PALETTE.accentGold,
          font_family: 'Plus Jakarta Sans',
          alignment: 'center'
        });
      }

      ops.push({
        op: 'add-textbox',
        slide: slideId,
        text: slide.title,
        x: 40,
        y: slide.kicker ? 70 : 100,
        width: 640,
        height: 55,
        font_size: 38,
        bold: true,
        color: PALETTE.textLight,
        font_family: 'Plus Jakarta Sans',
        alignment: 'center'
      });

      ops.push({
        op: 'add-textbox',
        slide: slideId,
        text: slide.subtitle,
        x: 50,
        y: slide.kicker ? 130 : 160,
        width: 620,
        height: 40,
        font_size: 15,
        color: '#D4C3A3',
        font_family: 'Plus Jakarta Sans',
        alignment: 'center'
      });

      // Accent divider line
      ops.push({
        op: 'add-shape',
        slide: slideId,
        shape_type: 'RECTANGLE',
        x: 260,
        y: slide.kicker ? 180 : 210,
        width: 200,
        height: 3,
        background_color: PALETTE.accentGold
      });

      if (slide.rules) {
        const rulesText = slide.rules.join('\n\n');
        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: rulesText,
          x: 60,
          y: 200,
          width: 600,
          height: 140,
          font_size: 13,
          color: '#FAF6EE',
          font_family: 'Plus Jakarta Sans',
          alignment: 'center',
          line_spacing: 130
        });
      }

      if (slide.author) {
        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: slide.author,
          x: 40,
          y: 355,
          width: 640,
          height: 25,
          font_size: 12,
          color: '#A38262',
          font_family: 'Plus Jakarta Sans',
          alignment: 'center'
        });
      }
    } else {
      // Light slide header
      ops.push({ op: 'set-background', slide: slideId, color: PALETTE.lightBg });

      ops.push({
        op: 'add-textbox',
        slide: slideId,
        text: slide.title,
        x: 35,
        y: 18,
        width: 650,
        height: 34,
        font_size: 22,
        bold: true,
        color: PALETTE.textDark,
        font_family: 'Plus Jakarta Sans'
      });

      ops.push({
        op: 'add-textbox',
        slide: slideId,
        text: slide.subtitle,
        x: 35,
        y: 48,
        width: 650,
        height: 22,
        font_size: 12,
        color: PALETTE.textMuted,
        font_family: 'Plus Jakarta Sans'
      });

      // Thin separator
      ops.push({
        op: 'add-shape',
        slide: slideId,
        shape_type: 'RECTANGLE',
        x: 35,
        y: 72,
        width: 650,
        height: 2,
        background_color: '#D4C3A3'
      });

      if (slide.type === 'light_2col') {
        const cardW = 315;
        const cardH = 295;
        const cardY = 85;

        slide.cards.forEach((card, ci) => {
          const cardX = 35 + ci * 335;
          // Card background box
          ops.push({
            op: 'add-shape',
            slide: slideId,
            shape_type: 'ROUND_RECTANGLE',
            x: cardX,
            y: cardY,
            width: cardW,
            height: cardH,
            background_color: card.color || PALETTE.cardBg,
            outline_color: '#D4C3A3',
            outline_weight: 1
          });

          // Card header
          ops.push({
            op: 'add-textbox',
            slide: slideId,
            text: card.title,
            x: cardX + 12,
            y: cardY + 10,
            width: cardW - 24,
            height: 28,
            font_size: 15,
            bold: true,
            color: PALETTE.textDark,
            font_family: 'Plus Jakarta Sans'
          });

          // Card body
          ops.push({
            op: 'add-textbox',
            slide: slideId,
            text: card.body,
            x: cardX + 12,
            y: cardY + 40,
            width: cardW - 24,
            height: cardH - 50,
            font_size: 12,
            color: PALETTE.textMuted,
            font_family: 'Plus Jakarta Sans',
            line_spacing: 135
          });
        });
      } else if (slide.type === 'light_3col') {
        const cardW = 205;
        const cardH = 295;
        const cardY = 85;

        slide.cards.forEach((card, ci) => {
          const cardX = 35 + ci * 222;
          ops.push({
            op: 'add-shape',
            slide: slideId,
            shape_type: 'ROUND_RECTANGLE',
            x: cardX,
            y: cardY,
            width: cardW,
            height: cardH,
            background_color: card.color || PALETTE.cardBg,
            outline_color: '#D4C3A3',
            outline_weight: 1
          });

          ops.push({
            op: 'add-textbox',
            slide: slideId,
            text: card.title,
            x: cardX + 10,
            y: cardY + 10,
            width: cardW - 20,
            height: 26,
            font_size: 13,
            bold: true,
            color: PALETTE.textDark,
            font_family: 'Plus Jakarta Sans'
          });

          ops.push({
            op: 'add-textbox',
            slide: slideId,
            text: card.body,
            x: cardX + 10,
            y: cardY + 38,
            width: cardW - 20,
            height: cardH - 48,
            font_size: 11,
            color: PALETTE.textMuted,
            font_family: 'Plus Jakarta Sans',
            line_spacing: 130
          });
        });
      } else if (slide.type === 'light_with_ss') {
        // Left column text explanation
        const leftW = 310;
        const rightW = 325;
        const colY = 85;
        const colH = 295;

        ops.push({
          op: 'add-shape',
          slide: slideId,
          shape_type: 'ROUND_RECTANGLE',
          x: 35,
          y: colY,
          width: leftW,
          height: colH,
          background_color: PALETTE.cardBg,
          outline_color: '#D4C3A3',
          outline_weight: 1
        });

        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: 'Poin Kunci & Panduan Layar',
          x: 47,
          y: colY + 10,
          width: leftW - 24,
          height: 24,
          font_size: 14,
          bold: true,
          color: PALETTE.textDark,
          font_family: 'Plus Jakarta Sans'
        });

        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: slide.explanation,
          x: 47,
          y: colY + 38,
          width: leftW - 24,
          height: colH - 50,
          font_size: 11.5,
          color: PALETTE.textMuted,
          font_family: 'Plus Jakarta Sans',
          line_spacing: 135
        });

        // Right column: Screenshot Placeholder Box
        ops.push({
          op: 'add-shape',
          slide: slideId,
          shape_type: 'ROUND_RECTANGLE',
          x: 360,
          y: colY,
          width: rightW,
          height: colH,
          background_color: PALETTE.placeholderBg,
          outline_color: PALETTE.placeholderBorder,
          outline_weight: 2
        });

        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: '📸 TEMPAT TANGKAPAN LAYAR',
          x: 375,
          y: colY + 25,
          width: rightW - 30,
          height: 28,
          font_size: 14,
          bold: true,
          color: PALETTE.accentGold,
          font_family: 'Plus Jakarta Sans',
          alignment: 'center'
        });

        ops.push({
          op: 'add-textbox',
          slide: slideId,
          text: `${slide.ss_box.label}\n\n${slide.ss_box.detail}\n\n(Tip: Hapus kotak teks ini dan tempelkan gambar screenshot in-game)`,
          x: 375,
          y: colY + 70,
          width: rightW - 30,
          height: colH - 95,
          font_size: 12,
          color: '#5C442E',
          font_family: 'Plus Jakarta Sans',
          alignment: 'center',
          line_spacing: 140
        });
      }
    }

    if (slide.notes) {
      ops.push({ op: 'set-notes', slide: slideId, text: slide.notes });
    }
  });

  return ops;
}

const allOps = generateOps();
const outputPath = path.resolve('d:/JadwalIn/docs/slides_batch.json');
fs.writeFileSync(outputPath, JSON.stringify(allOps, null, 2), 'utf8');
console.log(`Generated ${allOps.length} operations across ${slides.length} slides.`);
console.log(`Output saved to: ${outputPath}`);
