// src/data/locales/warta_en_slang.ts — Developer Update Notes (Street English)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN_SLANG: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Patch Notes",
    "mastheadBadge": "Official Dev Patch Notes",
    "mastheadLine": "Jadwal-In! Real Talk Changelog · Edition V2.3 · Full 6-Language & Polish Drop",
    "title": "Dev Update Notes",
    "activeVersionPill": "V2.3 LIVE NOW",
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
      "label": "Update V2.3",
      "sub": "6 Langs & Polish",
      "footerTip": "Hit Settings from the Main Menu or Pause Menu anytime to swap between all 6 languages."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tuning & New",
      "sub": "25 New & 32 Tuned",
      "footerTip": "Filter by New, Buff, Adjust, or Rework or search to see every card tweak and why we made it."
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "Jadwal-In App",
      "sub": "app.jadwalin.xyz",
      "footerTip": "Check out app.jadwalin.xyz for the real-life student task manager — 100% free, zero ads."
    }
  ],
  "latest": {
    "badge": "LATEST DROP · V2.3",
    "subtitle": "6-Language Overhaul & Bug Fixes",
    "headline": "Multi-Language Drop V2.3: 6 Full Languages, Cards, Logs & Tutorial!",
    "summary": "V2.3 locks in full 6-language support (Indonesian, English, Street English, Mandarin, Japanese, and Mexican Spanish) across physical cards, science notes, 158 Badges, action logs, rest effects, floating alerts, and fixes the interactive tutorial turn-in flow.",
    "pillarHeader": "V2.3 CORE PILLARS",
    "highlights": [
      {
        "categoryKey": "L10N",
        "badgeLabel": "6 Langs",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Full 6-Language Localization",
        "desc": "All UI, Visual Novel stories, 158 Badges, and Patch Notes match each language’s actual campus vibe."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Cards & Science",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Cards & Real-World Brain Science",
        "desc": "Clean English card titles, punchy 1-line card descriptions, and full localized science breakdowns."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Logs & Alerts",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Logs, Rest Effects & Popups",
        "desc": "Rest outcome effects, Logical Fallacy penalties, and floating stat popups all speak your chosen language."
      },
      {
        "categoryKey": "FIX",
        "badgeLabel": "Fixes",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Tutorial Flow & Cleaner Home",
        "desc": "Unstuck the post-Pomodoro turn-in step in the tutorial and moved language switching strictly into Settings."
      }
    ],
    "changesHeader": "V2.3 FULL PATCH BREAKDOWN:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "6 Full Languages Live",
        "categoryKey": "L10N",
        "categoryLabel": "6 Langs",
        "desc": "Swap anytime between Indonesian, Formal English, Street English, Mandarin, Japanese, and Mexican Spanish."
      },
      {
        "title": "Localized Science Deep-Dives",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cards & Science",
        "desc": "All real-world cognitive science explanations in the Gallery now adapt to your selected language."
      },
      {
        "title": "No More Mixed Card Titles",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cards & Science",
        "desc": "Cleaned up internal IDs and extra parenthetical translations on technique and Fallacy cards."
      },
      {
        "title": "Rest Effects & Log Translation",
        "categoryKey": "UX",
        "categoryLabel": "Logs & Alerts",
        "desc": "Every rest modifier and action log entry now renders cleanly in your active locale instead of leaking Indonesian."
      },
      {
        "title": "Localized Fallacy Floating Alerts",
        "categoryKey": "UX",
        "categoryLabel": "Logs & Alerts",
        "desc": "Straw Man, Survivorship Bias, Ad Hominem, Appeal to Authority, and False Dilemma popups now translate properly."
      },
      {
        "title": "Cleaner Top-Left Home Screen",
        "categoryKey": "UX",
        "categoryLabel": "Logs & Alerts",
        "desc": "Took out the extra home-screen language button — Settings already has the full picker."
      },
      {
        "title": "Fixed Tutorial Turn-In Step",
        "categoryKey": "FIX",
        "categoryLabel": "Fixes",
        "desc": "Restored the missing turn-in button ID after Pomodoro and ditched the duplicate quest banner."
      },
      {
        "title": "Tighter 3-Page Patch Notes",
        "categoryKey": "FIX",
        "categoryLabel": "Fixes",
        "desc": "Trimmed Patch Notes to 3 crisp pages: Latest Update, Card Tuning & New Cards, and the Jadwal-In App."
      }
    ]
  },
  "cards": {
    "filterPrefix": "Filter:",
    "filterLabels": {
      "ALL": "All",
      "NEW": "New",
      "BUFF": "Buffs",
      "ADJUST": "Tweaks",
      "REWORK": "Rework"
    },
    "typeBadges": {
      "NEW": "NEW CARD",
      "BUFF": "BUFF",
      "ADJUST": "TWEAK",
      "REWORK": "REWORK"
    },
    "searchPlaceholder": "Search card (e.g. Pomodoro, Cramming)...",
    "emptyTemplate": "No card notes matched \"{query}\".",
    "paramPrefix": "Tweaked:",
    "notes": [
      {
        "name": "Sleep Consolidation",
        "type": "NEW",
        "param": "Health & Recovery · Night · God Tier",
        "after": "+3⚡ · +1 Vibes · -3 Panic",
        "reason": "Locks Mental Burden at 1 all day tomorrow, wipes Sleep Debt, and drops a morning Brain Juice boost scaled to today’s study (1x per Chapter)."
      },
      {
        "name": "Power Nap (NSDR)",
        "type": "NEW",
        "param": "Health & Recovery · Noon · Rare",
        "after": "+4⚡ · -2 Panic · +2 Brain Juice",
        "reason": "Quick midday power nap that clears brain fog and boosts Understanding on your next study move."
      },
      {
        "name": "Exercise Snack",
        "type": "NEW",
        "param": "Health & Recovery · Anytime · Common",
        "after": "-1⚡ · +2 Vibes · -3 Panic · +1 Brain Juice",
        "reason": "Quick stretch break that draws +1 extra card next phase and boosts Progress on your next move."
      },
      {
        "name": "Nature Break",
        "type": "NEW",
        "param": "Health & Recovery · Anytime · Common",
        "after": "+1⚡ · +3 Vibes · -3 Panic",
        "reason": "Touch some campus grass for 1 free Reroll next phase (extra bonus if played right after studying)."
      },
      {
        "name": "Incubation Walk",
        "type": "NEW",
        "param": "Health & Recovery · Afternoon · Epic",
        "after": "-2⚡ · +2 Vibes · -2 Panic · +6 BJ / +25 Prog",
        "reason": "Afternoon stroll lets your brain untangle medium-to-big tasks in the background, with better breakthrough odds after resting."
      },
      {
        "name": "Peer Teaching",
        "type": "NEW",
        "param": "Squad & Social · Anytime · Epic",
        "after": "-5⚡ · +2 Vibes · +2 Panic · +12 BJ · +5 Prog",
        "reason": "Teach a classmate; if you just studied the same course, Understanding pops off by 1.5x."
      },
      {
        "name": "Study Group",
        "type": "NEW",
        "param": "Squad & Social · Anytime · Epic",
        "after": "-4⚡ · +3 Vibes · -1 Panic · +7 BJ · +12 Prog",
        "reason": "Squad session that pushes your main task while chipping 1 other desk task (watch out for random yapping!)."
      },
      {
        "name": "Office Hours",
        "type": "NEW",
        "param": "Squad & Social · Noon · Rare",
        "after": "-3⚡ · +1 Vibes · -2 Panic · +5 BJ · +6 Prog",
        "reason": "Hit up your prof at noon; guarantees 1 Cognitive card next phase and unlocks the Deliberate Practice combo."
      },
      {
        "name": "If-Then Plan",
        "type": "NEW",
        "param": "Grind & Focus · Morning · Epic",
        "after": "-2⚡ · -1 Panic · +4 Prog (+12 on promise)",
        "reason": "Lock in 1 morning promise; follow through within 2 days and your task gets a fat auto-boost."
      },
      {
        "name": "Environment Design",
        "type": "NEW",
        "param": "Grind & Focus · Anytime · Epic",
        "after": "-2⚡ · +1 Vibes · -1 Panic (3 Phases)",
        "reason": "Clean your desk and hide your phone; for 3 phases, all study cards get extra Progress and less Stress."
      },
      {
        "name": "Freewriting Sprint",
        "type": "NEW",
        "param": "Grind & Focus · Anytime · Common",
        "after": "-4⚡ · +1 Vibes · -2 Panic · +14 Progress",
        "reason": "Brain-dump a rough draft to beat blank-page freeze; Progress hits 1.5x if the task is still at 0%."
      },
      {
        "name": "Self-Compassion Break",
        "type": "NEW",
        "param": "Mindset & Self-Care · Anytime · Epic",
        "after": "+1⚡ · +2 Vibes · -5 Panic",
        "reason": "Cut yourself some slack when overwhelmed; drops Stress hard and wipes 1 Mental Debuff."
      },
      {
        "name": "Error Log",
        "type": "NEW",
        "param": "Brain & Reflection · Anytime · Rare",
        "after": "-3⚡ · -1 Vibes · +4 Brain Juice · +3 Prog",
        "reason": "Break down where you messed up; narrows next hand into laser focus with a 1.5x Understanding spike."
      },
      {
        "name": "Practice Test",
        "type": "NEW",
        "param": "Brain & Reflection · Anytime · Epic",
        "after": "-5⚡ · -2 Vibes · +2 Panic · Pick Difficulty",
        "reason": "Run a mock quiz on Easy, Medium, or Hard; higher course Understanding gives better pass odds."
      },
      {
        "name": "Judgment of Learning",
        "type": "NEW",
        "param": "Brain & Reflection · Anytime · Epic",
        "after": "-3⚡ · +1 Panic · Call Your Mastery",
        "reason": "Guess how well you actually know the material to score bonus Understanding and a free Reroll."
      },
      {
        "name": "Elaborative Interrogation",
        "type": "NEW",
        "param": "Cognitive Study · Anytime · Rare",
        "after": "-4⚡ · -2 Vibes · +2 Panic · +7 to +14 Brain Juice",
        "reason": "Ask \"why\" behind core concepts across 3 critical prompts to lock in deep Understanding."
      },
      {
        "name": "Cornell Notes",
        "type": "NEW",
        "param": "Cognitive Study · Anytime · Rare",
        "after": "-4⚡ · -1 Vibes · +1 Panic · +7 BJ · +8 Prog",
        "reason": "Clean cue-and-summary notes; pulls 1 study card straight back from your discard pile next phase."
      },
      {
        "name": "Spaced Echo",
        "type": "NEW",
        "param": "Cognitive Study · Anytime · Epic",
        "after": "-3⚡ · -1 Vibes · +1 Panic · +9 BJ (+3 per echo)",
        "reason": "Spaced-repetition card that bounces back every morning with stronger Understanding up to 3 times."
      },
      {
        "name": "Desirable Difficulty",
        "type": "NEW",
        "param": "Cognitive Study · Anytime · Epic",
        "after": "-6⚡ · -3 Vibes · +3 Panic · Sweet Spot +18 BJ",
        "reason": "Push hard on courses sitting in the 20%–70% sweet spot for a huge Understanding jump."
      },
      {
        "name": "Deliberate Practice",
        "type": "NEW",
        "param": "Cognitive Study · Anytime · God Tier",
        "after": "-8⚡ · -4 Vibes · +4 Panic · +22 BJ · +10 Prog",
        "reason": "High-focus drill (needs ≥ 60% Understanding); combos with Office Hours for permanent Mastery Flow."
      },
      {
        "name": "Ad Hominem",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Headache",
        "after": "Passive in Hand: Study Card Stress +2",
        "reason": "Blaming the prof’s attitude as an excuse to stall, spiking Stress on every study card this phase."
      },
      {
        "name": "Straw Man",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Headache",
        "after": "Passive in Hand: Understanding Gain = 0",
        "reason": "Writing off the task as pointless busywork so you rush through learning zero material."
      },
      {
        "name": "Survivorship Bias",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Headache",
        "after": "Passive in Hand: Task Progress Halved (-50%)",
        "reason": "Copying the one lucky slacker who passed anyway, cutting your task progress in half."
      },
      {
        "name": "Appeal to Authority",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Headache",
        "after": "Passive in Hand: Card Stamina Cost +2⚡",
        "reason": "Blindly trusting senior gossip over the syllabus, burning double Stamina on your grind."
      },
      {
        "name": "False Dilemma",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Headache",
        "after": "Passive in Hand: Vibes Tank -2 When Studying",
        "reason": "All-or-nothing perfectionism (\"ace it now or fail forever\"), killing your Vibes every time you study."
      },
      {
        "name": "Pomodoro Technique",
        "type": "BUFF",
        "param": "Course Understanding Bonus",
        "before": "+14%",
        "after": "+15%",
        "reason": "Rounded up so high-credit courses always feel worth it (at least +1 pt)."
      },
      {
        "name": "Temptation Bundling",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Medium (Rare)",
        "after": "High (Common)",
        "reason": "Easier to grab early semester so your Vibes stay steady."
      },
      {
        "name": "The Zeigarnik Effect",
        "type": "BUFF",
        "param": "Understanding Spike & Rarity",
        "before": "+16 pts (Rare)",
        "after": "+20 pts (Common)",
        "reason": "Stops early-semester stalls under 30 pts and shows up more often."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "ADJUST",
        "param": "Streak Scaling & Draw Lock",
        "before": "1st: +8, 2nd: +18, 3rd: +24 (Epic)",
        "after": "8 + (n × 2) streak pts (Rare)",
        "reason": "Cleaner math and 100% guaranteed draw while your streak is alive."
      },
      {
        "name": "The 85% Rule",
        "type": "REWORK",
        "param": "Stats & Finish Effect",
        "before": "+14 Progress (-4 Energy) · Insta-clear regular tasks ≥ 85%",
        "after": "+25 Progress (-5 Energy) · Drops to +1 at ≥ 85% or on Final Thesis · 1x/Chapter (no exhaust)",
        "reason": "Flipped from a closer into a pre-85% powerhouse so you ship good-enough work instead of endlessly tweaking."
      },
      {
        "name": "Ulysses Pact",
        "type": "BUFF",
        "param": "Night Progress Multiplier",
        "before": "2.0x (+100%) (Rare)",
        "after": "2.5x (+150%) (Epic)",
        "reason": "Better payoff for the heavy 6⚡, 4 Stress cost and Night-only rule."
      },
      {
        "name": "The 10-Minute Rule",
        "type": "BUFF",
        "param": "Trigger & Payout",
        "before": "Vibes > 5 (+15% / +10%) (Epic)",
        "after": "Vibes > 3 (+30 Progress / +25 Understanding) (Rare)",
        "reason": "Easier trigger and flat numbers so you feel the burst right away."
      },
      {
        "name": "Eat That Frog!",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Medium (Rare)",
        "after": "Low (Epic)",
        "reason": "Moved to Epic as a top-tier morning heavy-task finisher."
      },
      {
        "name": "Pareto Principle (80/20)",
        "type": "BUFF",
        "param": "Core Material Cap",
        "before": "Max +12 pts",
        "after": "Max +25 pts",
        "reason": "Way bigger reward when locking in on core course material."
      },
      {
        "name": "The 1-3-5 Rule",
        "type": "BUFF",
        "param": "Splash Task & Rest Synergy",
        "before": "+3 to 1 task, 2x rest",
        "after": "+7 to 2 tasks, 2x rest Stamina",
        "reason": "Stronger morning prioritization across multiple active desk tasks."
      },
      {
        "name": "Time Blocking",
        "type": "ADJUST",
        "param": "Progress & Rest Penalty",
        "before": "Progress +35%, Rest -50% (God Tier)",
        "after": "Progress +25%, Rest -25% (Rare)",
        "reason": "Softened the rest penalty so players do not get soft-locked in exhaustion."
      },
      {
        "name": "WOOP Framework",
        "type": "ADJUST",
        "param": "Stress Shield Duration",
        "before": "3 Phases",
        "after": "2 Phases",
        "reason": "Balanced shield length so tough phases still keep their bite."
      },
      {
        "name": "Premortem Analysis",
        "type": "BUFF",
        "param": "Study Multiplier at Stress 9",
        "before": "1.5x (+50%)",
        "after": "1.75x (+75%)",
        "reason": "High-risk plays right on the edge of burnout now pay off big time."
      },
      {
        "name": "Feynman Technique",
        "type": "BUFF",
        "param": "Understanding Bonus",
        "before": "+20% (3 Phases)",
        "after": "+25% (3 Phases)",
        "reason": "Stronger steady Understanding boost across follow-up study moves."
      },
      {
        "name": "Active Recall & Flashcard",
        "type": "BUFF",
        "param": "Self-Quiz Understanding",
        "before": "+12% (Common)",
        "after": "+17% (Rare)",
        "reason": "Self-quizzing now packs a noticeably bigger Understanding punch."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Low (Epic)",
        "after": "Medium (Rare)",
        "reason": "Moved to Rare so reading-focused builds see it more reliably."
      },
      {
        "name": "The Blurting Method",
        "type": "BUFF",
        "param": "Progress per Understanding",
        "before": "+2 Progress per 1 Understanding",
        "after": "+4 Progress per 1 Understanding",
        "reason": "Absorbing material now pushes all active desk tasks twice as fast."
      },
      {
        "name": "Interleaving Method",
        "type": "BUFF",
        "param": "Course-Swap Bonus",
        "before": "+50% Understanding & +4 Progress",
        "after": "+15 Understanding & +10 Progress (+5 per swap)",
        "reason": "Cross-subject grinding now scales cleanly every time you switch courses."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Tiered Box Scaling",
        "before": "Box 1: +8, Box 2: +12, Box 3: +16",
        "after": "Box 1: +10, Box 2: +15, Box 3: +20",
        "reason": "Spaced recall boxes now drop higher points at every level."
      },
      {
        "name": "Mind Mapping",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Medium (Rare)",
        "after": "High (Common)",
        "reason": "Easier for newer players to draft early in Chapter 1."
      },
      {
        "name": "Dual Coding",
        "type": "BUFF",
        "param": "Cross-Course Understanding Copy",
        "before": "Copy +6 Understanding",
        "after": "Copy +10 Understanding",
        "reason": "Visual + text pairing shares more Brain Juice to another random course."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Targeting, Stats & Pool",
        "before": "+39 Progress (-6 Joy, +6 Stress) · Locked to Day 16",
        "after": "Regular +100 / Thesis (<85%) +40 (-8 Joy, +7 Stress) · General Draft (1-Use Burn)",
        "reason": "Moved into the general draft as a one-shot panic button—instantly clears normal tasks or rockets your Thesis toward that 85% clutch."
      },
      {
        "name": "Eisenhower Matrix",
        "type": "BUFF",
        "param": "Passive Task Progress Bonus",
        "before": "Flat +4 (3 Phases)",
        "after": "Flat +8 (3 Phases)",
        "reason": "Doubled the passive task boost for the next 3 phases."
      },
      {
        "name": "Structured Procrastination",
        "type": "BUFF",
        "param": "Side-Task Progress Splash",
        "before": "+12% to 2 desk tasks (Rare)",
        "after": "Flat +15 to 2 random tasks (desk/drawer, Epic)",
        "reason": "Now hits tasks sitting in your Drawer without needing to pin them first."
      },
      {
        "name": "Action Method Sprint",
        "type": "BUFF",
        "param": "Stamina Threshold & Burst",
        "before": "Stamina > 7 (Bonus +8)",
        "after": "Stamina ≥ 8 (Bonus +10, Total +21)",
        "reason": "Rewards high-stamina turns with an instant burst of progress."
      },
      {
        "name": "Ivy Lee Method",
        "type": "BUFF",
        "param": "Night Task Boost",
        "before": "+6 Progress (Rare)",
        "after": "+10 Progress (Epic)",
        "reason": "Nighttime priority planning sets up stronger momentum for tomorrow morning."
      },
      {
        "name": "Flow State Sprint",
        "type": "BUFF",
        "param": "Stress Cap, Progress & Lock",
        "before": "Stress < 6, +6 Progress, Lock 1 Phase",
        "after": "Stress < 4, +10 Progress, Lock 2 Phases",
        "reason": "Locked-in flow now shields against Stress for 2 full phases."
      },
      {
        "name": "Kanban Focus",
        "type": "BUFF",
        "param": "Active Desk Task Multiplier",
        "before": "4x per active task",
        "after": "6x per active task (1: +6, 2: +12, 3: +18)",
        "reason": "Rewards bold players juggling multiple active tasks on the desk."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "BUFF",
        "param": "Stamina Cost & Post-Lecture Combo",
        "before": "Cost 4⚡, 2x Understanding (Rare)",
        "after": "Cost 0⚡ (FREE), 2x Understanding, +2⚡, -3 Stress, +2 Vibes (Epic)",
        "reason": "Built as a super-satisfying zero-cost follow-up right after class."
      },
      {
        "name": "Biological Prime Time",
        "type": "BUFF",
        "param": "Circadian Phase Scaling",
        "before": "Small values (+2 Vibes, +6 Progress) (Rare)",
        "after": "Morning +5V/+15U, Noon +15P/+20U, Afternoon +6⚡/-4S, Night -10S/-5V/+6⚡ (Epic)",
        "reason": "Way stronger time-of-day payoffs matching real student energy waves."
      },
      {
        "name": "Parkinson's Law",
        "type": "BUFF",
        "param": "Deadline Window & Panic Surge",
        "before": "≤ 1 Day left (Bonus +10) (Rare)",
        "after": "≤ 2 Days left (Bonus +12, Total +26) (Epic)",
        "reason": "Widened the clutch window to 8 phases for last-stretch task finishes."
      },
      {
        "name": "Habit Stacking",
        "type": "BUFF",
        "param": "Stacking Progress per Use",
        "before": "+4 / stack (Rare)",
        "after": "+6 / stack (+6 on 2nd, +12 on 3rd, +18 on 4th) (Epic)",
        "reason": "Rewards steady habit chains with stronger compounding progress."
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
