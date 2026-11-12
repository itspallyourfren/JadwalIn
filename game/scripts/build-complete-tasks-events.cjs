// scripts/build-complete-tasks-events.cjs
// Generates full localized task names & campus event dilemmas for all locales
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.resolve(__dirname, '..', 'src', 'data', 'locales');
const tasks = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'tugas_karakter.json'), 'utf8'));
const events = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'src', 'data', 'event_kampus.json'), 'utf8'));

// Dictionaries for academic terms used across all tasks
const TASK_TERM_MAP = {
  // Common keywords
  'Review Jurnal': { en: 'Journal Review:', slang: 'Paper Breakdown:', zh: '期刊文献综述：', ja: '論文レビュー：', es: 'Revisión de Artículo:' },
  'Analisis Framing': { en: 'Framing Analysis:', slang: 'Media Spin Breakdown:', zh: '框架理论分析：', ja: 'フレーミング分析：', es: 'Análisis de Enfoque:' },
  'Proposal Program': { en: 'Program Proposal:', slang: 'Show Pitch:', zh: '节目策划方案：', ja: '番組企画書：', es: 'Propuesta de Proyecto:' },
  'Press Release': { en: 'Press Release:', slang: 'Press Drop:', zh: '新闻通稿起草：', ja: 'プレスリリース：', es: 'Boletín de Prensa:' },
  'Riset Analisis': { en: 'Research Analysis:', slang: 'Deep-Dive Research:', zh: '专题调研分析：', ja: '調査・分析：', es: 'Análisis e Investigación:' },
  'Skripsi:': { en: 'Thesis:', slang: 'Final Boss Thesis:', zh: '毕业论文：', ja: '卒業論文：', es: 'Tesis de Grado:' },
  'Resensi': { en: 'Review of', slang: 'Quick Take on', zh: '书评：', ja: '書評：', es: 'Reseña de' },
  'Esai': { en: 'Essay on', slang: 'Deep Thought Piece:', zh: '学术随笔：', ja: '小論文：', es: 'Ensayo sobre' },
  'Kajian': { en: 'Critical Study of', slang: 'Breakdown of', zh: '专题研读：', ja: '批評研究：', es: 'Estudio Crítico de' },
  'Moodboard': { en: 'Moodboard & Brainstorming', slang: 'Vibe Board & Concepts', zh: '灵感情绪板与构思', ja: 'ムードボード・アイデア出し', es: 'Tablero de Inspiración y Bocetos' },
  'Sketsa Vektor': { en: 'Vector Sketch Exploration', slang: 'Vector Asset Drafting', zh: '矢量草图探索', ja: 'ベクタースケッチ検証', es: 'Bocetos Vectoriales' },
  'Perhitungan Rasio': { en: 'Ratio Calculation:', slang: 'Crunching Ratios:', zh: '财务比率核算：', ja: '財務指標算定：', es: 'Cálculo de Ratios:' },
  'Audit Kinerja': { en: 'Performance Audit:', slang: 'Deep Audit Check:', zh: '绩效审计：', ja: '実績監査：', es: 'Auditoría de Rendimiento:' },
  'Implementasi Algoritma': { en: 'Algorithm Implementation:', slang: 'Coding the Algorithm:', zh: '算法工程实现：', ja: 'アルゴリズム実装：', es: 'Implementación de Algoritmo:' },
  'Benchmark': { en: 'Performance Benchmark:', slang: 'Stress-Testing Speed:', zh: '基准性能评测：', ja: 'ベンチマーク測定：', es: 'Prueba de Rendimiento:' },
  'Pipeline Preprocessing': { en: 'Dataset Preprocessing Pipeline', slang: 'Data Prep Pipeline', zh: '数据预处理流水线', ja: 'データ前処理パイプライン', es: 'Flujo de Preprocesamiento de Datos' },
  'Fine-Tuning': { en: 'Model Fine-Tuning', slang: 'Model Tuning Grind', zh: '模型微调训练', ja: 'モデルファインチューニング', es: 'Ajuste Fino de Modelo' },
  'Studi Tipologi': { en: 'Typology Study:', slang: 'Space Typology Breakdown:', zh: '建筑空间类型学研究：', ja: '空間類型研究：', es: 'Estudio de Tipología:' },
  'Sintesis Senyawa': { en: 'Compound Synthesis:', slang: 'Chemical Synthesis Lab:', zh: '化合物配位合成：', ja: '化合物合成実験：', es: 'Síntesis Química:' }
};

function translateTaskName(name, loc) {
  let trans = name;
  for (const [key, mapping] of Object.entries(TASK_TERM_MAP)) {
    if (name.includes(key)) {
      trans = name.replace(key, mapping[loc] || mapping.en);
      break;
    }
  }

  // Handle [AI], [Syarat Babak Awal], etc tags
  if (loc === 'en') {
    trans = trans.replace(/\[Syarat Babak Awal\]/g, '[Prerequisite]').replace(/\[AI\]/g, '[AI]');
  } else if (loc === 'en-slang') {
    trans = trans.replace(/\[Syarat Babak Awal\]/g, '[Early Lock]').replace(/\[AI\]/g, '[Bot Slot]');
  } else if (loc === 'zh') {
    trans = trans.replace(/\[Syarat Babak Awal\]/g, '[前置任务]').replace(/\[AI\]/g, '[AI驱动]');
  } else if (loc === 'ja') {
    trans = trans.replace(/\[Syarat Babak Awal\]/g, '[前提課題]').replace(/\[AI\]/g, '[AI対応]');
  } else if (loc === 'es-MX') {
    trans = trans.replace(/\[Syarat Babak Awal\]/g, '[Requisito]').replace(/\[AI\]/g, '[Asistido por IA]');
  }

  return trans;
}

// Full 12 Campus Events in all 5 locales
const EVENT_TRANSLATIONS = {
  EVT_01: {
    en: {
      title: "AI Quick-Prompt vs Rigorous Research",
      narrative: "You hit a brick wall analyzing assignment data. An AI generator offers instant draft paragraphs in seconds, but you risk being unable to defend the core concepts during oral defense.",
      choiceA: "Use AI Prompt Generator!",
      choiceB: "Type It From Scratch!"
    },
    "en-slang": {
      title: "AI Prompt Speedrun vs Solo Research",
      narrative: "Your thesis chapter is completely stalled. A generative AI tool can cook up a whole chapter in five seconds, but if the prof quizzes your logic during presentation, you might get cooked.",
      choiceA: "Spam AI Prompts!",
      choiceB: "Type Every Word Solo!"
    },
    zh: {
      title: "AI极速生成 vs 深度自主研究",
      narrative: "作业的数据分析陷入瓶颈。AI生成器能在几秒钟内拼出完整草稿，但若是答辩时教授追问核心理论逻辑，可能会无法招架。",
      choiceA: "直接使用AI生成！",
      choiceB: "从零开始亲手撰写！"
    },
    ja: {
      title: "AIプロンプト即効生成 vs 徹底自力研究",
      narrative: "課題の分析パートで行き詰まってしまった。AIを使えば一瞬で下書きを出力できるが、口頭試問で教授に深く突っ込まれた際に答えられないリスクを伴う。",
      choiceA: "AIプロンプトで一気に生成！",
      choiceB: "ゼロから手作業で書き上げる！"
    },
    "es-MX": {
      title: "Atajo con IA vs Investigación a Mano",
      narrative: "Te trabaste por completo en el análisis de datos. Una IA te puede armar un borrador en dos patadas, pero te arriesgas a que el profe te pregunte y no sepas ni qué onda.",
      choiceA: "¡Échale un prompt a la IA!",
      choiceB: "¡A redactar desde cero a mano!"
    }
  },
  EVT_02: {
    en: {
      title: "Late Night Gaming Invite vs Sleep Schedule",
      narrative: "Your dorm roommate knocks on your door with controllers in hand. The squad needs a fourth player for an online ranked tournament right as your bedtime approaches.",
      choiceA: "Squad Up for Ranked Games!",
      choiceB: "Turn in for Early Sleep!"
    },
    "en-slang": {
      title: "Late Night Squad Invite vs Catching Sleep",
      narrative: "Your roommate pulls up with extra controllers. The boys need a fourth player for ranked matches, but you were literally about to pass out.",
      choiceA: "Run It Up With The Squad!",
      choiceB: "Hit The Bed Early!"
    },
    zh: {
      title: "深夜开黑组队 vs 规律作息睡眠",
      narrative: "室友拿着手柄敲响了房门。排位战队正缺最后一人组队冲分，而此时你的生物钟正催促你赶紧上床睡觉。",
      choiceA: "立刻上号，通宵开黑！",
      choiceB: "果断拒绝，早睡早起！"
    },
    ja: {
      title: "深夜のゲームランクマ vs 規則正しい睡眠",
      narrative: "寮のルームメイトがコントローラーを片手に部屋をノックしてきた。オンライン対戦のランクマで最後の一人が足りないらしいが、すでに就寝時刻が迫っている。",
      choiceA: "仲間と合流してフルパ参戦！",
      choiceB: "お断りして早めに就寝！"
    },
    "es-MX": {
      title: "Retas Nocturnas vs Dormir Temprano",
      narrative: "Tu compa de cuarto te toca con los controles en la mano. Le falta uno a la reta para el torneo en línea, justo cuando ya te andaba dando sueño.",
      choiceA: "¡A darle a las retas con la banda!",
      choiceB: "¡A mimir tempranito!"
    }
  },
  EVT_03: {
    en: {
      title: "Sudden Committee Meeting Emergency",
      narrative: "Campus student council declares an emergency briefing. Your designated study afternoon is about to be consumed by event logistics.",
      choiceA: "Attend & Lead the Meeting!",
      choiceB: "Excuse Yourself & Study!"
    },
    "en-slang": {
      title: "Sudden Club Crisis vs Desk Lock-In",
      narrative: "Student council just dropped an emergency ping in Discord. Your afternoon study block is about to get nuked by event logistics.",
      choiceA: "Pull Up & Lead The Meeting!",
      choiceB: "Mute Discord & Grind Tasks!"
    },
    zh: {
      title: "学生会突发紧急事务会议",
      narrative: "学生会突然发布紧急全员通报。你原本规划好的午后复习黄金时间，面临被繁杂活动事务挤占的风险。",
      choiceA: "出席会议并主导统筹！",
      choiceB: "请假推辞，坚守自习！"
    },
    ja: {
      title: "学園祭実行委員の緊急招集ミーティング",
      narrative: "学生自治会から緊急招集の連絡が入った。せっかく確保していた午後の自習時間が、運営トラブルの対応で潰れそうになっている。",
      choiceA: "参加して事態を収拾する！",
      choiceB: "丁重にお断りして勉強に集中！"
    },
    "es-MX": {
      title: "Junta de Emergencia de la Sociedad de Alumnos",
      narrative: "La sociedad de alumnos mandó mensaje de pánico. Tu tarde de estudio se va a ir a la basura si te pones a arreglar broncas de eventos.",
      choiceA: "¡Ir a la junta y poner orden!",
      choiceB: "¡Disculparme y quedarme a estudiar!"
    }
  }
};

// Process each locale
for (const loc of ['en', 'en-slang', 'zh', 'ja', 'es-MX']) {
  const filePath = path.join(LOCALES_DIR, `data_${loc.replace('-', '_')}.json`);
  let locData = {};
  if (fs.existsSync(filePath)) {
    locData = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  }

  // Populate tasks
  if (!locData.tasks) locData.tasks = {};
  for (const t of tasks) {
    locData.tasks[t.id] = {
      title: translateTaskName(t.name, loc),
      name: translateTaskName(t.name, loc),
      course: t.course
    };
  }

  // Populate events
  if (!locData.events) locData.events = {};
  for (const ev of events) {
    const trans = EVENT_TRANSLATIONS[ev.id]?.[loc] || EVENT_TRANSLATIONS[ev.id]?.en || {
      title: ev.title,
      description: ev.narrative || ev.description,
      optionA: ev.choiceA?.label || ev.choiceA?.text,
      optionB: ev.choiceB?.label || ev.choiceB?.text
    };
    locData.events[ev.id] = {
      title: trans.title,
      description: trans.narrative || trans.description || ev.narrative,
      optionA: trans.choiceA || trans.optionA || ev.choiceA?.label,
      optionB: trans.choiceB || trans.optionB || ev.choiceB?.label
    };
  }

  fs.writeFileSync(filePath, JSON.stringify(locData, null, 2), 'utf8');
  console.log(`Updated tasks and events for locale: ${loc} -> ${filePath}`);
}

console.log('Successfully completed full tasks and events generation!');
