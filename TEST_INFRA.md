# Testing Infrastructure & Architecture Specification (TEST_INFRA.md)

**Project:** *Jadwal-In!* — Modern Anime RPG Mahasiswa Deckbuilding & Manajemen Waktu  
**Scope:** 6 Karakter Mahir / Expert Hard-Mode (`CHR-07` s.d. `CHR-12`) & Expert Test Room (`PG-12`)  
**Standard:** Opaque-Box, Requirement-Driven Multi-Tier Testing Infrastructure  
**Author:** `test_writer_e2e` (Parallel E2E Testing Track)  
**Date:** 1 November 2026  
**Reference Documents:** `ORIGINAL_REQUEST.md`, `PROJECT.md`, `docs/SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md`, `.agents/rules/01-architecture.md`, `.agents/rules/02-naming-glossary.md`

---

## 1. Test Philosophy

The testing infrastructure for *Jadwal-In!* expert characters is built upon five non-negotiable principles:

1. **Opaque-Box Requirement-Driven Testing:**
   Tests treat the game systems and character mechanics as opaque boxes driven strictly by external interface contracts and authoritative specifications (`docs/SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md`). Tests assert expected observable behavior (stat changes, deck contents, phase transitions, modal dispatch, task progress, ending derivations) rather than internal implementation details.

2. **Pure Deterministic PRNG Execution:**
   All stochastic mechanics (Bhumi's Adapt gacha, Rendra's Devil disguise and The Court Tarot, Rasheed's AI drift and Sudoku generation, Nindya's lecturer ACC odds, Pia's reaction outcomes) must use seeded Mulberry32 PRNG (`createRng(seed)` from `src/engine/rng.ts`). Zero reliance on `Math.random()`, ensuring 100% reproducible tests across all operating systems.

3. **Progressive Testability & Zero Coupling:**
   Tests are verifiable through explicit interface contracts. Each test sets up its own state, executes independently, does not rely on execution order, and cleans up after itself. During parallel milestone development, tests assert mathematical invariants and behavioral rules that remain true regardless of UI rendering or store persistence layers.

4. **Zero-Facade Test Integrity:**
   No mock passes or tautological assertions. Every assertion validates real logic: stat clamping, condition stacking, deadline thresholds, and 16-cycle semester integrity. If an engine invariant is violated, the test fails loudly.

5. **Strict File Size & Clean Architecture Discipline:**
   Every test file strictly adheres to the project's hard ceiling of **<= 750 lines per file** (Rule 2 in `GEMINI.md`). Tests are co-located in `game/src/engine/` following the project's folder layout guardrails (`01-architecture.md`).

---

## 2. Feature Inventory (All 45 Features Traceability)

All 45 features defined in `PROJECT.md` are indexed, categorized, and assigned to specific verification tiers:

| Feature # | Feature Name | Description | Verification Tier | Test Suite File |
|---|---|---|---|---|
| **1** | Character Registration CHR-07..12 | Roster entries for Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia | Tier 1, Tier 4 | `expertTier1_FeatureCoverage.test.ts` |
| **2** | Exclusive Cards TEK_36..38 | TEK_36 Adapt, TEK_37 Revival, TEK_38 The Devil Himself definitions | Tier 1 | `expertTier1_FeatureCoverage.test.ts` |
| **3** | 36 Lecture Schedules | 6 courses/char, Playable vs Story-Through, vitality impacts | Tier 1, Tier 4 | `expertTier1_FeatureCoverage.test.ts`, `expertTier4_SemesterSim.test.ts` |
| **4** | 129 Staged Character Tasks | TSK-0701..1221, prerequisites, scale, target progress & understanding | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **5** | Condition Definitions | Overwhelmed, Code Blue, Studio Charrette, Carpe Diem, Judgement | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **6** | ActiveRunState Store Types | Extended fields: energyReserve, burdenStacks, criticalStacks, devilStacks | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **7** | Training Session Gating | Lock CHR-07..12 when `trainingSessionState.isActive === true` | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **8** | Bhumi Adapt Stress Gacha | 7-outcome conversion per 1 Stress (30%, 25%, 20%, 10%, 5%, 5%, 5%) | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **9** | Bhumi Energy Reserve | Overflow energy stored in reserve; consumed prior to normal energy | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **10** | Bhumi Conscious & Subconscious | Conscious (Stress 1-2, +15% U) vs Subconscious (Stress 0, +20% all) | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **11** | Bhumi Overwhelmed State | 2-cycle debuff: E max 4, J max 1, S min 6, -50% stats, reserve reset | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **12** | Mahika Triage Progression | +15% (1st third), +30% (2nd third), +45% (3rd third) progress bonus | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **13** | Mahika Veni Vidi Vici | +3% Understanding and +4% Progress permanently per finished task | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **14** | Mahika Linear Prerequisites | Enforce prerequisiteTaskIds and single OSCE Final Project | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **15** | Mahika Critical Stacks & Rest | 0 Critical: +50% rest energy; Stress=10: +1 Critical; -20% rest/stack | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **16** | Mahika Code Blue State | 5 Critical stacks: E=1, J=1, Hand=0 (50% Revival), +1 Stress/phase | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **17** | Mahika TEK_37 Revival | -6 Stress, -1 Joy, resets Critical, skips to next Morning with 0 Energy | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **18** | Rendra 200 Understanding Cap | Course understanding ceiling expanded from 120 to 200 points | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **19** | Rendra The Joker Disguise | 30% hand disguise as Devil (0 Energy, 50:50 regular card vs Devil) | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **20** | Rendra The Court & 7 Tarot | Night phase Court (stack x 1.5%), 7 Tarot variants, 28 Devil effects | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **21** | Rendra Carpe Diem & Judgement | 1-cycle Court outcome buffs (infinite E, 2x Joy) and debuffs (-70% P/U) | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **22** | Rasheed 2-Slot Pinned Docket | Slot 1 Manual (all tasks), Slot 2 Autonomous AI ([AI] only) | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **23** | Rasheed AI Autonomous Progress | +8..+15 auto-progress/phase + 10-15% splash progress to parent task | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **24** | Rasheed Event Immunities | Immune to EVT_01 (Internet Putus) and EVT_04 (Laptop Rusak) | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **25** | Rasheed AI Degradation & Drift | Drift risk +5%/phase, Hallucination (15%), Out of Context (10%), Crash (5%) | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **26** | Rasheed 6x6 Sudoku Generator | Pure 6x6 Sudoku generator/validator with 3x debugger hints | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **27** | Nindya Scale Lock | TSK-1101..1104 must complete before Medium/Large/TA unlock | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **28** | Nindya Prestressed Resilience | Burden >= 4 (+25% P), Burden >= 6 (-1E, +50% P), Drafting Fatigue | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **29** | Nindya Lecturer Assistance Logic | Progress >= 70% ACC odds: min(95%, 40% + 0.5 * U); Coret Merah: -20% P, +2 S | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **30** | Nindya Studio Charrette | Cycles 4, 8, 12, 16 all day: 0E, +40% P, no rest; hangover next day (2E, -2J) | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **31** | Pia Reagent Crafting & 10 Reactions | Chapter start trifecta synthesis of 10 real chemical reactions | Tier 1, Tier 2, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **32** | Store Turn Cycle Integration | Lifecycle integration for all 6 expert characters | Tier 3, Tier 4 | `expertTier3_CrossFeature.test.ts`, `expertTier4_SemesterSim.test.ts` |
| **33** | CriticalConditionNoticeModal | Notice verification for 5 critical states | Tier 2, Tier 3 | `expertTier2_Boundaries.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **34** | SudokuDebugModal UI Contracts | 6x6 grid state, 3x hint consumption, cycle skip resolution | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **35** | PiaReagentModal UI Contracts | 3-bottle selection, reaction resolution, chapter lifecycle | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **36** | CourtModal UI Contracts | 5 disguised cards, 7 Tarot variants, compulsory card selection | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **37** | LecturerAssistanceModal Contracts | >= 70% trigger, ACC stamp vs Coret Merah resolution | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **38** | PinnedTasksDocket 2-Slot Layout | Parameterized 2-slot mode for Rasheed vs 3-slot standard | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **39** | Card Hand Fan Disguise | TEK_38 displaying '???' for stats/effects, 0 Energy cost | Tier 1, Tier 2 | `expertTier1_FeatureCoverage.test.ts`, `expertTier2_Boundaries.test.ts` |
| **40** | ExpertTestRoomScreen Contracts | Interactive sandbox controls, 1-click condition injections, live launch | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **41** | MainMenuScreen Navigation | Navigation to PG-12 via button '[06] LAB UJI COBA' | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **42** | CharacterSelectScreen Gating | Expert roster accessible in normal mode; gated in training mode | Tier 1, Tier 3 | `expertTier1_FeatureCoverage.test.ts`, `expertTier3_CrossFeature.test.ts` |
| **43** | E2E Testing Suite (Tiers 1-4) | Comprehensive test suite implementation across 4 tiers | Infrastructure | All Test Suites |
| **44** | E2E Test Suite 100% Pass | All E2E tests execute and pass cleanly without regressions | Quality Gate | Vitest Runner |
| **45** | Adversarial Coverage Hardening | Tier 5 stress tests, extreme permutations, white-box hardening | Quality Gate | All Test Suites |

---

## 3. Test Architecture & Harness Strategy (4 Tiers)

```
===================================================================================
                       TIER 4: REAL-WORLD SEMESTER SCENARIOS
                 `game/src/engine/expertTier4_SemesterSim.test.ts`
   * Full 16-cycle simulated runs for CHR-07, CHR-08, CHR-09, CHR-10, CHR-11, CHR-12
   * Multi-cycle state accumulation, Chapter transitions (Cycle 4, 8, 12, 16)
   * Real academic graduation, GPA calculation, and Ending resolution (Victory / Defeat)
===================================================================================
                                         ▲
===================================================================================
                     TIER 3: CROSS-FEATURE COMBINATIONS & INTERACTIONS
                 `game/src/engine/expertTier3_CrossFeature.test.ts`
   * Pairwise feature interplay: Adapt + Overwhelmed + EnergyReserve
   * Triage + Code Blue + Revival + Veni Vidi Vici
   * The Joker + The Court 7 Tarot + Carpe Diem / Judgement
   * Rasheed AI + Catastrophic Crash + Sudoku Repair + Event Immunities
   * Nindya Studio Charrette + Scale Lock + Prestressed Resilience + Lecturer Assistance
   * Pia Reagents + Lecture Attendance + Le Chatelier Extinction
   * Global Training Session Gating (active vs inactive)
===================================================================================
                                         ▲
===================================================================================
                     TIER 2: BOUNDARY CONDITIONS & CORNER CASES
                 `game/src/engine/expertTier2_Boundaries.test.ts`
   * Stat boundaries: Energy [0, 10], Joy [0, 10], Stress [0, 10], EnergyReserve (unlimited)
   * Critical stack boundaries (0..5), Code Blue trigger exactly at 5
   * Sudoku 6x6 edge cases: empty board, invalid row/col/subgrid, 3x hint exhaustion
   * Scale Lock barrier: 1 remaining small task strictly locks Medium/Large/TA
   * The Court night exclusion: Cycle 16 Malam cannot trigger The Court
   * Rendra Understanding cap at 200 vs standard 120
   * 85% Clutch submit prohibition for Mahika
===================================================================================
                                         ▲
===================================================================================
                     TIER 1: FEATURE COVERAGE (>=5 TESTS PER CHARACTER)
                 `game/src/engine/expertTier1_FeatureCoverage.test.ts`
   * Comprehensive unit & functional verification for all 6 characters and mechanics
   * CHR-07 Bhumi (Adapt gacha, EnergyReserve, Conscious, Subconscious, Overwhelmed)
   * CHR-08 Mahika (Triage, Veni Vidi Vici, Linear Prerequisites, Critical, Code Blue)
   * CHR-09 Rendra (200 Cap, The Joker disguise, 28 Devil effects, 7 Tarot, The Court)
   * CHR-10 Rasheed (Dual-Slot, AI Progress, AI Drift, Sudoku generator, Validator)
   * CHR-11 Nindya (Scale Lock, Prestressed Resilience, Lecturer ACC, Studio Charrette)
   * CHR-12 Pia (10 Reagent Reactions, Invoker Trifecta, Reagent Permutations)
   * Expert Test Room Screen & Training Gating
===================================================================================
```

---

## 4. Test Harness Design (`src/engine/expertTestHarness.ts`)

To guarantee requirement-driven opaque-box verification that runs cleanly and deterministically, the test harness module `game/src/engine/expertTestHarness.ts` provides:

1. **Authoritative Specification Oracles:**
   Pure mathematical implementations of all rules from `SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md`:
   - `rollAdaptGacha(stress, rng)`: Gacha conversion table (30%, 25%, 20%, 10%, 5%, 5%, 5%).
   - `calcTriageBonus(remaining, lifespan)`: Lifespan tri-partition (+15%, +30%, +45%).
   - `resolveDevilCard(isTrueDevil, scope, rng)`: 28 Devil effects & 50:50 bluff resolution.
   - `resolveTheCourtTarot(tarotVariant, chosenCardIndex, rng)`: 7 Tarot variant resolution with Carpe Diem / Judgement outcomes.
   - `generateSudoku6x6(rng)` & `validateSudoku6x6(grid)`: Procedural 6x6 Sudoku generator and constraint validator.
   - `calcLecturerAssistanceOdds(understanding)`: ACC odds calculation `min(0.95, 0.40 + 0.5 * (U / 100))`.
   - `resolveChemicalReaction(reagents)`: Order-independent multiset chemical reaction matching for 10 real reactions.
   - `checkTrainingSessionLock(characterId, isTrainingActive)`: Training mode gating verification.

2. **Headless Semester Simulation Runner (`runExpertSemesterSimulation`):**
   A fast, deterministic 16-cycle simulation engine that executes complete semesters for any of the 6 expert characters under configurable player personas (`Optimal`, `Aggressive`, `Casual`, `Stressed`), verifying lifecycle stability, stat conservation, and graduation outcomes.

---

## 5. Coverage Thresholds & Quality Gates

| Parameter | Required Threshold | Verification Command |
|---|---|---|
| **Feature Coverage** | >= 5 test cases per character (>= 30 tests Tier 1) | `npx vitest run src/engine/expertTier1_FeatureCoverage.test.ts` |
| **Boundary Coverage** | Stat limits, Stress 10, Joy 0, 5 Critical, Sudoku edges, Cycle 16 guard | `npx vitest run src/engine/expertTier2_Boundaries.test.ts` |
| **Cross-Feature Interactions** | All 6 character major pairwise combinations + Training gating | `npx vitest run src/engine/expertTier3_CrossFeature.test.ts` |
| **Semester Simulations** | Complete 16-cycle runs for all 6 characters (100% completion) | `npx vitest run src/engine/expertTier4_SemesterSim.test.ts` |
| **Test Suite Pass Rate** | **100% PASS** (0 failures, 0 skipped, 0 flakiness) | `npx vitest run` |
| **File Line Ceiling** | **Strictly <= 750 lines** per file (no exceptions) | `node scripts/audit-lines.js` |
| **TypeScript Compilation** | **0 errors** (strict mode compliant) | `npx tsc --noEmit` |

---

## 6. Execution Command Reference

```bash
# Run all expert test suites
npm --prefix game test -- src/engine/expert

# Run individual tiers
npm --prefix game test -- src/engine/expertTier1_FeatureCoverage.test.ts
npm --prefix game test -- src/engine/expertTier2_Boundaries.test.ts
npm --prefix game test -- src/engine/expertTier3_CrossFeature.test.ts
npm --prefix game test -- src/engine/expertTier4_SemesterSim.test.ts

# Verify line ceilings
node game/scripts/audit-lines.js

# Verify TypeScript type integrity
npm --prefix game run typecheck # or npx tsc --noEmit in game/
```
