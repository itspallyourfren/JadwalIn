// src/data/locales/warta_en.ts — Developer Update Notes (English)
import type { WartaLocaleContent } from './wartaTypes';

export const WARTA_EN: WartaLocaleContent = {
  "shell": {
    "buttonLabel": "Updates",
    "mastheadBadge": "Official Developer Patch Notes",
    "mastheadLine": "Jadwal-In! Transparent Changelog · Edition V2.6 · New Character Karsa, 7 Deadly Sins & Finale Performance",
    "title": "Update Notes",
    "activeVersionPill": "VERSION 2.6 ACTIVE",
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
      "label": "Update V2.6",
      "sub": "Karsa & 7 Deadly Sins",
      "footerTip": "Play Karsa with the 7 Deadly Sins masks and push the FP Counter to 49 to unlock a penalty-free Finale Performance!"
    },
    {
      "id": "cards",
      "pageLabel": "P. 02",
      "label": "Card Tuning V2.6",
      "sub": "7 New Masks + 23 Logs",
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
    "badge": "LATEST RELEASE · V2.6",
    "subtitle": "New Character Karsa (Theatre Arts), 7 Deadly Sins Masks & Out-of-Time Finale Performance",
    "headline": "Major V2.6 Release: Meet Karsa, 7 Deadly Sins Masks, Custom Card Frames & Finale Performance!",
    "summary": "Version 2.6 introduces Karsa from B.A. Theatre Arts (FIB)! Balance Freudian Id, Superego, and Ego across 7 Deadly Sins masks that transform how your hand behaves—then seize the spotlight in Finale Performance outside normal time with every downside removed.",
    "pillarHeader": "V2.6 KEY RELEASE PILLARS",
    "highlights": [
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "New Hero",
        "badgeBg": "bg-[#DCFCE7]",
        "badgeText": "text-[#166534]",
        "badgeBorder": "border-[#86EFAC]",
        "title": "Playable Character Karsa (Seven Deadly Sins)",
        "desc": "Theatre Arts actor featuring 6 courses (23 SKS), 20 bespoke tasks, and 7 game-altering Deadly Sins masks."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "Finale",
        "badgeBg": "bg-[#FEF3C7]",
        "badgeText": "text-[#B45309]",
        "badgeBorder": "border-[#FCD34D]",
        "title": "Freudian Dynamics & Finale Performance",
        "desc": "Hitting FP Counter 20 (Superego + Id - Ego) triggers 4 out-of-time Finale actions with zero drawbacks and a Performance Bar burst."
      },
      {
        "categoryKey": "UX",
        "badgeLabel": "Cards & UI",
        "badgeBg": "bg-[#DBEAFE]",
        "badgeText": "text-[#1D4ED8]",
        "badgeBorder": "border-[#93C5FD]",
        "title": "Custom 7-Mask Frames & Mobile Stage HUD",
        "desc": "In-game masked cards swap frame artwork while keeping technique illustrations, paired with a themed top-left Status Bar HUD and mobile layout."
      },
      {
        "categoryKey": "FEATURE",
        "badgeLabel": "V2.5 Base",
        "badgeBg": "bg-[#F3E8FF]",
        "badgeText": "text-[#6B21A8]",
        "badgeBorder": "border-[#D8B4FE]",
        "title": "V2.5 Rebalancing & 8 Events Intact",
        "desc": "All 17 V2.5 card adjustments, uncapped combo multipliers, 8 Campus Events, equalized lab reactions, and top-bar lock timers carry forward."
      }
    ],
    "changesHeader": "V2.6 DETAILED CHANGELOG & V2.5 ARCHIVE:",
    "filterAllLabel": "All",
    "changes": [
      {
        "title": "New Playable Character: Karsa (Theatre Arts · Seven Deadly Sins)",
        "categoryKey": "FEATURE",
        "categoryLabel": "New Character",
        "desc": "Hand cards have a 21% base chance (35% when their trigger is active) to bear one of 7 Deadly Sins masks (+1 Id on play). Plain cards grant +1 Superego, and Rest or Lecture grants +1 Ego. Equipped masks stay active until replaced."
      },
      {
        "title": "Finale Performance & Performance Bar Burst",
        "categoryKey": "FEATURE",
        "categoryLabel": "Core Mechanic",
        "desc": "Reaching 20 FP Counter (or guaranteed before Day 16) opens a 4-action Finale Performance outside normal time. Pick any 1 Mask with zero negative effects and bank Progress & Understanding into the Performance Bar to detonate across all mandatory tasks afterward!"
      },
      {
        "title": "7 Deadly Sins Card Frames, Playbill HUD & Mobile Polish",
        "categoryKey": "UX",
        "categoryLabel": "UI & Cards",
        "desc": "Masked cards render bespoke 7-Sin frames around each technique illustration during play, while the Card Gallery showcases full animal-mask artwork. Includes the themed right-side Stage Playbill tray and adaptive 5-card hand spacing on desktop and mobile."
      },
      {
        "title": "New Playable Character: Senja (Film & Television · Memoire)",
        "categoryKey": "FEATURE",
        "categoryLabel": "New Character",
        "desc": "Play as Senja with his Analog Camera (5 Film Rolls, 3-slot Album, glowing NOSTALGIA time-leap button on crisis states—Stress 10 x2, Joy 0 x2, or Stress 10 & Joy 0—triggering 4-phase Rumination), full High-Stress penalty immunity, Resilience (+1% Prog / +0.5% Und per phase, max +80%), Iceberg (+2 Flat per Exhaust), 85% Rule locked, 5 banned cards, and 5 exclusive Negative Thought cards."
      },
      {
        "title": "New Playable Character: Seruni (Music & Composition · Magical Melody)",
        "categoryKey": "FEATURE",
        "categoryLabel": "New Character",
        "desc": "Play as Seruni with her permanent Sarasvati passive (+1/note & +3/explosion = 10 stacks/cycle, Stress-scaled), 7-slot Solfege Score with zero dead notes (~60% hand note rate), +1 Energy & +1 Joy per unique note, instant 7→1 auto-explosion with buffed note values, Perfect Scale, Si improvisation, Joy Reserve, and chained Recitals (100 & 250 Understanding)."
      },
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
        "name": "Mask of Wrath",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: Stress = 10)",
        "after": "Buff: Task Progress doubled (2x / +100%) · Cost: Stress gain doubled (2x) & card Energy cost +2 (disabled in Finale)",
        "reason": "Delivers high-stakes breakthrough acceleration when pushing through peak semester tension."
      },
      {
        "name": "Mask of Pride",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: After Task Submit)",
        "after": "Buff: Exactly 1 desk task -> +20 Progress, +20 Understanding & 15% drawer splash · Cost: No Redraw, negative Rest, >1 task +3 Stress",
        "reason": "Rewards single-spotlight discipline on one priority while punishing divided attention on the desk."
      },
      {
        "name": "Mask of Greed",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: Joy >= 8)",
        "after": "Buff: 5-card hand & Understanding gain 2x · Cost: No Resting, no Redraw, & Energy locked strictly at 4",
        "reason": "Unlocks sprawling 6-card options and rapid concept mastery in exchange for giving up recovery actions."
      },
      {
        "name": "Mask of Sloth",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: Energy <= 3)",
        "after": "Buff: Card Energy cost drops to 0 & Rest Energy/Joy recovery 2x · Cost: Task Progress reduced by -60%",
        "reason": "Acts as a zero-cost recovery valve when Karsa runs dangerously low on stamina."
      },
      {
        "name": "Mask of Gluttony",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: After Redrawing)",
        "after": "Buff: Playing 1 card fires up to 3 hand cards together (2 companions safely return to deck) · Cost: Peak Energy/Stress & worst Joy apply",
        "reason": "Enables sweeping three-card stage combos while charging the combined peak hand strain."
      },
      {
        "name": "Mask of Envy",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: Task at 0%)",
        "after": "Buff: Progress 2x (0-25%) & +50% (26-50%) · Cost: Drops to 0.5x (51-75%) & stops at 0 above 75%",
        "reason": "Sparks rapid catch-up momentum on fresh tasks while daring players to switch masks before finishing."
      },
      {
        "name": "Mask of Lust",
        "type": "NEW",
        "param": "Karsa Exclusive Mask (Trigger: All Tasks on Desk)",
        "after": "Buff: +25% Progress & +25% Understanding (+1 Joy/play) per point of Joy · Cost: Drains remaining Energy straight to 0 after playing",
        "reason": "Converts overflowing morale into an all-out performance surge at the cost of empty stamina."
      },
      {
        "name": "Memorabilia",
        "type": "REWORK",
        "param": "Senja Exclusive Negative Thought Card (Normal & Rumination)",
        "after": "Normal (20%): -3 Joy & locks hand 2 phases · Rumination (100%): Permanent Memory tag (every card gains 3x; Stress > Cost turns Cursed 3x + Exhaust on play)",
        "reason": "Turns Negative Memory into a cursed surge: cards still deliver full 3x output under high stress while burning permanently afterward."
      },
      {
        "name": "Claustrophobia",
        "type": "NEW",
        "param": "Senja Exclusive Negative Thought Card (Normal & Rumination)",
        "after": "Normal (20%): Next phase 1 clean study card only · Rumination (100%): Claustrum sends all study & Fallacy cards in hand to Exhaust",
        "reason": "Simulates cognitive tunneling closing in around tight academic spaces while fairly exhausting Fallacies in hand too."
      },
      {
        "name": "Learned Helplessness",
        "type": "NEW",
        "param": "Senja Exclusive Negative Thought Card (Normal & Rumination)",
        "after": "Normal (20%): Energy locked at 3 for 2 phases · Rumination (100%): Next phase Energy 10 + 1 forced card (Fight-back -> Energy 0)",
        "reason": "Challenges the player between complying with forced habits or fighting back at heavy stamina cost."
      },
      {
        "name": "Avoidant",
        "type": "ADJUST",
        "param": "Senja Exclusive Negative Thought Card (Normal & Rumination)",
        "after": "Normal (20%): Zero study cards next phase · Rumination (100%): Returns desk tasks to drawer, +2 Stress, & -20 Progress on up to 2 regular tasks (Final Project immune)",
        "reason": "Sharpens momentum setback on daily assignments when avoiding the desk while protecting your Final Project from unfair progress loss."
      },
      {
        "name": "Titled",
        "type": "NEW",
        "param": "Senja Exclusive Negative Thought Card (Normal & Rumination)",
        "after": "Normal (20%): Vanilla stats only 2 phases · Rumination (100%): Stamps 1 of 5 Permanent Negative Titles",
        "reason": "Embodies internalized negative labels from past trauma leaving lasting scars throughout the semester."
      },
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
