// src/components/GameplayHelpTour.ts - On-Demand In-Game Button Help Tour [H] & Comprehensive Interactive Tutorial Steps
import { driver, type Driver, type DriveStep } from 'driver.js';
import 'driver.js/dist/driver.css';
import { soundManager } from './AudioPlayer';

export type TutorialModalView = 'NONE' | 'CHAR_MODAL' | 'LECTURE_PREVIEW' | 'DOSSIER';

export interface InteractiveTutorialStepDef {
  element: string;
  modalView: TutorialModalView;
  title: string;
  description: string;
  side: 'top' | 'bottom' | 'left' | 'right';
  align: 'start' | 'center' | 'end';
}

/**
 * 25-Step Comprehensive Interactive Tutorial Walkthrough (Launched from Main Menu)
 * Membedah seluruh fitur UI, membuka pop-up Karakter/Kuliah/Dossier secara nyata,
 * menjelaskan rumus perhitungan, dan mengenalkan setiap side button secara individual.
 */
export const INTERACTIVE_TUTORIAL_STEPS: InteractiveTutorialStepDef[] = [
  {
    element: '#tutorial-char-crest',
    modalView: 'NONE',
    title: '1. Identitas Karakter & Tombol Info (i)',
    description:
      'Menampilkan mahasiswa yang kamu perankan beserta jurusan dan Chapter aktif. Klik foto profil atau ikon (i) kapan saja untuk membuka pop-up berkas karakter lengkap!',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-char-modal-card',
    modalView: 'CHAR_MODAL',
    title: '2. Pop-up Karakter: Trait & Jadwal Skripsi',
    description:
      'Di pop-up ini kamu wajib mencermati 3 info kunci: (1) Trait Positif (keunggulan pasif karaktermu), (2) Trait Negatif (pantangan khusus), dan (3) Kemunculan Skripsi (hari turunnya Tugas Akhir agar kamu siap mencicil pemahaman lebih awal).',
    side: 'right',
    align: 'center',
  },
  {
    element: '#tutorial-condition-tray',
    modalView: 'NONE',
    title: '3. Baki Kondisi Aktif (Buff & Debuff)',
    description:
      'Lihat ikon "The Zone" di baki ini! Arahkan kursor ke ikon tersebut untuk melihat rincian efeknya (+4 Progres pengerjaan tugas dan hemat 1 Energi). Status penalti seperti Sleep Debt juga muncul di sini.',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-stat-energy',
    modalView: 'NONE',
    title: '4. Stat Dasar 1/3: Energi (0–10)',
    description:
      'Bahan bakar utama untuk memainkan Kartu Teknik belajar dan menghadiri kuliah (-3). Energi otomatis pulih +3 setiap pagi (atau pulih penuh 10 jika malamnya memakai kartu Tidur), atau dapat diisi kapan saja lewat tombol Istirahat Cepat (+3 Energi).',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-joy',
    modalView: 'NONE',
    title: '5. Stat Dasar 2/3: Joy (0–10) & Confidence Boost',
    description:
      'Mengukur semangat hidup mahasiswa. KAPAN HARUS TINGGI: Jika Joy > 7 saat kumpul tugas, aktif Confidence Boost (otomatis mengundi ulang 1x jika mendapat nilai terendah di rentang pemahamanmu). BAHAYA: Jika Joy = 0 selama 4 babak beruntun, kamu langsung Game Over (Total Apathy / DO)!',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-stress',
    modalView: 'NONE',
    title: '6. Stat Dasar 3/3: Stres (0–10) & Pengali Progres',
    description:
      'Tekanan mental yang memengaruhi RUMUS PROGRES KARTU: Saat Stres 0–7 pengali normal (1.0x). Saat Stres ≥ 8 (High Stress), pengali progres terpotong jadi 0.85x + risiko 25% nilai turun 1 tingkat saat kumpul tugas! Saat Stres = 10, pengali anjlok jadi 0.65x, dan jika bertahan 3 babak beruntun langsung Game Over (Burnout Total)!',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-burden',
    modalView: 'NONE',
    title: '7. Beban Mental (Batas Aman: Maks 6)',
    description:
      'Dihitung otomatis dari tugas aktif yang belum selesai: Kecil = 1, Sedang = 2, Besar = 3, Skripsi = 4 (+1 jika tugas dianggurkan 0% selama ≥ 4 babak). Jika Beban > 6, biaya energi kartu membengkak! Jika Beban ≤ 5 saat ganti hari, Stres otomatis turun -1 (sebaliknya Beban ≥ 8 menambah +1 Stres).',
    side: 'bottom',
    align: 'end',
  },
  {
    element: '#tutorial-cycle-phase',
    modalView: 'NONE',
    title: '8. Kalender 16 Hari, 4 Babak & Siklus Deck',
    description:
      '1 Semester = 16 Hari (Cycle) yang dibagi menjadi 4 Chapter. Tiap hari berjalan 4 babak: Pagi → Siang → Sore → Malam. Tiap Hari Genap (H-2, 4, 6...) kamu memilih 1 kartu baru (Draft), dan tiap Akhir Chapter (H-4, 8, 12) kamu bisa membakar 1 kartu lemah (Deck Thinning).',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-lecture-card',
    modalView: 'LECTURE_PREVIEW',
    title: '9. Momen Kuliah Wajib: Hadir vs Bolos',
    description:
      'Pada jam kuliah karaktermu, pop-up ini akan muncul! HADIRI KELAS (-3 Energi, -2 Joy, +1 Stres) langsung memberi +15 Poin Pemahaman matkul. BOLOS KULIAH memberi +2 Joy & hemat energi saat darurat deadline, TAPI toleransi bolos hanya 1x per semester — bolos ke-2 langsung Drop Out (END_09)!',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-pin-slots',
    modalView: 'NONE',
    title: '10. Meja Belajar (3 Slot Pin) & Tanda Tugas Aktif',
    description:
      'Klik kartu tugas di meja untuk menjadikannya TARGET AKTIF. TANDA TUGAS AKTIF: (1) Border emas tebal, (2) Strip emas di atas kartu, dan (3) Badge [TARGET AKTIF]! Semua kartu teknik belajar yang kamu mainkan akan diarahkan ke tugas aktif ini. Tiap tugas punya 2 bar: BAR ATAS = Poin Pemahaman (Shared 0–120 pt), BAR BAWAH = Progres Pengerjaan (wajib 100%).',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-dossier-launcher',
    modalView: 'NONE',
    title: '11. Tombol Cepat Dossier & Slot Pin Kosong',
    description:
      'Meja belajar menampung maksimal 3 tugas sematan (Pin). Untuk mengisi slot kosong (+ PIN TUGAS) atau melihat seluruh daftar mata kuliah dan tugasmu, klik tombol DOSSIER di kanan ini (Shortcut: [TAB]). Mari kita lihat isi Dossier!',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dossier-courses',
    modalView: 'DOSSIER',
    title: '12. Isi Dossier (1/2): Standar Nilai & Target IPK',
    description:
      'Bagian atas menampilkan seluruh mata kuliah, bobot SKS, dan Proyeksi Nilai berdasarkan Poin Pemahaman: 0–10 pt (E), 11–25 (D/C), 26–45 (C/B), 46–70 (B-/A-), 71–90 (B+/A), dan 91–120 pt (Peluang A 80%). SYARAT LULUS: Rata-rata IPK Akhir semester wajib minimal 2.00!',
    side: 'left',
    align: 'start',
  },
  {
    element: '#tutorial-dossier-tasks',
    modalView: 'DOSSIER',
    title: '13. Isi Dossier (2/2): Cara Pin, Kapan Pin & 85% Clutch',
    description:
      'CARA PIN: Klik [+ PIN KE MEJA] untuk memasang tugas ke meja belajar, atau [LEPAS PIN] untuk mencopotnya. KAPAN HARUS PIN: Sematkan tugas yang sisa babaknya paling mendesak atau yang mata kuliahnya sudah tinggi pemahamannya! Khusus Skripsi (Tugas Akhir), tersedia tombol [85% CLUTCH KUMPUL] saat progres mencapai ≥ 85% untuk lulus darurat (nilai turun 1 tingkat).',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-hand-cards',
    modalView: 'NONE',
    title: '14. Tangan Kartu Teknik Belajar (3 Kartu/Babak)',
    description:
      'Setiap babak kamu menarik 3 kartu teknik dari Draw Pile. Kartu yang redup berarti energimu belum cukup atau syarat jam babaknya tidak sesuai. Saat kartu disorot atau diklik, Kotak Detail di kanan akan membedah isi kartu tersebut.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-header',
    modalView: 'NONE',
    title: '15. Kotak Detail Kartu (1/4): ID, Rarity & Syarat Jam',
    description:
      'Baris paling atas menunjukkan kode ID kartu, tingkat Rarity (Sangat Rendah s/d Tinggi), serta Syarat Jam/Babak. Kartu berlabel "Bebas" dapat dipakai kapan saja, sedangkan label "Babak Pagi/Siang/Sore/Malam" hanya bisa dimainkan pada babak tersebut.',
    side: 'left',
    align: 'start',
  },
  {
    element: '#tutorial-inspector-vitals',
    modalView: 'NONE',
    title: '16. Kotak Detail Kartu (2/4): Biaya & Dampak Vitalitas',
    description:
      'Tiga kotak ini menunjukkan perubahan instan pada ENERGI, JOY, dan STRES saat kartu dieksekusi. Ketika kartu diklik, angka ini juga langsung menampilkan pratinjau naik/turun pada bar vitalitas di pojok kanan atas layar!',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-output',
    modalView: 'NONE',
    title: '17. Kotak Detail Kartu (3/4): Pemahaman vs Progres & Rumus',
    description:
      'PEMAHAMAN (+pt) menambah pengetahuan permanen mata kuliah dari tugas yang sedang dipilih. PROGRES (+pt) adalah nilai dasar yang akan dikalikan Rumus Multiplier: [Progres Dasar × (1 + Pemahaman/100) × Pengali Stres] untuk mengisi bar progres tugas aktifmu!',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-footer',
    modalView: 'NONE',
    title: '18. Kotak Detail Kartu (4/4): Efek Khusus & Status Kunci',
    description:
      'Menjelaskan EFEK KHUSUS kartu (seperti memberi Buff, bonus di jam tertentu, atau efek Exhaust 1x pakai pada Kartu Darurat SKS +35 Progres). Label paling bawah menunjukkan apakah kartu baru sekadar PRATINJAU atau sudah TERKUNCI DI MEJA siap dieksekusi.',
    side: 'left',
    align: 'end',
  },
  {
    element: '#tutorial-reroll',
    modalView: 'NONE',
    title: '19. Tombol Reroll Tangan (Kuota 2x Sehari)',
    description:
      'Mengocok ulang ke-3 kartu di tanganmu dan menarik 3 kartu pengganti dari deck. KAPAN DIPAKAI: Gunakan saat kartu di tangan terkunci syarat babak lain, terlalu boros energi, atau saat mencari kartu progres/pemahaman tertentu. Kuota kembali penuh 2x setiap Pagi.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-rest-button',
    modalView: 'NONE',
    title: '20. Tombol Istirahat Cepat (Quick Rest)',
    description:
      'Aksi instan tanpa kartu untuk memulihkan +3 Energi dan menurunkan -2 Stres (plus memicu event istirahat acak). KAPAN DIPAKAI: Gunakan saat Energi menipis (<2) atau ketika Stres menyentuh 8+ agar pengali progresmu kembali ke 1.0x!',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-execute-button',
    modalView: 'NONE',
    title: '21. Tombol Eksekusi Utama (Proteksi Anti-Skip)',
    description:
      'Tombol untuk menjalankan giliranmu. Dilengkapi pengaman Anti-Skip: tombol terkunci redup (PILIH AKSI DULU) saat belum ada aksi dipilih, dan baru menyala (AKSI TERPILIH) setelah kamu mengklik kartu atau Istirahat Cepat.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-dock-dossier',
    modalView: 'NONE',
    title: '22. Tombol Side Dock: DOSSIER [TAB]',
    description:
      'Membuka transkrip nilai akademik lengkap, memeriksa poin pemahaman seluruh mata kuliah, serta menyematkan (Pin) atau melepas tugas di meja belajar.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-deck',
    modalView: 'NONE',
    title: '23. Tombol Side Dock: DECK [D]',
    description:
      'Membuka Deck Tracker untuk memantau kartu yang tersisa di Draw Pile, Discard Pile, kartu Exhaust (terbakar), serta Katalog Referensi Teknik Belajar dunia nyata.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-log',
    modalView: 'NONE',
    title: '24. Tombol Side Dock: LOG [L]',
    description:
      'Membuka buku catatan riwayat aksi babak demi babak, termasuk hasil latihan, dampak istirahat, dan event kampus yang telah dilalui.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-help',
    modalView: 'NONE',
    title: '25. Tombol Side Dock: BANTUAN [H] & JEDA [ESC]',
    description:
      'Tombol BANTUAN [H] dapat ditekan kapan saja di tengah game jika kamu lupa fungsi tombol di layar. Tombol JEDA [ESC] untuk membuka pengaturan suara & ambience atau jeda bermain.',
    side: 'left',
    align: 'center',
  },
];

/**
 * On-Demand In-Game Button Help Tour (`BANTUAN [H]`)
 * Fokus mengenalkan fungsi tombol-tombol & indikator di layar saat pemain lupa tombol buat apa.
 */
export const startGameplayHelpTour = (onClose?: () => void): Driver => {
  const steps: DriveStep[] = [
    {
      element: '#tutorial-char-crest',
      popover: {
        title: 'Profil & Tombol Info Karakter',
        description:
          'Klik foto karakter atau ikon (i) untuk membuka pop-up Trait Positif, Trait Negatif, dan jadwal munculnya Skripsi.',
        side: 'bottom',
        align: 'start',
      },
    },
    {
      element: '#tutorial-condition-tray',
      popover: {
        title: 'Baki Kondisi (Buff & Debuff)',
        description:
          'Menampilkan ikon kondisi aktif pada karaktermu. Arahkan kursor ke ikon untuk melihat detail efek dan durasinya.',
        side: 'bottom',
        align: 'start',
      },
    },
    {
      element: '#tutorial-stat-energy',
      popover: {
        title: 'Bar Energi (0–10)',
        description:
          'Stamina untuk memakai kartu teknik. Pulih +3 tiap pagi (atau 10 jika tidur) dan +3 lewat tombol Istirahat Cepat.',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-stat-joy',
      popover: {
        title: 'Bar Joy (0–10)',
        description:
          'Motivasi kuliah. Joy > 7 memberi bonus undi ulang nilai terendah; awas Joy = 0 selama 4 babak beruntun = Game Over (Apatis)!',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-stat-stress',
      popover: {
        title: 'Bar Stres (0–10)',
        description:
          'Tekanan mental. Stres ≥ 8 memotong progres kartu jadi 0.85x; awas Stres = 10 selama 3 babak beruntun = Game Over (Burnout)!',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-stat-burden',
      popover: {
        title: 'Bar Beban Mental (Maks Aman: 6)',
        description:
          'Akumulasi beban tugas aktif. Jika melebihi 6, biaya energi kartu meningkat. Segera kumpulkan tugas yang sudah 100%!',
        side: 'bottom',
        align: 'end',
      },
    },
    {
      element: '#tutorial-pin-slots',
      popover: {
        title: '3 Slot Tugas Meja Belajar (Pinned)',
        description:
          'Klik kartu tugas untuk menjadikannya target kartu teknik. Bar atas = Pemahaman Matkul (penentu nilai A–E & pengali progres), Bar bawah = Progres (0–100%). Klik [X] untuk lepas pin.',
        side: 'bottom',
        align: 'start',
      },
    },
    {
      element: '#tutorial-dossier-launcher',
      popover: {
        title: 'Tombol Cepat Dossier',
        description:
          'Membuka Dossier Akademik untuk mengecek nilai mata kuliah dan menyematkan (Pin) tugas ke meja belajar.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-hand-cards',
      popover: {
        title: 'Tangan Kartu Teknik Belajar',
        description:
          'Klik salah satu dari 3 kartu untuk memilihnya. Lihat rincian biaya energi, syarat babak, dan output poinnya di Kotak Detail kanan.',
        side: 'top',
        align: 'center',
      },
    },
    {
      element: '#tutorial-reroll',
      popover: {
        title: 'Tombol Reroll (2x per Hari)',
        description:
          'Klik untuk mengocok ulang 3 kartu di tanganmu dengan kartu lain dari Draw Pile.',
        side: 'top',
        align: 'center',
      },
    },
    {
      element: '#tutorial-execute-button',
      popover: {
        title: 'Tombol Eksekusi Aksi (Anti-Skip)',
        description:
          'Menjalankan kartu atau istirahat yang sudah kamu pilih. Terkunci otomatis saat belum ada aksi yang dipilih.',
        side: 'top',
        align: 'center',
      },
    },
    {
      element: '#tutorial-rest-button',
      popover: {
        title: 'Tombol Istirahat Cepat',
        description:
          'Pilih aksi istirahat tanpa kartu untuk memulihkan +3 Energi dan mengurangi -2 Stres.',
        side: 'top',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-dossier',
      popover: {
        title: 'Tombol DOSSIER [Shortcut: TAB]',
        description:
          'Membuka transkrip mata kuliah, proyeksi nilai huruf, serta daftar lengkap tugas untuk Pin/Unpin dan Kumpul Tugas.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-deck',
      popover: {
        title: 'Tombol DECK [Shortcut: D]',
        description:
          'Melihat sisa kartu di Draw Pile, Discard Pile, Exhaust Pile, serta Katalog Teknik Belajar dunia nyata.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-log',
      popover: {
        title: 'Tombol LOG [Shortcut: L]',
        description:
          'Membuka catatan riwayat aksi dan perubahan stat dari babak ke babak.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-help',
      popover: {
        title: 'Tombol BANTUAN [Shortcut: H]',
        description:
          'Memutar ulang tur pengingat fungsi tombol-tombol layar ini kapan saja.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-pause',
      popover: {
        title: 'Tombol JEDA [Shortcut: ESC]',
        description:
          'Membuka Menu Jeda untuk mengatur volume audio, membaca buku panduan mekanik, atau mengakhiri semester.',
        side: 'left',
        align: 'center',
      },
    },
  ];

  const driverObj = driver({
    animate: true,
    allowClose: true,
    allowKeyboardControl: true,
    allowScroll: false,
    smoothScroll: false,
    overlayOpacity: 0.75,
    stagePadding: 8,
    stageRadius: 12,
    popoverClass: 'crystal-driver-popover',
    nextBtnText: 'Lanjut ▶',
    prevBtnText: '◀ Kembali',
    doneBtnText: 'Mengerti! 👍',
    showProgress: true,
    progressText: '{{current}} dari {{total}}',
    onPopoverRender: () => {
      soundManager.playSfx('open');
    },
    onDestroyed: () => {
      soundManager.playSfx('click');
      if (onClose) onClose();
    },
    steps,
  });

  driverObj.drive();
  return driverObj;
};
