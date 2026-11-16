// src/data/locales/warta_en.ts — Developer Update Notes (English)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Updates",
    "mastheadBadge": "Official Developer Patch Notes",
    "mastheadLine": "Jadwal-In! Transparent Changelog · Edition V2.5 · Full Balance Overhaul, 8 New Events & Card Timers",
    "title": "Update Notes",
    "activeVersionPill": "VERSION 2.5 ACTIVE",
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
      "label": "Update V2.5",
      "sub": "Balance & 8 Events",
      "footerTip": "Multipliers stay uncapped! Watch the new top-bar Card Lock timers and explore 8 new Campus Events."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tuning V2.5",
      "sub": "17 Card Updates",
      "footerTip": "Use the Buff, Adjust, or Rework filters and search box to inspect every card change and developer reason."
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
    "badge": "LATEST RELEASE · V2.5",
    "subtitle": "Comprehensive Balance Pass, 8 New Campus Events & Card Lock Chips",
    "headline": "Major V2.5 Balance Update: 17 Cards Tuned, Equalized Lab Reactions & 8 New Events!",
    "summary": "Version 2.5 delivers a comprehensive balance overhaul while keeping combo multipliers completely uncapped: 17 cards rebalanced, dedicated Card Lock countdown badges in the top bar, all 10 Pia lab reactions balanced via 10,000 simulated runs, smoother grade bands with >100 over-cap score bonuses, and 8 new Campus Events!",
    "pillarHeader": "V2.5 KEY RELEASE PILLARS",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Cards",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "17 Card Tweaks & Uncapped Multipliers",
        "desc": "Rule of 85, Ivy Lee, Biological Prime Time, Seinfeld, Feynman, Leitner, and Side Hustle tuned while multipliers remain uncapped."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Top Bar",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Card Lock Countdown Badges",
        "desc": "Each locked card (Chapter limit, cycle wait, delayed echo, or permanent use) displays its own chip with remaining days until return."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Characters",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Character Tuning & Equalized Lab Reactions",
        "desc": "Pure buffs for Celyn, 3-turn Zone for Sheva, 2x Hangout odds for Raden, balanced Fabian/Nirmala/Divan, and 10 equal A-tier Pia reactions."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Events",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "8 New Campus Events, Conditions & Rests",
        "desc": "Deadline extensions (+4 phases), conditional quizzes (>=50% mastery), 50/50 advisor adaptation, plus updated The Zone, Calm Noon, and Rest outcomes."
      }
    ],
    "changesHeader": "V2.5 DETAILED CHANGELOG & REBALANCING:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "Top-Bar Card Lock Countdown Chips",
        "categoryKey": "UX",
        "categoryLabel": "Top Bar",
        "desc": "Shows 1 chip per locked card with remaining days (or permanent mark) separated cleanly from Condition icons, disappearing once unlocked."
      },
      {
        "title": "Uncapped Multipliers & 17 Card Adjustments",
        "categoryKey": "FEATURE",
        "categoryLabel": "Cards",
        "desc": "Combo multipliers stay unlimited; rebalanced Rule of 85, Ivy Lee, Prime Time, All-Nighter, Ulysses Pact, SQ3R, Feynman, Seinfeld, Leitner, Blurting, Premortem, Rubber Duck, Study Group, Task Chunking, Zeigarnik, and Side Hustle."
      },
      {
        "title": "Spaced Echo Deferred Return Reliability Fix",
        "categoryKey": "FIX",
        "categoryLabel": "Bug Fix",
        "desc": "Deferred cards now return cleanly after 2 full days even when the Morning phase was skipped."
      },
      {
        "title": "Character Buffs & Rebalances",
        "categoryKey": "FEATURE",
        "categoryLabel": "Characters",
        "desc": "Celyn gains +10% Comprehension on >=10P plays & +0.05 GPA on Thesis completion; Sheva holds The Zone for 3 phases; Raden sees 2x Hangout weights; Fabian, Nirmala & Divan adjusted."
      },
      {
        "title": "10 Equalized Chemistry Lab Reactions for Pia",
        "categoryKey": "FEATURE",
        "categoryLabel": "Lab Reactions",
        "desc": "Verified across 10,000 seeded runs: all 10 reactions (including recoverable Le Chatelier, Morning-only Hydroxide cap, and locked-Night Fractional) sit evenly within ±10%."
      },
      {
        "title": "Smoother Grade Bands & Over-Cap Score Bonus",
        "categoryKey": "UX",
        "categoryLabel": "Grading",
        "desc": "Split 26-90 thresholds into 6 smoother bands and awarded +50 Final Score per 10 Comprehension above 100."
      },
      {
        "title": "The Zone, Calm Noon, Task Freeze & Mental Burden",
        "categoryKey": "FEATURE",
        "categoryLabel": "Conditions",
        "desc": "The Zone activates at Joy >= 7 & Stress <= 4 (+5 Progress); Calm Noon grants -3 Stress & +4 Night Progress with 1-day cooldown; Task Freeze scales Joy rest to 75% (min +2); Mental Burden > 6 cuts -10%/pt (cap -40%, Nindya immune)."
      },
      {
        "title": "Quick Rest Outcome Balancing",
        "categoryKey": "UX",
        "categoryLabel": "Rest",
        "desc": "Power Nap Noon (+3 Energy), Deep Sleep Night (+1 Joy), Doomscrolling (40% +1 Joy, Medium), and Food Coma (-10% Progress, Medium)."
      },
      {
        "title": "8 New Interactive Campus Events",
        "categoryKey": "FEATURE",
        "categoryLabel": "Events",
        "desc": "Includes Scholarship Applicant (-1 daily Stress), Commanding Respect (+1 Understanding/play), Pop Quiz (>=50% bonus), Deadline Extension (+4 phases), Career Webinar, and 50/50 Advisor Switch."
      },
      {
        "title": "Legacy Campus Event Adjustments",
        "categoryKey": "FIX",
        "categoryLabel": "Events",
        "desc": "Rebalanced choice B tradeoffs on Library War, Health Emergency, and Tech Internship events."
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
      "REWORK": "Reworks"
    },
    "typeBadges": {
      "NEW": "NEW CARD",
      "BUFF": "BUFF",
      "ADJUST": "ADJUSTED",
      "REWORK": "REWORK"
    },
    "searchPlaceholder": "Search card name (e.g. Rule of 85, Ivy Lee)...",
    "emptyTemplate": "No card notes found matching \"{query}\".",
    "paramPrefix": "Scope:",
    "notes": [
      {
        "name": "Ivy Lee Method",
        "type": "REWORK",
        "param": "Cost, Morning Discount & Target",
        "before": "0 E · +2 Joy · -2 Stress · -50% E tomorrow · +10P all tasks",
        "after": "-2 E · +1 Joy · -1 Stress · -1 E tomorrow · +6P on chosen task",
        "reason": "Prevents zero-cost loops while focusing the Morning bonus onto your priority assignment."
      },
      {
        "name": "Biological Prime Time",
        "type": "REWORK",
        "param": "Usage Limit & 4-Phase Scaling",
        "before": "0 Energy unlimited uses across semester",
        "after": "1x per Chapter · Very Low rarity · Balanced Pagi/Siang/Sore/Malam scaling",
        "reason": "Keeps its signature circadian versatility while preventing repeated free plays every cycle."
      },
      {
        "name": "All-Nighter Cramming",
        "type": "ADJUST",
        "param": "Regular Task & Thesis Output",
        "before": "Regular +100 Progress · Thesis (<85%) +40",
        "after": "Regular +70 Progress · Thesis (<85%) +30 (still 1x/semester)",
        "reason": "Keeps it as a clutch once-per-semester emergency finisher without trivializing big projects."
      },
      {
        "name": "Ulysses Pact",
        "type": "ADJUST",
        "param": "Night Progress Multiplier",
        "before": "All Night Progress x2.5 (+150%)",
        "after": "All Night Progress x2.0 (+100%) — stacks uncapped",
        "reason": "Preserves unlimited combo stacking while tuning the base Night multiplier in line with other options."
      },
      {
        "name": "Rule of 85",
        "type": "ADJUST",
        "param": "Card Rename & Base Stats",
        "before": "Named The 85% Rule · +25 Progress · +3 Stress",
        "after": "Renamed Rule of 85 · +22 Progress · +4 Stress · 1x/Chapter",
        "reason": "Separates the card name from the Thesis 85% submit rule and balances its burst output."
      },
      {
        "name": "SQ3R Method",
        "type": "ADJUST",
        "param": "Rarity & Progress",
        "before": "Medium rarity · +18 base Progress",
        "after": "Low rarity · +15 base Progress (+8 Understanding kept)",
        "reason": "Aligns strength and availability for late-night deep review."
      },
      {
        "name": "Study Group",
        "type": "ADJUST",
        "param": "Output & Chatter Odds",
        "before": "+7 Understanding · +12 Progress · 20%/35% chatter",
        "after": "+6 Understanding · +10 Progress · 25%/40% chatter",
        "reason": "Balances dual-course spillover so solo study cards remain competitive."
      },
      {
        "name": "Rubber Duck Debugging",
        "type": "ADJUST",
        "param": "Energy & Stress Cost",
        "before": "-4 Energy · 0 Stress · 2x Understanding",
        "after": "-5 Energy · +1 Stress · 2x Understanding",
        "reason": "Adds a fair cost to doubling all Understanding gains."
      },
      {
        "name": "Seinfeld Strategy",
        "type": "BUFF",
        "param": "Cost, Joy & Streak Bonus",
        "before": "-3 Energy · -2 Joy · +2 Stress",
        "after": "-2 Energy · 0 Joy · +1 Stress · 2+ consecutive plays add +2 Progress",
        "reason": "Removes the harsh Joy drain so daily consistency chains feel rewarding."
      },
      {
        "name": "Metode Feynman",
        "type": "BUFF",
        "param": "Energy Cost & Calm Bonus",
        "before": "-6 Energy",
        "after": "-5 Energy · Instant +2 Understanding if Stress <= 3",
        "reason": "Makes Feynman more affordable and rewards staying calm."
      },
      {
        "name": "Zeigarnik Effect",
        "type": "BUFF",
        "param": "Starter Progress & Stress",
        "before": "+10 base Progress · +4 Stress",
        "after": "+12 base Progress · +3 Stress",
        "reason": "Boosts early task-starter value when course mastery is still low."
      },
      {
        "name": "Task Chunking",
        "type": "BUFF",
        "param": "Joy Penalty",
        "before": "-2 Joy when splitting into 3 sub-tasks",
        "after": "-1 Joy when splitting task",
        "reason": "Lightens the mood cost so breaking big projects down feels smooth."
      },
      {
        "name": "Leitner System",
        "type": "BUFF",
        "param": "Box 1-3 Understanding",
        "before": "+8 base (+8/+13/+18 across Boxes)",
        "after": "+9 base (+11/+16/+21 across Boxes)",
        "reason": "Strengthens spaced repetition payoffs from Box 1 through Box 3."
      },
      {
        "name": "Blurting",
        "type": "BUFF",
        "param": "Stress Impact",
        "before": "+4 Stress",
        "after": "+3 Stress",
        "reason": "Eases mental strain on active-recall progress splashing."
      },
      {
        "name": "Premortem",
        "type": "BUFF",
        "param": "Joy Cost",
        "before": "-4 Joy",
        "after": "-3 Joy",
        "reason": "Lowers the Joy sacrifice for high-risk Stress-9 optimization."
      },
      {
        "name": "Side Hustle",
        "type": "REWORK",
        "param": "Random Rolls & Chapter Cap",
        "before": "All positive outcomes + rare auto A- grade",
        "after": "Adds mild -1 Joy roll · Auto A- removed · 1x per Chapter",
        "reason": "Replaces outlier auto-grade variance with a fair 1x/Chapter utility cadence."
      },
      {
        "name": "Spaced Echo",
        "type": "ADJUST",
        "param": "Deferred Return Timing",
        "before": "Could miss return if Morning phase was skipped",
        "after": "Guaranteed return after 2 full days even if Morning is skipped",
        "reason": "Fixes delayed return reliability and pairs with top-bar Card Lock timers."
      },
      {
        "name": "The 10-Minute Rule, Eat That Frog!, Interleaving, Leitner, Prime Time, Adapt, Revival & The Devil Himself",
        "type": "ADJUST",
        "param": "Physical Card Copy (1-Sentence Rule)",
        "before": "Indonesian base card text had 2 sentences on these 8 cards",
        "after": "Trimmed to a single formula-free sentence across all cards",
        "reason": "Keeps physical card faces instantly scannable while technical rules remain in the inspector."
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
