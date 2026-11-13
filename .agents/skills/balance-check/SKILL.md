---
name: balance-check
description: Find balance outliers, broken progressions, degenerate strategies, and economy imbalances in game formulas, cards, stats, and data.
---

# Game Balance Check

Audits mathematical balance, progression pacing, stat curves, and degenerate strategies across gameplay systems and data files.

---

## 1. Core Principles & Safety
- **Data-Grounded**: Always cite exact numbers, ranges, and sources from game data files or design specs.
- **Absence of Evidence is Not Evidence of Absence**: If target ranges or data files are missing, mark the section as `NOT ASSESSED — NO DATA`. Never invent arbitrary pass/fail targets without baseline criteria.
- **Health Summary Levels**:
  - `HEALTHY`: All evaluated parameters fall within intended ranges; no degenerate loops found.
  - `CONCERNS`: Minor outliers or stat spikes that may cause player friction or render certain choices obsolete.
  - `CRITICAL ISSUES`: Game-breaking loops, infinite resource generation, unlosable or unwinnable states, or dominant strategies that trivialize choices.
  - `NOT ASSESSED`: Required data files or target metrics could not be located.

---

## 2. Balance Domains

### A. Resource Economy & Vitality Flow
- **Faucets & Sinks**: Track sources of resource gain vs resource consumption per turn/cycle.
- **Accumulation Projections**: Project min/max stat states over time under aggressive, optimal, and sub-optimal play styles.
- **Infinite Loops & Zero-Cost Abuses**: Detect combinations of actions/cards that grant net-positive resources with zero trade-off or risk.
- **Pressure Scaling**: Ensure resource pressure (e.g. stress, fatigue, costs) appropriately scales across early, mid, and late game without unfair early spikes.

### B. Option Dominance & Choice Viability
- **Strictly Better Analysis**: Identify choices/cards/actions that are strictly superior to alternatives in every plausible scenario, rendering others dead options.
- **Never-Pick Analysis**: Identify options whose cost, requirement, or penalties make them mathematically irrational to select.
- **Risk-Reward Symmetry**: Verify that high-risk actions yield proportional high rewards, and low-risk actions do not out-scale high-risk investments.

### C. Progression & Pacing Curves
- **Power Spikes**: Identify abrupt jumps in player power that undermine challenges in subsequent phases.
- **Dead Zones**: Detect stretches in gameplay where progression plateaus and players feel stalled.
- **Pacing Verification**: Confirm whether player progression rate realistically matches milestone deadlines or chapter transitions.

---

## 3. Analysis Workflow

1. **Identify Target Domain**:
   - Determine target system (e.g., cards/techniques, rest actions, stat recovery, difficulty scaling, task requirements).
2. **Read Source Data & Constants**:
   - Inspect data definitions, JSON files, formula implementations, and balance constants.
3. **Compare Against Baselines**:
   - Map actual values against intended bounds and game design documents.
4. **Simulate Edge Scenarios**:
   - Run mental or programmatic simulations of extreme cases (e.g. 100% defensive play, all-in burst, zero rest).

---

## 4. Report Output Format

```markdown
# Balance Check Report: [System/Domain Name]

## Data Sources Analyzed
- [File path and commit/version]

## Health Summary: [HEALTHY | CONCERNS | CRITICAL ISSUES | NOT ASSESSED]

## Outliers Detected
| Element / Variable | Expected Baseline | Actual Value | Impact & Severity |
|--------------------|-------------------|--------------|-------------------|
| ...                | ...               | ...          | ...               |

## Degenerate & Dominant Strategies
- **[Strategy Name]**: [Description, why it dominates other choices, and exploit conditions]

## Progression & Economy Curve Health
- **Early Phase**: [Observation]
- **Mid Phase**: [Observation]
- **Late Phase**: [Observation]

## Prioritized Tuning Recommendations
| Priority | Parameter / Mechanic | Current State | Recommended Adjustment | Intended Impact |
|----------|----------------------|---------------|------------------------|-----------------|
| P1 / P2  | ...                  | ...           | ...                    | ...             |
```
