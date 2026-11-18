---
trigger: always_on
---

# 05 — Protokol Multi-Bahasa (i18n) & L10n

## 1. Arsitektur & Batas File
- **State Kanonik vs Presentasi**: Seluruh state internal (`Phase`, `TaskScale`, `CourseName`, ID `TEK_nn`/`FAL_nn`/`CHR-nn`/`TSK-cctt`/`IST_nn`/`EVT_nn`/`END_nn`/`ACH_nnn`, string log dasar di `gameTurn.ts`/`cardEffects.ts`) **tetap Bahasa Indonesia/Sheet** agar save-state (`jadwalin-run`) aman saat ganti bahasa. Translasi murni di layer tampilan (`src/engine/i18n.ts`, `src/engine/i18nActionLog.ts`).
- **6 Locale Aktif (`LocaleId` di `src/data/locales/types.ts`)**: `'id'` (sumber kebenaran), `'en'`, `'en-slang'`, `'zh'`, `'ja'`, `'es-MX'`.
- **Hukum #2**: Simpan kamus besar di `src/data/locales/`, bukan menumpuk di `i18n.ts` / `i18nActionLog.ts`.

## 2. Hard Guardrails
1. **Dilarang Hardcode / Ternary Bahasa di UI**: Tidak boleh teks UI statis atau `locale === 'id' ? ... : ...` di `src/screens/` & `src/components/`. Selalu gunakan `t('section.key', params, locale)` atau helper (`tPhase`, `tCourse`, `tScale`, `tTier`, `localizeTechnique`, `localizeRest`, `localizeTask`, `formatActionLogEffect`).
2. **Pop-up, Log, & Float Badge**: String dinamis baru di `engine/`/`store/` untuk `FloatingNumbersFx`, `ActionLogEntry`, `RestOutcomeModal.specialEffects`, `ConditionTray`, atau `CampusEventModal` wajib diterjemahkan di `i18nActionLog.ts` / `*ConditionLocales.ts`; modal hasil (`RestOutcomeModal`, `ActionLogModal`) wajib lewat `formatActionLogEffect(eff, locale)`.
3. **Kartu (`Hukum #13 & #16`)**: Nama Teknik & Fallacy pakai **nama Inggris kanonik** di semua bahasa (tanpa terjemahan kurung/embel eksklusif). `description` di `FigmaCardView` maks **1 kalimat bebas rumus** di 6 bahasa (detail hanya di `specialEffect`).
4. **Driver.js (`Hukum #15`)**: Jangan hapus/ubah `id` target (`#tutorial-turnin-button`, `#tutorial-execute-button`, `#tutorial-rest-outcome-card`, `#tutorial-confirm-turnin`, `#tutorial-card-TEK_01`, dll.) atau `pointer-events-auto`.
5. **Pensiun Modul Pelatihan (`Hukum #17`)**: `trainingCode.ts`, `researchSync.ts`, LK-01/LK-02, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx` dikecualikan dari lokalisasi.

## 3. SOP Konten Baru & L10n
- **UI/Modal Baru**: Tambah key di `src/data/locales/ui_id.ts` → sinkron ke `ui_en.ts`, `ui_en_slang.ts`, `ui_zh.ts`, `ui_ja.ts`, `ui_es_mx.ts` → pakai `t(...)`.
- **Kartu Baru (`TEK_nn`/`FAL_nn`)**: Master di `teknik.json` / `fallacyCards.ts` → overlay 5 file `data_<locale>.json` (`description`, `specialEffect`, `choice`) → real-world di `teknik_realita.json` + 4 file `real_world_{en,es,ja,zh}.json` → pola log/badge di `i18nActionLog.ts` + uji di `i18nAudit.test.ts`.
- **Karakter Baru (`CHR-nn`)**: Master (`karakter.json`/`expertCharacters.ts`, `tugas_karakter.json`, `characterBriefingData.ts`, `storyDialogue*.json`) → 5 file `data_<locale>.json` → kondisi di `*ConditionLocales.ts` → efek di `i18nActionLog.ts` → VN di `story_dialogues.json`.
- **Lainnya**: Kondisi → `*ConditionLocales.ts` · Event/Ending/Achievement → `data_<locale>.json` (+ `achievementCategories.ts` / `i18nActionLog.ts`) · Istirahat → `data_<locale>.json` + `REST_EFFECT_TRANSLATIONS` (`i18nActionLog.ts`) · Warta → `.agents/rules/04-warta-update-notes.md` (6 file `warta_*.ts`).
- **Menambah Bahasa ke-7+**: Tambah ke `LocaleId` (`types.ts`), daftar di `i18n.ts`, `AudioSettingsModal.tsx`, `MainMenuScreen.tsx`; lengkapi `ui_<loc>.ts`, `warta_<loc>.ts`, `data_<loc>.json`, `real_world_<loc>.json`, `story_dialogues.json`, `*ConditionLocales.ts`, `achievementCategories.ts`, `tutorialGuideData.ts`, seluruh `pick()` di `i18nActionLog.ts`, regex stat di `AnnaFloatingCompanion.tsx`, & `ALL_LOCALES` di `i18nAudit.test.ts`.
- **Layout & Register Budaya**: Antisipasi ekspansi teks `es-MX`/`en` (+20–40%, hindari `truncate` pada deskripsi penting, uji skala ~0.667x); pertahankan fallback font CJK & hindari `tracking-widest` pada `zh`/`ja`. Konsisten istilah stat per locale:
  - `id`: Energi / Joy / Stres / Pemahaman / Progres
  - `en`: Energy / Joy / Stress / Understanding / Progress
  - `en-slang`: Stamina / Vibe / Panic / Brain Juice / Grind Meter
  - `zh`: 体力 / 愉悦 / 压力 / 理解度 / 进度
  - `ja`: 体力 / メンタル / ストレス / 理解度 / 進捗
  - `es-MX`: Pilas / Ánimo / Estrés / Entendimiento / Avance

## 4. Verifikasi Wajib (DoD i18n)
`cd game; npm test -- --run` (termasuk `i18n.test.ts` & `i18nAudit.test.ts`) dan `cd game; npm run build` (`tsc -b && vite build`).
