// src/data/locales/warta_en.ts — Developer Update Notes (English)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Updates",
    "mastheadBadge": "Official Developer Patch Notes",
    "mastheadLine": "Jadwal-In! Transparent Changelog · Edition V2.3 · 6-Language Localization & Polish",
    "title": "Update Notes",
    "activeVersionPill": "VERSION 2.3 ACTIVE",
    "prevPageTitle": "Previous Page",
    "nextPageTitle": "Next Page",
    "closeTitle": "Close Update Notes",
    "footerBadge": "DEV NOTE",
    "closeButton": "Close Notes"
  },
  "tabs": [
    {
      "id": "latest",
      "pageLabel": "P. 01",
      "label": "Update V2.3",
      "sub": "6 Languages & L10n",
      "footerTip": "Open Settings from the Main Menu or Pause Menu anytime to switch between all 6 supported languages."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tuning & New",
      "sub": "25 New & 32 Tuned",
      "footerTip": "Use the New, Buff, Adjust, or Rework filters and search box to inspect every card change and developer reason."
    },
    {
      "id": "app",
      "pageLabel": "P. 03",
      "label": "Jadwal-In App",
      "sub": "app.jadwalin.xyz",
      "footerTip": "Visit app.jadwalin.xyz for the real-world student task & schedule manager — free and ad-free."
    }
  ],
  "latest": {
    "badge": "LATEST RELEASE · V2.3",
    "subtitle": "6-Language Localization & System Polish",
    "headline": "Jadwal-In! Now Fully Available in 6 Languages with Major Polish!",
    "summary": "Version 2.3 completes full 6-language localization (Indonesian, English, Street English, Simplified Chinese, Japanese, and Mexican Spanish) across study cards, scientific references, 158 Achievements, action logs, rest effects, floating alerts, and interactive tutorial progression.",
    "pillarHeader": "V2.3 KEY RELEASE PILLARS",
    "highlights": [
      {
        "categoryKey": "L10N",
        "badgeLabel": "6 Languages",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Full 6-Locale Localization",
        "desc": "All UI, Visual Novel stories, 158 Achievements, and Update Notes are localized to match each language register."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Cards & Science",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Physical Cards & Real-World Science",
        "desc": "Canonical English card titles, concise 1-sentence physical card descriptions, and full localized scientific explanations."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Logs & Badges",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Action Logs, Rest Effects & Alerts",
        "desc": "Rest outcome special effects, Logical Fallacy penalties, and floating stat badges now adapt seamlessly to your active language."
      },
      {
        "categoryKey": "FIX",
        "badgeLabel": "Fixes",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Interactive Tutorial & Menu Cleanup",
        "desc": "Fixed post-Pomodoro turn-in tutorial progression, removed duplicate quest banners, and centralized language switching in Settings."
      }
    ],
    "changesHeader": "V2.3 DETAILED CHANGELOG & FIXES:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "6 Active Languages Supported",
        "categoryKey": "L10N",
        "categoryLabel": "6 Languages",
        "desc": "Play in Indonesian, Formal English, Street English, Simplified Chinese, Japanese, or Mexican Spanish with zero save-state risk."
      },
      {
        "title": "Localized Scientific References",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cards & Science",
        "desc": "Real-world cognitive science definitions and study applications in the Gallery now follow your chosen language."
      },
      {
        "title": "Clean Canonical Card Naming",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cards & Science",
        "desc": "Removed internal ID tags and redundant parenthetical translations on study techniques and Logical Fallacy cards."
      },
      {
        "title": "Rest Effects & Action Log Translation",
        "categoryKey": "UX",
        "categoryLabel": "Logs & Badges",
        "desc": "All 19+ special rest effects in RestOutcomeModal and ActionLog entries now render in your active language."
      },
      {
        "title": "Multi-Language Fallacy Alerts",
        "categoryKey": "UX",
        "categoryLabel": "Logs & Badges",
        "desc": "Floating penalty badges for Straw Man, Survivorship Bias, Ad Hominem, Appeal to Authority, and False Dilemma are fully localized."
      },
      {
        "title": "Centralized Language Settings",
        "categoryKey": "UX",
        "categoryLabel": "Logs & Badges",
        "desc": "Removed the redundant home-screen language button so Settings serves as the single clean place to switch languages."
      },
      {
        "title": "Tutorial Pomodoro Turn-In Fix",
        "categoryKey": "FIX",
        "categoryLabel": "Fixes",
        "desc": "Restored the #tutorial-turnin-button target after executing Pomodoro and removed the redundant floating quest banner."
      },
      {
        "title": "Streamlined 3-Page Update Notes",
        "categoryKey": "FIX",
        "categoryLabel": "Fixes",
        "desc": "Reorganized Update Notes into 3 focused pages: Latest Release, Card Tuning & New Cards, and the Jadwal-In Task Manager App."
      }
    ]
  },
  "cards": {
    "filterPrefix": "Filter:",
    "filterLabels": {
      "ALL": "All",
      "NEW": "New",
      "BUFF": "Buffs",
      "ADJUST": "Adjustments",
      "REWORK": "Rework"
    },
    "typeBadges": {
      "NEW": "NEW CARD",
      "BUFF": "BUFF",
      "ADJUST": "ADJUST",
      "REWORK": "REWORK"
    },
    "searchPlaceholder": "Search card name (e.g. Pomodoro, Cramming)...",
    "emptyTemplate": "No card patch notes found for \"{query}\".",
    "paramPrefix": "Changed:",
    "notes": [
      {
        "name": "Sleep Consolidation",
        "type": "NEW",
        "param": "Health & Recovery · Night · Master",
        "after": "+3⚡ · +1 Joy · -3 Stress",
        "reason": "Locks Mental Burden at 1 for all of tomorrow, clears Sleep Debt, and grants a morning Understanding boost based on today’s study sessions (1x per Chapter)."
      },
      {
        "name": "Power Nap (NSDR)",
        "type": "NEW",
        "param": "Health & Recovery · Noon · Rare",
        "after": "+4⚡ · -2 Stress · +2 Understanding",
        "reason": "A short midday nap that refreshes your mind and boosts Understanding gained on your next study action."
      },
      {
        "name": "Exercise Snack",
        "type": "NEW",
        "param": "Health & Recovery · Anytime · Common",
        "after": "-1⚡ · +2 Joy · -3 Stress · +1 Understanding",
        "reason": "Quick stretching between study blocks that adds +1 card to your next hand and boosts Progress on your next action."
      },
      {
        "name": "Nature Break",
        "type": "NEW",
        "param": "Health & Recovery · Anytime · Common",
        "after": "+1⚡ · +3 Joy · -3 Stress",
        "reason": "Stepping outside for fresh air grants 1 free Reroll on your next phase (with an extra bonus right after studying)."
      },
      {
        "name": "Incubation Walk",
        "type": "NEW",
        "param": "Health & Recovery · Afternoon · Epic",
        "after": "-2⚡ · +2 Joy · -2 Stress · +6 Und / +25 Prog",
        "reason": "An afternoon walk lets your subconscious untangle medium-to-large tasks, with a higher chance of a breakthrough after resting."
      },
      {
        "name": "Peer Teaching",
        "type": "NEW",
        "param": "Social & Peer Learning · Anytime · Epic",
        "after": "-5⚡ · +2 Joy · +2 Stress · +12 Und · +5 Prog",
        "reason": "Teach a classmate; if you just studied the same course, Understanding gains surge by 1.5x."
      },
      {
        "name": "Study Group",
        "type": "NEW",
        "param": "Social & Peer Learning · Anytime · Epic",
        "after": "-4⚡ · +3 Joy · -1 Stress · +7 Und · +12 Prog",
        "reason": "Group session that advances your chosen task while also chipping away at 1 other desk task (watch out for off-topic chatter!)."
      },
      {
        "name": "Office Hours",
        "type": "NEW",
        "param": "Social & Peer Learning · Noon · Rare",
        "after": "-3⚡ · +1 Joy · -2 Stress · +5 Und · +6 Prog",
        "reason": "Visit your lecturer at noon; guarantees 1 Cognitive/Metacognition card next phase and unlocks the Deliberate Practice combo."
      },
      {
        "name": "If-Then Plan",
        "type": "NEW",
        "param": "Execution & Focus · Morning · Epic",
        "after": "-2⚡ · -1 Stress · +4 Prog (+12 when fulfilled)",
        "reason": "Set 1 morning commitment; fulfilling it within 2 days triggers a major automatic task surge."
      },
      {
        "name": "Environment Design",
        "type": "NEW",
        "param": "Execution & Focus · Anytime · Epic",
        "after": "-2⚡ · +1 Joy · -1 Stress (3 Phases)",
        "reason": "Clear your desk and put away distractions; for 3 phases, all study cards gain bonus Progress and reduced Stress."
      },
      {
        "name": "Freewriting Sprint",
        "type": "NEW",
        "param": "Execution & Focus · Anytime · Common",
        "after": "-4⚡ · +1 Joy · -2 Stress · +14 Progress",
        "reason": "Write an uncensored rough draft to break blank-page paralysis; Progress increases by 1.5x if the task is still at 0%."
      },
      {
        "name": "Self-Compassion Break",
        "type": "NEW",
        "param": "Self-Regulation & Psychology · Anytime · Epic",
        "after": "+1⚡ · +2 Joy · -5 Stress",
        "reason": "Be kind to yourself when overwhelmed; sharply lowers Stress and clears 1 Mental Debuff."
      },
      {
        "name": "Error Log",
        "type": "NEW",
        "param": "Metacognition & Reflection · Anytime · Rare",
        "after": "-3⚡ · -1 Joy · +4 Understanding · +3 Progress",
        "reason": "Analyze mistakes in depth; narrows your next hand to single-minded focus with a 1.5x Understanding boost."
      },
      {
        "name": "Practice Test",
        "type": "NEW",
        "param": "Metacognition & Reflection · Anytime · Epic",
        "after": "-5⚡ · -2 Joy · +2 Stress · Choose Difficulty",
        "reason": "Self-test with Easy, Medium, or Hard questions; pass odds rise alongside your course Understanding."
      },
      {
        "name": "Judgment of Learning",
        "type": "NEW",
        "param": "Metacognition & Reflection · Anytime · Epic",
        "after": "-3⚡ · +1 Stress · Predict Mastery",
        "reason": "Test your metacognitive calibration by predicting your mastery level to earn bonus Understanding and a free Reroll."
      },
      {
        "name": "Elaborative Interrogation",
        "type": "NEW",
        "param": "Cognitive Study Methods · Anytime · Rare",
        "after": "-4⚡ · -2 Joy · +2 Stress · +7 to +14 Understanding",
        "reason": "Question the \"why\" behind course concepts through 3 critical prompts for deeper Understanding."
      },
      {
        "name": "Cornell Notes",
        "type": "NEW",
        "param": "Cognitive Study Methods · Anytime · Rare",
        "after": "-4⚡ · -1 Joy · +1 Stress · +7 Und · +8 Prog",
        "reason": "Structured cue-and-summary note-taking; returns 1 study card from your discard pile to your hand next phase."
      },
      {
        "name": "Spaced Echo",
        "type": "NEW",
        "param": "Cognitive Study Methods · Anytime · Epic",
        "after": "-3⚡ · -1 Joy · +1 Stress · +9 Und (+3 per return)",
        "reason": "A spaced-repetition echo card that returns every morning with growing Understanding up to 3 times."
      },
      {
        "name": "Desirable Difficulty",
        "type": "NEW",
        "param": "Cognitive Study Methods · Anytime · Epic",
        "after": "-6⚡ · -3 Joy · +3 Stress · Sweet Spot +18 Und",
        "reason": "Challenge yourself on courses in the 20%–70% mastery sweet spot for a massive Understanding leap."
      },
      {
        "name": "Deliberate Practice",
        "type": "NEW",
        "param": "Cognitive Study Methods · Anytime · Master",
        "after": "-8⚡ · -4 Joy · +4 Stress · +22 Und · +10 Prog",
        "reason": "High-intensity focused practice (requires ≥ 60% Understanding); pairs with Office Hours to activate permanent Mastery Flow."
      },
      {
        "name": "Ad Hominem",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Mental Burden",
        "after": "Passive in Hand: Study Card Stress +2",
        "reason": "Blaming the lecturer’s personality as an excuse to procrastinate, raising Stress on every study action this phase."
      },
      {
        "name": "Straw Man",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Mental Burden",
        "after": "Passive in Hand: Understanding Gain = 0",
        "reason": "Dismissing the assignment as pointless busywork, causing you to rush through without absorbing any Understanding."
      },
      {
        "name": "Survivorship Bias",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Mental Burden",
        "after": "Passive in Hand: Task Progress Halved (-50%)",
        "reason": "Copying the rare few who got lucky while procrastinating, cutting your task progress rate in half."
      },
      {
        "name": "Appeal to Authority",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Mental Burden",
        "after": "Passive in Hand: Card Energy Cost +2⚡",
        "reason": "Blindly following a senior’s rumor without checking the syllabus, wasting double the Energy on your work."
      },
      {
        "name": "False Dilemma",
        "type": "NEW",
        "param": "Logical Fallacy (Passive in Hand) · Passive · Mental Burden",
        "after": "Passive in Hand: Joy Drops -2 When Studying",
        "reason": "All-or-nothing perfectionism (\"perfect today or total failure\"), draining Joy every time you try to study."
      },
      {
        "name": "Pomodoro Technique",
        "type": "BUFF",
        "param": "Course Understanding Bonus",
        "before": "+14%",
        "after": "+15%",
        "reason": "Rounded up so high-credit courses always feel efficient (minimum +1 pt)."
      },
      {
        "name": "Temptation Bundling",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Medium (Rare)",
        "after": "High (Common)",
        "reason": "Made easier to draft early in the semester to help stabilize mood and Joy."
      },
      {
        "name": "The Zeigarnik Effect",
        "type": "BUFF",
        "param": "Understanding Spike & Rarity",
        "before": "+16 pts (Rare)",
        "after": "+20 pts (Common)",
        "reason": "Prevents early-semester stalls when Understanding is under 30 pts and appears more reliably."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "ADJUST",
        "param": "Streak Scaling & Draw Guarantee",
        "before": "1st: +8, 2nd: +18, 3rd: +24 (Epic)",
        "after": "8 + (n × 2) streak pts (Rare)",
        "reason": "Simplified formula and guaranteed 100% draw into hand while your chain streak is active."
      },
      {
        "name": "The 85% Rule",
        "type": "REWORK",
        "param": "Stats & Completion Effect",
        "before": "+14 Progress (-4 Energy) · Instant finish on regular tasks ≥ 85%",
        "after": "+25 Progress (-5 Energy) · Drops to +1 on tasks ≥ 85% or Final Thesis · 1x/Chapter (no exhaust)",
        "reason": "Shifted from a finisher into an early core-progress driver below 85%, encouraging timely submission instead of over-polishing."
      },
      {
        "name": "Ulysses Pact",
        "type": "BUFF",
        "param": "Night Progress Multiplier",
        "before": "2.0x (+100%) (Rare)",
        "after": "2.5x (+150%) (Epic)",
        "reason": "Better rewards the steep 6⚡, 4 Stress cost and Night-only restriction."
      },
      {
        "name": "The 10-Minute Rule",
        "type": "BUFF",
        "param": "Trigger Condition & Payout",
        "before": "Joy > 5 (+15% / +10%) (Epic)",
        "after": "Joy > 3 (+30 Progress / +25 Understanding) (Rare)",
        "reason": "Easier trigger condition and flat payouts so the burst is immediately felt."
      },
      {
        "name": "Eat That Frog!",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Medium (Rare)",
        "after": "Low (Epic)",
        "reason": "Adjusted to Epic tier as a premier morning heavy-task closer."
      },
      {
        "name": "Pareto Principle (80/20)",
        "type": "BUFF",
        "param": "Core Material Cap",
        "before": "Max +12 pts",
        "after": "Max +25 pts",
        "reason": "Gives a much stronger payoff when focusing deeply on core course material."
      },
      {
        "name": "The 1-3-5 Rule",
        "type": "BUFF",
        "param": "Splash Task & Rest Synergy",
        "before": "+3 to 1 task, 2x rest",
        "after": "+7 to 2 tasks, 2x rest Energy",
        "reason": "Strengthens morning prioritization across multiple active desk tasks."
      },
      {
        "name": "Time Blocking",
        "type": "ADJUST",
        "param": "Progress & Rest Penalty",
        "before": "Progress +35%, Rest -50% (Master)",
        "after": "Progress +25%, Rest -25% (Rare)",
        "reason": "Lightened the rest penalty so players do not get trapped in an exhaustion spiral."
      },
      {
        "name": "WOOP Framework",
        "type": "ADJUST",
        "param": "Stress Cap Lock Duration",
        "before": "3 Phases",
        "after": "2 Phases",
        "reason": "Balanced stress-shield duration so challenge phases keep their tension."
      },
      {
        "name": "Premortem Analysis",
        "type": "BUFF",
        "param": "Study Multiplier at Stress 9",
        "before": "1.5x (+50%)",
        "after": "1.75x (+75%)",
        "reason": "High-risk plays right on the edge of burnout now pay off much harder."
      },
      {
        "name": "Feynman Technique",
        "type": "BUFF",
        "param": "Understanding Bonus",
        "before": "+20% (3 Phases)",
        "after": "+25% (3 Phases)",
        "reason": "Boosts steady Understanding gains across all follow-up study actions."
      },
      {
        "name": "Active Recall & Flashcard",
        "type": "BUFF",
        "param": "Self-Test Understanding Bonus",
        "before": "+12% (Common)",
        "after": "+17% (Rare)",
        "reason": "Active self-testing now delivers a noticeably stronger Understanding jump."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Low (Epic)",
        "after": "Medium (Rare)",
        "reason": "Shifted to Rare so reading-heavy builds can find it more consistently."
      },
      {
        "name": "The Blurting Method",
        "type": "BUFF",
        "param": "Progress per Understanding",
        "before": "+2 Progress per 1 Understanding",
        "after": "+4 Progress per 1 Understanding",
        "reason": "Absorbing course material now accelerates all active desk tasks twice as fast."
      },
      {
        "name": "Interleaving Method",
        "type": "BUFF",
        "param": "Course-Switching Bonus",
        "before": "+50% Understanding & +4 Progress",
        "after": "+15 Understanding & +10 Progress (+5 per switch)",
        "reason": "Cross-subject studying now scales smoothly with every course switch."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Tiered Box Scaling",
        "before": "Box 1: +8, Box 2: +12, Box 3: +16",
        "after": "Box 1: +10, Box 2: +15, Box 3: +20",
        "reason": "Long-term spaced recall boxes now yield higher points at every tier."
      },
      {
        "name": "Mind Mapping",
        "type": "ADJUST",
        "param": "Card Rarity",
        "before": "Medium (Rare)",
        "after": "High (Common)",
        "reason": "Makes foundational concept-mapping easier for new players to draft in Chapter 1."
      },
      {
        "name": "Dual Coding",
        "type": "BUFF",
        "param": "Cross-Course Understanding Copy",
        "before": "Copy +6 Understanding",
        "after": "Copy +10 Understanding",
        "reason": "Visual + verbal pairing shares more Understanding with another random course."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Targeting, Stats & Availability",
        "before": "+39 Progress (-6 Joy, +6 Stress) · Guaranteed Day 16",
        "after": "Regular +100 / Thesis (<85%) +40 (-8 Joy, +7 Stress) · General Draft (1-Use Exhaust)",
        "reason": "Now enters the general draft as a single-use emergency exhaust card to finish regular tasks outright or push Final Thesis toward the 85% clutch threshold."
      },
      {
        "name": "Eisenhower Matrix",
        "type": "BUFF",
        "param": "Passive Task Progress Bonus",
        "before": "Flat +4 (3 Phases)",
        "after": "Flat +8 (3 Phases)",
        "reason": "Doubled the passive task boost over the next 3 phases."
      },
      {
        "name": "Structured Procrastination",
        "type": "BUFF",
        "param": "Side-Task Progress Splash",
        "before": "+12% to 2 desk tasks (Rare)",
        "after": "Flat +15 to 2 random tasks (desk/drawer, Epic)",
        "reason": "Can now advance tasks stored in the Task Drawer without pinning them first."
      },
      {
        "name": "Action Method Sprint",
        "type": "BUFF",
        "param": "Energy Threshold & Burst",
        "before": "Energy > 7 (Bonus +8)",
        "after": "Energy ≥ 8 (Bonus +10, Total +21)",
        "reason": "Rewards high-stamina turns with an instant burst of task progress."
      },
      {
        "name": "Ivy Lee Method",
        "type": "BUFF",
        "param": "Night Task Boost",
        "before": "+6 Progress (Rare)",
        "after": "+10 Progress (Epic)",
        "reason": "Evening 6-priority planning sets up stronger momentum for the next morning."
      },
      {
        "name": "Flow State Sprint",
        "type": "BUFF",
        "param": "Stress Threshold, Progress & Lock",
        "before": "Stress < 6, +6 Progress, Lock 1 Phase",
        "after": "Stress < 4, +10 Progress, Lock 2 Phases",
        "reason": "Deep focus immersion now shields against Stress for 2 full phases."
      },
      {
        "name": "Kanban Focus",
        "type": "BUFF",
        "param": "Active Desk Task Multiplier",
        "before": "4x per active task",
        "after": "6x per active task (1: +6, 2: +12, 3: +18)",
        "reason": "Rewards players who juggle multiple active tasks on the desk at once."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "BUFF",
        "param": "Energy Cost & Post-Lecture Combo",
        "before": "Cost 4⚡, 2x Understanding (Rare)",
        "after": "Cost 0⚡ (FREE), 2x Understanding, +2⚡, -3 Stress, +2 Joy (Epic)",
        "reason": "Designed as a rewarding zero-cost follow-up right after lectures or intense study."
      },
      {
        "name": "Biological Prime Time",
        "type": "BUFF",
        "param": "Circadian Phase Scaling",
        "before": "Small values (+2 Joy, +6 Progress) (Rare)",
        "after": "Morning +5J/+15U, Noon +15P/+20U, Afternoon +6⚡/-4S, Night -10S/-5J/+6⚡ (Epic)",
        "reason": "Stronger time-of-day payoffs reflecting natural student energy rhythms."
      },
      {
        "name": "Parkinson's Law",
        "type": "BUFF",
        "param": "Deadline Window & Panic Surge",
        "before": "≤ 1 Day left (Bonus +10) (Rare)",
        "after": "≤ 2 Days left (Bonus +12, Total +26) (Epic)",
        "reason": "Widened the trigger window to 8 phases for clutch deadline finishes."
      },
      {
        "name": "Habit Stacking",
        "type": "BUFF",
        "param": "Stacking Progress per Use",
        "before": "+4 / stack (Rare)",
        "after": "+6 / stack (+6 on 2nd, +12 on 3rd, +18 on 4th) (Epic)",
        "reason": "Rewards consistent habit chains with stronger compounding progress."
      }
    ]
  },
  "app": {
    "leftBadge": "REAL-WORLD UTILITY",
    "leftTag": "FREE · NO ADS · LOCAL STORAGE",
    "leftHeadline": "Bring Anti-Procrastination Habits to Real Life with the Jadwal-In App!",
    "leftSummary": "Alongside this simulation game, we maintain an ad-free web companion that stores your data locally in your browser to help manage real class schedules and assignment deadlines.",
    "features": [
      {
        "title": "01 · COURSE & DEADLINE CALENDAR",
        "badge": "ORGANIZED",
        "desc": "Track class times, lecture rooms, and assignment deadlines in one clean daily view."
      },
      {
        "title": "02 · ANTI-PANIC TASK CHUNKING",
        "badge": "NO OVERWHELM",
        "desc": "Break theses or large projects into small, concrete steps just like Task Chunking in-game."
      },
      {
        "title": "03 · LIGHTWEIGHT & OPEN TO FEEDBACK",
        "badge": "LOCAL PRIVACY",
        "desc": "Runs fast on mobile or desktop browsers with zero trackers, zero ads, and continuous updates from player feedback."
      }
    ],
    "rightBadge": "OFFICIAL COMPANION APP",
    "rightHeadline": "Jadwal-In Web App",
    "rightSubheadline": "Student Time-Management Companion",
    "rightQuote": "“Manage your real classes and chip away at heavy assignments early using the same science-backed habits.”",
    "rightTipLabel": "TRANSPARENCY & ACCESS",
    "rightTipText": "100% Free · Zero Ads · Works directly in your browser with no heavy setup.",
    "rightCta": "OPEN JADWAL-IN WEB APP",
    "rightUrlLabel": "app.jadwalin.xyz"
  }
};
