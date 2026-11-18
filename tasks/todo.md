# Jadwal-In! — Master Tasks Checklist (todo.md)

## [Fase 1: Setup Proyek, Data Pipeline & Pure Engine]

- [x] 1.1 Inisialisasi Vite + React + TypeScript + Tailwind CSS + Framer Motion + Zustand + Vitest
- [x] 1.2 Buat skrip sinkronisasi data `scripts/sync-sheet.ts` (Google Sheets / `sheet.xlsx` -> `src/data/*.json`)
- [x] 1.3 Jalankan sync data & buat `src/data/types.ts` dan `src/data/constants.ts` (termasuk lifespan timer & bobot skor)
- [x] 1.4 Implementasi `src/engine/rng.ts` (Mulberry32) + unit test `rng.test.ts`
- [x] 1.5 Implementasi `src/engine/formula.ts` (clampStat, mentalBurden, multiplier pemahaman, penalti stres 0.50x/0.75x, transisi harian malam-ke-pagi) + unit test `formula.test.ts`
- [x] 1.6 Implementasi `src/engine/deck.ts` (drawHand, reroll, reshuffle, exhaust TEK_24) + unit test `deck.test.ts`
- [x] 1.7 Implementasi `src/engine/grade.ts` (rollGrade, Confidence Boost Joy>7, penalti stres, calcGpa, calcFinalScore) + unit test `grade.test.ts`
- [x] 1.8 Implementasi `src/engine/ending.ts` (10 Ending resolver hierarchy) + unit test `ending.test.ts`
- [x] 1.9 Verifikasi Definition of Done Fase 1: `npx vitest run` 100% lulus

## [Fase 2: Zustand Stores & State Machine]

- [x] 2.1 Buat `src/store/useSettingsStore.ts` (Audio, volume, preset, persist key `jadwalin-settings`)
- [x] 2.2 Buat `src/store/useGameStore.ts` (State tree: currentRun + archive, persist key `jadwalin-run`)
- [x] 2.3 Implementasi action `initRun` (Pilih karakter, starting stat individual, undi 6-9 tugas ber-lifespan, starter deck 7 kartu)
- [x] 2.4 Implementasi action `drawPhaseHand` dan `playTechniqueCard` (Kalkulasi biaya, progres, update countdown lifespan tugas)
- [x] 2.5 Implementasi action `takeQuickRest` dan `rerollHand`
- [x] 2.6 Implementasi action `handleLectureAction` (Kartu Kuliah Wajib di hand: Hadir vs Bolos, toleransi 1x, bolos $\ge 2\times \rightarrow$ END_09)
- [x] 2.7 Implementasi action `advancePhase` & transisi waktu (Pagi -> Siang -> Sore -> Malam)
- [x] 2.8 Implementasi action `evaluateDayEnd` (Transisi harian malam-ke-pagi: energi +3 atau full 10 tidur, Joy -1, Stres +/- 1, cek burnout streak)
- [x] 2.9 Implementasi action `resolveFinalRun` (Rolling KHS, kalkulasi IPK, kalkulasi skor akhir run, simpan arsip galeri)

## [Fase 3: Stage 16:9 & Komponen Game Reusable]

- [x] 3.1 Setup design tokens & anime styles di `src/index.css` (@theme colors, fonts, cut corners)
- [x] 3.2 Buat `src/components/StageContainer.tsx` (Fixed 16:9 1920x1080 letterbox wrapper)
- [x] 3.3 Buat `src/components/motion.ts` (Shared Framer Motion springs & animations)
- [x] 3.4 Buat `src/components/StatGauge.tsx` (Segmented gauges untuk Energi, Joy, Stres, Beban Mental)
- [x] 3.5 Buat `src/components/CardView.tsx` (Fisik kartu anime, rarity border, energy cost badge, tilt)
- [x] 3.6 Buat `src/components/AudioPlayer.tsx` (Web Audio API procedural synth & ambient audio player)

## [Fase 4: Layar Permainan (Screens) & Modul Interaktif]

- [x] 4.1 Buat `src/screens/MainMenuScreen.tsx` (PG-01: Main menu anime, new run, resume, settings, gallery)
- [x] 4.2 Buat `src/screens/CharacterSelectScreen.tsx` (PG-02: 6 karakter MBTI carousel & trait detail)
- [x] 4.3 Buat `src/screens/GameplayScreen.tsx` (PG-03: Meja belajar, kalender babak, 3 kartu playable di tangan, slot kuliah wajib)
- [x] 4.4 Buat `src/screens/AcademicSidebar.tsx` (PG-04: Drawer 300ms, Shared Pool gauge, tugas countdown bar, drop & 85% rule)
- [x] 4.5 Buat `src/screens/CardDraftModal.tsx` (PG-05: Drafting kartu baru di cycle genap)
- [x] 4.6 Buat `src/screens/DeckThinningModal.tsx` (PG-06: Deck management & thinning 1 kartu per chapter)
- [x] 4.6.1 Refactor PG-06 Deck Thinning ke Album Grid Penuh (Master View 4-kolom) + Slide-Over Side Sheet Detail & 2-step confirmation
- [x] 4.6.2 Implementasi PG-06 Deck Thinning Full Grid Album + Pop-up Detail Split Kiri-Kanan (2x Click Confirm) + Dialog Konfirmasi Lewati
- [x] 4.7 Buat `src/screens/CampusEventModal.tsx` (PG-07: Dialog dilema kampus 10 event EVT_01..10 Opsi A vs B)
- [x] 4.8 Buat `src/screens/LectureBanner.tsx` (PG-08: Transisi sesi kuliah pasif off-cycle)
- [x] 4.9 Buat `src/screens/AudioSettingsModal.tsx` (PG-09: Modal pengaturan suara & preset suasana)
- [x] 4.10 Buat `src/screens/PauseMenu.tsx` (PG-10: Quick pause menu via tombol Esc)
- [x] 4.11 Buat `src/screens/EndingScreen.tsx` (PG-11: Transkrip KHS sinematik, rolling grade, IPK, skor total & epilog)
- [x] 4.12 Integrasikan pop-up catalog (POP-01 s.d. POP-07) dan transisi (TR-01 s.d. TR-04)

## [Fase 5: Verifikasi, Polish & Definition of Done]

- [x] 5.1 Audit baris kode: Pastikan seluruh file di bawah batas 500 baris (YAGNI, tidak ada over-splitting)
- [x] 5.2 Jalankan `npx tsc --noEmit` dan pastikan zero error
- [x] 5.3 Jalankan seluruh test engine Vitest (`npm test`)
- [x] 5.4 Uji playthrough end-to-end (Prolog s.d. Ending Screen) dan uji reload browser (ironman auto-save)

## [Fase 6: Bug Fixes & Strict Alignment against Master Sheet]

- [x] 6.1 Turn/Action Flow: 1 Aksi per Babak (Kartu / Istirahat), seleksi visual (lift & ring), konfirmasi lewat tombol eksekusi (`EKSEKUSI [NAMA] ▶`), auto-advance babak (Pagi -> Siang -> Sore -> Malam)
- [x] 6.2 Sistem Istirahat Otomatis: Rest picker manual dihapus, memilih istirahat otomatis menggulir weighted RNG dari `istirahat.json`, menampilkan banner hasil rest (mis. Power Nap bonus Siang, Tidur Nyenyak Malam 1.5x, IST_03 kebablasan skip babak, IST_06 joy fix, distribusi pemahaman acak), dan auto-advance babak
- [x] 6.3 Progressive Task Spawning: Pengundian 6-8 tugas per run, hanya 2-3 tugas Kecil/Sedang aktif di awal (sisanya `QUEUED`), tugas Besar spawn di Chapter 2 (Cycle 5), Tugas Akhir spawn sesuai arketipe MBTI karakter (Cycle 5 untuk Early Planner, Cycle 9 untuk Deadline Fighter & Penyeimbang), freeze spawn di Chapter 4
- [x] 6.4 Desktop-Only Stage Guard: Warning responsive bila dibuka pada mobile viewport / portrait (< 768px)
- [x] 6.5 File limit audit: 100% file di bawah 500 baris (Prinsip YAGNI diutamakan)

## [Fase 7: Implementasi Penuh 24 Kartu Teknik (TEK_01 s/d TEK_24)]

- [x] 7.1 Pure engine `src/engine/technique.ts` (184 baris) menangani seluruh 24 kartu teknik: skill aktif instan (TEK_01, TEK_02, TEK_03, TEK_04, TEK_06, TEK_07, TEK_08, TEK_09, TEK_10, TEK_16, TEK_17, TEK_22, TEK_24) dan pasif durasi (TEK_05, TEK_11, TEK_12, TEK_13, TEK_14, TEK_15, TEK_18, TEK_19, TEK_20, TEK_21, TEK_23)
- [x] 7.2 Integrasi buff durasi babak ke `activeConditions` di `src/store/gameTurn.ts` & `src/store/useGameStore.ts`
- [x] 7.3 Unit test suite `src/engine/technique.test.ts` (16 tes unit, 100% pass)
- [x] 7.4 Zero compiler errors (`npx tsc -b`) dan total 63 vitest tests lolos

## [Fase 8: Balancing & Update Kartu Teknik (TEK_01 - TEK_35) dan Pool Istirahat (IST_01 - IST_08)]

- [x] 8.1 Sinkronisasi data pipeline (`scripts/sync-sheet.ts` & `sheet_dump.json`): Update dataset `teknik.json` (35 kartu) & `istirahat.json` (8 kartu).
- [x] 8.2 Asset mapping fallback: Daftarkan `TEK_25` s/d `TEK_35` di `src/data/assetMap.ts` dengan mapping ilustrasi yang valid.
- [x] 8.3 TDD Unit tests (RED): Tambahkan test case untuk rebalancing formula `TEK_01`..`TEK_24`, 11 kartu baru `TEK_25`..`TEK_35`, dan update `IST_02` serta `IST_08`.
- [x] 8.4 Engine implementation (GREEN): Implementasikan logika efek di `src/engine/technique.ts` dan `src/engine/rest.ts`.
- [x] 8.5 Store & turn integration: Hubungkan durasi buff, splash progres multi-tugas (`TEK_26`, `TEK_30`), dan permanent run stacking (`TEK_35`).
- [x] 8.6 Quality Assurance & Verification: Jalankan `npm test` (100% pass) dan `npx tsc --noEmit` (0 error), audit ukuran baris file < 500 baris.

## [Fase 9: Pembaruan Database Tugas Karakter v2.0 (126 Tugas, Closed Single-Draw Pool TA, Rentang Cycle, & Kuota Garansi)]

- [x] 9.1 Sinkronisasi data pipeline (`scripts/sync-sheet.ts` & `sheet_dump.json`): Update 126 tugas di `src/data/tugas_karakter.json` lengkap dengan parsing `spawnRange` (`minCycle`, `maxCycle`) dan `probability`.
- [x] 9.2 Kontrak tipe `src/data/types.ts`: Tambahkan `TaskProbability`, `TaskSpawnRange`, `RawTaskData`, dan perluas `TaskRunState`.
- [x] 9.3 Engine TDD `src/engine/taskSpawn.test.ts`: Uji Anti-Double TA (100 iterasi), verifikasi target TA (100/100, 110-115/125-130, 120/150), kuota garansi (>=2 Kecil, >=1 Sedang, >=1 Besar across 50 seed), starter tasks (2-3 aktif di Cycle 1), freeze window (Cycle 14-16), dan penjadwalan deterministik TA per arketipe (Cycle 5, 8, 9).
- [x] 9.4 Pure engine implementation `src/engine/taskSpawn.ts`: Closed Single-Draw Pool TA berbobot (65%/25%/10%), seleksi tugas reguler berbasis probabilitas + safety-catch kuota garansi, serta penjadwalan arrival bertahap.

## [Fase 10: Pembaruan Database Event Kampus v2.0 (12 Event, Two-Tier Header, Target_Tugas, Status_Khusus Buff/Debuff)]

- [x] 10.1 Sinkronisasi data pipeline (`scripts/sync-sheet.ts` & `sheet_dump.json`): Update 12 event di `src/data/event_kampus.json` dengan two-tier header parsing, konversi numerik `PLUS X`/`MINUS X`/`0.0`, pemetaan `targetScope`, dan `specialStatus`.
- [x] 10.2 Kontrak tipe `src/data/types.ts`: Tambahkan `EventTargetScope`, perbarui `CampusEventChoice` dan `CampusEventData`.
- [x] 10.3 Pure engine implementation `src/engine/campusEvent.ts`: Implementasi `rollCampusEvent` dengan peluang chapter `Mekanik_Game` I37:K42 (0.05, 0.07, 0.09, 0.11), `isChapterEligible`, `isPhaseEligible`, serta pure helper `resolveEventTargetTask` dan `parseSpecialStatus`.
- [x] 10.4 Engine TDD `src/engine/campusEvent.test.ts`: Uji parsing data bersih 12 event, uji peluang chapter, uji filter waktu pemicu dan chapter, uji penargetan `resolveEventTargetTask` untuk seluruh variasi scope, dan uji durasi babak/hari/chapter `parseSpecialStatus`.
- [x] 10.5 Integrasi store & UI dialog: `CampusEventModal.tsx` & `gameActionsHelper.ts` mendukung resolusi target tugas dinamis, pendaftaran buff/debuff ke `activeConditions`, Zero Phase Cost, dan visual badges terarah.
- [x] 10.6 Quality Assurance & Verification: `npm test` 130 tests 100% lulus, `npx tsc --noEmit` 0 error, build produksi `npm run build` sukses, dan 0 file > 500 baris.

## [Fase 11: Mode Tutorial Interaktif (Driver.js UI Tour + Demo 1 Cycle Sandbox)]

- [x] 11.1 Asset Pipeline: Konversi & kompresi `D:\Download\aset jadwalin\button\btn_tutorial.png` ke `prototype/public/assets/menu/btn_tutorial.webp` (525x700, format WebP, 127KB).
- [x] 11.2 Main Menu Entry: Tambahkan modal dialog pilihan di tombol [03] "CARA BERMAIN" (Pilihan: "Baca Panduan Teks" vs "Mulai Tutorial Interaktif").
- [x] 11.3 Sandbox Store State: Implementasi `startTutorialRun`, `finishTutorialRun`, `quitTutorialRun`, `backupRun`, dan `isTutorialMode` di `useGameStore`.
- [x] 11.4 Driver.js Crystal Glass Theme: Tambahkan CSS kustom anime glass untuk Driver.js dan SFX integration.
- [x] 11.5 8-Step UI Tour: Berikan data/id tutorial pada elemen HUD `GameplayScreen` dan integrasikan tur Driver.js.
- [x] 11.6 Guided Interactive Demo 1 Cycle: Rancang quest step per babak (Pagi -> Siang -> Sore -> Malam) dengan deteksi aksi pemain.
- [x] 11.7 Tutorial Completion & Exit: Buat `TutorialCompletionModal` dan handler tombol keluar kapan saja.
- [x] 11.8 Quality Gate: Verifikasi `npx tsc --noEmit` lolos 0 error dan semua file di bawah 500 baris.
- [x] 11.9 On-Demand Help Menu: Tombol BANTUAN [H] di CrystalEdgeDock untuk memicu tur Driver.js panduan seluruh HUD permainan kapan saja berulang kali.

## [Fase 12: Anti-Frustration & Game Balance Tweaks (Pilar 1–3)]

- [x] 12.1 Pilar 1 (Joy Stabilizer): Perbarui `applyLectureAttendance` Joy delta `-1` (dari `-2`), pertahankan Joy di `calcDailyTransition` saat transisi malam ke pagi, dan sesuaikan `APATHY_STREAK = 5`.
- [x] 12.2 Pilar 2 (Stress Dampener): Perbarui `MENTAL_BURDEN_THRESHOLD = 10` (sesuai instruksi user), sesuaikan kurva penalti `calcProgressMultiplier` (0.65x pada stres 10, 0.85x pada stres 8-9), dan pasang *emergency stress floor* min -2 di `quickRest`.
- [x] 12.3 Pilar 3 (TA Pacing & Catch-Up): Implementasi *arrival task hold* saat TA aktif & ≥3 tugas aktif di `taskSpawn.ts`, dan naikkan peluang `TEK_24` ke 25% di Cycle 14–16.
- [x] 12.4 Engine Regression & Vitest Suite: Update tes `formula.test.ts`, `taskSpawn.test.ts`, `ending.test.ts`, `gameStore.test.ts` agar selaras dengan angka balancing baru.
- [x] 12.5 Headless Flash Simulation Re-Run: Jalankan `scripts/simulate.ts` 50x dan buktikan eliminasi `END_08` early-game (0%), penurunan drastis burnout `END_07` (2%), dan simpan `docs/SIMULATION_REPORT_50X.json`.
- [x] 12.6 Quality Gate: `npm test` 146 tests (100%) pass, `npx tsc --noEmit` 0 error, dan verifikasi file < 500 baris.

## [Fase 13: Redesign Result & Ending Screen (PG-11) Two-Stage Reveal & Readability Polish]

- [x] 13.1 Tahap 1 Sinematik Ending (`STAGE_CLIMAX`): Implementasi Anime Visual Novel Cutscene dengan Hero Splash Art besar, dynamic aura halo, Banner Status Kelulusan (SEMESTER LULUS / GUGUR), Ending ID & Title, Hexagon Tier Rank masif, dan epilog narasi yang nyaman dibaca (font 15–16px, leading-relaxed).
- [x] 13.2 Tahap 2 Rapor Akademik (`STAGE_REPORT`) - Tab KHS & Nilai Tugas: Implementasi bar ringkasan atas, tabel transkrip mata kuliah resmi (SKS, poin pemahaman bar, dan grade huruf A/B/C) di kolom kiri, serta daftar tugas tuntas/gugur dengan progress bar dan grade di kolom kanan.
- [x] 13.3 Tahap 2 Rapor Akademik (`STAGE_REPORT`) - Tab Cermin Regulasi Diri (MAPS-15): Pemolesan readability & visual hierarchy di `MapsReflectionPanel.tsx`, meningkatkan kontras, font label 12–14px, gauge bar dimensi, delta perbandingan run lalu yang jelas, serta kartu strategi & prompt diskusi 15 menit.
- [x] 13.4 Navigasi & Transisi Dua Tahap: State transition yang mulus antara `STAGE_CLIMAX` dan `STAGE_REPORT` dengan Framer Motion, tombol CTA mencolok "Buka Rapor Akademik & Refleksi →", tombol "← Lihat Cerita Ending Lagi", dan tombol "Kembali ke Menu Utama".
- [x] 13.5 Quality Gate & Verification: Audit strict TypeScript (`npx tsc --noEmit`), verifikasi test engine (`npm test`), pastikan seluruh file < 500 baris, dan verifikasi visual di browser.

## [Fase 14: Toleransi Nilai Tugas Tidak Tuntas & Sinkronisasi KHS-ke-IPK]

- [x] 14.1 Implementasi `calcPartialGrade` di `src/engine/grade.ts` (Toleransi progres, fokus bobot progres 75%, threshold E < 20%, plafon nilai max 'C')
- [x] 14.2 Refactor `calcGpa` di `src/engine/grade.ts` mengevaluasi seluruh kurikulum matkul karakter dan mengintegrasikan nilai tugas parsial
- [x] 14.3 Integrasikan `calcPartialGrade` di `src/store/runResolution.ts` dan filter `sksMap` per `run.characterId`
- [x] 14.4 Perbarui `src/components/AcademicTranscriptPanel.tsx` agar membaca `finalGrade` tugas secara konsisten
- [x] 14.5 Sinkronkan `MOCK_PREVIEW_RUN` di `src/screens/EndingScreen.tsx` agar transkrip KHS dan nilai IPK konsisten matematis
- [x] 14.6 TDD Vitest test cases di `src/engine/grade.test.ts` & Quality Gate: `npm test` 100% lulus, `npx tsc --noEmit` 0 error, dan file < 500 baris

## [Fase 15: Exhaustive Simulation & Mechanics Verification Suite]

- [x] 15.1 Uji 35 Kartu Teknik (`game/scripts/simulate_cards.ts`): Verifikasi matematika & eksekusi 35 kartu teknik, status buffs, dan efek situasional.
- [x] 15.2 Uji 12 Event Kampus & 17 Status Modifier (`game/scripts/simulate_events.ts`): Verifikasi Pilihan A & B 12 event dan pengaruh 17 `evt_*` modifiers pada formula kartu & istirahat.
- [x] 15.3 Uji Asimetri & Pasif 6 Karakter (`game/scripts/simulate_traits.ts`): Verifikasi sifat unik Fabian, Nirmala, Sheva, Raden, Celyn, Divan.
- [x] 15.4 Multi-Persona Simulation Runner & All 10 Endings Coverage (`game/scripts/simulate_all_endings.ts`): Pembuktian ketercapaian 10 ending (`END_01` s/d `END_10`) dan hierarki ending resolver.
- [x] 15.5 Runner Induk & Laporan Komprehensif (`game/scripts/simulate_full_matrix.ts`): Orkestrasi pengujian, matriks 120 run, `docs/EXHAUSTIVE_SIMULATION_REPORT.json` & `docs/SIMULATION_ANALYSIS.md`.
- [x] 15.6 Quality Gate & Verification: `npx tsc --noEmit` 0 error, `npx vitest run` 177 tests 100% lulus, 0 file > 500 baris.

## [Fase 16: QoL Gameplay, Ensiklopedia Ending, & Polish Smoothness Juiciness]

- [x] 16.1 Ensiklopedia Ending Mahasiswa (`src/components/EndingGalleryModal.tsx`): Showcase 10 Ending (`END_01` s/d `END_10`), unlock status tracking via archive store, indikator tier rank S/A/B/C/F, target prasyarat kelulusan, dan epilog narasi refleksi.
- [x] 16.2 Integrasi Entry Point Galeri Ending: Tombol interaktif piala "Ending Terbuka X/10" di pojok kanan bawah `MainMenuScreen.tsx` dan tombol "GALERI 10 ENDING" di `ArchiveGalleryModal.tsx`.
- [x] 16.3 Dynamic Stat Preview & Ghost Segment Bars (`src/components/StatGauge.tsx` & `GameplayTopBar.tsx`): Indikator visual proyeksi kenaikan/penurunan bar Energi, Joy, dan Stres secara real-time saat kartu atau istirahat dipilih di meja belajar.
- [x] 16.4 Anime RPG Combat-Style Floating Numbers FX (`src/components/FloatingNumbersFx.tsx`): Animasi angka mengambang saat aksi kartu/istirahat dieksekusi (`+Progress`, `+Pemahaman`, `-Energi`, `+Joy`, `+Stres`).
- [x] 16.5 Refactoring Desk Bottom Controls (`src/components/GameplayBottomControls.tsx`): Ekstraksi kontrol meja belajar (Reroll, Execute, Rest) agar `GameplayScreen.tsx` tetap ramping di 463 baris (< 500 baris, Ponytail YAGNI).
- [x] 16.6 Ending Visual Illustration Hook & Fallback (`src/data/assetMap.ts` & `src/screens/EndingScreen.tsx`): Menyediakan resolver gambar aset visual ending per ID (`/assets/ending/end_01.webp` s/d `end_10.webp`) dengan fallback aman ke hero splash art karakter.
- [x] 16.7 Quality Gate & Verification: `npx tsc -b` & `npm run build` sukses 0 error, `npm test` 184 tests 100% pass, dan seluruh file < 500 baris.

## [Fase 17: Kompendium In-Game: Katalog Ragam Istirahat, Dilema Event Kampus, & Diferensiasi Kartu Teknik]

- [x] 17.1 Desain Arsitektur & Spesifikasi: Buat `docs/SPEC_CATALOG_MODAL_EXPANSION.md` dan dekomposisi task vertical slices.
- [x] 17.2 Perluasan Tipe & Tab Navigation: Update `TabType` di `src/components/DeckViewerModal.tsx` dengan `'REST_CATALOG'` dan `'EVENT_CATALOG'`, serta pasang tab navigasi responsif dengan badge jumlah item.
- [x] 17.3 Implementasi `src/components/RestCatalogView.tsx`: Master-Detail browser 12 opsi istirahat (`IST_01` s.d. `IST_12`), filter rarity/probabilitas (35%/20%/10%), visualisasi dampak 4 stat vital, dan rincian efek khusus/sinergi waktu (Siang/Malam).
- [x] 17.4 Implementasi `src/components/CampusEventCatalogView.tsx`: Master-Detail browser 20 event kampus (`EVT_01` s.d. `EVT_20`), filter chapter (1–4) & waktu pemicu, narasi dilema kampus, serta komparator side-by-side Pilihan A vs Pilihan B (pikiran batin, matriks delta 5 stat/progres, target scope tugas, dan status buff/debuff).
- [x] 17.5 Ekstraksi & Diferensiasi `src/components/TechniqueCatalogView.tsx`: Pisahkan 33 Kartu Teknik Ilmiah Nyata vs 5 Kartu Fiksi Karakter/Game, pasang filter chips (`Semua 38`, `Ilmiah Nyata 33`, `Fiksi Karakter 5`), section header pemisah, visual badge pembeda (`📘 TEKNIK NYATA` vs `🎭 KARTU FIKSI GAME`), dan info tokoh/karakter.
- [x] 17.6 Integrasi Modal Kartu: Sambungkan `TechniqueCatalogView`, `RestCatalogView`, dan `CampusEventCatalogView` ke `DeckViewerModal.tsx`, pastikan akses mulus dari in-game (shortcut 'D' & dock KARTU) dan dari Main Menu.
- [x] 17.7 Quality Gate & Verification: Audit baris kode (< 750 baris per file), uji strict TypeScript (`npx tsc --noEmit`), jalankan unit test engine (`npm test` 585 tests pass), dan verifikasi tampilan UI anime notebook di browser.

## [Fase 18: Narrative Expansion 6 Karakter Expert (240 Adegan Multi-Varian)]

- [x] 18.1 Desain Arsitektur Sistem Naratif & Matriks Cerita: Buat `docs/SPEC_NARRATIVE_EXPANSION_EXPERT_CHARACTERS.md` memuat skema database, konvensi ID `Story_Id`, dan pemetaan 240 adegan (Prologue A/B, Transisi Ch 1-3 kondisi Produktif/Stabil/Kewalahan A/B, Epilog END_01 s.d. END_10 A/B).
- [x] 18.2 Penulisan Dialog Batch 1 (Prologue & Transisi Chapter CHR-07 s.d. CHR-12, 120 Adegan): Tulis naskah dialog Prologue A/B dan Transisi Chapter A/B (Produktif, Stabil, Kewalahan) untuk Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia.
- [x] 18.3 Penulisan Dialog Batch 2 (Ending Epilogues END_01 s.d. END_10 CHR-07 s.d. CHR-12, 120 Adegan): Tulis naskah dialog epilog kelulusan dan kegagalan personal masing-masing karakter dengan 2 varian dialog (A dan B).
- [x] 18.4 Sinkronisasi Database Master: Update CSV `copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv`, master Excel `COPYWRITING_MASTER_JADWALIN.xlsx`, Google Sheets online (`16B_STORY_VN_EXPERT`), dan runtime `game/src/data/storyDialogue.json` & `storyDialogueExpert.json`.
- [x] 18.5 Engine Regression & Quality Gate: Jalankan `story.test.ts` untuk memverifikasi resolusi deterministik RNG pada semua adegan baru, `tsc -b`, build Vite berhasil 100%, dan seluruh file < 750 baris.

## [Fase 20: Feedback Keputusan Event Kampus & Lencana Terbang (Campus Event Choice Feedback)]

- [x] 20.1 Pure Engine Feedback Helper (`src/engine/campusEvent.ts`): Implementasikan `getCampusEventFeedback(choice, run)` untuk memfilter delta stat non-zero, menangani efek kondisi khusus (`buff_flow_state`, `buff_woop`), dan memformat teks efek aktif (`✨ Efek [Nama Status] Telah Aktif!`).
- [x] 20.2 TDD Engine Test (`src/engine/campusEvent.test.ts`): Tambahkan unit test untuk memastikan akurasi lencana terbang, teks efek aktif, dan pesan interlude.
- [x] 20.3 Styling Lencana Efek Aktif & Elevasi Z-Index (`src/components/FloatingNumbersFx.tsx`): Tambahkan konfigurasi badge emerald paper (`#ECFDF5`, `#34D399`, `#065F46`) dengan ikon `<Sparkles />` untuk efek/kondisi aktif, dan set z-index container ke `z-[150]`.
- [x] 20.4 Preview Stat & Trigger Eksekusi pada Modal (`src/screens/CampusEventModal.tsx`): Tampilkan pill preview stat pada Opsi A dan B, serta picu `onTriggerFloatingFx` dan `onSetInterludeMessage` saat konfirmasi pilihan kedua.
- [x] 20.5 Integrasi Container & Screen (`GameplayModals.tsx` & `GameplayScreen.tsx`): Sambungkan handler antar komponen dan pastikan `GameplayScreen.tsx` tetap di bawah batas 750 baris (~737 baris).
- [x] 20.6 Quality Gate & Verification: `npm test` 100% lulus (624 tests passed), `npx tsc --noEmit` 0 error, build Vite sukses.

## [Fase 21: Pembatasan 12 Kelompok & Penguncian Karakter Sesi Pelatihan (Training Session Group Lock)]

- [x] 21.1 Pure Engine Code & Rentang Kelompok (1–12): Perbarui `parseTrainingActivationCode` dan `validateTrainingActivationCode` di `src/engine/trainingCode.ts` agar membatasi nomor kelompok hanya 1..12 (`01` s.d. `12`). Tolak kelompok di luar rentang (`00`, `13+`).
- [x] 21.2 TDD Engine Tests: Tambahkan pengujian di `src/engine/trainingCode.test.ts` untuk validasi batas 1..12, penolakan kode kelompok out-of-range, dan helper lookup karakter terkunci.
- [x] 21.3 State Management & Persist: Tambahkan state `groupCharacterLocks: Record<string, CharacterId>` dan action `lockGroupCharacter`, `unlockGroupCharacterByFacilitator` di `src/store/useGameStore.ts`.
- [x] 21.4 Integrasi Auto-Lock Lintas Run & Restore: Hubungkan penguncian karakter ke `restoreRun1Backup` (cross-laptop support) dan `quitToMainMenu` (Run 2 auto-lock).
- [x] 21.5 UI/UX Layar Karakter (`CharacterSelectScreen.tsx`): Deteksi status kunci kelompok, auto-select karakter terkunci, nonaktifkan 11 karakter lain (badge gembok), sembunyikan tombol 'X' pemutus sesi, serta sediakan modal konfirmasi penguncian dan emergency override fasilitator (tahan 5 detik).
- [x] 21.6 Quality Gate & Verification: `npm test` 100% lulus (620 tests pass), `npx tsc --noEmit` 0 error, build produksi sukses, dan audit batas file TS/TSX < 750 baris terjaga (706 baris).

## [Fase 22: Typographic Uplift & Component Upscaling (`SPEC_TYPOGRAPHY_AND_SCALING.md`)]

- [x] 22.1 Core HUD & Desk Controls Uplift (`StatGauge.tsx`, `ConditionTray.tsx`, `GameplayTopBar.tsx`, `GameplayBottomControls.tsx`, `CardInspectorPanel.tsx`): Naikkan gauge width ke `w-42`, bar ke `h-3.5`, label ke `text-base`, angka ke `text-xl`, badge bahaya ke `text-xs font-black`. Upscale tombol eksekusi ke `w-[420px] h-21` (teks aksi `text-xl`), tombol bulat ke `w-21 h-21`, inspector ke `w-[580px]` (efek `text-base`).
- [x] 22.2 Academic Tasks & Sidebar Drawer (`PinnedTasksDocket.tsx`, `AcademicSidebar.tsx`, `TaskSidebarItem.tsx`): Perluas docket dari `w-[304px]` ke `w-[352px]` (+48px), slot card `h-[100px]`/`h-[108px]`, judul tugas `text-base`, badge/tag `text-xs font-black`, progres/pemahaman `text-sm font-black`, kumpul tab `text-sm font-black`. Perluas drawer ke `w-[820px]`, judul `text-2xl`, matkul `text-lg`, stempel KHS `w-12 h-12`.
- [x] 22.3 Character Select & Main Menu Screens (`CharacterSelectScreen.tsx`, `MainMenuScreen.tsx`): Upscale roster card `h-[280px]` (nama `text-base`), panel trait `w-[390px]` (judul `text-xl`, kategori `text-xs`, deskripsi `text-sm`), podium bawah `h-[156px]` (nama `text-3xl`, bar `text-sm`/`h-4`, tombol `text-lg`). Upscale balon Anna `w-[420px]` (`text-base`), master button `h-[116px]` (`text-3xl`), submenu `h-[112px]` (`text-xl`). Audit line limit <= 750 baris.
- [x] 22.4 Academic Transcript, MAPS-15 & In-Game Modals (`AcademicTranscriptPanel.tsx`, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx`, `LectureSlot.tsx`, `CampusEventModal.tsx`, `CardDraftModal.tsx`, `DeckThinningModal.tsx`): IPK `text-6xl`, nama matkul `text-base`, dimensi MAPS-15 `text-base`/`text-sm`, delta badge `text-xs font-black`, teks narasi & pilihan event `text-base`, pill stat `text-xs font-black`.
- [x] 22.5 Quality Gate & Verification: `npx tsc --noEmit` zero error, seluruh file koding < 750 baris, verifikasi rendering di viewport laptop (0.667x scale) bebas text-clipping & text-overlap.

## [Fase 23: Alur Konfirmasi & Halaman Orientasi Karakter (PG-02B)]

- [x] 23.1 Data Enrichment Panduan Awam (`src/data/characterBriefingData.ts`): Tulis narasi profil mendalam, traits, penjelasan mekanik skill ramah non-gamer & tips belajar mahasiswa untuk 12 karakter.
- [x] 23.2 Pop-up Konfirmasi Pertama di `CharacterSelectScreen.tsx`: Tampilkan dialog konfirmasi nama, jurusan, dan SKS saat tombol aksi ditekan, dengan opsi Batal atau Buka Berkas Orientasi.
- [x] 23.3 Layar Orientasi Karakter `CharacterBriefingScreen.tsx` (PG-02B): Bangun layar 16:9 3-tab (Tab 1: Profil & Skill Awam, Tab 2: Jadwal & Matkul Aktif/Pasif, Tab 3: Peta Tugas & Alur Prasyarat), tombol kembali & dock mulai semester dengan konfirmasi cepat.
- [x] 23.4 Integrasi Layar & Pre-Run State Machine di `App.tsx`: Hubungkan navigasi `char_briefing` antara `CharacterSelectScreen` dan `initRun(charId)` menuju Visual Novel Prolog.
- [x] 23.5 Quality Gate & Verification: `npx tsc --noEmit` zero error, `npx vitest run` 100% pass (631 tests), dan audit batas file TS/TSX < 750 baris terjaga.

## [Fase 24: Sistem Capaian Prestasi Mahasiswa (Achievement System - Target Minimal 120 Capaian)]

> [!NOTE]
> **Status Rencana (On Hold / Penundaan untuk Pengayaan Konten)**:
> Fitur ini ditahan untuk ditingkatkan (di-improve) terlebih dahulu sebelum dieksekusi. Rencana saat rilis fitur ini nanti adalah menampung **minimal 120 capaian (achievements)** yang dapat diraih pemain untuk mencapai **100% gameplay completion** (mengembangkan draft awal 31 capaian menjadi komprehensif di seluruh aspek permainan).

- [x] 24.1 Kontrak Data & Definisi Naming (`types.ts`, `02-naming-glossary.md`, `achievementsData.ts`): Rancang taksonomi minimal 120 Capaian Prestasi Mahasiswa untuk 100% gameplay completion (Pilar Eksplorasi Teknik, Krisis & Regulasi, Akademik/IPK/KHS, 12 Karakter Reguler & Expert, Event, Ending, serta Easter Eggs).
- [x] 24.2 Logika Evaluator Murni & TDD Vitest (`achievement.ts`, `achievement.test.ts`): Implementasikan evaluator runtime, evaluator run-end, dan rekonsiliasi riwayat run lama dengan suite uji Vitest.
- [x] 24.3 Integrasi Zustand Store & Audio Cue (`useGameStore.ts`, `runResolution.ts`, `expertActionsHelper.ts`): Hubungkan persistensi `unlockedAchievements`, event hooks, audio cue `soundManager.playCue('achievement')`.
- [x] 24.4 Komponen In-Game Toast Notifikasi (`AchievementToast.tsx`): Buat banner notifikasi capaian mengambang flat paper sheet saat pemain meraih capaian di tengah permainan.
- [x] 24.5 Modal Ensiklopedia Capaian (`AchievementModal.tsx`): Buat modal buku piagam catatan prestasi mahasiswa dengan tab kategori, progress bar persentase (menuju 100%), dan status terbuka/terkunci (petunjuk motivasi).
- [x] 24.6 Integrasi Entry Point Navigasi: Pasang tombol pintasan capaian di `MainMenuScreen.tsx`, tab di `ArchiveGalleryModal.tsx`, dan tautan di `PauseMenu.tsx`.
- [x] 24.7 Quality Gate & Definition of Done: Verifikasi `npx tsc --noEmit` zero error, `npm test -- --run` lulus 100%, verifikasi layout laptop (~0.667x scale) dan kepatuhan aturan konstitusi.

## [Fase 25: Revisi Final Karakter Rasheed (CHR-10) & Nindya (CHR-11)]

- [x] 25.1 Data & Konstanta (`constants.ts`, `types.ts`): Daftarkan konstanta Sudoku 4x4 (4-6 blanks) dan Studio Hangover (siklus 5, 9, 13; maks energi 5, maks joy 5, min stres 5), bersihkan enum `AiIssueType` lama.
- [x] 25.2 Engine Sudoku 4x4 & Evaluator AI Rasheed (`expertMechanics.ts`): Implementasi generator & validator Sudoku 4x4, formula reduksi drift 50%-100%, dan kalkulasi beban mental drift (+1 per 25% drift jika tidak error).
- [x] 25.3 Engine Clamps & Multiplier Nindya (`expertMechanics.ts`, `formula.ts`): Implementasi `applyNindyaStudioClamps` (Joy 1, Stres 9, Energi abadi/biaya 0) dan `applyStudioHangoverClamps` (Siklus 5, 9, 13: batas energi <= 5, joy <= 5, stres >= 5).
- [x] 25.4 State Machine & Store Action Rasheed (`expertActionsHelper.ts`): AI rusak langsung trigger Sudoku (tanpa close/tunda), penyelesaian Sudoku skip 2 babak dengan deteksi bolos kuliah otomatis via `jadwal_kuliah.json`, reduksi drift 50%-100%.
- [x] 25.5 State Machine & Store Action Nindya (`useGameStore.ts`, `gameTurn.ts`, `expertActionsHelper.ts`): Single draw 5 kartu unik di Pagi hari studio, zero draw di Siang/Sore/Malam, reroll dimatikan, aksi istirahat diizinkan tanpa merusak kartu tangan, stat terkunci sepanjang studio.
- [x] 25.6 UI Refactor Sudoku 4x4 (`SudokuDebugModal.tsx`): Desain ulang board dari 6x6 ke 4x4 (angka 1-4, subgrid 2x2), hilangkan tombol close/dismiss, keypad angka 1-4, copywriting ramah non-gamer & peringatan 2 babak + bolos kuliah.
- [x] 25.7 UI Badge & Status Visual (`GameplayScreen.tsx`, `ConditionTray.tsx`): Izinkan tombol istirahat saat studio Nindya, tampilkan badge status Studio Charrette & Studio Hangover, tampilkan status drift & beban mental Rasheed.
- [x] 25.8 Automated Test Suite & Definition of Done (`revisiFinalRasheedNindya.test.ts`, `npm test`, `npm run build`): Validasi 100% tes lewat (672 tests lulus), verifikasi batas file < 1.000 baris, zero TypeScript error.

## [Fase 26: Rebalance Scale Lock Nindya & Isolasi Service Worker Dev Caching]

- [x] 26.1 Rebalance Scale Lock Nindya 3 Tugas Kecil (`expertMechanics.ts`, `tugas_karakter.json`): Ubah syarat awal dari 4 menjadi 3 tugas kecil studio (`TSK-1101` 30U/48P, `TSK-1102` 30U/54P, `TSK-1103` 24U/54P; target +20%), pindahkan `TSK-1104` ke Cycle 5–8 sebagai tugas non-syarat awal.
- [x] 26.2 Pembaruan UI Briefing Karakter 3 Halaman (`CharacterBriefingScreen.tsx`, `characterBriefingData.ts`): Sinkronkan narasi profil, cara kerja gerbang studio, saran mahasiswa, dan bagan alur kelulusan Scale Lock 3 Tahap di Tab 3.
- [x] 26.3 Sinkronisasi Badge & Indikator Laci Tugas (`TaskSidebarItem.tsx`, `ConditionTray.tsx`): Perbarui label status menjadi `BUTUH: 3 TUGAS KECIL` dan deskripsi debuff baki kondisi.
- [x] 26.4 Isolasi Service Worker Localhost Dev (`main.tsx`, `sw.js`): Nonaktifkan dan unregister otomatis Service Worker di mode `import.meta.env.DEV`, bersihkan cache browser, bypass request `localhost`/`127.0.0.1` di `sw.js`, dan naikkan versi cache ke `jadwalin-cache-v2` agar toggle `isComingSoon: false` di `expertCharacters.ts` instan tanpa stale cache trap.
- [x] 26.5 Quality Gate & Verifikasi Dokumentasi (`npm test`, `npm run build`, `docs/PRD.md`, `.agents/rules/01-architecture.md`): Seluruh 48 test file lulus 100% (680 tests pass), build Vite bersih 0 error, dan PRD ter-update lengkap.

## [Fase 27: Sistem Tugas & Mata Kuliah V2 + Fase Penutup Pasca-Tugas (`docs/SPEC_SISTEM_TUGAS_V2.md`) — SELESAI]

- [x] 27.1 Data, Tipe, Konstanta & 2 Kartu *Life Quality* (`types.ts`, `constants.ts`, `closingPhaseCards.ts`, `optionalTasksData.ts`, `assetMap.ts`, `tugas_karakter.json`): Tambahkan konstanta `EARLY_COMPLETION_PHASE_BONUS = 850`, `EARLY_COMPLETION_UNDERSTANDING_PER_PHASE = 2`, `CLOSING_PHASE_UNDERSTANDING_MULT = 0.7`, `CLOSING_PHASE_ENERGY_COST_MULT = 0.5`, `HOMECOMING_SKIP_CYCLES = 2`, `COMPETITION_IPK_MODIFIERS`, daftarkan 2 kartu khusus Fase Penutup (`TEK_59` `Homecoming Break` / Pulang Kampung yang skip 2 siklus bebas absen & `TEK_60` `Me Time` yang memulihkan stat + hapus 1 beban pikiran tanpa skip siklus, keduanya *Exhaust* 1x pakai), siapkan pool 9 Tugas Opsional Universal, serta migrasi 255 tugas pada `courseId` & `appearanceWindow` di `tugas_karakter.json`.
- [x] 27.2 Engine Window Tugas Wajib, Matkul Pasif, & Tugas Opsional Universal (`tasks.ts`, `grade.ts`, `formula.ts`): Implementasikan `rollMandatoryTaskAppearance`, `processMandatoryTaskRolls`, `checkAllMandatoryTasksCompleted`, `calcPassiveCourseGrade`, serta resolusi 3 kategori Tugas Opsional Universal (Organisasi `Joy +2, Stres -2` tetap, Penelitian splash `+20U/+15P` acak tidak merata, Perlombaan multi-tier dengan additive IPK modifier & penalti gagal `Stres +1` 8 babak).
- [x] 27.3 Engine & Store Fase Penutup, Skor 850, & Efek Skip Siklus `TEK_59` (`cardEffects.ts`, `handPipeline.ts`, `gameTurn.ts`, `taskV2ActionsHelper.ts`, `useGameStore.ts`, `FigmaCardView.tsx`): Implementasikan `resolveEarlyCompletion` (`sisa_babak × 850` poin + `sisa_babak × 2` pemahaman acak), `enterClosingPhase` (suntikkan tugas `"Lanjut Mempelajari [Matkul]"` beban mental 0 + suntikkan `TEK_59` & `TEK_60` ke deck), terapkan modifier Fase Penutup (`Pemahaman × 0.7`, `Energi × 0.5`, Progres 0 pada tugas penutup secara WYSIWYG, blokir istirahat negatif), efek lompat 2 siklus `TEK_59`, serta migrasi `version: 5` Zustand persist.
- [x] 27.4 UI Modal Tugas Opsional, Modal Fase Penutup, & Meja Scrollable (`OptionalTaskArrivalModal.tsx`, `EndgameChoiceModal.tsx`, `PinnedTasksDocket.tsx`, `TaskSidebarItem.tsx`, `GameplayModals.tsx`, `GameplayScreen.tsx`, `AcademicSidebar.tsx`): Buat `OptionalTaskArrivalModal.tsx` (tombol Terima & Tolak menonjol), `EndgameChoiceModal.tsx` (pilihan Selesaikan Sekarang `+850/babak` vs Lanjutkan Bermain + 2 kartu *Life Quality*), lengkapi lookup `TEK_59`/`TEK_60` di katalog & fan kartu, serta dukung scroll internal di `PinnedTasksDocket.tsx` untuk tugas menumpuk `> 3` dan bar Pemahaman tunggal pada tugas penutup.
- [x] 27.5 Lokalisasi 6 Bahasa, Warta Kampus, & Pengujian Otomatis Vitest (`src/data/locales/`, `warta_*.ts`, `tasks.test.ts`, `i18nAudit.test.ts`, `npm test`, `npm run build`): Sinkronkan seluruh teks UI, tugas opsional/penutup, kartu `TEK_59` & `TEK_60`, log, float badge, dan Warta Kampus V2.4 ke 6 locale aktif (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`), tambah unit & SSR test `tasks.test.ts`, dan verifikasi seluruh 65 test file (861 tests) & build Vite lulus 100%.

## [Fase 28: Efek Visual Personal Kartu Eksklusif In-Game (`docs/SPEC_EFEK_AURA_KARTU_EKSKLUSIF.md`)]

- [x] 28.1 Keyframe CSS GPU-Composited Hardware-Accelerated (`src/index.css`): Definisikan animasi `@keyframes emberRadialDrift`, `demonBacklightPulse`, `leafFloatDrift`, `emeraldBacklightPulse`, `cyanSheenSweep`, `twinkleCyanStar`, `goldSheenSweep`, `twinkleGoldStar`, `goldBacklightPulse` menggunakan `transform: translate3d` dan `opacity` (tanpa CPU tick loop).
- [x] 28.2 Komponen Visual Eksklusif Multi-Layer `CardAuraEffect.tsx` (`src/components/CardAuraEffect.tsx`): Buat komponen dual-layer (`back` & `front`) deterministik ultra-ringan: Rendra (20 debu bara abu melayang dari belakang secara seimbang), Bhumi (daun berlapis depan & belakang paralaks 3D), Mahika (layer depan berkilau kristal biru-putih `✦`), Fabian (layer depan beneran emas `★` metallic luster).
- [x] 28.3 Integrasi In-Game Hand Terisolasi (`src/components/AnimeCardView.tsx`): Pasang `CardAuraEffect` (`layer="back"` dan `layer="front"`) di `AnimeCardView` agar HANYA aktif pada kartu di tangan pemain (`CardFan`) dan tetap 100% mati di album katalog, deck viewer, arsip, dan modal lain.
- [x] 28.4 Unit Test & Verifikasi Performa (`src/components/CardAuraEffect.test.tsx`, `npm test`, `npm run build`): Validasi isolasi kartu non-eksklusif (return null), verifikasi dual-layer untuk 4 kartu eksklusif, dukungan `prefers-reduced-motion`, 58 test files lulus 100% (813 tests), dan zero performance drop (tetap stabil 60 FPS).

















---

## [Fase 29–31: Paket QoL & Fitur v2.3 (docs/SPEC_QOL_V23.md)]

- [x] 29.0 Slice 0: Ekstrak AnnaPose/ANNA_SPRITES ke src/data/annaSprites.ts; verifikasi & koreksi hitungan tier piagam di Warta v2.2
- [x] 29.1 Slice A (Fitur #3): Proyeksi Nilai & IPK Sementara (gradeProjection.ts + tes, komponen di AcademicSidebar)
- [x] 30.1 Slice B (Fitur #1): Memo Anna (annaAdviceData.ts, annaAdvice.ts + tes, AnnaAdvisorMemo.tsx di GameplayScreen)
- [x] 31.1 Slice C (Fitur #5): Rapor Gaya Main (playStyle.ts + tes, PlayStyleCard di EndingScreen tab RAPOR GAYA MAIN)

## [Fase 32: Koleksi Pernak-Pernik Meja & Gantungan Kunci (Fitur #7) — DITUNDA / ON-HOLD (Menunggu Aset Gambar)]

- [ ] 32.1 Slice D1: Data & engine item meja (deskItemsData.ts, deskItems.ts + tes berbasis ilustrasi gambar)
- [ ] 32.2 Slice D2: Modal Koleksi Meja (DeskCollectionModal.tsx) + pengaturan pajangan meja di useSettingsStore
- [ ] 32.3 Slice D3: Overlay item di meja (DeskOverlay.tsx di GameplayScreen)
- [ ] 32.4 Slice D4: Integrasi tombol Pajangan Meja di Main Menu & verifikasi aset visual selesai dibuat

---

## [Fase 33: Sistem Multi-Bahasa Menyeluruh V2 (Audited Multi-Language Architecture — docs/SPEC_MULTI_LANGUAGE.md)]

- [x] 33.0 Slice 0 — Pensiun & Pengarsipan Modul Pelatihan (`CharacterSelectScreen.tsx`, `MainMenuScreen.tsx`, `EndingScreen.tsx`, `EndingDecisionTimingPanel.tsx`, `docs/archive_pelatihan/`, `GEMINI.md`, `01-architecture.md`): Cabut fitur input Kode Sesi Pelatihan (`JI-01-1`), kunci karakter kelompok, fasilitator unlock, restore Run 1 (`JI-R1`), auto-resend webhook `researchSync.ts`, serta tab pelatihan LK-01/LK-02 (`MapsReflectionPanel` & `MapsCommitmentPage3`) dari alur UI aktif; pindahkan dokumen LK/pelatihan ke `docs/archive_pelatihan/`; pasang `PlayStyleCard` penuh di `EndingDecisionTimingPanel.tsx`.
- [x] 33.1 Slice 1 — Core i18n Engine, Settings Store & Language Switcher (`src/data/locales/types.ts`, `src/engine/i18n.ts`, `src/engine/i18n.test.ts`, `useSettingsStore.ts`, `AudioSettingsModal.tsx`, `MainMenuScreen.tsx`, `src/index.css`): Bangun engine murni tanpa barrel file `index.ts`, dukung 6 locale (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`), pisahkan mutlak state ID/enum internal vs display (`tPhase`, `tScale`, `tCourse`), tambahkan fallback font CJK, dan unit test Vitest.
- [x] 33.2 Slice 2 — Kamus UI Shell, HUD, & Seluruh Layar Utama (`src/data/locales/ui_*.ts` + 12 Screens + HUD): Ekstrak & terjemahkan seluruh teks antarmuka, tombol, HUD vitalitas, laci akademik, dan menu ke 6 bahasa.
- [x] 33.3 Slice 3 — Overlay Data Master Berdasarkan ID (`src/data/locales/data_*.json`): Terjemahkan 58 kartu teknik + 5 fallacy (patuhi Hukum #16: 1 kalimat bebas rumus di `FigmaCardView`), `teknik_realita.json`, 96+ tugas (`tugas_karakter.json`), nama matkul, 12 istirahat, 10 event kampus, dan 12 profil/briefing karakter tanpa menduplikasi angka balancing JSON master.
- [x] 33.4 Slice 4 — Engine Dynamic Messages, Pop-up Kartu V2, & 6 Karakter Expert: Lokalisasi `techniqueChoice.ts`, `cardEffects.ts`, `expertMechanics.ts`, `gameTurn.ts`, `ConditionTray.tsx`, `PiaReagentModal.tsx`, `CourtModal.tsx`, `SudokuDebugModal.tsx`, `LecturerAssistanceModal.tsx`, `CriticalConditionNoticeModal.tsx`, dan `ActionLogModal.tsx` (sekaligus menurunkan jumlah baris file yang mendekati batas 1.000 baris).
- [x] 33.5 Slice 5 — 10 Ending, 120 Capaian, Rapor Gaya Main, Anna & Warta Kampus: Lokalisasi `ending.json`, `achievements.json`, `PlayStyleCard.tsx` (`playStyle.ts`), ringkasan arsip `ArchiveRunDetailModal.tsx`, `annaCompanionData.ts` (beserta multi-locale regex highlighter di `AnnaFloatingCompanion.tsx`), `CampusBulletinModal.tsx`, dan seluruh `CatalogView` (modul arsip pelatihan `trainingCode.ts`, `researchSync.ts`, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx` dikecualikan).
- [x] 33.6 Slice 6 — Tutorial Interaktif Driver.js & Narasi Cerita Visual Novel (`TutorialGuide.tsx`, `TutorialModal.tsx`, `src/data/locales/story_*.json`, `StoryDialoguePlayer.tsx`): Lokalisasi 18 step tutorial (pertahankan capturing listener Hukum #15) dan lazy-loading dialog VN reguler & expert.
- [x] 33.7 Slice 7 — Audit Skala Laptop (~0.667x), Validasi Anti-Kode-Bocoran (Hukum #13), & Quality Gates (`npm test -- --run` 100% lulus & `npm run build` 0 error).

## [Fase 34: Stabilisasi Post-Audit V2.3, Aturan Ambang 1.000 Baris Kondisional, & Modernisasi Simulasi]

- [x] 34.1 Pembaruan Aturan Ambang Kondisional (`GEMINI.md`, `.agents/rules/01-architecture.md`): Ubah batas 1.000 baris menjadi **ambang peringatan kondisional** dengan izin eksplisit user & daftar modul kohesif berizin (`expertActionsHelper.ts`, `ConditionTray.tsx`, `cardEffects.ts`, `ArchiveRunDetailModal.tsx`, `i18nActionLog.ts`, `GameplayScreen.tsx`, `gameTurn.ts`, `AudioSettingsModal.tsx`, `useGameStore.ts`, `expertMechanics.ts`, `types.ts`).
- [x] 34.2 Paritas WYSIWYG vs. Eksekusi V1/V2 (`technique.ts`, `techniqueStats.ts`, `v2BalanceParity.test.ts`): Perbaiki bug pengurangan stres negatif pada `meja_bersih`, satukan helper modifier bersama V1/V2 (`applySharedUnderstandingModifiers`, `applySharedProgressModifiers`, `applySharedJoyStressModifiers`), selaraskan statistik `TEK_46/51/54/55/58`, dan tambahkan cakupan uji seluruh 13 kartu V2 deterministik.
- [x] 34.3 Determinisme Engine, Tipografi Anti-Mikro, & Kebersihan i18n: Ganti fallback `Math.random()` di `grade.ts` & `story.ts` menjadi `createRng(42)`; tingkatkan `text-[9..11px]` ke `text-xs` di 19 file UI aktif (di luar modul arsip `MapsReflectionPanel.tsx` per Hukum #17); bersihkan `title=` & ternary `locale ===` di `AcademicSidebar.tsx` & `AudioSettingsModal.tsx`.
- [x] 34.4 Optimasi Chunk Vite & Modernisasi Suite Simulasi (`vite.config.ts`, `simulate_cards.ts`, `simulate_traits.ts`, `simulate_full_matrix.ts`): Perbaiki chunking (`game-locales-data`, `game-locales-ui`, `game-database`), perluas simulasi ke **58 kartu** (`TEK_01`–`TEK_58`) & **12 karakter** (`CHR-01`–`CHR-12`), regenerasi `EXHAUSTIVE_SIMULATION_REPORT.json` & `SIMULATION_ANALYSIS.md`, dan hapus lock file Word `~$RAKTER_BARU_V3_JADWALIN.docx`.

## [Fase 35: Integrasi Lengkap Floating Pop-up Pills & Multi-Locale Badge]

- [x] 35.1 Checklist & Audit Mekanik: Audit seluruh kartu (`TEK_01`–`TEK_60`, `FAL_01`–`FAL_05`), efek istirahat, event kampus, transisi malam, aksi expert (Revival, Sudoku, Dosen Pembimbing, Sintesis Pia), draft & thinning modal.
- [x] 35.2 Engine Triggers (`cardEffects.ts`, `gameTurn.ts`, `gameNight.ts`, `gameActionsHelper.ts`, `expertActionsHelper.ts`, `CardDraftModal.tsx`, `DeckThinningModal.tsx`): Pemicu `pendingFloatingAlerts` untuk semua efek khusus kartu V2, status tugas selesai/splash/ditolak, modifikasi kondisi, penalti malam & tidur cukup, serta aksi drafting/pembuangan kartu.
- [x] 35.3 Lokalisasi Multi-Bahasa (`i18nActionLog.ts`): Pemasangan kamus 6 bahasa lengkap (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`) pada `localizeFloatingBadgeTextImpl` untuk seluruh badge baru tanpa hardcode atau ID sistem internal (Hukum #13 & #18).
- [x] 35.4 Quality Assurance & Test Verification (`i18nAudit.test.ts`): Penambahan cakupan uji multi-locale badge di Vitest, verifikasi 65 test suite lulus 100% (869/869 tests), dan `npm run build` bersih 0 error.


## [Fase 36: Standardisasi Trait V3 & Integrasi Sistem MBTI 3-Tahap (`docs/SPEC_MBTI_INTEGRATION.md`)]

- [x] 36.1 Slice 1 — Standardisasi Nama Trait V3 (Bahasa Inggris Murni) di `karakter.json`, `expertCharacters.ts`, `characterBriefingData.ts`, & 5 file `data_*.json`, plus pembuatan `src/data/mbtiProfileData.ts` (6 bahasa) dan key UI di 6 file `ui_*.ts`.
- [x] 36.2 Slice 2 — Integrasi UI Kartu Psikologi Belajar & Jebakan Prokrastinasi MBTI di Tab 1 `CharacterBriefingScreen.tsx`.
- [x] 36.3 Slice 3 — Evaluator Cermin MBTI (`evaluateRunMbtiMirror`) di `src/engine/playStyle.ts` & pita perbandingan di `src/components/PlayStyleCard.tsx`.
- [x] 36.4 Slice 4 — Sinergi Mikro MBTI (`src/engine/mbtiAffinity.ts`), integrasi `gameTurn.ts` & `gameActionsHelper.ts` beserta Float Badge, translasi 6 bahasa di `i18nActionLog.ts`, dan pembaruan Warta Kampus (`warta_*.ts`).
- [x] 36.5 Slice 5 — Protokol Review Mendalam 5-Axis & unit test `src/engine/mbtiIntegration.test.ts` (881/881 tests lulus, `npm run build` diverifikasi).

## [Fase 37: Karakter Baru V3 — Seruni (`CHR-13` · Magical Melody & Sarasvati) — READY / HOLD ON `prototype`]

> [!NOTE]
> **Status Rilis:** Balanced, teruji playtest, & **Deploy-Ready**. Sesuai arahan user, rilis **ditahan di branch `prototype`** (belum merge/deploy ke `development` ataupun `main`) untuk disimpan sebagai catatan dulu.

- [x] 37.1 Aset & Identitas Karakter `CHR-13` (Seruni): konversi avatar (`avatar_chr_13_seruni.webp`), background, splash, 5 ekspresi VN, data master karakter, briefing `PG-02B`, prolog, serta kartu eksklusif.
- [x] 37.2 Rebalance Kurva Tugas & TA-1/TA-2 (`250` = 100% Grade A; TA-1 `100` Und / `100` Prog, TA-2 `250` Und / `120` Prog; tugas reguler `-10` `targetProgress`, mulai 1 tugas aktif, batas maks 6 tugas reguler via `capSeruniRegularTasks`).
- [x] 37.3 Sistem Partitur 7-Slot Bebas Not Kosong (`seruniMechanics.ts` & `seruniActionsHelper.ts`): peluang ~60% not di kartu tangan, bonus nada unik (`+1 Energi & +1 Joy`), aktivasi instan not ke-7 dengan kaskade berurutan `7→1` & float badge bertahap (`staggerMs`), plus kuliah gratis tanpa biaya energi saat aktivasi bentrok jadwal kuliah.
- [x] 37.4 Pasif Bawaan Permanen **Sarasvati** (`+1`/not, `+3`/ledakan = `10` stack/siklus; efektivitas berskala Stres `100%/75%/50%/25%`) terintegrasi ke WYSIWYG `calcEffectiveCardStats` & eksekusi kartu, serta Audio Web Audio Synth harpa/piano lembut di `AudioPlayer.tsx`.
- [x] 37.5 Poles UI Game & L10n 6 Bahasa: `SeruniScoreTray.tsx` (header parchment `Plus Jakarta Sans`, staff rapi bebas pill Sarasvati/Cadangan Joy, 4 shadow-box kombo hidup), lencana angka stack Sarasvati di `ConditionTray.tsx`, `StatGauge.tsx` `20/10` chromatic rainbow bar untuk `energyReserve` & `seruniOverchargeJoy` (termasuk Bhumi), sinkronisasi 6 locale (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`), dan catatan Warta Kampus.
- [x] 37.6 Verifikasi Akhir sebelum Hold: `npm run build` (`tsc -b && vite build`) bersih & `npm test -- --run` lulus **72/72 file (934/934 tests)**.

## [Fase 38: Karakter Baru V3 — Senja (`CHR-14` · Memoire) — READY FOR PUBLISH / DEPLOY (HOLD / NO PUSH)]

> [!NOTE]
> **Status Rilis:** Balanced, teruji playtest, & **Ready untuk Publikasi / Deploy**. Sesuai catatan user (17 Nov 2026), **tidak dilakukan commit maupun push** dulu (`prototype` only — catatan status saja).

- [x] 38.1 Sistem Kamera Analog & Nostalgia (`senjaMechanics.ts`, `senjaActionsHelper.ts`, `SenjaCameraTray.tsx`, `SenjaAlbumModal.tsx`): 5 Roll Film, Album 3 slot, tombol sirkular transparan `POTRET` / `ALBUM` / `NOSTALGIA`, pemicu Nostalgia diperluas (Stres 10 × 2 babak, Joy 0 × 2 babak, atau Stres 10 & Joy 0 bersamaan), dan overlay cahaya putih (`bg-white`) pada cutscene kembali ke masa lalu (`GameplayScreen.tsx`).
- [x] 38.2 Ruminasi & 5 Kartu Pikiran Negatif (`senjaCards.ts`, `expertMechanics.ts`): Tangan 5 kartu, seluruh kartu dimainkan masuk Exhaust, `Memorabilia` (Kutukan 3× aktif baik di Memori Positif maupun Memori Negatif + Exhaust), `Claustrophobia` (fair Exhaust termasuk Fallacy), `Learned Helplessness` (Energi 10 + kartu wajib/Fight-Back), `Avoidant` (-20 Progres hingga 2 tugas biasa, bebas Tugas Akhir, tanpa hapus tugas), & `Titled` (5 gelar permanen), plus sinkronisasi 6 bahasa & Warta Kartu (`warta_*.ts`).
- [x] 38.3 Rebalance Efek Pasif, Tugas Non-TA, & Dialog Anna: Resiliensi dipotong setengah (`+1%` Progres / `+0.5%` Pemahaman per babak, `+1.5%`+ ulangan, maks `+80%`, aditif terhadap Memori 3×), Iceberg (`+2` Flat/Exhaust), kenaikan target 25 tugas non-TA `TSK-1401`–`TSK-1425` (TA tetap `300U / 250P`), serta dialog Anna saran `[POTRET]` (`annaCompanion.ts`).
- [x] 38.4 Epilog Visual Novel Kekalahan Senja (`END_07`–`END_10` varian A & B): Seluruh 8 epilog gagal diisi oleh percakapan/gosip mahasiswa lain & NPC tanpa kehadiran maupun dialog Senja (`StoryDialoguePlayer.tsx`), ditutup Narator dalam gaya bahasa natural di 6 bahasa.
- [x] 38.5 Verifikasi Akhir Ready Deploy: `npm run build` (`tsc -b && vite build`) bersih & `npm test -- --run` lulus **74/74 file (957/957 tests)**.


## [Fase 39: Sistem Tutorial V2, Bantuan Darurat In-Game, Anna Multi-Varian, & Bingkai Hazard (`docs/SPEC_TUTORIAL_V2.md`)]

- [x] 39.1 Slice 1 — Perbaikan Ukuran Driver.js di Mobile (`src/index.css`, `TutorialGuide.tsx`, `GameplayHelpTour.ts`): Media query `.crystal-driver-popover` untuk layar mobile/kompak (`max-height: 540px` / `max-width: 960px` → `max-width: min(340px, 46vw)`, font & padding kompak) serta `stagePadding`/`stageRadius` adaptif.
- [x] 39.2A Slice 2A — Bingkai Layar Hazard / Police-Line (`GameplayScreen.tsx`, `src/index.css`): Ganti border tipis lama dengan Flat Caution & Police-Line Hazard Frame (`.hazard-police-stripe`) tanpa blur/glow berat.
- [x] 39.2B Slice 2B — Preview Varian Bubble Chat Anna (`src/prototype/AnnaBubblePreviewScreen.tsx`, `App.tsx` `?preview=anna`): Sandbox preview 4 tema visual Bubble Anna (`normal`, `tip`, `warning`, `danger`) + simulasi Police-Line Border (belum disambungkan ke engine utama `annaCompanion.ts` / `AnnaFloatingCompanion.tsx`, menunggu review user).
- [x] 39.3 Slice 3 — Pusat Bantuan Darurat & Guidebook In-Game pada Tombol `BANTUAN [H]` (`GameplayScreen.tsx`, `TutorialModal.tsx`, 6 file `ui_*.ts`): Hubungkan tombol `BANTUAN` di meja belajar ke `TutorialModal` mode in-game dengan Banner Diagnosa Darurat kontekstual, pintasan panduan karakter aktif, & tombol pemicu **"Tunjuk Fungsi Tombol di Layar (Tur Spotlight)"**.
- [x] 39.4 Slice 4 — Tutorial & Spotlight Khusus 9 Karakter Mahir `CHR-07`–`CHR-15` (`GameplayHelpTour.ts`, `GameplayScreen.tsx`): Tambahkan ID elemen HUD (`#tutorial-seruni-tray`, `#tutorial-senja-tray`) & step spotlight ke-5 dinamis per Karakter Mahir (`Bhumi`, `Mahika`, `Rendra`, `Rasheed`, `Nindya`, `Pia`, `Seruni`, `Senja`, `Karsa`) dalam 6 bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).
- [x] 39.5 Slice 5 — Verifikasi DoD & Audit 6 Bahasa (`npm test -- --run` 78/78 file 1001/1001 tests lulus, `npm run build` bersih 0 error).

## [Fase 40: Paket Lightweight UX/QoL, Guardrail Otonomi Meja-Laci, Pengingat Kuliah Anna, & Pop-up Splash Laci]

- [x] 40.1 Slice 1 — Guardrail Otonomi Meja vs Laci & Kunci Kartu Saat Meja Kosong (`useGameStore.ts`, `gameActionsHelper.ts`, `taskV2ActionsHelper.ts`, `gameNight.ts`, `gameTurn.ts`, `deck.ts`, `GameplayScreen.tsx`, `CardFan.tsx`)
- [x] 40.2 Slice 2 — Penarikan Kartu ke Tangan Saat Klik Istirahat, Live Hover Preview WYSIWYG, & Shortcut `1`–`5` + `Q` (`GameplayScreen.tsx`, `GameplayBottomControls.tsx`, `PinnedTasksDocket.tsx`)
- [x] 40.3 Slice 3 — Mini Deck Summary Strip di `CardDraftModal.tsx` (`PG-05`) dalam 6 Bahasa
- [x] 40.4 Slice 4 — Dialog Pengingat Kuliah Terdekat pada Anna (`annaCompanion.ts`, `annaCompanionData.ts`) dalam 6 Bahasa
- [x] 40.5 Slice 5 — Komponen Pop-up Efek Splash Tugas Laci (`DrawerSplashPopup.tsx` & integrasi `GameplayScreen.tsx`)
- [x] 40.6 Slice 6 — Unit Test & Quality Gate (`npm test -- --run` 100% lulus & `npm run build` 0 error)
