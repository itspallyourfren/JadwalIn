# Test Suite Readiness Report (TEST_READY.md)

**Project:** *Jadwal-In!* — Modern Anime RPG Mahasiswa Deckbuilding & Manajemen Waktu  
**Scope:** 6 Karakter Mahir / Expert Hard-Mode (`CHR-07` s.d. `CHR-12`) & Expert Test Room (`PG-12`)  
**Track:** Parallel E2E Testing Track (`test_writer_e2e`)  
**Status:** **READY & 100% PASS**  
**Execution Date:** 1 November 2026  
**Test Runner:** Vitest v3.2.7 (Node environment)  
**TypeScript Version:** v5.7.3 (`strict: true`)  

---

## 1. Executive Summary

The comprehensive opaque-box, requirement-driven E2E test suite for the 6 expert characters (`CHR-07` Bhumi, `CHR-08` Mahika, `CHR-09` Rendra, `CHR-10` Rasheed, `CHR-11` Nindya, `CHR-12` Pia) and the Expert Test Room has been fully designed, implemented, and verified.

- **Baseline Test Suite:** 24 test files | 275 tests | 100% PASS
- **Expert Test Suite (Tiers 1–4):** 4 test files + 1 oracle harness | 75 new tests | 100% PASS
- **Total Combined Test Suite:** **28 test files** | **350 tests** | **100% PASS** (Duration: 1.65s)
- **TypeScript Typecheck:** `npx tsc --noEmit` completes cleanly with **0 errors**.
- **Line Count Compliance:** Every newly created file strictly obeys the project's hard ceiling of **<= 750 lines per file**.

---

## 2. Test Architecture & Files Inventory

| File Path | Role | Lines | Test Count | Status |
|---|---|---|---|---|
| `d:\JadwalIn\TEST_INFRA.md` | Infrastructure, Feature Inventory (45 features), Philosophy & Thresholds | 165 lines | — | ✅ Published |
| `game/src/engine/expertTestHarness.ts` | Specification Oracles & 16-Cycle Simulation Runner | 691 lines | — | ✅ Verified (< 750 lines) |
| `game/src/engine/expertTier1_FeatureCoverage.test.ts` | Tier 1: Feature Coverage (>=5 tests per character/feature) | 350 lines | 35 tests | ✅ 100% PASS |
| `game/src/engine/expertTier2_Boundaries.test.ts` | Tier 2: Boundary Conditions & Corner Cases | 310 lines | 20 tests | ✅ 100% PASS |
| `game/src/engine/expertTier3_CrossFeature.test.ts` | Tier 3: Cross-Feature Pairwise Cascades | 302 lines | 7 tests | ✅ 100% PASS |
| `game/src/engine/expertTier4_SemesterSim.test.ts` | Tier 4: Real-World 16-Cycle Semester Simulations | 122 lines | 13 tests | ✅ 100% PASS |
| `d:\JadwalIn\TEST_READY.md` | Test Suite Readiness & Execution Report | ~160 lines | — | ✅ Published |

---

## 3. Tiered Coverage Breakdown

### Tier 1: Feature Coverage (35 Tests)
- **CHR-07 Bhumi (6 tests):** Adapt gacha conversion per 1 Stress, energyReserve routing, energy consumption priority (reserve before normal energy), Conscious (+15% U) vs Subconscious (+20% all) buffs, Overwhelmed trigger (+0.75%/stack).
- **CHR-08 Mahika (5 tests):** Triage tri-partition lifespan scaling (+15%, +30%, +45%), Veni Vidi Vici permanent bonuses (+3% U, +4% P per task), linear prerequisite validation, Critical stack rest penalties, Code Blue trigger at 5 stacks & TEK_37 Revival recovery.
- **CHR-09 Rendra (5 tests):** 200 Understanding cap, The Joker 30% hand disguise, The Court night exclusion guardrail (Cycle 16 guard), 7 Tarot variants equal distribution, 28 Devil effects categorization (Positif, Netral, Negatif).
- **CHR-10 Rasheed (6 tests):** 2-Slot docket validation (Slot 2 strictly `[AI]`), autonomous AI progress (+8..+15/phase), 10-15% splash progress, event immunities (`EVT_01`, `EVT_04`), model degradation & drift, 6x6 Sudoku generator & validator.
- **CHR-11 Nindya (5 tests):** Scale Lock small task gate (TSK-1101..1104), Prestressed Resilience (+25% P at Burden >= 4, -1E and +50% P at Burden >= 6), Drafting Fatigue at Stress >= 8, Lecturer Assistance ACC odds `min(95%, 40% + 0.5 * U)`, Studio Charrette cycle detection (4, 8, 12, 16).
- **CHR-12 Pia (5 tests):** 10 Real chemical reactions trifecta synthesis (Piranha Solution, Phosphate-Buffered Saline, Ziegler-Natta, Le Chatelier, Acidic Titration, Fischer Esterification, Alkaline Buffer Salt, Hydroxide Flocculation, Grignard Reagent, Fractional Crystallization), order-independent multiset permutations.
- **Training Session Gating (3 tests):** Strict lock of CHR-07..12 during training mode (`trainingSessionState.isActive === true`), full unlock in regular mode.

### Tier 2: Boundary & Corner Cases (20 Tests)
- **Stat Limits & Overflow (5 tests):** `energyReserve` infinite accumulation without expiration; exact boundary transitions on reserve consumption; stress clamping at 10 during 1:3 rolls; Rendra cap at 200 vs 120 normal; Mahika Clutch Submit prohibition.
- **Critical Stacks & Code Blue (2 tests):** Exact scaling from 0 Critical (+50% rest) down to 5 Critical (100% Spaced Out rest); Code Blue trigger exactly at 5 stacks.
- **The Court Restrictions (4 tests):** Cycle 16 Malam cannot trigger The Court; non-Malam phases cannot trigger; Carpe Diem / Judgement active cycles suppress The Court; exact odds scaling (`devilStacks * 1.5%`).
- **Sudoku 6x6 Edge Cases (4 tests):** Validation rejects empty boards, incorrect dimensions, zero cells, row/col duplicates, and 3x2 subgrid duplicates; 3x debugger hint exhaustion strictly rejects a 4th hint.
- **Scale Lock & Lecturer Odds Clamping (4 tests):** Scale Lock remains active if even 1 of 4 small tasks is incomplete; ACC odds clamped at minimum 40% and maximum 95%; progress 69.9% rejected, 70.0% eligible; Prestressed resilience exact boundaries at burden 4 and 6.
- **Pia Stress Extinction (1 test):** Le Chatelier's Dynamic Equilibrium buff extinction triggers at Stress >= 8.

### Tier 3: Cross-Feature Interactions & Multi-System Cascades (7 Tests)
- **TC-T3-BHUMI-OVERWHELMED:** Adapt gacha triggers Overwhelmed -> wipes reserve, locks Adapt, clamps Stress min 6, Energy max 4, Joy max 1, cuts Progress and Understanding by -50%.
- **TC-T3-MAHIKA-CASCADE:** Triage (+45%) stacks with Veni Vidi Vici (+20%) -> 5 Critical stacks collapses into Code Blue -> TEK_37 Revival consumes locked 1E, reduces Stress by -6, resets Critical to 0, exits Code Blue with 0 Energy.
- **TC-T3-RENDRA-CASCADE:** Techniques build Devil stacks -> Malam triggers The Court -> Tarot card chosen (Technique grants Carpe Diem with infinite energy & 2x Joy; Devil Negative grants Judgement with 0 morning energy, -70% progress/understanding, +100% stress).
- **TC-T3-RASHEED-CASCADE:** Autonomous AI progress + parent splash -> drift risk escalates -> Catastrophic Crash triggers Sudoku 6x6 mini-game -> solved repair skips 1 full cycle (4 phases) with lecture absence tracking + event immunities (`EVT_01`, `EVT_04`).
- **TC-T3-NINDYA-CASCADE:** Scale Lock release unlocks large tasks -> Mental Burden 6 triggers Prestressed Resilience (-1E, +50% P) -> Stress 8 triggers Drafting Fatigue -> progress 75% triggers Lecturer Assistance -> Cycle 4 triggers all-day Studio Charrette.
- **TC-T3-PIA-CASCADE:** Chapter start synthesis of Le Chatelier -> attending lecture increases Stress -> Stress reaching 8 permanently extinguishes buffs for remainder of Chapter.
- **TC-T3-GLOBAL-GATING:** Full matrix validation of all 12 characters under normal mode vs active training session mode.

### Tier 4: Real-World Semester Simulations (13 Tests)
- Full 16-cycle simulated runs (64 phases) for all 6 characters:
  - `CHR-07` Bhumi (Adaptive Mind & Energy Reserve)
  - `CHR-08` Mahika (Clinical Triage & OSCE Single Capstone)
  - `CHR-09` Rendra (The Joker, Devil Himself, The Court)
  - `CHR-10` Rasheed (Autonomous Sub-Agent AI & Sudoku Repair)
  - `CHR-11` Nindya (Scale Lock & 4 Studio Charrette cycles on 4, 8, 12, 16)
  - `CHR-12` Pia (Trifecta Reagents & 4 Chapter syntheses)
- Multi-character matrix test verifying all 6 expert characters achieve academic graduation (GPA >= 2.0) with zero uncaught exceptions, zero infinite loops, and stat bounds preserved throughout the semester.
- 100% deterministic reproducibility under seeded Mulberry32 PRNG.

---

## 4. Verification Instructions

To execute the expert E2E test suite:

```bash
# Run all tests across the repository
npm test

# Run all expert test suites
npm --prefix game test -- src/engine/expert

# Run individual test tiers
npm --prefix game test -- src/engine/expertTier1_FeatureCoverage.test.ts
npm --prefix game test -- src/engine/expertTier2_Boundaries.test.ts
npm --prefix game test -- src/engine/expertTier3_CrossFeature.test.ts
npm --prefix game test -- src/engine/expertTier4_SemesterSim.test.ts

# Verify strict TypeScript typecheck
powershell -Command "cd game; npx tsc --noEmit"

# Verify 750-line file ceiling
powershell -Command "cd game; node scripts/audit-lines.js"
```

---

## 5. Escalation & Quality Assurance Notes for Implementing Agents

During test suite construction and boundary analysis against `SPEC_EXPERT_CHARACTERS_CHR07_CHR12.md`, the following critical edge cases were codified into the test assertions and should be maintained by the implementing builders:

1. **Lecturer Assistance Odds Clamping:** Ensure `calcLecturerAssistanceOdds` enforces a floor of 40% (`Math.max(0.40, ...)`) and a ceiling of 95% (`Math.min(0.95, ...)`), with input understanding clamped to non-negative values.
2. **Cycle 16 Court Guardrail:** `The Court` must never trigger in Cycle 16 Malam under any circumstances, even if Devil stacks are high.
3. **Overwhelmed Reserve Wipeout:** When Bhumi enters `Overwhelmed`, all accumulated `energyReserve` must be immediately wiped to 0 and cannot accumulate while Overwhelmed is active.
4. **Mahika Revival Energy Cost:** Revival costs 1 Energy, which consumes Mahika's locked 1 Energy during Code Blue. Therefore, Mahika must arrive at Day (cycle + 1) Pagi with exactly **0 Energy**.
5. **Mahika Clutch Submit Prohibition:** Mahika must never be allowed to execute Clutch Submit (Aturan 85%).
