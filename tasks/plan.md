# Jadwal-In! — Master Implementation Plan

**Arsitektur:** Pure Engine + Zustand Persist State Machine + 16:9 Anime UI  
**Target File Limit:** Maksimal 500 baris per file (Prinsip YAGNI)  
**Prinsip Kerja:** TDD Red-Green (Engine First) -> Store Integration -> Visual UI Layer -> Polish  

---

## Dependency Graph Tugas

```mermaid
flowchart TD
    subgraph Phase1 [Fase 1: Setup Proyek, Data & Engine]
        T1_1[1.1 Inisialisasi Vite + React + Tailwind + Vitest] --> T1_2[1.2 Sync Script: Sheet to JSON Data Pipeline]
        T1_2 --> T1_3[1.3 Types & Constants Definition (Lifespans, Scores, Modifiers)]
        T1_3 --> T1_4[1.4 Engine: Seeded RNG Mulberry32]
        T1_4 --> T1_5[1.5 Engine: Formula, Clamping & Transisi Harian Malam-ke-Pagi]
        T1_5 --> T1_6[1.6 Engine: Deck Cycle, Reshuffle & Priority Cards]
        T1_6 --> T1_7[1.7 Engine: Weighted Grade, Mental Modifiers, GPA & Skor Akhir]
        T1_7 --> T1_8[1.8 Engine: 10 Ending Hierarchy Resolver]
    end

    subgraph Phase2 [Fase 2: State Machine & Zustand Stores]
        T1_8 --> T2_1[2.1 useSettingsStore dengan Persist & Audio Controls]
        T1_8 --> T2_2[2.2 useGameStore Architecture & Granular Ironman Persist]
        T2_2 --> T2_3[2.3 State Machine Actions: Inisialisasi Karakter (6-9 Tugas & Lifespan)]
        T2_3 --> T2_4[2.4 State Machine Actions: Phase Turn Draw, Card Play & Task Countdown]
        T2_4 --> T2_5[2.5 State Machine Actions: Lecture Attended / Bolos (Kuota Toleransi 1x)]
        T2_5 --> T2_6[2.6 State Machine Actions: 10 Campus Event Resolution]
        T2_6 --> T2_7[2.7 State Machine Actions: Night Transition, Cycle Increment & Ending Climax]
    end

    subgraph Phase3 [Fase 3: Stage 16:9 & Komponen Game Reusable]
        T2_7 --> T3_1[3.1 Fixed 16:9 Stage Container & Index CSS Theme Tokens]
        T3_1 --> T3_2[3.2 Motion Presets & Game Typography]
        T3_2 --> T3_3[3.3 Stat Gauges: Energi, Joy, Stres, Beban Mental]
        T3_3 --> T3_4[3.4 Physical Card Component: Technique, Rest, Lecture]
        T3_4 --> T3_5[3.5 Procedural Web Audio Synth & Audio Player]
    end

    subgraph Phase4 [Fase 4: Layar Permainan (Screens) & Modul]
        T3_5 --> T4_1[4.1 PG-01 Main Menu Screen]
        T4_1 --> T4_2[4.2 PG-02 Character Select Screen]
        T4_2 --> T4_3[4.3 PG-03 Gameplay Study Desk Screen]
        T4_3 --> T4_4[4.4 PG-04 Collapsible Academic Sidebar Drawer]
        T4_4 --> T4_5[4.5 PG-05 Card Drafting Modal & PG-06 Thinning Modal]
        T4_5 --> T4_6[4.6 PG-07 Campus Event Modal & PG-08 Lecture Banner]
        T4_6 --> T4_7[4.7 PG-09 Audio Settings Modal & PG-10 Pause Menu]
        T4_7 --> T4_8[4.8 PG-11 Ending Screen & KHS Transcript Cinematic]
        T4_8 --> T4_9[4.9 POP-01 s.d. POP-07 Pop-up Catalog Integration]
    end

    subgraph Phase5 [Fase 5: Verifikasi, QA & Polish]
        T4_9 --> T5_1[5.1 TypeScript Strict Audit & File Size Gatekeeper (<200 lines)]
        T5_1 --> T5_2[5.2 Vitest Engine Full Suite Run]
        T5_2 --> T5_3[5.3 Full Playthrough Smoke Test: Prolog to Graduation/Burnout]
    end
```

---

## Rincian Paket Kerja Atomik

### Paket 1: Engine Murni & Pipeline Data

- **1.1 Setup Project:** Konfigurasi `package.json`, Vite, TypeScript, Tailwind v4, Vitest.
- **1.2 Data Sync Script:** `scripts/sync-sheet.ts` membaca `sheet.xlsx` $\rightarrow$ mengekstrak ke `src/data/*.json` dengan konversi teks angka bersih.
- **1.3 Types & Constants:** `src/data/types.ts` dan `src/data/constants.ts` sesuai glossary (durasi lifespan tugas, starting stats karakter, bobot skor akhir).
- **1.4 RNG:** `src/engine/rng.ts` dan `src/engine/rng.test.ts` (Mulberry32 PRNG).
- **1.5 Formula:** `src/engine/formula.ts` dan `src/engine/formula.test.ts` (clamp, multiplier pemahaman, penalti stres, kalkulasi transisi malam-ke-pagi).
- **1.6 Deck:** `src/engine/deck.ts` dan `src/engine/deck.test.ts` (draw 3 kartu, auto-reshuffle, priority cards, exhaust handling).
- **1.7 Grade & Score:** `src/engine/grade.ts` dan `src/engine/grade.test.ts` (weighted roll grade, confidence boost Joy>7, penalti stres $\ge 8$, The 85% rule penalty, IPK, dan formula skor total run).
- **1.8 Ending Resolver:** `src/engine/ending.ts` dan `src/engine/ending.test.ts` (hierarki 10 ending).

### Paket 2: Zustand Stores & State Machine

- **2.1 useSettingsStore:** Volume sliders, dynamic ducking toggle, ambience presets, persist key `jadwalin-settings`.
- **2.2 useGameStore:** Persist key `jadwalin-run`, granular auto-save, struktur `currentRun` dan `archive`.
- **2.3 Actions Setup:** Inisialisasi karakter (starting stat individual), RNG task pool (6-9 tugas ber-lifespan), starter deck 7 kartu.
- **2.4 Actions Turn:** Draw 3 hand, play card, countdown lifespan tugas, evaluasi tugas gugur jika expired, quick rest, reroll hand.
- **2.5 Actions Kuliah:** Slot kartu kuliah wajib di meja, attend vs bolos, kuota toleransi 1x (bolos $\ge 2\times \rightarrow$ END_09).
- **2.6 Actions Event & Climax:** Event trigger EVT_01..10, transisi harian malam-ke-pagi, chapter transitions (Cycle 4, 8, 12), finale (Cycle 16), rolling KHS evaluation.

### Paket 3: Visual Foundation & Anime Game Components

- **3.1 Stage 16:9:** `src/components/StageContainer.tsx` dengan letterbox background & border anime.
- **3.2 Tokens & CSS:** `@theme` tokens di `src/index.css` (warna stat, frame rarity, font display).
- **3.3 Stat Gauges:** `src/components/StatGauge.tsx` bersegmen tebal dan floating number indicators.
- **3.4 Physical Cards:** `src/components/CardView.tsx` dengan rarity frame, energy cost badge, hover lift + tilt.
- **3.5 Audio Synth:** `src/components/AudioPlayer.tsx` Web Audio API procedural sound fallback.

### Paket 4: Layar & Modul Interaktif (PG-01 s.d. PG-11)

- **4.1 Main Menu (PG-01):** Layar utama, tombol mulai/lanjut/pengaturan/arsip.
- **4.2 Karakter & Setup (PG-02):** Carousel 6 karakter MBTI, preview trait, jadwal dan SKS.
- **4.3 Meja Belajar (PG-03):** Persistent HUD meja belajar, kalender babak, 3 kartu playable di tangan.
- **4.4 Academic Sidebar (PG-04):** Drawer kanan 300ms, Shared Pool radial gauge, countdown timer tugas bar, tombol 85% rule & drop tugas.
- **4.5 Drafting & Thinning (PG-05 & PG-06):** Modal 3 kartu baru (cycle genap) & modal buang kartu (tiap chapter).
- **4.6 Event & Kuliah (PG-07 & PG-08):** Dialog naratif event kampus & banner transisi kuliah pasif.
- **4.7 Audio Settings & Pause (PG-09 & PG-10):** Modal volume audio & pause quick menu (Esc key).
- **4.8 Ending Screen (PG-11):** Transkrip KHS, rolling grade dramatis, IPK, skor run, epilog narasi & tombol kembali.

### Paket 8: Balancing & Update Kartu Teknik (TEK_01 - TEK_35) dan Pool Istirahat (IST_01 - IST_08)

- **8.1 Data Pipeline Update:** Sinkronisasi master data `live_teknik.csv` (35 kartu) dan `live_istirahat.csv` (8 rest) ke dalam `sheet_dump.json` dan `src/data/*.json`.
- **8.2 Asset Mapping Fallback:** Registrasi 11 kartu baru ke visual asset mapping tanpa broken link.
- **8.3 TDD Engine Tests:** Test suite Vitest komprehensif untuk seluruh perubahan formula lama dan 11 mekanik kartu baru.
- **8.4 Engine Logic Implementation:** Implementasi pure function di `src/engine/technique.ts` dan `src/engine/rest.ts`.
- **8.5 Store & State Integration:** Penanganan buff berkelanjutan, splash progress tugas, dan stack kumulatif run.

### Paket 11: Mode Tutorial Interaktif (Driver.js UI Tour + Demo 1 Cycle Sandbox)

- **11.1 Asset Pipeline & Main Menu Entry:** Konversi & kompresi `D:\Download\aset jadwalin\button\btn_tutorial.png` ke `prototype/public/assets/menu/btn_tutorial.webp` (525x700, ~120KB). Tambahkan dialog pilihan di tombol [03] "CARA BERMAIN" (Pilihan: Panduan Teks vs Mode Tutorial Interaktif).
- **11.2 In-Memory Sandbox Store State:** Tambahkan `isTutorialMode` dan `backupRun` di `useGameStore` untuk mengisolasi sesi demo 1 Cycle tanpa menimpa atau merusak save data run aktif di `localStorage`.
- **11.3 Driver.js Crystal Glass Anime Theme:** Konfigurasi library `driver.js` dengan styling kustom kaca kristal biru, tipografi *Plus Jakarta Sans*, tombol oranye-emas, serta SFX audio terintegrasi.
- **11.4 8-Step UI Tour:** Implementasi tur visual terarah menyorot Vitals, Waktu, Perkuliahan, Tugas Aktif, Tangan Kartu, Inspektur Kartu, Aksi Cepat/Reroll, dan Edge Dock/Tab.
- **11.5 Guided Interactive Demo 1 Cycle:** Simulasi babak Pagi s.d. Malam terpandu langkah demi langkah (pilih kartu Pomodoro, pilih tugas target, eksekusi, manajemen istirahat/kuliah siang, penyelesaian tugas sore, dan evaluasi malam).
- **11.6 Tutorial Completion & Exit Flow:** Modal selebrasi Crystal Glass penyelesaian tutorial ("Kembali ke Menu" atau "Mulai Semester Baru"), serta opsi "Lewati / Keluar Tutorial" kapan saja.

### Paket 12: Anti-Frustration & Game Balance Tweaks (Pilar 1–3)

- **12.1 Pilar 1 Joy Stabilizer:**
  - `gameActionsHelper.ts`: `applyLectureAttendance` Joy delta disesuaikan dari `-2` ke `-1`.
  - `formula.ts`: `calcDailyTransition` mempertahankan Joy jika `tookSleepRest === true` (penalti `-1 Joy` hanya untuk begadang).
  - `constants.ts`: `APATHY_STREAK` dinaikkan dari `4` ke `5` babak.
- **12.2 Pilar 2 Stress Dampener:**
  - `constants.ts`: `MENTAL_BURDEN_THRESHOLD` dinaikkan dari `6` ke `7` (memberi ruang saat TA aktif).
  - `formula.ts`: `calcProgressMultiplier` saat stres 10 disesuaikan ke `0.65x` (dari `0.50x`), dan stres 8-9 ke `0.85x` (dari `0.75x`).
  - `rest.ts`: Penurunan stres minimal `-2` saat Quick Rest dipilih pada kondisi kritis (Stres ≥ 8).
- **12.3 Pilar 3 TA Focus & Catch-Up Mechanic:**
  - `taskSpawn.ts`: Throttling tugas baru jika Tugas Akhir sudah berstatus `ACTIVE` dan pemain memegang ≥3 tugas aktif.
  - `useGameStore.ts`: Bobot draw kartu darurat `TEK_24` (Exhaust SKS) dinaikkan dari `10%` ke `25%` di Cycle 14–16 jika TA < 85%.
- **12.4 Verification Suite:**
  - Vitest regression test di `formula.test.ts`, `taskSpawn.test.ts`, dan `deck.test.ts`.
  - 10x Headless simulation re-run via `scripts/simulate.ts` untuk memverifikasi rasio kelulusan naik dan `END_08` tereliminasi di early game.

### Paket 14: Toleransi Evaluasi Nilai Tugas Tidak Tuntas & Sinkronisasi KHS-ke-IPK (Academic Partial Credit)

- **14.1 Pure Engine Formula:** Implementasi `calcPartialGrade` di `src/engine/grade.ts` dengan fokus utama progres (bobot 75% progres, 25% pemahaman), aturan batas E (< 20% progres), dan plafon batas nilai maksimal 'C' (Grade Point 2.0).
- **14.2 Comprehensive GPA Calculation:** Refactor `calcGpa` di `src/engine/grade.ts` agar mengevaluasi seluruh kurikulum mata kuliah karakter (`courseSks`), menggabungkan nilai tugas tuntas dan tugas parsial, serta mencerminkan penalti kegagalan secara proporsional.
- **14.3 State Resolution Integration:** Integrasikan `calcPartialGrade` di `src/store/runResolution.ts` untuk mengisi `finalGrade` tugas non-COMPLETED dan filter `sksMap` spesifik untuk karakter aktif (`run.characterId`).
- **14.4 UI Academic Transcript Sync:** Perbarui `src/components/AcademicTranscriptPanel.tsx` agar menampilkan nilai matkul berdasarkan `finalGrade` tugas nyata (termasuk nilai parsial/toleransi) dan pemahaman materi.
- **14.5 Mock Preview Run Alignment:** Sinkronkan `MOCK_PREVIEW_RUN` di `src/screens/EndingScreen.tsx` dengan data tugas & pemahaman yang konsisten sehingga nilai IPK mock terhitung akurat sesuai KHS.

### Paket 15: Kompendium In-Game (Ragam Istirahat & Dilema Event Kampus di Modal Kartu)

- **15.1 Tab & State Type Extension:**
  - Tambahkan tab `REST_CATALOG` ("☕ Ragam Istirahat") dan `EVENT_CATALOG` ("🏛️ Dilema Kampus") pada `TabType` di `src/components/DeckViewerModal.tsx`.
  - Pasang navigasi tab responsif dengan visual *flat paper sheet* dan indikator badge jumlah entri (12 opsi istirahat & 20 event kampus).
- **15.2 Komponen `RestCatalogView.tsx`:**
  - Desain Master-Detail grid 12 opsi istirahat (`IST_01` s.d. `IST_12`) dari `src/data/istirahat.json`.
  - Filter interaktif berdasarkan Rarity / Probabilitas (`Semua`, `Tinggi 35%`, `Sedang 20%`, `Rendah 10%`) dan indikator sinergi waktu (Siang, Malam).
  - Tampilan detail lembar catatan: ringkasan dampak stat standar (⚡ Energi, 😊 Joy, 💥 Stres, 📖 Pemahaman), teks narasi santai, kotak rincian efek khusus, dan analisis peluang kemunculan.
- **15.3 Komponen `CampusEventCatalogView.tsx`:**
  - Desain Master-Detail browser 20 event kampus (`EVT_01` s.d. `EVT_20`) dari `src/data/event_kampus.json`.
  - Filter dinamis berdasarkan Babak/Waktu Pemicu (`Pagi`, `Siang`, `Sore`, `Malam`, `Bebas`) dan Chapter ketersediaan (1–4).
  - Visual VN Dossier: Judul event ramah awam, teks narasi dilema kampus, serta komparator komparatif Pilihan A vs Pilihan B (*Side-by-Side Dual Notebook*) lengkap dengan suara hati (*thought*), matriks perubahan stat (Energi, Joy, Stres, Pemahaman, Progres), sasaran tugas (*targetScope*), dan kotak durasi Buff/Debuff (*specialStatus*).
- **15.4 Diferensiasi & Segmentasi Kartu Teknik (`TechniqueCatalogView.tsx`):**
  - Pisahkan katalog teknik menjadi 2 kategori jelas: **33 Teknik Belajar Ilmiah Nyata** (`TEK_01`–`TEK_22`, `TEK_25`–`TEK_35`) vs **5 Kartu Fiksi Karakter/Game** (`TEK_23` Fabian, `TEK_24` SKS, `TEK_36` Bhumi, `TEK_37` Mahika, `TEK_38` Rendra).
  - Tambahkan filter chips (`Semua 38`, `Ilmiah Nyata 33`, `Fiksi Karakter 5`), section header judul pemisah, dan badge visual unik (`📘 TEKNIK NYATA` hijau/biru vs `🎭 KARTU FIKSI GAME` ungu/amber).
  - Tampilkan nama tokoh pencetus & link teori untuk teknik nyata, serta nama karakter RPG & fungsi mekanik untuk kartu fiksi.
- **15.5 Integrasi In-Game & Menu Utama:**
  - Pasang subview `TechniqueCatalogView`, `RestCatalogView`, dan `CampusEventCatalogView` ke dalam `DeckViewerModal.tsx`.
  - Pastikan akses instan via tombol dock KARTU (Shortcut: `D`) saat gameplay aktif dan tombol ensiklopedia katalog di `MainMenuScreen.tsx`.
- **15.6 Kepatuhan Arsitektur & Verification:**
  - Memastikan seluruh file modular: `DeckViewerModal.tsx` (< 350 baris), `TechniqueCatalogView.tsx` (< 280 baris), `RestCatalogView.tsx` (< 280 baris), dan `CampusEventCatalogView.tsx` (< 350 baris) jauh di bawah batas *hard ceiling* 750 baris.
  - Zero regression: `npx tsc --noEmit` bersih dan seluruh unit test engine Vitest (571 test) tetap lulus.

### Paket 16: Narrative Expansion 6 Karakter Expert (240 Adegan Multi-Varian)

- **16.1 Arsitektur Data & Matriks Naratif:** Penyusunan spesifikasi resmi di `docs/SPEC_NARRATIVE_EXPANSION_EXPERT_CHARACTERS.md` mencakup skema `StoryDialogueLine`, konvensi ID `Story_Id` (`STR_PRO_xx_A/B`, `STR_CHx_xx_KOND_A/B`, `STR_END_xx_EPI_CHRxx_A/B`), dan pemetaan relasi antar-karakter.
- **16.2 Drafting Batch 1 (Prologue & 3 Chapter Transitions):** Penulisan naskah dialog Prologue (2 varian) dan Chapter Transitions (3 Chapter × 3 Kondisi `Produktif`/`Stabil`/`Kewalahan` × 2 Varian = 18 adegan) untuk CHR-07 s.d. CHR-12 (total 120 adegan).
- **16.3 Drafting Batch 2 (Ending Epilogues END_01 s.d. END_10):** Penulisan naskah dialog epilog untuk seluruh 10 Ending kanonik game × 2 varian dialog personal untuk CHR-07 s.d. CHR-12 (total 120 adegan).
- **16.4 Sinkronisasi Database & Pipeline Ekstraksi:** Pembaruan file CSV `copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv`, master workbook `COPYWRITING_MASTER_JADWALIN.xlsx`, Google Sheets online, dan ekstraksi otomatis ke runtime JSON `game/src/data/storyDialogue.json`.
- **16.5 Engine Verification & Vitest Testing:** Penambahan unit test di `game/src/engine/story.test.ts` untuk memverifikasi seluruh 240 Story_Id ter-resolve secara deterministik oleh RNG tanpa fallback kosong.

### Paket 17: Pembatasan 12 Kelompok & Penguncian Karakter Sesi Pelatihan (Training Session Group Lock)

- **17.1 Pure Engine Code & Rentang Kelompok (1–12):**
  - Perbarui `src/engine/trainingCode.ts`: Batasi validasi kelompok secara ketat ke 1..12 (`TRAINING_MAX_GROUPS = 12`). Tolak kelompok di luar rentang (`00`, `13+`).
  - Tambahkan fungsi murni `validateTrainingActivationCode` dengan status error terstruktur (`GROUP_OUT_OF_RANGE`, `INVALID_RUN`, dll.) serta helper `getLockedCharacterForGroup`.
  - TDD Vitest: Tambahkan suite pengujian di `src/engine/trainingCode.test.ts` untuk memverifikasi batas 1..12 dan penolakan kelompok > 12.
- **17.2 State Management & Persist (`src/store/useGameStore.ts`):**
  - Tambahkan state `groupCharacterLocks: Record<string, CharacterId>` (disimpan persisten di `jadwalin-run`).
  - Tambahkan actions `lockGroupCharacter(groupCode, characterId)` dan `unlockGroupCharacterByFacilitator(groupCode)`.
  - Integrasikan ke `restoreRun1Backup` agar saat kode backup Run 1 di-restore di laptop berbeda, karakter langsung terkunci otomatis ke kelompok tersebut.
  - Integrasikan ke `resolveFinalRun` dan `quitToMainMenu` untuk memastikan persiapan Run 2 tetap terkunci pada karakter Run 1.
- **17.3 UI/UX Layar Pemilihan Karakter (`src/screens/CharacterSelectScreen.tsx`):**
  - Deteksi status kunci: jika kelompok sudah memiliki `lockedCharId`, otomatis pilih karakter tersebut dan kunci (disable) 11 karakter lain dengan visual gembok & opacity rendah.
  - Hilangkan tombol 'X' (Clear Session) bagi peserta saat mode pelatihan aktif untuk mencegah bypass ke karakter expert.
  - Implementasikan konfirmasi 2 langkah: jika belum terkunci, tombol bertuliskan *"KUNCI KARAKTER & MASUK SEMESTER"*, menampilkan modal konfirmasi resmi sebelum penguncian permanen.
  - Fasilitator emergency override: sediakan jalan keluar aman via long-press (3 detik) atau dialog unlock fasilitator jika terjadi kesalahan pemilihan di awal.
  - Audit batas baris: pastikan `CharacterSelectScreen.tsx` tetap terjaga < 750 baris dengan mengekstrak modal konfirmasi jika diperlukan.
- **17.4 Verification & Quality Gate:**
  - `npx vitest run` 100% pass (termasuk test baru batas kelompok 12 & penguncian karakter).
  - `npx tsc --noEmit` zero error.
  - Uji alur end-to-end: Input kode Kelompok 03 -> Kunci Raden -> Run 1 -> Run 2 otomatis terkunci ke Raden.

### Paket 5: Campus Event Feedback & Floating Badges (`SPEC_CAMPUS_EVENT_FEEDBACK`)

- **18.1 Pure Engine Implementation (`src/engine/campusEvent.ts`):**
  - Implementasi fungsi murni `getCampusEventFeedback(choice: CampusEventChoice, run: ActiveRunState): EventChoiceFeedback`.
  - Filter delta non-zero untuk Joy, Energi, Stres, Progres, Pemahaman.
  - Tangani efek kondisi khusus: `buff_flow_state` (0 Stres), `buff_woop` (+1 Stres Tertahan), dan `specialStatus` (`✨ Efek [Nama Status] Telah Aktif!`).
  - Unit tests di `src/engine/campusEvent.test.ts` untuk memastikan akurasi feedback 100%.
- **18.2 Badge Styling & Z-Index Optimization (`src/components/FloatingNumbersFx.tsx`):**
  - Tambahkan kategori lencana `Efek / Kondisi Aktif` dengan palet kertas zamrud (`#ECFDF5`, `#34D399`, `#065F46`) dan ikon `<Sparkles />`.
  - Naikkan z-index container ke `z-[150]` agar lencana melayang jelas di atas backdrop modal tanpa tertutup.
- **18.3 Modal Preview & Resolution Feedback (`src/screens/CampusEventModal.tsx`):**
  - Tampilkan pills ringkasan dampak stat & status pada kartu Opsi A dan Opsi B.
  - Integrasikan pemicu `onTriggerFloatingFx` dan `onSetInterludeMessage` saat konfirmasi pilihan kedua.
  - Tambahkan guard state `isResolving` untuk mencegah multi-click spam.
- **18.4 Container Wiring & Screen Line-Budget Optimization (`src/components/GameplayModals.tsx` & `src/screens/GameplayScreen.tsx`):**
  - Sambungkan props dari `GameplayScreen` melalui `GameplayModals` ke `CampusEventModal`.
  - Audit dan rapikan `GameplayScreen.tsx` agar tetap berada di bawah batas 750 baris (~725 baris).

### Paket 19: Typographic Uplift & Component Upscaling (`SPEC_TYPOGRAPHY_AND_SCALING.md`)

- **[x] 19.1 Core HUD & Desk Controls Uplift:**
  - `StatGauge.tsx`: Lebar gauge `w-36` -> `w-42`, label `text-base` (16px), angka `text-xl` (20px), danger badge `text-xs` (12px font-black), bar segmen `h-3.5`.
  - `ConditionTray.tsx`: Ikon `w-12 h-12`, badge turns `text-xs` (12px font-black), popover memo `w-[420px]` dengan judul `text-base` dan desc `text-sm`.
  - `GameplayTopBar.tsx`: Avatar `w-16 h-16`, nama `text-xl`, jurusan/chapter `text-base`, panel kiri `h-22`.
  - `GameplayBottomControls.tsx`: Tombol eksekusi `w-[420px] h-21` (teks aksi `text-xl`, sublabel `text-sm`), tombol Reroll & Rest `w-21 h-21` (label `text-base`, kuota `text-sm`), hint panduan `text-sm`.
  - `CardInspectorPanel.tsx`: Lebar `w-[580px]`, judul `text-2xl`, badge `text-sm`, vitals `text-sm` / `text-2xl`, efek `text-base` (16px leading-relaxed).
- **[x] 19.2 Academic Tasks & Sidebar Drawer:**
  - `PinnedTasksDocket.tsx`: Perluas lebar dari `w-[304px]` ke `w-[352px]` (+48px), slot card `h-[100px]`/`h-[108px]`, judul tugas `text-base` (16px), badge/tag `text-xs` (12px font-black), progres/pemahaman `text-xs`/`text-sm` font-black, tab kumpul `text-xs`/`text-sm`.
  - `AcademicSidebar.tsx`: Lebar drawer `w-[760px]` -> `w-[820px]`, judul `text-2xl`, matkul `text-lg`, SKS `text-sm`, stempel KHS `w-12 h-12` (`text-lg`).
  - `TaskSidebarItem.tsx`: Nama tugas `text-lg` (18px font-black), tag skala/AI/ACC/deadline `text-xs` (12px font-black), progres/pemahaman `text-sm` (14px), tombol aksi `text-sm`.
- **[x] 19.3 Character Select & Main Menu Screens:**
  - `CharacterSelectScreen.tsx`: Kartu roster `h-[280px]` (nama `text-base`, jurusan `text-xs`, ID `text-xs`), panel trait `w-[390px]` (judul `text-xl`, kategori `text-xs`, deskripsi `text-sm` font-bold), podium bawah `h-[156px]` (nama `text-3xl`, MBTI `text-sm`, stat bar `text-sm`/`h-4`, tombol `text-lg`/`text-xs`). Jaga file <= 750 baris.
  - `MainMenuScreen.tsx`: Balon komik Anna `w-[420px]` (teks `text-base`, terjemahan `text-sm`), tombol master `h-[116px]` (judul `text-3xl`, subtitle `text-sm`, badge `text-xs`), tombol submenu `h-[112px]` (judul `text-xl`, subtitle `text-sm`, badge `text-xs`).
- **[x] 19.4 Academic Transcript, MAPS-15 & In-Game Modals:**
  - `AcademicTranscriptPanel.tsx`: IPK `text-6xl`, nama matkul `text-base`, chip SKS `text-xs`, stempel nilai `text-lg`, nomor dokumen `text-xs`.
  - `MapsReflectionPanel.tsx` & `MapsCommitmentPage3.tsx`: Judul dimensi `text-base`, subjudul `text-sm`, delta badge `text-xs` (12px font-black), teks refleksi & input/textarea `text-sm`.
  - `LectureSlot.tsx`, `CampusEventModal.tsx`, `CardDraftModal.tsx`, `DeckThinningModal.tsx`: Teks narasi `text-base` (16px), pill stat `text-xs` (12px font-black), tombol konfirmasi `text-base`.
- **[x] 19.5 Verification & Quality Gate:**
  - `npx tsc --noEmit` zero error.
  - Seluruh file coding TSX tetap terjaga < 750 baris.
  - Evaluasi visual pada viewport 1280x720 (0.667x scale) dan 1536x864 (0.8x scale) memastikan bebas text-clipping dan estetika student notebook tetap otentik.

### Paket 6: Quality Gate & Verification

- `npx tsc --noEmit` bersih tanpa kompromi.
- Semua file kode TypeScript/TSX di bawah batas 750 baris.
- Seluruh test suite engine Vitest lulus 100%.
- Save/load ironman terverifikasi mulus saat reload browser.

---

## [Fase 25: Revisi Final Karakter Rasheed (CHR-10) & Nindya (CHR-11)]

### Tujuan & Ruang Lingkup
1. **Nindya (`CHR-11`)**: Studio Charrette Immortal (Energi abadi, Joy=1, Stres=9, 5 kartu unik ditarik di Pagi hari, 0 draw di babak berikutnya, reroll mati, istirahat diizinkan) & Studio Hangover 1 cycle penuh di siklus 5, 9, 13 (plafon energi 5, plafon joy 5, lantai stres 5).
2. **Rasheed (`CHR-10`)**: Eliminasi bug variasi & penundaan perbaikan, ganti Sudoku menjadi 4x4 (angka 1-4, 4-6 blanks acak), auto skip 2 babak dengan auto bolos jika ada kuliah terjadwal, reduksi drift 50%-100%, serta tambahan beban mental (+1 per 25% drift saat AI tidak error).

### Urutan Implementasi (Dependency Order)
1. **Engine & Data**: Sudoku 4x4 generator/validator, drift reduction & burden formula, Nindya studio/hangover stat clamps.
2. **Store & State Machine**: Single draw 5 kartu di Pagi studio Nindya, zero draw intra-day, istirahat aman; Rasheed AI break trigger modal langsung (no close), 2-babak skip dengan pengecekan jadwal kuliah.
3. **UI Components**: `SudokuDebugModal.tsx` diubah ke 4x4 (keypad 1-4, no close button), tombol istirahat diaktifkan di studio pada `GameplayScreen.tsx`, indikator status drift & studio.
4. **Testing**: Test suite komprehensif Vitest `revisiFinalRasheedNindya.test.ts` & build pass.

---

## [Fase 27: Sistem Tugas & Mata Kuliah V2 + Fase Penutup Pasca-Tugas (`docs/SPEC_SISTEM_TUGAS_V2.md`)]

### Tujuan & Ruang Lingkup
1. **Sistem Window Kemunculan Tugas Wajib & Mata Kuliah Pasif**:
   - Tugas wajib tidak lagi mengantre slot meja, melainkan menggunakan `appearanceWindow` (`startCycle`, `endCycle`, `endPhase`, `appearChance`) dengan babak jaminan (*guaranteed beat*) dan dapat menumpuk di `PinnedTasksDocket` (scrollable).
   - Mata kuliah aktif memiliki kuliah & tugas wajib; mata kuliah pasif nilainya dihitung sebagai rata-rata derivatif dari matkul aktif (`calcPassiveCourseGrade`).
2. **Sistem Tugas Opsional Universal (3 Kategori)**:
   - **Organisasi**: Hanya membutuhkan Progres; reward langsung & tetap `Joy +2, Stres -2`.
   - **Penelitian**: Hanya membutuhkan Progres; reward *splash distribution* `+20 Pemahaman` & `+15 Progres` disebar acak tidak merata ke tugas wajib yang masih `ACTIVE`.
   - **Perlombaan**: Membutuhkan pool Pemahaman eksklusif & Progres; berjenjang (Universitas `+0.03` → Kota `+0.05` → Provinsi `+0.07` → Nasional `+0.10` → Internasional `+0.15` additive IPK modifier); gagal lomba memberi `Stres +1` selama 2 siklus (8 babak).
3. **Fase Penutup Pasca-Tugas (`EndgameChoiceModal`)**:
   - Terpicu saat `allMandatoryTasksCompleted === true` sebelum Siklus 16 Malam:
   - **Pilihan 1 — Selesaikan Sekarang (`EARLY_COMPLETE`)**: Bonus skor **`sisa_babak × 850` poin** (`EARLY_COMPLETION_PHASE_BONUS = 850`) + bonus **`sisa_babak × 2` poin Pemahaman** yang dibagikan acak ke matkul aktif $\rightarrow$ langsung evaluasi akhir IPK & ending.
   - **Pilihan 2 — Lanjutkan Bermain / Fase Penutup (`CONTINUE`)**:
     - Muncul tugas `"Lanjut Mempelajari [Nama Matkul]"` untuk setiap matkul aktif (hanya butuh Poin Pemahaman, beban mental `0`, tanpa penalti jika belum selesai di akhir semester).
     - Modifier Fase Penutup: Progres untuk tugas penutup = `0`, Progres untuk tugas opsional aktif tetap normal, perolehan Pemahaman dipotong 30% (`× 0.7`), pemakaian Energi kartu dipotong 50% (`× 0.5`), dan istirahat negatif dieliminasi.
4. **2 Kartu Khusus *Life Quality* Fase Penutup (`TEK_59` & `TEK_60`)**:
   - Hanya disuntikkan ke deck pemain jika memilih **Lanjutkan Bermain** di Fase Penutup (keduanya *Exhaust* / 1x pakai):
     - **`TEK_59` (`Homecoming Break` / Pulang Kampung)**: Langsung melompati (**skip**) **2 Siklus penuh (8 Babak)** ke depan tanpa penalti bolos kuliah (`absenceCount` aman), memulihkan `+8 Energi`, `+5 Joy`, `-6 Stres`, dan menghapus kondisi Beban Pikiran sementara.
     - **`TEK_60` (`Me Time` / Waktu Luang Pribadi)**: Memulihkan `+4 Energi`, `+4 Joy`, `-4 Stres`, menghapus 1 kondisi Beban Pikiran aktif, dan memberi `+1` kuota *Cari Ide Lain `[R]`* dalam 1 babak normal tanpa melompati siklus.

### Urutan Implementasi Atomik (Vertical Slices)
1. **Slice 1 — Data, Kontrak Tipe, Konstanta & 2 Kartu *Life Quality* (`src/data/types.ts`, `src/data/constants.ts`, `src/data/teknik.json`, `src/data/teknik_realita.json`, `src/data/tugas_karakter.json`)**:
   - Tambahkan konstanta `EARLY_COMPLETION_PHASE_BONUS = 850`, `EARLY_COMPLETION_UNDERSTANDING_PER_PHASE = 2`, `CLOSING_PHASE_UNDERSTANDING_MULT = 0.7`, `CLOSING_PHASE_ENERGY_COST_MULT = 0.5`, `HOMECOMING_SKIP_CYCLES = 2`, `CLOSING_PHASE_LIFE_QUALITY_CARDS = ['TEK_59', 'TEK_60']`, dan `COMPETITION_IPK_MODIFIERS`.
   - Daftarkan 2 kartu khusus Fase Penutup: `TEK_59` (`Homecoming Break` — skip 2 siklus bebas absen + pulihkan vitalitas, Exhaust) dan `TEK_60` (`Me Time` — pulihkan vitalitas + hapus 1 beban pikiran + `+1` reroll tanpa skip siklus, Exhaust).
   - Audit & lengkapi `courseId` serta `appearanceWindow` pada `tugas_karakter.json` dengan menjaga kurasi 1 kalimat ramah non-gamer.
2. **Slice 2 — Engine Window Tugas Wajib, Matkul Pasif, & Tugas Opsional Universal (`src/engine/tasks.ts`, `src/engine/grade.ts`, `src/engine/formula.ts`)**:
   - Implementasikan `rollMandatoryTaskAppearance`, `processMandatoryTaskRolls`, `checkAllMandatoryTasksCompleted`, dan `calcPassiveCourseGrade` menggunakan seeded RNG (`src/engine/rng.ts`).
   - Implementasikan engine resolusi 3 kategori Tugas Opsional Universal: Organisasi (`Joy +2, Stres -2` tetap), Penelitian (`splashResearchReward` +20U/+15P acak tidak merata), dan Perlombaan (multi-tier + additive IPK modifier + penalti gagal `Stres +1` 8 babak).
3. **Slice 3 — Engine & Store Fase Penutup, Skor 850, & Efek Skip Siklus `TEK_59` (`src/engine/cardEffects.ts`, `src/engine/handPipeline.ts`, `src/store/gameTurn.ts`, `src/store/useGameStore.ts`, `src/prototype/card_lab/FigmaCardView.tsx`)**:
   - Implementasikan `resolveEarlyCompletion` (`remainingPhases * 850` poin + `remainingPhases * 2` pemahaman acak).
   - Implementasikan transisi Fase Penutup (`enterClosingPhase`): suntikkan tugas `"Lanjut Mempelajari [Matkul]"` (beban mental 0) dan suntikkan 2 kartu *Life Quality* (`TEK_59`, `TEK_60`) ke deck.
   - Terapkan modifier Fase Penutup (`Pemahaman × 0.7`, `Energi × 0.5`, Progres 0 pada tugas penutup secara WYSIWYG di `FigmaCardView`, serta blokir istirahat negatif di `applyRest`).
   - Implementasikan efek lompat 2 siklus bebas penalti absen untuk `TEK_59` (`Homecoming Break`).
   - Naikkan `version` Zustand persist store beserta fungsi `migrate` aman.
4. **Slice 4 — Komponen UI Modal & Meja Scrollable (`src/components/OptionalTaskArrivalModal.tsx`, `src/components/EndgameChoiceModal.tsx`, `src/components/PinnedTasksDocket.tsx`, `src/components/TaskSidebarItem.tsx`)**:
   - Buat `OptionalTaskArrivalModal.tsx` dengan tombol **Terima** dan **Tolak** yang seimbang beserta preview kategori & reward.
   - Buat `EndgameChoiceModal.tsx` untuk memilih **Selesaikan Sekarang** (`+850 poin/babak`) atau **Lanjutkan Bermain** (Fase Penutup + 2 kartu *Life Quality*).
   - Perbarui `PinnedTasksDocket.tsx` agar mendukung daftar scrollable saat tugas menumpuk $>3$ serta menampilkan 1 bar Pemahaman tunggal pada tugas `"Lanjut Mempelajari"`.
5. **Slice 5 — Lokalisasi 6 Bahasa, Warta Kampus, & Pengujian Vitest (`src/data/locales/`, `src/engine/tasks.test.ts`)**:
   - Sinkronkan seluruh teks UI, nama tugas opsional/penutup, kartu `TEK_59` & `TEK_60`, log, float badge, dan Warta Kampus ke 6 locale (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).
   - Buat suite pengujian `src/engine/tasks.test.ts` (window kemunculan, splash penelitian, jenjang lomba, skor 850, skip siklus Pulang Kampung `TEK_59`, Me Time `TEK_60`, modifier Fase Penutup).
   - Verifikasi `npm test -- --run` (100% lulus) dan `npm run build` (0 error).

---

## [Spesifikasi Fitur Baru: Efek Visual Personal Kartu Eksklusif In-Game (SPEC_EFEK_AURA_KARTU_EKSKLUSIF) — SELESAI / IMPLEMENTED]

**Tujuan:** Menghadirkan efek aura dan partikel visual personal untuk kartu eksklusif karakter (khususnya Rendra `TEK_38` dengan api hitam-merah membara dan partikel bara api melayang) secara khusus di in-game (`CardFan`), dengan garansi zero-performance penalty (pure CSS GPU hardware compositing, tanpa WebGL/Canvas loop, tanpa React re-renders).

### Urutan Implementasi Atomik (Vertical Slices):
1. **Slice 1 — Spesifikasi Desain & CSS Keyframes Hardware-Accelerated (`docs/SPEC_EFEK_AURA_KARTU_EKSKLUSIF.md`, `src/index.css`)**:
   - Buat file spesifikasi lengkap arsitektur dan guardrail performa.
   - Tambahkan keyframe CSS ringan (`transform: translate3d`, `opacity`, `will-change`) di `src/index.css` untuk:
     - Rendra (`TEK_38`): Api hitam-merah membara (`dark-flame-burn`) & partikel bara api melayang (`dark-ember-rise`).
     - Fabian (`TEK_23`): Aura kilau emas & partikel cuan (`gold-sparkle-float`).
     - Bhumi (`TEK_36`): Resonansi zamrud hijau & partikel kristal stoik (`emerald-geo-pulse`).
     - Mahika (`TEK_37`): Denyut nadi vitalitas cyan medis (`cyan-vital-pulse`).
     - SKS (`TEK_24`): Percikan adrenalin bahaya kuning-merah (`danger-spark-flare`).
2. **Slice 2 — Komponen Efek Ringan `CardAuraEffect.tsx` (`src/components/CardAuraEffect.tsx`)**:
   - Buat komponen murni mandiri `CardAuraEffect` dengan `pointer-events-none`.
   - Menghasilkan 6–8 partikel CSS deterministik berbasis indeks/delay CSS tanpa JavaScript timers.
   - Merespons status `isHovered` dan `isPlayed` (intensitas scale dan opacity naik saat disentuh/dimainkan).
3. **Slice 3 — Integrasi Terisolasi In-Game di `AnimeCardView.tsx` (`src/components/AnimeCardView.tsx`)**:
   - Pasang `CardAuraEffect` membungkus `FigmaCardView` di `AnimeCardView.tsx`.
   - Memastikan 100% terisolasi: hanya kartu di tangan pemain (`CardFan`) yang menampilkan efek aura ini; modal catalog, deck viewer, dan arsip luar tetap bersih tanpa beban komputasi.
4. **Slice 4 — Verifikasi Performa, Reduced Motion, & Vitest (`src/components/CardAuraEffect.test.tsx`, DoD)**:
   - Tes unit komponen memastikan isolasi kartu non-eksklusif (return null) dan perenderan tepat untuk kartu eksklusif.
   - Verifikasi `@media (prefers-reduced-motion)` dan kestabilan 60 FPS di laptop.
   - Jalankan `npm test -- --run` dan `npm run build`.










---

## [Fase 29–32: Paket QoL & Fitur v2.3 — DRAFT]

Urutan: 29 (Proyeksi Nilai) → 30 (Memo Anna) → 31 (Gaya Main) → 32 (Koleksi Meja). Detail, risiko, dan keputusan terbuka: docs/SPEC_QOL_V23.md.
Setiap slice = 1 commit atomik di branch prototype; logika baru wajib di file terpisah (GameplayScreen 866 baris, jangan ditambah lebih dari ±10 baris).


---

## [Fase 33: Standardisasi Trait V3 & Integrasi Sistem MBTI 3-Tahap (`docs/SPEC_MBTI_INTEGRATION.md`)]

### Tujuan & Ruang Lingkup
1. **Standardisasi Nama Trait Bahasa Inggris Murni (Standar V3)**:
   - Menyelaraskan nama trait ke-12 karakter utama (`CHR-01` s.d. `CHR-12`) menjadi nama bahasa Inggris kanonik tanpa tanda kurung atau embel-embel bahasa Indonesia di `karakter.json`, `expertCharacters.ts`, `characterBriefingData.ts` (`laymanSkill.skillName`), dan 5 file `src/data/locales/data_<locale>.json`:
     `Social Butterfly`, `Midnight Muse`, `Tinker Touch`, `Executive Excellent`, `Marvelous Prodigy`, `Peak Performance`, `Adaptive Mind`, `Critical Clinic`, `Devil in Disguise`, `AI Co-Pilot`, `Prestressed Resilience`, `Chemical Princess`.
2. **Tahap 1 (Opsi 2 — Segera): Bedah Psikologi & Jebakan Prokrastinasi MBTI di Laman Briefing (`PG-02B`)**:
   - Modul baru `src/data/mbtiProfileData.ts` berisi `energyAndFocus` (`E/I` & `S/N`) dan `procrastinationTrap` (`T/F` & `J/P`) dalam 6 bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`) tanpa "Julukan Kampus" tambahan.
   - Integrasi kartu **Profil Psikologi & Pola Tunda MBTI** pada Tab 1 `CharacterBriefingScreen.tsx` dengan menjaga batas baris di bawah 1.000 baris.
3. **Tahap 2 (Opsi 4): Rapor Cermin MBTI di Akhir Semester (`PlayStyleCard.tsx` & `playStyle.ts`)**:
   - Fungsi murni `evaluateRunMbtiMirror(summary, characterId, locale)` di `src/engine/playStyle.ts` yang memetakan 4 huruf MBTI Gaya Main Aktual Pemain (`E/I`, `S/N`, `T/F`, `J/P`) dari `actionHistory` dan menghitung persentase sinkronisasi (`0%`–`100%`) terhadap MBTI karakter.
   - Tampilan pita perbandingan **MBTI Karakter vs MBTI Gaya Mainmu** di `src/components/PlayStyleCard.tsx`.
4. **Tahap 3 (Opsi 3): Sinergi Mikro 4-Huruf MBTI di Engine (`src/engine/mbtiAffinity.ts` & `src/store/gameTurn.ts`)**:
   - Afinitas `E`/`I` saat Aksi Istirahat (`IST_nn`): Karakter `E` pada rehat sosial saat Stres $\ge 5$ mendapat `-1 Stres` (`"Afinitas Ekstrovert: -1 Stres"`); Karakter `I` pada rehat mandiri saat Joy $\le 5$ mendapat `+1 Joy` (`"Afinitas Introvert: +1 Joy"`).
   - Afinitas `J`/`P` saat Pengumpulan Tugas (`turnInTask`): Karakter `J` saat kumpul tugas 100% dengan sisa $\ge 3$ babak mendapat `+1 Joy` (`"Kepuasan Terjadwal: +1 Joy"`); Karakter `P` saat kumpul tugas sisa $\le 1$ babak atau Kumpul Nekat 85% mendapat `-1 Stres` (`"Lega Setelah Kepepet: -1 Stres"`).
   - Dilengkapi Float Badge (`FloatingNumbersFx`), translasi 6 bahasa di `i18nActionLog.ts`, dan pembaruan Warta Kampus (`warta_*.ts`).

### Urutan Implementasi Atomik (Vertical Slices) & Protokol Review Mendalam
1. **Slice 1 — Standardisasi Nama Trait V3 & Data Profil MBTI 6 Bahasa (`karakter.json`, `expertCharacters.ts`, `characterBriefingData.ts`, `data_<locale>.json`, `mbtiProfileData.ts`, `ui_<locale>.ts`)**:
   - Update seluruh `traitName` & `skillName` ke nama bahasa Inggris V3.
   - Buat `src/data/mbtiProfileData.ts` dan tambahkan key UI briefing/rapor MBTI di ke-6 file `ui_*.ts`.
2. **Slice 2 — Integrasi UI Laman Briefing (`CharacterBriefingScreen.tsx`)**:
   - Tampilkan blok **Gaya Belajar & Jebakan Prokrastinasi MBTI** di Tab 1 (`profile`) `CharacterBriefingScreen.tsx` menggunakan `t()` dan `getMbtiCampusInsight(charData.id, locale)`.
3. **Slice 3 — Evaluator Cermin MBTI & Integrasi `PlayStyleCard` (`src/engine/playStyle.ts`, `src/components/PlayStyleCard.tsx`)**:
   - Implementasikan `evaluateRunMbtiMirror` di `playStyle.ts` dan tampilkan badge perbandingan MBTI Karakter vs Gaya Main di `PlayStyleCard.tsx`.
4. **Slice 4 — Engine Sinergi Mikro MBTI, Float Badge, & Warta Kampus (`src/engine/mbtiAffinity.ts`, `src/store/gameTurn.ts`, `src/engine/i18nActionLog.ts`, `src/data/locales/warta_*.ts`)**:
   - Buat helper murni `resolveRestMbtiAffinity` dan `resolveTurnInMbtiAffinity` di `src/engine/mbtiAffinity.ts`.
   - Hubungkan ke `executeQuickRest` dan `turnInTask` di `src/store/gameTurn.ts` lengkap dengan `FloatingNumbersFx`.
   - Daftarkan terjemahan log/badge di `i18nActionLog.ts` dan catat pembaruan di ke-6 file `warta_*.ts`.
5. **Slice 5 — Protokol Review Mendalam 5-Axis & Pengujian Otomatis (`src/engine/mbtiIntegration.test.ts`)**:
   - **Review Axis 1 (Konstitusi #13, #14, #18)**: Grep 0 kebocoran kode internal, 0 font mikro `text-[8px]`..`text-[11px]`, verifikasi float badge.
   - **Review Axis 2 (Audit i18n 6 Bahasa)**: Lulus `i18nAudit.test.ts`, `i18n.test.ts`, dan `patchNotesData.test.ts`.
   - **Review Axis 3 (Batas Baris Hukum #2)**: Audit jumlah baris semua file yang diedit.
   - **Review Axis 4 (Unit Test Dedikasi)**: Buat dan jalankan `src/engine/mbtiIntegration.test.ts`.
   - **Review Axis 5 (Build & Full Suite Gate)**: `npm test -- --run` (100% hijau) dan `npm run build` (`tsc -b && vite build` 0 error).

---

## [Fase 40: Paket Lightweight UX/QoL, Guardrail Otonomi Meja-Laci, Pengingat Kuliah Anna, & Pop-up Splash Laci]

### Tujuan & Keputusan Arsitektur (ADR)
1. **Otonomi Penuh Meja Belajar vs Laci Tugas (Bugfix Kritis)**:
   - Tugas di dalam laci (`status === 'ACTIVE'`, tidak di `pinnedTaskIds`) dilarang loncat sendiri ke meja (`pinnedTaskIds`) setelah kuliah atau pergantian babak (`extraPinnedFromGuaranteed` dihapus dari auto-pin `advancePhase` dan dialirkan ke `windowArrivalTask` / laci).
   - `sanitizePinsAndSelected`, `applyAcceptArrivalTask`, `applyTurnInTask`, `applyOptionalTaskTurnIn`, dan `advanceNightTransition` hanya mengizinkan `selectedTaskId` menunjuk ke tugas yang ada di `pinnedTaskIds` (meja manual). Bila meja kosong, `selectedTaskId = null`.
   - Kartu teknik biasa tidak bisa dimainkan bila meja manual kosong (`hasNoDeskTask: true` pada `PlayableContext`), menampilkan alasan 6 bahasa *"Meja Kosong (Ambil Tugas dari Laci [TAB])"*.
2. **Kejelasan Visual Pembatalan Kartu Saat Memilih Istirahat**:
   - Saat pemain menekan tombol **Istirahat** (`handleToggleRest`) atau `Esc` ketika ada kartu yang sedang berada di meja, `selectedCardIndex` dan `hoveredCardIndex` wajib ikut di-reset ke `null` agar kartu fisik di `CardFan` tertarik kembali ke tangan.
3. **Konfirmasi Eksekusi Aman (Enter / Klik Tombol Eksekusi, Tanpa Double-Click)**:
   - Menghindari *double-click to execute* demi mencegah *human error*; eksekusi tetap membutuhkan klik tombol Eksekusi atau tombol `Enter`.
   - Menambahkan dukungan tombol angka `4` dan `5` untuk kartu tangan ke-4 dan ke-5 (`HAND_SIZE_CAP = 5`), serta tombol `Q` untuk memutar fokus antar tugas di meja belajar.
4. **Live Hover Consequence Preview (WYSIWYG)**:
   - `previewDeltas` (HUD TopBar) dan `previewTaskDeltas` (Docket Meja) langsung merespons kartu yang sedang di-*hover* (`selectedCard ?? hoveredCard`) serta *hover* pada tombol Istirahat.
5. **Mini Deck Summary Strip Saat Drafting (`PG-05`)**:
   - Menampilkan ringkasan distribusi syarat jam kartu di tas belajar (`Bebas`, `Pagi`, `Siang`, `Sore`, `Malam`) pada header `CardDraftModal.tsx`.
6. **Dialog Pengingat Kuliah Terdekat oleh Anna (`annaCompanion.ts`)**:
   - Anna mendeteksi jadwal kuliah wajib pada babak berikutnya dan mengingatkan pemain untuk menyiapkan minimal **3 Energi** dalam 6 bahasa.
7. **Pop-Up Efek Splash Tugas Laci (`DrawerSplashPopup.tsx`)**:
   - Mendeteksi kenaikan progres cipratan (*splash*) pada tugas yang berada di **Laci Tugas** (tidak di meja) dan menampilkan pop-up deretan bar progres yang meningkat (*klik di mana saja untuk tutup*).
