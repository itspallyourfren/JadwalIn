// src/data/locales/warta_en_slang.ts — Developer Update Notes (Street English)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN_SLANG: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Patch Notes",
    "mastheadBadge": "Official Dev Patch Notes",
    "mastheadLine": "Jadwal-In! Real Talk Changelog · Edition V2.4 · Quest System V2, Side Quests & Endgame Phase",
    "title": "Dev Update Notes",
    "activeVersionPill": "V2.4 LIVE NOW",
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
      "label": "Update V2.4",
      "sub": "Quest V2 & Endgame",
      "footerTip": "Knock out all main tasks early to cash out (+850 pts/phase) or vibe in Closing Phase."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tuning & New",
      "sub": "2 New & 2 Reworked",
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
    "badge": "LATEST DROP · V2.4",
    "subtitle": "Quest System V2, Side Quests & Endgame Freeplay",
    "headline": "Task V2 Drop: Synced Courses, Side Hustles & Endgame Choice!",
    "summary": "V2.4 locks assignments onto classes you actually attend, grades off-schedule passive classes by average, introduces 3 universal Side Quest paths, and lets speedrunners cash out +850/phase OR keep grinding the Closing Phase with 2 brand-new chill cards!",
    "pillarHeader": "V2.4 CORE PILLARS",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Quest V2",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Real Class Sync & Guaranteed Beats",
        "desc": "Mandatory quests only roll on active classes, and key beats guarantee spawn even if your desk is packed."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Side Quests",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "3 Universal Side Quest Hustles",
        "desc": "Join Orgs (+2 Vibe, -2 Panic), do Research (+20 Brain Juice & +15 Grind splashed to quests), or sweep Competitions (+0.03 to +0.15 GPA)."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Endgame",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Cash Out Early (+850/phase) or Chill Out",
        "desc": "Clear all mandatory tasks to grab +850 score & +2 Brain Juice per leftover phase, or stay in Closing Phase at half stamina cost."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "UI & Log",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Homecoming Break, Me Time & Foldable Courses",
        "desc": "Two special Endgame cards join your deck on Continue, Courses fold into a neat drawer, and all your choices save to Action Log & History."
      }
    ],
    "changesHeader": "V2.4 FULL PATCH BREAKDOWN:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "MBTI Brain Wiring, Playstyle Mirror & Micro-Boosts",
        "categoryKey": "FEATURE",
        "categoryLabel": "MBTI",
        "desc": "Briefings break down each character's MBTI focus & slacking traps, Ending reports mirror your actual run MBTI, and subtle E/I rest & J/P turn-in boosts pop off in-game."
      },
      {
        "title": "Active Class Sync & Passive Course Averaging",
        "categoryKey": "FEATURE",
        "categoryLabel": "Quest V2",
        "desc": "Off-schedule passive courses never spawn mandatory tasks and get graded off your active courses' GPA average."
      },
      {
        "title": "Structured Window Task Spawning",
        "categoryKey": "FEATURE",
        "categoryLabel": "Quest V2",
        "desc": "Starter, mid-term, and Thesis quests roll within crisp windows under a soft cap of 4 active tasks, Day 14 random freeze, and guaranteed beat drops."
      },
      {
        "title": "Org & Research Side Quests",
        "categoryKey": "FEATURE",
        "categoryLabel": "Side Quests",
        "desc": "Student Orgs recharge +2 Vibe & -2 Panic; Research splashes +20 Brain Juice & +15 Grind across active mandatory work (or +10 Brain Juice to your lowest class if none remain)."
      },
      {
        "title": "5-Tier GPA-Boosting Competitions",
        "categoryKey": "FEATURE",
        "categoryLabel": "Side Quests",
        "desc": "Climb from Campus (+0.03) all the way to Worlds (+0.15 GPA), or eat +1 Panic for 8 phases if you flop or bail."
      },
      {
        "title": "Early Finish Cash-Out (+850/Phase)",
        "categoryKey": "UX",
        "categoryLabel": "Endgame",
        "desc": "Speedrun all mandatory quests to wrap the semester early and bank 850 bonus points + 2 random Brain Juice per leftover phase."
      },
      {
        "title": "Closing Phase Study Grind & Chill Rules",
        "categoryKey": "UX",
        "categoryLabel": "Endgame",
        "desc": "Staying unlocks zero-deadline Course Study targets (120 cap), 50% card stamina cost, x0.7 Brain Juice, and zero negative rest RNG."
      },
      {
        "title": "Homecoming Break & Me Time Special Cards",
        "categoryKey": "FEATURE",
        "categoryLabel": "New Cards",
        "desc": "Homecoming Break skips 2 days penalty-free for huge recovery, while Me Time heals +4/+4/-4 & adds +1 Reroll with brand-new card art."
      },
      {
        "title": "Foldable Course Drawer, Fixed 3-Slot Desk & Choice Logs",
        "categoryKey": "FIX",
        "categoryLabel": "UI & Log",
        "desc": "Courses fold cleanly with mid-run grade projections, the desk stays locked to 3 fixed slots, and every optional, competition, and endgame pick is logged in History."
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
        "name": "Homecoming Break",
        "type": "NEW",
        "param": "Health & Recovery · Any · God (Endgame)",
        "after": "+8⚡ · +5 Vibes · -6 Panic · Skip 2 Full Cycles",
        "reason": "Exclusive endgame chill card when you keep playing: go back home to skip 2 full days with zero truancy penalty, mega-heal your stats, wipe temp debuffs, and exhaust on use."
      },
      {
        "name": "Me Time",
        "type": "NEW",
        "param": "Self-Regulation & Psychology · Any · God (Endgame)",
        "after": "+4⚡ · +4 Vibes · -4 Panic · +1 Reroll",
        "reason": "Exclusive endgame chill card when you keep playing: instant cozy reset with no day skip, clears 1 temp debuff, adds +1 reroll, and exhausts on use."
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
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Targeting, Stats & Pool",
        "before": "+39 Progress (-6 Joy, +6 Stress) · Locked to Day 16",
        "after": "Regular +100 / Thesis (<85%) +40 (-8 Joy, +7 Stress) · General Draft (1-Use Burn)",
        "reason": "Moved into the general draft as a one-shot panic button—instantly clears normal tasks or rockets your Thesis toward that 85% clutch."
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
