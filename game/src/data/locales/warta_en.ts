// src/data/locales/warta_en.ts — Developer Update Notes (English)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Updates",
    "mastheadBadge": "Official Developer Patch Notes",
    "mastheadLine": "Jadwal-In! Transparent Changelog · Edition V2.4 · Task System V2, Optional Tasks & Closing Phase",
    "title": "Update Notes",
    "activeVersionPill": "VERSION 2.4 ACTIVE",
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
      "label": "Update V2.4",
      "sub": "Task V2 & Closing",
      "footerTip": "Finish all mandatory assignments to choose Early Finish (+850 pts/phase) or Continue Playing in Closing Phase."
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tuning & New",
      "sub": "2 New & 2 Reworked",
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
    "badge": "LATEST RELEASE · V2.4",
    "subtitle": "Task & Course System V2, Optional Tasks & Closing Phase",
    "headline": "Major Task V2 Overhaul: Active/Passive Courses, Optional Tasks & Closing Phase!",
    "summary": "Version 2.4 aligns assignments with each character's actual class schedule: off-schedule passive courses derive grades automatically, mandatory tasks follow structured windows with guaranteed beats, 3 universal Optional Task paths enrich your semester, and early completion unlocks a choice between +850 pts/phase or the Closing Phase with 2 new Life Quality cards!",
    "pillarHeader": "V2.4 KEY RELEASE PILLARS",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Task V2",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Active/Passive Courses & Guaranteed Beats",
        "desc": "Mandatory assignments spawn strictly on active courses, with guaranteed narrative beats that bypass the soft cap."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Optional",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "3 Universal Optional Task Paths",
        "desc": "Take Organization (direct Joy +2, Stress -2), Research (+20 Understanding & +15 Progress splashed to active tasks), or tiered Competitions (+0.03 to +0.15 GPA)."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Closing Phase",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Early Finish (+850/phase) or Continue Playing",
        "desc": "Once all mandatory tasks are done: claim 850 bonus points & +2 Understanding per remaining phase, or continue with half-cost cards."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "UI & Log",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "Homecoming Break, Me Time & Collapsible Courses",
        "desc": "Two exclusive Life Quality cards join your deck on Continue, Courses fold into a neat drawer, and all choices are recorded in Action Log & Run Archive."
      }
    ],
    "changesHeader": "V2.4 DETAILED CHANGELOG & REBALANCING:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "MBTI Study Psychology, Playstyle Mirror & Micro-Affinities",
        "categoryKey": "FEATURE",
        "categoryLabel": "MBTI",
        "desc": "Briefings now explain each character's MBTI energy & procrastination traps, End-of-Semester reports mirror your actual playstyle MBTI, and subtle E/I rest & J/P turn-in affinities trigger live."
      },
      {
        "title": "Active Courses & Passive Grade Derivation",
        "categoryKey": "FEATURE",
        "categoryLabel": "Task V2",
        "desc": "Courses with zero active sessions carry zero mandatory tasks and automatically inherit the average grade of active courses."
      },
      {
        "title": "Window-Based Mandatory Task Spawning",
        "categoryKey": "FEATURE",
        "categoryLabel": "Task V2",
        "desc": "Early, mid-semester, and Final Project assignments spawn across structured phase windows with a soft cap of 4, Day 14 random freeze, and guaranteed beat overrides."
      },
      {
        "title": "Organization & Research Optional Tasks",
        "categoryKey": "FEATURE",
        "categoryLabel": "Optional",
        "desc": "Organization grants immediate Joy +2 & Stress -2. Research splashes +20 Understanding & +15 Progress into active mandatory tasks (or +10 Understanding to your lowest course when none remain)."
      },
      {
        "title": "5-Tier Competitions with Additive GPA Boost",
        "categoryKey": "FEATURE",
        "categoryLabel": "Optional",
        "desc": "Advance from University (+0.03) up to International (+0.15 GPA); failing or dropping applies a temporary +1 Stress load for 8 phases."
      },
      {
        "title": "Endgame Path Choice: Early Finish (+850/Phase)",
        "categoryKey": "UX",
        "categoryLabel": "Closing Phase",
        "desc": "Once all mandatory work is complete, choose to graduate immediately with 850 score points and +2 random Understanding per remaining phase."
      },
      {
        "title": "Closing Phase Study Mode & Modifiers",
        "categoryKey": "UX",
        "categoryLabel": "Closing Phase",
        "desc": "Continuing adds deadline-free Course Study goals (cap 120), cuts card Energy costs by 50%, scales Understanding x0.7, and blocks negative rest outcomes."
      },
      {
        "title": "2 New Life Quality Cards for Closing Phase",
        "categoryKey": "FEATURE",
        "categoryLabel": "New Cards",
        "desc": "Homecoming Break (skips 2 cycles with zero absence penalty & full recovery) and Me Time (+4 Energy, +4 Joy, -4 Stress, +1 Reroll) arrive with fresh artwork on Continue."
      },
      {
        "title": "Collapsible Course Drawer, Fixed 3-Slot Desk & Choice Logs",
        "categoryKey": "FIX",
        "categoryLabel": "UI & Log",
        "desc": "Courses now fold into a drawer with mid-run grade projections, the desk docket stays fixed at 3 slots, and every optional, competition, and endgame choice is saved in History."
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
        "name": "Homecoming Break",
        "type": "NEW",
        "param": "Health & Recovery · Any · Master (Closing Phase)",
        "after": "+8⚡ · +5 Joy · -6 Stress · Skip 2 Full Cycles",
        "reason": "Exclusive Life Quality card granted when continuing into Closing Phase: go home for 2 full days with zero absence penalty, restore energy and mood, purge temporary debuffs, and exhaust once used."
      },
      {
        "name": "Me Time",
        "type": "NEW",
        "param": "Self-Regulation & Psychology · Any · Master (Closing Phase)",
        "after": "+4⚡ · +4 Joy · -4 Stress · +1 Reroll",
        "reason": "Exclusive Life Quality card granted when continuing into Closing Phase: unwind without skipping cycles, restore stamina and mood, remove 1 temporary debuff, gain +1 reroll, and exhaust once used."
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
        "name": "All-Nighter Cramming",
        "type": "REWORK",
        "param": "Targeting, Stats & Availability",
        "before": "+39 Progress (-6 Joy, +6 Stress) · Guaranteed Day 16",
        "after": "Regular +100 / Thesis (<85%) +40 (-8 Joy, +7 Stress) · General Draft (1-Use Exhaust)",
        "reason": "Now enters the general draft as a single-use emergency exhaust card to finish regular tasks outright or push Final Thesis toward the 85% clutch threshold."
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
