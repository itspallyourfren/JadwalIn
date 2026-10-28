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
 * Dipadatkan menjadi 4 Kluster Esensial Meja Belajar (Berdasarkan Hukum Hick & Miller):
 * 1. Vitalitas & Beban Pikiran (Atas)
 * 2. Papan Tugas Kuliah (Kiri)
 * 3. Kartu Belajar & Tombol Aksi (Bawah)
 * 4. Dokumen & Kontrol Samping (Kanan)
 */
export const startGameplayHelpTour = (onClose?: () => void): Driver => {
  const steps: DriveStep[] = [
    {
      element: '#tutorial-vitals',
      popover: {
        title: '1. Vitalitas & Beban Pikiran',
        description:
          '<strong>Pantau 4 Indikator Utama Mahasiswa:</strong><br>• <strong>Energi (0–10):</strong> Stamina nugas. Pulih lewat tidur malam atau tombol Kopi.<br>• <strong>Joy (0–10):</strong> Semangat kuliah. Jangan biarkan 0 selama 4 babak berturut-turut agar tidak menyerah kuliah!<br>• <strong>Stres (0–10):</strong> Beban pikiran. Jangan biarkan 10 selama 3 babak berturut-turut agar tubuh tidak tumbang!<br>• <strong>Beban Mental (Maks Aman: 6):</strong> Akumulasi tugas aktif. Jika &gt;6, pemakaian kartu boros energi.',
        side: 'bottom',
        align: 'center',
      },
    },
    {
      element: '#tutorial-active-tasks',
      popover: {
        title: '2. Papan Tugas Kuliah (Sasaran Nugas)',
        description:
          '<strong>Pilih Tugas yang Ingin Dikerjakan:</strong><br>• Klik salah satu tugas di papan ini untuk menjadikannya sasaran aksi belajarmu.<br>• <strong>Bar Hijau (Atas):</strong> Poin Pemahaman Matkul (penentu nilai akhir A–E &amp; pengali efisiensi).<br>• <strong>Bar Biru (Bawah):</strong> Progres Pengerjaan tugas (0–100%). Kumpulkan jika sudah selesai!<br>• Klik <strong>+ AMBIL TUGAS</strong> untuk menambah tugas dari Laci [Tab].',
        side: 'right',
        align: 'start',
      },
    },
    {
      element: '#tutorial-hand-cards',
      popover: {
        title: '3. Kartu Belajar & Tombol Aksi',
        description:
          '<strong>Tentukan Aksimu di Setiap Babak:</strong><br>• <strong>3 Kartu Belajar:</strong> Sentuh kartu untuk melihat efeknya dan mengarahkannya ke tugas target.<br>• <strong>Cari Ide Lain [R]:</strong> Acak ulang 3 kartu jika kurang cocok (kuota 2x per hari).<br>• <strong>Tombol Kopi [Istirahat]:</strong> Pulihkan +3 Energi &amp; redakan -2 Stres tanpa kartu.<br>• <strong>Tombol Tengah [Jalankan Aksi]:</strong> Tekan untuk mengeksekusi pilihanmu dan memajukan waktu.',
        side: 'top',
        align: 'center',
      },
    },
    {
      element: '#tutorial-edge-dock',
      popover: {
        title: '4. Dokumen & Kontrol Samping',
        description:
          '<strong>Akses Cepat Lembar Akademik &amp; Menu:</strong><br>• <strong>LACI [Tab]:</strong> Lembar nilai matkul, daftar tugas, &amp; ambil tugas ke meja.<br>• <strong>KARTU [D]:</strong> Tinjau isi catatan belajar &amp; ensiklopedia teknik dunia nyata.<br>• <strong>CATATAN [L]:</strong> Riwayat aktivitas belajar semester ini.<br>• <strong>BANTUAN [H]:</strong> Putar ulang panduan cepat 4 langkah ini.<br>• <strong>JEDA [Esc]:</strong> Pengaturan audio, panduan, atau keluar ke menu utama.',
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
