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
    title: '1. Profil Mahasiswa & Tombol Info (i)',
    description:
      'Menampilkan mahasiswa yang kamu perankan beserta jurusan dan babak aktif. Klik foto profil atau ikon (i) kapan saja untuk membuka pop-up berkas kepribadian mahasiswa secara lengkap.',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-char-modal-card',
    modalView: 'CHAR_MODAL',
    title: '2. Pop-up Mahasiswa: Kelebihan & Waktu Skripsi',
    description:
      'Di pop-up ini kamu wajib mencermati 3 info kunci: (1) Sifat Positif (kelebihan belajarmu), (2) Sifat Negatif (tantangan belajarmu), dan (3) Jadwal Skripsi (hari mulainya Tugas Akhir agar kamu siap mencicil materi lebih awal).',
    side: 'right',
    align: 'center',
  },
  {
    element: '#tutorial-condition-tray',
    modalView: 'NONE',
    title: '3. Kondisi Pikiran & Suasana Hati',
    description:
      'Lihat ikon "The Zone" di baki ini! Arahkan kursor ke ikon tersebut untuk melihat rincian efeknya (percepatan pengerjaan tugas dan hemat tenaga). Status kelelahan seperti Kurang Tidur juga akan muncul di sini.',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-stat-energy',
    modalView: 'NONE',
    title: '4. Tenaga Fisik (Energi: Skala 0–10)',
    description:
      'Bahan bakar utama tubuhmu untuk beraktivitas dan belajar. Terkuras saat nugas dan bertambah saat istirahat sejenak atau tidur malam. Jika tenaga habis (0), kamu wajib istirahat sejenak terlebih dahulu.',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-joy',
    modalView: 'NONE',
    title: '5. Semangat Belajar (Joy: Skala 0–10)',
    description:
      'Mengukur kesenangan batin dan suasana hatimu. Menjaga semangat tetap tinggi membantu daya serap materi dan memicu rasa percaya diri saat ujian. Jangan biarkan semangatmu drop ke 0 selama 4 babak berturut-turut agar tidak kehilangan arah (Apatis)!',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-stress',
    modalView: 'NONE',
    title: '6. Tingkat Stres (Skala 0–10)',
    description:
      'Tekanan beban pikiran. Stres sedang (angka 4–6) justru memacu fokus belajar. Namun jika menembus angka 8 (Zona Merah), pengerjaan tugasmu melambat, dan jika dibiarkan di angka 10 selama 3 babak berturut-turut, kamu akan tumbang total (Burnout)!',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-burden',
    modalView: 'NONE',
    title: '7. Beban Pikiran Meja (Batas Aman: Maks 6)',
    description:
      'Akumulasi bobot tugas yang aktif di meja belajarmu (Kecil = 1, Sedang = 2, Besar = 3, Skripsi = 4). Batas aman mejamu adalah maksimal 6 beban. Melebihi angka 6 membuat biaya energimu boros!',
    side: 'bottom',
    align: 'end',
  },
  {
    element: '#tutorial-cycle-phase',
    modalView: 'NONE',
    title: '8. Kalender 16 Hari Perkuliahan & 4 Babak',
    description:
      'Satu semester berjalan selama 16 Hari yang terbagi ke dalam 4 Babak. Tiap hari memiliki 4 waktu belajar: Pagi, Siang, Sore, dan Malam. Di tiap akhir babak (tiap 4 hari), kamu bisa memilih metode belajar baru dan merapikan catatan lamamu.',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-lecture-card',
    modalView: 'LECTURE_PREVIEW',
    title: '9. Kuliah Tatap Muka: Hadir vs Bolos',
    description:
      'Pada jam kuliah, dosen pengampu akan membuka kelas! Masuk kelas menambah pemahaman materi untuk ujian, sedangkan bolos menghemat tenaga saat genting. PENTING: Toleransi bolos maksimal hanya 1 kali; bolos ke-2 kali langsung berakibat Drop Out (DO)!',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-pin-slots',
    modalView: 'NONE',
    title: '10. Meja Belajar (Maksimal 3 Slot Tugas)',
    description:
      'Klik salah satu kartu tugas di meja untuk menjadikannya TARGET AKTIF (ditandai garis tepi emas menyala). Semua kartu ide belajar yang kamu mainkan akan diarahkan ke tugas ini. Bar atas = Pemahaman Materi, Bar bawah = Kemajuan Progres (0–100%).',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-dossier-launcher',
    modalView: 'NONE',
    title: '11. Tombol Laci Tugas & Slot Meja Kosong',
    description:
      'Meja belajarmu menampung maksimal 3 tugas sematan. Untuk mengisi slot kosong (+ PIN TUGAS) atau melihat seluruh daftar mata kuliah dan tugasmu, klik tombol LACI TUGAS di sebelah kanan ini (Shortcut: [TAB]).',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dossier-courses',
    modalView: 'DOSSIER',
    title: '12. Isi Laci Tugas (1/2): Standar Nilai & IPK',
    description:
      'Menampilkan seluruh mata kuliah, beban SKS, dan perkiraan nilai huruf berdasarkan tabungan pemahaman materimu. Semakin tinggi pemahamanmu, semakin besar peluangmu mengantongi Nilai A. Syarat lulus semester: rata-rata IPK minimal 2.00!',
    side: 'left',
    align: 'start',
  },
  {
    element: '#tutorial-dossier-tasks',
    modalView: 'DOSSIER',
    title: '13. Isi Laci Tugas (2/2): Sematkan Tugas & Kumpul',
    description:
      'Klik [+ PIN KE MEJA] untuk menaruh tugas ke meja belajarmu, atau [LEPAS PIN] untuk mengembalikannya ke laci. Khusus Skripsi, tersedia fitur Aturan 85% saat progres mencapai minimal 85% untuk kumpul nekat jika energimu sudah tiris.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-hand-cards',
    modalView: 'NONE',
    title: '14. Kartu Ide Belajar (3 Pilihan per Babak)',
    description:
      'Setiap waktu belajar, kamu menarik 3 kartu ide belajar dari rencana belajarmu. Kartu yang redup menandakan energimu belum cukup. Klik atau arahkan kursor ke kartu untuk membaca manfaat dan cara kerjanya.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-header',
    modalView: 'NONE',
    title: '15. Lembar Rincian Kartu (1/4): Identitas & Waktu',
    description:
      'Menunjukkan nama metode belajar dan syarat waktu pakainya. Kartu berlabel "Bebas" dapat dimainkan kapan saja, sedangkan label "Pagi/Siang/Sore/Malam" hanya bisa dipakai pada waktu belajar tersebut.',
    side: 'left',
    align: 'start',
  },
  {
    element: '#tutorial-inspector-vitals',
    modalView: 'NONE',
    title: '16. Lembar Rincian Kartu (2/4): Biaya Tenaga & Dampak',
    description:
      'Menunjukkan perubahan instan pada Tenaga Fisik, Semangat Belajar, dan Beban Stres saat kartu dijalankan. Angka ini juga langsung menampilkan pratinjau naik/turun pada bar vitalitas di sudut kanan atas mejamu.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-output',
    modalView: 'NONE',
    title: '17. Lembar Rincian Kartu (3/4): Pemahaman & Progres',
    description:
      'PEMAHAMAN (+pt) menambah tabungan ilmumu pada mata kuliah tugas terpilih. PROGRES (+pt) mengisi bar pengerjaan tugas. Makin tinggi pemahaman materimu, makin cepat persentase tugasmu merayap naik menuju 100%!',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-footer',
    modalView: 'NONE',
    title: '18. Lembar Rincian Kartu (4/4): Efek Khusus & Aksi',
    description:
      'Menjelaskan dampak istimewa kartu, seperti bonus belajar kelompok, pemulihan rehat ganda, atau kartu darurat SKS sekali pakai. Bagian bawah memastikan kartu sudah siap kamu jalankan di meja.',
    side: 'left',
    align: 'end',
  },
  {
    element: '#tutorial-reroll',
    modalView: 'NONE',
    title: '19. Tombol Cari Ide Lain (Kuota 2x Sehari)',
    description:
      'Mengocok ulang ke-3 kartu di tanganmu dengan pilihan kartu baru dari rencana belajarmu. Gunakan saat kartu yang muncul kurang sesuai dengan kebutuhan energimu. Kuota diisi ulang 2 kali setiap waktu Pagi.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-rest-button',
    modalView: 'NONE',
    title: '20. Tombol Istirahat Sejenak (Quick Rest)',
    description:
      'Aksi jeda santai untuk memulihkan +3 Tenaga Fisik dan meredakan -2 Beban Stres (sekaligus memicu catatan rehat santai). Pilihan terbaik saat energimu tiris atau pikiranmu mulai jenuh menatap tugas.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-execute-button',
    modalView: 'NONE',
    title: '21. Tombol Jalankan Rencana Belajar',
    description:
      'Tombol untuk mengeksekusi pilihan belajarmu. Dilengkapi pengaman: tombol tetap redup jika kamu belum memilih kartu atau istirahat, dan baru menyala terang setelah rencanamu siap dijalankan.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-dock-dossier',
    modalView: 'NONE',
    title: '22. Tombol Laci Tugas [TAB]',
    description:
      'Membuka lembar akademik lengkap untuk memeriksa pemahaman seluruh mata kuliah, perkiraan nilai huruf, serta menyematkan tugas baru ke meja belajar.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-deck',
    modalView: 'NONE',
    title: '23. Tombol Rencana Belajar [D]',
    description:
      'Membuka daftar kartu ide belajar yang kamu miliki, melihat tumpukan ide yang tersisa, kartu yang sudah selesai, serta katalog teknik belajar dunia nyata.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-log',
    modalView: 'NONE',
    title: '24. Tombol Catatan Perkuliahan [L]',
    description:
      'Membuka buku harian riwayat aksi babak demi babak, termasuk hasil latihan tugas, dampak rehat santai, dan peristiwa kampus yang telah kamu lalui.',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-help',
    modalView: 'NONE',
    title: '25. Tombol Bantuan [H] & Jeda [ESC]',
    description:
      'Tombol BANTUAN [H] dapat ditekan kapan saja di tengah game jika kamu lupa fungsi tombol di layar. Tombol JEDA [ESC] digunakan untuk mengatur volume suara atau jeda sejenak dari layar.',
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
