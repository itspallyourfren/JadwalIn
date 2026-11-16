// src/data/locales/warta_en_slang.ts — Developer Patch Notes (Campus Slang)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN_SLANG: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Updates",
    "mastheadBadge": "Official Dev Patch Notes",
    "mastheadLine": "Jadwal-In! Patch 2.5 · Mega Balance Overhaul, 8 New Events & Card Cooldown Chips",
    "title": "Patch Notes",
    "activeVersionPill": "PATCH 2.5 LIVE",
    "prevPageTitle": "Prev Page",
    "nextPageTitle": "Next Page",
    "closeTitle": "Close Patch Notes",
    "footerBadge": "DEV NOTE",
    "closeButton": "Close Notes"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "P. 01",
      "label": "Patch 2.5",
      "sub": "Balance & 8 Events",
      "footerTip": "Multipliers stay totally uncapped! Peep the new Card Lock timers up top and try the 8 new Campus Events."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tweaks 2.5",
      "sub": "17 Card Updates",
      "footerTip": "Filter by Buff, Adjust, or Rework or search any card to check why numbers moved."
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "Jadwal-In App",
      "sub": "app.jadwalin.xyz",
      "footerTip": "Hit app.jadwalin.xyz for the free, zero-ad student planner built for real campus life."
    }
  ],
  "latest": {
    "badge": "LIVE PATCH · V2.5",
    "subtitle": "Full Balance Pass, 8 New Campus Events & Top-Bar Card Timers",
    "headline": "Mega V2.5 Drop: 17 Card Tweaks, Equalized Chem Reactions & 8 New Campus Events!",
    "summary": "Patch 2.5 tightens the whole semester loop without capping your crazy combo multipliers: 17 cards tuned, live Card Lock countdown chips up top, all 10 Pia chem reactions equalized over 10,000 test runs, smoother grade bands + over-cap score bonuses, and 8 spicy new Campus Events!",
    "pillarHeader": "V2.5 HEADLINE CHANGES",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Cards",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "17 Card Tweaks & Uncapped Combos",
        "desc": "Rule of 85, Ivy Lee, Prime Time, Seinfeld, Feynman, Leitner, and Side Hustle rebalanced while combo multipliers stay completely uncapped."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "HUD",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Card Cooldown Chips in Top Bar",
        "desc": "Locked cards show their own separate countdown chip in days (or X if burned forever) and vanish the instant they unlock."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Roster",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Character Buffs & 10 Equal Chem Reactions",
        "desc": "Celyn buffs, 3-turn Zone for Sheva, 2x Hangout odds for Raden, Fabian/Nirmala/Divan tweaks, and all 10 Pia reactions hitting A-tier parity."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Events",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "8 New Campus Events & Condition Rework",
        "desc": "New deadline extensions, >=50% pop quizzes, 50/50 advisor flips, plus updated Zone, Calm Noon, Task Freeze, Mental Burden, and Rest pools."
      }
    ],
    "changesHeader": "V2.5 FULL PATCH LIST:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "Top-Bar Card Cooldown Chips",
        "categoryKey": "UX",
        "categoryLabel": "HUD",
        "desc": "1 card = 1 chip showing days left until unlock (or permanent X), cleanly separated from buffs/debuffs."
      },
      {
        "title": "Uncapped Combos & 17 Card Tweaks",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cards",
        "desc": "Zero multiplier ceiling! Rebalanced Rule of 85, Ivy Lee, Prime Time, All-Nighter, Ulysses Pact, SQ3R, Feynman, Seinfeld, Leitner, and Side Hustle."
      },
      {
        "title": "Spaced Echo Delayed Return Fix",
        "categoryKey": "FIX",
        "categoryLabel": "Bug Fix",
        "desc": "Deferred cards always return after 2 full days even if Morning was skipped."
      },
      {
        "title": "Celyn, Sheva, Raden Buffs & Regular Tuning",
        "categoryKey": "FEATURE",
        "categoryLabel": "Roster",
        "desc": "Celyn gets +10% Brain Juice on 10+ Grind cards & +0.05 GPA on Thesis; Sheva holds Zone for 3 phases; Raden gets 2x Hangout frequency."
      },
      {
        "title": "All 10 Pia Reactions Balanced to Parity",
        "categoryKey": "FEATURE",
        "categoryLabel": "Chem Lab",
        "desc": "10,000-run tested: recoverable Le Chatelier, Morning-only Hydroxide cap, locked-Night Fractional, and adjusted Fischer/Alkaline/Grignard/Ziegler all score within +-10%."
      },
      {
        "title": "Smooth Grade Tiers & Over-Cap Bonus",
        "categoryKey": "UX",
        "categoryLabel": "Grades",
        "desc": "Split the 26-90 cliff into 6 smooth bands and added +50 Final Score per 10 Brain Juice over 100."
      },
      {
        "title": "Zone, Calm Noon, Task Freeze & Headache Tuning",
        "categoryKey": "FEATURE",
        "categoryLabel": "Conditions",
        "desc": "The Zone triggers at Vibe >= 7 & Panic <= 4 (+5 Grind); Calm Noon has a 1-day cooldown (-3 Panic, +4 Night); Headache > 6 nerfs Grind -10%/pt (max -40%, Nindya immune)."
      },
      {
        "title": "Rest Pool Rebalancing",
        "categoryKey": "UX",
        "categoryLabel": "Rest",
        "desc": "Power Nap Noon (+3 Energy), Deep Sleep Night (+1 Vibe), Doomscrolling (40% +1 Vibe), and Food Coma (-10% Grind)."
      },
      {
        "title": "8 Fresh Campus Events",
        "categoryKey": "FEATURE",
        "categoryLabel": "Events",
        "desc": "Sick Bestie Notes, Dead Wi-Fi, Pop-Up Scholarship (-1 Panic/day), Squad Chaos (+1 Juice/play), Pop Quiz (>=50% bonus), Extension (+4 phases), Webinar, and 50/50 Advisor Switch."
      },
      {
        "title": "3 Classic Event Option B Fixes",
        "categoryKey": "FIX",
        "categoryLabel": "Events",
        "desc": "Tightened free/skewed B options on Library War, Health Warning, and Internship."
      }
    ]
  },
  "cards": {
    "filterPrefix": "Filter:",
    "filterLabels": {
      "ALL": "All",
      "NEW": "New",
      "BUFF": "Buffs",
      "ADJUST": "Adjusts",
      "REWORK": "Reworks"
    },
    "typeBadges": {
      "NEW": "NEW DROP",
      "BUFF": "BUFF",
      "ADJUST": "ADJUST",
      "REWORK": "REWORK"
    },
    "searchPlaceholder": "Search cards (e.g. Rule of 85, Ivy Lee)...",
    "emptyTemplate": "Zero card notes matching \"{query}\".",
    "paramPrefix": "Focus:",
    "notes": [
      {
        "name": "Ivy Lee Method",
        "type": "REWORK",
        "param": "Cost, Morning Discount & Target",
        "before": "0 E · +2 Vibe · -2 Panic · -50% E tomorrow · +10P all",
        "after": "-2 E · +1 Vibe · -1 Panic · -1 E tomorrow · +6P on chosen task",
        "reason": "Stops free zero-energy loops and locks the Morning buff onto your target grind."
      },
      {
        "name": "Biological Prime Time",
        "type": "REWORK",
        "param": "Usage Limit & Circadian Tuning",
        "before": "0 Stamina unlimited plays",
        "after": "1x per Chapter · Very Low rarity · Tuned across all 4 phases",
        "reason": "Keeps the 0-cost body-clock flex while preventing spam every single day."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "ADJUST",
        "param": "Task & Thesis Burst",
        "before": "Regular +100 Prog · Thesis (<85%) +40",
        "after": "Regular +70 Prog · Thesis (<85%) +30 (1x/semester)",
        "reason": "Still a clutch emergency nuke without erasing massive projects in one click."
      },
      {
        "name": "Ulysses Pact",
        "type": "ADJUST",
        "param": "Night Multiplier",
        "before": "Night Progress x2.5",
        "after": "Night Progress x2.0 — still completely uncapped stacking",
        "reason": "Keeps crazy multiplier combos alive while smoothing the base spike."
      },
      {
        "name": "Rule of 85",
        "type": "ADJUST",
        "param": "Name & Core Stats",
        "before": "The 85% Rule · +25 Prog · +3 Panic",
        "after": "Rule of 85 · +22 Prog · +4 Panic · 1x/Chapter",
        "reason": "Clean name split from the 85% Thesis rule plus fairer burst numbers."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Drop Rate & Grind",
        "before": "Medium rarity · +18 Prog",
        "after": "Low rarity · +15 Prog",
        "reason": "Balances late-night double stats against drop rate."
      },
      {
        "name": "Study Group",
        "type": "ADJUST",
        "param": "Gains & Yapping Risk",
        "before": "+7 Juice · +12 Prog · 20%/35% yap",
        "after": "+6 Juice · +10 Prog · 25%/40% yap",
        "reason": "Keeps squad sessions from completely outclassing solo cards."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "ADJUST",
        "param": "Stamina & Panic",
        "before": "-4 Stamina · 0 Panic",
        "after": "-5 Stamina · +1 Panic",
        "reason": "Fair price for straight-up doubling Brain Juice."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "BUFF",
        "param": "Cost, Vibe & Streak",
        "before": "-3 E · -2 Vibe · +2 Panic",
        "after": "-2 E · 0 Vibe · +1 Panic · +2 Prog on 2+ streak",
        "reason": "Zero Vibe loss lets you actually keep the streak rolling smoothly."
      },
      {
        "name": "Metode Feynman",
        "type": "BUFF",
        "param": "Cheaper Cost & Chill Perk",
        "before": "-6 Stamina",
        "after": "-5 Stamina · +2 instant Brain Juice at Panic <= 3",
        "reason": "Cheaper play plus a clean reward for keeping cool."
      },
      {
        "name": "Zeigarnik Effect",
        "type": "BUFF",
        "param": "Burst & Stress",
        "before": "+10 Prog · +4 Panic",
        "after": "+12 Prog · +3 Panic",
        "reason": "Better opener when Brain Juice is still low."
      },
      {
        "name": "Task Chunking",
        "type": "BUFF",
        "param": "Vibe Cost",
        "before": "-2 Vibe",
        "after": "-1 Vibe",
        "reason": "Less tilt when slicing big tasks into mini chunks."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Flashcard Scaling",
        "before": "+8/+13/+18 Brain Juice",
        "after": "+11/+16/+21 Brain Juice",
        "reason": "Better Brain Juice climb across all 3 boxes."
      },
      {
        "name": "Blurting",
        "type": "BUFF",
        "param": "Panic Cost",
        "before": "+4 Panic",
        "after": "+3 Panic",
        "reason": "Slightly less stress for fast recall splashes."
      },
      {
        "name": "Premortem",
        "type": "BUFF",
        "param": "Vibe Cost",
        "before": "-4 Vibe",
        "after": "-3 Vibe",
        "reason": "Easier on your Vibe bar when gambling at Panic 9."
      },
      {
        "name": "Side Hustle",
        "type": "REWORK",
        "param": "Hustle Rolls & Limit",
        "before": "Zero bad rolls + rare free A-",
        "after": "Mild -1 Vibe roll added · Free A- removed · 1x/Chapter",
        "reason": "Removes weird RNG A- cheese and aligns with Chapter limits."
      },
      {
        "name": "Spaced Echo",
        "type": "ADJUST",
        "param": "Echo Return Fix",
        "before": "Could desync if Morning was skipped",
        "after": "Always returns cleanly after 2 days + shown on lock badge",
        "reason": "Fixes skipped-Morning return bug cleanly."
      },
      {
        "name": "The 10-Minute Rule, Eat That Frog!, Interleaving, Leitner, Prime Time, Adapt, Revival & The Devil Himself",
        "type": "ADJUST",
        "param": "Card Face Blurb (1 Sentence)",
        "before": "Base ID card faces held 2 sentences on these 8 cards",
        "after": "Cleaned up to 1 crisp formula-free sentence per card",
        "reason": "Keeps card faces super clean to scan while deep math stays in the inspector."
      }
    ]
  },
  "app": {
    "leftBadge": "REAL-WORLD TOOL",
    "leftTag": "FREE · NO ADS · LOCAL DATA",
    "leftHeadline": "Take Your Anti-Procrastination Moves IRL with the Jadwal-In App!",
    "leftSummary": "Beyond the game, we built a zero-ad web companion that keeps your data right on your device to help you stay on top of real classes and deadlines.",
    "features": [
      {
        "title": "01 · CLASS & DEADLINE TRACKER",
        "badge": "CLEAN VIEW",
        "desc": "Keep lecture times, rooms, and assignment due dates in one quick daily board."
      },
      {
        "title": "02 · ANTI-PANIC TASK CHUNKING",
        "badge": "NO FREEZE",
        "desc": "Break giant papers or theses into bite-sized steps just like Task Chunking in-game."
      },
      {
        "title": "03 · FAST, PRIVATE & PLAYER-DRIVEN",
        "badge": "LOCAL FIRST",
        "desc": "Runs smooth on phone or laptop with zero trackers, zero ads, and updates shaped by player feedback."
      }
    ],
    "rightBadge": "OFFICIAL COMPANION APP",
    "rightHeadline": "Jadwal-In Web App",
    "rightSubheadline": "Real-Life Student Time Companion",
    "rightQuote": "“Stay ahead of real classes and chip away at heavy deadlines early using the exact same habits.”",
    "rightTipLabel": "TRANSPARENCY & ACCESS",
    "rightTipText": "100% Free · Zero Ads · Opens straight in your browser with no bloat.",
    "rightCta": "LAUNCH JADWAL-IN APP",
    "rightUrlLabel": "app.jadwalin.xyz"
  }
};
