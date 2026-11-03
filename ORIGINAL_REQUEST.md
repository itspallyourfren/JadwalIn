# Original User Request

## Initial Request — 2026-11-01T09:07:18Z

Eksekusi rencana aktivasi 6 karakter mahir (CHR-07 s.d. CHR-12) dan Expert Test Room ke dalam game Jadwal-In! pada branch development secara penuh sesuai spesifikasi arsitektur docs/SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md dan rencana eksekusi C:\Users\itspallyourfren\.gemini\antigravity\brain\f993da98-960f-414c-b0c8-3d4783d1c76d\plan_expert_characters_chr07_chr12.md.

Working directory: d:\JadwalIn
Integrity mode: development

References:
- Architecture Spec: docs/SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md
- Execution Plan: C:\Users\itspallyourfren\.gemini\antigravity\brain\f993da98-960f-414c-b0c8-3d4783d1c76d\plan_expert_characters_chr07_chr12.md
- Project Constitution & Guardrails: GEMINI.md, .agents/rules/01-architecture.md, .agents/rules/02-naming-glossary.md, .agents/rules/03-game-ui.md

## Requirements

### R1. Data Layer & Master Specifications
Register and integrate 6 expert characters (CHR-07 Bhumi, CHR-08 Mahika, CHR-09 Rendra, CHR-10 Rasheed, CHR-11 Nindya, CHR-12 Pia), 3 exclusive technique cards (TEK_36 Adapt, TEK_37 Revival, TEK_38 The Devil Himself), 36 lecture schedules (playable & story-through), 129 staged character tasks (TSK-0701 through TSK-1221) with linear prerequisite task IDs, and condition status entries into game/src/data/ exactly per docs/SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md. Provide complete, transparent skill descriptions in TEK_36, TEK_37, and TEK_38 for the global card catalog in DeckViewerModal. Copywriting for teknik_realita.json remains deferred as scheduled. All 6 expert characters must remain locked whenever trainingSessionState.isActive === true.

### R2. Pure Deterministic Engine Logic
Implement pure deterministic engine functions in game/src/engine/expertMechanics.ts (using seeded PRNG from src/engine/rng.ts, without React, Zustand, DOM, or Math.random()) and adapt existing engine modules (deck.ts, formula.ts). Logic covers Bhumi's Adapt stress-to-stat gacha and energyReserve, Mahika's Triage (+15%/+30%/+45%) and Code Blue phase override, Rendra's The Joker disguise (30% hand disguise, 0 Energy) and The Court 7 Tarot variants, Rasheed's AI co-pilot autonomous progress (+8 to +15/turn) and 6x6 Sudoku generator/validator (with 3x debugger hints), Nindya's scale lock and dynamic lecturer assistance, and Pia's 10 real chemical reactions.

### R3. State Store & Turn Cycle Gameplay
Expand ActiveRunState in game/src/store/useGameStore.ts and turn cycle handling in game/src/store/gameInit.ts and gameTurn.ts to support character-specific variables (energyReserve, burdenStacks, criticalStacks, devilStacks, aiSlotTaskId, piaActiveReaction, etc.) without breaking save/persist consistency (jadwalin-run) or existing runs. Implement corresponding store actions for all mechanics.

### R4. Specialized UI Modals & Gameplay Components
Build and integrate game UI components adhering strictly to School Utility & Student Notebook design rules (solid colors, no blur/gradient/neobrutalism):
- CriticalConditionNoticeModal: Memo-styled notice for 5 critical states (The Court, Code Blue, Overwhelmed, Studio Charrette, AI Catastrophic Crash).
- SudokuDebugModal: Technical millimeter graph paper style 6x6 Sudoku with 3x debugger hint support.
- PiaReagentModal: Chemistry lab report sheet style modal for crafting 3 reagents and activating 1 of 10 real chemical reactions at the start of each chapter.
- CourtModal: Rendra's night trial interface with 5 disguised cards and 7 Tarot variants.
- LecturerAssistanceModal: Nindya's drafting sheet modal with dynamic ACC vs Coret Merah stamps.
- PinnedTasksDocket: Custom 2-slot pinned tasks docket for Rasheed (Slot 1 Manual, Slot 2 Autonomous AI).
- Card Inspection & Hand Fan: Full visual disguise for The Devil Himself (displaying ??? for stats and special effects, 0 Energy cost, and identical physical card art).

### R5. Expert Character Test Room & Navigation
Create game/src/screens/ExpertTestRoomScreen.tsx, accessible from MainMenuScreen.tsx via "[06] LAB UJI COBA · Ruang Riset 6 Karakter Mahir". Provide full interactive character switching, vitality controls (Energy, reserve, Joy, Stress), 2-slot / 3-slot task pinned docket preview, one-click condition and event injections for all 6 characters, hand fan inspector, and direct launch into live gameplay for verification. Update CharacterSelectScreen.tsx to unlock CHR-07 through CHR-12 in regular mode while keeping them locked during training sessions.

### R6. Git Working Branch
All work and commits must be made strictly on the development branch, with commits pushed to origin development as remote backup. Merging or pushing to main is strictly prohibited.

## Acceptance Criteria

### Automated Testing & Compilation
- [ ] `npx vitest run src/engine/expertMechanics.test.ts` passes with 100% tests green.
- [ ] Existing engine test suites (`deck.test.ts`, `formula.test.ts`) continue to pass without regressions.
- [ ] `npx tsc --noEmit` completes cleanly with zero TypeScript errors.
- [ ] All modified and newly created TypeScript (.ts, .tsx) files strictly observe the 750-line limit per file.

### Gating & Functional Verification
- [ ] In standard mode, CHR-07 through CHR-12 and the Expert Test Room are fully accessible and playable.
- [ ] When `trainingSessionState.isActive === true`, CHR-07 through CHR-12 are locked in CharacterSelectScreen.
- [ ] In the Expert Test Room, all 6 character-specific mechanics (Bhumi's Adapt & Overwhelmed, Mahika's Triage & Code Blue, Rendra's The Joker & The Court, Rasheed's 2-slot AI & Sudoku, Nindya's Scale Lock & Lecturer Assistance, Pia's 10 Reagent Reactions) can be triggered, manipulated, and verified.
- [ ] All UI modals and components adhere to the School Utility & Student Notebook design rules (solid colors, no backdrop-blur, no CSS gradients, no neobrutalism).
- [ ] All changes are committed and pushed to the development branch.
