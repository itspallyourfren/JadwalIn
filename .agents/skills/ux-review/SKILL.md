---
name: ux-review
description: Comprehensive game UX audit, cognitive load evaluation, HUD hierarchy, accessibility, and interaction state validation.
---

# Game UX Review

Conducts a rigorous UX audit of game screens, HUD components, modals, and interaction flows to ensure high readability, low friction, and zero cognitive traps for non-gamer audiences.

---

## 1. Quality Verdicts
- **APPROVED**: Screen/component is clear, accessible, handles all edge states, and provides immediate visual feedback.
- **NEEDS REVISION**: Minor usability gaps, borderline text contrast, slight visual clutter, or missing subtle feedback.
- **MAJOR REVISION NEEDED**: High cognitive load, unreadable text on scaled viewports, missing feedback on critical player actions, or dead-end interactions.

---

## 2. Core Audit Dimensions

### A. Cognitive Load & Visual Hierarchy
- **Primary CTA Dominance**: Does the screen have one obvious, unmissable primary action?
- **Information Density**: Is the screen overwhelming at first glance? Are secondary details tucked into inspection panels or tooltips?
- **Visual Chunking**: Are related stats, cards, and buttons grouped logically into distinct visual containers?

### B. Viewport & Scale Resilience (~0.667x Laptop Factor)
- **Minimum Font Readability**: Ensure body text and critical numbers remain comfortably readable on 1366x768 or scaled displays (no unreadable micro-fonts).
- **Collision & Clipping**: Check for text overflowing card bounds, overlapping adjacent modals, or colliding with top bars.
- **Letterbox & Aspect Ratio**: Verify layout stability within fixed 16:9 bounds without vertical or horizontal scroll leakage.

### C. Interaction States Completeness
- **Empty States**: How does the UI behave when lists or hands are empty (e.g. no pinned tasks, empty deck)?
- **Disabled Affordances**: When an action is illegal or resources are insufficient, is the button clearly dimmed with an explanatory reason?
- **Loading & Transition**: Do screen transitions and state changes avoid jarring flashes or unstyled layouts?

### D. Immediate Cause-and-Effect Feedback
- **Action Confirmation**: Does every player click produce an instantaneous multi-sensory response (sound, scale feedback, or float badge)?
- **Consequence Preview (WYSIWYG)**: Can the player anticipate the exact stat changes of an action before confirming it?
- **Error Clarification**: If an action fails, is the reason stated in friendly, non-technical language?

### E. Accessibility & Ergonomics
- **Colorblind Redundancy**: No game-critical state communicated by color alone (always combine color with icon/label/shape).
- **Contrast Ratios**: Strong solid contrast between text ink and background panels.
- **Input Flexibility**: Comfortable hit targets for mouse clicks, touch taps, or keyboard shortcuts.

---

## 3. UX Review Output Format

```markdown
# UX Review: [Screen / Modal / Component Name]

## Verdict: [APPROVED | NEEDS REVISION | MAJOR REVISION NEEDED]

## Audit Checklist
- [x/ ] Primary Action Prominence
- [x/ ] Text Scale & Laptop Readability (~0.667x)
- [x/ ] State Completeness (Default, Hover, Active, Disabled, Empty)
- [x/ ] Feedback Immediate Response (Float FX / Visual Pulse)
- [x/ ] Non-Gamer Friendly Terminology

## Identified Friction Points
| Location / Element | Observed UX Friction | Impact on Player | Recommended Fix |
|--------------------|----------------------|------------------|-----------------|
| ...                | ...                  | ...              | ...             |

## Ergonomic & Visual Hierarchy Recommendations
- [Specific actionable improvement 1]
- [Specific actionable improvement 2]
```
