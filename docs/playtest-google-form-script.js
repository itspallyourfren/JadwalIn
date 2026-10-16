/**
 * Jadwal-In! — Playtest & Usability Feedback Generator
 * Google Apps Script untuk membuat Google Form Playtest otomatis.
 * 
 * Cara Pakai:
 * 1. Buka https://script.google.com
 * 2. Klik "New Project" / "Project Baru"
 * 3. Hapus kode bawaan, lalu paste seluruh isi file ini
 * 4. Klik icon Save (Ctrl+S), lalu klik tombol "Run" (Jalankan) pada fungsi `createJadwalInPlaytestForm`
 * 5. Berikan izin otorisasi Google jika diminta
 * 6. Buka "Execution log" di bagian bawah untuk melihat link Google Form yang langsung jadi!
 */

function createJadwalInPlaytestForm() {
  const formTitle = "Jadwal-In! — Playtest & Usability Feedback Form";
  const formDescription = 
    "Halo! Terima kasih sudah bersedia mencoba dan menguji game 'Jadwal-In!'.\n\n" +
    "Game ini adalah Roguelike Deckbuilding RPG Mahasiswa dengan gaya anime UI, di mana kamu mengatur waktu, energi, joy, dan stres selama 1 semester (16 Cycle) demi menuntaskan tugas kuliah dan Tugas Akhir.\n\n" +
    "Feedback jujur kamu sangat berharga untuk memoles gameplay, keseimbangan mekanik, dan kenyamanan visual game ini.\n\n" +
    "⏱️ Waktu pengisian: ~5-7 menit setelah kamu menyelesaikan 1 sesi bermain (sampai tamat atau Game Over).";

  const form = FormApp.create(formTitle);
  form.setDescription(formDescription);
  form.setIsQuiz(false);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(true);

  // ==========================================
  // BAGIAN 1: PROFIL TESTER & PERANGKAT
  // ==========================================
  const sec1 = form.addSectionHeaderItem();
  sec1.setTitle("Bagian 1: Profil & Perangkat Bermain");
  sec1.setHelpText("Informasi ini membantu kami menganalisis performa teknis dan segmentasi pemain.");

  // Nama / Panggilan
  form.addTextItem()
    .setTitle("Nama Panggilan / Alias")
    .setHelpText("Boleh nama asli, inisial, atau nama samaran.")
    .setRequired(true);

  // Status Mahasiswa / Pekerjaan
  form.addMultipleChoiceItem()
    .setTitle("Status Kamu Saat Ini")
    .setChoiceValues([
      "Mahasiswa Aktif (Semester Awal 1-4)",
      "Mahasiswa Aktif (Semester Akhir / Skripsi 5+)",
      "Alumni / Sudah Lulus Kuliah",
      "Siswa SMA/SMK",
      "Pekerja / Umum"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // Kebiasaan Bermain Game
  form.addMultipleChoiceItem()
    .setTitle("Seberapa sering kamu bermain game?")
    .setChoiceValues([
      "Sangat sering (Gamer aktif setiap hari)",
      "Cukup sering (Beberapa kali seminggu)",
      "Jarang (Hanya sesekali di waktu luang)",
      "Hampir tidak pernah bermain game"
    ])
    .setRequired(true);

  // Pengalaman Game Genre Serupa
  form.addCheckboxItem()
    .setTitle("Genre game yang pernah/biasa kamu mainkan:")
    .setChoiceValues([
      "Card Battler / Deckbuilding (Slay the Spire, Balatro, Hearthstone, dll.)",
      "Roguelike / Roguelite",
      "Visual Novel / Story-rich RPG (Persona, Blue Archive, Genshin, dll.)",
      "Life / Time Management Sim (Stardew Valley, The Sims, dll.)",
      "Belum pernah memainkan genre di atas"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // Perangkat yang Digunakan
  form.addMultipleChoiceItem()
    .setTitle("Perangkat yang kamu pakai saat memainkan game ini:")
    .setHelpText("Meskipun game ini dioptimalkan untuk desktop/laptop 16:9, kami mencatat semua jenis perangkat.")
    .setChoiceValues([
      "Laptop / PC Desktop (Layar Monitor Standar / Lebar)",
      "Smartphone Android",
      "iPhone (iOS)",
      "Tablet / iPad"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // Browser yang Digunakan
  form.addMultipleChoiceItem()
    .setTitle("Browser yang kamu gunakan:")
    .setChoiceValues([
      "Google Chrome",
      "Microsoft Edge",
      "Mozilla Firefox",
      "Safari",
      "Brave",
      "Opera / Opera GX"
    ])
    .showOtherOption(true)
    .setRequired(true);


  // ==========================================
  // BAGIAN 2: CATATAN RUN & HASIL AKHIR
  // ==========================================
  form.addPageBreakItem()
    .setTitle("Bagian 2: Catatan Sesi Bermain (In-Game Run)")
    .setHelpText("Pertanyaan seputar karakter yang kamu pilih dan hasil akhir sesi bermainmu.");

  // Karakter yang Dipilih
  form.addMultipleChoiceItem()
    .setTitle("Karakter mana yang kamu mainkan pada sesi ini?")
    .setChoiceValues([
      "Raden — Hubungan Masyarakat (Social Butterfly)",
      "Nirmala — Sastra Indonesia (Nocturnal Muse)",
      "Celyn — DKV (Perfectionist Touch)",
      "Fabian — Manajemen Keuangan (Pragmatic Hustler)",
      "Divan — Pendidikan Bahasa Inggris (Reflective Learner)",
      "Sheva — Informatika (Deep Architect)"
    ])
    .setRequired(true);

  // Alasan Memilih Karakter
  form.addTextItem()
    .setTitle("Apa alasan utama kamu memilih karakter tersebut?")
    .setHelpText("Contoh: relate sama jurusannya, efek pasifnya menarik, ilustrasi visualnya keren, dsb.")
    .setRequired(false);

  // Hasil Akhir Sesi
  form.addMultipleChoiceItem()
    .setTitle("Bagaimana hasil akhir sesi bermainmu?")
    .setChoiceValues([
      "Tamat Berhasil (Victory Ending) — Berhasil menyelesaikan Tugas Akhir",
      "Game Over (Defeat Ending) — Tumbang sebelum lulus",
      "Tidak selesai / Berhenti di tengah jalan karena kendala tertentu"
    ])
    .setRequired(true);

  // Ending ID / Judul Ending
  form.addMultipleChoiceItem()
    .setTitle("Ending apa yang kamu dapatkan di akhir game?")
    .setChoiceValues([
      "[END_01] Mahakarya Paripurna (Cum Laude, Joy Tinggi, Stres Rendah - Tier S)",
      "[END_02] Kemenangan yang Hampa (Nilai Tinggi tapi Burnout/Joy Drop - Tier A)",
      "[END_03] Harmoni Kehidupan (IPK Seimbang, Hidup Waras - Tier A)",
      "[END_04] Pragmatis Bertahan (Lulus Cukup Tanpa Ambisi Berlebih - Tier B)",
      "[END_05] Penyelamat Detik Terakhir (Tuntas via The 85% Clutch Rule - Tier B)",
      "[END_06] Lulus Tertatih (Pas-pasan di Bibir Jurang Regulasi - Tier C)",
      "[END_07] Tumbang di Garis Tempur (Game Over: Stres 10 selama 3 Babak)",
      "[END_08] Jiwa yang Membeku (Game Over: Joy 0 selama 4 Babak)",
      "[END_09] Terjegal Presensi (Game Over: Bolos Kuliah ≥2 Kali)",
      "[END_10] Karya yang Menggantung (Game Over: Cycle 16 Habis & TA Belum Selesai)",
      "Tidak ingat / Berhenti di tengah jalan"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // IPK & Skor Akhir
  form.addTextItem()
    .setTitle("Berapa IPK Akhir dan/atau Skor Akhir yang kamu peroleh? (Jika ingat)")
    .setHelpText("Contoh: IPK 3.65, Skor 820. Atau kosongkan jika tidak ingat.")
    .setRequired(false);


  // ==========================================
  // BAGIAN 3: MEKANIK GAME & KESEIMBANGAN (GAMEPLAY)
  // ==========================================
  form.addPageBreakItem()
    .setTitle("Bagian 3: Evaluasi Mekanik & Keseimbangan Game")
    .setHelpText("Kami ingin tahu seberapa jelas, menantang, atau membingungkan aturan permainannya.");

  // Kejelasan Siklus Babak
  form.addScaleItem()
    .setTitle("Seberapa jelas alur pergantian waktu (Pagi -> Siang -> Sore -> Malam) dan perpindahan hari (Cycle)?")
    .setBounds(1, 5)
    .setLabels("Sangat Membingungkan", "Sangat Jelas & Terstruktur")
    .setRequired(true);

  // Pengelolaan Stat
  form.addScaleItem()
    .setTitle("Tingkat kesulitan mengelola 3 Stat utama (Energi, Joy, Stres):")
    .setBounds(1, 5)
    .setLabels("Terlalu Mudah / Tidak Ada Tantangan", "Sangat Brutal / Susah Bertahan Hidup")
    .setRequired(true);

  // Mekanik Beban Mental & Deadline
  form.addScaleItem()
    .setTitle("Seberapa terasa ketegangan akibat Beban Mental (akumulasi tugas aktif) dan sisa babak tugas?")
    .setBounds(1, 5)
    .setLabels("Tidak Terasa Sama Sekali", "Sangat Tegang & Mencekam (Mirip Kuliah Asli)")
    .setRequired(true);

  // Kartu & Deckbuilding
  form.addScaleItem()
    .setTitle("Variasi dan kegunaan Kartu Teknik (Belajar) serta Kartu Istirahat:")
    .setBounds(1, 5)
    .setLabels("Membosankan / Efeknya Monoton", "Sangat Menarik & Banyak Pilihan Taktis")
    .setRequired(true);

  // Fitur Kuliah & Jadwal Wajib
  form.addMultipleChoiceItem()
    .setTitle("Bagaimana pengalamanmu saat menghadapi Babak Kuliah Wajib (Lecture Banner)?")
    .setChoiceValues([
      "Paham dan selalu memilih hadir agar tidak kena pinalti presensi",
      "Pernah sengaja bolos demi mengejar cicil tugas",
      "Sempat bingung kenapa ada jadwal yang wajib dihadiri",
      "Tidak terlalu memperhatikan jadwal kuliah"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // Event Kampus (Pilihan Moral / Kejadian Random)
  form.addMultipleChoiceItem()
    .setTitle("Bagaimana pendapatmu tentang Event Kampus yang muncul secara acak?")
    .setChoiceValues([
      "Sangat seru, pilihan dilematisnya terasa relate dengan kehidupan mahasiswa",
      "Menarik, tapi efek penalti/hadiahnya kadang terasa terlalu berat/ringan",
      "Biasa saja, hanya membaca cepat agar segera lanjut giliran",
      "Mengganggu ritme bermain"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // The 85% Rule (Clutch Submit TA)
  form.addMultipleChoiceItem()
    .setTitle("Apakah kamu sempat menggunakan atau menyadari fitur submit darurat 'The 85% Rule' pada Tugas Akhir?")
    .setChoiceValues([
      "Ya, fitur ini menyelamatkan saya dari kekalahan di detik-detik akhir!",
      "Tahu fiturnya, tapi saya memilih menyelesaikan hingga 100% demi nilai bagus",
      "Tidak tahu ada fitur tersebut sampai sesi permainan selesai",
      "Karakter saya tidak mengizinkan jalan pintas (misal Celyn) / Tugas Akhir belum mencapai 85%"
    ])
    .showOtherOption(true)
    .setRequired(true);


  // ==========================================
  // BAGIAN 4: TAMPILAN VISUAL, UI/UX, & RESPONSIVITAS
  // ==========================================
  form.addPageBreakItem()
    .setTitle("Bagian 4: Visual, Antarmuka (UI), & Kenyamanan Perangkat")
    .setHelpText("Evaluasi desain anime game UI, keterbacaan teks, dan responsivitas di layarmu.");

  // Estetika Visual Crystal Glass Anime UI
  form.addScaleItem()
    .setTitle("Penilaian estetika visual game (desain kartu, tema crystal glass biru-oranye, ilustrasi karakter):")
    .setBounds(1, 5)
    .setLabels("Kaku seperti aplikasi web biasa", "Keren & Terasa Game Anime Modern")
    .setRequired(true);

  // Keterbacaan Teks & Informasi (WCAG / Font Plus Jakarta Sans)
  form.addScaleItem()
    .setTitle("Keterbacaan teks angka stat, deskripsi efek kartu, dan narasi cerita:")
    .setBounds(1, 5)
    .setLabels("Sangat Buram / Kekecilan / Susah Dibaca", "Sangat Jelas & Nyaman Dibaca")
    .setRequired(true);

  // Layout & Penyesuaian Layar Perangkat
  form.addMultipleChoiceItem()
    .setTitle("Bagaimana tampilan rasio 16:9 game ini di layar perangkat yang kamu pakai?")
    .setChoiceValues([
      "Sangat pas dan proporsional (di desktop/laptop)",
      "Ada garis hitam letterbox di atas/bawah atau kiri/kanan, tapi tetap nyaman dimainkan",
      "Kekecilan atau harus zoom-in (terutama di layar smartphone/HP)",
      "Elemen ada yang terpotong atau keluar dari bidang pandang layar"
    ])
    .showOtherOption(true)
    .setRequired(true);

  // Feedback Interaksi (Juiciness / Animasi)
  form.addScaleItem()
    .setTitle("Kepuasan efek animasi interaksi (hover kartu, tombol, transisi babak, feedback audio):")
    .setBounds(1, 5)
    .setLabels("Kaku & Hambar", "Sangat Responsif & Memuaskan (Juicy)")
    .setRequired(true);


  // ==========================================
  // BAGIAN 5: KESAN KESELURUHAN & KRITIK SARAN
  // ==========================================
  form.addPageBreakItem()
    .setTitle("Bagian 5: Kesan Keseluruhan & Masukan")
    .setHelpText("Pendapat jujurmu untuk membantu pengembangan Jadwal-In! ke depan.");

  // Nilai Rekomendasi (Net Promoter Score)
  form.addScaleItem()
    .setTitle("Seberapa besar kemungkinan kamu merekomendasikan game ini ke teman kuliah/komunitasmu?")
    .setBounds(1, 10)
    .setLabels("Pasti Tidak (1)", "Pasti Direkomendasikan (10)")
    .setRequired(true);

  // Momen Paling Seru
  form.addParagraphTextItem()
    .setTitle("Bagian atau momen apa yang paling seru / berkesan saat kamu bermain?")
    .setHelpText("Misal: saat kombo kartu pas, panik pas ujian tapi selamat, cerita event-nya, dsb.")
    .setRequired(false);

  // Momen Paling Bikin Frustrasi / Bug
  form.addParagraphTextItem()
    .setTitle("Apakah ada hal yang membuatmu bingung, frustrasi, atau menemukan error/bug teknis?")
    .setHelpText("Jelaskan apa yang terjadi dan pada babak/layar mana jika ada.")
    .setRequired(false);

  // Ide Tambahan / Harapan Fitur
  form.addParagraphTextItem()
    .setTitle("Kritik, saran, atau ide fitur yang ingin kamu lihat di versi selanjutnya:")
    .setRequired(false);

  // Log Hasil Link
  Logger.log("=== GOOGLE FORM BERHASIL DIBUAT ===");
  Logger.log("Form Edit URL: " + form.getEditUrl());
  Logger.log("Form Public Responder URL: " + form.getPublishedUrl());
}
