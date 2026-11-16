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
          title: '临床分诊（书桌直觉）',
          desc: '急诊直觉：Mahika 将书桌任务分为三级（稳定 +15%、优先 +30%、紧急 +45% 进度），留意任务上的便利贴标签！',
        },
        ja: {
          title: '臨床トリアージ（学習直感）',
          desc: '救命医の直感：机の課題を 3 段階で評価（安定 +15%、優先 +30%、緊急 +45% 進捗）。課題カードの付箋をチェック！',
        },
        'es-MX': {
          title: 'Triaje Clínico',
          desc: 'Instinto médico: Clasifica tareas en 3 niveles (Estable +15%, Prioridad +30%, Emergencia +45% Progreso).',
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
          title: `Veni Vidi Vici（+${pb}% 进度，+${ub}% 理解度）`,
          desc: `每完成提交一份任务，永久提升全行动 +${pb}% 进度与 +${ub}% 理解度（当前已完成 ${cc} 份）。`,
        },
        ja: {
          title: `Veni Vidi Vici（進捗 +${pb}%、理解度 +${ub}%）`,
          desc: `課題を提出するたび永久強化：全行動の進捗 +${pb}%、理解度 +${ub}%（現在 ${cc} 件完了）。`,
        },
        'es-MX': {
          title: `Veni Vidi Vici (+${pb}% Prog., +${ub}% Comp.)`,
          desc: `Cada tarea entregada da impulso permanente: +${pb}% Progreso y +${ub}% Comprensión (${cc} completadas).`,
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
          title: `皇帝（+${sp} 扩散进度）`,
          desc: `全局掌控：全科总理解度（${tu} 点）每次学习都会额外向所有进行中任务平均扩散 +${sp} 进度（受夜间法庭倍率加成！）。`,
        },
        ja: {
          title: `ジ・エンペラー（全体進捗 +${sp}）`,
          desc: `俯瞰的カリスマ：全科目の合計理解度（${tu}pt）に応じ、学習するたび進行中の全課題へ +${sp} の進捗が均等に波及する（夜の審判倍率も適用！）。`,
        },
        'es-MX': {
          title: `El Emperador (+${sp} Progreso Grupal)`,
          desc: `Visión total: Tu comprensión global (${tu} pts) reparte +${sp} Progreso a todas tus tareas activas cada vez que estudias.`,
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
          desc: `Multiplier: ${mult} · Blessing Chance: ${pct}%\nDeck Composition: ${comp}\n💡 Hint: ${hint}`,
        },
        'en-slang': {
          title: `Night Court: ${lbl}`,
          desc: `Mult: ${mult} · Blessing Odds: ${pct}%\nHand Mix: ${comp}\n💡 Tip: ${hint}`,
        },
        zh: {
          title: `夜间审判：${lbl}`,
          desc: `效果倍率：${mult} · 祝福概率：${pct}%\n牌桌构成：${comp}\n💡 提示：${hint}`,
        },
        ja: {
          title: `夜の審判：${lbl}`,
          desc: `効果倍率：${mult} · 恩恵確率：${pct}%\nテーブル構成：${comp}\n💡 ヒント：${hint}`,
        },
        'es-MX': {
          title: `Corte Nocturna: ${lbl}`,
          desc: `Multiplicador: ${mult} · Prob. Bendición: ${pct}%\nMesa: ${comp}\n💡 Pista: ${hint}`,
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
          title: `恶魔赌注（${ds} 层）`,
          desc: `夜晚筹码累积：每打出 1 张常规学习卡 +1 层（+1.5% 触发夜间法庭概率）。当前触发概率：${cc}%。`,
        },
        ja: {
          title: `デビルズ・ステーク（${ds} スタック）`,
          desc: `夜の賭け金：通常学習カード 1 枚ごとに +1 スタック（夜の審判発生率 +1.5%）。現在の発生率：${cc}%。`,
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
          title: `及时行乐 Carpe Diem（${cd} 天）`,
          desc: '夜间法庭大胜！进度与理解度获取倍增，精力充沛！',
        },
        ja: {
          title: `カルペ・ディエム（${cd} 日間）`,
          desc: '夜の審判で大勝利！進捗と理解度の獲得量が倍増し、体力が溢れ出す！',
        },
        'es-MX': {
          title: `Carpe Diem (${cd} Días)`,
          desc: '¡Victoria épica en la Corte Nocturna! Progreso y Comprensión multiplicados y Energía desbordante.',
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
          title: `审判惩罚 Judgement（${jm} 天）`,
          desc: '夜间法庭赌输惩罚：体力上限受限并附带额外压力惩罚。',
        },
        ja: {
          title: `ジャッジメント（${jm} 日間）`,
          desc: '夜の審判の敗北ペナルティ：体力上限が制限され、ストレス増加ペナルティを受ける。',
        },
        'es-MX': {
          title: `Juicio (${jm} Días)`,
          desc: 'Castigo por perder la apuesta nocturna: Energía limitada y penalización de Estrés.',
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
          title: 'AI 认知预训练（固有被动）',
          desc: hasAi
            ? 'AI 助手正在积极建模研究（每阶段为 2 号槽位课程提供 +8~20 理解度）。'
            : 'AI 助手正在自主抓取文献（每阶段为随机课程提供 +5~15 理解度）。',
        },
        ja: {
          title: 'AI 認知リサーチ（固有パッシブ）',
          desc: hasAi
            ? 'AI アシスタントが研究・モデリング中（毎フェーズ スロット2の科目に理解度 +8〜20）。'
            : 'AI アシスタントが自律クロール研究中（毎フェーズ ランダム科目に理解度 +5〜15）。',
        },
        'es-MX': {
          title: 'Investigación Cognitiva IA (Pasiva)',
          desc: hasAi
            ? 'Tu asistente IA investiga y modela (+8~20 Comprensión por fase en la materia del Slot 2).'
            : 'Tu asistente IA investiga por su cuenta (+5~15 Comprensión por fase en una materia al azar).',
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
            ? `AI Co-Pilot Active (${drift}% Drift${eb > 0 ? ` · +${eb} Burden` : ''})`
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
            ? `AI Co-Pilot Live (${drift}% Drift${eb > 0 ? ` · +${eb} Load` : ''})`
            : 'AI Co-Pilot (Idle)',
          desc: isCrash
            ? 'AI crashed! Open the 4x4 Sudoku terminal to patch weights (costs 2 lab phases).'
            : hasAi
            ? `Slot 2 auto-grinds (+8~15 Prog/phase). Bug risk: ${drift}%. Every 25% drift adds +1 Headache (${eb > 0 ? `+${eb} now` : 'none'}).`
            : 'Slot 2 empty. Drop an [AI] task in to auto-grind every phase.',
        },
        zh: {
          title: isCrash
            ? 'AI 副驾驶（崩溃 / ERROR）'
            : hasAi
            ? `AI 副驾驶运行中（${drift}% 漂移${eb > 0 ? ` · +${eb} 负荷` : ''}）`
            : 'AI 副驾驶（待命）',
          desc: isCrash
            ? 'AI 发生逻辑崩溃！打开 4x4 数独终端修复模型权重（耗时 2 个实验室学习阶段）。'
            : hasAi
            ? `2 号槽位任务由 AI 自动推进（每阶段 +8~15 进度）。出错率：${drift}%。每 25% 漂移增加 +1 心理负荷（${eb > 0 ? `当前 +${eb}` : '暂无'}）。`
            : '2 号槽位为空。将带有 [AI] 标签的任务放入副驾驶槽位即可每阶段自动推进。',
        },
        ja: {
          title: isCrash
            ? 'AI Co-Pilot（クラッシュ / ERROR）'
            : hasAi
            ? `AI Co-Pilot 稼働中（ドリフト ${drift}%${eb > 0 ? ` · 負担 +${eb}` : ''}）`
            : 'AI Co-Pilot（待機中）',
          desc: isCrash
            ? 'AI が論理クラッシュ！4x4 数独ターミナルを開いてモデル重みを修復せよ（ラボ 2 フェーズ消費）。'
            : hasAi
            ? `スロット2の課題を AI が自動進行（毎フェーズ進捗 +8〜15）。エラー確率：${drift}%。25% ごとに頭脳負担 +1（${eb > 0 ? `現在 +${eb}` : 'なし'}）。`
            : 'スロット2が空です。[AI] タグ付き課題をセットすると毎フェーズ自動で進みます。',
        },
        'es-MX': {
          title: isCrash
            ? 'AI Co-Pilot (CAÍDO / ERROR)'
            : hasAi
            ? `AI Co-Pilot Activo (${drift}% Deriva${eb > 0 ? ` · +${eb} Carga` : ''})`
            : 'AI Co-Pilot (En Espera)',
          desc: isCrash
            ? '¡La IA falló! Abre la terminal Sudoku 4x4 para reparar los pesos (toma 2 fases de laboratorio).'
            : hasAi
            ? `La tarea del Slot 2 avanza sola (+8~15 Progreso/fase). Riesgo de error: ${drift}%. Cada 25% suma +1 Carga Mental (${eb > 0 ? `actual +${eb}` : 'ninguna'}).`
            : 'Slot 2 vacío. Asigna una tarea [AI] al Co-Piloto para avanzar automáticamente.',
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
          title: 'AI 异常：模型幻觉',
          desc: '模型权重失真：2 号槽位输出可能异常（-2~4 进度），并在调试时增加 +1 个数独空格。',
        },
        ja: {
          title: 'AI デバフ：モデル幻覚',
          desc: '重みが歪んでいる：スロット2の出力が異常を起こし（進捗 -2〜4）、デバッグ時の数独マスが +1 増える。',
        },
        'es-MX': {
          title: 'Fallo IA: Alucinación',
          desc: 'Pesos distorsionados: El Slot 2 arriesga anomalías (-2~4 Progreso) y suma +1 celda vacía al Sudoku.',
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
          title: 'AI 异常：API 过载报错',
          desc: '云端 API 超时或限流：AI 副驾驶停止推进（0 进度），并在调试时增加 +1 个数独空格。',
        },
        ja: {
          title: 'AI デバフ：API 過負荷エラー',
          desc: 'クラウド API タイムアウト：AI が停止し（進捗 0）、デバッグ時の数独マスが +1 増える。',
        },
        'es-MX': {
          title: 'Fallo IA: Error de API',
          desc: 'Límite de API excedido: El Co-Piloto se detiene (0 Progreso) y suma +1 celda vacía al Sudoku.',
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
          title: 'AI 异常：散热降频',
          desc: '实验室算力过热降频：2 号槽位 AI 推进速度减半，并在调试时增加 +1 个数独空格。',
        },
        ja: {
          title: 'AI デバフ：サーマルスロットリング',
          desc: 'ラボ GPU 発熱：スロット2の AI 処理速度が 50% 低下し、デバッグ時の数独マスが +1 増える。',
        },
        'es-MX': {
          title: 'Fallo IA: Sobrecalentamiento',
          desc: 'GPU caliente: La velocidad del Slot 2 baja un 50% y suma +1 celda vacía al Sudoku.',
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
          title: 'AI 异常：连接断开',
          desc: '实验室服务器断开：AI 持续理解度被动归零，并在调试时增加 +2 个数独空格。',
        },
        ja: {
          title: 'AI デバフ：ソケット切断',
          desc: 'ラボサーバーとの接続が切断：AI の継続理解度パッシブが 0 になり、数独マスが +2 増える。',
        },
        'es-MX': {
          title: 'Fallo IA: Desconexión',
          desc: 'Conexión perdida: La pasiva de Comprensión IA da 0 y suma +2 celdas vacías al Sudoku.',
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
          title: '尺度锁定（基础工作室）',
          desc: '导师严格要求：必须先完成并提交全部 3 个小型工作室任务，才能开始中型、大型或毕业设计。',
        },
        ja: {
          title: 'スケールロック（基礎スタジオ）',
          desc: '指導教員の厳命：小課題 3 つをすべて提出するまで、中課題・大課題・卒業制作には着手できない。',
        },
        'es-MX': {
          title: 'Bloqueo de Escala (Taller Base)',
          desc: 'Regla estricta: Debes completar y entregar las 3 tareas Pequeñas antes de tocar Medianas, Grandes o Tesis.',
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
          title: `建筑抗压承载（+${bp}% 进度）`,
          desc: `建筑生韧性：桌面任务心理负荷越高，作品推进越快（当前负荷 ${mb}/6 -> 加成 +${bp}%）。`,
        },
        ja: {
          title: `建築耐久力（進捗 +${bp}%）`,
          desc: `建築学生の粘り強さ：机の課題による頭脳負担が高いほど進捗が加速（負担 ${mb}/6 -> ボーナス +${bp}%）。`,
        },
        'es-MX': {
          title: `Resistencia Arquitectónica (+${bp}% Prog.)`,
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
          title: '通宵快题 Charrette（不朽专注）',
          desc: '建筑模型冲刺中：体力零消耗，愉悦锁定为 1，压力锁定为 9。今日仅可打出 5 张选定卡牌。',
        },
        ja: {
          title: 'スタジオ・シャレット（不滅の集中）',
          desc: '模型制作スプリント中：体力消費 0、メンタル 1 固定、ストレス 9 固定。今日プレイできるのは選んだ 5 枚のみ。',
        },
        'es-MX': {
          title: 'Repentina de Taller (Enfoque Inmortal)',
          desc: 'Entrega de maqueta activa: Energía no baja (costo 0), Alegría en 1, Estrés en 9. Solo 5 cartas hoy.',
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
          title: '快题宿醉（持续 1 天）',
          desc: '通宵赶图后遗症：全天体力上限降至 5、愉悦上限降至 5、压力下限升至 5。',
        },
        ja: {
          title: 'スタジオ・ハングオーバー（1 日間）',
          desc: '徹夜作業の反動：終日、最大体力 5、最大メンタル 5、最小ストレス 5 に制限される。',
        },
        'es-MX': {
          title: 'Resaca de Taller (1 Día)',
          desc: 'Secuela del desvelo: Energía máx. 5, Alegría máx. 5 y Estrés mín. 5 todo el día.',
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
          title: isExt ? `Chemical Catalyst: ${rName} [PAUSED]` : `Chemical Catalyst: ${rName} (Catalyst)`,
          desc: isExt
            ? '⚠️ Catalyst buffs paused while Stress >= 8; automatically recovers once Stress drops below 8.'
            : `Chapter ${ch} Catalyst Effect: ${eff}`,
        },
        'en-slang': {
          title: isExt ? `Catalyst: ${rName} [PAUSED]` : `Catalyst: ${rName}`,
          desc: isExt
            ? '⚠️ Catalyst paused while Panic >= 8 — pops right back once Panic drops below 8.'
            : `Act ${ch} Catalyst Buff: ${eff}`,
        },
        zh: {
          title: isExt ? `化学催化：${rName} [暂停中]` : `化学催化：${rName}（催化剂）`,
          desc: isExt
            ? '⚠️ 因压力 >= 8 增益暂时熄灭；压力降至 8 以下时自动恢复。'
            : `第 ${ch} 章催化效果：${eff}`,
        },
        ja: {
          title: isExt ? `化学触媒：${rName} [一時停止]` : `化学触媒：${rName}（触媒）`,
          desc: isExt
            ? '⚠️ ストレスが 8 以上の間は一時停止中。8 未満に下がると自動で再発動します。'
            : `チャプター ${ch} 触媒効果：${eff}`,
        },
        'es-MX': {
          title: isExt ? `Catalizador: ${rName} [EN PAUSA]` : `Catalizador: ${rName}`,
          desc: isExt
            ? '⚠️ Bonos en pausa mientras el Estrés >= 8; se recuperan automáticamente al bajar de 8.'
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
          title: `毒性负荷：${rName}（副作用）`,
          desc: `第 ${ch} 章副作用：${eff}`,
        },
        ja: {
          title: `毒性負荷：${rName}（副作用）`,
          desc: `チャプター ${ch} 副作用：${eff}`,
        },
        'es-MX': {
          title: `Carga Tóxica: ${rName}`,
          desc: `Efecto Secundario Cap. ${ch}: ${eff}`,
        },
      };
      return map[locale];
    }
    case 'bhumi_mindfulness': {
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: 'Mindfulness (Stress Buffer)',
          desc: 'Stress spikes above +3 are capped at +3 and converted into Energy & Joy. Large/Thesis tasks -20% base progress, new tasks +1 Stress, positive Joy -1.',
        },
        'en-slang': {
          title: 'Mindfulness (Chill Buffer)',
          desc: 'Stress gains over +3 cap at +3 & turn into Stamina + Vibe. Big/Thesis tasks -20% prog, new tasks +1 Panic, positive Vibe -1.',
        },
        zh: {
          title: '正念（压力缓冲）',
          desc: '单次超过 +3 的压力增幅封顶于 +3 并转化为体力与愉悦。大型/毕业任务基础进度 -20%，新任务 +1 压力，正面愉悦 -1。',
        },
        ja: {
          title: 'マインドフルネス（ストレス緩衝）',
          desc: '+3 を超えるストレス増加を +3 に抑え、余剰を体力とメンタルへ変換。大/卒論課題の基礎進捗 -20%、新課題 +1 ストレス、ポジティブ回復 -1。',
        },
        'es-MX': {
          title: 'Mindfulness (Amortiguador)',
          desc: 'Subidas de estrés > +3 se topan en +3 y se convierten en Pilas y Ánimo. Tareas grandes/Tesis -20% avance, nueva tarea +1 Estrés, Ánimo positivo -1.',
        },
      };
      return map[locale];
    }

    case 'rasheed_friendly_companion': {
      const ap = p.aiProg ?? 1;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Friendly Companion (+${ap} Progress/Phase)`,
          desc: `AI companion adds +${ap} Progress every phase advance (scales with course understanding, no crashes). Understanding gain -30% & Mental Burden +1 per task.`,
        },
        'en-slang': {
          title: `Friendly Companion (+${ap} Prog/Phase)`,
          desc: `Chill AI bot ticks +${ap} Progress every phase (scales with Brain Juice, zero crashes). Brain Juice -30% & Mental Load +1 per task.`,
        },
        zh: {
          title: `友善伙伴（每阶段 +${ap} 进度）`,
          desc: `AI 助手每次推进自动增加 +${ap} 进度（随学科理解度提升，无崩溃风险）。理解度获取 -30%，每项任务精神负担 +1。`,
        },
        ja: {
          title: `フレンドリー・コンパニオン（毎フェーズ +${ap} 進捗）`,
          desc: 'フェーズ進行ごとにAIが自動で +' + ap + ' 進捗を補助（理解度で成長・クラッシュなし）。理解度獲得 -30%、課題ごとに精神負担 +1。',
        },
        'es-MX': {
          title: `Compañero Amigable (+${ap} Avance/Fase)`,
          desc: `El bot AI aporta +${ap} Avance cada cambio de fase (escala con entendimiento, sin fallos). Entendimiento -30% y Carga Mental +1 por tarea.`,
        },
      };
      return map[locale];
    }

    case 'nindya_resilient_builder': {
      const uc = p.uncollected ?? 0;
      const low = Number(p.isLowDesk ?? 0) === 1;
      const map: Record<Exclude<LocaleId, 'id'>, ConditionText> = {
        en: {
          title: `Resilient Builder (+${uc} Progress)`,
          desc: `+${uc} Progress from uncollected tasks & +1 Energy on turn-in. Desk < 2 tasks: +2 Energy card cost (${low ? 'ACTIVE NOW' : 'Safe'}). Auto-ACC checkpoints at 50%/75% (Thesis: 25%/50%/75%/90%).`,
        },
        'en-slang': {
          title: `Resilient Builder (+${uc} Prog)`,
          desc: `+${uc} Progress from pending tasks & +1 Stamina per turn-in. < 2 desk tasks: +2 Stamina cost (${low ? 'ACTIVE' : 'Safe'}). Auto-ACC checkpoints at 50%/75% (Thesis: 25%/50%/75%/90%).`,
        },
        zh: {
          title: `坚韧建造者（+${uc} 进度）`,
          desc: `未提交任务提供 +${uc} 额外进度，提交恢复 +1 体力。桌面少于2项任务时出牌 +2 体力（${low ? '当前生效' : '安全'}）。在 50%/75%（毕业 25%/50%/75%/90%）自动通过节点审核。`,
        },
        ja: {
          title: `レジリエント・ビルダー（進捗 +${uc}）`,
          desc: `未提出課題数に応じ進捗 +${uc}、提出で体力 +1。机の課題が2未満でコスト +2（${low ? '発動中' : '安全'}）。50%/75%（卒論 25%/50%/75%/90%）で自動承認チェックポイント。`,
        },
        'es-MX': {
          title: `Constructora Resiliente (+${uc} Avance)`,
          desc: `+${uc} Avance por tareas pendientes y +1 Pilas al entregar. Mesa < 2 tareas: +2 Pilas de costo (${low ? 'ACTIVO' : 'Seguro'}). Puntos de control auto-ACC en 50%/75% (Tesis: 25%/50%/75%/90%).`,
        },
      };
      return map[locale];
    }

    default:
      return null;
  }
}
