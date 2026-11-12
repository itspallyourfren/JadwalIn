// src/engine/playStyle.ts - Game-based & Theory-informed Play Style Profile Evaluator
import type { RunSummary } from '../data/types';
import type { LocaleId } from '../data/locales/types';
import { getActiveLocale } from './i18n';

export interface PlayStyleDimension {
  key: string;
  label: string;
  value: string;
  description: string;
  score: number; // 0 - 100
}

export interface PlayStyleProfile {
  title: string;
  tagline: string;
  description: string;
  badgeColor: string;
  dimensions: PlayStyleDimension[];
  dominantCategory: 'KONSISTEN' | 'DEADLINER' | 'STRATEGIS' | 'REHAT' | 'SEIMBANG';
}

const PLAY_STYLE_LOCALES: Record<
  'SEIMBANG' | 'DEADLINER' | 'REHAT' | 'STRATEGIS' | 'KONSISTEN',
  Record<
    string,
    { title: string; tagline: string; description: string }
  >
> = {
  SEIMBANG: {
    id: {
      title: 'Pelajar Fleksibel (Adaptive Balancer)',
      tagline: 'Adaptif Menyelaraskan Tugas & Energi',
      description: 'Kamu bermain dengan tempo seimbang, tahu kapan harus mengejar target tugas dan kapan harus menjaga kondisi fisik agar tetap stabil.',
    },
    en: {
      title: 'Adaptive Balancer',
      tagline: 'Harmonizing Coursework & Energy',
      description: 'You pace yourself smoothly, knowing precisely when to push coursework deadlines and when to recharge your vitality.',
    },
    'en-slang': {
      title: 'Balanced Grinder',
      tagline: 'Vibes on Check, Grades in Hand',
      description: 'You kept it chill and balanced, knowing when to lock in and when to kick back without tweaking out.',
    },
    zh: {
      title: '灵活自律学者',
      tagline: '完美平衡学业与充沛精力',
      description: '你的节奏非常均衡，深谙何时全力赶工、何时放松回血以保持状态稳定。',
    },
    ja: {
      title: '柔軟なバランサー',
      tagline: '課題と活力を巧みに調和',
      description: 'バランスの取れたペースで進め、課題の進行と体調管理のメリハリを心得ています。',
    },
    'es-MX': {
      title: 'Estudiante Flexible',
      tagline: 'Equilibrio Óptimo de Tareas y Energía',
      description: 'Mantienes un ritmo equilibrado, sabiendo cuándo acelerar entregas y cuándo recargar pilas.',
    },
  },
  DEADLINER: {
    id: {
      title: 'Penunggang Adrenalin (The Clutch Deadliner)',
      tagline: 'Daya Ledak Maksimal Menjelang Tenggat',
      description: 'Kamu menyukai sensasi urgensi! Fokus belajarmu meledak di detik-detik genting atau babak malam, memanfaatkan momentum Aturan 85% untuk menuntaskan semester.',
    },
    en: {
      title: 'The Clutch Deadliner',
      tagline: 'Explosive Focus Under Pressure',
      description: 'You thrive under crunch time! Your focus peaks in late-night sessions and clutch moments, riding the 85% Rule to clear the semester.',
    },
    'en-slang': {
      title: 'Clutch King Deadliner',
      tagline: 'Straight Adrenaline Midnight Menace',
      description: 'You thrive in absolute chaos! Pulling midnight marathons and 85% clutch turn-ins right before the buzzer.',
    },
    zh: {
      title: '极限冲刺者',
      tagline: '临近截止日的爆发力',
      description: '你热衷于紧迫感！在深夜与关键时刻专注力拉满，善用85%冲刺法则拿下学期。',
    },
    ja: {
      title: '土壇場のクラッチャー',
      tagline: '締切間際の爆発的な集中力',
      description: '切迫感こそが原動力！深夜や土壇場で集中を極限まで高め、85%ルールを駆使して乗り切りました。',
    },
    'es-MX': {
      title: 'El Estratega de Último Minuto',
      tagline: 'Enfoque Explosivo Bajo Presión',
      description: '¡Te apasiona la urgencia! Tu concentración explota a altas horas de la noche con la regla del 85%.',
    },
  },
  REHAT: {
    id: {
      title: 'Penjaga Kesejahteraan (Wellness Guardian)',
      tagline: 'Mengutamakan Kebugaran & Anti-Burnout',
      description: 'Bagi kamu, kesehatan mental dan stamina adalah kunci utama. Kamu sangat berhati-hati dengan tingkat stres dan selalu memastikan energi tetap prima.',
    },
    en: {
      title: 'Wellness Guardian',
      tagline: 'Prioritizing Balance & Burnout Prevention',
      description: 'Mental endurance and well-being come first. You carefully regulate stress and ensure energy stays refreshed.',
    },
    'en-slang': {
      title: 'Self-Care Captain',
      tagline: 'Anti-Burnout & Pure Chill Vibes',
      description: 'Burnout? Never heard of her. You prioritize staying sane and keeping your stamina crispy clean.',
    },
    zh: {
      title: '心身调养守护者',
      tagline: '拒绝内耗，预防倦怠',
      description: '身心健康与充沛体力是你的基石。你对压力值极为警觉，时刻保持元气满满。',
    },
    ja: {
      title: 'ウェルネスの守護者',
      tagline: 'バーンアウトを防ぐ休息の達人',
      description: 'メンタルヘルスと活力を最優先。ストレスを緻密にコントロールし、常に快調を維持します。',
    },
    'es-MX': {
      title: 'Guardián del Bienestar',
      tagline: 'Salud Mental y Cero Burnout',
      description: 'Tu bienestar y resistencia son la clave. Cuidas tus niveles de estrés y mantienes tu energía al máximo.',
    },
  },
  STRATEGIS: {
    id: {
      title: 'Perancang Terstruktur (Strategic Tactician)',
      tagline: 'Perhitungan Matang di Setiap Babak',
      description: 'Setiap kartu yang kamu mainkan dipertimbangkan dengan cermat. Kamu gemar membangun pemahaman materi kuliah secara menyeluruh sebelum mengeksekusi tugas besar.',
    },
    en: {
      title: 'Strategic Tactician',
      tagline: 'Methodical Mastery & Deep Planning',
      description: 'Every move is calculated. You prefer building comprehensive subject understanding before executing major assignments.',
    },
    'en-slang': {
      title: 'Big Brain Tactician',
      tagline: 'Galaxy Brain Math Every Phase',
      description: 'You play 4D chess with every single card. Big brain theory first, then demolish big assignments easy.',
    },
    zh: {
      title: '策略谋划大师',
      tagline: '运筹帷幄，深谋远虑',
      description: '每张卡牌都深思熟虑。你习惯先建立扎实的知识点理解，再去攻克繁重的大作业。',
    },
    ja: {
      title: '戦略的タクティシャン',
      tagline: 'すべてのターンにおける綿密な計算',
      description: '打つ手すべてが緻密。大きな課題に挑む前に、講義内容を完璧に理解する理論派です。',
    },
    'es-MX': {
      title: 'Táctico Estratégico',
      tagline: 'Cálculo Preciso en Cada Fase',
      description: 'Cada movimiento está medido. Construyes una comprensión sólida antes de ejecutar entregas mayores.',
    },
  },
  KONSISTEN: {
    id: {
      title: 'Spesialis Eksekusi (High-Volume Finisher)',
      tagline: 'Gerak Cepat Menguras Laci Tugas',
      description: 'Fokusmu adalah mencentang daftar tugas secepat mungkin. Produktivitas tinggi dan efisiensi waktu menjadi senjatamu menghadapi tantangan semester.',
    },
    en: {
      title: 'High-Volume Finisher',
      tagline: 'Rapid Execution & Relentless Delivery',
      description: 'Clearing assignments with speed is your priority. High efficiency and swift throughput guide your semester triumph.',
    },
    'en-slang': {
      title: 'Speedrun Task Demon',
      tagline: 'Speedrunning The Entire Syllabus',
      description: 'Absolute delivery machine. You speedrun through tasks and clear the board like a speedrunner on caffeine.',
    },
    zh: {
      title: '高效执行专家',
      tagline: '快刀斩乱麻，清空任务抽屉',
      description: '你的目标就是光速清空任务清单。高效率与执行力是你攻坚克难的杀手锏。',
    },
    ja: {
      title: '高効率フィニッシャー',
      tagline: '圧倒的スピードで課題を一掃',
      description: '課題リストを素早く消化するのが信条。高い生産性と効率的な時間配分で突き進みます。',
    },
    'es-MX': {
      title: 'Ejecutor Imparable',
      tagline: 'Entrega Rápida y Productividad Total',
      description: 'Tu prioridad es vaciar la lista de tareas. Alta productividad y velocidad son tus mejores armas.',
    },
  },
};

/**
 * Menganalisis riwayat aksi, dek akhir, dan metrik run untuk menghasilkan
 * profil gaya main / gaya belajar yang ramah game dan berakar dari perilaku nyata pemain.
 */
export const evaluatePlayStyle = (
  summary: RunSummary,
  locale: LocaleId = getActiveLocale()
): PlayStyleProfile => {
  const history = summary.actionHistory ?? [];
  const cardActions = history.filter((a) => a.type === 'CARD');
  const restActions = history.filter((a) => a.type === 'REST');
  const totalActions = Math.max(1, cardActions.length + restActions.length);

  // 1. Pacing & Rest Ratio (Ritme Belajar vs Rehat)
  const restRatio = restActions.length / totalActions;
  const isHighRest = restRatio >= 0.35;
  const isLowRest = restRatio <= 0.15;

  // 2. Deadline / Clutch Timing (Aksi di babak akhir atau malam hari)
  const nightActions = history.filter((a) => a.phase === 'Malam' && a.type === 'CARD');
  const nightRatio = cardActions.length > 0 ? nightActions.length / cardActions.length : 0;
  const isNightOwl = nightRatio >= 0.35;

  // 3. Clutch Submissions (Deterministic via action title)
  const clutchTurnIns = history.filter(
    (a) => a.type === 'TURN_IN' && (a.title.toLowerCase().includes('nekat') || a.title.toLowerCase().includes('85%'))
  );
  const hasClutch = clutchTurnIns.length > 0;

  // 4. Decision Speed (Latensi Pikir)
  const avgDecision = summary.avgCardDecisionMs ?? 0;
  const isIntuitive = avgDecision > 0 && avgDecision < 2500;
  const isContemplative = avgDecision >= 6000;

  // 5. Academic vs Task Bias (Pemahaman vs Progres)
  let totalProgChange = 0;
  let totalUndChange = 0;
  for (const a of history) {
    if (a.deltaProgress) {
      for (const p of a.deltaProgress) totalProgChange += p.delta;
    }
    if (a.deltaUnderstanding) {
      for (const u of a.deltaUnderstanding) totalUndChange += u.delta;
    }
  }

  // Tentukan Profil Utama
  let dominantCategory: PlayStyleProfile['dominantCategory'] = 'SEIMBANG';
  let badgeColor = 'bg-amber-100 border-amber-300 text-amber-900';

  if (hasClutch || (isNightOwl && isLowRest)) {
    dominantCategory = 'DEADLINER';
    badgeColor = 'bg-rose-100 border-rose-300 text-rose-900';
  } else if (isHighRest) {
    dominantCategory = 'REHAT';
    badgeColor = 'bg-teal-100 border-teal-300 text-teal-900';
  } else if (isContemplative || (totalUndChange > totalProgChange * 1.5)) {
    dominantCategory = 'STRATEGIS';
    badgeColor = 'bg-indigo-100 border-indigo-300 text-indigo-900';
  } else if (isLowRest && summary.completedTasksCount >= 5) {
    dominantCategory = 'KONSISTEN';
    badgeColor = 'bg-emerald-100 border-emerald-300 text-emerald-900';
  }

  const categoryStrings = PLAY_STYLE_LOCALES[dominantCategory]?.[locale] ?? PLAY_STYLE_LOCALES[dominantCategory].en;
  const title = categoryStrings.title;
  const tagline = categoryStrings.tagline;
  const description = categoryStrings.description;

  // Dimensi Rapor
  const tempoLabel = locale === 'id' ? 'Ritme & Pemulihan' : locale === 'zh' ? '节奏与休整' : locale === 'ja' ? 'ペースと回復' : locale === 'es-MX' ? 'Ritmo y Descanso' : 'Pace & Recovery';
  const tempoValue = isHighRest
    ? (locale === 'id' ? 'Santai & Sehat' : locale === 'zh' ? '轻松健康' : locale === 'ja' ? 'リラックス' : locale === 'es-MX' ? 'Tranquilo y Sano' : 'Chill & Healthy')
    : isLowRest
    ? (locale === 'id' ? 'Intensif Tanpa Jeda' : locale === 'zh' ? '高强无休' : locale === 'ja' ? 'ノンストップ' : locale === 'es-MX' ? 'Intenso Sin Pausa' : 'Non-Stop Intensive')
    : (locale === 'id' ? 'Teratur Berimbang' : locale === 'zh' ? '规律平衡' : locale === 'ja' ? '規則正しい調和' : locale === 'es-MX' ? 'Equilibrado' : 'Steady & Balanced');

  const timingLabel = locale === 'id' ? 'Zona Efektivitas' : locale === 'zh' ? '黄金时段' : locale === 'ja' ? 'ピーク時間帯' : locale === 'es-MX' ? 'Zona Pico' : 'Peak Power Hours';
  const timingValue = isNightOwl
    ? (locale === 'id' ? 'Nokturnal (Malam Hari)' : locale === 'zh' ? '夜猫子专注' : locale === 'ja' ? '夜型集中' : locale === 'es-MX' ? 'Nocturno' : 'Night Owl')
    : (locale === 'id' ? 'Pagi & Siang Aktif' : locale === 'zh' ? '早起高效' : locale === 'ja' ? '朝昼集中' : locale === 'es-MX' ? 'Diurno Activo' : 'Daylight Hustler');

  const decisionLabel = locale === 'id' ? 'Kecepatan Mengambil Keputusan' : locale === 'zh' ? '决策速度' : locale === 'ja' ? '決断スピード' : locale === 'es-MX' ? 'Velocidad de Decisión' : 'Decision Velocity';
  const decisionValue = isIntuitive
    ? (locale === 'id' ? 'Intuitif & Kilat' : locale === 'zh' ? '直觉闪电' : locale === 'ja' ? '直感派' : locale === 'es-MX' ? 'Intuitivo y Rápido' : 'Intuitive & Snappy')
    : isContemplative
    ? (locale === 'id' ? 'Teliti & Penuh Taktik' : locale === 'zh' ? '深谋缜密' : locale === 'ja' ? '熟考派' : locale === 'es-MX' ? 'Detallista y Táctico' : 'Deliberate & Tactical')
    : (locale === 'id' ? 'Ponderasi Wajar' : locale === 'zh' ? '适度权衡' : locale === 'ja' ? '標準的' : locale === 'es-MX' ? 'Ponderado' : 'Measured & Steady');

  const focusLabel = locale === 'id' ? 'Prioritas Akademik' : locale === 'zh' ? '学业重心' : locale === 'ja' ? '学業の重点' : locale === 'es-MX' ? 'Prioridad Académica' : 'Academic Focus';
  const focusValue = totalUndChange > totalProgChange
    ? (locale === 'id' ? 'Penguasaan Materi (Pemahaman)' : locale === 'zh' ? '融会贯通 (知识点)' : locale === 'ja' ? '理解重視' : locale === 'es-MX' ? 'Comprensión Profunda' : 'Subject Mastery (Theory)')
    : (locale === 'id' ? 'Tuntas Tugas (Progres)' : locale === 'zh' ? '任务清空 (进度)' : locale === 'ja' ? '課題消化重視' : locale === 'es-MX' ? 'Avance de Tareas' : 'Task Completion (Output)');

  const restDesc =
    locale === 'id' ? 'rehat dari total aksi.' :
    locale === 'zh' ? '总行动中的休息占比。' :
    locale === 'ja' ? '全行動における休息の割合。' :
    locale === 'es-MX' ? 'de proporción de descanso.' :
    'rest ratio.';
  const nightDesc =
    locale === 'id' ? 'aksi kartu di babak malam.' :
    locale === 'zh' ? '夜间阶段卡牌行动占比。' :
    locale === 'ja' ? '夜間フェーズのカード行動率。' :
    locale === 'es-MX' ? 'de acciones en fase nocturna.' :
    'night phase actions.';
  const decisionDesc =
    locale === 'id' ? 'rata-rata waktu pikir.' :
    locale === 'zh' ? '平均决策思考时间。' :
    locale === 'ja' ? '平均選択時間。' :
    locale === 'es-MX' ? 'tiempo promedio de decisión.' :
    'avg decision time.';
  const focusDesc =
    locale === 'id' ? 'Keseimbangan pemahaman materi vs progres tugas.' :
    locale === 'zh' ? '课程理解度与任务进度的平衡比。' :
    locale === 'ja' ? '講義理解度と課題進捗のバランス。' :
    locale === 'es-MX' ? 'Equilibrio entre comprensión y avance de tareas.' :
    'Balance of comprehension vs assignment output.';

  const dimensions: PlayStyleDimension[] = [
    {
      key: 'tempo',
      label: tempoLabel,
      value: tempoValue,
      description: `${Math.round(restRatio * 100)}% ${restDesc}`,
      score: Math.min(100, Math.round(restRatio * 200)),
    },
    {
      key: 'timing',
      label: timingLabel,
      value: timingValue,
      description: `${Math.round(nightRatio * 100)}% ${nightDesc}`,
      score: Math.min(100, Math.round(nightRatio * 100)),
    },
    {
      key: 'decision',
      label: decisionLabel,
      value: decisionValue,
      description: avgDecision > 0 ? `${(avgDecision / 1000).toFixed(1)}s ${decisionDesc}` : '-',
      score: Math.min(100, Math.max(10, Math.round((avgDecision / 6000) * 100))),
    },
    {
      key: 'focus',
      label: focusLabel,
      value: focusValue,
      description: focusDesc,
      score: totalUndChange + totalProgChange > 0 ? Math.round((totalUndChange / (totalUndChange + totalProgChange)) * 100) : 50,
    },
  ];

  return {
    title,
    tagline,
    description,
    badgeColor,
    dimensions,
    dominantCategory,
  };
};
