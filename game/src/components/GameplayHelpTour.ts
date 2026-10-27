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
 * 4-Step Intuitive Interactive Tutorial Walkthrough (Launched from Main Menu)
 * Ringkas, visual, dan padat untuk pengguna usia 14–25 tahun non-gamer:
 * 1. Meja Tugas, 2. Kartu Belajar, 3. Vitalitas, 4. Tombol Kopi Istirahat.
 */
export const INTERACTIVE_TUTORIAL_STEPS: InteractiveTutorialStepDef[] = [
  {
    element: '#tutorial-pin-slots',
    modalView: 'NONE',
    title: '1. Ini Meja Tugasmu (Target Kuliah)',
    description:
      '<strong>Pilih Tugas yang Ingin Dikerjakan</strong><br>• Klik salah satu tugas di mejamu untuk menjadikannya sasaran belajar aktif.<br>• Bar atas adalah Pemahaman Kuliah, bar bawah adalah Progres Tugas (0–100%).',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-hand-cards',
    modalView: 'NONE',
    title: '2. Ini Kartu Belajarmu (Alat Nugas)',
    description:
      '<strong>Pilih Cara Belajarmu Setiap Waktu</strong><br>• Di setiap babak kamu menarik 3 kartu teknik belajar dari catatanmu.<br>• Klik kartu untuk melihat efeknya dan mengarahkannya ke tugas target mejamu.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-vitals',
    modalView: 'NONE',
    title: '3. Jaga Energi, Joy, & Stresmu',
    description:
      '<strong>Pantau Kondisi Vitalitas Mahasiswa</strong><br>• <strong>Energi:</strong> Bahan bakar nugas (jangan sampai 0⚡).<br>• <strong>Joy:</strong> Semangat belajar (jangan biarkan 0 selama 4 babak berturut-turut).<br>• <strong>Stres:</strong> Beban pikiran (jangan biarkan 10 selama 3 babak berturut-turut).',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-rest-button',
    modalView: 'NONE',
    title: '4. Gunakan Tombol Kopi untuk Istirahat',
    description:
      '<strong>Pulihkan Stamina & Redakan Stres</strong><br>• Saat kehabisan energi atau stres meninggi, tekan tombol cangkir Kopi untuk istirahat (+3⚡, -2 Stres).<br>• Setelah itu, tekan tombol Jalankan Aksi di tengah!',
    side: 'top',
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
        title: 'Baki Kondisi Positif & Beban Pikiran',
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
          'Stamina untuk memakai kartu teknik. Pulih +3 tiap pagi (atau 10 jika tidur) dan +3 lewat tombol Istirahat Sejenak.',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-stat-joy',
      popover: {
        title: 'Bar Joy (0–10)',
        description:
          'Semangat belajar. Jaga jangan sampai 0 selama 4 babak berturut-turut agar tidak menyerah kuliah!',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-stat-stress',
      popover: {
        title: 'Bar Stres (0–10)',
        description:
          'Beban pikiran. Stres tinggi memperlambat nugas. Jaga jangan sampai 10 selama 3 babak berturut-turut agar tubuh tidak tumbang karena kelelahan!',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-stat-burden',
      popover: {
        title: 'Bar Beban Mental (Maks Aman: 6)',
        description:
          'Akumulasi beban seluruh tugas aktif semester ini. Jika melebihi 6, kartu akan boros energi. Segera selesaikan atau batalkan tugas di Laci agar beban pikiran berkurang!',
        side: 'bottom',
        align: 'end',
      },
    },
    {
      element: '#tutorial-pin-slots',
      popover: {
        title: '3 Slot Tugas di Meja Belajar',
        description:
          'Klik kartu tugas untuk menjadikannya target kartu teknik. Bar atas = Pemahaman Matkul (penentu nilai A–E & pengali progres), Bar bawah = Progres (0–100%). Klik [X] untuk kembalikan ke laci.',
        side: 'bottom',
        align: 'start',
      },
    },
    {
      element: '#tutorial-dossier-launcher',
      popover: {
        title: 'Tombol Cepat Laci Tugas',
        description:
          'Membuka Laci Tugas untuk mengecek nilai mata kuliah dan menaruh tugas ke meja belajar.',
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
        title: 'Tombol Cari Ide Lain [R] (2x per Hari)',
        description:
          'Klik untuk mencari 3 ide belajar baru dari tumpukan catatan belajarmu.',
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
        title: 'Tombol Istirahat Sejenak',
        description:
          'Pilih aksi istirahat tanpa kartu untuk memulihkan +3 Energi dan mengurangi -2 Stres.',
        side: 'top',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-dossier',
      popover: {
        title: 'Tombol LACI TUGAS [Shortcut: TAB]',
        description:
          'Membuka transkrip mata kuliah, proyeksi nilai huruf, serta daftar lengkap tugas untuk ditaruh di meja atau dikumpulkan.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-deck',
      popover: {
        title: 'Tombol KARTU [Shortcut: D]',
        description:
          'Melihat sisa kartu di Tumpukan Ide, Sudah Dipakai, Catatan Sekali Pakai, serta Katalog Teknik Belajar dunia nyata.',
        side: 'left',
        align: 'center',
      },
    },
    {
      element: '#tutorial-dock-log',
      popover: {
        title: 'Tombol CATATAN [Shortcut: L]',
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
