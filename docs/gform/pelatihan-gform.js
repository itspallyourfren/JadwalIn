/**
 * Jadwal-In! — Form Pra/Pasca Pelatihan + Rekap & Analisis Otomatis
 *
 * CARA PAKAI (1x, ±1 menit):
 * 1. Buka https://script.google.com -> Proyek baru.
 * 2. Hapus isi default, tempel SELURUH file ini, Simpan.
 * 3. Pilih fungsi `buatSemua` -> Run -> izinkan akses (Forms, Sheets, Drive).
 * 4. Lihat Executions / Logs: URL Form Pra, Form Pasca, dan Spreadsheet rekap tercetak.
 *
 * HASIL:
 * - 2 Google Form (Pra menit 00-10, Pasca menit 75-90), jawaban masuk ke 1 spreadsheet.
 * - Tab di spreadsheet: Pra, Pasca (jawaban mentah) | Kunci (kunci rubrik, boleh diedit)
 *   | Skor (1 baris per peserta, rumus) | Game (isi hasil game per kelompok) | Analisis (semua uji & KPI).
 * - Semua perhitungan = RUMUS spreadsheet (hidup), tidak perlu menjalankan script lagi.
 *
 * Jika spreadsheet sudah ada dan hanya ingin membangun ulang tab analisis:
 * jalankan `pasangAnalisis` (memakai spreadsheet yang tersimpan dari `buatSemua`).
 */

// =============================================================
// 1. DATA INSTRUMEN
// =============================================================

// MAPS-15 versi Indonesia (Taqiyah & Syahputra, 2025). [no, dimensi, teks]
// Dimensi: CP = Core Procrastination, PTM = Poor Time Management, WD = Work Disconnection
const MAPS = [
  [1, 'WD', 'Saya mengerjakan tugas secara tidak sistematis'],
  [2, 'PTM', 'Saya selalu terlambat menyelesaikan tugas saya'],
  [3, 'WD', 'Saya selalu menyela mengerjakan tugas saya dengan merokok, minum kopi, berjalan-jalan, dan berbicara dengan orang lain'],
  [4, 'CP', 'Saya tidak terlalu peduli dengan pendidikan saya'],
  [5, 'CP', 'Saya mengerjakan tugas semaunya'],
  [6, 'CP', 'Saya ingin mendapatkan nilai yang baik dari hasil pengerjaan saya'],
  [7, 'CP', 'Saya kesulitan untuk memulai belajar'],
  [8, 'PTM', 'Saya memiliki rutinitas belajar yang selalu saya lakukan'],
  [9, 'PTM', 'Saya selalu mengutamakan pendidikan saya'],
  [10, 'WD', 'Saya biasanya menunda belajar karena merasa punya banyak waktu untuk melakukannya nanti'],
  [11, 'CP', 'Saya biasanya beranggapan bisa menyelesaikan pekerjaan dalam waktu cepat, meskipun pada kenyataannya tidak demikian'],
  [12, 'PTM', 'Saya biasanya dapat mempelajari segala sesuatu yang sudah saya rancang untuk satu kali pembelajaran'],
  [13, 'CP', 'Saya cenderung belajar daripada melakukan hal-hal yang mungkin lebih saya sukai'],
  [14, 'WD', 'Ketika saya belajar dan mempersiapkan diri untuk ujian, saya justru menghabiskan waktu untuk melakukan hal-hal lain'],
  [15, 'WD', 'Ketika saya belajar, saya menghabiskan banyak waktu untuk hal-hal yang tidak penting sebelum saya menyelesaikan tugas utama'],
];
// Butir unfavorable (skor dibalik: 6 - x). PERIKSA ULANG terhadap Tabel 3 jurnal sebelum dipakai.
const REVERSE = [8, 9, 12, 13];

const REAKSI = [
  'Simulasi dan materi membantu saya mengenali pemicu emosional serta kebiasaan menunda tugas yang selama ini saya lakukan.',
  'Skenario beban tugas dan dinamika energi-stres di dalam game mencerminkan kesulitan nyata yang saya hadapi dalam perkuliahan.',
  'Teknik inisiasi tugas yang diperkenalkan memberikan langkah konkret untuk mulai belajar tanpa harus menunggu suasana hati (mood).',
  'Pelatihan ini menyadarkan saya mengenai risiko menumpuk tugas (planning fallacy) dan pentingnya membatasi beban tugas aktif harian.',
  'Strategi perisai fokus memberi cara praktis untuk melindungi jadwal belajar dari distraksi gawai maupun ajakan sosial mendadak.',
  'Setelah mengikuti sesi ini, saya merasa lebih yakin mampu mengatur jadwal dan menuntaskan tugas kuliah tepat waktu.',
  'Lembar kerja yang dikerjakan mempermudah saya merancang langkah operasional untuk menghadapi tugas kuliah nyata minggu ini.',
  'Secara menyeluruh, pelatihan berbasis simulasi ini bernilai positif dalam membantu saya membenahi regulasi diri akademik.',
];

const SADAR = [
  'Semakin banyak tugas aktif yang saya pegang sekaligus, semakin berat beban mental saya.',
  'Memecah tugas besar menjadi target-target kecil membuat saya lebih mudah memulai.',
  'Mengerjakan tugas sekaligus semalam sebelum tenggat (kebut semalam) merugikan hasil dan kondisi saya.',
];

// 35 kartu teknik (sinkron dengan game/src/data/teknik.json). Relevan = 1 jika masuk akal untuk kasus makalah 15 hal.
// Boleh diedit di tab Kunci setelah dibuat.
const TEKNIK = [
  ['Pomodoro Technique', 1], ['Task Chunking', 1], ['Temptation Bundling', 1], ['The Zeigarnik Effect', 1],
  ['Seinfeld Strategy', 1], ['The 85% Rule', 0], ['Ulysses Pact', 1], ['The 10-Minute Rule', 1],
  ['Eat That Frog!', 1], ['Prinsip Pareto (80/20)', 1], ['The 1-3-5 Rule', 1], ['Time Blocking', 1],
  ['WOOP Framework', 1], ['Premortem Analysis', 1], ['Metode Feynman', 0], ['Active Recall & Flashcard', 0],
  ['SQ3R Method', 0], ['The Blurting Method', 0], ['Interleaving Method', 0], ['Leitner System', 0],
  ['Mind Mapping', 0], ['Dual Coding', 0], ['Side Hustle (Kartu Eksklusif Fabian)', 0], ['Sistem Kebut Semalam (SKS)', 0],
  ['Matriks Eisenhower', 1], ['Structured Procrastination', 0], ['Action Method Sprint', 1], ['Ivy Lee Method', 1],
  ['Flow State Sprint', 0], ['Kanban Focus', 1], ['5-Second Rule', 1], ['Rubber Duck Debugging', 0],
  ['Biological Prime Time', 1], ['Hukum Parkinson', 1], ['Habit Stacking', 1],
];

const SKENARIO =
  'SKENARIO: Kamu menerima tugas individu menyusun Makalah Kajian Literatur 15 halaman, tenggat 14 hari (bobot 30%). ' +
  'Di waktu yang sama kamu punya 2 kuis mata kuliah lain dan ajakan rapat organisasi kampus.';

// Soal rubrik LK-02 Bagian 3: [opsi, poin]. Maks 20 poin per soal (total rubrik 100 bersama soal teknik 20).
const RUBRIK = {
  langkah: {
    title: 'Langkah pertama paling tepat dalam 24 jam pertama?',
    opsi: [
      ['Menunggu mood bagus dulu, baru mulai menulis', 0],
      ['Mengumpulkan semua referensi sampai lengkap sebelum menulis apa pun', 5],
      ['Menulis halaman pertama sampai sempurna dulu baru lanjut', 5],
      ['Membuat kerangka makalah (judul bab dan subbab) selama 10 menit pertama', 20],
    ],
  },
  target: {
    title: 'Pembagian target dua pekan yang paling realistis?',
    opsi: [
      ['Pekan 1: 0% — Pekan 2: 100% (dikebut di akhir)', 0],
      ['Pekan 1: 25% — Pekan 2: 100%', 10],
      ['Pekan 1: 100% — Pekan 2: hanya revisi', 10],
      ['Pekan 1: 50% — Pekan 2: 100%', 20],
    ],
  },
  perisai: {
    title: 'Aturan Jika–Maka mana yang paling tepat untuk menangkal distraksi saat mengerjakan makalah?',
    opsi: [
      ['Jika teman mengajak nongkrong mendadak, maka saya ikut dan mengerjakan makalah nanti malam', 0],
      ['Jika bosan, maka saya buka media sosial sebentar', 0],
      ['Jika ada distraksi, maka saya akan berusaha lebih fokus', 5],
      ['Jika HP berbunyi saat sesi belajar, maka saya taruh di luar jangkauan sampai sesi selesai', 20],
    ],
  },
  prioritas: {
    title: 'Dengan 2 kuis dan ajakan rapat organisasi, langkah mana yang paling tepat?',
    opsi: [
      ['Mengerjakan semuanya sekaligus dalam satu malam sebelum tenggat', 0],
      ['Menolak semua kegiatan organisasi selama 14 hari', 5],
      ['Membatalkan belajar kuis agar fokus ke makalah', 5],
      ['Membatasi tugas aktif, memblok jadwal per tugas, dan menegosiasikan peran di rapat organisasi', 20],
    ],
  },
};

const KRITERIA = { reaksiPct: 80, rubrik: 75, dMin: 0.5, alpha: 0.05, dIpk: 0.30, strategic: 0.60, lulus: 0.85, burnout: 0.10 };
const ARKETIPE = ['Strategic Student', 'Hesitant Procrastinator', 'Deadliner', 'Task Swapper'];
const MAX_PESERTA = 200; // baris rumus di tab Skor
const MAX_BARIS = 500;   // baris jawaban yang dibaca

// =============================================================
// 2. SPESIFIKASI FORM (urutan item berkunci = urutan kolom di Sheet)
// =============================================================

const POLA_KODE = '^(0[1-9]|1[0-2])-[A-F]$';
const IDENT_KODE = {
  key: 'kode', t: 'text', title: 'Kode Peserta',
  help: 'Format: nomor kelompok 2 digit, tanda minus, huruf anggota (A-F), HURUF KAPITAL. Contoh: 03-B. Wajib SAMA di Form Pra dan Form Pasca.',
  pattern: POLA_KODE, patternMsg: 'Format harus seperti 03-B (kelompok 01-12, anggota A-F, huruf kapital).',
};
const MAPS_HELP =
  'Pilih angka 1-5 yang paling menggambarkan dirimu SAAT INI: 1 = Sangat Tidak Setuju, 5 = Sangat Setuju. Tidak ada jawaban benar atau salah.';

function mapsItems() {
  return MAPS.map(m => ({ key: 'm' + m[0], t: 'scale', title: m[0] + '. ' + m[2] }));
}

function specPra() {
  return [
    { key: 'consent', t: 'mc', title: 'Persetujuan Partisipasi',
      help: 'Data digunakan untuk evaluasi pelatihan dan penelitian, dijaga kerahasiaannya, dan dilaporkan secara agregat.',
      choices: ['Ya, saya bersedia berpartisipasi'] },
    { key: 'nama', t: 'text', title: 'Nama lengkap' },
    { key: 'nim', t: 'text', title: 'NIM' },
    { key: 'usia', t: 'number', title: 'Usia (tahun)', min: 16, max: 60 },
    { key: 'jk', t: 'mc', title: 'Jenis kelamin', choices: ['Perempuan', 'Laki-laki', 'Memilih tidak menjawab'] },
    IDENT_KODE,
    { t: 'page', title: 'Kuesioner MAPS-15', help: MAPS_HELP },
  ].concat(mapsItems());
}

function specPasca() {
  const lk = [];
  lk.push({ t: 'page', title: 'LK-02: Refleksi dan Rencana Aksi',
    help: 'Bagian ini dikerjakan INDIVIDU. Kerjakan sesuai pemahamanmu sendiri.' });
  lk.push({ key: 'refleksi', t: 'paragraph', title: 'Bagian 2 — Teknik apa yang paling menentukan perbaikan hasil kelompokmu di Run 2? Jelaskan alasannya.' });
  lk.push({ t: 'page', title: 'LK-02 Bagian 3: Studi Kasus Makalah', help: SKENARIO });
  lk.push({ key: 'teknik', t: 'checkbox2', title: 'Pilih TEPAT 2 teknik belajar dari game yang akan kamu pakai untuk tugas ini.',
    choices: TEKNIK.map(x => x[0]) });
  lk.push({ key: 'langkah', t: 'mc', title: RUBRIK.langkah.title, choices: RUBRIK.langkah.opsi.map(o => o[0]) });
  lk.push({ key: 'target', t: 'mc', title: RUBRIK.target.title, choices: RUBRIK.target.opsi.map(o => o[0]) });
  lk.push({ key: 'perisai', t: 'mc', title: RUBRIK.perisai.title, choices: RUBRIK.perisai.opsi.map(o => o[0]) });
  lk.push({ key: 'prioritas', t: 'mc', title: RUBRIK.prioritas.title, choices: RUBRIK.prioritas.opsi.map(o => o[0]) });
  lk.push({ t: 'page', title: 'LK-02 Bagian 4: Kesadaran Diri Akademik', help: MAPS_HELP });
  SADAR.forEach((s, i) => lk.push({ key: 'k' + (i + 1), t: 'scale', title: s }));
  return [
    { key: 'nama', t: 'text', title: 'Nama lengkap' },
    { key: 'nim', t: 'text', title: 'NIM' },
    IDENT_KODE,
    { t: 'page', title: 'Kuesioner MAPS-15 (Akhir Pelatihan)', help: MAPS_HELP },
  ].concat(mapsItems())
    .concat([{ t: 'page', title: 'Evaluasi Pelatihan', help: 'Nilai pelatihan hari ini. 1 = Sangat Tidak Setuju, 5 = Sangat Setuju.' }])
    .concat(REAKSI.map((s, i) => ({ key: 'r' + (i + 1), t: 'scale', title: s })))
    .concat([
      { key: 'kesan', t: 'paragraph', title: 'Bagaimana kesan Anda selama mengikuti pelatihan ini melalui metode yang digamifikasi?' },
      { key: 'saran', t: 'paragraph', title: 'Apa saran atau masukan Anda untuk fasilitator maupun penyelenggara pelatihan ini?' },
    ])
    .concat(lk)
    .concat([
      { t: 'page', title: 'Kode Hasil Game', help: 'Satu perwakilan kelompok menempelkan kode dari tombol "Salin Kode" di layar akhir Run 2. Anggota lain boleh mengosongkan.' },
      { key: 'kodeGame', t: 'paragraph', title: 'Tempel Kode Hasil Game di sini', required: false },
    ]);
}

// Nomor kolom (1 = Timestamp) tiap key
function kolomDari(spec) {
  const m = {};
  let i = 2;
  spec.forEach(s => { if (s.key) m[s.key] = i++; });
  return m;
}

function bangunForm(judul, deskripsi, spec, pesanSelesai) {
  const form = FormApp.create(judul);
  form.setDescription(deskripsi)
    .setConfirmationMessage(pesanSelesai)
    .setProgressBar(true)
    .setShowLinkToRespondAgain(false)
    .setAllowResponseEdits(false)
    .setCollectEmail(false);
  spec.forEach(s => {
    if (s.t === 'page') {
      const p = form.addPageBreakItem().setTitle(s.title);
      if (s.help) p.setHelpText(s.help);
      return;
    }
    let it;
    if (s.t === 'text') {
      it = form.addTextItem();
      if (s.pattern) it.setValidation(FormApp.createTextValidation()
        .setHelpText(s.patternMsg).requireTextMatchesPattern(s.pattern).build());
    } else if (s.t === 'number') {
      it = form.addTextItem();
      it.setValidation(FormApp.createTextValidation()
        .setHelpText('Isi angka ' + s.min + '-' + s.max).requireNumberBetween(s.min, s.max).build());
    } else if (s.t === 'paragraph') {
      it = form.addParagraphTextItem();
    } else if (s.t === 'mc') {
      it = form.addMultipleChoiceItem().setChoiceValues(s.choices);
    } else if (s.t === 'checkbox2') {
      it = form.addCheckboxItem().setChoiceValues(s.choices);
      it.setValidation(FormApp.createCheckboxValidation()
        .setHelpText('Pilih tepat 2.').requireSelectExactly(2).build());
    } else if (s.t === 'scale') {
      it = form.addScaleItem().setBounds(1, 5).setLabels('Sangat Tidak Setuju', 'Sangat Setuju');
    }
    it.setTitle(s.title).setRequired(s.required !== false);
    if (s.help) it.setHelpText(s.help);
  });
  return form;
}

// =============================================================
// 3. ENTRY POINT
// =============================================================

function buatSemua() {
  const ss = SpreadsheetApp.create('Jadwal-In! — Rekap Pelatihan');
  const sp = specPra();
  const sc = specPasca();

  const formPra = bangunForm('Jadwal-In! — Form Pra-Pelatihan',
    'Diisi di awal pelatihan (menit 00-10). Isi dengan jujur sesuai kebiasaanmu.', sp,
    'Terima kasih! Lanjutkan sesuai arahan fasilitator.');
  const formPasca = bangunForm('Jadwal-In! — Form Pasca-Pelatihan',
    'Diisi di akhir pelatihan (menit 75-90). Gunakan Kode Peserta yang SAMA dengan Form Pra.', sc,
    'Terima kasih sudah mengikuti pelatihan!');

  formPra.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  formPasca.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());
  namaiTabRespons(ss.getId(), formPra, 'Pra');
  namaiTabRespons(ss.getId(), formPasca, 'Pasca');

  PropertiesService.getScriptProperties().setProperty('SS_ID', ss.getId());
  pasangAnalisis();

  const s = SpreadsheetApp.openById(ss.getId());
  const sheet1 = s.getSheetByName('Sheet1') || s.getSheetByName('Sheet 1') || s.getSheetByName('Lembar1');
  if (sheet1) s.deleteSheet(sheet1);

  Logger.log('FORM PRA   (bagikan): ' + formPra.getPublishedUrl());
  Logger.log('FORM PASCA (bagikan): ' + formPasca.getPublishedUrl());
  Logger.log('SPREADSHEET REKAP   : ' + ss.getUrl());
  Logger.log('Edit Form Pra: ' + formPra.getEditUrl());
  Logger.log('Edit Form Pasca: ' + formPasca.getEditUrl());
}

function namaiTabRespons(ssId, form, nama) {
  for (let i = 0; i < 10; i++) {
    SpreadsheetApp.flush();
    const s = SpreadsheetApp.openById(ssId).getSheets()
      .find(x => (x.getFormUrl() || '').indexOf(form.getId()) >= 0);
    if (s) { s.setName(nama); return; }
    Utilities.sleep(1500);
  }
  throw new Error('Tab respons untuk "' + nama + '" belum muncul. Jalankan ulang buatSemua.');
}

// =============================================================
// 4. TAB ANALISIS (semua rumus hidup)
// =============================================================

function huruf(n) {
  let s = '';
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}

function pasangAnalisis() {
  const ssId = PropertiesService.getScriptProperties().getProperty('SS_ID');
  const ss = ssId ? SpreadsheetApp.openById(ssId) : SpreadsheetApp.getActiveSpreadsheet();
  const sheet = nama => ss.getSheetByName(nama) || ss.insertSheet(nama);
  const reset = nama => { const s = sheet(nama); s.clear(); return s; };

  const PC = kolomDari(specPra());
  const SC = kolomDari(specPasca());
  const praLast = huruf(1 + specPra().filter(x => x.key).length);
  const pasLast = huruf(1 + specPasca().filter(x => x.key).length);

  bangunKunci(reset('Kunci'));
  bangunGame(reset('Game'), SC);
  bangunSkor(reset('Skor'), PC, SC, praLast, pasLast);
  bangunRingkasan(reset('Analisis'), SC);
  ss.setActiveSheet(ss.getSheetByName('Analisis'));
}

function bangunKunci(sh) {
  const rows = [['Soal', 'Opsi jawaban (harus persis sama dengan di Form)', 'Poin', '', 'Teknik', 'Relevan (1/0, 10 poin per teknik relevan)']];
  const opsi = [];
  Object.keys(RUBRIK).forEach(k => RUBRIK[k].opsi.forEach(o => opsi.push([RUBRIK[k].title, o[0], o[1]])));
  const n = Math.max(opsi.length, TEKNIK.length);
  for (let i = 0; i < n; i++) {
    const a = opsi[i] || ['', '', ''];
    const t = TEKNIK[i] || ['', ''];
    rows.push([a[0], a[1], a[2], '', t[0], t[1]]);
  }
  sh.getRange(1, 1, rows.length, 6).setValues(rows);
  sh.getRange(1, 1, 1, 6).setFontWeight('bold');
  sh.setColumnWidth(1, 320); sh.setColumnWidth(2, 460); sh.setColumnWidth(5, 240); sh.setColumnWidth(6, 260);
  sh.setFrozenRows(1);
}

function bangunGame(sh, SC) {
  const kolKode = huruf(SC.kode);
  const kolGame = huruf(SC.kodeGame);
  const head = ['Kelompok', 'IPK Run 1', 'IPK Run 2', 'Arketipe Run 1', 'Arketipe Run 2',
    'Lulus Run 1 (Ya/Tidak)', 'Lulus Run 2 (Ya/Tidak)', 'Burnout Run 1 (Ya/Tidak)', 'Burnout Run 2 (Ya/Tidak)',
    'Δ IPK', 'Kode Hasil Run 1 (opsional)', 'Kode Hasil Run 2 (otomatis dari Pasca)'];
  const rows = [head];
  for (let g = 1; g <= 12; g++) {
    const r = g + 1;
    const grp = (g < 10 ? '0' : '') + g;
    const endR1 = `IF(K${r}<>"",REGEXEXTRACT(K${r},"(?:E|END):(END_[0-9]+)"),REGEXEXTRACT(L${r},"R1:[0-9.]+,[A-Z]+,(END_[0-9]+)"))`;
    const endR2 = `REGEXEXTRACT(L${r},"END:(END_[0-9]+)")`;
    rows.push([
      grp,
      `=IFERROR(VALUE(IF(K${r}<>"",REGEXEXTRACT(K${r},"(?:G|GPA):([0-9.]+)"),REGEXEXTRACT(L${r},"R1:([0-9.]+)"))),"")`,
      `=IFERROR(VALUE(REGEXEXTRACT(L${r},"GPA:([0-9.]+)")),"")`,
      `=IFERROR(SWITCH(IF(K${r}<>"",REGEXEXTRACT(K${r},"(?:A|ARCH):([A-Z]+)"),REGEXEXTRACT(L${r},"R1:[0-9.]+,([A-Z]+)")),"STRATEGIC","Strategic Student","HESITANT","Hesitant Procrastinator","DEADLINER","Deadliner","SWAPPER","Task Swapper"),"")`,
      `=IFERROR(SWITCH(REGEXEXTRACT(L${r},"ARCH:([A-Z]+)"),"STRATEGIC","Strategic Student","HESITANT","Hesitant Procrastinator","DEADLINER","Deadliner","SWAPPER","Task Swapper"),"")`,
      `=IFERROR(IF(REGEXMATCH(${endR1},"END_0[1-6]"),"Ya","Tidak"),"")`,
      `=IFERROR(IF(REGEXMATCH(${endR2},"END_0[1-6]"),"Ya","Tidak"),"")`,
      `=IFERROR(IF(${endR1}="END_07","Ya","Tidak"),"")`,
      `=IFERROR(IF(${endR2}="END_07","Ya","Tidak"),"")`,
      `=IF(AND(ISNUMBER(B${r}),ISNUMBER(C${r})),C${r}-B${r},"")`,
      '',
      `=IFERROR(INDEX(FILTER(Pasca!$${kolGame}$2:$${kolGame}$${MAX_BARIS},LEFT(UPPER(TRIM(Pasca!$${kolKode}$2:$${kolKode}$${MAX_BARIS})),2)=A${r},LEN(TRIM(Pasca!$${kolGame}$2:$${kolGame}$${MAX_BARIS}))>5),1),"")`,
    ]);
  }
  sh.getRange(1, 1, rows.length, head.length).setValues(rows);
  sh.getRange(1, 1, 1, head.length).setFontWeight('bold').setWrap(true);
  sh.getRange('A2:A13').setNumberFormat('@');
  sh.getRange('A2:A13').setValues(rows.slice(1).map(r => [r[0]]));
  sh.getRange('B2:C13').setNumberFormat('0.00');
  sh.getRange('J2:J13').setNumberFormat('0.00');
  sh.setFrozenRows(1);
}

function bangunSkor(sh, PC, SC, praLast, pasLast) {
  const R = MAX_PESERTA + 1;
  const dims = { CP: [], PTM: [], WD: [] };
  MAPS.forEach(m => dims[m[1]].push(m[0]));
  const rev = new Set(REVERSE);

  const praRef = n => `INDEX(Pra!$A$1:$${praLast}$${MAX_BARIS},$C#,${PC['m' + n]})`;
  const pasRef = n => `INDEX(Pasca!$A$1:$${pasLast}$${MAX_BARIS},$D#,${SC['m' + n]})`;
  const jumlah = (ref, ns, guard) => {
    const t = ns.map(n => rev.has(n) ? `(6-${ref(n)})` : ref(n)).join(',');
    return `=IF($A#="","",IF($${guard}#=0,"",SUM(${t})))`;
  };
  const pasKol = k => `INDEX(Pasca!$A$1:$${pasLast}$${MAX_BARIS},$D#,${SC[k]})`;
  const rata = keys => `=IF($A#="","",IF($D#=0,"",AVERAGE(${keys.map(pasKol).join(',')})))`;
  const kunci = k => `=IF($A#="","",IF($D#=0,"",IFERROR(VLOOKUP(${pasKol(k)},Kunci!$B$2:$C$40,2,FALSE),0)))`;
  const norm = `ARRAYFORMULA(UPPER(TRIM({Pra!$${huruf(PC.kode)}$2:$${huruf(PC.kode)};Pasca!$${huruf(SC.kode)}$2:$${huruf(SC.kode)}})))`;
  const cari = (sheetName, kolKode) =>
    `=IF($A#="","",MAX(ARRAYFORMULA(IF(UPPER(TRIM(${sheetName}!$${kolKode}$2:$${kolKode}$${MAX_BARIS}))=$A#,ROW(${sheetName}!$${kolKode}$2:$${kolKode}$${MAX_BARIS}),0))))`;

  // [header, rumus-per-baris dengan # = nomor baris]
  const kolom = [
    ['Kode Peserta', null],
    ['Kelompok', '=IF($A#="","",LEFT($A#,2))'],
    ['Baris Pra', cari('Pra', huruf(PC.kode))],
    ['Baris Pasca', cari('Pasca', huruf(SC.kode))],
    ['Nama', `=IF($A#="","",IF($D#>0,${pasKol('nama')},IF($C#>0,INDEX(Pra!$A$1:$${praLast}$${MAX_BARIS},$C#,${PC.nama}),"")))`],
    ['Pra CP', jumlah(praRef, dims.CP, 'C')],
    ['Pra PTM', jumlah(praRef, dims.PTM, 'C')],
    ['Pra WD', jumlah(praRef, dims.WD, 'C')],
    ['Pra Total', '=IF($A#="","",IF($C#=0,"",SUM($F#:$H#)))'],
    ['Pasca CP', jumlah(pasRef, dims.CP, 'D')],
    ['Pasca PTM', jumlah(pasRef, dims.PTM, 'D')],
    ['Pasca WD', jumlah(pasRef, dims.WD, 'D')],
    ['Pasca Total', '=IF($A#="","",IF($D#=0,"",SUM($J#:$L#)))'],
    ['Selisih Total (Pasca-Pra)', '=IF($O#="Lengkap",$M#-$I#,"")'],
    ['Status Data', '=IF($A#="","",IF(AND($C#>0,$D#>0),"Lengkap",IF($C#>0,"Tanpa Pasca","Tanpa Pra")))'],
    ['Reaksi Rata-rata (1-5)', rata(REAKSI.map((_, i) => 'r' + (i + 1)))],
    ['Reaksi %', '=IF($P#="","",$P#/5*100)'],
    ['Rubrik: Teknik (maks 20)',
      `=IF($A#="","",IF($D#=0,"",MIN(20,10*SUMPRODUCT(ISNUMBER(SEARCH(Kunci!$E$2:$E$${TEKNIK.length + 1},${pasKol('teknik')}))*Kunci!$F$2:$F$${TEKNIK.length + 1}))))`],
    ['Rubrik: Langkah 24 Jam', kunci('langkah')],
    ['Rubrik: Target Mingguan', kunci('target')],
    ['Rubrik: Perisai Fokus', kunci('perisai')],
    ['Rubrik: Prioritas', kunci('prioritas')],
    ['Rubrik Total (0-100)', '=IF($A#="","",IF($D#=0,"",SUM($R#:$V#)))'],
    ['Kesadaran Diri Rata-rata (1-5)', rata(SADAR.map((_, i) => 'k' + (i + 1)))],
    ['Selisih CP', '=IF($O#="Lengkap",$J#-$F#,"")'],
    ['Selisih PTM', '=IF($O#="Lengkap",$K#-$G#,"")'],
    ['Selisih WD', '=IF($O#="Lengkap",$L#-$H#,"")'],
  ];

  sh.getRange(1, 1, 1, kolom.length).setValues([kolom.map(k => k[0])]).setFontWeight('bold').setWrap(true);
  sh.getRange('A2').setFormula(`=IFERROR(SORT(UNIQUE(FILTER(${norm},${norm}<>""))),"")`);
  const formulas = [];
  for (let r = 2; r <= R; r++) {
    formulas.push(kolom.slice(1).map(k => k[1].replace(/#/g, r)));
  }
  sh.getRange(2, 2, MAX_PESERTA, kolom.length - 1).setFormulas(formulas);
  sh.getRange(2, 16, MAX_PESERTA, 2).setNumberFormat('0.00');
  sh.getRange(2, 24, MAX_PESERTA, 1).setNumberFormat('0.00');
  sh.setFrozenRows(1);
  sh.setFrozenColumns(1);
}

function bangunRingkasan(sh, SC) {
  const rng = c => `Skor!$${c}$2:$${c}$${MAX_PESERTA + 1}`;
  const lengkap = `${rng('O')}="Lengkap"`;
  const n = '$B$4';
  const K = KRITERIA;
  const rows = [];
  const put = r => rows.push(r);

  put(['ANALISIS PELATIHAN JADWAL-IN! (otomatis dari tab Skor dan Game)']);
  put(['']);
  put(['LEVEL 2 — LEARNING: MAPS-15 Pra vs Pasca (skor lebih RENDAH = prokrastinasi lebih rendah; rentang total 15-75)']);
  put(['Jumlah pasangan lengkap (n)', `=COUNTIF(${rng('O')},"Lengkap")`]);
  put(['Ukuran', 'Rata-rata Pra', 'Rata-rata Pasca', 'Selisih (Pasca-Pra)', 't', 'p (dua sisi)', "Cohen's d (positif = turun)", 'Keputusan']);
  [['Total MAPS-15', 'I', 'M', 'N'], ['Core Procrastination (6 butir)', 'F', 'J', 'Y'],
    ['Poor Time Management (4 butir)', 'G', 'K', 'Z'], ['Work Disconnection (5 butir)', 'H', 'L', 'AA']].forEach(d => {
    const r = rows.length + 1;
    const diff = `FILTER(${rng(d[3])},${lengkap})`;
    put([d[0],
      `=IFERROR(AVERAGEIFS(${rng(d[1])},${rng('O')},"Lengkap"),"")`,
      `=IFERROR(AVERAGEIFS(${rng(d[2])},${rng('O')},"Lengkap"),"")`,
      `=IFERROR(C${r}-B${r},"")`,
      `=IFERROR(D${r}/(STDEV(${diff})/SQRT(${n})),"")`,
      `=IFERROR(T.DIST.2T(ABS(E${r}),${n}-1),"")`,
      `=IFERROR(-D${r}/STDEV(${diff}),"")`,
      `=IF(OR(F${r}="",G${r}=""),"Data belum cukup",IF(AND(F${r}<${K.alpha},G${r}>=${K.dMin}),"Tercapai (p<${K.alpha}, d>=${K.dMin})","Belum tercapai"))`]);
  });
  put(['Catatan: Cohen\'s d = rata-rata selisih / SD selisih (paired, d_z). Kriteria proposal: p<0,05 dan d>=0,50. Uji t berpasangan dua sisi.']);
  put(['']);

  put(['LEVEL 1 — REACTION (target rata-rata >= ' + K.reaksiPct + '%)']);
  const rReaksi = rows.length + 1;
  put(['Kepuasan kelas (rata-rata % dari 8 butir)', `=IFERROR(AVERAGE(${rng('Q')}),"")`, `=IF(B${rReaksi}="","",IF(B${rReaksi}>=${K.reaksiPct},"Tercapai","Belum tercapai"))`]);
  put(['Butir (semua respons Pasca)', 'Rata-rata (1-5)']);
  REAKSI.forEach((_, i) => {
    const c = huruf(SC['r' + (i + 1)]);
    put([`=Pasca!${c}1`, `=IFERROR(AVERAGE(Pasca!$${c}$2:$${c}$${MAX_BARIS}),"")`]);
  });
  put(['']);

  put(['LEVEL 3 — BEHAVIOR: Rubrik Rencana Aksi LK-02 (target rata-rata >= ' + K.rubrik + ')']);
  const rRub = rows.length + 1;
  put(['Rata-rata rubrik total (0-100)', `=IFERROR(AVERAGE(${rng('W')}),"")`, `=IF(B${rRub}="","",IF(B${rRub}>=${K.rubrik},"Tercapai","Belum tercapai"))`]);
  put(['Peserta dengan rubrik >= ' + K.rubrik, `=IFERROR(COUNTIF(${rng('W')},">=${K.rubrik}")/COUNT(${rng('W')}),"")`]);
  [['Teknik (maks 20)', 'R'], ['Langkah 24 jam (maks 20)', 'S'], ['Target mingguan (maks 20)', 'T'],
    ['Perisai fokus (maks 20)', 'U'], ['Prioritas (maks 20)', 'V'], ['Kesadaran diri (1-5)', 'X']].forEach(d =>
    put([d[0], `=IFERROR(AVERAGE(${rng(d[1])}),"")`]));
  put(['']);

  put(['LEVEL 4 — RESULTS: KPI Kelompok (dari tab Game)']);
  put(['Indikator', 'Baseline (Run 1)', 'Pasca (Run 2)', 'Target', 'Status']);
  const g = c => `Game!$${c}$2:$${c}$25`;
  let r = rows.length + 1;
  put(['Rata-rata IPK simulasi', `=IFERROR(AVERAGE(${g('B')}),"")`, `=IFERROR(AVERAGE(${g('C')}),"")`,
    `Naik >= +${K.dIpk.toFixed(2)}`, `=IFERROR(IF(AVERAGE(${g('J')})>=${K.dIpk},"Tercapai","Belum tercapai"),"Data belum ada")`]);
  r = rows.length + 1;
  put(['Rata-rata Δ IPK per kelompok', '', `=IFERROR(AVERAGE(${g('J')}),"")`, '', '']);
  r = rows.length + 1;
  put(['Proporsi kelompok Strategic Student',
    `=IFERROR(COUNTIF(${g('D')},"Strategic Student")/COUNTA(${g('D')}),"")`,
    `=IFERROR(COUNTIF(${g('E')},"Strategic Student")/COUNTA(${g('E')}),"")`,
    `>= ${K.strategic * 100}%`, `=IF(C${r}="","Data belum ada",IF(C${r}>=${K.strategic},"Tercapai","Belum tercapai"))`]);
  r = rows.length + 1;
  put(['Tingkat kelulusan semester',
    `=IFERROR(COUNTIF(${g('F')},"Ya")/COUNTA(${g('F')}),"")`,
    `=IFERROR(COUNTIF(${g('G')},"Ya")/COUNTA(${g('G')}),"")`,
    `>= ${K.lulus * 100}%`, `=IF(C${r}="","Data belum ada",IF(C${r}>=${K.lulus},"Tercapai","Belum tercapai"))`]);
  r = rows.length + 1;
  put(['Tingkat burnout',
    `=IFERROR(COUNTIF(${g('H')},"Ya")/COUNTA(${g('H')}),"")`,
    `=IFERROR(COUNTIF(${g('I')},"Ya")/COUNTA(${g('I')}),"")`,
    `<= ${K.burnout * 100}%`, `=IF(C${r}="","Data belum ada",IF(C${r}<=${K.burnout},"Tercapai","Belum tercapai"))`]);
  put(['']);
  put(['KUALITAS DATA']);
  put(['Peserta terdaftar', `=COUNTIF(${rng('A')},"?*")`]);
  put(['Tanpa Pra', `=COUNTIF(${rng('O')},"Tanpa Pra")`]);
  put(['Tanpa Pasca', `=COUNTIF(${rng('O')},"Tanpa Pasca")`]);
  put(['Catatan: jika kode peserta dikirim lebih dari sekali, respons TERBARU yang dipakai.']);

  const w = Math.max.apply(null, rows.map(x => x.length));
  const grid = rows.map(x => x.concat(new Array(w - x.length).fill('')));
  sh.getRange(1, 1, grid.length, w).setValues(grid);
  sh.setColumnWidth(1, 380);
  for (let c = 2; c <= w; c++) sh.setColumnWidth(c, 150);
  const bold = ['ANALISIS', 'LEVEL', 'KUALITAS', 'Ukuran', 'Indikator', 'Butir'];
  grid.forEach((x, i) => {
    if (bold.some(b => String(x[0]).indexOf(b) === 0)) sh.getRange(i + 1, 1, 1, w).setFontWeight('bold');
  });
  // Format angka
  grid.forEach((x, i) => {
    const label = String(x[0]);
    if (/^(Total|Core|Poor|Work)/.test(label)) sh.getRange(i + 1, 2, 1, 6).setNumberFormat('0.00');
    if (/^Proporsi|^Tingkat|^Peserta dengan/.test(label)) sh.getRange(i + 1, 2, 1, 2).setNumberFormat('0%');
    if (/IPK/.test(label)) sh.getRange(i + 1, 2, 1, 2).setNumberFormat('0.00');
  });
}
