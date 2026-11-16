// src/data/locales/dynamicConditionLocales.ts - Dynamic parameterized conditions for ConditionTray
import type { LocaleId } from '../../engine/i18n';
import { getExpertConditionText } from './expertConditionLocales';
import { getSystemConditionText } from './systemConditionLocales';
import type { ConditionText } from './conditionLocales';

export function getDynamicConditionText(
  key: string,
  locale: LocaleId,
  p: Record<string, string | number> = {}
): ConditionText | null {
  const sysText = getSystemConditionText(key, locale, p);
  if (sysText) return sysText;

  if (locale === 'id') return null;

  switch (key) {
    case 'habit_stacking_count': {
      const c = p.count;
      const cur = p.currentBonus;
      const nxt = p.nextBonus;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Habit Stacking (Chain x${c})`,
          desc: `Small habits stacked consistently! Used Habit Stacking ${c}x (+${cur} last Progress). Next use gives +${nxt} Progress!`,
        },
        'en-slang': {
          title: `Habit Stacking (Chain x${c})`,
          desc: `Stacking wins! Played Habit Stacking ${c}x (+${cur} last Progress). Next drop hits +${nxt} Progress!`,
        },
        zh: {
          title: `ä¹ æƒ¯å åŠ ï¼ˆè¿žç»­ x${c}ï¼‰`,
          desc: `å¾®å°ä¹ æƒ¯æŒç»­ç§¯ç´¯ï¼å·²ä½¿ç”¨ Habit Stacking ${c} æ¬¡ï¼ˆä¸Šæ¬¡ +${cur} è¿›åº¦ï¼‰ï¼Œä¸‹æ¬¡ç›´æŽ¥ +${nxt} è¿›åº¦ï¼`,
        },
        ja: {
          title: `ç¿’æ…£ã®ç©ã¿é‡ã­ï¼ˆé€£éŽ– x${c}ï¼‰`,
          desc: `å°ã•ãªç¿’æ…£ã‚’ç¶™ç¶šä¸­ï¼Habit Stacking ã‚’ ${c} å›žä½¿ç”¨ï¼ˆå‰å›ž +${cur} é€²æ—ï¼‰ã€‚æ¬¡å›žã¯ +${nxt} é€²æ—ï¼`,
        },
        'es-MX': {
          title: `Habit Stacking (Cadena x${c})`,
          desc: `Â¡HÃ¡bitos apilados con constancia! Usado ${c} veces (+${cur} Progreso). Â¡El siguiente da +${nxt} Progreso!`,
        },
      };
      return map[locale];
    }

    case 'seinfeld_streak': {
      const s = p.streak;
      const ns = p.nextStreak;
      const nb = p.nextBonus;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Seinfeld Consistency Chain (x${s})`,
          desc: `Don't break the chain! Seinfeld Strategy is guaranteed in your hand next phase. Consecutive use (x${ns}) grants +${nb} Progress!`,
        },
        'en-slang': {
          title: `Seinfeld Streak (x${s})`,
          desc: `Don't break the streak! Seinfeld Strategy is locked in for next phase. Hitting x${ns} gives +${nb} Progress!`,
        },
        zh: {
          title: `å®‹é£žè¿žç»­é“¾ï¼ˆx${s}ï¼‰`,
          desc: `åˆ«æ–­æŽ‰è¿žèƒœï¼ä¸‹å›žåˆæ‰‹ç‰Œå¿…å‡º Seinfeld Strategyã€‚è¿žç»­æ‰“å‡ºï¼ˆx${ns}ï¼‰å¯èŽ· +${nb} è¿›åº¦ï¼`,
        },
        ja: {
          title: `ã‚µã‚¤ãƒ³ãƒ•ã‚§ãƒ«ãƒ‰é€£ç¶šè¨˜éŒ²ï¼ˆx${s}ï¼‰`,
          desc: `é€£ç¶šè¨˜éŒ²ã‚’æ­¢ã‚ã‚‹ãªï¼æ¬¡ã®ãƒ•ã‚§ãƒ¼ã‚ºã‚‚æ‰‹æœ­ã« Seinfeld Strategy ãŒç¢ºå®šå‡ºç¾ã€‚é€£ç¶šä½¿ç”¨ï¼ˆx${ns}ï¼‰ã§åˆè¨ˆ +${nb} é€²æ—ï¼`,
        },
        'es-MX': {
          title: `Racha Seinfeld (x${s})`,
          desc: `Â¡No rompas la cadena! Seinfeld Strategy saldrÃ¡ seguro la prÃ³xima fase. Al llegar a x${ns} ganas +${nb} Progreso.`,
        },
      };
      return map[locale];
    }

    case 'leitner_box_count': {
      const box = p.box;
      const nextBox = p.nextBox;
      const isBox2 = Number(nextBox) === 2;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Leitner System (Box ${box}/3)`,
          desc: `Your flashcards reached Box ${box}/3. Playing Leitner System again promotes it to Box ${nextBox} (${isBox2 ? '+15 Understanding & +1 Joy' : '+20 Understanding, +2 Joy, -1 Stress'}).`,
        },
        'en-slang': {
          title: `Leitner System (Box ${box}/3)`,
          desc: `Deck is at Box ${box}/3. Next Leitner System levels it to Box ${nextBox} (${isBox2 ? '+15 Brain Juice & +1 Vibes' : '+20 Brain Juice, +2 Vibes, -1 Panic'}).`,
        },
        zh: {
          title: `èŽ±ç‰¹çº³è®°å¿†ç®±ï¼ˆç¬¬ ${box}/3 æ ¼ï¼‰`,
          desc: `ç¬”è®°å¡å·²å‡è‡³ç¬¬ ${box}/3 æ ¼ã€‚å†æ¬¡æ‰“å‡º Leitner System å°†å‡è‡³ç¬¬ ${nextBox} æ ¼ï¼ˆ${isBox2 ? '+15 ç†è§£åº¦ä¸Ž +1 æ„‰æ‚¦' : '+20 ç†è§£åº¦ã€+2 æ„‰æ‚¦ã€-1 åŽ‹åŠ›'}ï¼‰ã€‚`,
        },
        ja: {
          title: `ãƒ©ã‚¤ãƒˆãƒŠãƒ¼ãƒ»ã‚·ã‚¹ãƒ†ãƒ ï¼ˆãƒœãƒƒã‚¯ã‚¹ ${box}/3ï¼‰`,
          desc: `ãƒŽãƒ¼ãƒˆãŒãƒ¬ãƒ™ãƒ« ${box}/3 ã«åˆ°é”ã€‚ã‚‚ã†ä¸€åº¦ Leitner System ã‚’ä½¿ã†ã¨ãƒœãƒƒã‚¯ã‚¹ ${nextBox} ã¸æ˜‡æ ¼ï¼ˆ${isBox2 ? 'ç†è§£åº¦ +15 & ãƒ¡ãƒ³ã‚¿ãƒ« +1' : 'ç†è§£åº¦ +20ã€ãƒ¡ãƒ³ã‚¿ãƒ« +2ã€ã‚¹ãƒˆãƒ¬ã‚¹ -1'}ï¼‰ã€‚`,
        },
        'es-MX': {
          title: `Sistema Leitner (Caja ${box}/3)`,
          desc: `Tus fichas subieron a la Caja ${box}/3. Usar Leitner System otra vez sube a Caja ${nextBox} (${isBox2 ? '+15 ComprensiÃ³n y +1 AlegrÃ­a' : '+20 ComprensiÃ³n, +2 AlegrÃ­a, -1 EstrÃ©s'}).`,
        },
      };
      return map[locale];
    }

    case 'interleaving_switch_count': {
      const sw = p.switches;
      const u = p.nextBonusUnd;
      const pr = p.nextBonusProg;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Interleaving Rotation (Switches x${sw})`,
          desc: `Switched courses ${sw}x while Interleaving is active! Next switch grants +${u} Understanding and +${pr} Progress!`,
        },
        'en-slang': {
          title: `Interleaving Rotation (x${sw})`,
          desc: `Swapped subjects ${sw}x! Next swap drops +${u} Brain Juice and +${pr} Progress!`,
        },
        zh: {
          title: `äº¤é”™è½®æ¢ï¼ˆåˆ‡æ¢ x${sw}ï¼‰`,
          desc: `å·²åˆ‡æ¢ç§‘ç›® ${sw} æ¬¡ï¼ä¸‹æ¬¡åˆ‡æ¢ç§‘ç›®å¯èŽ· +${u} ç†è§£åº¦ä¸Ž +${pr} è¿›åº¦ï¼`,
        },
        ja: {
          title: `ã‚¤ãƒ³ã‚¿ãƒ¼ãƒªãƒ¼ãƒ“ãƒ³ã‚°ï¼ˆåˆ‡æ›¿ x${sw}ï¼‰`,
          desc: `ç§‘ç›®ã‚’ ${sw} å›žåˆ‡ã‚Šæ›¿ãˆã¾ã—ãŸï¼æ¬¡ã®åˆ‡æ›¿ã§ç†è§£åº¦ +${u}ã€é€²æ— +${pr} ãƒœãƒ¼ãƒŠã‚¹ï¼`,
        },
        'es-MX': {
          title: `RotaciÃ³n Interleaving (Cambios x${sw})`,
          desc: `Â¡Cambiaste de materia ${sw} veces! El prÃ³ximo cambio da +${u} ComprensiÃ³n y +${pr} Progreso.`,
        },
      };
      return map[locale];
    }

    case 'hazard_burnout': {
      const step = p.step;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Critical Stress [Phase ${step}/3]`,
          desc: `Severe mental strain at max stress for ${step} consecutive phases. Persisting for 3 phases causes immediate collapse and drop out!`,
        },
        'en-slang': {
          title: `Critical Panic [Phase ${step}/3]`,
          desc: `Max Panic for ${step} phases straight! Hit 3 phases and you crash out & drop out!`,
        },
        zh: {
          title: `æžåº¦é«˜åŽ‹ [é˜¶æ®µ ${step}/3]`,
          desc: `åŽ‹åŠ›å·²è¿žç»­ ${step} ä¸ªé˜¶æ®µè¾¾åˆ°ä¸Šé™ï¼è‹¥æŒç»­æ»¡ 3 ä¸ªé˜¶æ®µï¼Œå°†ç›´æŽ¥å´©æºƒé€€å­¦ã€‚è¯·ç«‹åˆ»ä¼‘æ¯æˆ–é™åŽ‹ï¼`,
        },
        ja: {
          title: `ã‚¹ãƒˆãƒ¬ã‚¹é™ç•Œ [ãƒ•ã‚§ãƒ¼ã‚º ${step}/3]`,
          desc: `${step} ãƒ•ã‚§ãƒ¼ã‚ºé€£ç¶šã§ã‚¹ãƒˆãƒ¬ã‚¹ãŒæœ€å¤§ã§ã™ã€‚3 ãƒ•ã‚§ãƒ¼ã‚ºç¶šãã¨ç‡ƒãˆå°½ãç—‡å€™ç¾¤ã§ä¸­é€€ã—ã¦ã—ã¾ã„ã¾ã™ã€‚ä»Šã™ãä¼‘æ†©ã‚„ã‚¹ãƒˆãƒ¬ã‚¹è§£æ¶ˆã‚’ï¼`,
        },
        'es-MX': {
          title: `EstrÃ©s CrÃ­tico [Fase ${step}/3]`,
          desc: `Llevas ${step} fases seguidas con estrÃ©s mÃ¡ximo. Â¡Si llegas a 3 fases colapsarÃ¡s y reprobarÃ¡s!`,
        },
      };
      return map[locale];
    }

    case 'hazard_apathy': {
      const step = p.step;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Apathy Hazard [Phase ${step}/4]`,
          desc: `Feeling empty and unmotivated for ${step} consecutive phases. Continuing for 4 phases results in dropping out from apathy!`,
        },
        'en-slang': {
          title: `Zero Vibes Hazard [Phase ${step}/4]`,
          desc: `Zero motivation for ${step} phases straight! 4 phases = instant apathy drop out!`,
        },
        zh: {
          title: `ä¸§å¤±åŠ¨åŠ› [é˜¶æ®µ ${step}/4]`,
          desc: `å·²è¿žç»­ ${step} ä¸ªé˜¶æ®µæ„‰æ‚¦å½’é›¶ï¼è‹¥æŒç»­æ»¡ 4 ä¸ªé˜¶æ®µï¼Œå°†å› å½»åº•å€¦æ€ è€Œé€€å­¦ã€‚è¯·å°½å¿«æ”¾æ¾æ¢å¤å¿ƒæƒ…ï¼`,
        },
        ja: {
          title: `ç„¡æ°—åŠ›è­¦å‘Š [ãƒ•ã‚§ãƒ¼ã‚º ${step}/4]`,
          desc: `${step} ãƒ•ã‚§ãƒ¼ã‚ºé€£ç¶šã§ãƒ¡ãƒ³ã‚¿ãƒ«ãŒ 0 ã§ã™ã€‚4 ãƒ•ã‚§ãƒ¼ã‚ºç¶šãã¨æ„æ¬²å–ªå¤±ã§ä¸­é€€ã«ãªã‚Šã¾ã™ã€‚æ—©ã‚ã«ä¼‘æ†©ã‚„æ°—åˆ†è»¢æ›ã‚’ï¼`,
        },
        'es-MX': {
          title: `Riesgo de ApatÃ­a [Fase ${step}/4]`,
          desc: `Llevas ${step} fases seguidas sin motivaciÃ³n. Â¡Si llegas a 4 fases abandonarÃ¡s el semestre!`,
        },
      };
      return map[locale];
    }

    case 'mental_burden': {
      const mb = p.mentalBurden;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Heavy Mental Burden',
          desc: `Active tasks accumulation (${mb}/6): Energy consumption increases if mental burden exceeds 6.`,
        },
        'en-slang': {
          title: 'Heavy Headache',
          desc: `Active task load (${mb}/6): Stamina drain jumps if Headache exceeds 6.`,
        },
        zh: {
          title: 'æ²‰é‡å¿ƒç†è´Ÿè·',
          desc: `è¿›è¡Œä¸­ä»»åŠ¡ç§¯åŽ‹ï¼ˆ${mb}/6ï¼‰ï¼šè‹¥å¿ƒç†è´Ÿè·è¶…è¿‡ 6ï¼Œè¡ŒåŠ¨ä½“åŠ›æ¶ˆè€—å°†ä¼šå¢žåŠ ã€‚`,
        },
        ja: {
          title: 'é‡ã„é ­è„³è² æ‹…',
          desc: `é€²è¡Œä¸­èª²é¡Œã®è“„ç©ï¼ˆ${mb}/6ï¼‰ï¼šé ­è„³è² æ‹…ãŒ 6 ã‚’è¶…ãˆã‚‹ã¨å­¦ç¿’æ™‚ã®æ¶ˆè²»ä½“åŠ›ãŒå¢—åŠ ã—ã¾ã™ã€‚`,
        },
        'es-MX': {
          title: 'Carga Mental Pesada',
          desc: `AcumulaciÃ³n de tareas (${mb}/6): El gasto de EnergÃ­a sube si la carga mental pasa de 6.`,
        },
      };
      return map[locale];
    }

    case 'nirmala_morning_sluggish': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Morning Sluggishness (Nocturnal Muse)',
          desc: 'Character Passive: In Morning, hand size is reduced by 1 (2 cards) and Rest Energy recovery is halved.',
        },
        'en-slang': {
          title: 'Morning Grogginess (Night Owl)',
          desc: 'Passive: Morning hand has 1 less card (2 cards) and Chill Out Stamina heal is cut by 50%.',
        },
        zh: {
          title: 'æ™¨é—´å€¦æ€ ï¼ˆå¤œè¡Œç¼ªæ–¯ï¼‰',
          desc: 'è§’è‰²è¢«åŠ¨ï¼šæ—©æ™¨é˜¶æ®µæ‰‹ç‰Œæ•° -1ï¼ˆä»… 2 å¼ ï¼‰ï¼Œä¸”ä¼‘æ¯æ¢å¤çš„ä½“åŠ›å‡åŠã€‚',
        },
        ja: {
          title: 'æœã®æ°—ã ã‚‹ã•ï¼ˆå¤œåž‹ãƒŸãƒ¥ãƒ¼ã‚ºï¼‰',
          desc: 'ã‚­ãƒ£ãƒ©å›ºæœ‰ï¼šæœãƒ•ã‚§ãƒ¼ã‚ºã¯æ‰‹æœ­ãŒ 1 æžšæ¸›ã‚Šï¼ˆ2æžšï¼‰ã€ä¼‘æ†©ã®ä½“åŠ›å›žå¾©ã‚‚ 50% æ¸›å°‘ã™ã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Flojera Matutina (Musa Nocturna)',
          desc: 'Pasiva: En la MaÃ±ana robas 1 carta menos (solo 2) y recuperas 50% menos EnergÃ­a al descansar.',
        },
      };
      return map[locale];
    }

    case 'night_surge': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Night Surge (Nirmala)',
          desc: 'Passive: Study card Progress and Understanding gains are multiplied by 1.75x at Night.',
        },
        'en-slang': {
          title: 'Night Surge (Nirmala)',
          desc: 'Passive: Study Progress & Brain Juice hit 1.75x at Night!',
        },
        zh: {
          title: 'å¤œé—´çˆ†å‘ï¼ˆNirmalaï¼‰',
          desc: 'è¢«åŠ¨ï¼šå¤œæ™šé˜¶æ®µå­¦ä¹ å¡çš„è¿›åº¦ä¸Žç†è§£åº¦èŽ·å–æå‡è‡³ 1.75 å€ã€‚',
        },
        ja: {
          title: 'ãƒŠã‚¤ãƒˆã‚µãƒ¼ã‚¸ï¼ˆNirmalaï¼‰',
          desc: 'ãƒ‘ãƒƒã‚·ãƒ–ï¼šå¤œãƒ•ã‚§ãƒ¼ã‚ºä¸­ã€å­¦ç¿’ã‚«ãƒ¼ãƒ‰ã®é€²æ—ã¨ç†è§£åº¦ç²å¾—ãŒ 1.75 å€ã«ãªã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Impulso Nocturno (Nirmala)',
          desc: 'Pasiva: El Progreso y ComprensiÃ³n al estudiar se multiplican x1.75 en la Noche.',
        },
      };
      return map[locale];
    }

    case 'bhumi_overwhelmed': {
      const left = p.left;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Overwhelmed (${left} Days Left)`,
          desc: 'Adaptive system jammed. Adapt cards locked, Energy Reserve lost (0), Stress min 4, Energy max 4, Joy max 1, and -50% Progress & Understanding.',
        },
        'en-slang': {
          title: `Overwhelmed (${left} Days Left)`,
          desc: 'System bricked! Adapt cards locked, Reserve wiped (0), Panic min 4, Stamina max 4, Vibes max 1, -50% Progress & Brain Juice.',
        },
        zh: {
          title: `è¿‡è½½å´©æºƒï¼ˆå‰©ä½™ ${left} å¤©ï¼‰`,
          desc: 'é€‚åº”ç³»ç»Ÿå¡æ­»ï¼šAdapt å¡é”å®šï¼Œå‚¨å¤‡èƒ½é‡æ¸…é›¶ï¼ŒåŽ‹åŠ›æœ€ä½Ž 4ã€ä½“åŠ›ä¸Šé™ 4ã€æ„‰æ‚¦ä¸Šé™ 1ï¼Œè¿›åº¦ä¸Žç†è§£åº¦ -50%ã€‚',
        },
        ja: {
          title: `éŽè² è·çŠ¶æ…‹ï¼ˆæ®‹ã‚Š ${left} æ—¥ï¼‰`,
          desc: 'é©å¿œã‚·ã‚¹ãƒ†ãƒ åœæ­¢ï¼šAdapt ã‚«ãƒ¼ãƒ‰ãƒ­ãƒƒã‚¯ã€äºˆå‚™ã‚¨ãƒãƒ«ã‚®ãƒ¼ 0ã€ã‚¹ãƒˆãƒ¬ã‚¹ä¸‹é™ 4ã€ä½“åŠ›ä¸Šé™ 4ã€ãƒ¡ãƒ³ã‚¿ãƒ«ä¸Šé™ 1ã€é€²æ—ãƒ»ç†è§£åº¦ -50%ã€‚',
        },
        'es-MX': {
          title: `Saturado (${left} dÃ­as restantes)`,
          desc: 'Sistema trabado: Cartas Adapt bloqueadas, Reserva en 0, EstrÃ©s mÃ­n. 4, EnergÃ­a mÃ¡x. 4, AlegrÃ­a mÃ¡x. 1, -50% Progreso y ComprensiÃ³n.',
        },
      };
      return map[locale];
    }

    case 'bhumi_burden_stacks': {
      const bStacks = p.bStacks;
      const riskPct = p.riskPct;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Adaptation Burden (${bStacks} Stacks)`,
          desc: `Each Adapt card adds 1â€“5 burden stacks. Each stack adds +0.75% Overwhelmed risk at phase start (Current risk: ${riskPct}%).`,
        },
        'en-slang': {
          title: `Adapt Load (${bStacks} Stacks)`,
          desc: `Every Adapt move adds 1â€“5 load stacks (+0.75% Overwhelmed risk per stack each phase. Current: ${riskPct}%).`,
        },
        zh: {
          title: `é€‚åº”è´Ÿè·ï¼ˆ${bStacks} å±‚ï¼‰`,
          desc: `æ¯æ¬¡ä½¿ç”¨ Adapt å¡å¢žåŠ  1â€“5 å±‚è´Ÿè·ï¼Œæ¯å±‚åœ¨å›žåˆåˆå¸¦æ¥ +0.75% è¿‡è½½é£Žé™©ï¼ˆå½“å‰é£Žé™©ï¼š${riskPct}%ï¼‰ã€‚`,
        },
        ja: {
          title: `é©å¿œè² è·ï¼ˆ${bStacks} ã‚¹ã‚¿ãƒƒã‚¯ï¼‰`,
          desc: `Adapt ã‚«ãƒ¼ãƒ‰ä½¿ç”¨ã”ã¨ã« 1ã€œ5 ã‚¹ã‚¿ãƒƒã‚¯å¢—åŠ ã€‚1 ã‚¹ã‚¿ãƒƒã‚¯ã«ã¤ããƒ•ã‚§ãƒ¼ã‚ºé–‹å§‹æ™‚ã®éŽè² è·ãƒªã‚¹ã‚¯ +0.75%ï¼ˆç¾åœ¨ï¼š${riskPct}%ï¼‰ã€‚`,
        },
        'es-MX': {
          title: `Carga Adaptativa (${bStacks} Cargas)`,
          desc: `Cada carta Adapt suma 1â€“5 cargas (+0.75% riesgo de SaturaciÃ³n por carga. Riesgo actual: ${riskPct}%).`,
        },
      };
      return map[locale];
    }

    case 'bhumi_energy_reserve': {
      const res = p.reserve;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Energy Reserve (${res}âš¡)`,
          desc: 'Stored adaptive energy. Automatically spent to cover Energy shortfalls when playing technique cards.',
        },
        'en-slang': {
          title: `Stamina Reserve (${res}âš¡)`,
          desc: 'Banked adaptive juice. Auto-covers Stamina shortages when playing cards.',
        },
        zh: {
          title: `å‚¨å¤‡èƒ½é‡ï¼ˆ${res}âš¡ï¼‰`,
          desc: 'è‡ªé€‚åº”è½¬æ¢å‚¨å­˜çš„èƒ½é‡ã€‚æ‰“å‡ºå­¦ä¹ å¡ä½“åŠ›ä¸è¶³æ—¶å°†è‡ªåŠ¨æŠµæ‰£ã€‚',
        },
        ja: {
          title: `äºˆå‚™ã‚¨ãƒãƒ«ã‚®ãƒ¼ï¼ˆ${res}âš¡ï¼‰`,
          desc: 'é©å¿œå¤‰æ›ã§è“„ãˆãŸã‚¨ãƒãƒ«ã‚®ãƒ¼ã€‚ã‚«ãƒ¼ãƒ‰ä½¿ç”¨æ™‚ã«ä½“åŠ›ãŒè¶³ã‚Šãªã„å ´åˆã€è‡ªå‹•çš„ã«è£œå¡«ã•ã‚Œã‚‹ã€‚',
        },
        'es-MX': {
          title: `Reserva de EnergÃ­a (${res}âš¡)`,
          desc: 'EnergÃ­a adaptativa guardada. Se usa automÃ¡ticamente para cubrir faltantes al jugar cartas.',
        },
      };
      return map[locale];
    }

    case 'mahika_code_blue': {
      const cb = p.cbPhases;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `CODE BLUE (${cb}/8 Phases to Collapse)`,
          desc: 'Clinical emergency active! Energy and Joy locked at 1, Stress +1 per phase. 33% chance to draw Revival. Reaching 8 phases without Revival causes burnout drop out!',
        },
        'en-slang': {
          title: `CODE BLUE (${cb}/8 to Crash)`,
          desc: 'Clinical emergency! Stamina & Vibes locked at 1, Panic +1/phase. 33% Revival draw rate. 8 phases without Revival = game over!',
        },
        zh: {
          title: `CODE BLUEï¼ˆ${cb}/8 é˜¶æ®µåŽå´©æºƒï¼‰`,
          desc: 'ä¸´åºŠæ€¥æ•‘è­¦æŠ¥ï¼ä½“åŠ›ä¸Žæ„‰æ‚¦é”å®šä¸º 1ï¼Œæ¯é˜¶æ®µåŽ‹åŠ› +1ï¼ŒæŠ½åˆ° Revival æ¦‚çŽ‡ 33%ã€‚è‹¥æ’‘è¿‡ 8 é˜¶æ®µæœªæ‰“å‡º Revival å°†é€€å­¦ï¼',
        },
        ja: {
          title: `CODE BLUEï¼ˆå´©å£Šã¾ã§ ${cb}/8 ãƒ•ã‚§ãƒ¼ã‚ºï¼‰`,
          desc: 'åŒ»ç™‚ç·Šæ€¥äº‹æ…‹ï¼ä½“åŠ›ã¨ãƒ¡ãƒ³ã‚¿ãƒ«ãŒ 1 ã«å›ºå®šã€æ¯Žãƒ•ã‚§ãƒ¼ã‚ºã‚¹ãƒˆãƒ¬ã‚¹ +1ã€‚Revival å‡ºç¾çŽ‡ 33%ã€‚8 ãƒ•ã‚§ãƒ¼ã‚ºä»¥å†…ã« Revival ã‚’å‡ºã›ãªã„ã¨å´©å£Šãƒ»ä¸­é€€ã«ãªã‚‹ï¼',
        },
        'es-MX': {
          title: `CODE BLUE (${cb}/8 Fases al Colapso)`,
          desc: 'Â¡Emergencia clÃ­nica! EnergÃ­a y AlegrÃ­a en 1, EstrÃ©s +1/fase. 33% chance de robar Revival. Â¡8 fases sin Revival = colapso!',
        },
      };
      return map[locale];
    }

    case 'mahika_critical_stacks': {
      const cs = p.cStacks;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Critical Threshold (${cs}/3 Max Stress)`,
          desc: `Stress hit 10 a total of ${cs}x. Reaching 3 triggers CODE BLUE! Rest recovery is reduced by 33% per stack.`,
        },
        'en-slang': {
          title: `Critical Threshold (${cs}/3 Max Panic)`,
          desc: `Hit max Panic ${cs}x. 3x triggers CODE BLUE! Rest heal drops 33% per stack.`,
        },
        zh: {
          title: `ä¸´ç•Œé˜ˆå€¼ï¼ˆæ»¡åŽ‹ ${cs}/3 æ¬¡ï¼‰`,
          desc: `åŽ‹åŠ›ç´¯è®¡è¾¾åˆ°ä¸Šé™ ${cs} æ¬¡ã€‚æ»¡ 3 æ¬¡å°†ç›´æŽ¥è§¦å‘ CODE BLUEï¼æ¯å±‚ä½¿ä¼‘æ¯æ¢å¤é™ä½Ž 33%ã€‚`,
        },
        ja: {
          title: `è‡¨ç•Œãƒ©ã‚¤ãƒ³ï¼ˆæœ€å¤§ã‚¹ãƒˆãƒ¬ã‚¹ ${cs}/3ï¼‰`,
          desc: `ã‚¹ãƒˆãƒ¬ã‚¹ãŒä¸Šé™(10)ã« ${cs} å›žåˆ°é”ã€‚3 å›žã«é”ã™ã‚‹ã¨ CODE BLUE ãŒç™ºå‹•ï¼1 ã‚¹ã‚¿ãƒƒã‚¯ã”ã¨ã«ä¼‘æ†©å›žå¾©ãŒ 33% æ¸›å°‘ã€‚`,
        },
        'es-MX': {
          title: `Umbral CrÃ­tico (${cs}/3 EstrÃ©s MÃ¡x.)`,
          desc: `El estrÃ©s llegÃ³ al mÃ¡ximo ${cs} veces. Â¡A las 3 se activa CODE BLUE! CuraciÃ³n al descansar -33% por carga.`,
        },
      };
      return map[locale];
    }

    case 'mahika_istirahat_prima': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Prime Rest (+50% Recovery)',
          desc: 'Clinical recovery: While not at critical threshold, Quick Rest restores 50% more Energy and relieves Stress more effectively.',
        },
        'en-slang': {
          title: 'Prime Rest (+50% Heal)',
          desc: 'Clean recovery: While off critical stacks, Chill Out heals +50% Stamina and clears more Panic.',
        },
        zh: {
          title: 'ä¼˜è´¨æ¢å¤ï¼ˆ+50% æ¢å¤ï¼‰',
          desc: 'ä¸´åºŠæ¢å¤ï¼šæœªå¤„äºŽä¸´ç•ŒçŠ¶æ€æ—¶ï¼Œå¿«é€Ÿä¼‘æ¯å¤šæ¢å¤ 50% ä½“åŠ›å¹¶æ›´æœ‰æ•ˆç¼“è§£åŽ‹åŠ›ã€‚',
        },
        ja: {
          title: 'æœ€è‰¯ã®ä¼‘æ¯ï¼ˆå›žå¾© +50%ï¼‰',
          desc: 'è‡¨åºŠãƒªã‚«ãƒãƒªãƒ¼ï¼šè‡¨ç•ŒçŠ¶æ…‹ã§ãªã„é™ã‚Šã€å°ä¼‘æ­¢ã§ã®ä½“åŠ›å›žå¾©ãŒ +50% å¢—åŠ ã—ã‚¹ãƒˆãƒ¬ã‚¹ã‚‚åŠ¹çŽ‡ã‚ˆãä¸‹ãŒã‚‹ã€‚',
        },
        'es-MX': {
          title: 'Descanso Ã“ptimo (+50% CuraciÃ³n)',
          desc: 'RecuperaciÃ³n clÃ­nica: Mientras no estÃ©s en umbral crÃ­tico, Descanso RÃ¡pido cura +50% EnergÃ­a y baja mÃ¡s EstrÃ©s.',
        },
      };
      return map[locale];
    }

    case 'fallback_condition': {
      const title = p.title;
      const hint = p.hint;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: String(title),
          desc: hint ? `Active character condition: ${hint}.` : `"${title}" is currently active and affecting your study.`,
        },
        'en-slang': {
          title: String(title),
          desc: hint ? `Active status: ${hint}.` : `"${title}" is active right now.`,
        },
        zh: {
          title: String(title),
          desc: hint ? `å½“å‰è§’è‰²çŠ¶æ€ï¼š${hint}ã€‚` : `ã€Œ${title}ã€æ­£åœ¨ç”Ÿæ•ˆå¹¶å½±å“ä½ çš„å­¦ä¹ ã€‚`,
        },
        ja: {
          title: String(title),
          desc: hint ? `ç™ºå‹•ä¸­ã®çŠ¶æ…‹ï¼š${hint}ã€‚` : `ã€Œ${title}ã€ãŒç™ºå‹•ä¸­ã§ã€å­¦ç¿’ã«å½±éŸ¿ã‚’ä¸Žãˆã¦ã„ã¾ã™ã€‚`,
        },
        'es-MX': {
          title: String(title),
          desc: hint ? `CondiciÃ³n activa: ${hint}.` : `"${title}" estÃ¡ activo e influye en tu estudio.`,
        },
      };
      return map[locale];
    }

    default:
      return getExpertConditionText(key, locale, p);
  }
}
