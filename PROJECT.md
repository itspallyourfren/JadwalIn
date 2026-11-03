# Project: Jadwal-In! — Expert Characters (CHR-07..12) & Expert Test Room

## Architecture
- **Framework & Stack**: Vite + React + TypeScript + Tailwind CSS + Framer Motion + Zustand (persist)
- **Design Aesthetic**: School Utility & Student Notebook (Flat solid paper `#FAF6EE`, `#F5EFE6`, `#F4EBE1`, dark coffee scrim `#3D2614`, zero CSS gradients, zero backdrop-blur, zero neobrutalism, Plus Jakarta Sans font).
- **Core Principle**: Pure deterministic logic in `game/src/engine/` (seeded PRNG from `rng.ts`, zero React/DOM/Zustand), granular store delegation in `game/src/store/` with modular helper `expertActionsHelper.ts` to respect the strict 750-line file ceiling (Ponytail YAGNI).
- **Data Flow**: `data/` -> `engine/` -> `store/` -> `screens/` & `components/`.

## Code Layout
- `game/src/data/`:
  - `types.ts`: Extended types (`ActiveRunState`, `CharacterId`, `TechniqueId`, `ActiveModalType`, etc.)
  - `constants.ts`: Expert character constants and thresholds
  - `expertCharacters.ts`: Updated metadata and active roster definitions
  - `karakter.json`, `teknik.json`, `jadwal_kuliah.json`, `tugas_karakter.json`, `kondisi.json`: Master JSON files containing 6 characters, 3 exclusive cards, 36 schedules, 129 tasks, 14 conditions
- `game/src/engine/`:
  - `expertMechanics.ts`: Pure deterministic functions for all 6 character mechanics
  - `expertMechanics.test.ts`: 100% deterministic Vitest test suite
  - `deck.ts`, `formula.ts`: Adapted for 200 Understanding cap, special card draws
- `game/src/store/`:
  - `useGameStore.ts`: Store state definitions (< 725 lines)
  - `expertActionsHelper.ts`: Action implementations for expert mechanics
  - `gameInit.ts`, `gameTurn.ts`: Turn cycle lifecycle integration
- `game/src/components/`:
  - `CriticalConditionNoticeModal.tsx`: Memo-styled notice for 5 critical states
  - `SudokuDebugModal.tsx`: 6x6 Sudoku debug mini-game with 3x hints
  - `PiaReagentModal.tsx`: Chapter reagent synthesis modal (10 reactions)
  - `CourtModal.tsx`: Night trial interface (5 disguised cards, 7 Tarot variants)
  - `LecturerAssistanceModal.tsx`: Nindya's drafting sheet ACC vs Coret Merah desk
  - `PinnedTasksDocket.tsx`: Rasheed's 2-slot docket support
  - `GameplayModals.tsx`: Modal router for in-game modals
- `game/src/screens/`:
  - `ExpertTestRoomScreen.tsx`: Lab screen for interactive verification
  - `MainMenuScreen.tsx`: Navigation button to Expert Test Room (< 730 lines)
  - `CharacterSelectScreen.tsx`: Training session gating & expert roster unlock (< 730 lines)

---

## Feature Inventory

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Character Registration CHR-07..12 | Register Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia in data layer | M1 | SPEC §2 |
| 2 | Exclusive Technique Cards TEK_36..38 | Register Adapt, Revival, The Devil Himself with transparent catalog copy | M1 | SPEC §4,5,6 |
| 3 | 36 Lecture Schedules | 6 courses/char, playable vs story-through, vitality/understanding impacts | M1 | SPEC §4..9 |
| 4 | 129 Staged Character Tasks | TSK-0701 to TSK-1221 with course bindings, prerequisites, AI tags | M1 | SPEC §4..9 |
| 5 | Condition Definitions | Overwhelmed, Code Blue, Studio Charrette, Carpe Diem, Judgement, etc. | M1 | SPEC §4..9 |
| 6 | ActiveRunState Store Types | Extend store types for expert variables without breaking persist | M1 | SPEC §3 |
| 7 | Training Session Gating | Lock CHR-07..12 in CharacterSelectScreen when trainingSessionState.isActive | M1 | SPEC §1 |
| 8 | Bhumi Adapt Stress Gacha | Deterministic 1:1, 1:2, 1:3, 1:6 gacha based on seeded PRNG | M2 | SPEC §4.1 |
| 9 | Bhumi Energy Reserve | Hierarchical consumption of energyReserve before normal Energy | M2 | SPEC §4.2 |
| 10 | Bhumi Conscious & Subconscious | +15% Understanding / +20% all buffs based on post-Adapt stress | M2 | SPEC §4.3 |
| 11 | Bhumi Overwhelmed State | 2-cycle debuff (E max 4, J max 1, S min 6, -50% stats, reserve reset) | M2 | SPEC §4.4 |
| 12 | Mahika Triage Progression | +15% / +30% / +45% progress based on 1/3 lifespan of tasks | M2 | SPEC §5.1 |
| 13 | Mahika Veni Vidi Vici | +3% Understanding & +4% Progress per completed task | M2 | SPEC §5.2 |
| 14 | Mahika Linear Prerequisites | Enforce prerequisiteTaskIds and single OSCE Final Project | M2 | SPEC §5.3 |
| 15 | Mahika Critical Stacks & Rest | Rest penalty (-20%/stack) and +50% baseline rest bonus | M2 | SPEC §5.5 |
| 16 | Mahika Code Blue State | 5 Critical stacks: E=1, J=1, Hand=0 (50% Revival), +1 Stres/phase | M2 | SPEC §5.6 |
| 17 | Mahika TEK_37 Revival | -6 Stress, -1 Joy, resets Critical, skips to next Morning 0E | M2 | SPEC §5.7 |
| 18 | Rendra 200 Understanding Cap | Increase maximum course understanding cap from 120 to 200 | M2 | SPEC §6.1 |
| 19 | Rendra The Joker Disguise | 30% hand disguise (50:50 real card vs Devil, 0E, ??? stats) | M2 | SPEC §6.2 |
| 20 | Rendra The Court & 7 Tarot | Night phase Court trigger (stack x 1.5%), 7 Tarot variants, 28 Devil effects | M2 | SPEC §6.3,6.4 |
| 21 | Rendra Carpe Diem & Judgement | 1-cycle Court buffs/debuffs | M2 | SPEC §6.5 |
| 22 | Rasheed 2-Slot Pinned Docket Logic | Slot 1 Manual ([No-AI]), Slot 2 Autonomous AI ([AI] only) | M2 | SPEC §7.1 |
| 23 | Rasheed AI Autonomous Progress | Auto +8..+15 progress/phase + splash progress to parent tasks | M2 | SPEC §7.2,7.3 |
| 24 | Rasheed Event Immunities | Immune to EVT_01 and EVT_04 | M2 | SPEC §7.4 |
| 25 | Rasheed AI Degradation & Drift | Drift risk +5%/phase, Hallucination, Out of Context, Crash | M2 | SPEC §7.5 |
| 26 | Rasheed 6x6 Sudoku Generator | Pure 6x6 Sudoku generator/validator with 3x debugger hints | M2 | SPEC §7.6 |
| 27 | Nindya Scale Lock | TSK-1101..1104 must complete before Medium/Large/TA unlock | M2 | SPEC §8.1 |
| 28 | Nindya Prestressed Resilience | Burden >= 4 (+25% P), Burden >= 6 (-1E, +50% P), Drafting Fatigue | M2 | SPEC §8.2 |
| 29 | Nindya Lecturer Assistance Logic | Progress >= 70% ACC odds calculation, ACC vs Coret Merah | M2 | SPEC §8.3 |
| 30 | Nindya Studio Charrette | Cycles 4, 8, 12, 16 all day: 0E, +40% P, no rest, hangover next day | M2 | SPEC §8.4 |
| 31 | Pia Reagent Crafting & 10 Reactions | Chapter start trifecta synthesis of 10 real chemical reactions | M2 | SPEC §9.1,9.2 |
| 32 | Store Turn Cycle Integration | Integrate Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia into store lifecycle | M3 | SPEC §3 |
| 33 | CriticalConditionNoticeModal | UI Modal for The Court, Code Blue, Overwhelmed, Charrette, AI Crash | M4 | SPEC §11 |
| 34 | SudokuDebugModal UI | Technical millimeter graph paper style 6x6 Sudoku with 3x hints | M4 | SPEC §7.6 |
| 35 | PiaReagentModal UI | Chemistry lab report sheet style modal for 3 reagents & reactions | M4 | SPEC §9.1 |
| 36 | CourtModal UI | Rendra's night trial interface with 5 disguised cards & 7 Tarot | M4 | SPEC §6.3 |
| 37 | LecturerAssistanceModal UI | Nindya's drafting sheet modal with dynamic ACC / Coret Merah | M4 | SPEC §8.3 |
| 38 | PinnedTasksDocket 2-Slot UI | Custom 2-slot layout for Rasheed (Slot 1 Manual, Slot 2 Autonomous AI) | M4 | SPEC §7.1 |
| 39 | Card Hand Fan Disguise | Visual disguise for TEK_38 displaying ??? for stats/effects | M4 | SPEC §6.2 |
| 40 | ExpertTestRoomScreen | Interactive sandbox for all 6 characters, vitality manipulation, triggers | M5 | SPEC §12 |
| 41 | MainMenuScreen Navigation | Add [06] LAB UJI COBA button with navigation to PG-12 | M5 | SPEC §12 |
| 42 | CharacterSelectScreen Integration | Unlock expert roster in standard mode, keep locked in training mode | M5 | SPEC §1 |
| 43 | E2E Testing Suite (Tiers 1-4) | Opaque-box requirement-driven test suite for all expert features | M-E2E | Project Pattern |
| 44 | E2E Test Suite 100% Pass | All E2E tests pass cleanly without regression | M-Final | Project Pattern |
| 45 | Adversarial Coverage Hardening | Tier 5 adversarial tests and white-box stress testing | M-Final | Project Pattern |

---

## Milestones

| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Data Layer & Master Specifications | Register CHR-07..12, TEK_36..38, 36 schedules, 129 tasks, conditions, types.ts & constants.ts | none | DONE |
| M2 | Pure Deterministic Engine Logic | expertMechanics.ts (pure seeded PRNG functions), unit tests expertMechanics.test.ts (100% green) | M1 | DONE |
| M3 | State Store & Turn Cycle Gameplay | expertActionsHelper.ts, adapt useGameStore.ts (<725 lines), gameInit.ts, gameTurn.ts | M1, M2 | DONE |
| M4 | Specialized UI Modals & Components | CriticalConditionNoticeModal, SudokuDebugModal, PiaReagentModal, CourtModal, LecturerAssistanceModal, PinnedTasksDocket, hand fan disguise | M1, M2, M3 | DONE |
| M5 | Expert Test Room & Navigation | ExpertTestRoomScreen.tsx, MainMenuScreen navigation, CharacterSelectScreen unlock/gating | M1, M2, M3, M4 | DONE |
| M-E2E | E2E Testing Track | Design E2E test infra, write Tiers 1-4 test cases, publish TEST_READY.md | M1 | DONE |
| M-Final | Final Milestone & Hardening | Pass 100% E2E tests, Tier 5 adversarial coverage hardening, clean audit, push to development | M5, M-E2E | DONE |

---

## Interface Contracts

### 1. Data Layer (`src/data/`)
- `CharacterId`: Union extended with `'CHR-07' | 'CHR-08' | 'CHR-09' | 'CHR-10' | 'CHR-11' | 'CHR-12'`.
- `TechniqueId`: Union extended with `'TEK_36' | 'TEK_37' | 'TEK_38'`.
- `ActiveRunState`: Extended with optional expert fields:
  ```typescript
  energyReserve?: number;            // Bhumi (0..10)
  burdenStacks?: number;             // Bhumi (0..10)
  isOverwhelmed?: boolean;           // Bhumi
  overwhelmedCyclesLeft?: number;    // Bhumi (2 cycles)
  criticalStacks?: number;           // Mahika (0..5)
  isCodeBlue?: boolean;              // Mahika
  devilStacks?: number;              // Rendra
  carpeDiemCyclesLeft?: number;      // Rendra
  judgementCyclesLeft?: number;      // Rendra
  aiSlotTaskId?: TaskId | null;      // Rasheed
  aiDriftRisk?: number;              // Rasheed (0..100)
  isAiCatastrophicCrash?: boolean;   // Rasheed
  isSudokuDebugOpen?: boolean;       // Rasheed
  scaleLockActive?: boolean;         // Nindya
  isStudioCharrette?: boolean;       // Nindya
  isStudioHangover?: boolean;        // Nindya
  piaActiveReaction?: string | null; // Pia (reaction key)
  piaActiveChapter?: number;         // Pia (chapter number)
  ```

### 2. Pure Engine (`src/engine/expertMechanics.ts`)
- All functions are pure, accepting arguments and returning results without mutating global state.
- Seeded PRNG: `createRng(seed: number | string)` from `src/engine/rng.ts`.
- Key functions:
  - `rollAdaptGacha(stress: number, rng: () => number): AdaptGachaResult`
  - `calcTriageProgressBonus(remainingLifespan: number, totalLifespan: number): number`
  - `checkCodeBlueTrigger(criticalStacks: number): boolean`
  - `rollTheCourtTrigger(devilStacks: number, rng: () => number): boolean`
  - `generateSudoku6x6(rng: () => number): Sudoku6x6Board`
  - `validateSudoku6x6(board: number[][]): boolean`
  - `calcLecturerAccRate(understanding: number): number`
  - `synthesizeReagents(r1: Reagent, r2: Reagent, r3: Reagent): ChemicalReaction`

### 3. Store Delegation (`src/store/expertActionsHelper.ts`)
- Implements state updates for expert actions without increasing `useGameStore.ts` line count.
- Store actions:
  - `activateAdapt(): void`
  - `activateRevival(): void`
  - `resolveCourtChoice(choiceIndex: number): void`
  - `setAiSlotTask(taskId: TaskId | null): void`
  - `resolveSudokuDebug(solved: boolean): void`
  - `requestLecturerAssistance(taskId: TaskId): void`
  - `synthesizePiaReaction(reagents: [Reagent, Reagent, Reagent]): void`
  - `openCriticalNotice(type: CriticalNoticeType): void`
  - `closeCriticalNotice(): void`
