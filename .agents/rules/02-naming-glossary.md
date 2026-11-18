---
trigger: always_on
---

# 02 — Naming Glossary (Anti-Miscode)

Aturan: **identifier = English camelCase**, **nilai data = verbatim sheet**, **ID = format sheet persis**.
- **Cakupan Kunci Glossary (Strict Lock):** Seluruh **Domain Identifiers (Bagian 2)**, **Format ID (Bagian 1)**, **Union Types (Bagian 3)**, **Konstanta (Bagian 4)**, dan **Field State Store** terkunci ketat. Nama domain baru wajib ditambahkan ke file ini lebih dulu.
- **Fleksibilitas Helper Lokal & Sub-Komponen:** Nama fungsi helper internal, variabel lokal di dalam fungsi, atau sub-komponen UI pendukung boleh langsung memakai konvensi standar (`camelCase` / `PascalCase`) tanpa memblokir jalannya implementasi, selama tidak memakai sinonim dari konsep domain yang sudah ada.
- **Sinonim Dilarang:** Satu konsep = satu nama (mis. jangan campur `understanding` / `comprehension` / `knowledge`, atau `stress` / `stres`).

## 1. Format ID (verbatim — perhatikan `-` vs `_`)

| Entitas (sheet) | Tipe TS | Format | Contoh |
|---|---|---|---|
| Karakter | `CharacterId` | `CHR-nn` (strip) | `CHR-01` … `CHR-12` (`CHR-01`–`06` Reguler, `CHR-07`–`12` Expert) |
| Tugas_Karakter | `TaskId` | `TSK-cctt` (strip) | `TSK-0101` … `TSK-1208` |
| Teknik (kartu) | `TechniqueId` | `TEK_nn` / `FAL_nn` | `TEK_01` … `TEK_58`, `FAL_01` … `FAL_05` |
| Istirahat | `RestId` | `IST_nn` | `IST_01` … `IST_12` |
| Aksi_Dasar | `ActionId` | `ACT_nn` | `ACT_01` Belajar, `ACT_02` Istirahat |
| Event_Kampus | `EventId` | `EVT_nn` | `EVT_01` |
| Ending | `EndingId` | `END_nn` | `END_01` … `END_10` |
| Arsitektur_Halaman_UI | — (dokumen) | `PG-nn` | `PG-01` … `PG-11` (+ `PG-02B`) |

Mata kuliah tidak punya ID di sheet → `CourseName = string` (nama verbatim, mis. `'Komunikasi Massa'`).

## 2. Istilah Game → Identifier

| Istilah sheet | Identifier | Catatan |
|---|---|---|
| Energi | `energy` | 0–10 |
| Joy | `joy` | 0–10 |
| Stres | `stress` | 0–10 (bukan `stres`) |
| Poin Pemahaman | `understanding` | per mata kuliah, 0–120 |
| Shared Course Pool | `courseUnderstanding` | `Record<CourseName, number>` |
| Progres Pengerjaan | `progress` | per tugas |
| Target_Progres_Pengerjaan | `targetProgress` | |
| Target_Poin_Pemahaman | `targetUnderstanding` | |
| Babak / Phase | `phase` | tipe `Phase` |
| Cycle (hari) | `cycle` | 1–16 |
| Chapter | `chapter` | 1–4, **diturunkan** dari cycle |
| Kartu Teknik | `technique` | bukan `card` di layer data/engine |
| Istirahat | `rest` | |
| Kondisi (buff/debuff) | `condition` | |
| Beban Mental | `mentalBurden` | **diturunkan** dari tugas aktif |
| Tugas / Tugas Akhir (TA) | `task` / `finalProject` | |
| Mata Kuliah / SKS | `course` / `sks` | |
| Jadwal Kuliah | `classSchedule` | |
| Bolos | `absenceCount` | |
| Event Kampus | `campusEvent` | |
| IPK | `gpa` | **diturunkan** |
| Nilai huruf | `grade` | |
| Nilai Akhir Mata Kuliah | `courseGrades` | `Record<CourseName, Grade>` |
| Tier_Rank | `tierRank` | |
| Kemungkinan Muncul | `rarity` | |
| Syarat Jam / Waktu | `timeRequirement` | |
| Efek Khusus | `specialEffect` | |
| Deck / Draw / Discard / Hand | `deck` / `drawPile` / `discardPile` | array of `TechniqueId` |
| Reroll | `rerollsLeft` | |
| Thinning | `thinningUsed` | per chapter |
| The 85% Rule (mekanik submit TA) | `clutchSubmit` | ≠ kartu `TEK_06` yang bernama sama |
| Latensi Keputusan / Waktu Pikir | `decisionTimeMs` | milidetik per aksi pemain |
| Timestamp Mulai Aksi | `decisionStartedAt` | `Date.now()` saat babak/aksi dimulai |

## 3. Union Types (nilai verbatim dari sheet)

```ts
type Phase = 'Pagi' | 'Siang' | 'Sore' | 'Malam'
type TimeRequirement = Phase | 'Bebas'
type Rarity = 'Sangat Rendah' | 'Rendah' | 'Sedang' | 'Tinggi'
type CardTier = 'Biasa' | 'Langka' | 'Epik' | 'Paripurna'
type TaskScale = 'Kecil' | 'Sedang' | 'Besar' | 'Tugas Akhir'
type TaskStatus = 'ACTIVE' | 'COMPLETED' | 'DROPPED'
type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'E'
type TierRank = 'S' | 'A' | 'B' | 'C' | 'F'
type EndingCategory = 'Victory' | 'Defeat'
type ConditionType = 'Buff' | 'Debuff' | 'Mekanik Khusus'
type AmbiencePreset = 'Lo-Fi Cozy Study' | 'Kafe Kampus Ramai' | 'Hujan & Perpustakaan' | 'Hening Malam Kamar Kos'
type ProcrastinationArchetypeId = 'ARCH_STRATEGIC' | 'ARCH_HESITANT' | 'ARCH_DEADLINER' | 'ARCH_SWAPPER'
type AnnaPose = 'default' | 'menyapa' | 'semangat' | 'kaget' | 'kaget_lucu' | 'menjelaskan' | 'berpikir' | 'marah' | 'marah_serius' | 'malu' | 'ketawa' | 'percaya_diri' | 'ngantuk'
```

Tipe Evaluasi & Telemetri (`src/data/types.ts`):
`Maps15DimensionScore` · `Maps15DimensionKey` · `Maps15RegulationLabel` · `Maps15IndicatorRatios` · `Maps15Evaluation` · `DecisionLatencyMetrics` · `ProcrastinationArchetype` · `TrainingSessionState` · `RunCommitmentPlan` · `TrainingRunBackup` · `AchievementId` · `AchievementTier` · `AchievementCategory` · `AchievementType` · `AchievementTrigger` · `AchievementData`

`ConditionKey` (sheet Kondisi tidak punya ID → key kode terkunci):
`theZone` · `adrenalineRush` · `calmNoon` · `taskFreeze` · `chronicBurnout` · `sleepDebt` · `mentalBurden` · `highStress` · `absencePanic` · `clutchSubmit` · `priorityEffect` · `overCapMastery`

`GameState` (verbatim dari sheet Mekanik_Game):
`STATE_MAIN_MENU` · `STATE_CHAR_SELECT` · `STATE_SEMESTER_INIT` · `STATE_CYCLE_START` · `STATE_PHASE_DRAW` · `STATE_HAND_REROLL` · `STATE_ACTION_SELECT` · `STATE_ACTION_RESOLVE` · `STATE_CAMPUS_EVENT` · `STATE_TASK_EVAL` · `STATE_MENTAL_CHECK` · `STATE_PHASE_ADVANCE` · `STATE_CHAPTER_TRANSITION` · `STATE_FINALE_CLIMAX` · `STATE_EVALUATION_IPK` · `STATE_RUN_COMPLETE` · `STATE_GAME_OVER`

## 4. Konstanta (`src/data/constants.ts`, SCREAMING_SNAKE_CASE)

| Konstanta | Nilai | Sumber |
|---|---|---|
| `TOTAL_CYCLES` | 16 | Mekanik_Game |
| `CYCLES_PER_CHAPTER` | 4 | Mekanik_Game |
| `PHASES` | `['Pagi','Siang','Sore','Malam'] as const` | Mekanik_Game |
| `STAT_MIN` / `STAT_MAX` | 0 / 10 | Energi, Joy, Stres |
| `UNDERSTANDING_CAP` | 120 | Shared Course Pool |
| `STARTER_DECK_SIZE` | 7 | Siklus Deckbuilding |
| `HAND_SIZE` | 3 | Siklus Deckbuilding |
| `REROLLS_PER_CYCLE` | 2 | Kuota Reroll |
| `DRAFT_OPTION_COUNT` | 3 | PG-05 |
| `THINNING_PER_CHAPTER` | 1 | PG-06 |
| `MENTAL_BURDEN_BY_SCALE` | `{ Kecil:1, Sedang:2, Besar:3, 'Tugas Akhir':4 }` | Beban Mental |
| `MENTAL_BURDEN_THRESHOLD` | 6 | Beban Mental |
| `HIGH_STRESS_THRESHOLD` | 8 | Ambang Stres |
| `CLUTCH_SUBMIT_THRESHOLD` | 85 | The 85% Rule |
| `ABSENCE_TOLERANCE` | 1 | Bolos ≥ 2 → `END_09` |
| `BURNOUT_STREAK` | 3 | Stres ≥ 10 tiga babak → `END_07` |
| `APATHY_STREAK` | 4 | Joy = 0 empat babak → `END_08` |
| `ARCHIVE_RECENT_LIMIT` | 15 | Kuota log arsip terbaru |
| `ARCHIVE_PINNED_LIMIT` | 5 | Kuota run disematkan |
| `HAND_SIZE_CAP` | 5 | Batas atas ukuran tangan kartu V2 |
| `EARLY_COMPLETION_PHASE_BONUS` | 250 | Bonus skor per sisa babak saat selesai lebih awal |
| `OPTIONAL_TASK_COMPLETION_SCORE_BONUS` | 250 | Bonus skor per tugas opsional tuntas |
| `CANONICAL_CURRICULUM_SCORE_CAP` | 8000 | Skor kanonik ketuntasan 100% kurikulum tugas wajib |
| `CANONICAL_ACTIVE_COURSES` | 4 | Jumlah mata kuliah aktif kanonik untuk normalisasi skor |

Angka lain (peluang event, bobot grade, efek kartu) dibaca dari JSON sheet — **jangan diketik ulang**.

## 5. Fungsi Engine Kanonik (cek dulu sebelum membuat fungsi serupa)

`clampStat` · `getChapter` · `calcMentalBurden` · `calcProgressPercent` · `canClutchSubmitTask` · `drawHand` · `rerollHand` · `reshuffleDiscard` · `sanitizeDeckPiles` · `canThinTechnique` · `isCharacterExclusiveTechnique` · `getCardLockBadges` · `calcEffectiveCardStats` · `calcEffectiveCardEnergy` · `getStatColor` · `applyTechnique` · `applyRest` · `rollCampusEvent` · `rollGrade` · `calcGpa` · `evaluateCourseGradesAndGpa` · `calcFinalScore` · `reconcileArchiveRunScore` · `resolveEnding` · `evaluateMaps15` · `pruneArchiveRuns` · `toggleArchivePin` · `calcRunActionTiming` · `generateTelemetryCode` · `parseTrainingActivationCode` · `encodeRun1BackupCode` · `decodeRun1BackupCode` · `createRng` · `getNextEligibleArrivalTask` · `resolvePrologueStoryId` · `resolveChapterTransitionStoryId` · `synthesizePiaReagents` · `rollDevilEffect` · `isNindyaScaleLocked` · `calcRasheedSplashProgress` · `checkRasheedAiCrash` · `calcRasheedAiCappedProgress` · `clampCourseUnderstanding` · `isRasheedEventImmune` · `getSkippedPhasesBetween` · `resolveCardEffects` · `resolvePhaseHand` · `calcHandSize` · `getHandLock` · `isNonCyclingCard` · `calcHandFallacyModifiers` · `isFallacyCard` · `getFallacyCard` · `addFallacyToDeck` · `evaluateNightFallacyInflow` · `evaluateRuntimeAchievements` · `evaluateRunEndAchievements` · `reconcileRetroactiveAchievements`

**Nilai turunan tidak pernah disimpan di store**: `chapter`, `mentalBurden`, `gpa`, `progressPercent` → selalu dihitung lewat fungsi di atas.

## 6. File & Komponen

| PG | File (`src/screens/`) |
|---|---|
| PG-01 | `MainMenuScreen.tsx` |
| PG-02 | `CharacterSelectScreen.tsx` |
| PG-02B | `CharacterBriefingScreen.tsx` |
| PG-03 | `GameplayScreen.tsx` |
| PG-04 | `AcademicSidebar.tsx` |
| PG-05 | `CardDraftModal.tsx` |
| PG-06 | `DeckThinningModal.tsx` |
| PG-07 | `CampusEventModal.tsx` |
| PG-08 | `LectureBanner.tsx` |
| PG-09 | `AudioSettingsModal.tsx` |
| PG-10 | `PauseMenu.tsx` |
| PG-11 | `EndingScreen.tsx` |

Komponen UI & Modal Mekanik (`src/components/` & `FigmaCardView`):
`GlassPanel` · `CrystalBackdrop` · `ConditionTray` · `CardLockBadges` · `DeckViewerModal` · `TechniqueCatalogView` · `TechniqueChoiceModal` · `RealWorldDetailModal` · `ActionLogModal` · `ArchiveGalleryModal` · `ArchiveRunDetailModal` · `ArchiveRunActionLog` · `MapsReflectionPanel` · `MapsCommitmentPage3` · `CampusBulletinModal` · `GameplayTopBar` · `GameplayBottomControls` · `PinnedTasksDocket` · `CardFan` · `CardInspectorPanel` · `FigmaCardView` · `StatGauge` · `TaskSidebarItem` · `GameplayModals` · `RestOutcomeModal` · `QuickRestModal` · `TurnInModal` · `TaskArrivalModal` · `TaskReadyPopup` · `PinReplaceModal` · `TutorialGuide` · `TutorialModal` · `StoryDialoguePlayer` · `PiaReagentModal` · `CourtModal` · `SudokuDebugModal` · `LecturerAssistanceModal` · `CriticalConditionNoticeModal` · tipe `GlassShape` · `CardLockBadge` · `CardLockKind`

Konvensi: komponen `PascalCase.tsx`; engine `camelCase.ts`; store `useXxxStore.ts`; boolean diawali `is`/`has`/`can`; handler `onXxx` (props) / `handleXxx` (lokal).

Settings (`useSettingsStore`): `masterVolume` (0.8) · `bgmVolume` (0.75) · `sfxVolume` (0.85) · `isMuted` (false) · `ambiencePreset` ('Lo-Fi Cozy Study') · `isFocusDucking` (true).

## 7. Audiens Pelatihan & Kebijakan Teks Ramah Non-Gamer

- **Target Audiens Utama**: Mahasiswa dan pemuda usia **17–25 tahun** dalam konteks pelatihan/intervensi psikologi penanganan prokrastinasi akademik.
- **Profil Karakteristik**: Mayoritas **bukan gamer (non-gamer)**, dengan proporsi signifikan perempuan yang tidak terbiasa dengan mekanik roguelike/deckbuilding.
- **Hukum Penamaan Teks Pemain (In-Game Copywriting)**:
  1. **Larangan Mutlak Simbol Kode di Seluruh UI Pemain**: Dilarang keras menampilkan kode/ID sistem internal apa pun (`TEK_nn`, `FAL_nn`, `CHR-nn`, `END_nn`, `TSK-cctt`, `ACH_nn`, `IST_nn`, `ACT_nn`, `EVT_nn`), baik secara telanjang maupun di dalam tanda kurung seperti `(TEK_15)`, `(CHR-01)`, `(FAL_01)`, `ID: ACH_001` pada seluruh teks yang dapat dilihat pemain (nama kartu, deskripsi kartu fisik, piagam capaian/achievement, dialog balon, narasi cerita, pop-up, tooltip, dan footer inspektor). Selalu gunakan nama asli kartu/karakter/fitur yang ramah awam secara langsung (contoh: tuliskan "Metode Feynman" bukan "Metode Feynman (TEK_15)", tuliskan "Raden" bukan "Raden (CHR-01)", tuliskan "Ad Hominem" bukan "Ad Hominem (FAL_01)").
  2. **Larangan Kata "Ending" di Narasi**: Di dalam gameplay, dialog, epilog, kondisi, dan kartu, dilarang menyebut kata "Ending". Gunakan narasi peristiwa nyata ("Drop Out karena Burnout", "Patah Semangat", "Dikeluarkan karena Presensi", "Lulus Cum Laude").
  3. **Penamaan di Galeri Capaian (Ending Gallery)**: Hanya di layar Galeri / Ensiklopedia kata "Ending" diizinkan sebagai arsip pencapaian, dan **wajib** menggunakan format ramah awam: **`Ending 1`**, **`Ending 2`**, s.d. **`Ending 10`** (bukan `END_01`).
  4. **Pembersihan Jargon Teknis**:
     - `Dossier` → `Laci Tugas` / `Laci Tugas & Lembar Akademik`
     - `Reroll` → `Cari Ide Lain [R]`
     - `Rehat Cepat` → `Istirahat Sejenak`
     - `+ PIN TUGAS` / `+ PIN KE MEJA` → `+ AMBIL TUGAS` / `+ TARUH DI MEJA`
     - `LEPAS PIN` → `Kembalikan ke Laci`
     - `Turn-In / Kumpulkan Tugas` → `Kumpulkan Sekarang!`
     - `The 85% Clutch Rule` → `Aturan 85% (Kumpul Nekat)`
     - `Drafting Kartu` → `Pilih Ide Belajar Baru`
     - `Deck Thinning` → `Rapikan Catatan Belajar`
     - `Buff & Debuff` → `Kondisi Positif & Beban Pikiran`
     - `Tingkat Kartu (Tier)`: `Biasa` (Tinggi), `Langka` (Sedang), `Epik` (Rendah), `Paripurna` (Sangat Rendah / Eksklusif)
  5. **Tiga Stat Vitalitas Kanonik (Terkunci)**: `Energi`, `Joy`, dan `Stres` **TIDAK BOLEH DIGANTI**.
  6. **Nama 12 Karakter (Terkunci)**:
     - **Reguler (`CHR-01`–`CHR-06`)**: `Raden`, `Nirmala`, `Celyn`, `Fabian`, `Divan`, `Sheva`
     - **Expert (`CHR-07`–`CHR-12`)**: `Bhumi`, `Mahika`, `Rendra`, `Rasheed`, `Nindya`, `Pia`
     - Seluruh nama di atas **TIDAK BOLEH DIGANTI**.
  7. **Panggilan / Sapaan Akrab Karakter (Terkunci)**:
     - `Raden`: `Den` (atau `Mas Den` oleh adiknya Rangga)
     - `Nirmala`: `Nir`
     - `Celyn`: `Cel`
     - `Divan`: `Van` (atau `Bang Van` oleh Rasheed)
     - `Fabian`: `Fab`
     - `Sheva`: `Shev` (atau `Kak Shev` oleh Pia)
     - `Rendra`: `Ren`
     - `Mahika`: `Ka` / `Ika`
     - `Bhumi`: `Mi` / `Mub` / `Imub` (panggilan lucu)
     - `Rasheed`: `Sheed` / `Shid`
     - `Pia`: `Ia` / `Ya`
     - `Nindya`: `Nin` / `Dy`
  8. **Nama Kartu (Terkunci)**: Tetap memakai nama utama bahasa Inggris asli (`Pomodoro Technique`, `Task Chunking`, dll.) tanpa dwibahasa.
  9. **Protokol Copywriting Kartu Fisik vs Card Inspector Panel (Wajib)**:
     - **Teks Kartu Fisik (`description`)**: Wajib **maksimal 1 kalimat** ringkas berbahasa Indonesia santai khas mahasiswa yang menggambarkan tindakan/aktivitas nyata ("Menggambar diagram pohon warna-warni di kertas gambar lebar untuk melihat bagaimana satu bab kuliah terhubung dengan bab lainnya").
     - **Larangan Rumus di Kartu Fisik**: Dilarang keras menuliskan formula matematika, aljabar, atau rincian mekanik teknis di bodi kartu fisik (mis. dilarang menuliskan `+15% Poin`, `2x Lipat`, `Jika tenggat <= 8 babak`, dll.).
     - **Wadah Efek & Rumus Khusus**: Rincian formula, syarat pemicu, durasi babak, dan efek khusus kartu HANYA boleh dicantumkan pada panel pendamping **`CardInspectorPanel`** (`specialEffect`).
     - **WYSIWYG 5-Stat Dinamis**: Kelima angka pada kartu fisik (Energi, Joy, Stres, Pemahaman, Progres) dihitung secara deterministik dan reaktif oleh engine (`calcEffectiveCardStats`) berdasarkan tugas yang sedang dipilih pemain di meja (`selectedTaskId`). Pemain langsung melihat hasil akhir yang akan diterima tanpa perlu menghitung persentase di kepala.
