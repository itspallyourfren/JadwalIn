---
trigger: always_on
---

# 02 — Naming Glossary (Anti-Miscode)

Aturan: **identifier = English camelCase**, **nilai data = verbatim sheet**, **ID = format sheet persis**.
Strict lock berlaku untuk Format ID, Domain Identifiers, Union Types, Konstanta, & Field Store (nama domain baru wajib masuk file ini dulu). Helper lokal / sub-komponen internal boleh pakai camelCase/PascalCase standar tanpa memakai sinonim konsep domain (jangan campur `understanding`/`comprehension`/`knowledge`, atau `stress`/`stres`).

## 1. Format ID (perhatikan `-` vs `_`)
- `CharacterId`: `CHR-nn` (`CHR-01`–`06` Reguler, `CHR-07`–`12` Expert)
- `TaskId`: `TSK-cctt` (`TSK-0101`–`TSK-1208`)
- `TechniqueId`: `TEK_nn` / `FAL_nn` (`TEK_01`–`TEK_58`, `FAL_01`–`FAL_05`)
- `RestId`: `IST_nn` (`IST_01`–`IST_12`) · `ActionId`: `ACT_nn` (`ACT_01` Belajar, `ACT_02` Istirahat)
- `EventId`: `EVT_nn` · `EndingId`: `END_nn` (`END_01`–`END_10`) · `PG-nn` (dokumen UI `PG-01`–`PG-11` + `PG-02B`)
- `CourseName = string` (nama matkul verbatim, mis. `'Komunikasi Massa'`).

## 2. Domain Identifiers (Istilah Sheet → Identifier)
- Vitalitas (0–10): Energi → `energy`, Joy → `joy`, Stres → `stress`
- Akademik & Tugas: Poin Pemahaman (0–120) → `understanding`, Shared Course Pool → `courseUnderstanding` (`Record<CourseName, number>`), Progres Pengerjaan → `progress`, Target Progres → `targetProgress`, Target Pemahaman → `targetUnderstanding`, Tugas / TA → `task` / `finalProject`, Matkul / SKS → `course` / `sks`, Jadwal Kuliah → `classSchedule`, Bolos → `absenceCount`, Nilai Akhir Matkul → `courseGrades` (`Record<CourseName, Grade>`), Nilai huruf → `grade`, IPK → `gpa` *(turunan)*, `tierRank`
- Siklus & Mekanik: Babak/Phase → `phase`, Cycle (1–16) → `cycle`, Chapter (1–4, *turunan*) → `chapter`, Beban Mental (*turunan*) → `mentalBurden`, Kartu Teknik → `technique` (bukan `card` di data/engine), Istirahat → `rest`, Kondisi → `condition`, Event Kampus → `campusEvent`, Kemungkinan Muncul → `rarity`, Syarat Jam → `timeRequirement`, Efek Khusus → `specialEffect`, Deck/Draw/Discard/Hand → `deck`/`drawPile`/`discardPile` (`TechniqueId[]`), Reroll → `rerollsLeft`, Thinning per chapter → `thinningUsed`, The 85% Rule (mekanik submit TA) → `clutchSubmit` (≠ kartu `TEK_06`), Latensi Keputusan → `decisionTimeMs`, Timestamp Mulai Aksi → `decisionStartedAt`

## 3. Union Types (nilai verbatim sheet)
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
- Evaluasi & Achievement (`src/data/types.ts`): `Maps15DimensionScore` · `Maps15DimensionKey` · `Maps15RegulationLabel` · `Maps15IndicatorRatios` · `Maps15Evaluation` · `DecisionLatencyMetrics` · `ProcrastinationArchetype` · `TrainingSessionState` · `RunCommitmentPlan` · `TrainingRunBackup` · `AchievementId` · `AchievementTier` · `AchievementCategory` · `AchievementType` · `AchievementTrigger` · `AchievementData`.
- `ConditionKey`: `theZone` · `adrenalineRush` · `calmNoon` · `taskFreeze` · `chronicBurnout` · `sleepDebt` · `mentalBurden` · `highStress` · `absencePanic` · `clutchSubmit` · `priorityEffect` · `overCapMastery`.
- `GameState`: `STATE_MAIN_MENU` · `STATE_CHAR_SELECT` · `STATE_SEMESTER_INIT` · `STATE_CYCLE_START` · `STATE_PHASE_DRAW` · `STATE_HAND_REROLL` · `STATE_ACTION_SELECT` · `STATE_ACTION_RESOLVE` · `STATE_CAMPUS_EVENT` · `STATE_TASK_EVAL` · `STATE_MENTAL_CHECK` · `STATE_PHASE_ADVANCE` · `STATE_CHAPTER_TRANSITION` · `STATE_FINALE_CLIMAX` · `STATE_EVALUATION_IPK` · `STATE_RUN_COMPLETE` · `STATE_GAME_OVER`.

## 4. Konstanta (`src/data/constants.ts`)
`TOTAL_CYCLES = 16` · `CYCLES_PER_CHAPTER = 4` · `PHASES = ['Pagi','Siang','Sore','Malam'] as const` · `STAT_MIN = 0` · `STAT_MAX = 10` · `UNDERSTANDING_CAP = 120` · `STARTER_DECK_SIZE = 7` · `HAND_SIZE = 3` · `REROLLS_PER_CYCLE = 2` · `DRAFT_OPTION_COUNT = 3` · `THINNING_PER_CHAPTER = 1` · `MENTAL_BURDEN_BY_SCALE = { Kecil:1, Sedang:2, Besar:3, 'Tugas Akhir':4 }` · `MENTAL_BURDEN_THRESHOLD = 6` · `HIGH_STRESS_THRESHOLD = 8` · `CLUTCH_SUBMIT_THRESHOLD = 85` · `ABSENCE_TOLERANCE = 1` (bolos ≥2 → `END_09`) · `BURNOUT_STREAK = 3` (stres ≥10 3× → `END_07`) · `APATHY_STREAK = 4` (joy=0 4× → `END_08`) · `ARCHIVE_RECENT_LIMIT = 15` · `ARCHIVE_PINNED_LIMIT = 5` · `HAND_SIZE_CAP = 5` · `EARLY_COMPLETION_PHASE_BONUS = 250` · `OPTIONAL_TASK_COMPLETION_SCORE_BONUS = 250` · `CANONICAL_CURRICULUM_SCORE_CAP = 8000` · `CANONICAL_ACTIVE_COURSES = 4`.
Angka lain (peluang event, bobot grade, efek kartu) dibaca dari JSON sheet.

## 5. Fungsi Engine Kanonik (cek sebelum buat baru; nilai turunan tidak disimpan di store)
`clampStat` · `getChapter` · `calcMentalBurden` · `calcProgressPercent` · `canClutchSubmitTask` · `drawHand` · `rerollHand` · `reshuffleDiscard` · `sanitizeDeckPiles` · `canThinTechnique` · `isCharacterExclusiveTechnique` · `getCardLockBadges` · `calcEffectiveCardStats` · `calcEffectiveCardEnergy` · `getStatColor` · `applyTechnique` · `applyRest` · `rollCampusEvent` · `rollGrade` · `calcGpa` · `evaluateCourseGradesAndGpa` · `calcFinalScore` · `reconcileArchiveRunScore` · `resolveEnding` · `evaluateMaps15` · `pruneArchiveRuns` · `toggleArchivePin` · `calcRunActionTiming` · `generateTelemetryCode` · `parseTrainingActivationCode` · `encodeRun1BackupCode` · `decodeRun1BackupCode` · `createRng` · `getNextEligibleArrivalTask` · `resolvePrologueStoryId` · `resolveChapterTransitionStoryId` · `synthesizePiaReagents` · `rollDevilEffect` · `isNindyaScaleLocked` · `calcRasheedSplashProgress` · `checkRasheedAiCrash` · `calcRasheedAiCappedProgress` · `clampCourseUnderstanding` · `isRasheedEventImmune` · `getSkippedPhasesBetween` · `resolveCardEffects` · `resolvePhaseHand` · `calcHandSize` · `getHandLock` · `isNonCyclingCard` · `calcHandFallacyModifiers` · `isFallacyCard` · `getFallacyCard` · `addFallacyToDeck` · `evaluateNightFallacyInflow` · `evaluateRuntimeAchievements` · `evaluateRunEndAchievements` · `reconcileRetroactiveAchievements`.

## 6. Layar, Komponen & Konvensi
- **Screens (`src/screens/`)**: `PG-01` `MainMenuScreen.tsx` · `PG-02` `CharacterSelectScreen.tsx` · `PG-02B` `CharacterBriefingScreen.tsx` · `PG-03` `GameplayScreen.tsx` · `PG-04` `AcademicSidebar.tsx` · `PG-05` `CardDraftModal.tsx` · `PG-06` `DeckThinningModal.tsx` · `PG-07` `CampusEventModal.tsx` · `PG-08` `LectureBanner.tsx` · `PG-09` `AudioSettingsModal.tsx` · `PG-10` `PauseMenu.tsx` · `PG-11` `EndingScreen.tsx`.
- **Komponen (`src/components/` + `FigmaCardView`)**: `GlassPanel` · `CrystalBackdrop` · `ConditionTray` · `CardLockBadges` · `DeckViewerModal` · `TechniqueCatalogView` · `TechniqueChoiceModal` · `RealWorldDetailModal` · `ActionLogModal` · `ArchiveGalleryModal` · `ArchiveRunDetailModal` · `ArchiveRunActionLog` · `MapsReflectionPanel` · `MapsCommitmentPage3` · `CampusBulletinModal` · `GameplayTopBar` · `GameplayBottomControls` · `PinnedTasksDocket` · `CardFan` · `CardInspectorPanel` · `FigmaCardView` · `StatGauge` · `TaskSidebarItem` · `GameplayModals` · `RestOutcomeModal` · `QuickRestModal` · `TurnInModal` · `TaskArrivalModal` · `TaskReadyPopup` · `PinReplaceModal` · `TutorialGuide` · `TutorialModal` · `StoryDialoguePlayer` · `PiaReagentModal` · `CourtModal` · `SudokuDebugModal` · `LecturerAssistanceModal` · `CriticalConditionNoticeModal` · tipe `GlassShape`, `CardLockBadge`, `CardLockKind`.
- **Konvensi**: komponen `PascalCase.tsx`; engine `camelCase.ts`; store `useXxxStore.ts`; boolean `is`/`has`/`can`; handler `onXxx` (props) / `handleXxx` (lokal). `useSettingsStore`: `masterVolume` (0.8), `bgmVolume` (0.75), `sfxVolume` (0.85), `isMuted` (false), `ambiencePreset` (`'Lo-Fi Cozy Study'`), `isFocusDucking` (true).

## 7. Copywriting Ramah Non-Gamer (Terkunci)
- **Bebas Kode & "Ending"**: Dilarang kode internal (`TEK_nn`, `FAL_nn`, `CHR-nn`, `END_nn`, `TSK-cctt`, `ACH_nn`, `IST_nn`, `ACT_nn`, `EVT_nn`) di UI pemain. Dilarang kata "Ending" di narasi/dialog (pakai peristiwa nyata); di Galeri wajib **`Ending 1`** s.d. **`Ending 10`**.
- **Padanan Istilah**: `Dossier` → `Laci Tugas & Lembar Akademik`; `Reroll` → `Cari Ide Lain [R]`; `Rehat Cepat` → `Istirahat Sejenak`; `+ PIN TUGAS/MEJA` → `+ AMBIL TUGAS` / `+ TARUH DI MEJA`; `LEPAS PIN` → `Kembalikan ke Laci`; `Turn-In` → `Kumpulkan Sekarang!`; `The 85% Clutch Rule` → `Aturan 85% (Kumpul Nekat)`; `Drafting Kartu` → `Pilih Ide Belajar Baru`; `Deck Thinning` → `Rapikan Catatan Belajar`; `Buff & Debuff` → `Kondisi Positif & Beban Pikiran`; Tier: `Biasa` (Tinggi), `Langka` (Sedang), `Epik` (Rendah), `Paripurna` (Sangat Rendah / Eksklusif).
- **Stat, Karakter & Kartu**: `Energi`, `Joy`, `Stres` tidak boleh diganti. Nama kartu pakai bahasa Inggris asli tanpa dwibahasa. Deskripsi kartu fisik maks **1 kalimat** aktivitas nyata bebas rumus; formula hanya di `CardInspectorPanel` (`specialEffect`), dan 5-stat wajib WYSIWYG (`calcEffectiveCardStats`).
  - **Reguler (`CHR-01`–`06`)**: `Raden` (`Den`/`Mas Den`), `Nirmala` (`Nir`), `Celyn` (`Cel`), `Fabian` (`Fab`), `Divan` (`Van`/`Bang Van`), `Sheva` (`Shev`/`Kak Shev`).
  - **Expert (`CHR-07`–`12`)**: `Bhumi` (`Mi`/`Mub`/`Imub`), `Mahika` (`Ka`/`Ika`), `Rendra` (`Ren`), `Rasheed` (`Sheed`/`Shid`), `Nindya` (`Nin`/`Dy`), `Pia` (`Ia`/`Ya`).
