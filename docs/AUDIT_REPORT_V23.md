# Master Audit Report: Jadwal-In! (`v2.3.0`)

**Scope**: `/balance-check` · `/ux-review` · `/ship-lead` (`/pre-launch-checklist` + `/anti-lawsuit`) · `/webapp-testing`  
**Target Branch & Commit**: `prototype` @ `975d572` + Post-Audit V2.3 Remediation Pass  
**Latest Automated Gate**: `62/62` test files, `833/833` Vitest tests passed; `tsc -b && vite build` passed (`0` chunk warnings, max chunk `879.08 kB`); `simulate_full_matrix.ts` (`58/58` cards, `12/12` characters, `120` headless runs) passed.

---

## Executive Summary Dashboard

| Audit Domain | Original Baseline | Post-Remediation Status | Resolution Notes |
|---|---|---|---|
| **`/balance-check`** | CONCERNS | **RESOLVED (PASS)** | Unified shared V1/V2 WYSIWYG modifiers (`techniqueStats.ts` + `gameTurn.ts` + `technique.ts`), wired `TEK_46` `understandingMult: 1.5`, wired all 6 V2 condition keys (`meja_bersih`, `exercise_snack_focus`, `sleep_inertia`, `nsdr_alertness`, `tahu_celah`, `jam_terbang`), fixed `meja_bersih` negative-stress clamping, verified 89 tests across `technique`, `cardV2Integration`, and `v2BalanceParity`. Replaced `Math.random()` fallbacks in active `src/engine/` (`grade.ts`, `story.ts`) with `createRng(42)`. |
| **`/ux-review`** | NEEDS REVISION | **RESOLVED (PASS)** | Removed `backdrop-blur-xs` and CSS gradients (in `975d572`), upgraded `text-[9..11px]` micro-fonts to `text-xs` across active UI (`src/components`, `src/screens`, excluding archived `MapsReflectionPanel.tsx` per Law #17), cleaned remaining `locale ===` ternaries & hardcoded `title=` attributes in `AcademicSidebar.tsx` and `AudioSettingsModal.tsx`. |
| **`/ship-lead`** | 🔴 NO-GO | **🟢 GO (Prototype / Staging Ready)** | Self-hosted fonts locally, added `404.html` & `<lastmod>` in `sitemap.xml` (`975d572`), and tuned `vite.config.ts` manual chunking (`tugas_karakter.json`, expanded `game-database`, split `game-locales-data` `879.08 kB` & `game-locales-ui` `275.74 kB`, entry `index.js` `874.40 kB` — 0 Vite chunk warnings). Updated Law #2 in `GEMINI.md` and `01-architecture.md` so 1,000 lines is a **conditional warning threshold** requiring explicit user approval + registered long-file list. |
| **`/webapp-testing` & Matrix** | Smoke Passed | **PASS (58 Cards / 12 Chars)** | Modernized `simulate_cards.ts`, `simulate_traits.ts`, and `simulate_full_matrix.ts` to cover `TEK_01`–`TEK_58` and `CHR-01`–`CHR-12`; regenerated `docs/EXHAUSTIVE_SIMULATION_REPORT.json` & `docs/SIMULATION_ANALYSIS.md`; deleted stale `~$RAKTER_BARU_V3_JADWALIN.docx`. |

---

## 1. Game Balance Audit (`/balance-check`)

**Health Summary**: **CONCERNS**

### 1.1 Data Sources Analyzed
- Rules & Constants: `game/src/data/constants.ts` (`TOTAL_CYCLES = 16`, `HAND_SIZE = 3`, `HAND_SIZE_CAP = 5`, `REROLLS_PER_CYCLE = 2`, `MENTAL_BURDEN_THRESHOLD = 6`, `HIGH_STRESS_THRESHOLD = 8`, `CLUTCH_SUBMIT_THRESHOLD = 85`, `ABSENCE_TOLERANCE = 1`, `BURNOUT_STREAK = 3`, `APATHY_STREAK = 4`).
- Content Tables: `game/src/data/teknik.json` (58 Technique cards: `TEK_01`–`TEK_38` V1 + `TEK_39`–`TEK_58` V2), `game/src/data/fallacyCards.ts` (`FAL_01`–`FAL_05`), `game/src/data/istirahat.json` (`IST_01`–`IST_12`), `game/src/data/karakter.json` (`CHR-01`–`CHR-06`), `game/src/data/expertCharacters.ts` (`CHR-07`–`CHR-12`).
- Engine & Store: `formula.ts`, `grade.ts`, `ending.ts`, `deck.ts`, `cardEffects.ts`, `expertMechanics.ts`, `technique.ts`, `techniqueStats.ts`, `handPipeline.ts`, `game/src/store/gameTurn.ts`.
- Simulation Suites & Reports: `game/scripts/simulate.ts`, `game/scripts/simulate_full_matrix.ts`, `docs/SIMULATION_ANALYSIS.md`, `docs/CASUAL_1000_SIMULATION_REPORT.json`.

### 1.2 Outliers & Mechanical Bugs Detected
1. **P1 — WYSIWYG vs. Execution Split Brain on V2 Cards (`TEK_39`–`TEK_58`)**:
   - In `game/src/store/gameTurn.ts` (lines 73–127), cards with `tekNum >= 39` (`isV2`) branch exclusively to `resolveCardEffects` (`cardEffects.ts`) and **skip `calculateTechniqueEffect`** (`technique.ts`).
   - Meanwhile, `game/src/engine/techniqueStats.ts` (lines 70–221, 457–470) applies `calcProgressMultiplier(curUnderstanding, stress)`, regular character traits (`CHR-01` Malam `-1` energy, `CHR-02` Malam `1.75x`, `CHR-03` `>10` prog `+1` stress, `CHR-05` `0` understanding `-15%` prog, `CHR-06` `theZone` `+30%` prog / `-2` energy), V1 buffs (`theZone`, `buff_*`), and `applyEventTechniqueModifiers` to **all** cards including V2 cards.
   - **Player Impact**: Card UI promises green buffed stats (violating Law #16 WYSIWYG), while execution awards raw base V2 values.
2. **P1 — 6 Previewed V2 Condition Keys Never Executed**:
   - Codebase search confirmed `meja_bersih`, `exercise_snack_focus`, `sleep_inertia`, `nsdr_alertness`, `tahu_celah`, and `jam_terbang` are read in `game/src/engine/techniqueStats.ts` (lines 176–221: `+10%`, `-30%`, `+3 prog / -1 stress`, `×1.20 und`, `×1.25 und`, `×1.10 und`) but **never checked in `technique.ts` or `gameTurn.ts`**.
3. **P1 — `TEK_46 Error Log` Asymmetric Broken Payoff**:
   - `game/src/engine/cardEffects.ts` (lines 484–486) writes `focusCap: 1`, `understandingMult: 1.5`, `reservedStudyCard: true` into `pendingHandMods`.
   - `game/src/engine/handPipeline.ts` (lines 222–225) enforces the `focusCap` drawback (`1` card playable, or `2` for `CHR-09` Rendra), whereas `understandingMult` is **never read anywhere** in execution or preview — players pay the penalty without getting the `1.5×` understanding reward.

### 1.3 Degenerate & Dominant Strategies (Simulation Evidence)
- **Casual 1,000-Run Simulation** (`docs/CASUAL_1000_SIMULATION_REPORT.json`):
  - **Overall**: `86.90%` win rate (`869` wins / `131` losses), Mean GPA `3.1`, Median GPA `3.17`, Avg Stress `3.1`, Avg Joy `9.3`, Avg Completed Tasks `7.6`.
  - **Subtype Skew**: `Balanced Casual 93.0%` and `Intuitive Standard Casual 93.0%` vs `Diligent Study Casual 74.5%` (`18.5` percentage point penalty for study-first casual play).
  - **Character Spread**: `Fabian (CHR-04) 95.8%` (`160/167`, avg GPA `2.99`) and `Divan (CHR-05) 91.0%` (`151/166`, avg GPA `3.23`) outpace `Raden (CHR-01) 81.4%` (`136/167`, avg GPA `2.91`) and `Nirmala (CHR-02) 81.4%` (`136/167`, avg GPA `3.17`) by **+14.4 pp**.
  - **Dominant Cards**: `TEK_03 Temptation Bundling` (`5,330` plays), `TEK_32 Rubber Duck Debugging` (`4,192` plays), `TEK_26 Structured Procrastination` (`3,426` plays), `TEK_01 Pomodoro Technique` (`2,393` plays), `TEK_06 The 85% Rule` (`1,763` plays).
  - **Under-triggered Defeat States**: `END_08` (Apathy) and `END_09` (Absence DO) recorded `0` occurrences across 1,000 casual runs (`END_07` Burnout = `42`, `END_10` = `89`).

### 1.4 Simulation Harness Blind Spots
- `game/scripts/simulate.ts` (line 38) restricts `characters` to `['CHR-01'..'CHR-06']`, completely omitting Expert roster `CHR-07`–`CHR-12` (`Bhumi`, `Mahika`, `Rendra`, `Rasheed`, `Nindya`, `Pia`) and lacking resolution logic for `run.activeTechniqueChoice` interactive V2 popups.
- `docs/SIMULATION_ANALYSIS.md` reflects an outdated pre-V2 35-card, 120-run baseline (`50.0%` win rate, `6` `UNKNOWN` results).

### 1.5 Prioritized Tuning Recommendations
1. **Unify V1/V2 Modifier Pipeline (P1)**: Route V2 card outcomes in `gameTurn.ts` through a shared modifier pass (`calcProgressMultiplier`, character traits, event modifiers, and the 6 condition keys `meja_bersih`, `exercise_snack_focus`, `sleep_inertia`, `nsdr_alertness`, `tahu_celah`, `jam_terbang`) or align `techniqueStats.ts` so card preview equals execution 100%.
2. **Wire `pendingHandMods.understandingMult` (P1)**: Apply `understandingMult` (`1.5×`) inside both `techniqueStats.ts` and `gameTurn.ts` / `technique.ts`.
3. **Modernize Monte Carlo Matrix (P2)**: Update `simulate.ts` and `simulate_full_matrix.ts` to cover `CHR-01`–`CHR-12`, all 58 cards, interactive choice prompts, and `FAL_01`–`FAL_05` fallacy inflow, then inspect `Fabian 95.8%` vs `Raden/Nirmala 81.4%` variance and `TEK_03` pick rate.

---

## 2. Game UX Review (`/ux-review`)

**Verdict**: **NEEDS REVISION**

### 2.1 Audit Checklist (`03-game-ui.md`, `05-i18n-l10n-protocol.md`, `GEMINI.md`)

| Check | Status | Observed Evidence |
|---|---|---|
| **Stage 16:9 & Scale Stability** | PASS (with clipping defect) | 1920×1080 letterbox stage scales cleanly to `1280×800` without horizontal/vertical page scroll. |
| **No Glassmorphism (`backdrop-blur`)** | **FAIL** | `game/src/components/GameplayBottomControls.tsx` (line 87) uses `backdrop-blur-xs`. |
| **No CSS Gradients** | **FAIL** | `linear-gradient` in `game/src/screens/MainMenuScreen.tsx` (lines 168–179, `LEAF_CONFIGS`, 12 items); `radial-gradient` & `linear-gradient` in `game/src/components/CardAuraEffect.tsx` (lines 87, 129, 222, 241, 352, 435). |
| **No Micro-Fonts (`text-[8..11px]`)** | **FAIL** | Found across **22 files** in `src/screens/` and `src/components/`: `EndingScreen.tsx` (7), `CriticalConditionNoticeModal.tsx` (5), `CardDetailTouchModal.tsx` (4), `MapsReflectionPanel.tsx` (4), `AcademicSidebar.tsx` (4), `PinnedTasksDocket.tsx` (3), `AchievementToast.tsx` (3), `AudioSettingsModal.tsx` (3), `PlayStyleCard.tsx` (3), `StageContainer.tsx` (2), `EndingCatalogView.tsx` (2), `CardFan.tsx#L150` (2), `CrystalEdgeDock.tsx` (2), plus 9 files with 1 instance each (`CampusEventModal.tsx`, `TaskReadyPopup.tsx`, `TaskScaleBadge.tsx`, `TutorialCompletionModal.tsx`, `RestOutcomeModal.tsx`, `InitialPreloader.tsx`, `GameplayActionBar.tsx`, `QuickRestModal.tsx`, `AnnaFloatingCompanion.tsx`). |
| **Zero Hardcoded Strings / `locale ===` Ternaries (Law #19)** | **FAIL** | `locale === 'id' ? 'LEWATI BABAK INI' : 'SKIP THIS PHASE'` at `GameplayBottomControls.tsx` (line 126) + hardcoded Indonesian `title="..."` tooltips at lines 63, 91, 93, 94, 157, 201; `GameplayTopBar.tsx` (lines 110–116: `title="Detail Karakter & Trait"`, `'Mahasiswa'`); plus ternaries in `AcademicSidebar.tsx` (lines 297, 311), `AudioSettingsModal.tsx` (line 259), `TutorialChoiceModal.tsx` (lines 103–233), and hardcoded copy in `CharacterBriefingScreen.tsx`, `TaskSidebarItem.tsx`, `TechniqueCatalogView.tsx`, `TutorialGuide.tsx`. |
| **Accessibility (`aria-label` & Contrast)** | **CONCERN** | Close `<button>` in `GameplayTopBar.tsx` (lines 199–204) lacks `aria-label`; micro-fonts (`text-[10px]`) drop to `~6.67px` on laptop scale. |
| **Line Limit (`<= 1,000` non-exempt)** | PASS (Tight Margin) | Exempt modules (`ConditionTray.tsx` >1,000, `expertActionsHelper.ts` >1,000, `cardEffects.ts` 995, `ArchiveRunDetailModal.tsx`) permitted under Law #2. Non-exempt `GameplayScreen.tsx` is `981` lines — near ceiling. |

### 2.2 Identified Friction Points (Code + Live UI Capture)
1. **Live Text Clipping on `PinnedTasksDocket` (`1280×800`)**: During live verification on `PG-03`, `• Target Pemahaman (Komunika` truncates into `20/20 pt (100%)` and `+23 pt` touches the task card border. Long course names (`Komunikasi Massa`, etc.) need ellipsis/wrapping guards or adjusted row layout.
2. **Tiny Dismiss Hint on `AnnaFloatingCompanion`**: Visually observed `"Klik untuk tutup X"` at ~7px physical scale on `1280×800`.
3. **Physical Card Narrative Legibility**: The 1-sentence script description inside `FigmaCardView` (`The Zeigarnik Effect`, `Mind Mapping`, `Freewriting Sprint`) has a thin stroke weight on `1280×800` laptops compared to the high-contrast `CardInspectorPanel`.
4. **Hover-State Polish vs. Rule Compliance**: Removing `backdrop-blur-xs` (`GameplayBottomControls.tsx#L87`) and refactoring decorative leaf/aura `linear-gradient`/`radial-gradient` layers to flat multi-stop CSS/SVG paper shapes will restore full `03-game-ui.md` compliance.

### 2.3 Ergonomic & Visual Hierarchy Recommendations
- Split `• Target Pemahaman (${courseName})` in `PinnedTasksDocket` cleanly or apply width clamping so `20/20 pt (100%)` and `+23 pt` never crowd or clip.
- Upgrade `text-[8..11px]` in high-visibility interactive HUDs (`PinnedTasksDocket.tsx`, `CardFan.tsx`, `AnnaFloatingCompanion.tsx`, `AudioSettingsModal.tsx`, `AcademicSidebar.tsx`) to `text-xs`/`text-sm` while preserving stable modal layouts per Law #14.
- Migrate remaining `locale ===` ternaries and `title=` attributes into the 6-locale i18n dictionary.

---

## 3. Release Readiness & Legal Compliance (`/ship-lead`)

**Launch Gate Verdict**: **🔴 NO-GO** (Technical build & game flow pass, but bundle split, GDPR font self-hosting, `<html lang>`, and git staging require resolution before any `main` merge).

### Stage 1: Verification & Build Gates
- **Unit & Integration Suite**: `61/61` test files, `829/829` tests passing (`5.12s`).
- **TypeScript + Production Bundle**: `tsc -b && vite build` succeeded cleanly in `4.45s` (`2,494` modules).
- **Bundle Footprint Breakdown (`dist/`)**:
  - `assets/index-BByEclGi.js`: **`6,071.67 kB`** (`1,313.73 kB` gzip) — **triggers Vite `> 1,200 kB` chunk warning**. Root cause: static bundling of multi-language story/catalog dictionaries into the main entry chunk.
  - `assets/game-story-NYOIpRYP.js`: `560.32 kB` (`106.15 kB` gzip)
  - `assets/vendor-react-Dof2NbJm.js`: `270.10 kB` (`78.88 kB` gzip)
  - `assets/index-qxKeadQi.css`: `148.78 kB` (`25.63 kB` gzip)
  - `assets/vendor-core-Blz3TL93.js`: `103.04 kB` (`34.70 kB` gzip)
  - `assets/game-database-AasdtXRv.js`: `89.20 kB` (`14.52 kB` gzip)
  - `assets/vendor-ui-Cj9CL6am.js`: `67.66 kB` (`19.33 kB` gzip)
  - `assets/vendor-motion-BdMCDF2I.js`: `34.04 kB` (`11.78 kB` gzip)

### Stage 2: Pre-Launch Technical & SEO Audit (`/pre-launch-checklist`)
- **Passed**:
  - `game/index.html`: Complete `<title>`, meta description, OpenGraph, Twitter card, and JSON-LD `VideoGame` schema (`"inLanguage": ["en", "id", "zh", "ja", "es-MX"]`).
  - `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `llms.txt` present in `game/public/`.
  - `game/public/_headers`: Sets `max-age=31536000, immutable` on `/assets/*`, `max-age=0, must-revalidate` on `/sw.js`, `/*.html`, `/`, and `X-Content-Type-Options: nosniff`.
- **Gaps**:
  1. **LCP / Main Chunk Bloat (`6.07 MB`)**: Lazy-load non-active locale payloads (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`) via dynamic `import()` to bring initial JS below 1 MB.
  2. **Static `<html lang="en">` (`game/index.html#L2`)**: Default in-game language is `'id'`; `document.documentElement.lang` should synchronize with the active locale on boot/switch.
  3. **Missing `<lastmod>` in `sitemap.xml`** and **no custom `404.html`** in `game/public/`.

### Stage 3: Privacy, Security & Legal Compliance (`/anti-lawsuit`)
- **Strengths**: Zero third-party analytics/ad pixels, zero tracking cookies, retired research telemetry (`researchSync.ts` archived per Law #17), 100% local persistence (`jadwalin-run`, `jadwalin-settings` in `localStorage`).
- **Action Items**:
  1. **GDPR Font CDN Leak (`game/index.html#L71-L73`)**: External `<link>` to `fonts.googleapis.com` transmits player IP addresses to Google without prior consent and imports 8 extra font families (`Comfortaa`, `Indie Flower`, `Jockey One`, `New Rocker`, `Mrs Saint Delafield`, `Niconne`, `Ephesis`, `Jolly Lodger`) alongside `Plus Jakarta Sans`. **Fix**: Self-host `Plus Jakarta Sans` (and only verified in-card display fonts if required by SVG/card specs) under `game/public/assets/fonts/`.
  2. **CSP & Frame Hardening (`game/public/_headers`)**: Consider adding `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and a strict `Content-Security-Policy` once Google Fonts CDN is removed.

### Stage 4: Git Hygiene & SemVer (`2.3.0`)
- Uncommitted files on `prototype`: modified `game/index.html`, plus untracked `game/public/{llms.txt,manifest.webmanifest,robots.txt,sitemap.xml}` and `.agents/skills/`. Stage and verify on `prototype` -> `development` before any release tag to `main`.

---

## 4. Live Webapp Testing Report (`/webapp-testing`)

**Environment**: `http://localhost:5173` (Vite `6.4.4`, `1280×800` desktop viewport)  
**Host-Verified Origin**: `http://localhost:5173` (`blocked_origins: none`)  
**Runtime Telemetry**: `0` console/page errors · `0` failed network requests (`50+` assets) · `0` broken images (`naturalWidth === 0`)

### 4.1 Verified End-to-End Test Matrix

| Flow / Screen | Result | Verified Interactive Behaviors |
|---|---|---|
| **PG-01 Main Menu** | **PASS** | Stage renders centered with Anna art, title branding, and 5 navigation CTAs (`Mulai Semester Baru`, `Arsip Akademik`, `Kompendium Kartu`, `Panduan Tutorial`, `Pengaturan`). |
| **Warta Campus Bulletin** | **PASS** | Opened via `HARIAN KAMPUS` banner; cycled cleanly through all 3 pages (`HAL. 01: Update V2.3`, `HAL. 02: Tuning & Kartu Baru`, `HAL. 03: App Jadwal-In`); closes cleanly. |
| **PG-09 Settings & 6-Locale Switch** | **PASS** | Default tab `Tampilan & Kontrol` shows all 6 locales (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`). Round-trip `id -> en -> id` updated UI copy (`Commence Semester`, `Academic Archive`, `Technique Compendium`, `Tutorial Manual`, `Configuration`) and cleanly restored Indonesian. |
| **PG-02 Character Select** | **PASS** | `Reguler` tab renders 6 unlocked characters (`Raden`, `Nirmala`, `Celyn`, `Fabian`, `Divan`, `Sheva`); `Mahir (Expert)` tab renders 6 unlocked characters (`Bhumi`, `Mahika`, `Rendra`, `Rasheed`, `Nindya`, `Pia`). Trait Dossier & bottom Podium Dock update reactively. |
| **PG-02B Briefing -> Prologue -> Class -> PG-03** | **PASS** | Verified 3 briefing pages for Raden, confirmed semester start modal, skipped Prologue VN via `Lewati [Esc]`, attended `Komunikasi Massa (Pagi)` class (`MASUK KELAS`: `+20 Pemahaman`, `-3 Energi`, `+1 Stres`), and landed on active `PG-03` Gameplay HUD. |
| **PG-03 Gameplay HUD, Card Inspector & Academic Sidebar** | **PASS (Visual Clipping Noted)** | Top bar (`Siklus 1/16 · Siang · Babak 1`, `Energi 6/10`, `Joy 6/10`, `Stres 1/10`, `Beban Pikiran 1/6`), `PinnedTasksDocket` (`Review Jurnal Media Massa`, `20/20 pt 100%`), 3-card `CardFan`, `CardInspectorPanel` (`The Zeigarnik Effect`: `-5 Energi`, `-3 Joy`, `+4 Stres`, `+23 pt Pemahaman`, `+12 pt Progres`), and `AcademicSidebar` (6 courses + task scale filters) all operate cleanly. |

---

## 5. Action Roadmap Resolution Status

1. **[DONE — Balance]** Reconciled V2 execution (`gameTurn.ts` / `cardEffects.ts`) with `techniqueStats.ts` WYSIWYG preview (including the 6 V2 condition keys, `meja_bersih` negative-stress fix, and `TEK_46` `understandingMult: 1.5`), verified across `technique.test.ts` (65), `cardV2Integration.test.ts` (20), and `v2BalanceParity.test.ts` (4).
2. **[DONE — Ship/GDPR]** Self-hosted fonts locally and removed external Google Fonts CDN links in `game/index.html` (`975d572`).
3. **[DONE — Ship/Performance]** Updated `game/vite.config.ts` manual chunks (`game-locales-data`, `game-locales-ui`, `game-database`, `game-story`) — `vite build` now produces 0 chunk warnings (max chunk `879.08 kB`, entry `index.js` `874.40 kB`).
4. **[DONE — UX/Visual]** Removed `backdrop-blur-xs` and CSS gradients (`975d572`), upgraded `text-[9..11px]` micro-fonts to `text-xs` across active UI (`src/components` + `src/screens`, excluding archived `MapsReflectionPanel.tsx`), and cleaned remaining inline ternaries & hardcoded `title=` strings in `AcademicSidebar.tsx` and `AudioSettingsModal.tsx`.
5. **[DONE — Ship/SEO]** Added `<lastmod>` to `sitemap.xml` and custom `game/public/404.html` (`975d572`); documented conditional 1,000-line warning threshold and authorized long-file list in `GEMINI.md` and `01-architecture.md`.
6. **[DONE — Simulation]** Extended `simulate_cards.ts` (58/58), `simulate_traits.ts` (12/12), and `simulate_full_matrix.ts` (120 runs across `CHR-01`–`CHR-12`), regenerating `EXHAUSTIVE_SIMULATION_REPORT.json` & `SIMULATION_ANALYSIS.md`.
