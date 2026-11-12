// src/data/locales/expertConditionLocales.ts - Expert character dynamic condition locales
import type { LocaleId } from '../../engine/i18n';
import type { ConditionText } from './conditionLocales';

export function getExpertConditionText(
  key: string,
  locale: Exclude<LocaleId, 'id'>,
  p: Record<string, string | number>
): ConditionText | null {
  switch (key) {
    case 'mahika_triage_permanent': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Clinical Triage (Desk Instinct)',
          desc: 'ER instinct: Mahika tags desk tasks in 3 tiers (Stable +15%, Priority +30%, Emergency +45% Progress). Watch the triage sticky notes!',
        },
        'en-slang': {
          title: 'Clinical Triage',
          desc: 'ER instinct: Tags desk tasks into 3 tiers (Stable +15%, Priority +30%, Emergency +45% Progress). Check the sticky notes!',
        },
        zh: {
          title: 'ä¸´åºŠåˆ†è¯Šï¼ˆä¹¦æ¡Œç›´è§‰ï¼‰',
          desc: 'æ€¥è¯Šç›´è§‰ï¼šMahika å°†ä¹¦æ¡Œä»»åŠ¡åˆ†ä¸ºä¸‰çº§ï¼ˆç¨³å®š +15%ã€ä¼˜å…ˆ +30%ã€ç´§æ€¥ +45% è¿›åº¦ï¼‰ï¼Œç•™æ„ä»»åŠ¡ä¸Šçš„ä¾¿åˆ©è´´æ ‡ç­¾ï¼',
        },
        ja: {
          title: 'è‡¨åºŠãƒˆãƒªã‚¢ãƒ¼ã‚¸ï¼ˆå­¦ç¿’ç›´æ„Ÿï¼‰',
          desc: 'æ•‘å‘½åŒ»ã®ç›´æ„Ÿï¼šæœºã®èª²é¡Œã‚’ 3 æ®µéšŽã§è©•ä¾¡ï¼ˆå®‰å®š +15%ã€å„ªå…ˆ +30%ã€ç·Šæ€¥ +45% é€²æ—ï¼‰ã€‚èª²é¡Œã‚«ãƒ¼ãƒ‰ã®ä»˜ç®‹ã‚’ãƒã‚§ãƒƒã‚¯ï¼',
        },
        'es-MX': {
          title: 'Triaje ClÃ­nico',
          desc: 'Instinto mÃ©dico: Clasifica tareas en 3 niveles (Estable +15%, Prioridad +30%, Emergencia +45% Progreso).',
        },
      };
      return map[locale];
    }

    case 'mahika_veni_vidi_vici': {
      const pb = p.pBonus;
      const ub = p.uBonus;
      const cc = p.completedCount;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Veni Vidi Vici (+${pb}% Progress, +${ub}% Mastery)`,
          desc: `Every submitted task grants permanent motivation: +${pb}% Progress and +${ub}% Understanding on all actions (${cc} tasks completed).`,
        },
        'en-slang': {
          title: `Veni Vidi Vici (+${pb}% Prog, +${ub}% Juice)`,
          desc: `Every turned-in task snowballs: +${pb}% Progress & +${ub}% Brain Juice permanently (${cc} done).`,
        },
        zh: {
          title: `Veni Vidi Viciï¼ˆ+${pb}% è¿›åº¦ï¼Œ+${ub}% ç†è§£åº¦ï¼‰`,
          desc: `æ¯å®Œæˆæäº¤ä¸€ä»½ä»»åŠ¡ï¼Œæ°¸ä¹…æå‡å…¨è¡ŒåŠ¨ +${pb}% è¿›åº¦ä¸Ž +${ub}% ç†è§£åº¦ï¼ˆå½“å‰å·²å®Œæˆ ${cc} ä»½ï¼‰ã€‚`,
        },
        ja: {
          title: `Veni Vidi Viciï¼ˆé€²æ— +${pb}%ã€ç†è§£åº¦ +${ub}%ï¼‰`,
          desc: `èª²é¡Œã‚’æå‡ºã™ã‚‹ãŸã³æ°¸ä¹…å¼·åŒ–ï¼šå…¨è¡Œå‹•ã®é€²æ— +${pb}%ã€ç†è§£åº¦ +${ub}%ï¼ˆç¾åœ¨ ${cc} ä»¶å®Œäº†ï¼‰ã€‚`,
        },
        'es-MX': {
          title: `Veni Vidi Vici (+${pb}% Prog., +${ub}% Comp.)`,
          desc: `Cada tarea entregada da impulso permanente: +${pb}% Progreso y +${ub}% ComprensiÃ³n (${cc} completadas).`,
        },
      };
      return map[locale];
    }

    case 'rendra_the_emperor': {
      const sp = p.emperorSplash;
      const tu = p.totalU;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `The Emperor (+${sp} Splash Progress)`,
          desc: `Big-picture mastery: Total course understanding (${tu} pts) splashes +${sp} bonus Progress evenly across all active tasks whenever Rendra studies (multiplied by Night Court verdicts!).`,
        },
        'en-slang': {
          title: `The Emperor (+${sp} Splash Prog)`,
          desc: `Big-brain aura: Total Brain Juice (${tu}) splashes +${sp} Progress across all active tasks every study move (boosted by Night Court!).`,
        },
        zh: {
          title: `çš‡å¸ï¼ˆ+${sp} æ‰©æ•£è¿›åº¦ï¼‰`,
          desc: `å…¨å±€æŽŒæŽ§ï¼šå…¨ç§‘æ€»ç†è§£åº¦ï¼ˆ${tu} ç‚¹ï¼‰æ¯æ¬¡å­¦ä¹ éƒ½ä¼šé¢å¤–å‘æ‰€æœ‰è¿›è¡Œä¸­ä»»åŠ¡å¹³å‡æ‰©æ•£ +${sp} è¿›åº¦ï¼ˆå—å¤œé—´æ³•åº­å€çŽ‡åŠ æˆï¼ï¼‰ã€‚`,
        },
        ja: {
          title: `ã‚¸ãƒ»ã‚¨ãƒ³ãƒšãƒ©ãƒ¼ï¼ˆå…¨ä½“é€²æ— +${sp}ï¼‰`,
          desc: `ä¿¯çž°çš„ã‚«ãƒªã‚¹ãƒžï¼šå…¨ç§‘ç›®ã®åˆè¨ˆç†è§£åº¦ï¼ˆ${tu}ptï¼‰ã«å¿œã˜ã€å­¦ç¿’ã™ã‚‹ãŸã³é€²è¡Œä¸­ã®å…¨èª²é¡Œã¸ +${sp} ã®é€²æ—ãŒå‡ç­‰ã«æ³¢åŠã™ã‚‹ï¼ˆå¤œã®å¯©åˆ¤å€çŽ‡ã‚‚é©ç”¨ï¼ï¼‰ã€‚`,
        },
        'es-MX': {
          title: `El Emperador (+${sp} Progreso Grupal)`,
          desc: `VisiÃ³n total: Tu comprensiÃ³n global (${tu} pts) reparte +${sp} Progreso a todas tus tareas activas cada vez que estudias.`,
        },
      };
      return map[locale];
    }

    case 'rendra_the_court': {
      const lbl = p.courtLabel;
      const mult = p.mult;
      const pct = p.blessingPct;
      const comp = p.comp;
      const hint = p.hint;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Night Court: ${lbl}`,
          desc: `Multiplier: ${mult} Â· Blessing Chance: ${pct}%\nDeck Composition: ${comp}\nðŸ’¡ Hint: ${hint}`,
        },
        'en-slang': {
          title: `Night Court: ${lbl}`,
          desc: `Mult: ${mult} Â· Blessing Odds: ${pct}%\nHand Mix: ${comp}\nðŸ’¡ Tip: ${hint}`,
        },
        zh: {
          title: `å¤œé—´å®¡åˆ¤ï¼š${lbl}`,
          desc: `æ•ˆæžœå€çŽ‡ï¼š${mult} Â· ç¥ç¦æ¦‚çŽ‡ï¼š${pct}%\nç‰Œæ¡Œæž„æˆï¼š${comp}\nðŸ’¡ æç¤ºï¼š${hint}`,
        },
        ja: {
          title: `å¤œã®å¯©åˆ¤ï¼š${lbl}`,
          desc: `åŠ¹æžœå€çŽ‡ï¼š${mult} Â· æ©æµç¢ºçŽ‡ï¼š${pct}%\nãƒ†ãƒ¼ãƒ–ãƒ«æ§‹æˆï¼š${comp}\nðŸ’¡ ãƒ’ãƒ³ãƒˆï¼š${hint}`,
        },
        'es-MX': {
          title: `Corte Nocturna: ${lbl}`,
          desc: `Multiplicador: ${mult} Â· Prob. BendiciÃ³n: ${pct}%\nMesa: ${comp}\nðŸ’¡ Pista: ${hint}`,
        },
      };
      return map[locale];
    }

    case 'rendra_devil_stacks': {
      const ds = p.dStacks;
      const cc = p.courtChance;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Devil's Stake (${ds} Stacks)`,
          desc: `Night wager accumulation: Every regular study card adds +1 stack (+1.5% Night Court chance). Current Night Court chance: ${cc}%.`,
        },
        'en-slang': {
          title: `Devil's Stake (${ds} Stacks)`,
          desc: `Wager stacks: Every regular card adds +1 stack (+1.5% Night Court odds). Current odds: ${cc}%.`,
        },
        zh: {
          title: `æ¶é­”èµŒæ³¨ï¼ˆ${ds} å±‚ï¼‰`,
          desc: `å¤œæ™šç­¹ç ç´¯ç§¯ï¼šæ¯æ‰“å‡º 1 å¼ å¸¸è§„å­¦ä¹ å¡ +1 å±‚ï¼ˆ+1.5% è§¦å‘å¤œé—´æ³•åº­æ¦‚çŽ‡ï¼‰ã€‚å½“å‰è§¦å‘æ¦‚çŽ‡ï¼š${cc}%ã€‚`,
        },
        ja: {
          title: `ãƒ‡ãƒ“ãƒ«ã‚ºãƒ»ã‚¹ãƒ†ãƒ¼ã‚¯ï¼ˆ${ds} ã‚¹ã‚¿ãƒƒã‚¯ï¼‰`,
          desc: `å¤œã®è³­ã‘é‡‘ï¼šé€šå¸¸å­¦ç¿’ã‚«ãƒ¼ãƒ‰ 1 æžšã”ã¨ã« +1 ã‚¹ã‚¿ãƒƒã‚¯ï¼ˆå¤œã®å¯©åˆ¤ç™ºç”ŸçŽ‡ +1.5%ï¼‰ã€‚ç¾åœ¨ã®ç™ºç”ŸçŽ‡ï¼š${cc}%ã€‚`,
        },
        'es-MX': {
          title: `Apuesta del Diablo (${ds} Cargas)`,
          desc: `Apuesta nocturna: Cada carta normal suma +1 carga (+1.5% prob. de Corte Nocturna). Prob. actual: ${cc}%.`,
        },
      };
      return map[locale];
    }

    case 'rendra_carpe_diem': {
      const cd = p.cdLeft;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Carpe Diem (${cd} Days)`,
          desc: 'Spectacular Night Court victory! Progress and Understanding gains are multiplied and Energy overflows.',
        },
        'en-slang': {
          title: `Carpe Diem (${cd} Days)`,
          desc: 'Huge Night Court win! Progress & Brain Juice are juiced and Stamina overflows!',
        },
        zh: {
          title: `åŠæ—¶è¡Œä¹ Carpe Diemï¼ˆ${cd} å¤©ï¼‰`,
          desc: 'å¤œé—´æ³•åº­å¤§èƒœï¼è¿›åº¦ä¸Žç†è§£åº¦èŽ·å–å€å¢žï¼Œç²¾åŠ›å……æ²›ï¼',
        },
        ja: {
          title: `ã‚«ãƒ«ãƒšãƒ»ãƒ‡ã‚£ã‚¨ãƒ ï¼ˆ${cd} æ—¥é–“ï¼‰`,
          desc: 'å¤œã®å¯©åˆ¤ã§å¤§å‹åˆ©ï¼é€²æ—ã¨ç†è§£åº¦ã®ç²å¾—é‡ãŒå€å¢—ã—ã€ä½“åŠ›ãŒæº¢ã‚Œå‡ºã™ï¼',
        },
        'es-MX': {
          title: `Carpe Diem (${cd} DÃ­as)`,
          desc: 'Â¡Victoria Ã©pica en la Corte Nocturna! Progreso y ComprensiÃ³n multiplicados y EnergÃ­a desbordante.',
        },
      };
      return map[locale];
    }

    case 'rendra_judgement': {
      const jm = p.jmLeft;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Judgement (${jm} Days)`,
          desc: 'Night Court penalty after losing the wager: Energy is capped and extra Stress penalty applies.',
        },
        'en-slang': {
          title: `Judgement (${jm} Days)`,
          desc: 'Lost the Night Court bet: Stamina capped + extra Panic penalty.',
        },
        zh: {
          title: `å®¡åˆ¤æƒ©ç½š Judgementï¼ˆ${jm} å¤©ï¼‰`,
          desc: 'å¤œé—´æ³•åº­èµŒè¾“æƒ©ç½šï¼šä½“åŠ›ä¸Šé™å—é™å¹¶é™„å¸¦é¢å¤–åŽ‹åŠ›æƒ©ç½šã€‚',
        },
        ja: {
          title: `ã‚¸ãƒ£ãƒƒã‚¸ãƒ¡ãƒ³ãƒˆï¼ˆ${jm} æ—¥é–“ï¼‰`,
          desc: 'å¤œã®å¯©åˆ¤ã®æ•—åŒ—ãƒšãƒŠãƒ«ãƒ†ã‚£ï¼šä½“åŠ›ä¸Šé™ãŒåˆ¶é™ã•ã‚Œã€ã‚¹ãƒˆãƒ¬ã‚¹å¢—åŠ ãƒšãƒŠãƒ«ãƒ†ã‚£ã‚’å—ã‘ã‚‹ã€‚',
        },
        'es-MX': {
          title: `Juicio (${jm} DÃ­as)`,
          desc: 'Castigo por perder la apuesta nocturna: EnergÃ­a limitada y penalizaciÃ³n de EstrÃ©s.',
        },
      };
      return map[locale];
    }

    case 'rasheed_ai_pretraining': {
      const hasAi = Boolean(p.hasAiTask);
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'AI Cognitive Research (Passive)',
          desc: hasAi
            ? 'AI assistant actively researches & models (+8~20 Understanding per phase for the Slot 2 course).'
            : 'AI assistant crawls & researches autonomously (+5~15 Understanding per phase for a random course).',
        },
        'en-slang': {
          title: 'AI Auto-Research (Passive)',
          desc: hasAi
            ? 'AI bot is grinding research (+8~20 Brain Juice/phase for Slot 2 course).'
            : 'AI bot is crawling papers (+5~15 Brain Juice/phase for a random course).',
        },
        zh: {
          title: 'AI è®¤çŸ¥é¢„è®­ç»ƒï¼ˆå›ºæœ‰è¢«åŠ¨ï¼‰',
          desc: hasAi
            ? 'AI åŠ©æ‰‹æ­£åœ¨ç§¯æžå»ºæ¨¡ç ”ç©¶ï¼ˆæ¯é˜¶æ®µä¸º 2 å·æ§½ä½è¯¾ç¨‹æä¾› +8~20 ç†è§£åº¦ï¼‰ã€‚'
            : 'AI åŠ©æ‰‹æ­£åœ¨è‡ªä¸»æŠ“å–æ–‡çŒ®ï¼ˆæ¯é˜¶æ®µä¸ºéšæœºè¯¾ç¨‹æä¾› +5~15 ç†è§£åº¦ï¼‰ã€‚',
        },
        ja: {
          title: 'AI èªçŸ¥ãƒªã‚µãƒ¼ãƒï¼ˆå›ºæœ‰ãƒ‘ãƒƒã‚·ãƒ–ï¼‰',
          desc: hasAi
            ? 'AI ã‚¢ã‚·ã‚¹ã‚¿ãƒ³ãƒˆãŒç ”ç©¶ãƒ»ãƒ¢ãƒ‡ãƒªãƒ³ã‚°ä¸­ï¼ˆæ¯Žãƒ•ã‚§ãƒ¼ã‚º ã‚¹ãƒ­ãƒƒãƒˆ2ã®ç§‘ç›®ã«ç†è§£åº¦ +8ã€œ20ï¼‰ã€‚'
            : 'AI ã‚¢ã‚·ã‚¹ã‚¿ãƒ³ãƒˆãŒè‡ªå¾‹ã‚¯ãƒ­ãƒ¼ãƒ«ç ”ç©¶ä¸­ï¼ˆæ¯Žãƒ•ã‚§ãƒ¼ã‚º ãƒ©ãƒ³ãƒ€ãƒ ç§‘ç›®ã«ç†è§£åº¦ +5ã€œ15ï¼‰ã€‚',
        },
        'es-MX': {
          title: 'InvestigaciÃ³n Cognitiva IA (Pasiva)',
          desc: hasAi
            ? 'Tu asistente IA investiga y modela (+8~20 ComprensiÃ³n por fase en la materia del Slot 2).'
            : 'Tu asistente IA investiga por su cuenta (+5~15 ComprensiÃ³n por fase en una materia al azar).',
        },
      };
      return map[locale];
    }

    case 'rasheed_ai_copilot': {
      const isCrash = Boolean(p.isCrash);
      const hasAi = Boolean(p.hasAiTask);
      const drift = p.driftRiskPct;
      const eb = Number(p.extraBurden ?? 0);
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: isCrash
            ? 'AI Co-Pilot (CRASHED / ERROR)'
            : hasAi
            ? `AI Co-Pilot Active (${drift}% Drift${eb > 0 ? ` Â· +${eb} Burden` : ''})`
            : 'AI Co-Pilot (Standby)',
          desc: isCrash
            ? 'AI logic crashed! Open the 4x4 Sudoku terminal to repair model weights (takes 2 lab study phases).'
            : hasAi
            ? `Slot 2 task runs automatically via AI (+8~15 Progress/phase). Error risk: ${drift}%. Every 25% drift adds +1 Mental Burden (${eb > 0 ? `currently +${eb}` : 'none yet'}).`
            : 'Slot 2 empty. Assign an [AI] task to the Co-Pilot Slot for automatic progress each phase.',
        },
        'en-slang': {
          title: isCrash
            ? 'AI Co-Pilot (BRICKED)'
            : hasAi
            ? `AI Co-Pilot Live (${drift}% Drift${eb > 0 ? ` Â· +${eb} Load` : ''})`
            : 'AI Co-Pilot (Idle)',
          desc: isCrash
            ? 'AI crashed! Open the 4x4 Sudoku terminal to patch weights (costs 2 lab phases).'
            : hasAi
            ? `Slot 2 auto-grinds (+8~15 Prog/phase). Bug risk: ${drift}%. Every 25% drift adds +1 Headache (${eb > 0 ? `+${eb} now` : 'none'}).`
            : 'Slot 2 empty. Drop an [AI] task in to auto-grind every phase.',
        },
        zh: {
          title: isCrash
            ? 'AI å‰¯é©¾é©¶ï¼ˆå´©æºƒ / ERRORï¼‰'
            : hasAi
            ? `AI å‰¯é©¾é©¶è¿è¡Œä¸­ï¼ˆ${drift}% æ¼‚ç§»${eb > 0 ? ` Â· +${eb} è´Ÿè·` : ''}ï¼‰`
            : 'AI å‰¯é©¾é©¶ï¼ˆå¾…å‘½ï¼‰',
          desc: isCrash
            ? 'AI å‘ç”Ÿé€»è¾‘å´©æºƒï¼æ‰“å¼€ 4x4 æ•°ç‹¬ç»ˆç«¯ä¿®å¤æ¨¡åž‹æƒé‡ï¼ˆè€—æ—¶ 2 ä¸ªå®žéªŒå®¤å­¦ä¹ é˜¶æ®µï¼‰ã€‚'
            : hasAi
            ? `2 å·æ§½ä½ä»»åŠ¡ç”± AI è‡ªåŠ¨æŽ¨è¿›ï¼ˆæ¯é˜¶æ®µ +8~15 è¿›åº¦ï¼‰ã€‚å‡ºé”™çŽ‡ï¼š${drift}%ã€‚æ¯ 25% æ¼‚ç§»å¢žåŠ  +1 å¿ƒç†è´Ÿè·ï¼ˆ${eb > 0 ? `å½“å‰ +${eb}` : 'æš‚æ— '}ï¼‰ã€‚`
            : '2 å·æ§½ä½ä¸ºç©ºã€‚å°†å¸¦æœ‰ [AI] æ ‡ç­¾çš„ä»»åŠ¡æ”¾å…¥å‰¯é©¾é©¶æ§½ä½å³å¯æ¯é˜¶æ®µè‡ªåŠ¨æŽ¨è¿›ã€‚',
        },
        ja: {
          title: isCrash
            ? 'AI Co-Pilotï¼ˆã‚¯ãƒ©ãƒƒã‚·ãƒ¥ / ERRORï¼‰'
            : hasAi
            ? `AI Co-Pilot ç¨¼åƒä¸­ï¼ˆãƒ‰ãƒªãƒ•ãƒˆ ${drift}%${eb > 0 ? ` Â· è² æ‹… +${eb}` : ''}ï¼‰`
            : 'AI Co-Pilotï¼ˆå¾…æ©Ÿä¸­ï¼‰',
          desc: isCrash
            ? 'AI ãŒè«–ç†ã‚¯ãƒ©ãƒƒã‚·ãƒ¥ï¼4x4 æ•°ç‹¬ã‚¿ãƒ¼ãƒŸãƒŠãƒ«ã‚’é–‹ã„ã¦ãƒ¢ãƒ‡ãƒ«é‡ã¿ã‚’ä¿®å¾©ã›ã‚ˆï¼ˆãƒ©ãƒœ 2 ãƒ•ã‚§ãƒ¼ã‚ºæ¶ˆè²»ï¼‰ã€‚'
            : hasAi
            ? `ã‚¹ãƒ­ãƒƒãƒˆ2ã®èª²é¡Œã‚’ AI ãŒè‡ªå‹•é€²è¡Œï¼ˆæ¯Žãƒ•ã‚§ãƒ¼ã‚ºé€²æ— +8ã€œ15ï¼‰ã€‚ã‚¨ãƒ©ãƒ¼ç¢ºçŽ‡ï¼š${drift}%ã€‚25% ã”ã¨ã«é ­è„³è² æ‹… +1ï¼ˆ${eb > 0 ? `ç¾åœ¨ +${eb}` : 'ãªã—'}ï¼‰ã€‚`
            : 'ã‚¹ãƒ­ãƒƒãƒˆ2ãŒç©ºã§ã™ã€‚[AI] ã‚¿ã‚°ä»˜ãèª²é¡Œã‚’ã‚»ãƒƒãƒˆã™ã‚‹ã¨æ¯Žãƒ•ã‚§ãƒ¼ã‚ºè‡ªå‹•ã§é€²ã¿ã¾ã™ã€‚',
        },
        'es-MX': {
          title: isCrash
            ? 'AI Co-Pilot (CAÃDO / ERROR)'
            : hasAi
            ? `AI Co-Pilot Activo (${drift}% Deriva${eb > 0 ? ` Â· +${eb} Carga` : ''})`
            : 'AI Co-Pilot (En Espera)',
          desc: isCrash
            ? 'Â¡La IA fallÃ³! Abre la terminal Sudoku 4x4 para reparar los pesos (toma 2 fases de laboratorio).'
            : hasAi
            ? `La tarea del Slot 2 avanza sola (+8~15 Progreso/fase). Riesgo de error: ${drift}%. Cada 25% suma +1 Carga Mental (${eb > 0 ? `actual +${eb}` : 'ninguna'}).`
            : 'Slot 2 vacÃ­o. Asigna una tarea [AI] al Co-Piloto para avanzar automÃ¡ticamente.',
        },
      };
      return map[locale];
    }

    case 'ai_issue_hallucination': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'AI Debuff: Model Hallucination',
          desc: 'Model weights distorted: Slot 2 task output risks anomalies (-2~4 Progress) and adds +1 blank Sudoku cell on debug.',
        },
        'en-slang': {
          title: 'AI Bug: Hallucination',
          desc: 'Weights cooked: Slot 2 risks -2~4 Progress glitches and adds +1 blank Sudoku cell.',
        },
        zh: {
          title: 'AI å¼‚å¸¸ï¼šæ¨¡åž‹å¹»è§‰',
          desc: 'æ¨¡åž‹æƒé‡å¤±çœŸï¼š2 å·æ§½ä½è¾“å‡ºå¯èƒ½å¼‚å¸¸ï¼ˆ-2~4 è¿›åº¦ï¼‰ï¼Œå¹¶åœ¨è°ƒè¯•æ—¶å¢žåŠ  +1 ä¸ªæ•°ç‹¬ç©ºæ ¼ã€‚',
        },
        ja: {
          title: 'AI ãƒ‡ãƒãƒ•ï¼šãƒ¢ãƒ‡ãƒ«å¹»è¦š',
          desc: 'é‡ã¿ãŒæ­ªã‚“ã§ã„ã‚‹ï¼šã‚¹ãƒ­ãƒƒãƒˆ2ã®å‡ºåŠ›ãŒç•°å¸¸ã‚’èµ·ã“ã—ï¼ˆé€²æ— -2ã€œ4ï¼‰ã€ãƒ‡ãƒãƒƒã‚°æ™‚ã®æ•°ç‹¬ãƒžã‚¹ãŒ +1 å¢—ãˆã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Fallo IA: AlucinaciÃ³n',
          desc: 'Pesos distorsionados: El Slot 2 arriesga anomalÃ­as (-2~4 Progreso) y suma +1 celda vacÃ­a al Sudoku.',
        },
      };
      return map[locale];
    }

    case 'ai_issue_api_error': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'AI Debuff: API Error Overload',
          desc: 'Cloud AI gateway timeout / rate limit: AI Co-Pilot stops processing (0 Progress) and adds +1 blank Sudoku cell on debug.',
        },
        'en-slang': {
          title: 'AI Bug: API Overload',
          desc: 'Cloud rate-limited: AI stalls at 0 Progress and adds +1 blank Sudoku cell.',
        },
        zh: {
          title: 'AI å¼‚å¸¸ï¼šAPI è¿‡è½½æŠ¥é”™',
          desc: 'äº‘ç«¯ API è¶…æ—¶æˆ–é™æµï¼šAI å‰¯é©¾é©¶åœæ­¢æŽ¨è¿›ï¼ˆ0 è¿›åº¦ï¼‰ï¼Œå¹¶åœ¨è°ƒè¯•æ—¶å¢žåŠ  +1 ä¸ªæ•°ç‹¬ç©ºæ ¼ã€‚',
        },
        ja: {
          title: 'AI ãƒ‡ãƒãƒ•ï¼šAPI éŽè² è·ã‚¨ãƒ©ãƒ¼',
          desc: 'ã‚¯ãƒ©ã‚¦ãƒ‰ API ã‚¿ã‚¤ãƒ ã‚¢ã‚¦ãƒˆï¼šAI ãŒåœæ­¢ã—ï¼ˆé€²æ— 0ï¼‰ã€ãƒ‡ãƒãƒƒã‚°æ™‚ã®æ•°ç‹¬ãƒžã‚¹ãŒ +1 å¢—ãˆã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Fallo IA: Error de API',
          desc: 'LÃ­mite de API excedido: El Co-Piloto se detiene (0 Progreso) y suma +1 celda vacÃ­a al Sudoku.',
        },
      };
      return map[locale];
    }

    case 'ai_issue_low_perform': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'AI Debuff: Thermal Throttling',
          desc: 'Lab GPU overheating: Slot 2 AI task speed is cut by 50% and adds +1 blank Sudoku cell on debug.',
        },
        'en-slang': {
          title: 'AI Bug: Thermal Throttle',
          desc: 'Lab GPU melting: Slot 2 AI speed halved and adds +1 blank Sudoku cell.',
        },
        zh: {
          title: 'AI å¼‚å¸¸ï¼šæ•£çƒ­é™é¢‘',
          desc: 'å®žéªŒå®¤ç®—åŠ›è¿‡çƒ­é™é¢‘ï¼š2 å·æ§½ä½ AI æŽ¨è¿›é€Ÿåº¦å‡åŠï¼Œå¹¶åœ¨è°ƒè¯•æ—¶å¢žåŠ  +1 ä¸ªæ•°ç‹¬ç©ºæ ¼ã€‚',
        },
        ja: {
          title: 'AI ãƒ‡ãƒãƒ•ï¼šã‚µãƒ¼ãƒžãƒ«ã‚¹ãƒ­ãƒƒãƒˆãƒªãƒ³ã‚°',
          desc: 'ãƒ©ãƒœ GPU ç™ºç†±ï¼šã‚¹ãƒ­ãƒƒãƒˆ2ã® AI å‡¦ç†é€Ÿåº¦ãŒ 50% ä½Žä¸‹ã—ã€ãƒ‡ãƒãƒƒã‚°æ™‚ã®æ•°ç‹¬ãƒžã‚¹ãŒ +1 å¢—ãˆã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Fallo IA: Sobrecalentamiento',
          desc: 'GPU caliente: La velocidad del Slot 2 baja un 50% y suma +1 celda vacÃ­a al Sudoku.',
        },
      };
      return map[locale];
    }

    case 'ai_issue_disconnect': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'AI Debuff: Socket Disconnect',
          desc: 'Lab server socket dropped: Continuous AI Understanding passive gives 0 and adds +2 blank Sudoku cells on debug.',
        },
        'en-slang': {
          title: 'AI Bug: Socket Dropped',
          desc: 'Server disconnected: Passive AI Brain Juice = 0 and adds +2 blank Sudoku cells.',
        },
        zh: {
          title: 'AI å¼‚å¸¸ï¼šè¿žæŽ¥æ–­å¼€',
          desc: 'å®žéªŒå®¤æœåŠ¡å™¨æ–­å¼€ï¼šAI æŒç»­ç†è§£åº¦è¢«åŠ¨å½’é›¶ï¼Œå¹¶åœ¨è°ƒè¯•æ—¶å¢žåŠ  +2 ä¸ªæ•°ç‹¬ç©ºæ ¼ã€‚',
        },
        ja: {
          title: 'AI ãƒ‡ãƒãƒ•ï¼šã‚½ã‚±ãƒƒãƒˆåˆ‡æ–­',
          desc: 'ãƒ©ãƒœã‚µãƒ¼ãƒãƒ¼ã¨ã®æŽ¥ç¶šãŒåˆ‡æ–­ï¼šAI ã®ç¶™ç¶šç†è§£åº¦ãƒ‘ãƒƒã‚·ãƒ–ãŒ 0 ã«ãªã‚Šã€æ•°ç‹¬ãƒžã‚¹ãŒ +2 å¢—ãˆã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Fallo IA: DesconexiÃ³n',
          desc: 'ConexiÃ³n perdida: La pasiva de ComprensiÃ³n IA da 0 y suma +2 celdas vacÃ­as al Sudoku.',
        },
      };
      return map[locale];
    }

    case 'nindya_scale_lock': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Scale Lock (Foundation Studio)',
          desc: 'Strict advisor rule: You must finish and submit all 3 Small studio tasks before touching Medium, Large, or Thesis tasks.',
        },
        'en-slang': {
          title: 'Scale Lock (Studio Basics)',
          desc: 'Strict prof: Clear all 3 Quick Snack tasks first before Medium, Big, or Thesis tasks unlock.',
        },
        zh: {
          title: 'å°ºåº¦é”å®šï¼ˆåŸºç¡€å·¥ä½œå®¤ï¼‰',
          desc: 'å¯¼å¸ˆä¸¥æ ¼è¦æ±‚ï¼šå¿…é¡»å…ˆå®Œæˆå¹¶æäº¤å…¨éƒ¨ 3 ä¸ªå°åž‹å·¥ä½œå®¤ä»»åŠ¡ï¼Œæ‰èƒ½å¼€å§‹ä¸­åž‹ã€å¤§åž‹æˆ–æ¯•ä¸šè®¾è®¡ã€‚',
        },
        ja: {
          title: 'ã‚¹ã‚±ãƒ¼ãƒ«ãƒ­ãƒƒã‚¯ï¼ˆåŸºç¤Žã‚¹ã‚¿ã‚¸ã‚ªï¼‰',
          desc: 'æŒ‡å°Žæ•™å“¡ã®åŽ³å‘½ï¼šå°èª²é¡Œ 3 ã¤ã‚’ã™ã¹ã¦æå‡ºã™ã‚‹ã¾ã§ã€ä¸­èª²é¡Œãƒ»å¤§èª²é¡Œãƒ»å’æ¥­åˆ¶ä½œã«ã¯ç€æ‰‹ã§ããªã„ã€‚',
        },
        'es-MX': {
          title: 'Bloqueo de Escala (Taller Base)',
          desc: 'Regla estricta: Debes completar y entregar las 3 tareas PequeÃ±as antes de tocar Medianas, Grandes o Tesis.',
        },
      };
      return map[locale];
    }

    case 'nindya_daya_dukung': {
      const bp = p.bonusPct;
      const mb = p.mentalBurden;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Architectural Grit (+${bp}% Progress)`,
          desc: `Architecture resilience: Higher Mental Burden accelerates project progress (Burden ${mb}/6 -> +${bp}% Bonus).`,
        },
        'en-slang': {
          title: `Studio Grit (+${bp}% Progress)`,
          desc: `Built different: More Headache boosts your Progress speed (Load ${mb}/6 -> +${bp}% Bonus).`,
        },
        zh: {
          title: `å»ºç­‘æŠ—åŽ‹æ‰¿è½½ï¼ˆ+${bp}% è¿›åº¦ï¼‰`,
          desc: `å»ºç­‘ç”ŸéŸ§æ€§ï¼šæ¡Œé¢ä»»åŠ¡å¿ƒç†è´Ÿè·è¶Šé«˜ï¼Œä½œå“æŽ¨è¿›è¶Šå¿«ï¼ˆå½“å‰è´Ÿè· ${mb}/6 -> åŠ æˆ +${bp}%ï¼‰ã€‚`,
        },
        ja: {
          title: `å»ºç¯‰è€ä¹…åŠ›ï¼ˆé€²æ— +${bp}%ï¼‰`,
          desc: `å»ºç¯‰å­¦ç”Ÿã®ç²˜ã‚Šå¼·ã•ï¼šæœºã®èª²é¡Œã«ã‚ˆã‚‹é ­è„³è² æ‹…ãŒé«˜ã„ã»ã©é€²æ—ãŒåŠ é€Ÿï¼ˆè² æ‹… ${mb}/6 -> ãƒœãƒ¼ãƒŠã‚¹ +${bp}%ï¼‰ã€‚`,
        },
        'es-MX': {
          title: `Resistencia ArquitectÃ³nica (+${bp}% Prog.)`,
          desc: `Aguante de taller: Mayor Carga Mental acelera tu avance (Carga ${mb}/6 -> Bono +${bp}%).`,
        },
      };
      return map[locale];
    }

    case 'nindya_studio_charrette': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Studio Charrette (Immortal Focus)',
          desc: 'Model-making crunch active: Energy never drops (0 cost), Joy locked at 1, Stress locked at 9. Only 5 chosen cards can be played today.',
        },
        'en-slang': {
          title: 'Studio Charrette (Zero Cost)',
          desc: 'All-out model sprint: 0 Stamina cost, Vibes locked at 1, Panic locked at 9. Only 5 cards playable today.',
        },
        zh: {
          title: 'é€šå®µå¿«é¢˜ Charretteï¼ˆä¸æœ½ä¸“æ³¨ï¼‰',
          desc: 'å»ºç­‘æ¨¡åž‹å†²åˆºä¸­ï¼šä½“åŠ›é›¶æ¶ˆè€—ï¼Œæ„‰æ‚¦é”å®šä¸º 1ï¼ŒåŽ‹åŠ›é”å®šä¸º 9ã€‚ä»Šæ—¥ä»…å¯æ‰“å‡º 5 å¼ é€‰å®šå¡ç‰Œã€‚',
        },
        ja: {
          title: 'ã‚¹ã‚¿ã‚¸ã‚ªãƒ»ã‚·ãƒ£ãƒ¬ãƒƒãƒˆï¼ˆä¸æ»…ã®é›†ä¸­ï¼‰',
          desc: 'æ¨¡åž‹åˆ¶ä½œã‚¹ãƒ—ãƒªãƒ³ãƒˆä¸­ï¼šä½“åŠ›æ¶ˆè²» 0ã€ãƒ¡ãƒ³ã‚¿ãƒ« 1 å›ºå®šã€ã‚¹ãƒˆãƒ¬ã‚¹ 9 å›ºå®šã€‚ä»Šæ—¥ãƒ—ãƒ¬ã‚¤ã§ãã‚‹ã®ã¯é¸ã‚“ã  5 æžšã®ã¿ã€‚',
        },
        'es-MX': {
          title: 'Repentina de Taller (Enfoque Inmortal)',
          desc: 'Entrega de maqueta activa: EnergÃ­a no baja (costo 0), AlegrÃ­a en 1, EstrÃ©s en 9. Solo 5 cartas hoy.',
        },
      };
      return map[locale];
    }

    case 'nindya_studio_hangover': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Studio Hangover (1 Full Cycle)',
          desc: 'Aftermath of studio marathon: Max Energy capped at 5, Max Joy capped at 5, and Min Stress floored at 5 all day.',
        },
        'en-slang': {
          title: 'Studio Hangover (1 Cycle)',
          desc: 'Post-crunch crash: Max Stamina 5, Max Vibes 5, Min Panic 5 all day.',
        },
        zh: {
          title: 'å¿«é¢˜å®¿é†‰ï¼ˆæŒç»­ 1 å¤©ï¼‰',
          desc: 'é€šå®µèµ¶å›¾åŽé—ç—‡ï¼šå…¨å¤©ä½“åŠ›ä¸Šé™é™è‡³ 5ã€æ„‰æ‚¦ä¸Šé™é™è‡³ 5ã€åŽ‹åŠ›ä¸‹é™å‡è‡³ 5ã€‚',
        },
        ja: {
          title: 'ã‚¹ã‚¿ã‚¸ã‚ªãƒ»ãƒãƒ³ã‚°ã‚ªãƒ¼ãƒãƒ¼ï¼ˆ1 æ—¥é–“ï¼‰',
          desc: 'å¾¹å¤œä½œæ¥­ã®åå‹•ï¼šçµ‚æ—¥ã€æœ€å¤§ä½“åŠ› 5ã€æœ€å¤§ãƒ¡ãƒ³ã‚¿ãƒ« 5ã€æœ€å°ã‚¹ãƒˆãƒ¬ã‚¹ 5 ã«åˆ¶é™ã•ã‚Œã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Resaca de Taller (1 DÃ­a)',
          desc: 'Secuela del desvelo: EnergÃ­a mÃ¡x. 5, AlegrÃ­a mÃ¡x. 5 y EstrÃ©s mÃ­n. 5 todo el dÃ­a.',
        },
      };
      return map[locale];
    }

    case 'pia_reaction_katalis': {
      const rName = p.rName;
      const ch = p.chapter;
      const eff = p.pos;
      const isExt = Boolean(p.isExtinguished);
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: isExt ? `Chemical Catalyst: ${rName} [EXTINGUISHED]` : `Chemical Catalyst: ${rName} (Catalyst)`,
          desc: isExt
            ? 'âš ï¸ All catalyst buffs extinguished for the rest of the Chapter because Stress reached 8.'
            : `Chapter ${ch} Catalyst Effect: ${eff}`,
        },
        'en-slang': {
          title: isExt ? `Catalyst: ${rName} [DEAD]` : `Catalyst: ${rName}`,
          desc: isExt
            ? 'âš ï¸ Catalyst killed for the rest of the Act because Panic hit 8.'
            : `Act ${ch} Catalyst Buff: ${eff}`,
        },
        zh: {
          title: isExt ? `åŒ–å­¦å‚¬åŒ–ï¼š${rName} [å·²ç†„ç­]` : `åŒ–å­¦å‚¬åŒ–ï¼š${rName}ï¼ˆå‚¬åŒ–å‰‚ï¼‰`,
          desc: isExt
            ? 'âš ï¸ å› åŽ‹åŠ›è§¦åŠ 8ï¼Œæœ¬ç« èŠ‚å‰©ä½™æ—¶é—´å†…æ‰€æœ‰å‚¬åŒ–å¢žç›Šå·²ç†„ç­ã€‚'
            : `ç¬¬ ${ch} ç« å‚¬åŒ–æ•ˆæžœï¼š${eff}`,
        },
        ja: {
          title: isExt ? `åŒ–å­¦è§¦åª’ï¼š${rName} [æ¶ˆæ»…]` : `åŒ–å­¦è§¦åª’ï¼š${rName}ï¼ˆè§¦åª’ï¼‰`,
          desc: isExt
            ? 'âš ï¸ ã‚¹ãƒˆãƒ¬ã‚¹ãŒ 8 ã«é”ã—ãŸãŸã‚ã€ã“ã®ãƒãƒ£ãƒ—ã‚¿ãƒ¼ã®æ®‹ã‚ŠæœŸé–“ã¯ã™ã¹ã¦ã®è§¦åª’ãƒãƒ•ãŒæ¶ˆæ»…ã€‚'
            : `ãƒãƒ£ãƒ—ã‚¿ãƒ¼ ${ch} è§¦åª’åŠ¹æžœï¼š${eff}`,
        },
        'es-MX': {
          title: isExt ? `Catalizador: ${rName} [APAGADO]` : `Catalizador: ${rName}`,
          desc: isExt
            ? 'âš ï¸ Todos los buffs del catalizador se apagaron por el resto del CapÃ­tulo porque el EstrÃ©s llegÃ³ a 8.'
            : `Efecto Catalizador Cap. ${ch}: ${eff}`,
        },
      };
      return map[locale];
    }

    case 'pia_reaction_beban': {
      const rName = p.rName;
      const ch = p.chapter;
      const eff = p.neg;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Toxic Burden: ${rName} (Toxicity)`,
          desc: `Chapter ${ch} Side Effect: ${eff}`,
        },
        'en-slang': {
          title: `Toxic Load: ${rName}`,
          desc: `Act ${ch} Side Effect: ${eff}`,
        },
        zh: {
          title: `æ¯’æ€§è´Ÿè·ï¼š${rName}ï¼ˆå‰¯ä½œç”¨ï¼‰`,
          desc: `ç¬¬ ${ch} ç« å‰¯ä½œç”¨ï¼š${eff}`,
        },
        ja: {
          title: `æ¯’æ€§è² è·ï¼š${rName}ï¼ˆå‰¯ä½œç”¨ï¼‰`,
          desc: `ãƒãƒ£ãƒ—ã‚¿ãƒ¼ ${ch} å‰¯ä½œç”¨ï¼š${eff}`,
        },
        'es-MX': {
          title: `Carga TÃ³xica: ${rName}`,
          desc: `Efecto Secundario Cap. ${ch}: ${eff}`,
        },
      };
      return map[locale];
    }
    default:
      return null;
  }
}
