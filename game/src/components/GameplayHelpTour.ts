// src/components/GameplayHelpTour.ts - On-Demand Driver.js Tour for Core Gameplay HUD
import { driver, type Driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { soundManager } from './AudioPlayer';

export const startGameplayHelpTour = (onClose?: () => void): Driver => {
  const driverObj = driver({
    animate: true,
    allowClose: true,
    allowKeyboardControl: true,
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
    steps: [
      {
        element: '#tutorial-vitals',
        popover: {
          title: 'Indikator Vital Mahasiswa',
          description:
            'Menampilkan Energi (stamina aksi), Joy (kebahagiaan & motivasi), Stres (tekanan mental), dan Beban Mental (akumulasi beban tugas). Jaga agar Stres tidak mencapai 10 (Burnout) dan Joy tidak menyentuh 0 (Apatis)!',
          side: 'bottom',
          align: 'end',
        },
      },
      {
        element: '#tutorial-cycle-phase',
        popover: {
          title: 'Kalender & Jam Kampus',
          description:
            'Satu semester berlangsung selama 16 Hari (Cycle). Setiap hari terbagi menjadi 4 babak berurutan: Pagi, Siang, Sore, dan Malam.',
          side: 'bottom',
          align: 'center',
        },
      },
      {
        element: '#tutorial-active-tasks',
        popover: {
          title: 'Daftar Tugas & Pinned Desk',
          description:
            'Daftar tugas perkuliahan yang sedang kamu fokuskan di meja belajarmu. Memuat target progres dan tenggat babak waktu. Selesaikan progres hingga 100% untuk mengumpulkan tugas dan meraih nilai!',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '#tutorial-hand-cards',
        popover: {
          title: 'Tangan Kartu Teknik Belajar',
          description:
            'Kamu menarik kartu teknik dari deck di setiap babak. Kartu memerlukan Energi dan memberikan progres tugas, relaksasi stres, atau peningkatan pemahaman matkul.',
          side: 'top',
          align: 'center',
        },
      },
      {
        element: '#tutorial-card-inspector',
        popover: {
          title: 'Panel Detail Efek Teknik',
          description:
            'Saat sebuah kartu teknik dipilih, panel ini menunjukkan rincian biaya energi, syarat babak pengerjaan (Pagi/Siang/Sore/Malam/Bebas), serta efek pasif/aktifnya.',
          side: 'left',
          align: 'center',
        },
      },
      {
        element: '#tutorial-quick-actions',
        popover: {
          title: 'Istirahat Cepat & Reroll',
          description:
            'Opsi Istirahat Cepat untuk memulihkan energi & joy tanpa kartu, serta kuota Reroll (2x per hari) jika tangan kartu yang ditarik kurang menguntungkan.',
          side: 'top',
          align: 'center',
        },
      },
      {
        element: '#tutorial-execute-button',
        popover: {
          title: 'Tombol Eksekusi Aksi (Anti-Skip)',
          description:
            'Tombol utama untuk menjalankan aksi. Tombol otomatis terkunci redup (PILIH AKSI DULU) agar babak tidak sengaja terlewat. Tombol baru menyala aktif (AKSI TERPILIH) setelah kartu atau istirahat dipilih!',
          side: 'top',
          align: 'center',
        },
      },
      {
        element: '#tutorial-edge-dock',
        popover: {
          title: 'Terminal Kontrol Samping',
          description:
            'Akses cepat ke Transkrip Akademik & Shared Pool ([Tab]), Deck Tracker ([D]), Log Riwayat ([L]), Panduan Bantuan ini ([H]), dan Menu Jeda ([Esc]).',
          side: 'left',
          align: 'center',
        },
      },
    ],
  });

  driverObj.drive();
  return driverObj;
};
