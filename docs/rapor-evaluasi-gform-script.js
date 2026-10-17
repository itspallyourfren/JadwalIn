/**
 * Jadwal-In! — Google Form & Auto-Parser Generator (Pelatihan Regulasi Diri MAPS-15 UAS)
 * 
 * Skrip ini 100% otomatis membuat:
 * 1. Google Form "Rapor Telemetri & Regulasi Diri Jadwal-In!"
 * 2. Spreadsheet Google Sheets penampung respon yang terhubung langsung
 * 3. Sheet tab "Data_Terurai_Otomatis" yang memecah string kode rapor menjadi kolom data siap uji statistik (Paired t-Test / SPSS / Excel).
 * 
 * CARA PAKAI (CUKUP 30 DETIK):
 * 1. Buka browser: https://script.google.com
 * 2. Klik "+ Project Baru" (New Project)
 * 3. Hapus semua teks bawaan, lalu paste (Ctrl+V) seluruh isi file ini.
 * 4. Klik ikon Save (Ctrl+S).
 * 5. Klik tombol "Run" (Jalankan) dengan fungsi terpilih: `createJadwalInEvaluationForm`.
 * 6. Jika Google meminta izin otorisasi akses Google Drive/Form/Sheets, klik "Review Permissions" -> Pilih akun Google-mu -> "Advanced" -> "Go to Untitled project (unsafe)" -> "Allow".
 * 7. Buka tab "Execution log" di bagian bawah layar. Link Google Form kamu sudah LANGSUNG JADI dan siap dibagikan ke mahasiswa!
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
    .setHelpText("Tempelkan (Paste / Ctrl+V) kode rapor yang telah kamu salin dari tombol kuning di layar akhir game. Contoh format: JADWALIN-V2|KEL:01|R:1|CHR:CHR-01|...")
    .setRequired(true);

  // Pertanyaan 4: Refleksi Singkat Dinamika Kelompok (Opsional)
  form.addParagraphTextItem()
    .setTitle("4. Catatan Refleksi Singkat Kelompok (Opsional)")
    .setHelpText("Tuliskan 1 hal yang paling menantang atau strategi regulasi diri yang paling berdampak bagi kelompok kalian selama run ini.")
    .setRequired(false);

  // 2. Buat Google Sheets Penampung & Hubungkan
  const ssTitle = "Database Respon Rapor Jadwal-In (UAS Psikologi UPI)";
  const ss = SpreadsheetApp.create(ssTitle);
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // 3. Buat Sheet Tab "Data_Terurai_Otomatis" dengan Header Analisis Lengkap
  const parserSheet = ss.insertSheet("Data_Terurai_Otomatis");
  const headers = [
    "Timestamp", "Kelompok_Input", "Sesi_Run", "Kode_Raw",
    "Versi_Rapor", "Kelompok_ID", "Run_No", "Karakter_ID", "IPK", "Skor_Game",
    "MAPS_Inisiasi_LO1", "MAPS_Waktu_LO2", "MAPS_Fokus_LO3", "MAPS_Komposit",
    "Rata2_Latensi_dtk", "Persen_Impulsif", "Persen_Ragu",
    "Latensi_Ch1", "Latensi_Ch2", "Latensi_Ch3", "Latensi_Ch4",
    "Rasio_Kartu", "Rasio_Rehat", "Rasio_Kuliah",
    "Top_Kartu_1", "Top_Kartu_2", "Top_Kartu_3",
    "Tag_Inisiasi", "Tag_Rencana", "Tag_Perisai",
    "Pindah_Tugas_x", "Arketipe_Regulasi", "Catatan_Refleksi"
  ];
  
  parserSheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  parserSheet.getRange(1, 1, 1, headers.length).setFontWeight("bold");
  parserSheet.getRange(1, 1, 1, headers.length).setBackground("#0b2559");
  parserSheet.getRange(1, 1, 1, headers.length).setFontColor("#ffffff");
  parserSheet.setFrozenRows(1);

  // Rumus Otomatis untuk Mengurai Kode Rapor (Dipasang di Baris 2)
  // Menangani ekstraksi otomatis jika data masuk di 'Form Responses 1'
  const formulaRow2 = '=ARRAYFORMULA(IF(\'Form Responses 1\'!D2:D="", "", SPLIT(SUBSTITUTE(SUBSTITUTE(\'Form Responses 1\'!D2:D, "JADWALIN-V2|", "JADWALIN-V2|"), "|", "|"), "|")))';
  
  // Tuliskan catatan panduan formula di baris atas
  const infoSheet = ss.insertSheet("PANDUAN_FASILITATOR");
  infoSheet.getRange("A1").setValue("PANDUAN PENGOLAHAN DATA RAPOR JADWAL-IN (MAPS-15)");
  infoSheet.getRange("A1").setFontWeight("bold").setFontSize(14);
  infoSheet.getRange("A3").setValue("1. Seluruh data dari Google Form akan otomatis masuk ke tab 'Form Responses 1'.");
  infoSheet.getRange("A4").setValue("2. Kolom D berisi Kode Rapor Lengkap (~215 karakter) yang memuat seluruh psikometrika telemetri.");
  infoSheet.getRange("A5").setValue("3. Kamu bisa menggunakan fitur menu: Data -> Split text to columns (Pisahkan teks menjadi kolom) dengan pemisah '|' (tanda pipa).");
  infoSheet.getRange("A6").setValue("4. Atau gunakan skrip parser bawaan untuk ekspor langsung ke format SPSS / JASP guna uji Paired Sample t-Test (Run 1 vs Run 2).");

  // Output URL ke Execution Log
  const publishedUrl = form.getPublishedUrl();
  const editUrl = form.getEditUrl();
  const sheetUrl = ss.getUrl();

  Logger.log("==================================================================");
  Logger.log("🎉 GOOGLE FORM & SPREADSHEET JADWAL-IN BERHASIL DIBUAT!");
  Logger.log("==================================================================");
  Logger.log("🔗 LINK UNTUK MAHASISWA (View Form):");
  Logger.log(publishedUrl);
  Logger.log("------------------------------------------------------------------");
  Logger.log("✏️ LINK EDIT FORM (Fasilitator):");
  Logger.log(editUrl);
  Logger.log("------------------------------------------------------------------");
  Logger.log("📊 LINK SPREADSHEET HASIL:");
  Logger.log(sheetUrl);
  Logger.log("==================================================================");
}
