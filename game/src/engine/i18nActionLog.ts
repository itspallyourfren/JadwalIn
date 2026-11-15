// src/engine/i18nActionLog.ts - Pure localization helpers for Action Log & Floating Badges across all 6 locales
import type { ActionLogEntry, RestData, CampusEventData, TaskScale } from '../data/types';
import restJson from '../data/istirahat.json';
import taskJson from '../data/tugas_karakter.json';
import eventJson from '../data/event_kampus.json';

export type ActionLogLocale = 'id' | 'en' | 'en-slang' | 'zh' | 'ja' | 'es-MX';

type SimpleTaskItem = { id?: string; name: string; description?: string };

export interface I18nActionLogCtx {
  t: (key: string, params?: Record<string, string | number>, locale?: ActionLogLocale) => string;
  tCourse: (course: string, locale?: ActionLogLocale) => string;
  tScale: (scale: TaskScale, locale?: ActionLogLocale) => string;
  localizeRest: (rest: RestData, locale?: ActionLogLocale) => RestData;
  localizeTask: (task: SimpleTaskItem, locale?: ActionLogLocale) => SimpleTaskItem;
  localizeEvent: (ev: CampusEventData, locale?: ActionLogLocale) => CampusEventData;
}

const ALL_RESTS = restJson as unknown as RestData[];
const ALL_TASKS = taskJson as unknown as SimpleTaskItem[];
const ALL_EVENTS = eventJson as unknown as CampusEventData[];

const pick = (locale: ActionLogLocale, map: Record<Exclude<ActionLogLocale, 'id'>, string>): string =>
  locale === 'id' ? map.en : (map[locale] ?? map.en);

function findLocalizedTaskName(rawName: string, locale: ActionLogLocale, ctx: I18nActionLogCtx): string {
  const found = ALL_TASKS.find((t) => t.name === rawName);
  return found ? ctx.localizeTask(found, locale).name : rawName;
}

function findLocalizedEvent(rawTitle: string, locale: ActionLogLocale, ctx: I18nActionLogCtx): CampusEventData | null {
  const found = ALL_EVENTS.find((e) => e.title === rawTitle);
  return found ? ctx.localizeEvent(found, locale) : null;
}

export function localizeFloatingBadgeTextImpl(
  text: string,
  locale: ActionLogLocale,
  ctx: I18nActionLogCtx
): string {
  if (locale === 'id' || !text) return text;

  // 1. Stat delta badges: "+15 Progres", "+3 Pemahaman", "-2 Energi", "+1 Joy", "+2 Stres"
  const statMatch = text.match(/^([+-]?\d+)\s+(Progres|Pemahaman|Energi|Joy|Stres)(.*)$/i);
  if (statMatch) {
    const num = statMatch[1];
    const rawStat = statMatch[2].toLowerCase();
    const rest = statMatch[3] ?? '';
    const keyMap: Record<string, string> = {
      progres: 'common.progress',
      pemahaman: 'common.understanding',
      energi: 'common.energy',
      joy: 'common.joy',
      stres: 'common.stress',
    };
    const label = ctx.t(keyMap[rawStat] ?? 'common.progress', undefined, locale);
    let suffix = rest;
    if (rest.includes('Flow State')) {
      suffix = ' (Flow State)';
    } else if (rest.includes('Tertahan WOOP')) {
      suffix = pick(locale, {
        en: ' (Blocked by WOOP)',
        'en-slang': ' (WOOP Blocked)',
        zh: '（WOOP 抵消）',
        ja: '（WOOP軽減）',
        'es-MX': ' (Bloqueado WOOP)',
      });
    }
    return `${num} ${label}${suffix}`;
  }

  // 2. Fallacy infiltration: "⚠️ Kesesatan Logika Masuk: <Name>"
  const fallacyMatch = text.match(/Kesesatan Logika Masuk:\s*(.+)$/i);
  if (fallacyMatch) {
    const name = fallacyMatch[1].trim();
    return pick(locale, {
      en: `⚠️ Logical Fallacy Added: ${name}`,
      'en-slang': `⚠️ Fallacy Trap Added: ${name}`,
      zh: `⚠️ 逻辑谬误混入：${name}`,
      ja: `⚠️ 誤謬カード混入：${name}`,
      'es-MX': `⚠️ Falacia Añadida: ${name}`,
    });
  }

  // 3. Sleep consolidation: "✨ Konsolidasi Tidur: +X Pemahaman (Course)"
  const sleepMatch = text.match(/Konsolidasi Tidur:\s*\+(\d+)\s*Pemahaman\s*\(([^)]+)\)/i);
  if (sleepMatch) {
    const gain = sleepMatch[1];
    const course = ctx.tCourse(sleepMatch[2].trim(), locale);
    const undLabel = ctx.t('common.understanding', undefined, locale);
    return pick(locale, {
      en: `✨ Sleep Consolidation: +${gain} ${undLabel} (${course})`,
      'en-slang': `✨ Sleep Sync: +${gain} ${undLabel} (${course})`,
      zh: `✨ 睡眠记忆巩固：+${gain} ${undLabel}（${course}）`,
      ja: `✨ 睡眠記憶定着：+${gain} ${undLabel}（${course}）`,
      'es-MX': `✨ Consolidación del Sueño: +${gain} ${undLabel} (${course})`,
    });
  }

  // 4. Commitment fulfilled: "🎯 Komitmen Ditepati: +12 Progres"
  const commitMatch = text.match(/Komitmen Ditepati:\s*\+(\d+)\s*Progres/i);
  if (commitMatch) {
    const gain = commitMatch[1];
    const progLabel = ctx.t('common.progress', undefined, locale);
    return pick(locale, {
      en: `🎯 Commitment Kept: +${gain} ${progLabel}`,
      'en-slang': `🎯 Promise Kept: +${gain} ${progLabel}`,
      zh: `🎯 承诺兑现：+${gain} ${progLabel}`,
      ja: `🎯 コミット達成：+${gain} ${progLabel}`,
      'es-MX': `🎯 Compromiso Cumplido: +${gain} ${progLabel}`,
    });
  }

  // 5. Simple status badges
  if (text.includes('Pikiran Jernih')) {
    return pick(locale, {
      en: '✨ Clear Mind Active!',
      'en-slang': '✨ Clear Mind Buff!',
      zh: '✨ 思维清明已激活！',
      ja: '✨ 明晰な頭脳が発動！',
      'es-MX': '✨ ¡Mente Clara Activa!',
    });
  }
  if (text.includes('Tebakan Akurat')) {
    return pick(locale, {
      en: '🎯 Accurate Guess!',
      'en-slang': '🎯 Nailed the Guess!',
      zh: '🎯 精准预判！',
      ja: '🎯 予測的中！',
      'es-MX': '🎯 ¡Predicción Exacta!',
    });
  }
  if (text.includes('Janji Komitmen Diikat')) {
    return pick(locale, {
      en: '📝 Commitment Locked In',
      'en-slang': '📝 Promise Locked In',
      zh: '📝 行动承诺已绑定',
      ja: '📝 実行計画をセット',
      'es-MX': '📝 Compromiso Fijado',
    });
  }
  if (text.includes('Bolos Kuliah')) {
    return pick(locale, {
      en: '+1 Class Absence',
      'en-slang': '+1 Skipped Class',
      zh: '+1 旷课记录',
      ja: '+1 講義欠席',
      'es-MX': '+1 Falta a Clase',
    });
  }

  if (text.includes('Pemahaman Nol (Straw Man)')) {
    return pick(locale, {
      en: '⚠️ Zero Understanding (Straw Man)',
      'en-slang': '⚠️ 0 Understanding (Straw Man)',
      zh: '⚠️ 理解度归零 (Straw Man)',
      ja: '⚠️ 理解度ゼロ (Straw Man)',
      'es-MX': '⚠️ Entendimiento Cero (Straw Man)',
    });
  }
  if (text.includes('Progres -50% (Survivorship Bias)')) {
    return pick(locale, {
      en: '⚠️ Progress -50% (Survivorship Bias)',
      'en-slang': '⚠️ -50% Progress (Survivorship Bias)',
      zh: '⚠️ 进度 -50% (Survivorship Bias)',
      ja: '⚠️ 進捗 -50% (Survivorship Bias)',
      'es-MX': '⚠️ Avance -50% (Survivorship Bias)',
    });
  }
  if (text.includes('+2 Stres (Ad Hominem)')) {
    return pick(locale, {
      en: '⚠️ +2 Stress (Ad Hominem)',
      'en-slang': '⚠️ +2 Stress (Ad Hominem)',
      zh: '⚠️ +2 压力 (Ad Hominem)',
      ja: '⚠️ +2 ストレス (Ad Hominem)',
      'es-MX': '⚠️ +2 Estrés (Ad Hominem)',
    });
  }
  if (text.includes('+2 Biaya Energi (Appeal to Authority)')) {
    return pick(locale, {
      en: '⚠️ +2 Energy Cost (Appeal to Authority)',
      'en-slang': '⚠️ +2 Energy Cost (Appeal to Authority)',
      zh: '⚠️ +2 体力消耗 (Appeal to Authority)',
      ja: '⚠️ +2 体力消費 (Appeal to Authority)',
      'es-MX': '⚠️ +2 Costo de Pilas (Appeal to Authority)',
    });
  }
  if (text.includes('-2 Joy (False Dilemma)')) {
    return pick(locale, {
      en: '⚠️ -2 Joy (False Dilemma)',
      'en-slang': '⚠️ -2 Vibe (False Dilemma)',
      zh: '⚠️ -2 愉悦 (False Dilemma)',
      ja: '⚠️ -2 メンタル (False Dilemma)',
      'es-MX': '⚠️ -2 Ánimo (False Dilemma)',
    });
  }
  if (text.includes('Aturan 85%: Tugas Akhir Dikumpulkan')) {
    return pick(locale, {
      en: '⚠️ 85% Rule: Final Project Submitted!',
      'en-slang': '⚠️ 85% Clutch: Thesis Shipped!',
      zh: '⚠️ 85%法则：毕业设计已突击提交！',
      ja: '⚠️ 85%ルール：卒業制作を緊急提出！',
      'es-MX': '⚠️ Regla del 85%: ¡Tesis Entregada!',
    });
  }

  const efMatch = text.match(/Efek\s+(.+?)\s+Telah Aktif!?/i);
  if (efMatch) {
    return ctx.t('campusEvent.effectActiveBadge', { effect: efMatch[1].trim() }, locale);
  }

  return text;
}

export function formatActionLogTitleImpl(
  item: ActionLogEntry,
  locale: ActionLogLocale,
  ctx: I18nActionLogCtx
): string {
  if (locale === 'id') return item.title;

  if (item.type === 'LECTURE') {
    const rawCourse =
      item.deltaUnderstanding?.[0]?.course ??
      item.title.replace(/^(Hadir Kuliah|Kuliah|Bolos Kuliah|Bolos Paksa.*?):\s*/i, '').trim();
    const isBolos = item.title.toLowerCase().includes('bolos');
    const translatedCourse = ctx.tCourse(rawCourse, locale);
    if (isBolos) {
      return pick(locale, {
        en: `Missed Lecture: ${translatedCourse}`,
        'en-slang': `Skipped Class: ${translatedCourse}`,
        zh: `缺勤讲义: ${translatedCourse}`,
        ja: `講義欠席: ${translatedCourse}`,
        'es-MX': `Falta a Clase: ${translatedCourse}`,
      });
    }
    return pick(locale, {
      en: `Attended Lecture: ${translatedCourse}`,
      'en-slang': `Class Attendance: ${translatedCourse}`,
      zh: `出席讲义: ${translatedCourse}`,
      ja: `講義出席: ${translatedCourse}`,
      'es-MX': `Asistencia a Clase: ${translatedCourse}`,
    });
  }

  if (item.type === 'CARD') {
    if (item.title.startsWith('Mainkan:')) {
      const cardName = item.title.replace(/^Mainkan:\s*/i, '').trim();
      return pick(locale, {
        en: `Play: ${cardName}`,
        'en-slang': `Played: ${cardName}`,
        zh: `打出卡牌: ${cardName}`,
        ja: `カード使用: ${cardName}`,
        'es-MX': `Jugar: ${cardName}`,
      });
    }
    const devilMask = item.title.match(/^The Devil:\s*Menyamar Sebagai\s*(.+)$/i);
    if (devilMask) {
      const orig = devilMask[1].trim();
      return pick(locale, {
        en: `The Devil: Disguised as ${orig}`,
        'en-slang': `The Devil: Masked as ${orig}`,
        zh: `The Devil：伪装为 ${orig}`,
        ja: `The Devil：${orig} に擬態`,
        'es-MX': `The Devil: Disfrazado de ${orig}`,
      });
    }
    if (item.title.startsWith('The Devil Himself:')) {
      return pick(locale, {
        en: 'The Devil Himself: Fate Revealed',
        'en-slang': 'The Devil Himself: Fate Unlocked',
        zh: 'The Devil Himself：命运揭晓',
        ja: 'The Devil Himself：運命の開示',
        'es-MX': 'The Devil Himself: Destino Revelado',
      });
    }
    if (item.title.startsWith('Sidang Mahkamah:')) {
      const variant = item.title.replace(/^Sidang Mahkamah:\s*/i, '').trim();
      return pick(locale, {
        en: `Night Court: ${variant}`,
        'en-slang': `Night Court: ${variant}`,
        zh: `夜间审判：${variant}`,
        ja: `夜の審判：${variant}`,
        'es-MX': `Corte Nocturna: ${variant}`,
      });
    }
    if (item.title.includes('Malfungsi Model Rusak')) {
      return pick(locale, {
        en: '💥 AI Co-Pilot: Model Crash!',
        'en-slang': '💥 AI Co-Pilot: Model Bricked!',
        zh: '💥 AI 副驾驶：模型逻辑崩溃！',
        ja: '💥 AI Co-Pilot：モデル破損エラー！',
        'es-MX': '💥 AI Co-Pilot: ¡Fallo Crítico del Modelo!',
      });
    }
    if (item.title.includes('Batas 75% Tercapai')) {
      return pick(locale, {
        en: '🤖 AI Co-Pilot: 75% Cap Reached',
        'en-slang': '🤖 AI Co-Pilot: Hit 75% Cap',
        zh: '🤖 AI 副驾驶：已达 75% 上限',
        ja: '🤖 AI Co-Pilot：上限 75% に到達',
        'es-MX': '🤖 AI Co-Pilot: Límite del 75% Alcanzado',
      });
    }
    if (item.title.includes('Progres Otonom & Riset')) {
      return pick(locale, {
        en: '🤖 AI Co-Pilot: Autonomous Progress & Research',
        'en-slang': '🤖 AI Co-Pilot: Auto-Grind & Research',
        zh: '🤖 AI 副驾驶：自动推进与研究',
        ja: '🤖 AI Co-Pilot：自律進行＆リサーチ',
        'es-MX': '🤖 AI Co-Pilot: Avance Autónomo e Investigación',
      });
    }
    if (item.title.includes('Progres Otonom')) {
      return pick(locale, {
        en: '🤖 AI Co-Pilot: Autonomous Progress',
        'en-slang': '🤖 AI Co-Pilot: Auto-Grind',
        zh: '🤖 AI 副驾驶：自动推进',
        ja: '🤖 AI Co-Pilot：自律進行',
        'es-MX': '🤖 AI Co-Pilot: Avance Autónomo',
      });
    }
    if (item.title.includes('Riset Latar Belakang')) {
      return pick(locale, {
        en: '🤖 AI Co-Pilot: Background Research',
        'en-slang': '🤖 AI Co-Pilot: Background Crawling',
        zh: '🤖 AI 副驾驶：后台自主研究',
        ja: '🤖 AI Co-Pilot：バックグラウンド研究',
        'es-MX': '🤖 AI Co-Pilot: Investigación en Segundo Plano',
      });
    }
    if (item.title.includes('Sudoku 4x4 Selesai')) {
      return pick(locale, {
        en: '🔧 AI Terminal: Sudoku 4x4 Solved & Restored!',
        'en-slang': '🔧 AI Terminal: Sudoku 4x4 Cleared!',
        zh: '🔧 AI 终端：4x4 数独完成，系统已修复！',
        ja: '🔧 AI 端末：4x4 数独クリア＆システム復旧！',
        'es-MX': '🔧 Terminal IA: ¡Sudoku 4x4 Resuelto y Restaurado!',
      });
    }
    return item.title;
  }

  if (item.type === 'REST') {
    if (item.title === 'Istirahat Sejenak di Studio') {
      return pick(locale, {
        en: 'Quick Studio Break',
        'en-slang': 'Quick Studio Breather',
        zh: '工作室短暂小憩',
        ja: 'スタジオ小休止',
        'es-MX': 'Breve Pausa en el Taller',
      });
    }
    const rawRestName = item.title.replace(/^Istirahat:\s*/i, '').trim();
    const restObj = ALL_RESTS.find((r) => r.name === rawRestName);
    const restName = restObj ? ctx.localizeRest(restObj, locale).name : rawRestName;
    return pick(locale, {
      en: `Rest: ${restName}`,
      'en-slang': `Chill Out: ${restName}`,
      zh: `休息：${restName}`,
      ja: `休憩：${restName}`,
      'es-MX': `Descanso: ${restName}`,
    });
  }

  if (item.type === 'EVENT') {
    const rawEventTitle = item.title.replace(/^Event:\s*/i, '').trim();
    const locEv = findLocalizedEvent(rawEventTitle, locale, ctx);
    const title = locEv?.title ?? rawEventTitle;
    return pick(locale, {
      en: `Event: ${title}`,
      'en-slang': `Event: ${title}`,
      zh: `校园事件：${title}`,
      ja: `イベント：${title}`,
      'es-MX': `Evento: ${title}`,
    });
  }

  if (item.type === 'TASK') {
    const rawTask = item.title.replace(/^Tugas Masuk:\s*/i, '').trim();
    const locTask = findLocalizedTaskName(rawTask, locale, ctx);
    return pick(locale, {
      en: `New Assignment: ${locTask}`,
      'en-slang': `New Task Dropped: ${locTask}`,
      zh: `新任务下达：${locTask}`,
      ja: `新規課題：${locTask}`,
      'es-MX': `Nueva Tarea: ${locTask}`,
    });
  }

  if (item.type === 'TURN_IN') {
    if (item.title.includes('Kumpul Nekat TA')) {
      return pick(locale, {
        en: 'Clutch Thesis Submit (85% Rule)',
        'en-slang': 'Clutch Thesis Send (85% Rule)',
        zh: '毕业论文险胜提交（85% 规则）',
        ja: '卒論ギリギリ提出（85%ルール）',
        'es-MX': 'Entrega Clutch de Tesis (Regla 85%)',
      });
    }
    const isInvalid = item.title.includes('Kumpulkan Dini');
    const rawTask = item.title.replace(/^Kumpulkan(?:\s+Dini\s*\(Invalid\))?:\s*/i, '').trim();
    const locTask = findLocalizedTaskName(rawTask, locale, ctx);
    if (isInvalid) {
      return pick(locale, {
        en: `Early Submit (Invalid): ${locTask}`,
        'en-slang': `Early Send (Invalid): ${locTask}`,
        zh: `提前提交（无效）：${locTask}`,
        ja: `早期提出（無効）：${locTask}`,
        'es-MX': `Entrega Temprana (Inválida): ${locTask}`,
      });
    }
    return pick(locale, {
      en: `Submitted: ${locTask}`,
      'en-slang': `Turned In: ${locTask}`,
      zh: `已提交：${locTask}`,
      ja: `課題提出：${locTask}`,
      'es-MX': `Entregada: ${locTask}`,
    });
  }

  if (item.type === 'NIGHT') {
    const dayMatch = item.title.match(/Hari\s*(\d+)\s*→\s*Hari\s*(\d+)/i);
    if (dayMatch) {
      const [, d1, d2] = dayMatch;
      return pick(locale, {
        en: `Day Transition: Day ${d1} → Day ${d2}`,
        'en-slang': `Next Day: Day ${d1} → Day ${d2}`,
        zh: `日期切换：第 ${d1} 天 → 第 ${d2} 天`,
        ja: `日付変更：${d1}日目 → ${d2}日目`,
        'es-MX': `Cambio de Día: Día ${d1} → Día ${d2}`,
      });
    }
    if (item.title.includes('Bolos Paksa')) {
      const course = ctx.tCourse(item.title.replace(/^Bolos Paksa.*?:\s*/i, '').trim(), locale);
      return pick(locale, {
        en: `Forced Absence (Sleep Debt): ${course}`,
        'en-slang': `Slept Through Class: ${course}`,
        zh: `被迫旷课（睡眠债）：${course}`,
        ja: `強制欠席（睡眠負債）：${course}`,
        'es-MX': `Falta Forzada (Deuda de Sueño): ${course}`,
      });
    }
  }

  return item.title;
}

export function formatActionLogDescriptionImpl(
  item: ActionLogEntry,
  locale: ActionLogLocale,
  ctx: I18nActionLogCtx
): string {
  if (locale === 'id') return item.description;

  if (item.type === 'LECTURE') {
    const courseRaw =
      item.deltaUnderstanding?.[0]?.course ??
      item.title.replace(/^(Hadir Kuliah|Kuliah|Bolos Kuliah|Bolos Paksa.*?):\s*/i, '').trim();
    const course = ctx.tCourse(courseRaw, locale);
    const points = item.deltaUnderstanding?.[0]?.delta ?? 20;
    const energy = item.deltaStats?.energy ?? -3;
    const stress = item.deltaStats?.stress ?? 1;
    const isBolos = item.title.toLowerCase().includes('bolos');

    if (isBolos) {
      return pick(locale, {
        en: `Skipped ${course} lecture (Absence recorded)`,
        'en-slang': `Skipped ${course} lecture (Absence racked up)`,
        zh: `缺席讲义 ${course}（已记录缺勤）`,
        ja: `${course} の講義を欠席（欠席回数にカウント）`,
        'es-MX': `Faltaste a la clase de ${course} (Falta registrada)`,
      });
    }

    return pick(locale, {
      en: `Attended lecture in ${course} (+${points} Comprehension, ${energy} Stamina, +${stress} Stress)`,
      'en-slang': `Attended lecture in ${course} (+${points} Brain Juice, ${energy} Stamina, +${stress} Panic)`,
      zh: `出席讲义 ${course} (+${points} 理解度, ${energy} 体力, +${stress} 压力)`,
      ja: `${course} の講義に出席 (+${points} 理解度, ${energy} 体力, +${stress} ストレス)`,
      'es-MX': `Asististe a la clase de ${course} (+${points} Comprensión, ${energy} Energía, +${stress} Estrés)`,
    });
  }

  if (item.type === 'REST') {
    if (item.title === 'Istirahat Sejenak di Studio') {
      return pick(locale, {
        en: 'Nindya catches a brief breath during the intense model-making studio. No cards discarded, focus stays intact.',
        'en-slang': 'Nindya takes a quick breather in the studio crunch. Zero cards lost, focus locked.',
        zh: 'Nindya 在紧张的模型工作室间隙稍作喘息，未丢弃卡牌，专注力保持在线。',
        ja: '模型スタジオの合間にひと息ついた。カードを捨てずに集中力を維持。',
        'es-MX': 'Nindya toma un respiro breve en el taller. Sin cartas descartadas y enfoque intacto.',
      });
    }
    const rawRestName = item.title.replace(/^Istirahat:\s*/i, '').trim();
    const restObj = ALL_RESTS.find((r) => r.name === rawRestName);
    if (restObj) {
      return ctx.localizeRest(restObj, locale).description;
    }
    return item.description;
  }

  if (item.type === 'EVENT') {
    const rawEventTitle = item.title.replace(/^Event:\s*/i, '').trim();
    const rawChoice = item.description.replace(/^Pilihan:\s*"?|"?$/g, '').trim();
    const locEv = findLocalizedEvent(rawEventTitle, locale, ctx);
    let choiceText = rawChoice;
    if (locEv) {
      const origEv = ALL_EVENTS.find((e) => e.title === rawEventTitle);
      if (origEv) {
        if ((origEv.choiceA.label || origEv.choiceA.text) === rawChoice) {
          choiceText = locEv.choiceA.label || locEv.choiceA.text || rawChoice;
        } else if ((origEv.choiceB.label || origEv.choiceB.text) === rawChoice) {
          choiceText = locEv.choiceB.label || locEv.choiceB.text || rawChoice;
        }
      }
    }
    return pick(locale, {
      en: `Choice: "${choiceText}"`,
      'en-slang': `Picked: "${choiceText}"`,
      zh: `选择：「${choiceText}」`,
      ja: `選択：「${choiceText}」`,
      'es-MX': `Elección: "${choiceText}"`,
    });
  }

  if (item.type === 'TASK') {
    const courseMatch = item.description.match(/:\s*([^(]+)\(Skala:\s*([^)]+)\)/i);
    if (courseMatch) {
      const course = ctx.tCourse(courseMatch[1].trim(), locale);
      const scale = ctx.tScale(courseMatch[2].trim() as TaskScale, locale);
      return pick(locale, {
        en: `Official course assignment received: ${course} (Scale: ${scale})`,
        'en-slang': `New assignment dropped for ${course} (Size: ${scale})`,
        zh: `收到课程正式作业：${course}（规模：${scale}）`,
        ja: `公式課題を受領：${course}（規模：${scale}）`,
        'es-MX': `Nueva tarea recibida de ${course} (Escala: ${scale})`,
      });
    }
    return item.description;
  }

  if (item.type === 'TURN_IN') {
    const clutchMatch = item.description.match(/\((\d+)%\s*progres\)/i);
    if (clutchMatch) {
      const pct = clutchMatch[1];
      return pick(locale, {
        en: `Submitted Thesis before 100% completion (${pct}% progress)`,
        'en-slang': `Sent Thesis early at ${pct}% progress`,
        zh: `在未满 100% 时提交毕业论文（当前进度 ${pct}%）`,
        ja: `100% 未満で卒業論文を提出（進捗 ${pct}%）`,
        'es-MX': `Tesis entregada antes del 100% (${pct}% de progreso)`,
      });
    }
    const targetName = item.title.replace(/^Kumpulkan(?:\s+Dini\s*\(Invalid\))?:\s*/i, '').trim();
    const locTask = findLocalizedTaskName(targetName, locale, ctx);
    return pick(locale, {
      en: `Assignment "${locTask}" submitted and graded.`,
      'en-slang': `Turned in "${locTask}" for grading.`,
      zh: `已提交任务「${locTask}」并结算成绩。`,
      ja: `課題「${locTask}」を提出しました。`,
      'es-MX': `Tarea "${locTask}" entregada para calificación.`,
    });
  }

  if (item.type === 'NIGHT') {
    const nextDayMatch = item.description.match(/Hari\s*(\d+)/i);
    const nextDay = nextDayMatch ? nextDayMatch[1] : '?';
    if (item.description.includes('Tidur cukup')) {
      return pick(locale, {
        en: `Slept well, Energy fully restored. Moving on to Day ${nextDay}!`,
        'en-slang': `Slept great, Stamina maxed out. On to Day ${nextDay}!`,
        zh: `睡眠充足，体力完全恢复。迈向第 ${nextDay} 天！`,
        ja: `十分な睡眠で体力が全快。${nextDay}日目へ！`,
        'es-MX': `Dormiste bien, Energía al máximo. ¡Rumbo al Día ${nextDay}!`,
      });
    }
    if (item.description.includes('Begadang tanpa tidur pulas')) {
      return pick(locale, {
        en: `Stayed up without proper rest; Energy only partially restored. Moving on to Day ${nextDay}!`,
        'en-slang': `No real sleep tonight, Stamina half-charged. On to Day ${nextDay}!`,
        zh: `熬夜未充分休息，体力仅部分恢复。迈向第 ${nextDay} 天！`,
        ja: `徹夜で十分な睡眠が取れず、体力は一部のみ回復。${nextDay}日目へ！`,
        'es-MX': `Te desvelaste sin dormir bien; Energía recuperada parcialmente. ¡Rumbo al Día ${nextDay}!`,
      });
    }
    if (item.description.includes('Terlambat bangun')) {
      return pick(locale, {
        en: 'Overslept due to Sleep Debt and missed Morning lecture.',
        'en-slang': 'Overslept from Sleep Debt and missed Morning class.',
        zh: '因睡眠债睡过头，错过了早间课程。',
        ja: '睡眠負債で寝坊し、朝の講義を欠席してしまった。',
        'es-MX': 'Te quedaste dormido por Deuda de Sueño y faltaste a la clase matutina.',
      });
    }
    return item.description;
  }

  if (item.type === 'CARD') {
    // Generic "Target: <TaskName> | ..." format
    if (item.description.startsWith('Target:')) {
      const targetMatch = item.description.match(/^Target:\s*([^|\n]+)(.*)$/s);
      if (targetMatch) {
        const taskName = findLocalizedTaskName(targetMatch[1].trim(), locale, ctx);
        const rest = targetMatch[2] ?? '';
        const targetPrefix = pick(locale, {
          en: 'Target',
          'en-slang': 'Target',
          zh: '目标',
          ja: '対象課題',
          'es-MX': 'Objetivo',
        });
        const cleanRest = rest
          .replace(/Progres/gi, ctx.t('common.progress', undefined, locale))
          .replace(/Pemahaman/gi, ctx.t('common.understanding', undefined, locale))
          .replace(/Energi/gi, ctx.t('common.energy', undefined, locale))
          .replace(/Stres/gi, ctx.t('common.stress', undefined, locale));
        return `${targetPrefix}: ${taskName}${cleanRest}`;
      }
    }
    // Generic fallback cleanup for Indonesian stat words inside card log descriptions
    return item.description
      .replace(/Pemahaman/g, ctx.t('common.understanding', undefined, locale))
      .replace(/Progres/g, ctx.t('common.progress', undefined, locale))
      .replace(/Energi/g, ctx.t('common.energy', undefined, locale))
      .replace(/Stres/g, ctx.t('common.stress', undefined, locale));
  }

  return item.description;
}

const REST_EFFECT_TRANSLATIONS: Array<[string, Record<Exclude<ActionLogLocale, 'id'>, string>]> = [
  ['Istirahat di babak Sore', {
    en: 'Calm Noon: Afternoon rest reduces -5 Stress & restores +2 Joy! +6 Progress bonus active at Night.',
    'en-slang': 'Calm Noon: Afternoon chill cuts -5 Stress & gives +2 Vibe! +6 Progress bonus active at Night.',
    zh: '宁静午后：下午休息降低 -5 压力并恢复 +2 愉悦！夜晚阶段将触发 +6 进度加成。',
    ja: '穏やかな午後：夕方の休憩でストレス -5・メンタル +2 回復！夜フェーズに進捗 +6 ボーナス発動。',
    'es-MX': 'Tarde Tranquila: ¡Descansar en la tarde baja -5 Estrés y recupera +2 Ánimo! Bono de +6 Avance activo en la Noche.',
  }],
  ['Time Blocking:', {
    en: 'Time Blocking: Rest recovery efficiency reduced by 25% (75% normal)',
    'en-slang': 'Time Blocking: Rest recovery efficiency down 25% (75% normal)',
    zh: '时间块规划：休息恢复效率降低 25%（仅剩 75%）',
    ja: 'タイムブロッキング：休憩の回復効率が 25% 低下（通常の 75%）',
    'es-MX': 'Bloqueo de Tiempo: Eficiencia de descanso reducida 25% (75% normal)',
  }],
  ['Metode 1-3-5:', {
    en: '1-3-5 Method: Energy recovery doubled 2x (Buff consumed)',
    'en-slang': '1-3-5 Method: Energy recovery 2x boosted (Buff used)',
    zh: '1-3-5 法则：体力恢复翻倍 2x（增益已消耗）',
    ja: '1-3-5メソッド：体力回復が 2 倍に増加（バフ消費）',
    'es-MX': 'Método 1-3-5: Recuperación de Pilas duplicada x2 (Bono consumido)',
  }],
  ['Tidur Nyenyak:', {
    en: 'Deep Sleep: Recovery effects multiplied by 1.5x',
    'en-slang': 'Deep Sleep: Recovery boosted by 1.5x',
    zh: '深度睡眠：恢复效果提升至 1.5 倍',
    ja: '熟睡：回復効果が 1.5 倍に増加',
    'es-MX': 'Sueño Profundo: Efectos de recuperación multiplicados x1.5',
  }],
  ['Doomscrolling:', {
    en: 'Doomscrolling: Study Understanding effectiveness -20% for 2 phases',
    'en-slang': 'Doomscrolling: Brain Juice effectiveness -20% for 2 phases',
    zh: '无尽刷屏：未来 2 个阶段学习理解度效率 -20%',
    ja: 'ドゥームスクローリング：2 フェーズの間、学習の理解度効率 -20%',
    'es-MX': 'Doomscrolling: Efectividad de entendimiento al estudiar -20% por 2 fases',
  }],
  ['Nongkrong Kemaleman:', {
    en: 'Late Hangout: Next phase study Energy cost doubled 2x',
    'en-slang': 'Late Hangout: Next phase study stamina cost doubled 2x',
    zh: '深夜聚会：下阶段学习行动体力消耗翻倍 2x',
    ja: '夜更かし遊び：次フェーズの学習行動の体力消費が 2 倍',
    'es-MX': 'Salida Nocturna: Costo de Pilas al estudiar en la siguiente fase se duplica x2',
  }],
  ['Guilt Trip:', {
    en: 'Guilt Trip: Thinking about active assignments adds +1 extra Stress',
    'en-slang': 'Guilt Trip: Thinking about active tasks adds +1 extra Stress',
    zh: '负罪感：挂念进行中的任务额外增加 +1 压力',
    ja: '罪悪感：進行中の課題が気になり、ストレス +1 追加',
    'es-MX': 'Culpa: Pensar en tareas activas añade +1 Estrés extra',
  }],
  ['Binge Watch Maraton:', {
    en: 'Binge-Watch Marathon: Next phase study Energy cost +1⚡',
    'en-slang': 'Binge-Watch Marathon: Next phase study stamina cost +1⚡',
    zh: '追剧马拉松：下阶段学习行动体力消耗 +1⚡',
    ja: '一気見マラソン：次フェーズの学習行動の体力消費 +1⚡',
    'es-MX': 'Maratón de Series: Costo de Pilas al estudiar en la siguiente fase +1⚡',
  }],
  ['Food Coma:', {
    en: 'Food Coma: Heavy drowsiness lowers next phase study Progress efficiency -15%',
    'en-slang': 'Food Coma: Food coma cuts next phase study Progress by -15%',
    zh: '食困：严重困意使下阶段学习进度效率降低 -15%',
    ja: '食後の眠気：強い眠気で次フェーズの課題進捗効率 -15%',
    'es-MX': 'Mal del Puerco: El sueño pesado baja -15% la eficiencia de avance al estudiar',
  }],
  ['Prokrastinasi Produktif:', {
    en: 'Productive Procrastination: Energy completely drained tidying up the room',
    'en-slang': 'Productive Procrastination: Energy drained cleaning your room',
    zh: '伪勤奋拖延：打扫房间耗尽了全部体力',
    ja: '生産的先延ばし：部屋の片付けで体力をすべて使い切った',
    'es-MX': 'Procrastinación Productiva: Pilas agotadas limpiando el cuarto',
  }],
  ['Tidur Cukup: Terhindar', {
    en: 'Enough Sleep: Avoided All-Nighter penalty at Night',
    'en-slang': 'Enough Sleep: Dodged the All-Nighter penalty at Night',
    zh: '充足睡眠：成功避开夜晚熬夜惩罚',
    ja: '十分な睡眠：夜の徹夜ペナルティを回避',
    'es-MX': 'Sueño Suficiente: Evitaste la penalización por desvelo en la Noche',
  }],
  ['Tidur Pulas:', {
    en: 'Sound Sleep: Skips the next 1 phase',
    'en-slang': 'Knockout Sleep: Skips the next 1 phase',
    zh: '沉睡：跳过接下来的 1 个阶段',
    ja: '爆睡：次の 1 フェーズをスキップ',
    'es-MX': 'Sueño Pesado: Se salta la siguiente fase',
  }],
  ['Fokus Akademik Divan:', {
    en: "Divan's Academic Focus: Rest grants +2 Energy and +150% Understanding efficiency",
    'en-slang': "Divan's Grind Focus: Rest gives +2 Energy and +150% Brain Juice efficiency",
    zh: 'Divan 的学术专注：休息额外获得 +2 体力与 +150% 理解度效率',
    ja: 'ディヴァンの学業集中：休憩で体力 +2 と理解度効率 +150% 獲得',
    'es-MX': 'Enfoque Académico de Divan: Descansar da +2 Pilas y +150% de eficiencia de entendimiento',
  }],
  ['Rehat Nongkrong Raden:', {
    en: "Raden's Hangout Break: Bonus +7 Understanding & +2 social Joy",
    'en-slang': "Raden's Hangout Break: Bonus +7 Brain Juice & +2 social Vibe",
    zh: 'Raden 的聚会小憩：额外 +7 理解度与 +2 社交愉悦',
    ja: 'ラデンの息抜き交流：理解度 +7 と社交メンタル +2 ボーナス',
    'es-MX': 'Salida de Raden: Bono de +7 Entendimiento y +2 Ánimo social',
  }],
  ['Kelelahan Pagi Nirmala:', {
    en: "Nirmala's Morning Fatigue: Morning Energy recovery -50%",
    'en-slang': "Nirmala's Morning Slump: Morning Energy recovery -50%",
    zh: 'Nirmala 的晨间疲惫：早晨体力恢复 -50%',
    ja: 'ニルマラの朝の疲労：朝フェーズの体力回復 -50%',
    'es-MX': 'Fatiga Matutina de Nirmala: Recuperación de Pilas en la mañana -50%',
  }],
  ['Deep Architect Sheva: Nongkrong', {
    en: "Sheva's Deep Architect: Hanging out drains -1 Energy instead of recovering",
    'en-slang': "Sheva's Deep Architect: Hanging out drains -1 Energy instead of healing",
    zh: 'Sheva 深度架构师：外出聚会反而消耗 -1 体力而非恢复',
    ja: 'シェヴァの深層設計：遊びは回復ではなく体力を -1 消耗する',
    'es-MX': 'Arquitecto Profundo (Sheva): Salir con amigos gasta -1 Pila en vez de recuperar',
  }],
  ['Deep Architect Sheva: Tidur lelap', {
    en: "Sheva's Deep Architect: Oversleeping restores +3 Joy",
    'en-slang': "Sheva's Deep Architect: Oversleeping heals +3 Vibe",
    zh: 'Sheva 深度架构师：睡懒觉额外恢复 +3 愉悦',
    ja: 'シェヴァの深層設計：寝過ごしでメンタル +3 回復',
    'es-MX': 'Arquitecto Profundo (Sheva): Dormir de más recupera +3 Ánimo',
  }],
  ['Spaced Out Mahika:', {
    en: "Mahika's Spaced Out: Extreme biological fatigue prevents rest from recovering anything.",
    'en-slang': "Mahika's Spaced Out: Extreme burnout blocks all rest recovery.",
    zh: 'Mahika 放空状态：极端生理疲劳导致休息无法恢复任何数值。',
    ja: 'マヒカの意識混濁：極度の生理的疲労により、休憩で何も回復しない。',
    'es-MX': 'Desconexión de Mahika: La fatiga extrema impide que el descanso recupere algo.',
  }],
  ['Hydroxide Flocculation:', {
    en: 'Hydroxide Flocculation: Rest recovery 2x and -3 extra Stress',
    'en-slang': 'Hydroxide Flocculation: Rest recovery 2x and -3 extra Stress',
    zh: '氢氧化物絮凝：休息恢复翻倍 2x 且额外降低 -3 压力',
    ja: '水酸化物凝集：休憩回復 2 倍＆さらにストレス -3',
    'es-MX': 'Floculación de Hidróxido: Recuperación de descanso x2 y -3 Estrés extra',
  }],
];

export function formatActionLogEffectImpl(
  eff: string,
  locale: ActionLogLocale,
  ctx: I18nActionLogCtx
): string {
  if (locale === 'id') return eff;
  for (const [needle, table] of REST_EFFECT_TRANSLATIONS) {
    if (eff.includes(needle)) return pick(locale, table);
  }

  if (eff.includes('Hadir terverifikasi') || eff.includes('Absensi kuliah aman')) {
    return pick(locale, {
      en: 'Attendance verified (No absence recorded)',
      'en-slang': 'Attendance verified (Class standing safe)',
      zh: '出勤已验证 (课程出勤记录安全)',
      ja: '出席確認完了 (講義出席記録良好)',
      'es-MX': 'Asistencia verificada (Expediente de asistencia seguro)',
    });
  }
  if (eff.includes('Diskon Ivy Lee')) {
    return pick(locale, {
      en: 'Ivy Lee Discount: Energy cost cut by 50%',
      'en-slang': 'Ivy Lee Perk: Stamina cost halved',
      zh: '艾维·李折扣：体力消耗减半',
      ja: 'アイビー・リー割引：体力消費 50% カット',
      'es-MX': 'Descuento Ivy Lee: Costo de Energía a la mitad',
    });
  }
  if (eff.includes('Peringatan Absensi') || eff.includes('Bolos ke-')) {
    return pick(locale, {
      en: 'Attendance Warning: Absence recorded',
      'en-slang': 'Absence Warning: Skip count increased',
      zh: '缺勤警告：缺席次数累积中',
      ja: '出席警告：欠席回数が加算されました',
      'es-MX': 'Alerta de Asistencia: Falta acumulada',
    });
  }
  if (eff.includes('Bonus Celyn')) {
    return pick(locale, {
      en: "Celyn's Perk: +5 Extra Comprehension",
      'en-slang': "Celyn's Perk: +5 Extra Brain Juice",
      zh: 'Celyn 天赋加成：理解度额外 +5',
      ja: 'Celyn 特典：理解度 +5 追加',
      'es-MX': 'Ventaja de Celyn: +5 Comprensión extra',
    });
  }
  if (eff.includes('Darurat Medis: Mahika kolaps')) {
    return pick(locale, {
      en: 'Medical Emergency: Mahika collapsed (Code Blue), forced class absence',
      'en-slang': 'Medical Emergency: Code Blue collapse, forced skip',
      zh: '医疗急救：Mahika 崩溃（Code Blue），被迫旷课',
      ja: '緊急事態：Code Blue で倒れ、講義を強制欠席',
      'es-MX': 'Emergencia Médica: Colapso Code Blue, falta forzada',
    });
  }
  if (eff.includes('Tidur Cukup:')) {
    return pick(locale, {
      en: 'Adequate Sleep: Energy restored, Stress relieved',
      'en-slang': 'Good Sleep: Stamina topped off, Panic cooled down',
      zh: '充足睡眠：体力恢复，压力缓解',
      ja: '十分な睡眠：体力回復＆ストレス軽減',
      'es-MX': 'Sueño Suficiente: Energía restaurada y Estrés aliviado',
    });
  }
  if (eff.includes('Beban Mental Terkendali')) {
    return pick(locale, {
      en: 'Mental Burden Under Control: No overnight stress spike',
      'en-slang': 'Headache Under Control: No overnight panic spike',
      zh: '心理负荷可控：夜间未触发额外压力',
      ja: '頭脳負担は安定：夜間のストレス増加なし',
      'es-MX': 'Carga Mental Controlada: Sin subida nocturna de estrés',
    });
  }
  if (eff.includes('Beban Mental Berat') || eff.includes('Overload (')) {
    return pick(locale, {
      en: 'Heavy Mental Burden: Extra overnight Stress added',
      'en-slang': 'Heavy Headache: Extra overnight Panic added',
      zh: '沉重心理负荷：夜间触发额外压力',
      ja: '重い頭脳負担：夜間に追加ストレス発生',
      'es-MX': 'Carga Mental Pesada: Estrés nocturno adicional',
    });
  }
  if (eff.includes('Sleep Debt:')) {
    return pick(locale, {
      en: 'Sleep Debt: Stayed up 3 nights straight! Overslept and skipped Morning phase.',
      'en-slang': 'Sleep Debt: 3 all-nighters in a row! Overslept Morning phase.',
      zh: '睡眠债：连续熬夜 3 晚！睡过头跳过早晨阶段。',
      ja: '睡眠負債：3夜連続の徹夜で朝フェーズをスキップ！',
      'es-MX': 'Deuda de Sueño: ¡3 desveladas seguidas! Perdiste la fase de Mañana.',
    });
  }
  const fallacyEff = eff.match(/Kesesatan Logika menyusup ke Catatan:\s*(.+)$/i);
  if (fallacyEff) {
    const fName = fallacyEff[1].trim();
    return pick(locale, {
      en: `Logical Fallacy slipped into your Deck: ${fName}`,
      'en-slang': `Fallacy card snuck into Deck: ${fName}`,
      zh: `逻辑谬误混入牌库：${fName}`,
      ja: `誤謬カードがデッキに混入：${fName}`,
      'es-MX': `Falacia infiltrada en tu mazo: ${fName}`,
    });
  }
  const condEff = eff.match(/^\+\s*Kondisi:\s*(.+?)\s*\((\d+)\s*babak\)$/i);
  if (condEff) {
    const cName = condEff[1].trim();
    const turns = condEff[2];
    const phaseWord = ctx.t('common.phase', undefined, locale);
    return pick(locale, {
      en: `+ Condition: ${cName} (${turns} ${phaseWord})`,
      'en-slang': `+ Status: ${cName} (${turns} ${phaseWord})`,
      zh: `+ 状态：${cName}（${turns} ${phaseWord}）`,
      ja: `+ ステータス効果：${cName}（${turns} ${phaseWord}）`,
      'es-MX': `+ Condición: ${cName} (${turns} ${phaseWord})`,
    });
  }
  if (eff.includes('Task Freeze')) {
    return pick(locale, {
      en: 'Task Freeze: Joy recovery halved while Joy is low',
      'en-slang': 'Task Freeze: Vibes recovery halved',
      zh: '任务僵局：愉悦恢复减半',
      ja: 'タスク・フリーズ：休憩でのメンタル回復が半減',
      'es-MX': 'Bloqueo de Tareas: Recuperación de Alegría a la mitad',
    });
  }
  if (eff.includes('Straw Man:')) {
    return pick(locale, {
      en: '⚠️ Straw Man: All Understanding gains reduced to 0',
      'en-slang': '⚠️ Straw Man: Brain Juice gain zeroed out',
      zh: '⚠️ Straw Man：所有理解度获取降为 0',
      ja: '⚠️ Straw Man：すべての理解度獲得が 0 に減少',
      'es-MX': '⚠️ Straw Man: Toda Comprensión reducida a 0',
    });
  }
  if (eff.includes('Survivorship Bias:')) {
    return pick(locale, {
      en: '⚠️ Survivorship Bias: Task Progress gain cut by 50%',
      'en-slang': '⚠️ Survivorship Bias: Progress gain halved',
      zh: '⚠️ Survivorship Bias：任务进度获取减半',
      ja: '⚠️ Survivorship Bias：課題進捗の獲得が 50% 減少',
      'es-MX': '⚠️ Survivorship Bias: Progreso de tarea reducido 50%',
    });
  }
  if (eff.includes('Ad Hominem:')) {
    return pick(locale, {
      en: '⚠️ Ad Hominem: Stress gain increased by +2',
      'en-slang': '⚠️ Ad Hominem: Panic spike +2',
      zh: '⚠️ Ad Hominem：压力增加量 +2',
      ja: '⚠️ Ad Hominem：ストレス増加 +2',
      'es-MX': '⚠️ Ad Hominem: Subida de Estrés +2',
    });
  }
  if (eff.includes('Appeal to Authority:')) {
    return pick(locale, {
      en: '⚠️ Appeal to Authority: Card Energy cost increased by +2⚡',
      'en-slang': '⚠️ Appeal to Authority: Stamina cost +2⚡',
      zh: '⚠️ Appeal to Authority：卡牌体力消耗 +2⚡',
      ja: '⚠️ Appeal to Authority：カードの消費体力 +2⚡',
      'es-MX': '⚠️ Appeal to Authority: Costo de Energía +2⚡',
    });
  }
  if (eff.includes('False Dilemma:')) {
    return pick(locale, {
      en: '⚠️ False Dilemma: Joy dropped by -2',
      'en-slang': '⚠️ False Dilemma: Vibes tanked -2',
      zh: '⚠️ False Dilemma：愉悦下降 -2',
      ja: '⚠️ False Dilemma：メンタル -2 低下',
      'es-MX': '⚠️ False Dilemma: Alegría cayó -2',
    });
  }
  if (eff.includes('Tugas Rampung:')) {
    const tName = eff.replace(/^🎉\s*Tugas Rampung:\s*/i, '').replace(/\s*mencapai target 100%!$/i, '').trim();
    const locName = findLocalizedTaskName(tName, locale, ctx);
    return pick(locale, {
      en: `🎉 Assignment Ready: ${locName} reached 100%!`,
      'en-slang': `🎉 Task Ready: ${locName} hit 100%!`,
      zh: `🎉 任务完成：${locName} 已达 100%！`,
      ja: `🎉 課題達成：${locName} が 100% に到達！`,
      'es-MX': `🎉 Tarea Lista: ¡${locName} llegó al 100%!`,
    });
  }
  if (eff.includes('Adrenaline Rush:')) {
    return pick(locale, {
      en: 'Adrenaline Rush: 2x task progress at Night',
      'en-slang': 'Adrenaline Rush: 2x Night progress',
      zh: '肾上腺素飙升：夜晚阶段进度翻倍',
      ja: 'アドレナリン・ラッシュ：夜フェーズの進捗 2 倍',
      'es-MX': 'Subidón de Adrenalina: Progreso x2 en la Noche',
    });
  }
  if (eff.includes('Calm Noon:')) {
    return pick(locale, {
      en: 'Calm Noon: +6 bonus Progress to 2 random tasks at Night',
      'en-slang': 'Calm Noon: +6 Progress splash onto 2 random tasks at Night',
      zh: '宁静午后：夜晚阶段为 2 个随机任务 +6 进度',
      ja: '穏やかな午後：夜フェーズにランダムな課題 2 つへ進捗 +6',
      'es-MX': 'Tarde Tranquila: +6 Progreso a 2 tareas al azar en la Noche',
    });
  }
  if (eff.includes('Flow State:')) {
    return pick(locale, {
      en: 'Flow State: Stress increase negated',
      'en-slang': 'Flow State: Panic spike negated',
      zh: 'Flow State：压力上升已抵消',
      ja: 'フロー状態：ストレス上昇を無効化',
      'es-MX': 'Estado de Flujo: Subida de Estrés anulada',
    });
  }
  if (eff.includes('Pre-Mortem:')) {
    return pick(locale, {
      en: 'Pre-Mortem: Stress capped safely at 9',
      'en-slang': 'Pre-Mortem: Panic capped safely at 9',
      zh: 'Pre-Mortem：压力安全锁定在 9',
      ja: 'Pre-Mortem：ストレスを安全圏の 9 に抑制',
      'es-MX': 'Pre-Mortem: Estrés limitado de forma segura en 9',
    });
  }
  const diceMatch = eff.match(/^Dadu #(\d+):\s*(.+)$/i);
  if (diceMatch) {
    const [, num, rest] = diceMatch;
    return pick(locale, {
      en: `Dice #${num}: ${rest}`,
      'en-slang': `Roll #${num}: ${rest}`,
      zh: `骰子 #${num}：${rest}`,
      ja: `ダイス #${num}：${rest}`,
      'es-MX': `Dado #${num}: ${rest}`,
    });
  }

  return eff
    .replace(/Pemahaman/g, ctx.t('common.understanding', undefined, locale))
    .replace(/Progres/g, ctx.t('common.progress', undefined, locale))
    .replace(/Energi/g, ctx.t('common.energy', undefined, locale))
    .replace(/Stres/g, ctx.t('common.stress', undefined, locale));
}
