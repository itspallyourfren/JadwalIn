# PRD & Technical Specification — Integrasi Pelatihan Regulasi Diri (MAPS-15) & Covert Assessment

**Proyek:** Jadwal-In! (Adaptasi Pelatihan *"Stop Menunda: Kelola Waktu dan Fokusmu"*)  
**Versi Dokumen:** 2.1.0 (Training & MAPS-15 Alignment)  
**Status:** Approved via `/grill-me` & `/architect` (Siap Implementasi setelah antrean edit kode selesai)  
**Referensi Akademik:** Mini TNA Kelompok 1 — Prodi Psikologi FIP UPI 2026 (González-Brignardello & Sánchez-Elvira Paniagua, 2023; Taqiyah & Syahputra, 2025)

---

## 1. Latar Belakang & Visi Desain Instruksional

### 1.1 Konteks Transisi: Dari *ProCrashment* ke *Jadwal-In!*
Pada rancangan awal (*ProCrashment*), simulasi menggunakan 24 fase/hari × 120 hari (2.880 fase) serta perangkat fisik terpisah (Sticky Notes, papan Kanban A3, lembar *If-Then Planning*). Format tersebut terbukti terlalu menguras waktu (*draining* > 1 jam untuk 1 run) dan memicu *cognitive overload*.

*Jadwal-In!* menyederhanakan semester menjadi **16 Cycle × 4 Babak = 64 Babak** yang dapat diselesaikan dalam **8–12 menit per run**. Agar pemangkasan durasi ini tidak menghilangkan ketercapaian **Learning Objectives (LO 1, LO 2, LO 3)**, pendekatan pelatihan diubah menjadi:
1. **Iterative Multi-Run (2–3 Run dalam 60 Menit):** Memanfaatkan siklus *Experiential Learning* (Kolb):
   - **Run #1 — *Spontaneous Baseline Run* (10–15 Menit):** Kelompok bermain secara naluriah tanpa arahan strategi kartu. Kebiasaan menunda mereka akan terekam diam-diam dan berdampak alami pada stat/IPK.
   - **Jeda Diskusi & *Aha! Moment* (15 Menit):** Kelompok membuka tab **Cermin Perilaku MAPS-15** di layar akhir (`EndingScreen`) dan membedah **Katalog 35 Teknik Belajar** untuk mendiskusikan strategi perbaikan.
   - **Run #2 (dan #3) — *Strategic Mastery Run* (20–25 Menit):** Kelompok bermain kembali menerapkan teknik inisiasi, manajemen beban/prioritas, dan perisai fokus hingga melampaui capaian Run #1.
   - **Debriefing & Evaluasi (10 Menit):** Perbandingan peningkatan antar-run & pengisian instrumen evaluasi Level 1 & Level 2.
2. **Covert Behavioral Assessment (*Stealth Assessment*):**
   Pemain **tidak** diberikan kuis pop-up atau label eksplisit yang menggurui di tengah permainan. Seluruh perilaku mereka direkam di balik layar melalui arsitektur *engine*, lalu diungkap di akhir permainan (*"Oh, jadi gitu!"*).

---

## 2. Temuan Audit Kode Saat Ini (Root Cause Mengapa Game Terlalu Mudah & Cepat)

Hasil investigasi mendalam terhadap kode `prototype/src/` menemukan **4 celah mekanik (*loopholes*)** yang membuat pemain yang menunda-nunda di Run #1 tetap mendapat hasil bagus tanpa merasakan dampak prokrastinasi:

1. **Celah Nilai "Tugas Menggantung" di [`grade.ts`](file:///d:/JadwalIn/prototype/src/engine/grade.ts#L168-L172) (Kritis):**
   - Pada fungsi `calcGpa`, jika sebuah mata kuliah tidak memiliki tugas yang `COMPLETED`, kode memeriksa tugas yang masih `ACTIVE` (`pct = progress / targetProgress`) dan memberikan nilai mata kuliah:
     - `pct >= 0.65` $\rightarrow$ **3.3 (B+)** walau tugas **belum dikumpulkan** dan pemahaman **0**!
     - `pct < 0.40` (bahkan `0% progres`) $\rightarrow$ **1.5 (C-/D)** gratis!
   - Sebaliknya, jika pemain rajin menyelesaikan tugas (`COMPLETED`) namun pemahamannya masih rendah (`0–10`), `rollGrade` memberi nilai **E (0.0)**. Artinya: **menunda dan tidak mengumpulkan tugas justru diberi hadiah IPK lebih tinggi daripada mengumpulkan tugas!**
2. **Inkonsistensi Ambang Beban Mental (`6` vs `10`):**
   - Di [`GameplayTopBar.tsx`](file:///d:/JadwalIn/prototype/src/components/GameplayTopBar.tsx#L139), gauge visual menampilkan `max={6}`.
   - Namun di [`constants.ts`](file:///d:/JadwalIn/prototype/src/data/constants.ts#L39), `MENTAL_BURDEN_THRESHOLD` disetel ke `10`.
   - Karena rumus malam hari di [`formula.ts`](file:///d:/JadwalIn/prototype/src/engine/formula.ts#L84) adalah `burden > MENTAL_BURDEN_THRESHOLD ? +1 : -1`, pemain yang menumpuk beban 7–9 poin tetap mendapat **pengurangan stres gratis `-1` setiap malam**.
3. **Bug Kartu `TEK_02` (*Task Chunking*) Kehilangan Progres di [`technique.ts`](file:///d:/JadwalIn/prototype/src/engine/technique.ts#L148-L162):**
   - Saat memainkan `TEK_02` (biaya `-4 Energi, +2 Stres, +12 Progres`), sub-tugas `[Chunk-1..3]` dihitung dari `Math.ceil(targetTask.progress / 3)` **sebelum** ditambahkan `progressGain` (`+12`), dan di [`gameTurn.ts`](file:///d:/JadwalIn/prototype/src/store/gameTurn.ts#L42-L46) nilai `res.progressGain` diabaikan. Akibatnya, memakai *Task Chunking* pada tugas `0%` membuang energi/stres tetapi menghasilkan `0` progres pada ketiga chunk! Selain itu belum ada guard agar `[Chunk-n]` tidak di-chunk berulang kali.
4. **Buff `TEK_13` (*WOOP Framework / If-Then Planning*) Belum Aktif di Event Kampus ([`gameActionsHelper.ts`](file:///d:/JadwalIn/prototype/src/store/gameActionsHelper.ts#L231-L235)):**
   - Fungsi `applyCampusEventChoice` sudah memeriksa `buff_premortem` dan `buff_flow_state`, tetapi belum memeriksa `buff_woop`. Padahal secara teoritis, *WOOP* adalah bentuk *If-Then Planning* untuk memitigasi lonjakan stres saat terpapar kejadian/distraksi tak terduga (LO 3).

---

## 3. Desain Mekanik Covert & Pemetaan 3 Dimensi MAPS-15

| Dimensi MAPS-15 & Learning Objective | Mekanik *Covert* di Dalam Game (Selama Run) | Indikator yang Direkam *Stealth Tracker* | Kartu Teknik yang Relevan (Tanpa Dibocorkan di Ending) |
| :--- | :--- | :--- | :--- |
| **LO 1: Core Procrastination**<br>*(Inisiasi Tugas / Kecepatan Memulai)* | **Beban Inisiasi (*Unstarted Task Drag*):**<br>Setiap tugas berstatus `ACTIVE` dengan `progress === 0` memiliki penghitung `unstartedBabakCount` (+1 tiap babak berlalu). Jika tugas didiamkan **`0%` selama $\ge 4$ babak (1 hari penuh)** sejak aktif, tugas tersebut menambah **+1 Beban Mental ekstra** hingga disentuh minimal 1 kali (`progress > 0`). | 1. Rata-rata jeda babak sebelum tugas pertama kali disentuh (`avgInitiationDelayBabak`).<br>2. Jumlah tugas yang sempat terkena *Beban Inisiasi* ($\ge 4$ babak masih `0%`).<br>3. Frekuensi pembukaan tugas baru (`0%` $\rightarrow$ `>0%`) menggunakan kartu inisiasi. | `TEK_31` (*5-Second Rule*), `TEK_08` (*The 10-Minute Rule*), `TEK_09` (*Eat That Frog!*), `TEK_04` (*The Zeigarnik Effect*), `TEK_27` (*Action Method Sprint*). |
| **LO 2: Poor Time Management**<br>*(Prioritas, Beban Kerja & Anti-Deadliner)* | **Kurva 3 Zona Beban Mental & Perbaikan Evaluasi KHS:**<br>1. `MENTAL_BURDEN_THRESHOLD` dikembalikan ke **`6`** (selaras dengan HUD `max={6}`).<br>2. Transisi Stres Malam dibagi menjadi **3 Zona**:<br>   - Beban $\le 5$ (*Terkendali*): Stres Malam **`-1`**.<br>   - Beban $6–7$ (*Waspada*): Stres Malam **`0`** (netral).<br>   - Beban $\ge 8$ (*Overload*): Stres Malam **`+1`**.<br>3. Tugas yang tidak dikumpulkan (`ACTIVE` saat semester berakhir) tidak lagi mendapat *partial credit* gratis tinggi (dihitung selayaknya tugas belum diserahkan, hanya mengandalkan pemahaman kuliah dasar dengan penalti tugas gagal). | 1. Persentase aksi pengerjaan yang dilakukan saat masa kritis (`remainingBabak <= 4` / *Deadliner Ratio*).<br>2. Jumlah malam yang dilalui dalam kondisi *Overload* (Beban $\ge 8$).<br>3. Jumlah tugas yang `EXPIRED` / terlambat dikumpulkan.<br>4. Frekuensi penggunaan kartu perencanaan & pemecahan tugas. | `TEK_02` (*Task Chunking*), `TEK_25` (*Matriks Eisenhower*), `TEK_11` (*The 1-3-5 Rule*), `TEK_12` (*Time Blocking*), `TEK_28` (*Ivy Lee Method*), `TEK_30` (*Kanban Focus*), `TEK_10` (*Prinsip Pareto*). |
| **LO 3: Work Disconnection**<br>*(Ketekunan Fokus & Mitigasi Distraksi)* | **Blind Event Choices & Perisai WOOP:**<br>1. Pada [`CampusEventModal.tsx`](file:///d:/JadwalIn/prototype/src/screens/CampusEventModal.tsx), **angka pasti & teks detail buff/debuff disembunyikan** sebelum dipilih (diganti dengan indikator arah konsekuensi kualitatif, mis. `⚡ Stamina`, `📚 Akademik`, `😊 Mood`), sehingga pilihan kelompok murni mencerminkan sikap regulasi diri mereka.<br>2. Buff `TEK_13` (*WOOP Framework*) ikut menahan lonjakan stres dari Event Kampus maksimal menjadi `+1`. | 1. *Task Focus Ratio* (rasio aksi yang konsisten melanjutkan tugas yang sedang dikerjakan vs berpindah-pindah tugas yang belum selesai tanpa *buff Interleaving*).<br>2. Respon terhadap Event Kampus (rasio memilih opsi fokus akademik/komitmen vs impuls kepuasan sesaat).<br>3. Berapa kali perisai fokus (`WOOP` / `Flow State` / `Premortem`) berhasil menangkis stres event. | `TEK_13` (*WOOP Framework*), `TEK_01` (*Pomodoro Technique*), `TEK_05` (*Seinfeld Strategy*), `TEK_07` (*Ulysses Pact*), `TEK_29` (*Flow State Sprint*), `TEK_35` (*Habit Stacking*), `TEK_14` (*Premortem Analysis*). |

---

## 4. Spesifikasi Teknis Perubahan per Lapisan Arsitektur

> [!IMPORTANT]
> Seluruh penamaan mengikuti `.agents/rules/02-naming-glossary.md`, logika rumus berada di `src/engine/`, dan setiap file dijaga ketat **< 500 baris**.

### 4.1 Kontrak Tipe Baru di `src/data/types.ts`

1. Tambahkan field pelacak inisiasi ringan pada `TaskRunState`:
   ```ts
   export type TaskRunState = {
     // ...field yang sudah ada...
     unstartedBabakCount?: number       // Bertambah +1 tiap babak selama status === 'ACTIVE' && progress === 0
     firstTouchedDelayBabak?: number    // Dikunci saat pertama kali progress > 0
   }
   ```
2. Tambahkan tipe ringkasan evaluasi MAPS-15 (`Maps15Evaluation`) yang disimpan di `RunSummary`:
   ```ts
   export type Maps15DimensionScore = {
     score: number          // 0 - 100 (semakin tinggi = regulasi diri semakin baik / prokrastinasi rendah)
     label: 'Perlu Perhatian' | 'Cukup Terkendali' | 'Regulasi Optimal'
     primaryFact: string    // Bukti perilaku utama (1 kalimat konkret)
     secondaryFact: string  // Bukti perilaku pendukung (1 kalimat konkret)
   }

   export type Maps15Evaluation = {
     initiation: Maps15DimensionScore       // LO 1: Inisiasi & Anti-Penundaan (Core Procrastination)
     timeManagement: Maps15DimensionScore   // LO 2: Manajemen Waktu & Beban (Poor Time Management)
     focusPersistence: Maps15DimensionScore // LO 3: Ketekunan Fokus & Anti-Distraksi (Work Disconnection)
     overallSelfRegulation: number          // Rata-rata tertimbang 0 - 100
   }
   ```
3. Perluas `RunSummary` dengan field opsional `maps15?: Maps15Evaluation` agar `EndingScreen` dapat membandingkan Run saat ini dengan Run sebelumnya di `archive.completedRuns`.
4. Tambahkan action `clearArchive: () => void` di `GameActions` (`useGameStore.ts`) untuk tombol **"Reset Arsip Sesi"** bagi fasilitator saat berganti kelompok pelatihan.

---

### 4.2 Formula & Engine Murni (`src/engine/`)

#### A. Perbaikan `src/data/constants.ts` & `src/engine/formula.ts`
- Di `src/data/constants.ts`:
  - Kembalikan `MENTAL_BURDEN_THRESHOLD = 6` (sesuai `02-naming-glossary.md` dan `GameplayTopBar.tsx`).
- Di `src/engine/formula.ts`:
  - **`calcMentalBurden(tasks, conditions)`:**
    Selain menghitung skala tugas `ACTIVE` (`Kecil: 1, Sedang: 2, Besar: 3, TA: 4`), tambahkan `+1` untuk setiap tugas `ACTIVE` yang `progress === 0 && (t.unstartedBabakCount ?? 0) >= 4` (*Beban Inisiasi*).
  - **`calcDailyTransition(stats, burden, tookSleepRest)`:**
    Terapkan **3 Zona Beban Mental**:
    ```ts
    const stressDelta = burden >= 8 ? 1 : burden <= 5 ? -1 : 0
    ```
    - Jika `burden <= 5`: Stres turun `-1`.
    - Jika `burden` bernilai `6` atau `7`: Stres tetap `0` (Zona Waspada).
    - Jika `burden >= 8`: Stres naik `+1` (Zona Overload).

#### B. Perbaikan Bug `TEK_02` (*Task Chunking*) di `src/engine/technique.ts`
- Pada `case 'TEK_02'`:
  - Cegah pemecahan ulang jika tugas sudah merupakan pecahan (`!targetTask.name.startsWith('[Chunk-')`).
  - Tambahkan `progressGain` ke progres awal sebelum dibagi atau terapkan `progressGain` langsung ke `[Chunk-1]` sehingga pemain langsung melihat progres nyata dan menggugurkan *Beban Inisiasi* (`progress > 0`).

#### C. Perbaikan Celah Nilai KHS di `src/engine/grade.ts`
- Pada `calcGpa`:
  - Hapus pemberian nilai tinggi gratis (`3.7 / 3.3 / 2.5`) untuk tugas yang masih berstatus `ACTIVE` (belum dikumpulkan sampai semester berakhir).
  - Tugas yang dibiarkan `ACTIVE` hingga semester berakhir diperlakukan belum dikumpulkan (mengandalkan nilai dasar pemahaman kuliah jika ada, dikurangi penalti tugas tidak tuntas `-0.3` per tugas). Dengan demikian, pemain **wajib menuntaskan dan mengumpulkan (`Turn In`) tugas** untuk meraih nilai penuh.

#### D. Modul Baru `src/engine/mapsReflection.ts` (+ Unit Test `mapsReflection.test.ts`)
Fungsi murni `evaluateMaps15(run: ActiveRunState): Maps15Evaluation` yang menghitung skor **0–100** untuk ketiga dimensi secara deterministik dari `run.activeTasks` dan `run.actionHistory`:

1. **Skor Dimensi 1 — Inisiasi Tugas (*Overcoming Core Procrastination*, 0–100):**
   - **Data yang dihitung:**
     - `avgDelay`: Rata-rata `firstTouchedDelayBabak` (atau `unstartedBabakCount` jika tidak pernah disentuh) dari seluruh tugas yang pernah `ACTIVE`.
     - `dragCount`: Jumlah tugas yang sempat mencapai `unstartedBabakCount >= 4` (terkena *Beban Inisiasi*).
     - `initCardCount`: Jumlah pemakaian kartu pemicu mulai (`TEK_31`, `TEK_08`, `TEK_09`, `TEK_04`, `TEK_27`).
   - **Rumus Skor:**
     $$\text{Score}_{\text{LO1}} = \text{clamp}\left(100 - \text{round}(\text{avgDelay} \times 8) - (\text{dragCount} \times 10) + \min(20, \text{initCardCount} \times 5),\ 0,\ 100\right)$$
   - **Contoh Fakta Konkret:**
     - `primaryFact`: *"Rata-rata tugas baru mulai dikerjakan setelah didiamkan X.X babak sejak diterima."*
     - `secondaryFact`: *"Terdapat N tugas yang mengendap di 0% lebih dari 1 hari penuh (memicu Beban Inisiasi)."*

2. **Skor Dimensi 2 — Manajemen Waktu & Beban (*Overcoming Poor Time Management*, 0–100):**
   - **Data yang dihitung:**
     - `deadlinerActions`: Persentase aksi kartu yang baru dimainkan saat sisa waktu tugas target kritis (`remainingBabak <= 4`) atau penggunaan `TEK_24` (Exhaust SKS).
     - `expiredOrInvalidCount`: Jumlah tugas berstatus `EXPIRED`, `DROPPED` (invalid turn-in), atau masih `ACTIVE` (belum dikumpulkan) di akhir semester.
     - `overloadNights`: Jumlah malam di `actionHistory` (`type === 'NIGHT'`) di mana Beban Mental berada di zona Overload ($\ge 8$).
     - `planCardCount`: Jumlah pemakaian kartu perencanaan (`TEK_02`, `TEK_10`, `TEK_11`, `TEK_12`, `TEK_25`, `TEK_28`, `TEK_30`).
   - **Rumus Skor:**
     $$\text{Score}_{\text{LO2}} = \text{clamp}\left(100 - (\text{expiredOrInvalidCount} \times 18) - (\text{overloadNights} \times 6) - \text{round}(\text{deadlinerRatio} \times 35) + \min(20, \text{planCardCount} \times 4),\ 0,\ 100\right)$$
   - **Contoh Fakta Konkret:**
     - `primaryFact`: *"X% aksi pengerjaan dilakukan saat tenggat sudah kritis (≤ 4 babak), dengan N tugas gagal/terlambat kumpul."*
     - `secondaryFact`: *"Mengalami N malam dengan tumpukan Beban Mental berlebih (Overload ≥ 8)."*

3. **Skor Dimensi 3 — Ketahanan Fokus (*Overcoming Work Disconnection*, 0–100):**
   - **Data yang dihitung:**
     - `taskSwitchCount`: Berapa kali pemain berpindah target tugas di `actionHistory` padahal tugas sebelumnya belum mencapai 100% (dikecualikan jika sedang aktif `buff_interleaving` dari `TEK_19`).
     - `distractionChosenCount`: Berapa kali dalam `CampusEvent` pemain memilih opsi yang mengorbankan progres/pemahaman akademik (`deltaProgress < 0` atau `deltaUnderstanding < 0`).
     - `shieldedCount`: Berapa kali pemain menggunakan kartu perisai fokus/komitmen (`TEK_01`, `TEK_05`, `TEK_07`, `TEK_13`, `TEK_14`, `TEK_29`, `TEK_35`).
   - **Rumus Skor:**
     $$\text{Score}_{\text{LO3}} = \text{clamp}\left(100 - (\text{taskSwitchCount} \times 6) - (\text{distractionChosenCount} \times 12) + \min(24, \text{shieldedCount} \times 4),\ 0,\ 100\right)$$
   - **Contoh Fakta Konkret:**
     - `primaryFact`: *"Berpindah-pindah fokus tugas yang belum rampung sebanyak N kali selama semester."*
     - `secondaryFact`: *"Tergoda mengambil jalan pintas/distraksi pada N dilema kampus."*

---

### 4.3 Perubahan pada Lapisan UI & Komponen (`src/screens/` & `src/components/`)

#### 1. `src/screens/CampusEventModal.tsx` — Sembunyikan Spoiler Angka Pasti
- Pada fungsi `renderDeltaBadges(choice)`:
  - Jangan tampilkan angka eksak (`+12 Progres`, `-5 Pemahaman`, `+4 Joy`) maupun bocoran teks penuh `specialStatus` sebelum pemain memilih.
  - Ganti dengan **Indikator Arah Konsekuensi Kualitatif** (maksimal 3 tag ringkas berikon):
    - Jika `choice.progress > 0 || choice.understanding > 0` $\rightarrow$ Tag **`Fokus Akademik`** (`BookOpen` / `Sparkles`).
    - Jika `choice.joy > 0 || choice.energy > 0` $\rightarrow$ Tag **`Pemulihan / Sosial`** (`Sun` / `Zap`).
    - Jika `choice.stress > 2 || choice.energy <= -4` $\rightarrow$ Tag **`Menguras Fisik & Mental`** (`AlertTriangle`).
    - Jika `choice.targetScope !== 'Tidak Ada'` $\rightarrow$ Tetap tampilkan scope sasaran (`🎯 ${choice.targetScope}`) agar relevan secara kontekstual.

#### 2. `src/screens/EndingScreen.tsx` (+ Sub-komponen `src/components/MapsReflectionPanel.tsx` agar `< 500` baris)
- Tambahkan **Tab Switcher Bergaya Game** di bagian atas `EndingScreen`:
  - **TAB 1: `TRANSKRIP AKADEMIK & EPILOG`** (Tampilan KHS & narasi epilog yang sudah ada saat ini).
  - **TAB 2: `CERMIN REGULASI DIRI (MAPS-15)`** (Komponen baru `MapsReflectionPanel.tsx`):
    - **Kolom Kiri:** 3 Kartu Dimensi MAPS-15 (*Inisiasi Tugas*, *Manajemen Waktu & Beban*, *Ketahanan Fokus*) lengkap dengan:
      - Skor `0–100` & Status Label (`Regulasi Optimal` / `Cukup Terkendali` / `Perlu Perhatian`).
      - **Indikator Perbandingan Otomatis (Khusus Run #2 dst.):** Jika di `archive.completedRuns` terdapat run sebelumnya yang memiliki data `maps15`, tampilkan selisihnya (mis. `▲ +22 pt vs Run #1` berwarna hijau atau `▼ -8 pt` berwarna merah). Jika baru Run #1, tampilkan penanda `BASELINE RUN #1`.
      - 2 baris bukti perilaku konkret (`primaryFact` & `secondaryFact`).
    - **Kolom Kanan:** **Kartu Insight Diagnostik Mandiri Peserta**:
      - **Diagnosis Tipe Prokrastinasi Tim:** Menentukan pola dominan tim (misal: *The Hesitant Starter*, *The High-Stress Deadliner*, atau *The Distracted Swapper*).
      - **Kekuatan Utama Tim:** Mengapresiasi perilaku positif yang berhasil dilakukan tim (misal: *Ketahanan Joy Terjaga*, *Keberanian Menolak Distraksi*).
      - **Blind Spot & Titik Rawan:** Menjelaskan akar masalah psikologis yang membuat karakter tim sempat tertekan.
      - **Pertanyaan Refleksi Mandiri:** Pertanyaan pemantik diskusi untuk mengisi LK-01 tanpa membocorkan nama kartu jawaban.
    - **Fitur Aksi Bawah:**
      - **Tombol "Salin Ringkasan Rapor (Teks Insight)":** Menyalin narasi insight rapi ke clipboard peserta agar bisa langsung dibaca dan disimpan di catatan HP / WA kelompok.
      - **Tombol "Salin Kode Evaluasi (Format Form)":** Menyalin kode telemetri ringkas untuk submit Google Form evaluasi UAS (`JADWALIN-V2|KEL:...`).

#### 3. `src/components/DeckViewerModal.tsx` & `src/screens/MainMenuScreen.tsx` — Katalog 35 Teknik Belajar & Reset Sesi
- **Di `DeckViewerModal.tsx`:**
  - Tambahkan 1 tab baru di paling kanan: **`KATALOG 35 TEKNIK (ENSIKLOPEDIA)`**.
  - Saat tab tersebut aktif, tampilkan seluruh 35 kartu dari `teknik.json` beserta informasi biaya energi, syarat fase, efek stat, dan teks `specialEffect` ketika kartu diklik/di-hover, **tanpa** label kunci jawaban dimensi MAPS-15.
- **Di `MainMenuScreen.tsx` (Modal `ARSIP & GALERI`):**
  - Tambahkan tombol pembuka **`BUKA KATALOG 35 TEKNIK BELAJAR`** (yang memanggil `DeckViewerModal` dalam mode katalog penuh) sehingga kelompok dapat membedah seluruh kartu saat jeda diskusi 15 menit di Menu Utama.
  - Tambahkan tombol **`RESET ARSIP SESI`** (dengan konfirmasi 2-klik sederhana) yang memanggil `clearArchive()` agar fasilitator dapat mengosongkan riwayat Run #1/#2 saat berganti kelompok baru.

---

## 5. Urutan Implementasi Atomik (Siap Dieksekusi via `/dev`)

Ketika AI coder lain sudah selesai mengedit kode, kita dapat langsung mengeksekusi 6 langkah atomik ini:

1. **Step 1 (Types & Constants):** Update `src/data/constants.ts` (`MENTAL_BURDEN_THRESHOLD = 6`) dan `src/data/types.ts` (`unstartedBabakCount`, `firstTouchedDelayBabak`, `Maps15Evaluation`, `clearArchive`).
2. **Step 2 (Engine Fixes & Stealth Tracker + TDD):**
   - Update `src/engine/formula.ts` (*Beban Inisiasi* $\ge 4$ babak `0%` $\rightarrow$ `+1` beban; 3 zona stres malam `<=5: -1`, `6-7: 0`, `>=8: +1`).
   - Fix bug `TEK_02` di `src/engine/technique.ts` dan celah nilai tugas `ACTIVE` di `src/engine/grade.ts`.
   - Buat `src/engine/mapsReflection.ts` + `src/engine/mapsReflection.test.ts` dan sesuaikan unit test `formula.test.ts` & `grade.test.ts`.
3. **Step 3 (Store Integration):**
   - Update `decrementTasksCountdown` & `applyTechniqueToRun` di `src/store/gameTurn.ts` untuk mencatat `unstartedBabakCount` dan `firstTouchedDelayBabak`.
   - Tambahkan dukungan `buff_woop` pada `applyCampusEventChoice` di `src/store/gameActionsHelper.ts`.
   - Integrasikan `evaluateMaps15(run)` ke `computeRunResolution` di `src/store/runResolution.ts` dan tambahkan `clearArchive` di `src/store/useGameStore.ts`.
4. **Step 4 (UI — Blind Campus Event & Katalog 35 Teknik):**
   - Update `src/screens/CampusEventModal.tsx` (indikator kualitatif tanpa bocoran angka).
   - Update `src/components/DeckViewerModal.tsx` & `src/screens/MainMenuScreen.tsx` (Tab Katalog 35 Teknik + tombol Reset Arsip Sesi).
5. **Step 5 (UI — Cermin Regulasi Diri MAPS-15 di EndingScreen):**
   - Buat `src/components/MapsReflectionPanel.tsx` dan pasang tab switcher di `src/screens/EndingScreen.tsx`.
6. **Step 6 (Quality Gate):**
   - Jalankan `npx tsc --noEmit`, `npx vitest run`, dan pastikan seluruh file `< 500` baris.
