/**
 * Jadwal-In! — Google Form & Auto-Parser Generator (Pelatihan Regulasi Diri MAPS-15 UAS)
 * 
 * CARA PAKAI DI SPREADSHEET YANG SUDAH TERBUKA:
 * 1. Di Google Sheets kamu (yang ada tab "Jawaban Formulir 1"):
 *    Klik menu: Ekstensi ➔ Apps Script
 * 2. Hapus kode bawaan, lalu paste SELURUH isi file ini.
 * 3. Pilih fungsi: `setupAnalisisDiSheetIni`, lalu klik "▷ Run".
 *    (Beri izin otorisasi jika Google meminta: Review Permissions -> Advanced -> Allow).
 * 4. SELESAI! 3 tab analisis otomatis langsung muncul di samping tab Jawaban Formulir 1:
 *    - DATA_TERURAI_OTOMATIS (memecah kode rapor jadi kolom angka bersih)
 *    - KOMPARASI_RUN1_VS_RUN2 (menghitung delta peningkatan tiap kelompok)
 *    - RINGKASAN_KELAS_UAS (tabel ringkasan pre-post & % gain untuk laporan UAS)
 * 
 * BONUS:
 * Jalankan fungsi `isiContohDataSimulasi` jika ingin menguji dengan data contoh langsung!
 */

// =========================================================================
// FUNGSI UTAMA: Pasang Tab Analisis Langsung di Spreadsheet yang Sedang Aktif
// =========================================================================
function setupAnalisisDiSheetIni() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Deteksi sheet respon form bawaan
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1");
  if (!respSheet) {
    const sheets = ss.getSheets();
    respSheet = sheets.find(s => s.getFormUrl() !== null) || sheets[0];
  }
  const respName = respSheet.getName();

  // 2. Buat atau perbarui TAB 1: DATA_TERURAI_OTOMATIS
  let parseSheet = ss.getSheetByName("DATA_TERURAI_OTOMATIS");
  if (parseSheet) {
    parseSheet.clear();
  } else {
    parseSheet = ss.insertSheet("DATA_TERURAI_OTOMATIS");
  }

  const parseHeaders = [
    "Baris", "Timestamp", "Kelompok_Input", "Sesi_Run",
    "Kelompok_ID", "Run_No", "Karakter", "IPK", "Skor_Game",
    "LO1_Inisiasi", "LO2_ManajemenWaktu", "LO3_FokusPersistence", "Skor_Komposit",
    "Rata2_Latensi_dtk", "Persen_Impulsif", "Persen_Ragu",
    "Latensi_Ch1", "Latensi_Ch2", "Latensi_Ch3", "Latensi_Ch4",
    "Rasio_Aksi", "Top_Kartu", "Tag_Kategori", "Ganti_Tugas_x", "Arketipe", "Kode_Raw"
  ];
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setValues([parseHeaders]);
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setFontWeight("bold").setBackground("#0b2559").setFontColor("#ffffff");
  parseSheet.setFrozenRows(1);

  // Pasang Rumus Auto-Extract untuk 50 baris pertama
  for (let r = 2; r <= 50; r++) {
    const rawRef = `'${respName}'!D` + r;
    const tsRef = `'${respName}'!A` + r;
    const grpRef = `'${respName}'!B` + r;
    const runRef = `'${respName}'!C` + r;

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

  // 3. Buat atau perbarui TAB 2: KOMPARASI_RUN1_VS_RUN2
  let compSheet = ss.getSheetByName("KOMPARASI_RUN1_VS_RUN2");
  if (compSheet) {
    compSheet.clear();
  } else {
    compSheet = ss.insertSheet("KOMPARASI_RUN1_VS_RUN2");
  }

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
  compSheet.getRange(1, 1, 1, compHeaders.length).setFontWeight("bold").setBackground("#1e3a8a").setFontColor("#ffffff");
  compSheet.setFrozenRows(1);

  for (let i = 1; i <= 12; i++) {
    const row = i + 1;
    const grpCode = i < 10 ? "0" + i : "" + i;
    compSheet.getRange(row, 1).setValue("Kelompok " + grpCode);

    // Filter formula: lookup nilai Run 1 dan Run 2
    // LO1: Col J
    compSheet.getRange(row, 2).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$J$2:$J$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 3).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$J$2:$J$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
    compSheet.getRange(row, 4).setFormula(`=IF(OR(B${row}="-", C${row}="-"), "-", C${row}-B${row})`);

    // LO2: Col K
    compSheet.getRange(row, 5).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$K$2:$K$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 6).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$K$2:$K$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
    compSheet.getRange(row, 7).setFormula(`=IF(OR(E${row}="-", F${row}="-"), "-", F${row}-E${row})`);

    // LO3: Col L
    compSheet.getRange(row, 8).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$L$2:$L$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 9).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$L$2:$L$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
    compSheet.getRange(row, 10).setFormula(`=IF(OR(H${row}="-", I${row}="-"), "-", I${row}-H${row})`);

    // Komposit: Col M
    compSheet.getRange(row, 11).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$M$2:$M$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 12).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$M$2:$M$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
    compSheet.getRange(row, 13).setFormula(`=IF(OR(K${row}="-", L${row}="-"), "-", L${row}-K${row})`);

    // IPK: Col H
    compSheet.getRange(row, 14).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$H$2:$H$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 15).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$H$2:$H$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
    compSheet.getRange(row, 16).setFormula(`=IF(OR(N${row}="-", O${row}="-"), "-", ROUND(O${row}-N${row}, 2))`);

    // Latensi: Col N
    compSheet.getRange(row, 17).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$N$2:$N$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 18).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$N$2:$N$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
    compSheet.getRange(row, 19).setFormula(`=IF(OR(Q${row}="-", R${row}="-"), "-", ROUND(R${row}-Q${row}, 1))`);

    // Arketipe: Col Y
    compSheet.getRange(row, 20).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$Y$2:$Y$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=1), 1), "-")`);
    compSheet.getRange(row, 21).setFormula(`=IFERROR(INDEX(FILTER(DATA_TERURAI_OTOMATIS!$Y$2:$Y$50, DATA_TERURAI_OTOMATIS!$E$2:$E$50="${grpCode}", DATA_TERURAI_OTOMATIS!$F$2:$F$50=2), 1), "-")`);
  }

  // 4. Buat atau perbarui TAB 3: RINGKASAN_KELAS_UAS
  let sumSheet = ss.getSheetByName("RINGKASAN_KELAS_UAS");
  if (sumSheet) {
    sumSheet.clear();
  } else {
    sumSheet = ss.insertSheet("RINGKASAN_KELAS_UAS");
  }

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

  sumSheet.getRange(4, 1, 7, sumHeaders.length).setBorder(true, true, true, true, true, true);
  compSheet.getRange(1, 1, 13, compHeaders.length).setBorder(true, true, true, true, true, true);

  SpreadsheetApp.flush();
  Logger.log("✅ 3 Tab Analisis Berhasil Dipasang!");
}

// =========================================================================
// FUNGSI BONUS: Masukkan 2 Baris Data Contoh Simulasi (Untuk Uji Coba Cepat)
// =========================================================================
function isiContohDataSimulasi() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1") || ss.getSheets()[0];

  const dummy1 = "JADWALIN-V2|KEL:01|R:1|CHR:CHR-01|GPA:2.75|SCR:2450|MAPS:48,35,55,46|LAT:7.5s,I20%,H12%|CH_LAT:5.0,6.5,8.2,10.1|RATIO:35C/18R/11L|TOP:TEK_01:4,TEK_08:3,TEK_02:2|TAGS:INIT:4,PLAN:3,SHLD:2|SWTCH:7|ARCH:DEADLINER";
  const dummy2 = "JADWALIN-V2|KEL:01|R:2|CHR:CHR-01|GPA:3.65|SCR:3820|MAPS:85,78,88,84|LAT:5.2s,I10%,H5%|CH_LAT:4.8,5.1,5.3,5.6|RATIO:44C/12R/8L|TOP:TEK_01:8,TEK_04:6,TEK_09:5|TAGS:INIT:12,PLAN:9,SHLD:7|SWTCH:2|ARCH:STRATEGIC";

  respSheet.appendRow([new Date(), "Kelompok 01", "Run #1 — Baseline (Sebelum Pembahasan Materi / LK-01)", dummy1, "Simulasi Run 1 (Banyak menunda di awal)"]);
  respSheet.appendRow([new Date(), "Kelompok 01", "Run #2 — Evaluasi Akhir (Setelah Intervensi Strategi Regulasi Diri / LK-02)", dummy2, "Simulasi Run 2 (Menerapkan teknik Pomodoro & Perisai)"]);

  SpreadsheetApp.flush();
  Logger.log("✅ Data simulasi Kelompok 01 (Run 1 & Run 2) berhasil dimasukkan! Buka tab KOMPARASI dan RINGKASAN.");
}
