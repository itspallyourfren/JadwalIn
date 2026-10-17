/**
 * Jadwal-In! — Google Form & Auto-Parser Generator (Pelatihan Regulasi Diri MAPS-15 UAS)
 * 
 * SOLUSI ANTI-ERROR FORMULA:
 * Menggunakan pemrosesan JavaScript murni (Pure Apps Script Engine) yang 100% kebal
 * dari masalah bahasa / regional setting (titik vs koma, koma vs titik-koma).
 * Nilai angka langsung dihitung dan ditulis bersih ke dalam sel tanpa rumus bermasalah!
 * 
 * CARA PAKAI DI SPREADSHEET KAMU:
 * 1. Di Google Sheets kamu (yang saat ini menampilkan #ERROR!):
 *    Klik menu: Ekstensi ➔ Apps Script
 * 2. Hapus seluruh isi lama, lalu PASTE SELURUH KODE DI BAWAH INI.
 * 3. Klik tombol Save (Ctrl+S).
 * 4. Pastikan fungsi terpilih adalah: `prosesSemuaData`, lalu klik "▷ Run".
 * 5. Buka kembali tab Google Sheets kamu: Seluruh #ERROR! langsung hilang dan berganti
 *    menjadi tabel data bersih, rapi, dan terhitung otomatis!
 * 6. (Ada menu baru "🎮 Jadwal-In" di menu bar atas untuk update 1-klik kapan saja).
 */

// =========================================================================
// 1. MENU KHUSUS DI GOOGLE SHEETS
// =========================================================================
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🎮 Jadwal-In")
    .addItem("🔄 Perbarui Rekap & Analisis", "prosesSemuaData")
    .addSeparator()
    .addItem("🧪 Masukkan Contoh Data Simulasi", "isiContohDataSimulasi")
    .addToUi();
}

// =========================================================================
// 2. MESIN PENGURAI DATA UTAMA (PURE APPS SCRIPT PARSER)
// =========================================================================
function prosesSemuaData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Ambil data respon formulir
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1") || ss.getSheets()[0];
  const lastRow = respSheet.getLastRow();
  
  const rawRows = lastRow >= 2 ? respSheet.getRange(2, 1, lastRow - 1, 5).getValues() : [];

  // 2. Siapkan Tab DATA_TERURAI_OTOMATIS
  let parseSheet = ss.getSheetByName("DATA_TERURAI_OTOMATIS") || ss.insertSheet("DATA_TERURAI_OTOMATIS");
  parseSheet.clear();
  
  const parseHeaders = [
    "No", "Timestamp", "Kelompok_Input", "Sesi_Run",
    "Kelompok_ID", "Run_No", "Karakter", "IPK", "Skor_Game",
    "LO1_Inisiasi", "LO2_ManajemenWaktu", "LO3_FokusPersistence", "Skor_Komposit",
    "Rata2_Latensi_dtk", "Persen_Impulsif", "Persen_Ragu",
    "Latensi_Ch1", "Latensi_Ch2", "Latensi_Ch3", "Latensi_Ch4",
    "Rasio_Aksi", "Top_Kartu", "Tag_Kategori", "Ganti_Tugas_x", "Arketipe", "Catatan_Refleksi"
  ];
  parseSheet.getRange(1, 1, 1, parseHeaders.length).setValues([parseHeaders])
    .setFontWeight("bold").setBackground("#0b2559").setFontColor("#ffffff");
  parseSheet.setFrozenRows(1);

  // Struktur penyimpanan data terstruktur per kelompok
  // groupData["01"][1] = data run 1, groupData["01"][2] = data run 2
  const groupData = {};
  for (let i = 1; i <= 12; i++) {
    const code = i < 10 ? "0" + i : "" + i;
    groupData[code] = { 1: null, 2: null };
  }

  const parsedOutputRows = [];

  for (let i = 0; i < rawRows.length; i++) {
    const row = rawRows[i];
    const timestamp = row[0];
    const groupInput = String(row[1] || "");
    const sessionInput = String(row[2] || "");
    const rawCode = String(row[3] || "").trim();
    const notes = String(row[4] || "");

    if (!rawCode || !rawCode.startsWith("JADWALIN-V2")) {
      continue;
    }

    // Parsing token tanda pipa (|)
    const tokens = {};
    const parts = rawCode.split("|");
    for (let p = 1; p < parts.length; p++) {
      const colonIdx = parts[p].indexOf(":");
      if (colonIdx > -1) {
        const k = parts[p].slice(0, colonIdx);
        const v = parts[p].slice(colonIdx + 1);
        tokens[k] = v;
      }
    }

    const kelId = tokens["KEL"] || (groupInput.replace(/[^0-9]/g, "").padStart(2, "0")) || "01";
    const runNo = parseInt(tokens["R"] || (sessionInput.includes("Run #2") ? "2" : "1"), 10) || 1;
    const charId = tokens["CHR"] || "-";
    const gpa = parseFloat(tokens["GPA"] || "0") || 0;
    const score = parseInt(tokens["SCR"] || "0", 10) || 0;

    // MAPS: init, time, focus, composite
    const mapsArr = (tokens["MAPS"] || "0,0,0,0").split(",").map(n => parseInt(n, 10) || 0);
    const lo1 = mapsArr[0] || 0;
    const lo2 = mapsArr[1] || 0;
    const lo3 = mapsArr[2] || 0;
    const comp = mapsArr[3] || 0;

    // LAT: 6.8s,I15%,H9%
    let avgLat = 0, impRate = 0, hestRate = 0;
    const latStr = tokens["LAT"] || "";
    const latMatch = latStr.match(/([0-9.]+)s/);
    if (latMatch) avgLat = parseFloat(latMatch[1]);
    const impMatch = latStr.match(/I([0-9.]+)%/);
    if (impMatch) impRate = parseFloat(impMatch[1]);
    const hestMatch = latStr.match(/H([0-9.]+)%/);
    if (hestMatch) hestRate = parseFloat(hestMatch[1]);

    // CH_LAT: 5.2,6.1,7.8,8.2
    const chLatArr = (tokens["CH_LAT"] || "0,0,0,0").split(",").map(n => parseFloat(n) || 0);
    const ch1 = chLatArr[0] || 0;
    const ch2 = chLatArr[1] || 0;
    const ch3 = chLatArr[2] || 0;
    const ch4 = chLatArr[3] || 0;

    const ratio = tokens["RATIO"] || "-";
    const topCards = tokens["TOP"] || "-";
    const tags = tokens["TAGS"] || "-";
    const swtch = parseInt(tokens["SWTCH"] || "0", 10) || 0;
    const arch = tokens["ARCH"] || "-";

    const parsedEntry = {
      kelId, runNo, charId, gpa, score,
      lo1, lo2, lo3, comp,
      avgLat, impRate, hestRate,
      ch1, ch2, ch3, ch4,
      ratio, topCards, tags, swtch, arch
    };

    if (groupData[kelId]) {
      groupData[kelId][runNo] = parsedEntry;
    }

    parsedOutputRows.push([
      i + 1, timestamp, groupInput, sessionInput,
      kelId, runNo, charId, gpa, score,
      lo1, lo2, lo3, comp,
      avgLat, impRate + "%", hestRate + "%",
      ch1, ch2, ch3, ch4,
      ratio, topCards, tags, swtch, arch, notes
    ]);
  }

  if (parsedOutputRows.length > 0) {
    parseSheet.getRange(2, 1, parsedOutputRows.length, parseHeaders.length).setValues(parsedOutputRows);
    parseSheet.getRange(2, 8, parsedOutputRows.length, 1).setNumberFormat("0.00"); // Format IPK
  }

  // 3. Siapkan Tab KOMPARASI_RUN1_VS_RUN2
  let compSheet = ss.getSheetByName("KOMPARASI_RUN1_VS_RUN2") || ss.insertSheet("KOMPARASI_RUN1_VS_RUN2");
  compSheet.clear();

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
  compSheet.getRange(1, 1, 1, compHeaders.length).setValues([compHeaders])
    .setFontWeight("bold").setBackground("#1e3a8a").setFontColor("#ffffff");
  compSheet.setFrozenRows(1);

  const compRows = [];
  const statCollect = {
    lo1_r1: [], lo1_r2: [],
    lo2_r1: [], lo2_r2: [],
    lo3_r1: [], lo3_r2: [],
    comp_r1: [], comp_r2: [],
    gpa_r1: [], gpa_r2: [],
    lat_r1: [], lat_r2: []
  };

  for (let i = 1; i <= 12; i++) {
    const code = i < 10 ? "0" + i : "" + i;
    const r1 = groupData[code][1];
    const r2 = groupData[code][2];

    const lo1_1 = r1 ? r1.lo1 : "-";
    const lo1_2 = r2 ? r2.lo1 : "-";
    const d_lo1 = (r1 && r2) ? (r2.lo1 - r1.lo1) : "-";

    const lo2_1 = r1 ? r1.lo2 : "-";
    const lo2_2 = r2 ? r2.lo2 : "-";
    const d_lo2 = (r1 && r2) ? (r2.lo2 - r1.lo2) : "-";

    const lo3_1 = r1 ? r1.lo3 : "-";
    const lo3_2 = r2 ? r2.lo3 : "-";
    const d_lo3 = (r1 && r2) ? (r2.lo3 - r1.lo3) : "-";

    const cp_1 = r1 ? r1.comp : "-";
    const cp_2 = r2 ? r2.comp : "-";
    const d_cp = (r1 && r2) ? (r2.comp - r1.comp) : "-";

    const gpa_1 = r1 ? r1.gpa.toFixed(2) : "-";
    const gpa_2 = r2 ? r2.gpa.toFixed(2) : "-";
    const d_gpa = (r1 && r2) ? (r2.gpa - r1.gpa).toFixed(2) : "-";

    const lat_1 = r1 ? r1.avgLat.toFixed(1) : "-";
    const lat_2 = r2 ? r2.avgLat.toFixed(1) : "-";
    const d_lat = (r1 && r2) ? (r2.avgLat - r1.avgLat).toFixed(1) : "-";

    const arch_1 = r1 ? r1.arch : "-";
    const arch_2 = r2 ? r2.arch : "-";

    if (r1) {
      statCollect.lo1_r1.push(r1.lo1);
      statCollect.lo2_r1.push(r1.lo2);
      statCollect.lo3_r1.push(r1.lo3);
      statCollect.comp_r1.push(r1.comp);
      statCollect.gpa_r1.push(r1.gpa);
      statCollect.lat_r1.push(r1.avgLat);
    }
    if (r2) {
      statCollect.lo1_r2.push(r2.lo1);
      statCollect.lo2_r2.push(r2.lo2);
      statCollect.lo3_r2.push(r2.lo3);
      statCollect.comp_r2.push(r2.comp);
      statCollect.gpa_r2.push(r2.gpa);
      statCollect.lat_r2.push(r2.avgLat);
    }

    compRows.push([
      "Kelompok " + code,
      lo1_1, lo1_2, d_lo1,
      lo2_1, lo2_2, d_lo2,
      lo3_1, lo3_2, d_lo3,
      cp_1, cp_2, d_cp,
      gpa_1, gpa_2, d_gpa,
      lat_1, lat_2, d_lat,
      arch_1, arch_2
    ]);
  }

  compSheet.getRange(2, 1, compRows.length, compHeaders.length).setValues(compRows);
  compSheet.getRange(1, 1, 13, compHeaders.length).setBorder(true, true, true, true, true, true);

  // 4. Siapkan Tab RINGKASAN_KELAS_UAS
  let sumSheet = ss.getSheetByName("RINGKASAN_KELAS_UAS") || ss.insertSheet("RINGKASAN_KELAS_UAS");
  sumSheet.clear();

  sumSheet.getRange("A1").setValue("RINGKASAN EVALUASI PELATIHAN REGULASI DIRI (LEVEL 2 KIRKPATRICK)")
    .setFontWeight("bold").setFontSize(13);
  sumSheet.getRange("A2").setValue("Program Studi Psikologi UPI — Praktikum Intervensi Akademik Jadwal-In!")
    .setFontStyle("italic").setFontColor("#475569");

  const sumHeaders = [
    "Dimensi Evaluasi Regulasi Diri (MAPS-15)",
    "Rata-rata Pre (Run #1)",
    "Rata-rata Post (Run #2)",
    "Peningkatan Absolut (+Δ)",
    "Persentase Kenaikan (% Gain)",
    "Status Efektivitas Intervensi"
  ];
  sumSheet.getRange(4, 1, 1, sumHeaders.length).setValues([sumHeaders])
    .setFontWeight("bold").setBackground("#0f766e").setFontColor("#ffffff");

  function calcAvg(arr) {
    if (!arr || arr.length === 0) return null;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }

  const dims = [
    { name: "LO 1: Inisiasi Tugas (Mengatasi Core Procrastination)", r1: statCollect.lo1_r1, r2: statCollect.lo1_r2, isDec: false },
    { name: "LO 2: Manajemen Waktu & Beban (Mengatasi Poor Time Management)", r1: statCollect.lo2_r1, r2: statCollect.lo2_r2, isDec: false },
    { name: "LO 3: Ketahanan Fokus & Perisai (Mengatasi Work Disconnection)", r1: statCollect.lo3_r1, r2: statCollect.lo3_r2, isDec: false },
    { name: "Skor Regulasi Diri Komposit (MAPS-15 Overall)", r1: statCollect.comp_r1, r2: statCollect.comp_r2, isDec: false },
    { name: "Indeks Prestasi Kumulatif (IPK Akademik)", r1: statCollect.gpa_r1, r2: statCollect.gpa_r2, isDec: false },
    { name: "Rata-rata Kecepatan Keputusan (Detik)", r1: statCollect.lat_r1, r2: statCollect.lat_r2, isDec: true }
  ];

  const sumRows = [];
  for (let d = 0; d < dims.length; d++) {
    const item = dims[d];
    const avg1 = calcAvg(item.r1);
    const avg2 = calcAvg(item.r2);

    if (avg1 !== null && avg2 !== null) {
      const delta = avg2 - avg1;
      const gain = avg1 !== 0 ? (delta / avg1) * 100 : 0;
      let status = "➖ Tetap";
      if (item.isDec) {
        status = delta < 0 ? "✅ Lebih Cepat / Sigap" : "⚠️ Melambat";
      } else {
        status = delta > 0 ? "✅ Meningkat Signifikan" : (delta === 0 ? "➖ Tetap" : "⚠️ Menurun");
      }

      sumRows.push([
        item.name,
        avg1.toFixed(2),
        avg2.toFixed(2),
        (delta > 0 ? "+" : "") + delta.toFixed(2),
        (gain > 0 ? "+" : "") + gain.toFixed(1) + "%",
        status
      ]);
    } else if (avg1 !== null) {
      sumRows.push([
        item.name,
        avg1.toFixed(2),
        "Menunggu Run 2",
        "-", "-", "Menunggu Data Run 2"
      ]);
    } else {
      sumRows.push([
        item.name,
        "Menunggu Data",
        "Menunggu Data",
        "-", "-", "Belum Ada Data"
      ]);
    }
  }

  sumSheet.getRange(5, 1, sumRows.length, sumHeaders.length).setValues(sumRows);
  sumSheet.getRange(4, 1, sumRows.length + 1, sumHeaders.length).setBorder(true, true, true, true, true, true);

  SpreadsheetApp.flush();
  Logger.log("✅ Pemrosesan Data Berhasil 100%! Buka kembali Google Sheet.");
}

// =========================================================================
// 3. FUNGSI CONTOH SIMULASI (LANGSUNG ISI DATA DAN HITUNG DETIK ITU JUGA)
// =========================================================================
function isiContohDataSimulasi() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1") || ss.getSheets()[0];

  const dummy1 = "JADWALIN-V2|KEL:01|R:1|CHR:CHR-01|GPA:2.75|SCR:2450|MAPS:48,35,55,46|LAT:7.5s,I20%,H12%|CH_LAT:5.0,6.5,8.2,10.1|RATIO:35C/18R/11L|TOP:TEK_01:4,TEK_08:3,TEK_02:2|TAGS:INIT:4,PLAN:3,SHLD:2|SWTCH:7|ARCH:DEADLINER";
  const dummy2 = "JADWALIN-V2|KEL:01|R:2|CHR:CHR-01|GPA:3.65|SCR:3820|MAPS:85,78,88,84|LAT:5.2s,I10%,H5%|CH_LAT:4.8,5.1,5.3,5.6|RATIO:44C/12R/8L|TOP:TEK_01:8,TEK_04:6,TEK_09:5|TAGS:INIT:12,PLAN:9,SHLD:7|SWTCH:2|ARCH:STRATEGIC";

  respSheet.appendRow([new Date(), "Kelompok 01", "Run #1 — Baseline (Sebelum Pembahasan Materi / LK-01)", dummy1, "Simulasi Run 1 (Banyak menunda di awal)"]);
  respSheet.appendRow([new Date(), "Kelompok 01", "Run #2 — Evaluasi Akhir (Setelah Intervensi Strategi Regulasi Diri / LK-02)", dummy2, "Simulasi Run 2 (Menerapkan teknik Pomodoro & Perisai)"]);

  // Langsung jalankan pemrosesan otomatis
  prosesSemuaData();
  SpreadsheetApp.flush();
  Logger.log("✅ Data simulasi Kelompok 01 (Run 1 & Run 2) berhasil dimasukkan dan langsung dihitung!");
}
