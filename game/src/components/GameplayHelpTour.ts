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
    title: '1. Identitas Mahasiswa & Profil Akademik',
    description:
      '<strong>Profil & Identitas Perkuliahan</strong><br>• Menampilkan nama, jurusan, semester, dan babak aktifmu.<br>• Klik foto profil atau ikon (i) untuk membuka rincian berkas kepribadian.<br><em>💡 Kenali kelebihan karaktermu agar strategi belajarmu optimal.</em>',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-char-modal-card',
    modalView: 'CHAR_MODAL',
    title: '2. Rincian Karakter & Waktu Skripsi',
    description:
      '<strong>Sifat Karakter & Target Skripsi</strong><br>• Menjelaskan sifat positif (kelebihan) dan sifat negatif (pantangan).<br>• Menunjukkan jadwal dimulainya Tugas Akhir (Skripsi) agar siap lebih awal.<br><em>💡 Siapkan tabungan pemahamanmu sebelum tugas Skripsi resmi turun!</em>',
    side: 'right',
    align: 'center',
  },
  {
    element: '#tutorial-condition-tray',
    modalView: 'NONE',
    title: '3. Kondisi Pikiran & Suasana Hati',
    description:
      '<strong>Baki Kondisi Positif & Beban Pikiran</strong><br>• Menampilkan status emosional atau fisik sementara yang sedang kamu alami.<br>• Berisi dorongan fokus (seperti The Zone) maupun gangguan mental.<br><em>💡 Arahkan kursor ke lambang kondisi untuk membaca efek dan durasinya.</em>',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-stat-energy',
    modalView: 'NONE',
    title: '4. Energi (Skala 0–10)',
    description:
      '<strong>Bahan Bakar Utama Belajar</strong><br>• Terkuras saat kamu nugas dan menghadiri kelas kuliah tatap muka.<br>• Bertambah saat kamu istirahat sejenak (+3) atau tidur malam (penuh 10).<br><em>💡 Jika Energi habis (0), kamu wajib istirahat sejenak sebelum bisa nugas.</em>',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-joy',
    modalView: 'NONE',
    title: '5. Joy (Skala 0–10)',
    description:
      '<strong>Semangat & Motivasi Kuliah</strong><br>• Mengukur kesenangan batin, suasana hati, dan motivasi belajarmu.<br>• Joy tinggi (>7) memicu rasa percaya diri saat ujian dan mempercepat pemahaman.<br><em>💡 Jangan biarkan Joy drop ke 0 selama 4 babak beruntun agar tidak DO (Apatis)!</em>',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-stress',
    modalView: 'NONE',
    title: '6. Stres (Skala 0–10)',
    description:
      '<strong>Tekanan Beban Pikiran</strong><br>• Stres sedang (angka 4–6) justru memacu fokus dan adrenalin belajarmu.<br>• Jika menembus ≥8 (Zona Merah), pengerjaan tugasmu akan melambat.<br><em>💡 Jika Stres mencapai angka 10 selama 3 babak beruntun, kamu akan DO (Burnout)!</em>',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-stat-burden',
    modalView: 'NONE',
    title: '7. Beban Mental (Batas Aman: Maks 6)',
    description:
      '<strong>Akumulasi Beban Tugas Meja</strong><br>• Total bobot dari seluruh tugas yang sedang kamu pajang di meja belajar.<br>• Tugas Kecil bernilai 1 beban, Sedang 2, Besar 3, dan Skripsi 4.<br><em>💡 Melebihi 6 beban membuat biaya energi boros! Simpan tugas lain di Laci.</em>',
    side: 'bottom',
    align: 'end',
  },
  {
    element: '#tutorial-cycle-phase',
    modalView: 'NONE',
    title: '8. Kalender 16 Hari & 4 Waktu Belajar',
    description:
      '<strong>Jadwal Semester 16 Hari</strong><br>• Semester berjalan 16 Hari yang terbagi ke dalam 4 Babak (Chapter).<br>• Tiap hari memiliki 4 waktu belajar: Pagi, Siang, Sore, dan Malam.<br><em>💡 Di tiap akhir babak (tiap 4 hari), kamu bisa memilih ide baru & merapikan catatan.</em>',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-lecture-card',
    modalView: 'LECTURE_PREVIEW',
    title: '9. Kuliah Wajib: Masuk Kelas vs Titip Absen',
    description:
      '<strong>Pertemuan Kelas Tatap Muka</strong><br>• Masuk kelas memberi +15 Poin Pemahaman materi perkuliahan.<br>• Titip absen menghemat energimu, tapi toleransi bolos maksimal hanya 1 kali.<br><em>💡 Awas: Bolos ke-2 kali langsung berakibat DROP OUT (DO / Game Over)!</em>',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-pin-slots',
    modalView: 'NONE',
    title: '10. Meja Belajar (Maksimal 3 Slot Tugas)',
    description:
      '<strong>Slot Tugas yang Sedang Dikerjakan</strong><br>• Klik salah satu tugas di meja untuk menjadikannya TARGET AKTIF (border emas).<br>• Seluruh kartu ide belajar yang kamu mainkan akan diarahkan ke tugas target ini.<br><em>💡 Bar atas = Poin Pemahaman materi, Bar bawah = Kemajuan Tugas (0–100%).</em>',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-dossier-launcher',
    modalView: 'NONE',
    title: '11. Tombol Laci Tugas [TAB] & Slot Kosong',
    description:
      '<strong>Buka Laci Tugas Kapan Saja</strong><br>• Klik slot kosong [+ AMBIL TUGAS] atau tekan [TAB] untuk membuka Laci Tugas.<br>• Di dalam laci, kamu bisa memeriksa daftar tugas baru, nilai matkul, dan IPK.<br><em>💡 Periksa laci tugas secara berkala agar tidak ada deadline dosen yang terlewat.</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dossier-courses',
    modalView: 'DOSSIER',
    title: '12. Isi Laci Tugas (1/2): Standar Nilai & IPK',
    description:
      '<strong>Transkrip Mata Kuliah & Proyeksi Nilai</strong><br>• Menampilkan seluruh mata kuliah, beban SKS, dan perkiraan nilai hurufmu.<br>• Makin tinggi pemahamanmu (hingga 100+ pt), makin besar peluang mengantongi Nilai A.<br><em>💡 Syarat Kelulusan: Rata-rata IPK akhir semester wajib minimal 2.00!</em>',
    side: 'left',
    align: 'start',
  },
  {
    element: '#tutorial-dossier-tasks',
    modalView: 'DOSSIER',
    title: '13. Isi Laci Tugas (2/2): Taruh Tugas & Kumpul',
    description:
      '<strong>Kelola Tugas & Pengumpulan</strong><br>• Klik [+ TARUH DI MEJA] untuk memajang tugas, atau [KEMBALIKAN KE LACI].<br>• Tugas yang mencapai 100% siap dikumpulkan lewat tombol hijau.<br><em>💡 Skripsi memiliki Aturan 85% (Kumpul Nekat) saat progres minimal 85%.</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-hand-cards',
    modalView: 'NONE',
    title: '14. Kartu Ide Belajar (3 Pilihan per Babak)',
    description:
      '<strong>Pilihan Metode Belajar Aktif</strong><br>• Di setiap waktu belajar, kamu menarik 3 kartu ide belajar dari catatanmu.<br>• Kartu yang redup menandakan energimu belum cukup untuk menjalankannya.<br><em>💡 Klik atau arahkan kursor ke kartu untuk membaca manfaatnya di kotak detail.</em>',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-header',
    modalView: 'NONE',
    title: '15. Lembar Rincian Kartu (1/4): Identitas & Waktu',
    description:
      '<strong>Nama Metode & Syarat Waktu</strong><br>• Menunjukkan nama teknik belajar dan syarat waktu penggunaannya.<br>• Label "Bebas" bisa dipakai kapan saja; label waktu hanya pada babak tersebut.<br><em>💡 Simpan teknik khusus malam seperti Ulysses Pact untuk babak malam!</em>',
    side: 'left',
    align: 'start',
  },
  {
    element: '#tutorial-inspector-vitals',
    modalView: 'NONE',
    title: '16. Lembar Rincian Kartu (2/4): Biaya Vitalitas',
    description:
      '<strong>Biaya & Dampak Stat Langsung</strong><br>• Menunjukkan perubahan instan pada Energi, Joy, dan Stres saat kartu dimainkan.<br>• Bar vitalitas di kanan atas mejamu akan langsung menampilkan pratinjaunya.<br><em>💡 Pastikan Energimu tidak sampai 0 setelah kartu dijalankan.</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-output',
    modalView: 'NONE',
    title: '17. Lembar Rincian Kartu (3/4): Pemahaman & Kemajuan',
    description:
      '<strong>Poin Pemahaman vs Kemajuan Tugas</strong><br>• PEMAHAMAN (+pt) menambah tabungan ilmumu pada mata kuliah tugas terpilih.<br>• PROGRES (+pt) mengisi persentase pengerjaan tugas menuju 100%.<br><em>💡 Makin paham materimu, makin cepat persentase kemajuan tugasmu naik!</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-inspector-footer',
    modalView: 'NONE',
    title: '18. Lembar Rincian Kartu (4/4): Efek Khusus & Cerita',
    description:
      '<strong>Mekanik Spesial & Narasi Mahasiswa</strong><br>• Menjelaskan efek istimewa seperti bonus pemahaman, kombo beruntun, atau darurat.<br>• Bagian bawah memastikan kartu sudah terkunci siap kamu jalankan di meja.<br><em>💡 Baca cerita mahasiswa di bawah kartu untuk memahami aksi nyatanya.</em>',
    side: 'left',
    align: 'end',
  },
  {
    element: '#tutorial-reroll',
    modalView: 'NONE',
    title: '19. Tombol Cari Ide Lain [R] (Kuota 2x Sehari)',
    description:
      '<strong>Kocok Ulang Pilihan Kartu Tangan</strong><br>• Mengocok ulang 3 kartu di tanganmu dengan pilihan kartu baru dari catatanmu.<br>• Kuota 2x diisi ulang otomatis setiap awal waktu Pagi.<br><em>💡 Gunakan saat kartu yang muncul di tangan kurang cocok dengan kebutuhanmu.</em>',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-rest-button',
    modalView: 'NONE',
    title: '20. Tombol Istirahat Sejenak',
    description:
      '<strong>Rehat Pulihkan Energi & Meredakan Stres</strong><br>• Aksi jeda santai tanpa kartu: memulihkan +3 Energi dan meredakan -2 Stres.<br>• Membuka catatan cerita istirahat ringan khas mahasiswa yang menghibur.<br><em>💡 Istirahat sejenak adalah investasi tenaga agar kamu tidak kelelahan.</em>',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-execute-button',
    modalView: 'NONE',
    title: '21. Tombol Jalankan Rencana Belajar [Spasi]',
    description:
      '<strong>Eksekusi Rencana Giliran Ini</strong><br>• Mengeksekusi kartu atau aksi istirahat yang sudah kamu pilih di meja.<br>• Tombol tetap redup jika kamu belum menentukan pilihan aksi (proteksi anti-skip).<br><em>💡 Kamu juga bisa menekan tombol [Spasi] pada keyboard untuk eksekusi cepat.</em>',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-dock-dossier',
    modalView: 'NONE',
    title: '22. Tombol Laci Tugas [TAB]',
    description:
      '<strong>Laci Tugas & Lembar Akademik</strong><br>• Membuka Laci Tugas untuk melihat seluruh mata kuliah dan daftar tugas lengkap.<br>• Tempat utama untuk menaruh tugas baru ke meja atau mengumpulkan tugas 100%.<br><em>💡 Shortcut: Tekan [TAB] kapan saja di keyboard untuk membuka atau menutup Laci.</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-deck',
    modalView: 'NONE',
    title: '23. Tombol Catatan Teknik Belajar [D]',
    description:
      '<strong>Daftar Seluruh Catatan Belajar</strong><br>• Membuka seluruh catatan teknik belajar yang sudah kamu miliki di semester ini.<br>• Menampilkan tumpukan ide tersisa, kartu terpakai, dan katalog 35 teknik.<br><em>💡 Shortcut: Tekan [D] untuk memeriksa rotasi kartumu sebelum merencanakan giliran.</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-log',
    modalView: 'NONE',
    title: '24. Tombol Jurnal / Catatan Aksi [L]',
    description:
      '<strong>Buku Harian Riwayat Perkuliahan</strong><br>• Mencatat seluruh riwayat aksimu babak demi babak sepanjang semester.<br>• Berisi hasil belajar, dampak istirahat santai, dan peristiwa kampus yang terjadi.<br><em>💡 Shortcut: Tekan [L] untuk mengevaluasi kembali keputusan-keputusanmu.</em>',
    side: 'left',
    align: 'center',
  },
  {
    element: '#tutorial-dock-help',
    modalView: 'NONE',
    title: '25. Tombol Bantuan [H] & Jeda [ESC]',
    description:
      '<strong>Petunjuk Kontrol & Pengaturan Permainan</strong><br>• BANTUAN [H]: Memutar ulang petunjuk fungsi tombol-tombol di layar kapan saja.<br>• JEDA [ESC]: Membuka menu jeda untuk mengatur volume audio atau istirahat.<br><em>💡 Selamat berkuliah! Kelola energimu dengan bijak dan raih kelulusan terbaik!</em>',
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
          'Melihat sisa kartu di Tumpukan Ide, Sudah Dipakai, Tersingkir, serta Katalog Teknik Belajar dunia nyata.',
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
