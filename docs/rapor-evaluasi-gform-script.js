/**
 * Jadwal-In! — Google Form & Auto-Parser Generator (Pelatihan Regulasi Diri MAPS-15 UAS)
 * 
 * Skrip ini 100% otomatis membuat:
 * 1. Google Form "Rapor Telemetri & Regulasi Diri Jadwal-In!"
 * 2. Spreadsheet Google Sheets yang terhubung langsung
 * 3. Tab "DATA_TERURAI_OTOMATIS" yang memecah string kode menjadi kolom numerik siap olah (Inisiasi, Manajemen Waktu, Fokus, Latensi, Arketipe)
 * 4. Tab "KOMPARASI_RUN1_VS_RUN2" yang langsung menghitung delta kenaikan tiap kelompok (Pre vs Post)
 * 5. Tab "RINGKASAN_KELAS_UAS" yang langsung menghitung rata-rata kelas, persentase peningkatan (% Gain), dan tabel siap copy-paste ke Bab 4 Laporan UAS!
 * 
 * CARA PAKAI (CUKUP 30 DETIK):
 * 1. Buka browser: https://script.google.com
 * 2. Klik "+ Project Baru" (New Project)
 * 3. Hapus semua teks bawaan, lalu paste (Ctrl+V) seluruh isi file ini.
 * 4. Klik ikon Save (Ctrl+S).
 * 5. Klik tombol "▷ Run" (Jalankan) dengan fungsi terpilih: `createJadwalInEvaluationForm`.
 * 6. Jika Google meminta izin otorisasi, klik "Review Permissions" -> Pilih akun Google -> "Advanced" -> "Go to Untitled project (unsafe)" -> "Allow".
 * 7. Buka tab "Execution log" di bagian bawah layar untuk mengambil link Form dan link Spreadsheet!
 */

function createJadwalInEvaluationForm() {
  const formTitle = "Rapor Telemetri Regulasi Diri Jadwal-In! (Evaluasi Pelatihan UAS)";
  const formDescription = 
    "Halo Peserta Pelatihan Regulasi Diri & Anti-Prokrastinasi Jadwal-In!\n\n" +
    "Formulir ini digunakan untuk merekam data telemetri dan skor cermin regulasi diri (MAPS-15) kelompok kamu setelah menyelesaikan permainan.\n\n" +
    "PETUNJUK PENGISIAN:\n" +
    "1. Selesaikan permainan hingga muncul layar akhir (Ending & Cermin Regulasi Diri).\n" +
    "2. Masukkan nomor kelompokmu di kotak 'KELOMPOK' (misal: 01).\n" +
    "3. Klik tombol kuning 'SALIN KODE RAPOR (GOOGLE FORM)'.\n" +
    "4. Tempelkan (Paste / Ctrl+V) kode tersebut pada pertanyaan ke-3 di form ini.\n" +
    "5. Klik Kirim (Submit).";

  // 1. Buat Google Form
  const form = FormApp.create(formTitle);
  form.setDescription(formDescription);
  form.setIsQuiz(false);
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setConfirmationMessage(
    "Terima kasih! Kode rapor kelompok kalian telah berhasil direkam ke sistem.\n\n" +
    "Silakan sekarang buka Lembar Kerja LK-02 (Evaluasi Capaian & Transfer Skill Individu) dan diskusikan bersama fasilitator."
  );

  // Pertanyaan 1: Nomor Kelompok
  const groupChoices = [];
  for (let i = 1; i <= 12; i++) {
    const num = i < 10 ? "0" + i : "" + i;
    groupChoices.push("Kelompok " + num);
  }
  form.addListItem()
    .setTitle("1. Nomor Kelompok")
    .setHelpText("Pilih identitas kelompok kalian.")
    .setChoiceValues(groupChoices)
    .setRequired(true);

  // Pertanyaan 2: Sesi Permainan (Run)
  form.addMultipleChoiceItem()
    .setTitle("2. Sesi Permainan (Putaran Run)")
    .setHelpText("Pilih tahapan permainan yang baru saja kalian selesaikan.")
    .setChoiceValues([
      "Run #1 — Baseline (Sebelum Pembahasan Materi / LK-01)",
      "Run #2 — Evaluasi Akhir (Setelah Intervensi Strategi Regulasi Diri / LK-02)"
    ])
    .setRequired(true);

  // Pertanyaan 3: Kode Rapor (String Telemetri Kompak)
  form.addParagraphTextItem()
    .setTitle("3. Kode Rapor Game Jadwal-In!")
    .setHelpText("Tempelkan (Paste / Ctrl+V) kode rapor yang telah kamu salin dari tombol kuning di layar akhir game. Contoh: JADWALIN-V2|KEL:01|R:1|CHR:CHR-01|...")
    .setRequired(true);

  // Pertanyaan 4: Refleksi Singkat Dinamika Kelompok (Opsional)
  form.addParagraphTextItem()
    .setTitle("4. Catatan Refleksi Singkat Kelompok (Opsional)")
    .setHelpText("Tuliskan 1 hal yang paling menantang atau strategi regulasi diri yang paling berdampak bagi kelompok kalian selama run ini.")
    .setRequired(false);

  // 2. Buat Google Sheets Penampung & Hubungkan
  const ssTitle = "Database Respon & Analisis Rapor Jadwal-In (UAS Psikologi UPI)";
  const ss = SpreadsheetApp.create(ssTitle);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // 3. TAB 1: DATA_TERURAI_OTOMATIS (Ekstraksi Regex Real-Time dari Form Responses 1)
  const parseSheet = ss.insertSheet("DATA_TERURAI_OTOMATIS");
  const parseHeaders = [
    "Baris", "Timestamp", "Kelompok_Input", "Sesi_Run",
    "Kelompok_ID", "Run_No", "Karakter", "IPK", "Skor_Game",
    "LO1_Inisiasi", "LO2_ManajemenWaktu", "LO3_FokusPersistence", "Skor_Komposit",
    "Rata2_Latensi_dtk", "Persen_Impulsif", "Persen_Ragu",
    "Latensi_Ch1", "Latensi_Ch2", "Latensi_Ch3", "Latensi_Ch4",
    "Rasio_Aksi", "Top_Kartu", "Tag_Kategori", "Ganti_Tugas_x", "Arketipe", "Kode_Raw"
  ];
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setValues([parseHeaders]);
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setFontWeight("bold");
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setBackground("#0b2559");
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setFontColor("#ffffff");
  parseSheet.setFrozenRows(1);

  // Pasang Rumus Auto-Extract untuk 50 baris pertama
  for (let r = 2; r <= 50; r++) {
    const rawRef = "'Form Responses 1'!D" + r;
    const tsRef = "'Form Responses 1'!A" + r;
    const grpRef = "'Form Responses 1'!B" + r;
    const runRef = "'Form Responses 1'!C" + r;

    parseSheet.getRange(r, 1).setValue(r - 1);
    parseSheet.getRange(r, 2).setFormula(`=IF(${rawRef}="","", ${tsRef})`);
    parseSheet.getRange(r, 3).setFormula(`=IF(${rawRef}="","", ${grpRef})`);
    parseSheet.getRange(r, 4).setFormula(`=IF(${rawRef}="","", ${runRef})`);
    
    // Kelompok_ID
    parseSheet.getRange(r, 5).setFormula(`=IF(${rawRef}="","", IFERROR(REGEXEXTRACT(${rawRef}, "KEL:([0-9A-Za-z]+)"), ""))`);
    // Run_No
    parseSheet.getRange(r, 6).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "R:([0-9]+)")), ""))`);
    // Karakter
    parseSheet.getRange(r, 7).setFormula(`=IF(${rawRef}="","", IFERROR(REGEXEXTRACT(${rawRef}, "CHR:([A-Za-z0-9_-]+)"), ""))`);
    // IPK
    parseSheet.getRange(r, 8).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "GPA:([0-9.]+)")), ""))`);
    // Skor Game
    parseSheet.getRange(r, 9).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "SCR:([0-9]+)")), ""))`);
    // LO1 Inisiasi
    parseSheet.getRange(r, 10).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "MAPS:([0-9,]+)"), ","), 1, 1)), ""))`);
    // LO2 Waktu
    parseSheet.getRange(r, 11).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "MAPS:([0-9,]+)"), ","), 1, 2)), ""))`);
    // LO3 Fokus
    parseSheet.getRange(r, 12).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "MAPS:([0-9,]+)"), ","), 1, 3)), ""))`);
    // Komposit
    parseSheet.getRange(r, 13).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "MAPS:([0-9,]+)"), ","), 1, 4)), ""))`);
    // Latensi dtk
    parseSheet.getRange(r, 14).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "LAT:([0-9.]+)s")), ""))`);
    // % Impulsif
    parseSheet.getRange(r, 15).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "I([0-9.]+)%")), ""))`);
    // % Ragu
    parseSheet.getRange(r, 16).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "H([0-9.]+)%")), ""))`);
    // Ch1
    parseSheet.getRange(r, 17).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "CH_LAT:([0-9.,]+)"), ","), 1, 1)), ""))`);
    // Ch2
    parseSheet.getRange(r, 18).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "CH_LAT:([0-9.,]+)"), ","), 1, 2)), ""))`);
    // Ch3
    parseSheet.getRange(r, 19).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "CH_LAT:([0-9.,]+)"), ","), 1, 3)), ""))`);
    // Ch4
    parseSheet.getRange(r, 20).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(INDEX(SPLIT(REGEXEXTRACT(${rawRef}, "CH_LAT:([0-9.,]+)"), ","), 1, 4)), ""))`);
    // Rasio
    parseSheet.getRange(r, 21).setFormula(`=IF(${rawRef}="","", IFERROR(REGEXEXTRACT(${rawRef}, "RATIO:([A-Za-z0-9/]+)"), ""))`);
    // Top Kartu
    parseSheet.getRange(r, 22).setFormula(`=IF(${rawRef}="","", IFERROR(REGEXEXTRACT(${rawRef}, "TOP:([^|]+)"), ""))`);
    // Tags
    parseSheet.getRange(r, 23).setFormula(`=IF(${rawRef}="","", IFERROR(REGEXEXTRACT(${rawRef}, "TAGS:([^|]+)"), ""))`);
    // Task Switches
    parseSheet.getRange(r, 24).setFormula(`=IF(${rawRef}="","", IFERROR(VALUE(REGEXEXTRACT(${rawRef}, "SWTCH:([0-9]+)")), ""))`);
    // Arketipe
    parseSheet.getRange(r, 25).setFormula(`=IF(${rawRef}="","", IFERROR(REGEXEXTRACT(${rawRef}, "ARCH:([A-Za-z0-9_]+)"), ""))`);
    // Raw
    parseSheet.getRange(r, 26).setFormula(`=IF(${rawRef}="","", ${rawRef})`);
  }

  // 4. TAB 2: KOMPARASI_RUN1_VS_RUN2 (Menghitung Peningkatan Pre vs Post per Kelompok)
  const compSheet = ss.insertSheet("KOMPARASI_RUN1_VS_RUN2");
  const compHeaders = [
    "Kelompok",
    "LO1_Run1", "LO1_Run2", "Delta_LO1",
    "LO2_Run1", "LO2_Run2", "Delta_LO2",
    "LO3_Run1", "LO3_Run2", "Delta_LO3",
    "Komposit_Run1", "Komposit_Run2", "Delta_Komposit",
    "IPK_Run1", "IPK_Run2", "Delta_IPK",
    "Latensi_Run1", "Latensi_Run2", "Delta_Latensi",
    "Arketipe_Run1", "Arketipe_Run2"
  ];
  compSheet.getRange(1, 1, 1, compHeaders.length).setValues([compHeaders]);
  compSheet.getRange(1, 1, 1, compHeaders.length).setFontWeight("bold");
  compSheet.getRange(1, 1, 1, compHeaders.length).setBackground("#1e3a8a");
  compSheet.getRange(1, 1, 1, compHeaders.length).setFontColor("#ffffff");
  compSheet.setFrozenRows(1);

  for (let i = 1; i <= 12; i++) {
    const row = i + 1;
    const grpCode = i < 10 ? "0" + i : "" + i;
    compSheet.getRange(row, 1).setValue("Kelompok " + grpCode);

    // Rumus Look up Run 1 dan Run 2 dari DATA_TERURAI_OTOMATIS
    // LO1 Inisiasi: Col 10
    compSheet.getRange(row, 2).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$J$2:$J$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 3).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$J$2:$J$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
    compSheet.getRange(row, 4).setFormula(`=IF(OR(B${row}="-", C${row}="-"), "-", C${row}-B${row})`);

    // LO2 Manajemen Waktu: Col 11
    compSheet.getRange(row, 5).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$K$2:$K$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 6).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$K$2:$K$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
    compSheet.getRange(row, 7).setFormula(`=IF(OR(E${row}="-", F${row}="-"), "-", F${row}-E${row})`);

    // LO3 Fokus: Col 12
    compSheet.getRange(row, 8).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$L$2:$L$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 9).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$L$2:$L$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
    compSheet.getRange(row, 10).setFormula(`=IF(OR(H${row}="-", I${row}="-"), "-", I${row}-H${row})`);

    // Komposit: Col 13
    compSheet.getRange(row, 11).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$M$2:$M$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 12).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$M$2:$M$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
    compSheet.getRange(row, 13).setFormula(`=IF(OR(K${row}="-", L${row}="-"), "-", L${row}-K${row})`);

    // IPK: Col 8
    compSheet.getRange(row, 14).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$H$2:$H$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 15).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$H$2:$H$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
    compSheet.getRange(row, 16).setFormula(`=IF(OR(N${row}="-", O${row}="-"), "-", ROUND(O${row}-N${row}, 2))`);

    // Latensi: Col 14
    compSheet.getRange(row, 17).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$N$2:$N$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 18).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$N$2:$N$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
    compSheet.getRange(row, 19).setFormula(`=IF(OR(Q${row}="-", R${row}="-"), "-", ROUND(R${row}-Q${row}, 1))`);

    // Arketipe: Col 25
    compSheet.getRange(row, 20).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$Y$2:$Y$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 0)), "-")`);
    compSheet.getRange(row, 21).setFormula(`=IFERROR(INDEX(DATA_TERURAI_OTOMATIS!$Y$2:$Y$50, MATCH(1, (DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}")*(DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 0)), "-")`);
  }

  // 5. TAB 3: RINGKASAN_KELAS_UAS (Tabel Ringkas Bab 4 Makalah / Presentasi UAS)
  const sumSheet = ss.insertSheet("RINGKASAN_KELAS_UAS");
  sumSheet.getRange("A1").setValue("RINGKASAN EVALUASI PELATIHAN REGULASI DIRI (LEVEL 2 KIRKPATRICK)");
  sumSheet.getRange("A1").setFontWeight("bold").setFontSize(13);
  sumSheet.getRange("A2").setValue("Program Studi Psikologi UPI — Praktikum Intervensi Akademik Jadwal-In!");
  sumSheet.getRange("A2").setFontStyle("italic").setFontColor("#475569");

  const sumHeaders = [
    "Dimensi Evaluasi Regulasi Diri (MAPS-15)",
    "Rata-rata Pre (Run #1)",
    "Rata-rata Post (Run #2)",
    "Peningkatan Absolut (+Δ)",
    "Persentase Kenaikan (% Gain)",
    "Status Efektivitas Intervensi"
  ];
  sumSheet.getRange(4, 1, 1, sumHeaders.length).setValues([sumHeaders]);
  sumSheet.getRange(4, 1, 1, sumHeaders.length).setFontWeight("bold").setBackground("#0f766e").setFontColor("#ffffff");

  const dimNames = [
    "LO 1: Inisiasi Tugas (Mengatasi Core Procrastination)",
    "LO 2: Manajemen Waktu & Beban (Mengatasi Poor Time Management)",
    "LO 3: Ketahanan Fokus & Perisai (Mengatasi Work Disconnection)",
    "Skor Regulasi Diri Komposit (MAPS-15 Overall)",
    "Indeks Prestasi Kumulatif (IPK Akademik)",
    "Rata-rata Kecepatan Keputusan (Detik)"
  ];

  const colMapping = [
    { pre: "B", post: "C", delta: "D" }, // LO1
    { pre: "E", post: "F", delta: "G" }, // LO2
    { pre: "H", post: "I", delta: "J" }, // LO3
    { pre: "K", post: "L", delta: "M" }, // Komposit
    { pre: "N", post: "O", delta: "P" }, // IPK
    { pre: "Q", post: "R", delta: "S" }  // Latensi
  ];

  for (let k = 0; k < dimNames.length; k++) {
    const rIdx = k + 5;
    const m = colMapping[k];
    sumSheet.getRange(rIdx, 1).setValue(dimNames[k]);
    sumSheet.getRange(rIdx, 2).setFormula(`=IFERROR(ROUND(AVERAGE(KOMPARASI_RUN1_VS_RUN2!${m.pre}2:${m.pre}13), 2), "-")`);
    sumSheet.getRange(rIdx, 3).setFormula(`=IFERROR(ROUND(AVERAGE(KOMPARASI_RUN1_VS_RUN2!${m.post}2:${m.post}13), 2), "-")`);
    sumSheet.getRange(rIdx, 4).setFormula(`=IF(OR(B${rIdx}="-", C${rIdx}="-"), "-", ROUND(C${rIdx}-B${rIdx}, 2))`);
    sumSheet.getRange(rIdx, 5).setFormula(`=IF(OR(B${rIdx}="-", C${rIdx}="-", B${rIdx}=0), "-", TEXT((C${rIdx}-B${rIdx})/B${rIdx}, "+0.0%"))`);
    sumSheet.getRange(rIdx, 6).setFormula(`=IF(D${rIdx}="-", "Menunggu Data", IF(D${rIdx}>0, "✅ Meningkat Signifikan", IF(D${rIdx}=0, "➖ Tetap", "⚠️ Menurun")))`);
  }

  // Desain & Border
  sumSheet.getRange(4, 1, 7, sumHeaders.length).setBorder(true, true, true, true, true, true);
  compSheet.getRange(1, 1, 13, compHeaders.length).setBorder(true, true, true, true, true, true);

  // Output URL ke Execution Log
  const publishedUrl = form.getPublishedUrl();
  const editUrl = form.getEditUrl();
  const sheetUrl = ss.getUrl();

  Logger.log("==================================================================");
  Logger.log("🎉 GOOGLE FORM & SPREADSHEET ANALISIS OTOMATIS BERHASIL DIBUAT!");
  Logger.log("==================================================================");
  Logger.log("🔗 LINK FORM MAHASISWA: " + publishedUrl);
  Logger.log("✏️ LINK EDIT FORM: " + editUrl);
  Logger.log("📊 LINK SPREADSHEET HASIL: " + sheetUrl);
  Logger.log("==================================================================");
}
