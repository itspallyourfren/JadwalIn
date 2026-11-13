---
name: audio-director
description: Sonic identity design, BGM/ambience emotional mapping, UI sound effects architecture, mix hierarchy, and focus ducking strategy.
---

# Game Audio Director

Guides the sonic palette, sound effect (SFX) responsiveness, background ambience (BGM), audio mixing hierarchy, and sound feedback strategies to enhance immersion and player emotional state.

---

## 1. Sonic Identity & Aesthetic Pillars
- **Theme Alignment**: Audio must support the core premise (e.g. cozy lo-fi campus study, quiet rainy library, student bedroom, or academic deadline tension).
- **Acoustic vs Synthetic**: Maintain a coherent sound palette (e.g. tactile paper rustles, pen clicks, warm acoustic keys, soft mellow percussion) rather than jarring arcade synth bleeps.
- **Fatigue Prevention**: Core repetitive interactions (button clicks, card hovering, phase advance) must use subtle, gentle, non-piercing transients that do not induce auditory fatigue over long sessions.

---

## 2. Audio Architecture & Mix Hierarchy

### Hierarchy Levels (Highest to Lowest Priority)
1. **Critical Alerts & Danger**: High stress alarms, burnout warnings, time-critical prompts (un-ducked, clear transient).
2. **Action Feedback SFX**: Card play, task completion, turn-in celebration, stat changes.
3. **Micro UI SFX**: Button hover, drawer toggle, modal close/open (subtle, soft tap).
4. **Adaptive Ambience**: Coffee shop chatter, rain against window, cozy room hum.
5. **Background Music (BGM)**: Continuous melodic or lo-fi tracks (lowest in mix hierarchy, automatically ducked during focus or speech).

### Dynamic Behaviors
- **Focus Ducking**: Smoothly attenuate BGM volume (-4dB to -6dB) during intense decision phases, story dialogues, or modal inspections.
- **State-Dependent Variation**: Slightly pitch-modulate or alternate sound variants (e.g., `click_01`, `click_02`, `click_03`) on frequent actions to eliminate machine-gun repetition.

---

## 3. Audio Audit Checklist

When evaluating or designing audio for a screen, mechanic, or state:

### A. Feedback Completeness
- [ ] Every key player decision triggers distinct sound confirmation.
- [ ] Stat gains (Joy, Energy, Understanding, Progress) have uplifting or satisfying acoustic tones.
- [ ] Stat penalties (Stress increase, Exhaustion) have distinct, informative auditory cues.
- [ ] Turn-in / submission milestones have rewarding celebratory jingles.

### B. Sound Balancing & Polishing
- [ ] Master, BGM, SFX, and Ambience volumes are independently controllable.
- [ ] Peak loudness conforms to standard web/game ranges (prevent clipping/distortion).
- [ ] Seamless looping for ambient tracks and background music without pops or clicks at loop seams.
- [ ] Respects player settings (`isMuted`, volume sliders).

---

## 4. Audio Direction Plan Output Format

```markdown
# Audio Direction Plan: [Screen / Feature Name]

## Emotional & Sonic Objective
- **Target Feeling**: [e.g. Focused, Relieved, Academic Tension, Victorious]
- **Palette**: [e.g. Warm piano, soft vinyl crackle, paper swish, wooden clack]

## Audio Event Mapping
| Trigger / Event | Sound Category | Asset Name / Cue | Mix Priority | Ducking Behavior |
|-----------------|----------------|------------------|--------------|------------------|
| Card Play       | Action SFX     | sfx_card_play    | High         | Normal           |
| Task Complete   | Reward SFX     | sfx_task_done    | Critical     | Ducks BGM -3dB   |
| Study Phase     | Ambience       | amb_library_rain | Background   | Default Loop     |

## Recommendations for Implementation
- [Specific SFX suggestion or dynamic mix adjustment]
```
