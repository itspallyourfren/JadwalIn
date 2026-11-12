// scripts/compile-all-locales.cjs
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.resolve(__dirname, '..', 'src', 'data', 'locales');
const enData = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'data_en.json'), 'utf8'));

// 1. CHINESE OVERLAYS
const zhData = JSON.parse(JSON.stringify(enData));

const ZH_TECH_NAMES = {
  TEK_01: "番茄工作法", TEK_02: "任务拆解", TEK_03: "诱惑捆绑", TEK_04: "蔡格尼克效应",
  TEK_05: "连胜打卡（塞恩菲尔德）", TEK_06: "85%完成原则", TEK_07: "尤利西斯契约", TEK_08: "10分钟法则",
  TEK_09: "吃掉那只青蛙！", TEK_10: "帕累托法则（80/20）", TEK_11: "1-3-5目标法", TEK_12: "时间块管理法",
  TEK_13: "WOOP愿景模型", TEK_14: "事前验尸分析", TEK_15: "费曼学习法", TEK_16: "主动回忆与抽认卡",
  TEK_17: "SQ3R精读法", TEK_18: "知识倾倒法（Blurting）", TEK_19: "交错学习法", TEK_20: "莱特纳盒子记忆系统",
  TEK_21: "思维导图", TEK_22: "双重编码理论", TEK_23: "副业变现", TEK_24: "期末通宵突击（SKS）",
  TEK_25: "艾森豪威尔矩阵", TEK_26: "结构化拖延法", TEK_27: "行动清单冲刺", TEK_28: "常春藤·李法则",
  TEK_29: "心流状态冲刺", TEK_30: "看板专注法", TEK_31: "5秒法则", TEK_32: "小黄鸭调试法",
  TEK_33: "生物钟黄金时段", TEK_34: "帕金森定律", TEK_35: "习惯叠加法", TEK_36: "顺应（布米专属）",
  TEK_37: "苏生术（玛希卡专属）", TEK_38: "恶魔降临（伦德拉专属）", TEK_39: "睡眠记忆巩固", TEK_40: "20分钟快速小憩（NSDR）",
  TEK_41: "微运动充能", TEK_42: "绿意休憩", TEK_43: "同伴互助教学", TEK_44: "自习小组",
  TEK_45: "教授答疑时间", TEK_46: "错题本复盘", TEK_47: "模拟考试实战", TEK_48: "元认知学习判断",
  TEK_49: "如果-那么执行意图", TEK_50: "零干扰环境设计", TEK_51: "康奈尔笔记法", TEK_52: "自由写作冲刺",
  TEK_53: "自我关怀暂停", TEK_54: "间隔回响复习法", TEK_55: "必要难度挑战", TEK_56: "散步孵化灵感",
  TEK_57: "精细化提问法", TEK_58: "刻意练习",
  FAL_01: "诉诸人身（对人不对事）", FAL_02: "稻草人谬误（歪曲论题）", FAL_03: "幸存者偏差",
  FAL_04: "诉诸权威（盲信学长）", FAL_05: "虚假两难（非黑即白）"
};

for (const [id, name] of Object.entries(ZH_TECH_NAMES)) {
  if (zhData.techniques[id]) {
    zhData.techniques[id].name = name;
  }
}

// 2. JAPANESE OVERLAYS
const jaData = JSON.parse(JSON.stringify(enData));

const JA_TECH_NAMES = {
  TEK_01: "ポモドーロ・テクニック", TEK_02: "タスク・チャンキング", TEK_03: "テンプテーション・バンドリング", TEK_04: "ツァイガルニク効果",
  TEK_05: "サインフェルド・ストラテジー", TEK_06: "85％の法則（即提出）", TEK_07: "ユリシーズの契約", TEK_08: "10分ルール",
  TEK_09: "カエルを食え！", TEK_10: "パレートの法則（80/20）", TEK_11: "1-3-5ルール", TEK_12: "タイム・ブロッキング",
  TEK_13: "WOOPの法則", TEK_14: "プレモーテム分析", TEK_15: "ファインマン・テクニック", TEK_16: "アクティブ・リコール＆単語カード",
  TEK_17: "SQ3R読書法", TEK_18: "ブラーティング法", TEK_19: "インターリービング学習法", TEK_20: "ライトナー・システム",
  TEK_21: "マインド・マッピング", TEK_22: "二重符号化（デュアル・コーディング）", TEK_23: "サイド・ハッスル（ファビアン専用）", TEK_24: "一夜漬け（徹夜スプリント）",
  TEK_25: "アイゼンハワー・マトリクス", TEK_26: "構造化先延ばし", TEK_27: "アクション・メソッド・スプリント", TEK_28: "アイビー・リー・メソッド",
  TEK_29: "フロー状態スプリント", TEK_30: "カンバン・フォーカス", TEK_31: "5秒ルール", TEK_32: "ラバーダック・デバッグ",
  TEK_33: "体内時計のゴールデンタイム", TEK_34: "パーキンソンの法則", TEK_35: "習慣スタッキング", TEK_36: "アダプト（ブミ専用）",
  TEK_37: "リバイバル（マヒカ専用）", TEK_38: "ザ・デビル（レンドラ専用）", TEK_39: "睡眠記憶定着", TEK_40: "パワーナップ（NSDR仮眠）",
  TEK_41: "マイクロ・ストレッチ", TEK_42: "森林浴リフレッシュ", TEK_43: "ピア・ティーチング", TEK_44: "カフェ勉強会",
  TEK_45: "オフィスアワー（教授質問）", TEK_46: "エラーログ（間違い直し）", TEK_47: "模試トライアル", TEK_48: "メタ認知（学習到達度判定）",
  TEK_49: "イフ・ゼン・プランニング", TEK_50: "デスク環境デザイン", TEK_51: "コーネル式ノート術", TEK_52: "フリーライティング・スプリント",
  TEK_53: "セルフ・コンパッション", TEK_54: "タイム・エコー（分散復習）", TEK_55: "望ましい困難", TEK_56: "夕暮れのインキュベーション散歩",
  TEK_57: "なぜなぜ分析", TEK_58: "限界練習（デリバレート・プラクティス）",
  FAL_01: "人身攻撃（アド・ホミネム）", FAL_02: "わら人形論法（ストローマン）", FAL_03: "生存者バイアス",
  FAL_04: "権威への訴求", FAL_05: "誤った二分法"
};

for (const [id, name] of Object.entries(JA_TECH_NAMES)) {
  if (jaData.techniques[id]) {
    jaData.techniques[id].name = name;
  }
}

// 3. MEXICAN SPANISH OVERLAYS
const esMxData = JSON.parse(JSON.stringify(enData));

const ES_TECH_NAMES = {
  TEK_01: "Técnica Pomodoro", TEK_02: "Fragmentación de Tareas", TEK_03: "Amarre de Tentaciones", TEK_04: "Efecto Zeigarnik",
  TEK_05: "Estrategia Seinfeld (La Cadena)", TEK_06: "Regla del 85% (Sin Miedo al Éxito)", TEK_07: "Pacto de Ulises", TEK_08: "La Regla de los 10 Minutos",
  TEK_09: "¡Trágate ese Sapo!", TEK_10: "Principio de Pareto (80/20)", TEK_11: "Regla 1-3-5", TEK_12: "Bloqueo de Horarios (Time Blocking)",
  TEK_13: "Marco WOOP", TEK_14: "Análisis Premortem", TEK_15: "Método Feynman", TEK_16: "Recuerdo Activo y Flashcards",
  TEK_17: "Método SQ3R", TEK_18: "Vaciar el Cerebro (Blurting)", TEK_19: "Estudio Intercalado", TEK_20: "Sistema Leitner",
  TEK_21: "Mapa Mental", TEK_22: "Codificación Dual", TEK_23: "Chamba Extra (Fabian)", TEK_24: "El Bomberazo Nocturno (SKS)",
  TEK_25: "Matriz de Eisenhower", TEK_26: "Procrastinación Estructurada", TEK_27: "Sprint de Acción Concreta", TEK_28: "Método Ivy Lee",
  TEK_29: "Estado de Flujo Máximo", TEK_30: "Enfoque Kanban", TEK_31: "Regla de los 5 Segundos", TEK_32: "El Patito de Hule",
  TEK_33: "Hora Pico Biológica", TEK_34: "Ley de Parkinson", TEK_35: "Apilamiento de Hábitos", TEK_36: "Adaptarse (Bhumi)",
  TEK_37: "Resucitar (Mahika)", TEK_38: "El Diablo Mismo (Rendra)", TEK_39: "Consolidación en el Sueño", TEK_40: "Pestañita Energética (NSDR)",
  TEK_41: "Pausa Activa de Ejercicio", TEK_42: "Aire Fresco en el Campus", TEK_43: "Explicarle a la Banda", TEK_44: "Círculo de Estudio en la Cafeta",
  TEK_45: "Asesoría con el Profe", TEK_46: "Bitácora de Errores", TEK_47: "Examen de Prueba Simulada", TEK_48: "Juicio de Aprendizaje",
  TEK_49: "Plan 'Si Pasa Esto, Hago Aquello'", TEK_50: "Limpieza de Entorno", TEK_51: "Apuntes Método Cornell", TEK_52: "Escritura a lo Loco (Sprint Libre)",
  TEK_53: "Paro de Autocompasión", TEK_54: "Repetición Espaciada", TEK_55: "Dificultad Deseable", TEK_56: "Paseo de Incubación",
  TEK_57: "Interrogación a Fondo", TEK_58: "Práctica Deliberada a Tope",
  FAL_01: "Ataque Personal (Ad Hominem)", FAL_02: "Hombre de Paja", FAL_03: "Sesgo del Sobreviviente",
  FAL_04: "Apelación a la Autoridad", FAL_05: "Falso Dilema (Blanco o Negro)"
};

for (const [id, name] of Object.entries(ES_TECH_NAMES)) {
  if (esMxData.techniques[id]) {
    esMxData.techniques[id].name = name;
  }
}

// 4. Update data_en_slang.json with all characters from data_en.json
const slangPath = path.join(LOCALES_DIR, 'data_en_slang.json');
const slangData = JSON.parse(fs.readFileSync(slangPath, 'utf8'));
slangData.characters = {
  ...enData.characters,
  ...slangData.characters
};
fs.writeFileSync(slangPath, JSON.stringify(slangData, null, 2), 'utf8');

// Write out all files
fs.writeFileSync(path.join(LOCALES_DIR, 'data_zh.json'), JSON.stringify(zhData, null, 2), 'utf8');
fs.writeFileSync(path.join(LOCALES_DIR, 'data_ja.json'), JSON.stringify(jaData, null, 2), 'utf8');
fs.writeFileSync(path.join(LOCALES_DIR, 'data_es_mx.json'), JSON.stringify(esMxData, null, 2), 'utf8');

console.log('Successfully written data_zh.json, data_ja.json, data_es_mx.json, and updated data_en_slang.json!');
