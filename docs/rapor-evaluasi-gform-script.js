/**
 * Jadwal-In! — Google Form & Auto-Parser Generator (Lengkap 4 Level Kirkpatrick)
 * 
 * MENGAKOMODASI SELURUH TAHAPAN EVALUASI 90 MENIT (DOK-03):
 * 1. CHECK-IN AWAL (Menit 00-10): Kondisi emosi, tingkat stres, dan kebiasaan menunda sebelum simulasi.
 * 2. RUN #1 BASELINE (Menit 30-40): Submit kode rapor telemetri pra-intervensi.
 * 3. RUN #2 EVALUASI AKHIR (Menit 70-75): Submit kode rapor telemetri pasca-intervensi.
 * 4. KUESIONER LEVEL 1 KEPUASAN (Menit 85-90): 8 aitem Skala Likert 1-5 (muncul otomatis saat Run #2).
 * 
 * SEMUANYA DALAM 1 LINK GOOGLE FORM YANG SAMA (Bercabang otomatis tanpa bikin bingung).
 * 
 * CARA PAKAI:
 * 1. Buka https://script.google.com
 * 2. Buat Project Baru (atau buka project yang tadi), hapus isinya dan PASTE KODE INI.
 * 3. Pilih fungsi: `buatFormDanSpreadsheetLengkap`, lalu klik "▷ Run".
 * 4. Link Google Form baru yang sudah memuat 8 aitem & check-in awal akan langsung muncul di Execution Log!
 */

function buatFormDanSpreadsheetLengkap() {
  const formTitle = "Evaluasi Pelatihan Regulasi Diri & Anti-Prokrastinasi Jadwal-In! (UAS Psikologi UPI)";
  const formDescription = 
    "Selamat datang di instrumen evaluasi pelatihan Jadwal-In!\n\n" +
    "Formulir ini digunakan dalam 3 tahapan selama 90 menit:\n" +
    "• Menit 05: Check-in kondisi & beban emosional awal\n" +
    "• Menit 40: Submit Kode Rapor Run #1 (Baseline)\n" +
    "• Menit 75: Submit Kode Rapor Run #2 + Kuesioner Kepuasan Pelatihan (Level 1)\n\n" +
    "Cukup pilih tahapan yang sedang berlangsung di bawah ini.";

  const form = FormApp.create(formTitle);
  form.setDescription(formDescription);
  form.setIsQuiz(false);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);

  // =========================================================================
  // HALAMAN 1: IDENTITAS & PEMILIHAN TAHAPAN SESI
  // =========================================================================
  const groupChoices = [];
  for (let i = 1; i <= 12; i++) {
    groupChoices.push("Kelompok " + (i < 10 ? "0" + i : i));
  }
  
  form.addListItem()
    .setTitle("1. Nomor Kelompok")
    .setHelpText("Pilih identitas kelompok kalian.")
    .setChoiceValues(groupChoices)
    .setRequired(true);

  // Buat halaman/section untuk masing-masing alur
  const secCheckIn = form.addPageBreakItem().setTitle("Tahap 1: Check-In Kondisi & Beban Emosional Awal (Menit 05)");
  const secRun1 = form.addPageBreakItem().setTitle("Tahap 2: Submit Kode Rapor Run #1 Baseline (Menit 40)");
  const secRun2 = form.addPageBreakItem().setTitle("Tahap 3: Submit Kode Rapor Run #2 & Evaluasi Pelatihan (Menit 75)");

  // Pertanyaan percabangan di Halaman 1
  const sessionItem = form.addMultipleChoiceItem();
  sessionItem.setTitle("2. Tahapan Sesi yang Sedang Dijalani")
    .setHelpText("Pilih kegiatan yang sedang berlangsung di kelas saat ini.")
    .setChoices([
      sessionItem.createChoice("Sesi Pembukaan: Check-In Kondisi Awal (Menit 00-10)", secCheckIn),
      sessionItem.createChoice("Selesai Main Run #1: Kirim Kode Rapor Baseline (Menit 30-40)", secRun1),
      sessionItem.createChoice("Selesai Main Run #2: Kirim Kode Rapor & Evaluasi Akhir (Menit 70-85)", secRun2)
    ])
    .setRequired(true);

  // Pindahkan letak pertanyaan percabangan agar berada di Halaman 1 (sebelum page break pertama)
  form.moveItem(sessionItem.getIndex(), 1);

  // =========================================================================
  // HALAMAN 2: CHECK-IN KONDISI & BEBAN EMOSIONAL AWAL (Menit 00-10)
  // =========================================================================
  secCheckIn.setHelpText(
    "Jawablah 3 pertanyaan singkat ini sesuai kondisi nyata yang kamu rasakan menghadapi tugas perkuliahan belakangan ini."
  );

  form.addScaleItem()
    .setTitle("Tingkat Stres / Beban Pikiran Menghadapi Tugas Kuliah Saat Ini")
    .setBounds(1, 10)
    .setLabels("Sangat Tenang & Terkendali", "Sangat Tertekan & Kewalahan")
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("Seberapa Sering Kalian Menunda Memulai Tugas (Prokrastinasi) 2 Minggu Terakhir?")
    .setChoiceValues([
      "1 - Hampir tidak pernah (Selalu cicil di awal)",
      "2 - Jarang (Hanya di tugas tertentu)",
      "3 - Kadang-kadang (Tergantung mood & kesulitan)",
      "4 - Sering (Biasanya baru mulai H-2)",
      "5 - Selalu (Hampir selalu Sistem Kebut Semalam / H-1)"
    ])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("Emosi Utama yang Paling Sering Muncul Saat Melihat Daftar Tugas Menumpuk")
    .setChoiceValues([
      "Cemas & Overwhelmed (Bingung mau mulai dari mana, akhirnya buka medsos)",
      "Perfeksionis Takut Gagal (Ingin hasil sempurna, jadi takut mulai sebelum siap)",
      "Santai Meremehkan (Yakin masih ada waktu, baru panik di detik akhir)",
      "Lelah Emosional / Burnout (Sudah tidak ada energi mental untuk mikir)"
    ])
    .setRequired(true);

  // Setelah submit check-in, langsung selesai
  secCheckIn.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  // =========================================================================
  // HALAMAN 3: SUBMIT KODE RAPOR RUN #1 BASELINE (Menit 30-40)
  // =========================================================================
  secRun1.setHelpText(
    "Salin kode rapor dari tombol kuning 'SALIN KODE RAPOR (GOOGLE FORM)' pada layar Cermin Regulasi Diri di akhir Run #1."
  );

  form.addParagraphTextItem()
    .setTitle("Kode Rapor Game Run #1 (Baseline)")
    .setHelpText("Klik kanan lalu Paste (atau tekan Ctrl+V) di kotak ini.")
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle("Refleksi Singkat Run #1: Apa jebakan terbesar yang dialami tim di Run 1?")
    .setHelpText("Misal: Terlalu banyak ambil tugas sekaligus, lupa rehat sehingga burnout, dll.")
    .setRequired(false);

  secRun1.setGoToPage(FormApp.PageNavigationType.SUBMIT);

  // =========================================================================
  // HALAMAN 4: SUBMIT KODE RAPOR RUN #2 & KUESIONER LEVEL 1 KEPUASAN (Menit 70-85)
  // =========================================================================
  secRun2.setHelpText(
    "Salin kode rapor Run #2 kalian, lalu isi 8 pernyataan kuesioner evaluasi kepuasan pelatihan di bawahnya."
  );

  form.addParagraphTextItem()
    .setTitle("Kode Rapor Game Run #2 (Evaluasi Akhir)")
    .setHelpText("Klik kanan lalu Paste (atau tekan Ctrl+V) dari layar akhir Run #2.")
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle("Strategi Regulasi Diri yang Paling Efektif Membantu Tim di Run #2")
    .setHelpText("Misal: Memakai teknik Pomodoro, pasang Perisai Distraksi, batasi tugas aktif maks 2, dll.")
    .setRequired(false);

  // 8 AITEM LEVEL 1 KIRKPATRICK (SKALA LIKERT 1-5 SESUAI DOK-03)
  const l1Header = form.addSectionHeaderItem();
  l1Header.setTitle("Kuesioner Evaluasi Kepuasan Pelatihan (Level 1 Kirkpatrick)");
  l1Header.setHelpText("Pilihlah skala 1 (Sangat Tidak Setuju) s.d. 5 (Sangat Setuju) untuk 8 pernyataan berikut:");

  const l1Statements = [
    "1. Pelatihan ini membantu saya mengenali secara jelas pemicu emosional dan pola penundaan tugas yang selama ini sering saya lakukan di bangku kuliah.",
    "2. Skenario beban tugas dan dinamika energi-stres dalam pelatihan ini sangat mencerminkan kesulitan nyata yang saya hadapi dalam mengatur waktu perkuliahan.",
    "3. Teknik inisiasi yang dipelajari memberikan pemahaman konkret tentang cara memulai tugas lebih awal tanpa harus menunggu 'mood' atau motivasi.",
    "4. Pelatihan ini menyadarkan saya tentang bahaya menumpuk tugas (planning fallacy) dan pentingnya membatasi beban tugas aktif harian.",
    "5. Strategi perisai distraksi memberi saya cara praktis untuk melindungi fokus belajar dari godaan media sosial, smartphone, atau ajakan nongkrong.",
    "6. Setelah mengikuti pelatihan ini, saya merasa lebih yakin dan percaya diri mampu mengendalikan jadwal belajar serta menyelesaikan tugas tepat waktu.",
    "7. Latihan studi kasus tugas nyata mempermudah saya merancang langkah operasional untuk menyelesaikan tugas-tugas perkuliahan minggu ini.",
    "8. Secara keseluruhan, pelatihan ini sangat bernilai dan berdampak positif dalam membantu saya mengatasi kebiasaan prokrastinasi akademik."
  ];

  for (let s = 0; s < l1Statements.length; s++) {
    form.addScaleItem()
      .setTitle(l1Statements[s])
      .setBounds(1, 5)
      .setLabels("Sangat Tidak Setuju", "Sangat Setuju")
      .setRequired(true);
  }

  form.setConfirmationMessage(
    "Terima kasih atas partisipasi aktif kalian dalam pelatihan Jadwal-In!\n\n" +
    "Silakan sekarang selesaikan Lembar Kerja Individu LK-02 (Transfer Kasus Makalah) dan kumpulkan ke fasilitator."
  );

  // Hubungkan ke Google Sheets
  const ssTitle = "Database Evaluasi Pelatihan Jadwal-In (Lengkap Level 1-4)";
  const ss = SpreadsheetApp.create(ssTitle);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  const publishedUrl = form.getPublishedUrl();
  const editUrl = form.getEditUrl();
  const sheetUrl = ss.getUrl();

  Logger.log("==================================================================");
  Logger.log("🎉 GOOGLE FORM LENGKAP 4 LEVEL KIRKPATRICK BERHASIL DIBUAT!");
  Logger.log("==================================================================");
  Logger.log("🔗 LINK FORM MAHASISWA: " + publishedUrl);
  Logger.log("✏️ LINK EDIT FORM: " + editUrl);
  Logger.log("📊 LINK SPREADSHEET: " + sheetUrl);
  Logger.log("==================================================================");
}
