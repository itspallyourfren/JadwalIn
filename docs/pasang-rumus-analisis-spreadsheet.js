/**
 * Jadwal-In! — Mesin Analisis & Perhitungan Otomatis (Level 1, 2, 3, 4 Kirkpatrick)
 * Pasang di Spreadsheet: https://docs.google.com/spreadsheets/d/1FMSPGQEYwfVtoj_qcALfIJIj7EOyinvafnioPRwLwZY/edit
 * 
 * CARA PASANG (10 DETIK):
 * 1. Buka spreadsheet kamu (link di atas).
 * 2. Klik menu: Ekstensi ➔ Apps Script
 * 3. Hapus kode yang ada, lalu PASTE SELURUH KODE DI BAWAH INI.
 * 4. Tekan Ctrl+S (Save).
 * 5. Pilih fungsi `pasangSemuaTabPerhitungan`, lalu klik "▷ Run".
 *    (Beri izin otorisasi jika Google meminta: Review Permissions -> Advanced -> Allow).
 * 6. Buka kembali Google Sheets kamu:
 *    Semua tab perhitungan (DATA_TERURAI, KOMPARASI_RUN1_VS_RUN2, RINGKASAN_KELAS_UAS,
 *    REKAP_KEPUASAN_LEVEL1, & REKAP_CHECKIN_AWAL) LANGSUNG AKTIF DAN OTOMATIS MENGHITUNG!
 */

// =========================================================================
// 1. MENU KHUSUS DI GOOGLE SHEETS
// =========================================================================
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu("🎮 Jadwal-In Analisis")
    .addItem("🔄 Perbarui & Hitung Semua Analisis", "pasangSemuaTabPerhitungan")
    .addSeparator()
    .addItem("🧪 Masukkan Contoh Data Simulasi Lengkap", "isiDataSimulasiLengkap")
    .addItem("🗑️ Bersihkan Data Uji Coba (Sterilkan)", "bersihkanDataUjiCoba")
    .addToUi();
}

// Trigger otomatis: setiap ada form masuk, hitung seketika!
function onFormSubmit(e) {
  pasangSemuaTabPerhitungan();
}

// =========================================================================
// 2. MESIN UTAMA PERHITUNGAN & GENERATOR TAB ANALISIS
// =========================================================================
function pasangSemuaTabPerhitungan() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1") || ss.getSheets()[0];
  const lastRow = respSheet.getLastRow();
  const rawRows = lastRow >= 2 ? respSheet.getRange(2, 1, lastRow - 1, 18).getValues() : [];

  // Struktur penampung data per kelompok (Kelompok 01 - 12)
  const groupData = {};
  for (let i = 1; i <= 12; i++) {
    const code = i < 10 ? "0" + i : "" + i;
    groupData[code] = { 
      checkin: null,
      r1: null,
      r2: null,
      satisfaction: null
    };
  }

  const checkinRows = [];
  const parsedRunRows = [];
  const satisfactionRows = [];

  for (let i = 0; i < rawRows.length; i++) {
    const r = rawRows[i];
    const ts = r[0];
    const grpInput = String(r[1] || "");
    const sessionInput = String(r[2] || "");
    const grpNum = (grpInput.replace(/[^0-9]/g, "").padStart(2, "0")) || "01";

    // 1. Cek Data Check-in Awal (Kolom D, E, F)
    const stressVal = r[3];
    const delayVal = r[4];
    const emotionVal = r[5];
    if (stressVal !== "" && stressVal !== undefined) {
      const checkinEntry = {
        ts, grpNum,
        stress: Number(stressVal) || 0,
        delay: String(delayVal || "-"),
        emotion: String(emotionVal || "-")
      };
      if (groupData[grpNum]) groupData[grpNum].checkin = checkinEntry;
      checkinRows.push([
        checkinRows.length + 1, ts, "Kelompok " + grpNum,
        checkinEntry.stress, checkinEntry.delay, checkinEntry.emotion
      ]);
    }

    // 2. Cek Data Run 1 (Kolom G) atau Run 2 (Kolom I)
    const codeR1 = String(r[6] || "").trim();
    const notesR1 = String(r[7] || "");
    const codeR2 = String(r[8] || "").trim();
    const notesR2 = String(r[9] || "");

    function parseRawCode(rawCode, runDefault, notes) {
      if (!rawCode || !rawCode.startsWith("JADWALIN-V2")) return null;
      const tokens = {};
      const parts = rawCode.split("|");
      for (let p = 1; p < parts.length; p++) {
        const colonIdx = parts[p].indexOf(":");
        if (colonIdx > -1) tokens[parts[p].slice(0, colonIdx)] = parts[p].slice(colonIdx + 1);
      }
      const kelId = tokens["KEL"] || grpNum;
      const runNo = parseInt(tokens["R"] || runDefault, 10) || runDefault;
      const charId = tokens["CHR"] || "-";
      const gpa = parseFloat(tokens["GPA"] || "0") || 0;
      const score = parseInt(tokens["SCR"] || "0", 10) || 0;

      const mapsArr = (tokens["MAPS"] || "0,0,0,0").split(",").map(n => parseInt(n, 10) || 0);
      const lo1 = mapsArr[0] || 0, lo2 = mapsArr[1] || 0, lo3 = mapsArr[2] || 0, comp = mapsArr[3] || 0;

      let avgLat = 0, impRate = 0, hestRate = 0;
      const latStr = tokens["LAT"] || "";
      const latMatch = latStr.match(/([0-9.]+)s/);
      if (latMatch) avgLat = parseFloat(latMatch[1]);
      const impMatch = latStr.match(/I([0-9.]+)%/);
      if (impMatch) impRate = parseFloat(impMatch[1]);
      const hestMatch = latStr.match(/H([0-9.]+)%/);
      if (hestMatch) hestRate = parseFloat(hestMatch[1]);

      const chLatArr = (tokens["CH_LAT"] || "0,0,0,0").split(",").map(n => parseFloat(n) || 0);
      const ch1 = chLatArr[0] || 0, ch2 = chLatArr[1] || 0, ch3 = chLatArr[2] || 0, ch4 = chLatArr[3] || 0;

      const ratio = tokens["RATIO"] || "-";
      const topCards = tokens["TOP"] || "-";
      const tags = tokens["TAGS"] || "-";
      const swtch = parseInt(tokens["SWTCH"] || "0", 10) || 0;
      const arch = tokens["ARCH"] || "-";

      return {
        kelId, runNo, charId, gpa, score,
        lo1, lo2, lo3, comp,
        avgLat, impRate, hestRate,
        ch1, ch2, ch3, ch4,
        ratio, topCards, tags, swtch, arch, notes
      };
    }

    if (codeR1.startsWith("JADWALIN-V2")) {
      const p1 = parseRawCode(codeR1, 1, notesR1);
      if (p1 && groupData[grpNum]) {
        groupData[grpNum].r1 = p1;
        parsedRunRows.push([
          parsedRunRows.length + 1, ts, "Kelompok " + grpNum, "Run #1 Baseline",
          p1.kelId, p1.runNo, p1.charId, p1.gpa, p1.score,
          p1.lo1, p1.lo2, p1.lo3, p1.comp,
          p1.avgLat, p1.impRate + "%", p1.hestRate + "%",
          p1.ch1, p1.ch2, p1.ch3, p1.ch4,
          p1.ratio, p1.topCards, p1.tags, p1.swtch, p1.arch, p1.notes
        ]);
      }
    }

    if (codeR2.startsWith("JADWALIN-V2")) {
      const p2 = parseRawCode(codeR2, 2, notesR2);
      if (p2 && groupData[grpNum]) {
        groupData[grpNum].r2 = p2;
        parsedRunRows.push([
          parsedRunRows.length + 1, ts, "Kelompok " + grpNum, "Run #2 Pasca-Intervensi",
          p2.kelId, p2.runNo, p2.charId, p2.gpa, p2.score,
          p2.lo1, p2.lo2, p2.lo3, p2.comp,
          p2.avgLat, p2.impRate + "%", p2.hestRate + "%",
          p2.ch1, p2.ch2, p2.ch3, p2.ch4,
          p2.ratio, p2.topCards, p2.tags, p2.swtch, p2.arch, p2.notes
        ]);
      }
    }

    // 3. Cek Data 8 Aitem Kepuasan Level 1 (Kolom K s.d. R = index 10 s.d. 17)
    const l1_1 = Number(r[10]) || 0;
    const l1_2 = Number(r[11]) || 0;
    const l1_3 = Number(r[12]) || 0;
    const l1_4 = Number(r[13]) || 0;
    const l1_5 = Number(r[14]) || 0;
    const l1_6 = Number(r[15]) || 0;
    const l1_7 = Number(r[16]) || 0;
    const l1_8 = Number(r[17]) || 0;

    if (l1_1 > 0) {
      const totalScore = l1_1 + l1_2 + l1_3 + l1_4 + l1_5 + l1_6 + l1_7 + l1_8;
      const pctScore = (totalScore / 40) * 100;
      const satEntry = { l1_1, l1_2, l1_3, l1_4, l1_5, l1_6, l1_7, l1_8, totalScore, pctScore };
      if (groupData[grpNum]) groupData[grpNum].satisfaction = satEntry;

      satisfactionRows.push([
        satisfactionRows.length + 1, ts, "Kelompok " + grpNum,
        l1_1, l1_2, l1_3, l1_4, l1_5, l1_6, l1_7, l1_8,
        totalScore, pctScore.toFixed(1) + "%",
        pctScore >= 80 ? "Sangat Memuaskan" : (pctScore >= 70 ? "Memuaskan" : "Cukup")
      ]);
    }
  }

  // =========================================================================
  // BUAT TAB 1: DATA_TERURAI_OTOMATIS
  // =========================================================================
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
  if (parsedRunRows.length > 0) {
    parseSheet.getRange(2, 1, parsedRunRows.length, parseHeaders.length).setValues(parsedRunRows);
    parseSheet.getRange(2, 8, parsedRunRows.length, 1).setNumberFormat("0.00");
  }

  // =========================================================================
  // BUAT TAB 2: KOMPARASI_RUN1_VS_RUN2 (Delta Kenaikan Pre vs Post)
  // =========================================================================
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
  const statCollect = { lo1_r1: [], lo1_r2: [], lo2_r1: [], lo2_r2: [], lo3_r1: [], lo3_r2: [], comp_r1: [], comp_r2: [], gpa_r1: [], gpa_r2: [], lat_r1: [], lat_r2: [] };

  for (let i = 1; i <= 12; i++) {
    const code = i < 10 ? "0" + i : "" + i;
    const r1 = groupData[code].r1, r2 = groupData[code].r2;

    const lo1_1 = r1 ? r1.lo1 : "-", lo1_2 = r2 ? r2.lo1 : "-", d_lo1 = (r1 && r2) ? (r2.lo1 - r1.lo1) : "-";
    const lo2_1 = r1 ? r1.lo2 : "-", lo2_2 = r2 ? r2.lo2 : "-", d_lo2 = (r1 && r2) ? (r2.lo2 - r1.lo2) : "-";
    const lo3_1 = r1 ? r1.lo3 : "-", lo3_2 = r2 ? r2.lo3 : "-", d_lo3 = (r1 && r2) ? (r2.lo3 - r1.lo3) : "-";
    const cp_1 = r1 ? r1.comp : "-", cp_2 = r2 ? r2.comp : "-", d_cp = (r1 && r2) ? (r2.comp - r1.comp) : "-";
    const gpa_1 = r1 ? r1.gpa.toFixed(2) : "-", gpa_2 = r2 ? r2.gpa.toFixed(2) : "-", d_gpa = (r1 && r2) ? (r2.gpa - r1.gpa).toFixed(2) : "-";
    const lat_1 = r1 ? r1.avgLat.toFixed(1) : "-", lat_2 = r2 ? r2.avgLat.toFixed(1) : "-", d_lat = (r1 && r2) ? (r2.avgLat - r1.avgLat).toFixed(1) : "-";
    const arch_1 = r1 ? r1.arch : "-", arch_2 = r2 ? r2.arch : "-";

    if (r1) {
      statCollect.lo1_r1.push(r1.lo1); statCollect.lo2_r1.push(r1.lo2); statCollect.lo3_r1.push(r1.lo3);
      statCollect.comp_r1.push(r1.comp); statCollect.gpa_r1.push(r1.gpa); statCollect.lat_r1.push(r1.avgLat);
    }
    if (r2) {
      statCollect.lo1_r2.push(r2.lo1); statCollect.lo2_r2.push(r2.lo2); statCollect.lo3_r2.push(r2.lo3);
      statCollect.comp_r2.push(r2.comp); statCollect.gpa_r2.push(r2.gpa); statCollect.lat_r2.push(r2.avgLat);
    }

    compRows.push(["Kelompok " + code, lo1_1, lo1_2, d_lo1, lo2_1, lo2_2, d_lo2, lo3_1, lo3_2, d_lo3, cp_1, cp_2, d_cp, gpa_1, gpa_2, d_gpa, lat_1, lat_2, d_lat, arch_1, arch_2]);
  }
  compSheet.getRange(2, 1, compRows.length, compHeaders.length).setValues(compRows);
  compSheet.getRange(1, 1, 13, compHeaders.length).setBorder(true, true, true, true, true, true);

  // =========================================================================
  // BUAT TAB 3: RINGKASAN_KELAS_UAS (Level 2 & Level 4 Kirkpatrick)
  // =========================================================================
  let sumSheet = ss.getSheetByName("RINGKASAN_KELAS_UAS") || ss.insertSheet("RINGKASAN_KELAS_UAS");
  sumSheet.clear();
  sumSheet.getRange("A1").setValue("RINGKASAN EVALUASI PELATIHAN REGULASI DIRI (LEVEL 2 KIRKPATRICK)").setFontWeight("bold").setFontSize(13);
  sumSheet.getRange("A2").setValue("Program Studi Psikologi UPI — Praktikum Intervensi Akademik Jadwal-In!").setFontStyle("italic").setFontColor("#475569");

  const sumHeaders = ["Dimensi Evaluasi Regulasi Diri (MAPS-15)", "Rata-rata Pre (Run #1)", "Rata-rata Post (Run #2)", "Peningkatan Absolut (+Δ)", "Persentase Kenaikan (% Gain)", "Status Efektivitas Intervensi"];
  sumSheet.getRange(4, 1, 1, sumHeaders.length).setValues([sumHeaders]).setFontWeight("bold").setBackground("#0f766e").setFontColor("#ffffff");

  function calcAvg(arr) { return (!arr || arr.length === 0) ? null : arr.reduce((a, b) => a + b, 0) / arr.length; }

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
    const avg1 = calcAvg(item.r1), avg2 = calcAvg(item.r2);
    if (avg1 !== null && avg2 !== null) {
      const delta = avg2 - avg1;
      const gain = avg1 !== 0 ? (delta / avg1) * 100 : 0;
      let status = item.isDec ? (delta < 0 ? "✅ Lebih Cepat / Sigap" : "⚠️ Melambat") : (delta > 0 ? "✅ Meningkat Signifikan" : (delta === 0 ? "➖ Tetap" : "⚠️ Menurun"));
      sumRows.push([item.name, avg1.toFixed(2), avg2.toFixed(2), (delta > 0 ? "+" : "") + delta.toFixed(2), (gain > 0 ? "+" : "") + gain.toFixed(1) + "%", status]);
    } else if (avg1 !== null) {
      sumRows.push([item.name, avg1.toFixed(2), "Menunggu Run 2", "-", "-", "Menunggu Data Run 2"]);
    } else {
      sumRows.push([item.name, "Menunggu Data", "Menunggu Data", "-", "-", "Belum Ada Data"]);
    }
  }
  sumSheet.getRange(5, 1, sumRows.length, sumHeaders.length).setValues(sumRows);
  sumSheet.getRange(4, 1, sumRows.length + 1, sumHeaders.length).setBorder(true, true, true, true, true, true);

  // =========================================================================
  // BUAT TAB 4: REKAP_KEPUASAN_LEVEL1 (8 Aitem Likert 1-5 DOK-03)
  // =========================================================================
  let satSheet = ss.getSheetByName("REKAP_KEPUASAN_LEVEL1") || ss.insertSheet("REKAP_KEPUASAN_LEVEL1");
  satSheet.clear();
  satSheet.getRange("A1").setValue("REKAP EVALUASI REAKSI & KEPUASAN PESERTA (LEVEL 1 KIRKPATRICK)").setFontWeight("bold").setFontSize(13);
  satSheet.getRange("A2").setValue("Rujukan Rumus DOK-03: Rata-rata Skor per Peserta (Maks 40 Poin) & Target Kelas >= 80% (Sangat Memuaskan)").setFontStyle("italic").setFontColor("#475569");

  const satHeaders = ["No", "Timestamp", "Kelompok", "Aitem_1", "Aitem_2", "Aitem_3", "Aitem_4", "Aitem_5", "Aitem_6", "Aitem_7", "Aitem_8", "Total_Skor (Maks 40)", "Persentase_Kepuasan", "Kategori"];
  satSheet.getRange(4, 1, 1, satHeaders.length).setValues([satHeaders]).setFontWeight("bold").setBackground("#c2410c").setFontColor("#ffffff");
  satSheet.setFrozenRows(4);

  if (satisfactionRows.length > 0) {
    satSheet.getRange(5, 1, satisfactionRows.length, satHeaders.length).setValues(satisfactionRows);
    
    // Rata-rata Kelas Level 1 di bawah
    const rTot = satisfactionRows.length + 5;
    satSheet.getRange(rTot + 1, 3).setValue("RATA-RATA KELAS:").setFontWeight("bold");
    satSheet.getRange(rTot + 1, 13).setFormula(`=AVERAGE(M5:M${rTot})`).setFontWeight("bold").setNumberFormat("0.0%");
  }

  // =========================================================================
  // BUAT TAB 5: REKAP_CHECKIN_AWAL (Menit 00-10)
  // =========================================================================
  let cinSheet = ss.getSheetByName("REKAP_CHECKIN_AWAL") || ss.insertSheet("REKAP_CHECKIN_AWAL");
  cinSheet.clear();
  cinSheet.getRange("A1").setValue("CHECK-IN KONDISI & BEBAN EMOSIONAL AWAL PESERTA (MENIT 00-10)").setFontWeight("bold").setFontSize(13);
  cinSheet.getRange("A2").setValue("Data baseline emosional mahasiswa UPI sebelum memainkan simulasi Jadwal-In!").setFontStyle("italic").setFontColor("#475569");

  const cinHeaders = ["No", "Timestamp", "Kelompok", "Skor Stres Akademik (1-10)", "Frekuensi Prokrastinasi 2 Minggu Terakhir", "Emosi Dominan Menghadapi Tugas"];
  cinSheet.getRange(4, 1, 1, cinHeaders.length).setValues([cinHeaders]).setFontWeight("bold").setBackground("#6b21a8").setFontColor("#ffffff");
  cinSheet.setFrozenRows(4);

  if (checkinRows.length > 0) {
    cinSheet.getRange(5, 1, checkinRows.length, cinHeaders.length).setValues(checkinRows);
  }

  SpreadsheetApp.flush();
  Logger.log("✅ 5 TAB PERHITUNGAN OTOMATIS BERHASIL DIPASANG!");
}

// =========================================================================
// 3. FUNGSI UJI COBA SIMULASI LENGKAP (INSTAN COBA & HITUNG)
// =========================================================================
function isiDataSimulasiLengkap() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1") || ss.getSheets()[0];

  const dummy1 = "JADWALIN-V2|KEL:01|R:1|CHR:CHR-01|GPA:2.75|SCR:2450|MAPS:48,35,55,46|LAT:7.5s,I20%,H12%|CH_LAT:5.0,6.5,8.2,10.1|RATIO:35C/18R/11L|TOP:TEK_01:4,TEK_08:3,TEK_02:2|TAGS:INIT:4,PLAN:3,SHLD:2|SWTCH:7|ARCH:DEADLINER";
  const dummy2 = "JADWALIN-V2|KEL:01|R:2|CHR:CHR-01|GPA:3.65|SCR:3820|MAPS:85,78,88,84|LAT:5.2s,I10%,H5%|CH_LAT:4.8,5.1,5.3,5.6|RATIO:44C/12R/8L|TOP:TEK_01:8,TEK_04:6,TEK_09:5|TAGS:INIT:12,PLAN:9,SHLD:7|SWTCH:2|ARCH:STRATEGIC";

  // 1. Baris Check-in
  respSheet.appendRow([new Date(), "Kelompok 01", "Sesi Pembukaan: Check-In Kondisi Awal (Menit 00-10)", 8, "4 - Sering (Biasanya baru mulai H-2)", "Cemas & Overwhelmed (Bingung mau mulai dari mana)", "", "", "", "", "", "", "", "", "", "", "", ""]);
  // 2. Baris Run 1
  respSheet.appendRow([new Date(), "Kelompok 01", "Selesai Main Run #1: Kirim Kode Rapor Baseline (Menit 30-40)", "", "", "", dummy1, "Lupa rehat dan stres menumpuk", "", "", "", "", "", "", "", "", "", ""]);
  // 3. Baris Run 2 + 8 Aitem Kepuasan (Skor 5, 4, 5, 5, 4, 5, 5, 5)
  respSheet.appendRow([new Date(), "Kelompok 01", "Selesai Main Run #2: Kirim Kode Rapor & Evaluasi Akhir (Menit 70-85)", "", "", "", "", "", dummy2, "Teknik Pomodoro & Perisai Distraksi", 5, 4, 5, 5, 4, 5, 5, 5]);

  pasangSemuaTabPerhitungan();
  SpreadsheetApp.flush();
  Logger.log("✅ Data simulasi Kelompok 01 (Check-in, Run 1, Run 2, Kepuasan) berhasil masuk dan langsung dihitung!");
}

// =========================================================================
// 4. FUNGSI BERSIHKAN DATA UJI COBA SEBELUM HARI-H
// =========================================================================
function bersihkanDataUjiCoba() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let respSheet = ss.getSheetByName("Jawaban Formulir 1") || ss.getSheetByName("Form Responses 1") || ss.getSheets()[0];
  const lastRow = respSheet.getLastRow();
  if (lastRow >= 2) {
    respSheet.deleteRows(2, lastRow - 1);
  }
  pasangSemuaTabPerhitungan();
  SpreadsheetApp.flush();
  Logger.log("✅ Data uji coba berhasil dibersihkan! Spreadsheet siap 100% untuk kelas.");
}
