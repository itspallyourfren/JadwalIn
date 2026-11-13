---
name: playtest-report
description: Structured playtest reporting, feedback synthesis, friction point analysis, and player experience diagnostics.
---

# Game Playtest Report

Standardizes playtesting feedback, categorizes player friction vs mechanical bugs, maps emotional curves, and translates play sessions into prioritized action items.

---

## 1. Core Principles
- **Distinguish Bugs vs Experience Friction**:
  - *Bugs*: Definite technical defects, softlocks, crashes, UI glitches, or broken logic (route to bug fixing).
  - *Friction/Feel*: Confusion, pacing drag, frustration, unclear affordances, or lack of agency (route to design & UX tuning).
- **Player-Perspective Truth**: If a player felt confused or felt an outcome was unfair, their perception is a valid UX finding, even if the underlying code functioned as written.

---

## 2. Playtest Report Template

When analyzing or documenting a playtest session, use this standardized structure:

```markdown
# Playtest Report: [Build / Version]

## Session Info
- **Date**: [YYYY-MM-DD]
- **Build / Commit**: [Hash / Version]
- **Duration**: [Minutes / Cycles played]
- **Tester Profile**: [Non-gamer / Casual / Experienced / Target Demographic]
- **Platform / Viewport**: [Resolution / Laptop / Mobile / Input Method]
- **Session Focus**: [Core loop / Specific mechanic / Tutorial / Late-game]

## First Impressions (First 5 Minutes)
- **Goal Clarity**: [Understood / Partially / Confused]
- **Controls & Affordances**: [Intuitive / Needed Guidance / Missed Key Buttons]
- **Emotional Reaction**: [Engaged / Intimidated / Bored / Stressed / Delighted]
- **Observations**: [Key notes from opening screen to first critical decision]

## Gameplay Flow & Emotional Curve
### What Worked Well (Delight & Engagement)
- [Moment or mechanic that sparked positive engagement or mastery]

### Friction & Pain Points
- [Point of frustration, high cognitive load, or pacing slump — Severity: High/Medium/Low]

### Confusion & Clarity Points
- [Where the player hesitated, misinterpreted text, or questioned what to do next]

## Defect Log (Bugs & Glitches)
| # | Issue Description | Severity | Steps to Reproduce |
|---|-------------------|----------|--------------------|
| 1 | ...               | High/Med | ...                |

## Pacing & Progression Evaluation
- **Difficulty Perception**: [Too Easy / Well Balanced / Spiked / Punishing]
- **Pacing**: [Too Slow / Engaging / Rushed / Tedious]
- **Choice Agency**: [Felt Meaningful / Felt On Rails / Felt Arbitrary]
- **Replay Urge**: [High / Moderate / Low / Drop-off]

## Top Actionable Priorities
1. **[P1 - Immediate Fix]**: [Specific change to alleviate the largest friction]
2. **[P2 - Polish / Clarity]**: [Copywriting, tooltip, or visual feedback tweak]
3. **[P3 - Balance / Pacing]**: [Numerical or timing adjustment]
```

---

## 3. Action Routing Guidelines
- **Copy & Clarity Gaps**: If player misinterpreted a card or mechanic, propose explicit, jargon-free rewriting.
- **Visual Feedback Absence**: If player missed a stat change or condition trigger, recommend visual indicators (float badges, audio cues, or pulse animation).
- **Balance Frustration**: If player hit an unavoidable fail-state despite reasonable play, route to `/balance-check`.
