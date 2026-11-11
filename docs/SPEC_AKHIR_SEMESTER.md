# Spesifikasi Sistem: Fase "AKHIR SEMESTER" (Post-Task Completion System)

- **Status**: Disetujui & Terkunci (`FINAL SPEC`)
- **Arsitektur**: Vertical Slice (`data` $\leftarrow$ `engine` $\leftarrow$ `store` $\leftarrow$ `screens/components`)
- **Target**: Mengatasi *The Post-Completion Void* (kekosongan permainan saat seluruh tugas selesai sebelum Hari ke-16) melalui pilihan **"Tutup Semester Dini (End)"** atau **"Lanjut Bab Akhir Semester (Continue)"**.

---

## 1. Kondisi Pemicu (Trigger Condition)

Sistem ini terpicu secara otomatis di dalam `applyTurnInTask` / `applySubmitClutch` / resolusi kartu ketika:
1. Seluruh tugas di dalam `run.activeTasks` (termasuk **Tugas Akhir**) sudah tidak ada lagi yang berstatus `'ACTIVE'` maupun `'QUEUED'` (seluruh tugas telah selesai dikumpulkan/`COMPLETED`, atau tidak ada tugas aktif/antrean tersisa dan Tugas Akhir sudah `COMPLETED`).
2. Permainan belum mencapai akhir Siklus 16 Babak Malam (`calcSemesterRemainingBabak(run.cycle, run.phase) > 0`).
3. Run belum berada di dalam fase Akhir Semester (`!run.isEndOfSemesterPhase`).

Saat kondisi di atas terpenuhi, muncul modal interaktif **`EndOfSemesterChoiceModal`** yang memberikan 2 pilihan kepada pemain:
- **Opsi A — Tutup Semester Lebih Awal (`END`)**
- **Opsi B — Lanjut ke Bab "AKHIR SEMESTER" (`CONTINUE`)**

---

## 2. Opsi A: Tutup Semester Lebih Awal (Early Semester Wrap-Up)

Jika pemain memilih untuk langsung menutup semester (baik saat pop-up awal muncul, maupun melalui tombol **"Tutup Semester Sekarang"** saat sedang berada di fase Akhir Semester):
1. **Perhitungan Sisa Babak (`remainingBabak`)**:
   - Dihitung dari posisi siklus & babak saat pemain menekan tombol hingga Siklus 16 Malam menggunakan `calcSemesterRemainingBabak(run.cycle, run.phase)`.
2. **Bonus Skor Efisiensi Babak (`+925 Poin / Babak`)**:
   - Di dalam `calcFinalScore` (`src/engine/grade.ts`), ketika pemain menyelesaikan semester lebih awal (`earlyExitBabak > 0`), ditambahkan bonus efisiensi waktu:
     $$\text{Early Exit Bonus} = \text{remainingBabak} \times 925$$
   - Bonus ini menggantikan perhitungan sisa siklus standar agar pemain yang selesai lebih cepat mendapatkan apresiasi skor yang signifikan.
3. **Alur Transisi**:
   - Langsung memanggil `resolveFinalRun()` untuk mengevaluasi nilai KHS (`evaluateCourseGradesAndGpa`), menentukan Ending (`resolveEnding`), mengevaluasi capaian (`evaluateRunEndAchievements`), dan berpindah ke layar `EndingScreen`.

---

## 3. Opsi B: Fase "AKHIR SEMESTER" (Continue Mode)

Jika pemain memilih untuk melanjutkan permainan demi memperbaiki pemahaman mata kuliah atau memulihkan kondisi mental (Energi, Joy, Stres):

### 3.1. Netralisasi Total Kemampuan Khusus Karakter (100% Flat Rules)
Begitu `isEndOfSemesterPhase: true` aktif:
- **Seluruh efek positif dan negatif khusus karakter (`CHR-01` s.d. `CHR-12`) dinetralkan sepenuhnya**:
  - **Raden (`CHR-01`)**: Tanpa penalti +1⚡ belajar Malam; tanpa bonus +2 Joy rehat sosial.
  - **Nirmala (`CHR-02`)**: Ukuran tangan Pagi kembali normal (3 kartu); tanpa pengali 1.75x Malam; tanpa diskon -10% Siang; tanpa penalti -50% rehat Pagi.
  - **Celyn (`CHR-03`)**: Tanpa penalti +1 Stres pada kartu progres besar; tanpa diskon -5% Tugas Akhir.
  - **Fabian (`CHR-04`)**: Ukuran tangan Pagi kembali normal (3 kartu); tanpa penalti -2⚡ kelelahan harian.
  - **Divan (`CHR-05`)**: Tanpa penalti -15% kartu tanpa pemahaman; tanpa bonus rehat khusus.
  - **Sheva (`CHR-06`)**: Tanpa modifikasi khusus The Zone Sheva maupun penalti/bonus istirahat kantin/tidur.
  - **Bhumi (`CHR-07`)**: `energyReserve` & stack `Overwhelmed` di-reset dan dinonaktifkan.
  - **Mahika (`CHR-08`)**: Status `isCodeBlue` & `criticalStacks` di-reset dan dinonaktifkan; mekanik *Burnout* kembali mengikuti aturan standar.
  - **Rendra (`CHR-09`)**: `isTheCourt`, `courtCards`, `devilStacks`, `carpeDiemCyclesLeft`, dan `judgementCyclesLeft` di-reset dan dinonaktifkan; batas pemahaman mengikuti standar 120.
  - **Rasheed (`CHR-10`)**: `aiSlotTaskId`, `aiDriftRisk`, dan `isAiCatastrophicCrash` di-reset dan dinonaktifkan; tidak ada imunitas event khusus.
  - **Nindya (`CHR-11`)**: `isStudioCharrette`, `isStudioHangover`, `scaleLockActive`, *Drafting Fatigue*, dan syarat *ACC Dosen* dinonaktifkan.
  - **Pia (`CHR-12`)**: `piaActiveReaction`, `piaReagents`, dan antrean modal reagen di-reset dan dinonaktifkan.
- **Ukuran Tangan Standar**: Selalu menarik **3 kartu per babak** (`HAND_SIZE = 3`) kecuali dipengaruhi efek kartu teknik umum yang dimainkan di fase ini.

### 3.2. Tugas Mata Kuliah di Laci Tugas (`"Lanjut mempelajari [Nama Mata Kuliah]"`)
1. **Filter Mata Kuliah Eligible**:
   - Diambil dari `jadwal_kuliah.json` sesuai `characterId` aktif.
   - Hanya mata kuliah yang **bukan kuliah pasif (`sessionType !== 'Story-Through (Off-Cycle)'` dan `totalActiveSessions > 0`)** — yaitu mata kuliah yang nilainya dihitung mandiri dari pemahaman, bukan mengikuti interpolasi mata kuliah lain.
   - Hanya mata kuliah yang `courseUnderstanding[course] < 120` yang dimasukkan sebagai tugas aktif baru (jika sudah $\ge 120$, langsung berstatus `'COMPLETED'`).
2. **Struktur Item Tugas Mata Kuliah (`TaskRunState`)**:
   - `id`: `STUDY-${index}-${course}` (tetap disimpan di `activeTasks` untuk kompatibilitas penuh dengan meja belajar dan laci).
   - `name`: `"Lanjut mempelajari ${course}"`
   - `course`: `${course}`
   - `isCourseStudyTask`: `true`
   - `targetUnderstanding`: `120`
   - `Beban Mental (mentalBurden)`: **0** (tidak menambah beban pikiran meskipun ditaruh di meja).
   - `Tenggat Waktu`: Tidak memiliki batas tenggat (tidak berkurang setiap babak dan tidak pernah `EXPIRED`).
3. **Tampilan Indikator Bar (Meja & Laci Tugas)**:
   - Bar Progres Pengerjaan disembunyikan seluruhnya.
   - Hanya menampilkan **1 Bar Indikator Pemahaman: `Pemahaman: X / 120`**.
   - Ketika pemahaman mata kuliah tersebut mencapai **120**, tugas `"Lanjut mempelajari ..."` otomatis berubah status menjadi `'COMPLETED'` (Tuntas Paripurna) dan dilepas dari pin meja.

### 3.3. Aturan Perolehan Pemahaman (-25%) & Progres Hangus (0)
1. **Kartu yang Dimainkan di Meja**:
   - Seluruh perolehan **Progres Pengerjaan (`progress`) dianggap hangus (`0`)**.
   - Seluruh perolehan **Poin Pemahaman (`understanding`) dari kartu dipangkas 25%**:
     $$\text{Pemahaman Efektif} = \lfloor \text{Pemahaman Dasar Kartu} \times 0.75 \rfloor$$
   - Pada komponen kartu fisik (`FigmaCardView` via `calcEffectiveCardStats`), angka roset **Progres wajib tampil `0`** dan angka roset **Pemahaman wajib langsung menampilkan hasil setelah dipotong 25%** (WYSIWYG sesuai Hukum #16).
2. **Panggilan Kuliah Harian (`LectureBanner`) & Event Kampus (`CampusEventModal`)**:
   - Jadwal kuliah harian dan event kampus acak **tetap berjalan normal seperti biasa**.
   - **Pengecualian Pemangkasan**: Perolehan pemahaman dari **menghadiri kuliah (`attendLecture`) TIDAK dipotong 25%** (tetap utuh 100%).

### 3.4. Transisi Deck 20 Kartu Khusus & Animasi Pergantian Deck
1. **Penggantian Deck Total (20 Kartu Tetap)**:
   - Seluruh kartu lama di `deck`, `hand`, `drawPile`, dan `discardPile` digantikan oleh **20 Kartu Fase Akhir Semester**.
   - **Tanpa Pull Card / Draft Lagi**: Modal `CardDraftModal` (siklus genap) dan `DeckThinningModal` (akhir bab) **dinonaktifkan sepenuhnya** selama `isEndOfSemesterPhase === true`.
2. **Komposisi 20 Kartu Akhir Semester**:
   - **10 Kartu Teknik Belajar (Tetap Berputar di Deck)**:
     1. `TEK_01` — *Pomodoro Technique*
     2. `TEK_03` — *Temptation Bundling*
     3. `TEK_10` — *Prinsip Pareto (80/20)*
     4. `TEK_15` — *Metode Feynman*
     5. `TEK_16` — *Active Recall & Flashcard*
     6. `TEK_19` — *Interleaving Method*
     7. `TEK_20` — *Leitner System*
     8. `TEK_22` — *Dual Coding*
     9. `TEK_32` — *Rubber Duck Debugging*
     10. `TEK_51` — *Cornell Notes*
   - **10 Kartu Baru Khusus *Life Quality* (`TEK_59` s.d. `TEK_68` — Semuanya 1x Pakai / `Exhaust`)**:
     1. `TEK_59` — **`Pulang Kampung Sebentar`** (Waktu: Bebas | Energi: +6, Joy: +4, Stres: -5, Pemahaman: 0 | Hapus 1 kondisi Beban Pikiran aktif | Exhaust 1x pakai)
     2. `TEK_60` — **`Nyobain Jajanan Viral`** (Waktu: Bebas | Energi: 0, Joy: +4, Stres: -3, Pemahaman: 0 | Exhaust 1x pakai)
     3. `TEK_61` — **`Tidur Siang Tanpa Alarm`** (Waktu: Bebas | Energi: +7, Joy: +2, Stres: -4, Pemahaman: 0 | Hapus kondisi *Sleep Debt* | Exhaust 1x pakai)
     4. `TEK_62` — **`Maraton Tontonan Favorit`** (Waktu: Bebas | Energi: -1, Joy: +5, Stres: -4, Pemahaman: 0 | Exhaust 1x pakai)
     5. `TEK_63` — **`Traktir Diri Sendiri`** (Waktu: Bebas | Energi: +3, Joy: +5, Stres: -3, Pemahaman: 0 | Exhaust 1x pakai)
     6. `TEK_64` — **`Nongkrong Sore Tanpa Beban`** (Waktu: Bebas | Energi: +2, Joy: +4, Stres: -3, Pemahaman: 4 | Exhaust 1x pakai)
     7. `TEK_65` — **`Beres-Beres Kamar Kos`** (Waktu: Bebas | Energi: -1, Joy: +3, Stres: -5, Pemahaman: 0 | Bersihkan kartu Kesesatan Logika dari tangan/deck | Exhaust 1x pakai)
     8. `TEK_66` — **`Baca Buku Santai di Kafe`** (Waktu: Bebas | Energi: -1, Joy: +3, Stres: -2, Pemahaman: 8 | Exhaust 1x pakai)
     9. `TEK_67` — **`Jalan Pagi Udara Segar`** (Waktu: Bebas | Energi: +4, Joy: +3, Stres: -3, Pemahaman: 2 | Tambah +1 kuota Cari Ide Lain `[R]` | Exhaust 1x pakai)
     10. `TEK_68` — **`Diskusi Santai Sahabat`** (Waktu: Bebas | Energi: -1, Joy: +3, Stres: -3, Pemahaman: 10 | Exhaust 1x pakai)
3. **Animasi Transisi Perubahan Deck (`DeckTransitionAnimationModal`)**:
   - Saat pemain menekan **"Lanjut ke Akhir Semester"**, muncul animasi sinematik singkat (~2.2 detik) di atas meja:
     - Kartu-kartu tugas lama bergerak menyapu keluar meja.
     - 20 kartu baru (10 Teknik Belajar + 10 *Life Quality*) berhamburan masuk dan menyusun tumpukan deck baru disertai badge notifikasi **`✨ Fase Akhir Semester Dimulai: 20 Kartu Siap Digunakan!`**.

### 3.5. Perubahan Visual Meja, Label Bab, & Aturan Visual Novel (VN)
1. **Label Bab `"AKHIR SEMESTER"`**:
   - Watermark tengah layar di `GameplayScreen.tsx` berubah dari `CHAPTER {chapter}` menjadi **`AKHIR SEMESTER`**.
   - Badge informasi di `GameplayTopBar.tsx` berubah dari `Chapter {chapter}` menjadi **`Akhir Semester`**.
2. **Background Khusus**:
   - `tabletopSrc` di `GameplayScreen.tsx` beralih ke `/assets/bg/tabletop_akhir_semester.webp` (dengan fallback otomatis ke `/assets/bg/tabletop_game.webp` apabila file gambar belum tersedia).
3. **Visual Novel (VN) Tetap Normal 100%**:
   - Masuk ke fase Akhir Semester **tidak memicu VN tambahan**.
   - Pergantian siklus yang melewati batas chapter normal (misal Siklus 12 $\rightarrow$ 13) **tetap memunculkan VN transisi chapter seperti biasa tanpa perubahan apa pun**.
4. **Evaluasi Nilai Akhir (`evaluateCourseGradesAndGpa` & `runResolution.ts`)**:
   - Saat menghitung nilai di akhir semester, tugas khusus `isCourseStudyTask: true` disaring keluar dari daftar `courseTasks` (agar tidak dihitung ganda sebagai tugas fisik), sementara peningkatan `courseUnderstanding[course]` dari hasil belajar di Akhir Semester langsung mendongkrak nilai mata kuliah terkait hingga maksimal nilai `A`!

---

## 4. Kontrak Tipe & Konstanta Baru (`src/data/types.ts` & `src/data/constants.ts`)

- **`constants.ts`**:
  - `EARLY_FINISH_BABAK_BONUS = 925`
  - `END_OF_SEMESTER_UNDERSTANDING_MULT = 0.75`
  - `END_OF_SEMESTER_TECHNIQUE_DECK: TechniqueId[]` (10 kartu teknik)
  - `END_OF_SEMESTER_LIFE_QUALITY_DECK: TechniqueId[]` (`TEK_59`..`TEK_68`)
- **`types.ts`**:
  - Pada `TaskRunState`: tambahkan `isCourseStudyTask?: boolean`
  - Pada `ActiveRunState`:
    - `isEndOfSemesterPhase?: boolean`
    - `pendingEndOfSemesterPrompt?: boolean`
    - `earlyExitBabakRemaining?: number`
