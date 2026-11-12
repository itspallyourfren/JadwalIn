// src/data/locales/conditionLocales.ts - Complete 6-locale dictionary for ConditionTray & Status Effects
import type { LocaleId } from '../../engine/i18n';

export type ConditionText = { title: string; desc: string };
type NonIdLocale = Exclude<LocaleId, 'id'>;

export const CONDITION_TYPE_BADGE_LABELS: Record<LocaleId, { BUFF: string; SPECIAL: string; DEBUFF: string }> = {
  id: { BUFF: 'POSITIF', SPECIAL: 'KHUSUS', DEBUFF: 'NEGATIF' },
  en: { BUFF: 'POSITIVE', SPECIAL: 'SPECIAL', DEBUFF: 'NEGATIVE' },
  'en-slang': { BUFF: 'BUFF', SPECIAL: 'SPECIAL', DEBUFF: 'DEBUFF' },
  zh: { BUFF: '增益', SPECIAL: '特殊', DEBUFF: '减益' },
  ja: { BUFF: 'ポジティブ', SPECIAL: '特殊', DEBUFF: 'ネガティブ' },
  'es-MX': { BUFF: 'POSITIVO', SPECIAL: 'ESPECIAL', DEBUFF: 'NEGATIVO' },
};

export const CAMPUS_EVENT_PREFIX: Record<LocaleId, string> = {
  id: 'Efek Kejadian Kampus',
  en: 'Campus Event',
  'en-slang': 'Campus Event',
  zh: '校园事件',
  ja: 'キャンパスイベント',
  'es-MX': 'Evento del Campus',
};

export const STATIC_CONDITION_LOCALES: Record<NonIdLocale, Record<string, ConditionText>> = {
  en: {
    theZone: {
      title: 'The Zone',
      desc: 'Peak enthusiasm (Joy >= 9): Every study card grants +4 Progress and saves 1 Energy (ends if Joy drops below 9).',
    },
    adrenalineRush: {
      title: 'Adrenaline Rush',
      desc: 'Late-night crunch: Task progress is doubled and no sleepiness tonight, but tomorrow Morning Stress +4 and Energy drops to 1.',
    },
    calmNoon: {
      title: 'Calm Noon',
      desc: 'Restorative afternoon break: At Night, every study action adds +6 Progress to 2 random active tasks.',
    },
    buff_calm_noon: {
      title: 'Calm Noon',
      desc: 'Restorative afternoon break: At Night, every study action adds +6 Progress to 2 random active tasks.',
    },
    chronicBurnout: {
      title: 'Chronic Burnout',
      desc: 'Mind and energy drained by extreme stress. Persisting for 3 phases causes collapse and drop out.',
    },
    sleepDebt: {
      title: 'Sleep Debt',
      desc: 'All-nighters 3 nights in a row: You automatically oversleep and skip 1 Morning phase.',
    },
    taskFreeze: {
      title: 'Task Freeze',
      desc: 'Overwhelmed mind (Joy 0 or >3 urgent tasks): Joy recovery from Rest is halved (min +1) until Joy reaches 3.',
    },
    overCapMastery: {
      title: 'Deep Course Mastery',
      desc: 'Course understanding reached 101%–120%: Guarantees an A- or A grade (guaranteed A at 120%).',
    },
    in_a_mood: {
      title: 'In A Mood',
      desc: 'Right headspace (Nirmala): +15% Progress and +15% Understanding this phase.',
    },
    debuff_doomscrolling: {
      title: 'Doomscrolling',
      desc: 'Distracted by social feeds: Understanding gain while studying is reduced by 20%.',
    },
    debuff_late_hangout: {
      title: 'Late Hangout Fatigue',
      desc: 'Lack of sleep from hanging out late: Study cards consume 2x Energy.',
    },
    debuff_binge_watch: {
      title: 'Binge-Watch Fatigue',
      desc: 'Tired eyes from marathoning shows: Every study card costs +1 extra Energy.',
    },
    debuff_food_coma: {
      title: 'Food Coma',
      desc: 'Heavy drowsiness after a big meal: Task progress gain is reduced by 15%.',
    },
    buff_conscious: {
      title: 'Conscious Focus',
      desc: 'Directed focus (Stress < 3): Understanding gain increases by +15% until end of day.',
    },
    buff_subconscious: {
      title: 'Subconscious Flow',
      desc: 'Total mental clarity (Stress = 0): All Progress and Understanding gains increase by +20% until end of day.',
    },
    buff_temptation_bundling: {
      title: 'Temptation Bundling',
      desc: 'Studying with a favorite treat: Your Joy will not drop when playing study cards that normally drain Joy.',
    },
    buff_135_rule: {
      title: '1-3-5 Rule (2x Rest)',
      desc: 'Well-structured schedule: Your next Quick Rest restores 2x Energy (normal Joy and Stress).',
    },
    buff_time_blocking: {
      title: 'Time Blocking',
      desc: 'Locked focus blocks: Task progress +25% and -1 Energy cost per card, but Quick Rest recovery is reduced by 25%.',
    },
    buff_woop: {
      title: 'WOOP Mental Shield',
      desc: 'Self-control active: Reduces Stress gain by 50% (max +1 Stress per action) until end of day.',
    },
    buff_premortem: {
      title: 'Pre-Mortem Simulation',
      desc: 'Risks anticipated: Halves extra Energy cost from Heavy Mental Burden and cuts Stress gain by 30% on Large/Thesis tasks.',
    },
    buff_feynman: {
      title: 'Feynman Technique',
      desc: 'Deep conceptual clarity: Every study card gains +4 extra Progress.',
    },
    buff_leitner: {
      title: 'Leitner Box System',
      desc: 'Spaced review boxes active: Every study card grants +4 extra Understanding.',
    },
    buff_blurting: {
      title: 'Blurting Method',
      desc: 'Active recall warmed up: Every study card grants +3 extra Understanding.',
    },
    buff_interleaving: {
      title: 'Interleaving Rotation',
      desc: 'Cross-subject agility: Every study card grants +3 Progress and +3 Understanding.',
    },
    buff_mind_mapping: {
      title: 'Mind Mapping',
      desc: 'Visual concept map ready: Every study card grants +3 Progress and +2 Understanding.',
    },
    buff_side_hustle: {
      title: 'Side Hustle Management',
      desc: 'Steady routine: +1 Energy and +1 Joy whenever you attend class or complete a Rest.',
    },
    buff_eisenhower: {
      title: 'Eisenhower Matrix',
      desc: 'Sharp priorities: Cards targeting the most urgent task save 1 Energy and gain +5 Progress.',
    },
    buff_ivy_lee: {
      title: 'Ivy Lee Method',
      desc: 'Top priority locked in: The first card played this phase on your active task gets +8 Progress and +5 Understanding.',
    },
    buff_flow_state: {
      title: 'Flow State',
      desc: 'Deep immersion: Immune to Stress increases and +15% Progress & Understanding until end of day.',
    },
    buff_deep_sleep: {
      title: 'Quality Deep Sleep',
      desc: 'Rested and refreshed: First 2 study cards this morning save 1 Energy and gain +4 Understanding.',
    },
    buff_sleep_clarity: {
      title: 'Clear Mind (Sleep Consolidation)',
      desc: 'Memory consolidated overnight: Today’s study cards grant +2 extra Understanding.',
    },
    buff_novel_reading: {
      title: 'Refreshed Mind (Novel Reading)',
      desc: 'Relaxed imagination: Next study card gains +4 Progress and +4 Understanding.',
    },
    code_blue: {
      title: 'Medical Emergency: CODE BLUE',
      desc: 'Clinical collapse! Energy and Joy locked at 1, Stress +1 per phase. Play Revival immediately.',
    },
    overwhelmed: {
      title: 'Overwhelmed',
      desc: 'Adaptation jammed: Adapt cards locked, Energy Reserve lost, Progress gain reduced by 50%.',
    },
  },
  'en-slang': {
    theZone: {
      title: 'The Zone',
      desc: 'Vibes maxed out (Joy >= 9): Study cards hit +4 Progress and save 1 Stamina (drops if Joy < 9).',
    },
    adrenalineRush: {
      title: 'Adrenaline Rush',
      desc: 'Late-night clutch mode: 2x Progress and no sleepiness tonight, but tomorrow Morning Panic +4 and Stamina 1.',
    },
    calmNoon: {
      title: 'Calm Noon',
      desc: 'Chill afternoon reset: At Night, every study move splashes +6 Progress onto 2 random active tasks.',
    },
    buff_calm_noon: {
      title: 'Calm Noon',
      desc: 'Chill afternoon reset: At Night, every study move splashes +6 Progress onto 2 random active tasks.',
    },
    chronicBurnout: {
      title: 'Chronic Burnout',
      desc: 'Brain totally fried from max Panic. Lasts 3 phases = instant drop out.',
    },
    sleepDebt: {
      title: 'Sleep Debt',
      desc: 'Pulled 3 all-nighters straight: You sleep through and skip 1 Morning phase.',
    },
    taskFreeze: {
      title: 'Task Freeze',
      desc: 'Zero vibes or >3 urgent tasks: Rest Vibes recovery is halved (min +1) until Vibes hit 3.',
    },
    overCapMastery: {
      title: 'Over-Cap Mastery',
      desc: 'Brain Juice at 101%–120%: Locks in A- or A grade (guaranteed A at 120%).',
    },
    in_a_mood: {
      title: 'In A Mood',
      desc: 'Locked-in vibe (Nirmala): +15% Progress and +15% Brain Juice this phase.',
    },
    debuff_doomscrolling: {
      title: 'Doomscrolling',
      desc: 'Stuck on reels: Brain Juice gain drops by 20% while studying.',
    },
    debuff_late_hangout: {
      title: 'Late Hangout Fatigue',
      desc: 'Out too late: Study cards burn 2x Stamina.',
    },
    debuff_binge_watch: {
      title: 'Binge-Watch Fatigue',
      desc: 'Episode marathon hangover: Every study card costs +1 extra Stamina.',
    },
    debuff_food_coma: {
      title: 'Food Coma',
      desc: 'Too full to think: Task progress drops by 15%.',
    },
    buff_conscious: {
      title: 'Conscious Focus',
      desc: 'Locked in (Panic < 3): Brain Juice gain +15% until end of day.',
    },
    buff_subconscious: {
      title: 'Subconscious Flow',
      desc: 'Zero Panic zen: All Progress and Brain Juice gains +20% until end of day.',
    },
    buff_temptation_bundling: {
      title: 'Temptation Bundling',
      desc: 'Snacks + study: Your Vibes won’t drop from cards that normally drain Vibes.',
    },
    buff_135_rule: {
      title: '1-3-5 Rule (2x Rest)',
      desc: 'Clean schedule: Next Chill Out restores 2x Stamina (normal Vibes & Panic).',
    },
    buff_time_blocking: {
      title: 'Time Blocking',
      desc: 'Focus blocks locked: +25% Progress and -1 Stamina cost per card, but Chill Out heals 25% less.',
    },
    buff_woop: {
      title: 'WOOP Mental Shield',
      desc: 'Anti-tilt shield: Cuts Panic gain by 50% (max +1 Panic per move) until end of day.',
    },
    buff_premortem: {
      title: 'Pre-Mortem Simulation',
      desc: 'Prepared for chaos: Halves extra Stamina cost from Heavy Burden and cuts Panic gain 30% on Big/Thesis tasks.',
    },
    buff_feynman: {
      title: 'Feynman Technique',
      desc: 'Crystal-clear concepts: Every study card gets +4 extra Progress.',
    },
    buff_leitner: {
      title: 'Leitner Box System',
      desc: 'Flashcard flow: Every study card gets +4 extra Brain Juice.',
    },
    buff_blurting: {
      title: 'Blurting Method',
      desc: 'Memory warmed up: Every study card gets +3 extra Brain Juice.',
    },
    buff_interleaving: {
      title: 'Interleaving Rotation',
      desc: 'Switching lanes cleanly: Every study card gets +3 Progress and +3 Brain Juice.',
    },
    buff_mind_mapping: {
      title: 'Mind Mapping',
      desc: 'Big-picture map ready: Every study card gets +3 Progress and +2 Brain Juice.',
    },
    buff_side_hustle: {
      title: 'Side Hustle Management',
      desc: 'Smooth routine: +1 Stamina and +1 Vibes on every class or Chill Out.',
    },
    buff_eisenhower: {
      title: 'Eisenhower Matrix',
      desc: 'Priority sniping: Cards on your most urgent task save 1 Stamina and gain +5 Progress.',
    },
    buff_ivy_lee: {
      title: 'Ivy Lee Method',
      desc: 'First-thing-first buff: First card played this phase gets +8 Progress and +5 Brain Juice.',
    },
    buff_flow_state: {
      title: 'Flow State',
      desc: 'Untouchable zone: Immune to Panic spikes and +15% Progress & Brain Juice until end of day.',
    },
    buff_deep_sleep: {
      title: 'Quality Deep Sleep',
      desc: 'Actually slept well: First 2 study cards this morning save 1 Stamina and get +4 Brain Juice.',
    },
    buff_sleep_clarity: {
      title: 'Clear Mind',
      desc: 'Overnight brain sync: Today’s study cards grant +2 extra Brain Juice.',
    },
    buff_novel_reading: {
      title: 'Refreshed Mind',
      desc: 'Story-recharged: Next study card gets +4 Progress and +4 Brain Juice.',
    },
    code_blue: {
      title: 'Medical Emergency: CODE BLUE',
      desc: 'Clinical crash! Stamina & Vibes locked at 1, Panic +1 per phase. Play Revival ASAP.',
    },
    overwhelmed: {
      title: 'Overwhelmed',
      desc: 'System overloaded: Adapt cards locked, Energy Reserve wiped, Progress -50%.',
    },
  },
  zh: {
    theZone: {
      title: '心流状态 (The Zone)',
      desc: '士气高涨（愉悦 >= 9）：每张学习卡额外 +4 进度且省 1 体力（愉悦低于 9 时解除）。',
    },
    adrenalineRush: {
      title: '肾上腺素飙升',
      desc: '深夜赶工：今晚进度翻倍且不犯困，但明早压力 +4 且体力仅剩 1。',
    },
    calmNoon: {
      title: '宁静午后',
      desc: '午后舒缓小憩：进入夜晚阶段后，每次学习行动自动为 2 个随机进行中任务 +6 进度。',
    },
    buff_calm_noon: {
      title: '宁静午后',
      desc: '午后舒缓小憩：进入夜晚阶段后，每次学习行动自动为 2 个随机进行中任务 +6 进度。',
    },
    chronicBurnout: {
      title: '深度倦怠',
      desc: '长期高压导致身心透支。连续持续 3 个阶段将彻底崩溃退学。',
    },
    sleepDebt: {
      title: '睡眠债',
      desc: '连续熬夜 3 晚：自动睡过头并跳过 1 个早晨阶段。',
    },
    taskFreeze: {
      title: '任务僵局',
      desc: '愉悦归零或积压过多：休息恢复愉悦减半（最少 +1），直到愉悦回到 3。',
    },
    overCapMastery: {
      title: '超纲精通',
      desc: '课程理解度突破 101%–120%：保底 A- 或 A（120% 必得 A）。',
    },
    in_a_mood: {
      title: '状态极佳',
      desc: '灵感在线（Nirmala）：本阶段进度 +15%，理解度 +15%。',
    },
    debuff_doomscrolling: {
      title: '刷屏分心',
      desc: '被短视频/动态分散注意力：学习时理解度获取降低 20%。',
    },
    debuff_late_hangout: {
      title: '熬夜聚会疲劳',
      desc: '晚归缺觉：学习卡消耗的体力翻倍。',
    },
    debuff_binge_watch: {
      title: '追剧疲劳',
      desc: '连夜追剧用眼过度：每张学习卡额外消耗 1 体力。',
    },
    debuff_food_coma: {
      title: '饭气攻心',
      desc: '吃太饱犯困：任务进度获取降低 15%。',
    },
    buff_conscious: {
      title: '清醒专注',
      desc: '定向专注（压力 < 3）：今日结束前学习理解度提升 +15%。',
    },
    buff_subconscious: {
      title: '潜意识心流',
      desc: '零压澄明（压力 = 0）：今日结束前所有进度与理解度获取 +20%。',
    },
    buff_temptation_bundling: {
      title: '诱惑捆绑',
      desc: '边享乐边学习：打出消耗愉悦的学习卡时，愉悦不会下降。',
    },
    buff_135_rule: {
      title: '1-3-5 法则（休息翻倍）',
      desc: '日程井然有序：下次快速休息恢复 2 倍体力（愉悦与压力不变）。',
    },
    buff_time_blocking: {
      title: '时间块锁定',
      desc: '专注时段锁定：进度 +25% 且每卡省 1 体力，但休息恢复量减少 25%。',
    },
    buff_woop: {
      title: 'WOOP 心理护盾',
      desc: '自我调节生效：今日结束前压力增幅减半（每次行动最多 +1 压力）。',
    },
    buff_premortem: {
      title: '事前验尸预演',
      desc: '风险已预案：高心理负荷的额外体力消耗减半，大作业/毕业论文压力增幅降 30%。',
    },
    buff_feynman: {
      title: '费曼学习法',
      desc: '概念透彻：每张学习卡额外 +4 进度。',
    },
    buff_leitner: {
      title: '莱特纳箱记忆',
      desc: '间隔复习生效：每张学习卡额外 +4 理解度。',
    },
    buff_blurting: {
      title: '默写回忆法',
      desc: '主动回忆预热：每张学习卡额外 +3 理解度。',
    },
    buff_interleaving: {
      title: '交错轮换',
      desc: '跨科切换敏捷：每张学习卡 +3 进度且 +3 理解度。',
    },
    buff_mind_mapping: {
      title: '思维导图',
      desc: '知识网络成型：每张学习卡 +3 进度且 +2 理解度。',
    },
    buff_side_hustle: {
      title: '副业节奏管理',
      desc: '作息稳定：每次上课或休息后 +1 体力与 +1 愉悦。',
    },
    buff_eisenhower: {
      title: '艾森豪威尔矩阵',
      desc: '优先级精准：针对最紧急任务的卡牌省 1 体力并额外 +5 进度。',
    },
    buff_ivy_lee: {
      title: '艾维·李六步法',
      desc: '首要任务锁定：本阶段打出的首张学习卡额外 +8 进度与 +5 理解度。',
    },
    buff_flow_state: {
      title: 'Flow State（心流）',
      desc: '深度沉浸：今日结束前免疫压力上升，且进度与理解度 +15%。',
    },
    buff_deep_sleep: {
      title: '优质深睡',
      desc: '精力充沛：今早头 2 张学习卡省 1 体力且额外 +4 理解度。',
    },
    buff_sleep_clarity: {
      title: '思维清明（睡眠巩固）',
      desc: '记忆夜间巩固：今日学习卡额外 +2 理解度。',
    },
    buff_novel_reading: {
      title: '精神焕新（阅读小说）',
      desc: '想象力放松：下一张学习卡 +4 进度与 +4 理解度。',
    },
    code_blue: {
      title: '医疗急救：CODE BLUE',
      desc: '临床崩溃警报！体力与愉悦锁定为 1，每阶段压力 +1。请立即打出 Revival！',
    },
    overwhelmed: {
      title: '过载崩溃 (Overwhelmed)',
      desc: '适应系统卡死：Adapt 卡牌锁定，储备能量清零，进度获取减半。',
    },
  },
  ja: {
    theZone: {
      title: 'ザ・ゾーン',
      desc: '絶好調（メンタル >= 9）：学習カードごとに進捗 +4、体力消費 -1（メンタルが 9 未満になると解除）。',
    },
    adrenalineRush: {
      title: 'アドレナリン・ラッシュ',
      desc: '深夜の追い込み：今夜は課題進捗 2 倍＆眠気無効。ただし翌朝ストレス +4、体力は 1 になる。',
    },
    calmNoon: {
      title: '穏やかな午後',
      desc: '昼下がりの小休止：夜フェーズに入ると、学習するたびにランダムな進行中課題 2 つへ進捗 +6。',
    },
    buff_calm_noon: {
      title: '穏やかな午後',
      desc: '昼下がりの小休止：夜フェーズに入ると、学習するたびにランダムな進行中課題 2 つへ進捗 +6。',
    },
    chronicBurnout: {
      title: '慢性バーンアウト',
      desc: '過度なストレスで心身が限界。3 フェーズ連続で放置すると燃え尽きて中退になる。',
    },
    sleepDebt: {
      title: '睡眠負債',
      desc: '3 夜連続の徹夜：寝過ごしてしまい、朝フェーズを 1 回スキップする。',
    },
    taskFreeze: {
      title: 'タスク・フリーズ',
      desc: 'メンタル枯渇や課題過多：メンタルが 3 に戻るまで、休憩でのメンタル回復が半減（最低 +1）。',
    },
    overCapMastery: {
      title: '発展的完全習得',
      desc: '講義の理解度が 101%–120% に到達：A- 以上の成績が確定（120% で A 確定）。',
    },
    in_a_mood: {
      title: 'イン・ア・ムード',
      desc: '抜群の集中状態（Nirmala）：このフェーズの進捗 +15%、理解度 +15%。',
    },
    debuff_doomscrolling: {
      title: 'ドゥームスクロール',
      desc: 'SNS が気になって集中できない：学習時の理解度獲得が 20% 減少。',
    },
    debuff_late_hangout: {
      title: '夜更かし疲れ',
      desc: '遅くまでの遊びで寝不足：学習カードの体力消費が 2 倍になる。',
    },
    debuff_binge_watch: {
      title: '一気見疲れ',
      desc: '動画イッキ見で目が重い：すべての学習カードの体力消費 +1。',
    },
    debuff_food_coma: {
      title: '満腹眠気',
      desc: '食べ過ぎによる強い眠気：課題進捗の獲得が 15% 減少。',
    },
    buff_conscious: {
      title: 'コンシャス集中',
      desc: '落ち着いた集中（ストレス < 3）：今日終了まで理解度獲得 +15%。',
    },
    buff_subconscious: {
      title: 'サブコンシャス・フロー',
      desc: '完全な明晰状態（ストレス = 0）：今日終了まで進捗・理解度の獲得が +20%。',
    },
    buff_temptation_bundling: {
      title: 'テンプテーション・バンドリング',
      desc: 'お楽しみとセット学習：メンタルを消費する学習カードを使ってもメンタルが減らない。',
    },
    buff_135_rule: {
      title: '1-3-5 の法則（休息2倍）',
      desc: '整ったスケジュール：次の小休止で体力が 2 倍回復（メンタル・ストレスは通常通り）。',
    },
    buff_time_blocking: {
      title: 'タイムブロッキング',
      desc: '集中ブロック固定：進捗 +25%＆カードの体力消費 -1。ただし小休止の回復量が 25% 減少。',
    },
    buff_woop: {
      title: 'WOOP メンタルシールド',
      desc: '自己制御が発動：今日終了までストレス増加を 50% 軽減（1 行動あたり最大 +1）。',
    },
    buff_premortem: {
      title: 'プレモータム・シミュレーション',
      desc: 'リスク対策済み：頭脳負担の追加体力コストを半減し、大課題・卒論のストレス増加を 30% 軽減。',
    },
    buff_feynman: {
      title: 'ファインマン・テクニック',
      desc: '本質を言語化：すべての学習カードに進捗 +4。',
    },
    buff_leitner: {
      title: 'ライトナー・システム',
      desc: '間隔反復が機能：すべての学習カードに理解度 +4。',
    },
    buff_blurting: {
      title: 'ブラーティング法',
      desc: '想起テストでウォームアップ：すべての学習カードに理解度 +3。',
    },
    buff_interleaving: {
      title: 'インターリービング切替',
      desc: '科目ローテーション：すべての学習カードに進捗 +3、理解度 +3。',
    },
    buff_mind_mapping: {
      title: 'マインドマップ',
      desc: '全体像が整理済み：すべての学習カードに進捗 +3、理解度 +2。',
    },
    buff_side_hustle: {
      title: 'バイト両立リズム',
      desc: '安定した生活リズム：授業出席や休憩ごとに体力 +1、メンタル +1。',
    },
    buff_eisenhower: {
      title: 'アイゼンハワー・マトリクス',
      desc: '優先度明確：最も締切が近い課題へのカードは体力消費 -1、進捗 +5。',
    },
    buff_ivy_lee: {
      title: 'アイビー・リー・メソッド',
      desc: '最優先事項に集中：このフェーズ最初の学習カードは進捗 +8、理解度 +5。',
    },
    buff_flow_state: {
      title: 'フロー状態',
      desc: '深い没入：今日終了までストレス上昇を無効化し、進捗・理解度 +15%。',
    },
    buff_deep_sleep: {
      title: '質の高い熟睡',
      desc: 'すっきり起床：今朝の最初の学習カード 2 枚は体力消費 -1、理解度 +4。',
    },
    buff_sleep_clarity: {
      title: '明晰な頭脳（睡眠固定）',
      desc: '夜間の記憶定着：今日の学習カードの理解度 +2。',
    },
    buff_novel_reading: {
      title: 'リフレッシュ（読書効果）',
      desc: '物語でリフレッシュ：次の学習カードの進捗 +4、理解度 +4。',
    },
    code_blue: {
      title: '緊急事態：CODE BLUE',
      desc: '臨床的限界！体力とメンタルが 1 に固定され、毎フェーズストレス +1。すぐに Revival を使用せよ。',
    },
    overwhelmed: {
      title: '過負荷 (Overwhelmed)',
      desc: '適応システム停止：Adapt カードがロックされ、予備エネルギー消滅、進捗獲得 -50%。',
    },
  },
  'es-MX': {
    theZone: {
      title: 'En la Zona',
      desc: 'Ánimo al máximo (Alegría >= 9): Cada carta de estudio da +4 Progreso y ahorra 1 Energía (termina si baja de 9).',
    },
    adrenalineRush: {
      title: 'Subidón de Adrenalina',
      desc: 'Maratón nocturno: Doble Progreso sin sueño esta noche, pero mañana en la Mañana Estrés +4 y Energía en 1.',
    },
    calmNoon: {
      title: 'Tarde Tranquila',
      desc: 'Descanso reparador: En la Noche, cada acción de estudio suma +6 Progreso a 2 tareas activas al azar.',
    },
    buff_calm_noon: {
      title: 'Tarde Tranquila',
      desc: 'Descanso reparador: En la Noche, cada acción de estudio suma +6 Progreso a 2 tareas activas al azar.',
    },
    chronicBurnout: {
      title: 'Burnout Crónico',
      desc: 'Mente y energía agotadas por estrés extremo. Si dura 3 fases seguidas, colapsas y repruebas.',
    },
    sleepDebt: {
      title: 'Deuda de Sueño',
      desc: '3 desveladas seguidas: Te quedas dormido y pierdes 1 fase de Mañana.',
    },
    taskFreeze: {
      title: 'Bloqueo de Tareas',
      desc: 'Mente saturada: La recuperación de Alegría al descansar se reduce a la mitad (mín. +1) hasta llegar a 3.',
    },
    overCapMastery: {
      title: 'Dominio Profundo',
      desc: 'Comprensión al 101%–120%: Garantiza calificación A- o A (A segura en 120%).',
    },
    in_a_mood: {
      title: 'Con Todo el Flow',
      desc: 'Inspiración activa (Nirmala): +15% Progreso y +15% Comprensión en esta fase.',
    },
    debuff_doomscrolling: {
      title: 'Doomscrolling',
      desc: 'Distraído en redes: La ganancia de Comprensión al estudiar baja un 20%.',
    },
    debuff_late_hangout: {
      title: 'Cruda de Desvelo',
      desc: 'Falta de sueño por salir tarde: Las cartas de estudio gastan el doble de Energía.',
    },
    debuff_binge_watch: {
      title: 'Fatiga de Maratón',
      desc: 'Ojos cansados por maratonear series: Cada carta de estudio cuesta +1 Energía extra.',
    },
    debuff_food_coma: {
      title: 'Mal del Puerco',
      desc: 'Sueño pesado tras comer mucho: El progreso de tareas baja un 15%.',
    },
    buff_conscious: {
      title: 'Enfoque Consciente',
      desc: 'Enfoque dirigido (Estrés < 3): La Comprensión sube +15% hasta fin del día.',
    },
    buff_subconscious: {
      title: 'Flujo Subconsciente',
      desc: 'Claridad total (Estrés = 0): Todo el Progreso y Comprensión suben +20% hasta fin del día.',
    },
    buff_temptation_bundling: {
      title: 'Empaquetado de Gustos',
      desc: 'Estudiando con gusto: Tu Alegría no bajará al usar cartas que normalmente la consumen.',
    },
    buff_135_rule: {
      title: 'Regla 1-3-5 (Descanso 2x)',
      desc: 'Horario ordenado: Tu próximo Descanso Rápido recupera 2x Energía.',
    },
    buff_time_blocking: {
      title: 'Bloques de Tiempo',
      desc: 'Bloques fijos: +25% Progreso y -1 costo de Energía por carta, pero Descanso Rápido cura 25% menos.',
    },
    buff_woop: {
      title: 'Escudo Mental WOOP',
      desc: 'Autocontrol activo: Reduce la subida de Estrés a la mitad (máx. +1 por acción) hasta fin del día.',
    },
    buff_premortem: {
      title: 'Simulación Pre-Mortem',
      desc: 'Riesgos previstos: Reduce a la mitad el costo extra por Carga Mental y baja 30% el Estrés en tareas Grandes/Tesis.',
    },
    buff_feynman: {
      title: 'Técnica Feynman',
      desc: 'Conceptos claros: Cada carta de estudio da +4 Progreso extra.',
    },
    buff_leitner: {
      title: 'Sistema Leitner',
      desc: 'Repaso espaciado activo: Cada carta de estudio da +4 Comprensión extra.',
    },
    buff_blurting: {
      title: 'Método Blurting',
      desc: 'Memoria activa: Cada carta de estudio da +3 Comprensión extra.',
    },
    buff_interleaving: {
      title: 'Rotación Interleaving',
      desc: 'Agilidad entre materias: Cada carta de estudio da +3 Progreso y +3 Comprensión.',
    },
    buff_mind_mapping: {
      title: 'Mapas Mentales',
      desc: 'Mapa visual listo: Cada carta de estudio da +3 Progreso y +2 Comprensión.',
    },
    buff_side_hustle: {
      title: 'Control de Chamba',
      desc: 'Rutina estable: +1 Energía y +1 Alegría cada vez que vas a clase o descansas.',
    },
    buff_eisenhower: {
      title: 'Matriz de Eisenhower',
      desc: 'Prioridad clara: Cartas en la tarea más urgente ahorran 1 Energía y dan +5 Progreso.',
    },
    buff_ivy_lee: {
      title: 'Método Ivy Lee',
      desc: 'Prioridad #1 fija: La primera carta de esta fase da +8 Progreso y +5 Comprensión.',
    },
    buff_flow_state: {
      title: 'Estado de Flujo',
      desc: 'Inmersión total: Inmune a subidas de Estrés y +15% Progreso y Comprensión hasta fin del día.',
    },
    buff_deep_sleep: {
      title: 'Sueño Reparador',
      desc: 'Bien descansado: Las primeras 2 cartas esta mañana ahorran 1 Energía y dan +4 Comprensión.',
    },
    buff_sleep_clarity: {
      title: 'Mente Clara',
      desc: 'Memoria consolidada: Las cartas de hoy dan +2 Comprensión extra.',
    },
    buff_novel_reading: {
      title: 'Mente Fresca',
      desc: 'Imaginación relajada: La siguiente carta de estudio da +4 Progreso y +4 Comprensión.',
    },
    code_blue: {
      title: 'Emergencia Médica: CODE BLUE',
      desc: '¡Colapso clínico! Energía y Alegría fijas en 1, Estrés +1 por fase. Juega Revival ya.',
    },
    overwhelmed: {
      title: 'Saturado (Overwhelmed)',
      desc: 'Adaptación trabada: Cartas Adapt bloqueadas, Reserva perdida, Progreso -50%.',
    },
  },
};
