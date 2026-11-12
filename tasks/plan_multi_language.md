# Jadwal-In! — Master Execution Plan: Multi-Language V2 (tasks/plan_multi_language.md)

**Spesifikasi Acuan:** `docs/SPEC_MULTI_LANGUAGE.md` (Audited V2)  
**Arsitektur:** Pure TS Engine (`src/engine/i18n.ts`) + ID-Based Data Overlay (`src/data/locales/`) + Zustand Persist (`useSettingsStore.ts`)  
**Batas Baris:** Maksimal 1.000 baris per file produksi (`.ts`/`.tsx`/`.css`) — **TANPA barrel file `index.ts`**  
**Target Bahasa (6 Locales):** `id` (Base), `en` (Standard/Formal), `en-slang` (Campus Slang "Ey yo!"), `zh` (Simplified Chinese), `ja` (Japanese), `es-MX` (Mexican Spanish)

---

## Peta Alur & Isolasi State vs Display

```mermaid
flowchart LR
    subgraph StateLayer ["Lapisan State & Engine (IMMUTABLE IDs)"]
        S1["ActiveRunState (jadwalin-run)"]
        S2["IDs: TEK_01, TSK-0101, CHR-01, ACH_001"]
        S3["Keys: Phase ('Pagi'), Scale ('Kecil'), CourseName"]
        S4["Telemetry: researchSync.ts (Kanonik ID)"]
    end

    subgraph I18nLayer ["Lapisan Lokalisasi (src/engine/i18n.ts)"]
        L1["useSettingsStore.locale ('id'|'en'|'en-slang'|'zh'|'ja'|'es-MX')"]
        L2["t(key, params) -> UI & Engine Dynamic Copy"]
        L3["localizeEntity(entity, locale) -> ID Overlay Merge"]
        L4["loadStoryLocale(locale) -> Lazy VN Chunks"]
    end

    subgraph ViewLayer ["Lapisan Presentasi (Screens & Components)"]
        V1["12 Screens + 45 Components"]
        V2["FigmaCardView (1-Sentence Rule)"]
        V3["StoryDialoguePlayer & Driver.js Tutorial"]
    end

    StateLayer --> I18nLayer --> ViewLayer
```

---

## Rincian 7 Vertical Slices (Self-Contained & Dependency-Ordered)

### Slice 1: Core i18n Engine, Store Persist & Language Switcher UI
- **File yang Dibuat/Diubah**:
  - Buat `src/data/locales/types.ts`: Definisi `SupportedLocale = 'id' | 'en' | 'en-slang' | 'zh' | 'ja' | 'es-MX'` dan metadata `LOCALE_OPTIONS`.
  - Buat `src/engine/i18n.ts`: Fungsi murni `t(key, params, locale)`, `tPhase(phase, locale)`, `tScale(scale, locale)`, `tTier(tier, locale)`, `tCourse(course, locale)`, serta resolver overlay entitas (`getLocalizedTechnique`, `getLocalizedTask`, `getLocalizedRest`, `getLocalizedEvent`, `getLocalizedEnding`, `getLocalizedAchievement`, `getLocalizedCharacter`).
  - Buat `src/engine/i18n.test.ts`: Unit test Vitest untuk resolusi keypath, parameter `{{var}}`, rantai fallback (`en-slang -> en -> id -> rawKey`), dan keamanan state key.
  - Edit `src/store/useSettingsStore.ts`: Tambahkan `locale: SupportedLocale` (default `'id'`), `setLocale`, dan naikkan `version: 4` beserta fungsi `migrate`.
  - Edit `src/screens/AudioSettingsModal.tsx` & `src/screens/MainMenuScreen.tsx`: Pasang pemilih 6 bahasa bergaya kartu catatan mahasiswa.
  - Edit `src/index.css`: Tambahkan fallback font CJK (`Hiragino Sans`, `Yu Gothic UI`, `PingFang SC`, `Microsoft YaHei`, `Noto Sans CJK`) pada `--font-body` dan `--font-mono`.
- **Gerbang Verifikasi**:
  - `npx vitest run src/engine/i18n.test.ts src/store/settingsStore.test.ts` lulus 100%.

### Slice 2: Kamus UI Shell, HUD, & Seluruh Layar Utama (6 Bahasa)
- **File yang Dibuat/Diubah**:
  - Buat `src/data/locales/ui_id.ts`, `ui_en.ts`, `ui_en_slang.ts`, `ui_zh.ts`, `ui_ja.ts`, `ui_es_mx.ts`.
  - Hubungkan komponen HUD & Layar:
    - `MainMenuScreen.tsx`, `CharacterSelectScreen.tsx`, `CharacterBriefingScreen.tsx`
    - `GameplayScreen.tsx`, `GameplayTopBar.tsx`, `GameplayBottomControls.tsx`, `GameplayActionBar.tsx`, `StatGauge.tsx`
    - `PinnedTasksDocket.tsx`, `TaskSidebarItem.tsx`, `TaskScaleBadge.tsx`, `LectureSlot.tsx`, `LectureBanner.tsx`
    - `AcademicSidebar.tsx`, `PauseMenu.tsx`, `AudioSettingsModal.tsx`, `InitialPreloader.tsx`
- **Aturan Ketat**:
  - Dilarang mengubah ukuran font komponen lama secara sepihak (Hukum #14).
  - Pastikan tombol utama memiliki ruang atau *text-wrapping* yang aman untuk teks `es-MX` dan `en-slang`.
- **Gerbang Verifikasi**:
  - `npm test -- --run` lulus 100% dan pergantian bahasa di Menu Utama & HUD langsung memperbarui seluruh label secara reaktif.

### Slice 3: Overlay Data Master — Kartu, Tugas, Matkul, Istirahat, Kondisi, & Event (6 Bahasa)
- **File yang Dibuat/Diubah**:
  - Buat `src/data/locales/data_en.json`, `data_en_slang.json`, `data_zh.json`, `data_ja.json`, `data_es_mx.json`.
  - Isi overlay terjemahan berdasarkan ID untuk:
    - `TEK_01`..`TEK_58` + `FAL_01`..`FAL_05` (**Wajib mematuhi Hukum #16**: `description` pada kartu fisik maksimal 1 kalimat santai bebas rumus; rumus detail hanya di `specialEffect`).
    - `teknik_realita.json` (definisi ilmiah, mekanisme kognitif, aplikasi praktis).
    - `TSK-0101`..`TSK-1208` (96+ judul tugas) & daftar nama `CourseName`.
    - `IST_01`..`IST_12` (12 istirahat) & `EVT_01`..`EVT_10` (10 event kampus beserta Opsi A & B).
    - `CHR-01`..`CHR-12` (profil karakter, trait, & 3 tab `characterBriefingData.ts`).
  - Hubungkan ke `FigmaCardView.tsx`, `CardInspectorPanel.tsx`, `RealWorldDetailModal.tsx`, `CardDraftModal.tsx`, `DeckThinningModal.tsx`, `DeckViewerModal.tsx`, `CampusEventModal.tsx`, `RestOutcomeModal.tsx`, `QuickRestModal.tsx`, `TurnInModal.tsx`, `TaskArrivalModal.tsx`, `TaskReadyPopup.tsx`, `PinReplaceModal.tsx`, `TaskTargetSelectorModal.tsx`.
- **Gerbang Verifikasi**:
  - Test otomatis memverifikasi tidak ada satupun `description` kartu di 6 bahasa yang mengandung simbol kode (`TEK_`, `CHR-`, `FAL_`) atau rumus aljabar.

### Slice 4: Engine Dynamic Strings, Pop-up Kartu V2, & Mekanik Karakter Expert (6 Bahasa)
- **File yang Dibuat/Diubah**:
  - Pindahkan string hardcoded dari file yang mendekati batas 1.000 baris (`cardEffects.ts`, `ConditionTray.tsx`, `gameTurn.ts`, `expertMechanics.ts`) ke kamus lokalisasi agar jumlah baris kode produksi menyusut dan aman di bawah 1.000 baris.
  - Lokalisasi `src/engine/techniqueChoice.ts` & `TechniqueChoiceModal.tsx` (`TEK_47`, `TEK_48`, `TEK_49`, `TEK_55`, `TEK_57`).
  - Lokalisasi seluruh baki status di `ConditionTray.tsx` (termasuk status unik 6 karakter Expert).
  - Lokalisasi 5 modal karakter Expert: `PiaReagentModal.tsx`, `CourtModal.tsx`, `SudokuDebugModal.tsx`, `LecturerAssistanceModal.tsx`, `CriticalConditionNoticeModal.tsx`.
  - Lokalisasi `ActionLogModal.tsx`, `ArchiveRunActionLog.tsx`, dan `FloatingNumbersFx.tsx`.
- **Gerbang Verifikasi**:
  - Pastikan seluruh file di `src/engine/`, `src/store/`, dan `src/components/` mematuhi batas baris dan lulus seluruh test `expertStore*.test.ts` & `cardV2Integration.test.ts`.

### Slice 5: Ending, 120 Capaian, Rapor Gaya Main, Anna & Warta Kampus (6 Bahasa)
- **File yang Dibuat/Diubah**:
  - Tambahkan terjemahan 10 Ending (`END_01`..`END_10`, diformat sebagai `Ending 1`..`Ending 10` di Galeri sesuai Hukum #13) dan 120 Capaian (`ACH_001`..`ACH_120`).
  - Lokalisasi tampilan `EndingScreen.tsx`, `AcademicTranscriptPanel.tsx`, `EndingDecisionTimingPanel.tsx`, `EndingFinalDeckPanel.tsx`, `PlayStyleCard.tsx` (`playStyle.ts` — pastikan deteksi clutch tidak bergantung string `'nekat'`), serta ringkasan regulasi diri di `ArchiveRunDetailModal.tsx` (`mapsReflection.ts`).
  - **Pengecualian Arsip Pelatihan (Hukum #17)**: `trainingCode.ts`, `researchSync.ts`, `MapsReflectionPanel.tsx`, dan `MapsCommitmentPage3.tsx` (LK-01 & LK-02) telah dicabut dari alur UI aktif & diarsipkan, sehingga tidak perlu dilokalisasi.
  - Lokalisasi `AnnaFloatingCompanion.tsx` (`annaCompanionData.ts`, `annaCompanion.ts`, dan perluas regex `renderHighlightedMessage` untuk 6 bahasa), `CampusBulletinModal.tsx` (`patchNotesData.ts` & `BulletinPage*.tsx`), serta seluruh `CatalogView` (`TechniqueCatalogView`, `RestCatalogView`, `CampusEventCatalogView`, `EndingCatalogView`, `AchievementGalleryView`, `ArchiveGalleryModal`, `ArchiveRunDetailModal`).
- **Gerbang Verifikasi**:
  - `npx vitest run src/engine/playStyle.test.ts src/engine/mapsReflection.test.ts src/engine/achievement.test.ts` lulus 100%.

### Slice 6: Tutorial Interaktif Driver.js & Narasi Cerita Visual Novel (6 Bahasa)
- **File yang Dibuat/Diubah**:
  - Lokalisasi 18 langkah `TutorialGuide.tsx`, `TutorialModal.tsx`, `TutorialChoiceModal.tsx`, `TutorialCompletionModal.tsx`, dan `GameplayHelpTour.ts` (tetap mempertahankan capturing listener Driver.js sesuai Hukum #15).
  - Buat bundle cerita lazy-loaded `src/data/locales/story_en.json`, `story_en_slang.json`, `story_zh.json`, `story_ja.json`, `story_es_mx.json` yang memetakan `Story_Id` + `Urutan_Dialog` ke `{ speaker, text }`.
  - Hubungkan `StoryDialoguePlayer.tsx` agar mengambil teks dialog sesuai `locale` aktif.
- **Gerbang Verifikasi**:
  - `npx vitest run src/components/StoryDialoguePlayer.test.tsx src/store/gameTutorial.test.ts` lulus 100%.

### Slice 7: Audit Visual Skala Laptop (~0.667x) & Final Quality Gates
- **Pemeriksaan Akhir**:
  - Verifikasi visual stage 1920×1080 pada skala ~0.667x untuk keenam bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`): bebas overflow, bebas teks terpotong, dan bebas simbol ID terlarang (`TEK_`, `CHR-`, `ACH_`, dll.).
  - Jalankan `npm test -- --run` (wajib 100% pass) dan `npm run build` (`tsc -b && vite build` wajib 0 error).
