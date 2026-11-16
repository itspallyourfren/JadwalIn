// docs/GOOGLE_APPS_SCRIPT_WEBHOOK_V3.gs
// Google Apps Script Web App V4 (4-Sheet Research Architecture) untuk Jadwal-In!
//
// CARA PAKAI / UPDATE DI GOOGLE APPS SCRIPT:
// 1. Copy seluruh kode ini ke editor Apps Script, lalu Save (Ctrl+S).
// 2. Pilih fungsi "setupSheets" di dropdown atas editor, lalu klik "Run / Jalankan".
//    -> Otomatis membuat/memperbarui 4 Sheet:
//       (1) Data_Utama_Run         : Data bersih per run (46 kolom siap SPSS/R/JASP)
//       (2) Full_Gameplay_Record   : Log aksi lengkap + replayBundleBase64 untuk External Inspector
//       (3) Ringkasan_Psikometri   : Deskriptif lengkap (Mean, Median, Modus, SD, Varian, SE, Min/Max/Range, Q1/Q3/IQR, Skewness, Kurtosis)
//                                    + Matriks Korelasi Pearson (r) & Regresi Linear (Y = a + bX, R^2) + Conditional Formatting
//       (4) Panduan_Mekanisme_Riset: Kamus Teori, Definisi Operasional, & Panduan Interpretasi Statistik
// 3. Deploy -> Manage deployments -> Edit -> New version -> Deploy.

var DATA_SHEET_NAME = 'Data_Utama_Run';
var RECORD_SHEET_NAME = 'Full_Gameplay_Record';
var SUMMARY_SHEET_NAME = 'Ringkasan_Psikometri';
var GUIDE_SHEET_NAME = 'Panduan_Mekanisme_Riset';
var SIGNATURE_FOLDER_NAME = 'JadwalIn_Signatures';

/**
 * Pemisah argumen rumus terkunci untuk Google Sheets sistem Indonesia (';').
 */
var SEP = ';';

/**
 * Jalankan fungsi ini secara manual di editor Apps Script ('setupSheets' -> Run)
 * untuk membuat atau menyegarkan seluruh 4 sheet, rumus, dan conditional formatting.
 */
function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sep = SEP;

  var dataSheet = ss.getSheetByName(DATA_SHEET_NAME) || ss.insertSheet(DATA_SHEET_NAME);
  ensureDataHeaders(dataSheet);

  var recordSheet = ss.getSheetByName(RECORD_SHEET_NAME) || ss.insertSheet(RECORD_SHEET_NAME);
  ensureRecordHeaders(recordSheet);

  var summarySheet = ss.getSheetByName(SUMMARY_SHEET_NAME) || ss.insertSheet(SUMMARY_SHEET_NAME);
  buildSummarySheet(summarySheet, sep);

  var guideSheet = ss.getSheetByName(GUIDE_SHEET_NAME) || ss.insertSheet(GUIDE_SHEET_NAME);
  buildGuideSheet(guideSheet);

  getOrCreateSignatureFolder();
}

function getOrCreateSignatureFolder() {
  var folders = DriveApp.getFoldersByName(SIGNATURE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(SIGNATURE_FOLDER_NAME);
}

function saveSignatureToDrive(userId, dataUrl) {
  if (!dataUrl || dataUrl.indexOf('data:image/png;base64,') !== 0) {
    return 'NO_SIGNATURE';
  }
  try {
    var folder = getOrCreateSignatureFolder();
    var fileName = 'SIG_' + userId + '.png';
    var existing = folder.getFilesByName(fileName);
    if (existing.hasNext()) return existing.next().getUrl();
    var base64 = dataUrl.replace('data:image/png;base64,', '');
    var blob = Utilities.newBlob(Utilities.base64Decode(base64), 'image/png', fileName);
    var file = folder.createFile(blob);
    return file.getUrl();
  } catch (err) {
    return 'ERR_DRIVE: ' + err.toString();
  }
}

function ensureDataHeaders(sheet) {
  var headers = [
    'runId', 'timestamp', 'anonymousUserId', 'runSequenceNumber', 'playerLocale',
    'age', 'ageGroup', 'activityStatus', 'gender', 'signatureMeta', 'signatureDriveUrl',
    'characterId', 'finalGpa', 'finalScore', 'finalEndingId', 'finalStress', 'finalJoy', 'finalEnergy',
    'totalCyclesCompleted', 'completedTasksCount', 'absenceCount',
    'mapsInitiationScore', 'mapsTimeMgmtScore', 'mapsFocusScore', 'mapsOverallScore', 'archetypeId', 'archetypeTitle',
    'srlPlanningRatio', 'srlMonitoringRatio', 'srlOverallScore',
    'copingProblemFocusedRate', 'copingAvoidantRate', 'copingDominantStyle',
    'burnoutHighStressBabak', 'burnoutLowJoyBabak', 'burnoutOverloadNights', 'burnoutRiskIndex',
    'avgLatencySeconds', 'impulsiveRate', 'hesitationRate', 'taskSwitchCount', 'decisionStyleLabel',
    'used85ClutchRule', 'avgSubmitProgressPct', 'perfectionismTendency', 'topCards',
    'optionalTasksOfferedCount', 'optionalTasksAcceptedCount', 'optionalTasksCompletedCount',
    'optionalCategoryBreakdown', 'competitionIpkBonus', 'endgameChoice', 'closingLifeQualityCardsUsed'
  ];
  if (sheet.getLastRow() > 0) {
    var existingCols = sheet.getLastColumn();
    if (existingCols < headers.length) {
      var missing = headers.slice(existingCols);
      sheet.getRange(1, existingCols + 1, 1, missing.length)
        .setValues([missing])
        .setFontWeight('bold')
        .setBackground('#3D2614')
        .setFontColor('#FAF6EE');
    }
    return;
  }
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length)
    .setFontWeight('bold')
    .setBackground('#3D2614')
    .setFontColor('#FAF6EE');
  sheet.setFrozenRows(1);
}

function ensureRecordHeaders(sheet) {
  if (sheet.getLastRow() > 0) return;
  var headers = [
    'runId', 'timestamp', 'anonymousUserId', 'characterId', 'finalEndingId', 'finalGpa',
    'actionHistoryJson', 'tasksSnapshotJson', 'courseGradesJson', 'courseUnderstandingJson',
    'deckAndConditionsJson', 'replayBundleBase64'
  ];
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length)
    .setFontWeight('bold')
    .setBackground('#3D2614')
    .setFontColor('#FAF6EE');
  sheet.setFrozenRows(1);
}

function buildSummarySheet(sheet, sep) {
  sheet.clear();
  sheet.clearConditionalFormatRules();
  var existingCharts = sheet.getCharts();
  for (var ch = 0; ch < existingCharts.length; ch++) {
    sheet.removeChart(existingCharts[ch]);
  }

  var d = DATA_SHEET_NAME;
  var rows = [];

  // Banner
  rows.push(['DASHBOARD PSIKOMETRIKA, DESKRIPTIF & INFERENSIAL OTOMATIS (JADWAL-IN!)', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);
  rows.push(['A. RINGKASAN POPULASI', 'Nilai', 'Keterangan', '', '', '', '', '', '', '', '', '', '', '', '', '']);
  rows.push(['Total Run Tercatat (N)', '=COUNTA(' + d + '!A2:A)', 'Jumlah seluruh sesi bermain yang masuk', '', '', '', '', '', '', '', '', '', '', '', '', '']);
  rows.push(['Total Partisipan Unik', '=IF(COUNTA(' + d + '!C2:C)=0' + sep + ' 0' + sep + ' COUNTA(UNIQUE(' + d + '!C2:C)))', 'Berdasarkan anonymousUserId', '', '', '', '', '', '', '', '', '', '', '', '', '']);
  rows.push(['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);

  // B. Descriptive Statistics for ALL 27 Numeric Columns
  rows.push([
    'B. STATISTIK DESKRIPTIF LENGKAP (SELURUH VARIABEL & INDIKATOR NUMERIK)',
    'N', 'Mean', 'Median', 'Modus', 'SD', 'Variance', 'SE (Mean)', 'Min', 'Max', 'Range', 'Q1', 'Q3', 'IQR', 'Skewness', 'Kurtosis'
  ]);

  var numericVars = [
    ['Usia Partisipan (Tahun)', 'F'],
    ['Urutan Run ke- (Sequence)', 'D'],
    ['IPK Akhir Semester (0.00 - 4.00)', 'M'],
    ['Skor Akhir Semester', 'N'],
    ['Stres Akhir (0 - 10)', 'P'],
    ['Joy Akhir (0 - 10)', 'Q'],
    ['Energi Akhir (0 - 10)', 'R'],
    ['Total Cycle Diselesaikan (1 - 16)', 'S'],
    ['Jumlah Tugas Tuntas', 'T'],
    ['Jumlah Bolos Kuliah', 'U'],
    ['MAPS-15: Inisiasi Tugas (0 - 100)', 'V'],
    ['MAPS-15: Manajemen Waktu (0 - 100)', 'W'],
    ['MAPS-15: Ketekunan Fokus (0 - 100)', 'X'],
    ['MAPS-15: Skor Regulasi Total (0 - 100)', 'Y'],
    ['SRL: Rasio Perencanaan / Planning (%)', 'AB'],
    ['SRL: Rasio Monitoring Istirahat (%)', 'AC'],
    ['SRL: Skor Keseluruhan (0 - 100)', 'AD'],
    ['Coping: Problem-Focused Rate (%)', 'AE'],
    ['Coping: Avoidant Coping Rate (%)', 'AF'],
    ['Burnout: Babak Stres Tinggi (>=8)', 'AH'],
    ['Burnout: Babak Joy Rendah (<=2)', 'AI'],
    ['Burnout: Malam Overload (>=8)', 'AJ'],
    ['Burnout: Indeks Risiko Total (0 - 100)', 'AK'],
    ['Decision: Rerata Latensi (Detik)', 'AL'],
    ['Decision: Laju Impulsif <2.5s (%)', 'AM'],
    ['Decision: Laju Ragu-Ragu >15s (%)', 'AN'],
    ['Decision: Jumlah Ganti Tugas (Task Switch)', 'AO'],
    ['Perfeksionisme: Rerata Progres Kumpul (%)', 'AR'],
    ['Tugas Opsional: Jumlah Ditawarkan', 'AU'],
    ['Tugas Opsional: Jumlah Diterima', 'AV'],
    ['Tugas Opsional: Jumlah Tuntas', 'AW'],
    ['Tugas Opsional: Bonus IPK Perlombaan', 'AY']
  ];

  var descStartRow = 7;
  for (var i = 0; i < numericVars.length; i++) {
    var label = numericVars[i][0];
    var col = numericVars[i][1];
    var rng = d + '!' + col + '2:' + col;
    rows.push([
      label,
      '=COUNT(' + rng + ')',
      '=IF(COUNT(' + rng + ')=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(AVERAGE(' + rng + ')' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(MEDIAN(' + rng + ')' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(MODE(' + rng + ')' + sep + ' 2)' + sep + ' "Tidak ada"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(STDEV(' + rng + ')' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(VAR(' + rng + ')' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(STDEV(' + rng + ')/SQRT(COUNT(' + rng + '))' + sep + ' 3)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')=0' + sep + ' "-"' + sep + ' IFERROR(MIN(' + rng + ')' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')=0' + sep + ' "-"' + sep + ' IFERROR(MAX(' + rng + ')' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(MAX(' + rng + ')-MIN(' + rng + ')' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(QUARTILE(' + rng + sep + ' 1)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(QUARTILE(' + rng + sep + ' 3)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<2' + sep + ' "-"' + sep + ' IFERROR(ROUND(QUARTILE(' + rng + sep + ' 3)-QUARTILE(' + rng + sep + ' 1)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<3' + sep + ' "-"' + sep + ' IFERROR(ROUND(SKEW(' + rng + ')' + sep + ' 3)' + sep + ' "-"))',
      '=IF(COUNT(' + rng + ')<4' + sep + ' "-"' + sep + ' IFERROR(ROUND(KURT(' + rng + ')' + sep + ' 3)' + sep + ' "-"))'
    ]);
  }
  var descEndRow = descStartRow + numericVars.length - 1;

  rows.push(['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);

  // C. Inferential Statistics: Pearson Correlation (r) & Simple Linear Regression (Y = a + bX)
  var infHeaderRow = rows.length + 1;
  rows.push([
    'C. ANALISIS INFERENSIAL (KORELASI PEARSON & REGRESI LINEAR SEDERHANA)',
    'Prediktor (X)', 'Outcome (Y)', 'r (Pearson)', 'R² (Determinasi)', 'Slope (b)', 'Intercept (a)', 'Persamaan Regresi', 'Interpretasi Kekuatan Hubungan', '', '', '', '', '', '', ''
  ]);

  var hypotheses = [
    ['H1: Regulasi Diri (MAPS-15) -> IPK', 'MAPS-15 Overall', 'Final GPA', 'Y', 'M'],
    ['H2: Self-Regulated Learning -> IPK', 'SRL Overall', 'Final GPA', 'AD', 'M'],
    ['H3: Risiko Burnout -> IPK', 'Burnout Risk Index', 'Final GPA', 'AK', 'M'],
    ['H4: Task Switching -> IPK', 'Task Switch Count', 'Final GPA', 'AO', 'M'],
    ['H5: Latensi Keputusan -> MAPS-15', 'Avg Latency (s)', 'MAPS-15 Overall', 'AL', 'Y'],
    ['H6: Problem-Focused Coping -> Burnout', 'Problem-Focused %', 'Burnout Risk', 'AE', 'AK'],
    ['H7: Usia -> Regulasi Diri (MAPS-15)', 'Age (Tahun)', 'MAPS-15 Overall', 'F', 'Y'],
    ['H8: SRL Planning -> Manajemen Waktu', 'SRL Planning %', 'MAPS Time Mgmt', 'AB', 'W']
  ];

  var infStartRow = rows.length + 1;
  for (var h = 0; h < hypotheses.length; h++) {
    var hTitle = hypotheses[h][0];
    var xName = hypotheses[h][1];
    var yName = hypotheses[h][2];
    var xCol = d + '!' + hypotheses[h][3] + '2:' + hypotheses[h][3];
    var yCol = d + '!' + hypotheses[h][4] + '2:' + hypotheses[h][4];
    var rCell = 'D' + (rows.length + 1);

    rows.push([
      hTitle,
      xName,
      yName,
      '=IF(COUNT(' + xCol + ')<3' + sep + ' "-"' + sep + ' IFERROR(ROUND(CORREL(' + yCol + sep + ' ' + xCol + ')' + sep + ' 3)' + sep + ' "-"))',
      '=IF(COUNT(' + xCol + ')<3' + sep + ' "-"' + sep + ' IFERROR(ROUND(RSQ(' + yCol + sep + ' ' + xCol + ')' + sep + ' 3)' + sep + ' "-"))',
      '=IF(COUNT(' + xCol + ')<3' + sep + ' "-"' + sep + ' IFERROR(ROUND(SLOPE(' + yCol + sep + ' ' + xCol + ')' + sep + ' 4)' + sep + ' "-"))',
      '=IF(COUNT(' + xCol + ')<3' + sep + ' "-"' + sep + ' IFERROR(ROUND(INTERCEPT(' + yCol + sep + ' ' + xCol + ')' + sep + ' 3)' + sep + ' "-"))',
      '=IF(' + rCell + '="-"' + sep + ' "Butuh min. 3 data bervariasi"' + sep + ' "Y = " & F' + (rows.length + 1) + ' & "X + " & G' + (rows.length + 1) + ')',
      '=IF(' + rCell + '="-"' + sep + ' "Menunggu data"' + sep + ' IF(ABS(' + rCell + ')>=0,7' + sep + ' "Kuat"' + sep + ' IF(ABS(' + rCell + ')>=0,4' + sep + ' "Sedang"' + sep + ' IF(ABS(' + rCell + ')>=0,2' + sep + ' "Lemah"' + sep + ' "Sangat Lemah / Tidak Berkorelasi"))))',
      '', '', '', '', '', '', ''
    ]);
  }
  var infEndRow = infStartRow + hypotheses.length - 1;

  rows.push(['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '']);

  // D. Breakdown by Activity Status
  var grpHeaderRow = rows.length + 1;
  rows.push([
    'D. PERBANDINGAN BERDASARKAN STATUS AKTIVITAS',
    'Jumlah Run (N)', 'Mean IPK', 'Mean MAPS-15', 'Mean SRL', 'Mean Burnout Risk', 'Mean Task Switch', '', '', '', '', '', '', '', '', ''
  ]);
  var activities = [
    ['SMP (Pelajar SMP)', 'SMP'],
    ['SMA (Pelajar SMA/SMK)', 'SMA'],
    ['MAHASISWA', 'MAHASISWA'],
    ['BEKERJA', 'BEKERJA'],
    ['NON_AKTIF (Tidak Sekolah/Kuliah/Kerja)', 'NON_AKTIF']
  ];
  for (var a = 0; a < activities.length; a++) {
    var actLabel = activities[a][0];
    var actCode = activities[a][1];
    var actRng = d + '!H2:H';
    rows.push([
      actLabel,
      '=COUNTIF(' + actRng + sep + ' "' + actCode + '")',
      '=IF(COUNTIF(' + actRng + sep + ' "' + actCode + '")=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(AVERAGEIF(' + actRng + sep + ' "' + actCode + '"' + sep + ' ' + d + '!M2:M)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNTIF(' + actRng + sep + ' "' + actCode + '")=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(AVERAGEIF(' + actRng + sep + ' "' + actCode + '"' + sep + ' ' + d + '!Y2:Y)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNTIF(' + actRng + sep + ' "' + actCode + '")=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(AVERAGEIF(' + actRng + sep + ' "' + actCode + '"' + sep + ' ' + d + '!AD2:AD)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNTIF(' + actRng + sep + ' "' + actCode + '")=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(AVERAGEIF(' + actRng + sep + ' "' + actCode + '"' + sep + ' ' + d + '!AK2:AK)' + sep + ' 2)' + sep + ' "-"))',
      '=IF(COUNTIF(' + actRng + sep + ' "' + actCode + '")=0' + sep + ' "-"' + sep + ' IFERROR(ROUND(AVERAGEIF(' + actRng + sep + ' "' + actCode + '"' + sep + ' ' + d + '!AO2:AO)' + sep + ' 2)' + sep + ' "-"))',
      '', '', '', '', '', '', '', '', ''
    ]);
  }

  sheet.getRange(1, 1, rows.length, 16).setValues(rows);

  // Styling & Border Tabel Otomatis (tanpa merge di baris 1 agar setFrozenColumns(1) lancar)
  sheet.getRange(1, 1, 1, 16).setFontWeight('bold').setFontSize(12).setBackground('#3D2614').setFontColor('#FAF6EE');

  // Tabel A: Populasi (baris 2-4, kolom 1-3)
  sheet.getRange(2, 1, 1, 3).setFontWeight('bold').setBackground('#EADBCE');
  sheet.getRange(2, 1, 3, 3).setBorder(true, true, true, true, true, true, '#B8A286', SpreadsheetApp.BorderStyle.SOLID);

  // Tabel B: Statistik Deskriptif (baris 6 s.d. descEndRow, kolom 1-16)
  sheet.getRange(6, 1, 1, 16).setFontWeight('bold').setBackground('#EADBCE');
  sheet.getRange(6, 1, descEndRow - 5, 16).setBorder(true, true, true, true, true, true, '#B8A286', SpreadsheetApp.BorderStyle.SOLID);
  for (var r = descStartRow; r <= descEndRow; r++) {
    if (r % 2 === 1) sheet.getRange(r, 1, 1, 16).setBackground('#FAF6EE');
  }

  // Tabel C: Analisis Inferensial (baris infHeaderRow s.d. infEndRow, kolom 1-9)
  sheet.getRange(infHeaderRow, 1, 1, 9).setFontWeight('bold').setBackground('#EADBCE');
  sheet.getRange(infHeaderRow, 1, infEndRow - infHeaderRow + 1, 9).setBorder(true, true, true, true, true, true, '#B8A286', SpreadsheetApp.BorderStyle.SOLID);
  for (var ir = infStartRow; ir <= infEndRow; ir++) {
    if (ir % 2 === 1) sheet.getRange(ir, 1, 1, 9).setBackground('#FAF6EE');
  }

  // Tabel D: Status Aktivitas (baris grpHeaderRow s.d. grpHeaderRow+5, kolom 1-7)
  sheet.getRange(grpHeaderRow, 1, 1, 7).setFontWeight('bold').setBackground('#EADBCE');
  sheet.getRange(grpHeaderRow, 1, 6, 7).setBorder(true, true, true, true, true, true, '#B8A286', SpreadsheetApp.BorderStyle.SOLID);

  sheet.setColumnWidth(1, 320);
  for (var c = 2; c <= 16; c++) {
    sheet.setColumnWidth(c, c === 8 || c === 9 ? 190 : 105);
  }
  sheet.setFrozenColumns(1);

  // Conditional Formatting: Highlight positive/high scores & burnout risks
  var rules = [];
  // MAPS-15 & SRL & Coping Problem-Focused Mean (Rows 17-24, Col C)
  var posRange = sheet.getRange('C17:C24');
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(67).setBackground('#DCFCE7').setFontColor('#166534').setRanges([posRange]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(34, 66.99).setBackground('#FEF9C3').setFontColor('#854D0E').setRanges([posRange]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(34).setBackground('#FEE2E2').setFontColor('#991B1B').setRanges([posRange]).build());

  // Burnout Risk Index Mean (Row 29, Col C)
  var riskRange = sheet.getRange('C29:C29');
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(60).setBackground('#FEE2E2').setFontColor('#991B1B').setRanges([riskRange]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberBetween(30, 59.99).setBackground('#FEF9C3').setFontColor('#854D0E').setRanges([riskRange]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberLessThan(30).setBackground('#DCFCE7').setFontColor('#166534').setRanges([riskRange]).build());

  // Pearson Correlation Strength (Col D in Inferential table)
  var corrRange = sheet.getRange('D' + infStartRow + ':D' + infEndRow);
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberGreaterThanOrEqualTo(0.4).setBackground('#DCFCE7').setFontColor('#166534').setRanges([corrRange]).build());
  rules.push(SpreadsheetApp.newConditionalFormatRule().whenNumberLessThanOrEqualTo(-0.4).setBackground('#FEE2E2').setFontColor('#991B1B').setRanges([corrRange]).build());

  sheet.setConditionalFormatRules(rules);
  // Keep descEndRow referenced cleanly
  if (descEndRow > 0) sheet.getRange(descStartRow, 2, descEndRow - descStartRow + 1, 15).setHorizontalAlignment('center');

  // E. Diagram / Charts Otomatis (Live Update saat data masuk)
  var chartStartRow = grpHeaderRow + 7;

  // Chart 1: Perbandingan Regulasi Diri (MAPS-15, SRL) vs Risiko Burnout per Status Aktivitas
  var activityChart = sheet.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(sheet.getRange(grpHeaderRow, 1, 6, 1)) // Label Status Aktivitas
    .addRange(sheet.getRange(grpHeaderRow, 4, 6, 3)) // Mean MAPS-15, Mean SRL, Mean Burnout
    .setNumHeaders(1)
    .setPosition(chartStartRow, 1, 0, 0)
    .setOption('title', 'Perbandingan Regulasi Diri (MAPS-15 & SRL) vs Risiko Burnout per Aktivitas')
    .setOption('legend', { position: 'bottom' })
    .setOption('colors', ['#16A34A', '#2563EB', '#DC2626'])
    .setOption('width', 620)
    .setOption('height', 340)
    .build();
  sheet.insertChart(activityChart);

  // Chart 2: Profil 3 Sub-Dimensi MAPS-15 + SRL Overall (Bar Chart)
  var mapsChart = sheet.newChart()
    .setChartType(Charts.ChartType.BAR)
    .addRange(sheet.getRange(17, 1, 4, 1)) // Label 4 Dimensi MAPS-15
    .addRange(sheet.getRange(17, 3, 4, 1)) // Mean
    .setPosition(chartStartRow, 6, 0, 0)
    .setOption('title', 'Profil Rata-rata Dimensi Prokrastinasi MAPS-15 (Skala 0-100)')
    .setOption('legend', { position: 'none' })
    .setOption('colors', ['#5C3D24'])
    .setOption('hAxis', { minValue: 0, maxValue: 100 })
    .setOption('width', 560)
    .setOption('height', 340)
    .build();
  sheet.insertChart(mapsChart);
}

function buildGuideSheet(sheet) {
  sheet.clear();
  var guideRows = [
    ['PANDUAN MEKANISME RISET, KAMUS VARIABEL & INTERPRETASI STATISTIK (JADWAL-IN!)', '', '', ''],
    ['Komponen / Variabel', 'Teori & Instrumen Rujukan', 'Definisi Operasional In-Game (Cara Dihitung)', 'Panduan Interpretasi Hasil'],
    ['1. Prokrastinasi Akademik (MAPS-15)', 'Multidimensional Academic Procrastination Scale (Taqiyah & Syahputra, 2025); Temporal Motivation Theory (Steel, 2007)', 'Inisiasi (skor terbalik lamanya tugas 0% di laci), Manajemen Waktu (rasio aksi mepet deadline <=4 babak & malam overload), Fokus (retensi tugas tunggal & pilihan event).', 'Skor 0–100. >=67: Regulasi Kuat; 34–66: Berkembang; <34: Prokrastinasi Tinggi.'],
    ['2. Self-Regulated Learning (SRL)', 'Social Cognitive Model of SRL (Zimmerman, 2000; Pintrich, 2004)', 'Planning Ratio: % kartu rencana (Time Blocking, Ivy Lee, Eisenhower). Monitoring Ratio: % istirahat proaktif sebelum Energi=0 atau Stres>=9.', 'Skor 0–100. Mengukur keseimbangan Forethought (rencana) & Self-Monitoring (kontrol diri).'],
    ['3. Strategi Coping Stres', 'Transactional Model of Stress & Coping (Lazarus & Folkman, 1984); Brief COPE (Carver, 1997)', 'Perbandingan aksi saat kondisi Stres >= 7: memakai kartu solusi/belajar (Problem-Focused) vs tidur/bolos berulang (Avoidant).', 'Problem-Focused >=60%: Adaptif. Avoidant >=60%: Cenderung menghindar saat tertekan.'],
    ['4. Risiko Burnout Akademik', 'Maslach Burnout Inventory - Student Survey (Schaufeli et al., 2002); COR Theory (Hobfoll, 1989)', 'Indeks gabungan (0–100) dari jumlah babak dengan Stres >= 8 (Exhaustion), Joy <= 2 (Cynicism/Apathy), dan malam Beban Mental >= 8.', '<30: Risiko Rendah; 30–59: Waspada; >=60: Risiko Burnout Tinggi.'],
    ['5. Gaya Pengambilan Keputusan', 'Dual-Process Theory (Kahneman, 2011); GDMS (Scott & Bruce, 1995)', 'Diukur dari latensi waktu berpikir per aksi (decisionTimeMs), laju aksi cepat (<2.5s = Impulsive), laju ragu (>15s = Hesitant), dan taskSwitchCount.', 'taskSwitchCount tinggi menandakan Attention Residue tinggi (sering loncat tugas).'],
    ['6. Perfeksionisme & Clutch 85%', 'Almost Perfect Scale-Revised (Slaney et al., 2001); 85% Rule (Wilson et al., 2019)', 'Melacak apakah pemain memanfaatkan Aturan 85% (Pragmatic-Clutch) atau memaksa 100% hingga kehabisan waktu/burnout (Perfectionist-Rigid).', 'Membedakan perfeksionisme adaptif vs maladaptif (paralysis by analysis).'],
    ['', '', '', ''],
    ['PANDUAN STATISTIK DESKRIPTIF & INFERENSIAL', 'Rumus di Tab Ringkasan_Psikometri', 'Fungsi Analisis', 'Batas Nilai Kritis / Acuan'],
    ['Mean, Median, Modus', 'AVERAGE, MEDIAN, MODE', 'Ukuran pemusatan data. Jika Mean jauh berbeda dari Median, data miring (skewed).', 'Laporkan Mean ± SD jika normal; Median (IQR) jika miring.'],
    ['SD, Variance, SE (Standard Error)', 'STDEV, VAR, STDEV/SQRT(N)', 'Mengukur sebaran skor antar pemain dan tingkat presisi estimasi rata-rata populasi.', 'Makin kecil SE, makin akurat sampel mewakili populasi.'],
    ['Skewness & Kurtosis', 'SKEW, KURT', 'Uji asumsi normalitas sebaran data untuk menentukan uji parametrik vs non-parametrik.', 'Normal jika Skewness & Kurtosis berada di rentang -2 s.d. +2.'],
    ['Korelasi Pearson (r) & Regresi (R²)', 'CORREL, RSQ, SLOPE, INTERCEPT', 'Mengukur arah & kekuatan hubungan linear antar variabel serta persentase kontribusi prediktor (R²).', '|r| >= 0.7 Kuat; 0.4–0.69 Sedang; 0.2–0.39 Lemah.'],
    ['Full_Gameplay_Record (Tab 2)', 'actionHistoryJson & replayBundleBase64', 'Rekaman lengkap kronologis per babak untuk Process Mining dan External Run Inspector.', 'Cocokkan kolom runId antara Tab 1 dan Tab 2.']
  ];

  sheet.getRange(1, 1, guideRows.length, 4).setValues(guideRows);
  sheet.getRange(1, 1, 1, 4).merge().setFontWeight('bold').setFontSize(12).setBackground('#3D2614').setFontColor('#FAF6EE');
  sheet.getRange(2, 1, 1, 4).setFontWeight('bold').setBackground('#EADBCE');
  sheet.getRange(10, 1, 1, 4).setFontWeight('bold').setBackground('#EADBCE');
  sheet.getRange(1, 1, guideRows.length, 4).setWrap(true).setVerticalAlignment('top');
  sheet.getRange(2, 1, 7, 4).setBorder(true, true, true, true, true, true, '#B8A286', SpreadsheetApp.BorderStyle.SOLID);
  sheet.getRange(10, 1, 6, 4).setBorder(true, true, true, true, true, true, '#B8A286', SpreadsheetApp.BorderStyle.SOLID);
  sheet.setColumnWidth(1, 240);
  sheet.setColumnWidth(2, 280);
  sheet.setColumnWidth(3, 360);
  sheet.setColumnWidth(4, 320);
}

function isDuplicateRunId(sheet, runId) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;
  var existingIds = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (var i = 0; i < existingIds.length; i++) {
    if (String(existingIds[i][0]) === String(runId)) return true;
  }
  return false;
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: 'ready', service: 'Jadwal-In OpenResearch V4' })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(25000);
    var rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(rawBody);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sep = SEP;

    var dataSheet = ss.getSheetByName(DATA_SHEET_NAME) || ss.insertSheet(DATA_SHEET_NAME);
    ensureDataHeaders(dataSheet);

    var recordSheet = ss.getSheetByName(RECORD_SHEET_NAME) || ss.insertSheet(RECORD_SHEET_NAME);
    ensureRecordHeaders(recordSheet);

    if (!ss.getSheetByName(SUMMARY_SHEET_NAME)) {
      var summarySheet = ss.insertSheet(SUMMARY_SHEET_NAME);
      buildSummarySheet(summarySheet, sep);
    }

    if (data.runId && isDuplicateRunId(dataSheet, data.runId)) {
      return ContentService.createTextOutput(
        JSON.stringify({ status: 'ok', duplicate: true, runId: data.runId })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var sigUrl = saveSignatureToDrive(data.anonymousUserId || 'ANON', data.signatureDataUrl || '');

    dataSheet.appendRow([
      data.runId || '', data.timestamp || new Date().toISOString(), data.anonymousUserId || '',
      data.runSequenceNumber || 1, data.playerLocale || 'id', data.age || '', data.ageGroup || '',
      data.activityStatus || '', data.gender || '', data.signatureMeta || '', sigUrl,
      data.characterId || '', data.finalGpa || 0, data.finalScore || 0, data.finalEndingId || '',
      data.finalStress || 0, data.finalJoy || 0, data.finalEnergy || 0, data.totalCyclesCompleted || 0,
      data.completedTasksCount || 0, data.absenceCount || 0,
      data.mapsInitiationScore || 0, data.mapsTimeMgmtScore || 0, data.mapsFocusScore || 0,
      data.mapsOverallScore || 0, data.archetypeId || '', data.archetypeTitle || '',
      data.srlPlanningRatio || 0, data.srlMonitoringRatio || 0, data.srlOverallScore || 0,
      data.copingProblemFocusedRate || 0, data.copingAvoidantRate || 0, data.copingDominantStyle || '',
      data.burnoutHighStressBabak || 0, data.burnoutLowJoyBabak || 0, data.burnoutOverloadNights || 0,
      data.burnoutRiskIndex || 0, data.avgLatencySeconds || 0, data.impulsiveRate || 0,
      data.hesitationRate || 0, data.taskSwitchCount || 0, data.decisionStyleLabel || '',
      data.used85ClutchRule ? 'TRUE' : 'FALSE', data.avgSubmitProgressPct || 0,
      data.perfectionismTendency || '', data.topCards || '',
      data.optionalTasksOfferedCount || 0, data.optionalTasksAcceptedCount || 0,
      data.optionalTasksCompletedCount || 0, data.optionalCategoryBreakdown || 'ORG:0,RES:0,CMP:0',
      data.competitionIpkBonus || 0, data.endgameChoice || 'NONE',
      data.closingLifeQualityCardsUsed || 'NONE'
    ]);

    recordSheet.appendRow([
      data.runId || '', data.timestamp || new Date().toISOString(), data.anonymousUserId || '',
      data.characterId || '', data.finalEndingId || '', data.finalGpa || 0,
      data.actionHistoryJson || '[]', data.tasksSnapshotJson || '[]',
      data.courseGradesJson || '{}', data.courseUnderstandingJson || '{}',
      data.deckAndConditionsJson || '{}', data.replayBundleBase64 || ''
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: 'ok', runId: data.runId })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: 'error', message: err.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
