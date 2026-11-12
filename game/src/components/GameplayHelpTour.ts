// src/components/GameplayHelpTour.ts - On-Demand In-Game Button Help Tour [H] & Comprehensive Interactive Tutorial Steps
import { driver, type Driver, type DriveStep } from 'driver.js';
import 'driver.js/dist/driver.css';
import { soundManager } from './AudioPlayer';
import type { LocaleId } from '../data/locales/types';
import { getActiveLocale } from '../engine/i18n';

export type TutorialModalView = 'NONE' | 'CHAR_MODAL' | 'LECTURE_PREVIEW' | 'DOSSIER';

export interface InteractiveTutorialStepDef {
  element: string;
  modalView: TutorialModalView;
  title: string;
  description: string;
  side: 'top' | 'bottom' | 'left' | 'right';
  align: 'start' | 'center' | 'end';
}

/**
 * 4-Step Intuitive Interactive Tutorial Walkthrough (Launched from Main Menu)
 * Ringkas, visual, dan padat untuk pengguna usia 14–25 tahun non-gamer:
 * 1. Meja Tugas, 2. Kartu Belajar, 3. Vitalitas, 4. Tombol Kopi Istirahat.
 */
export const INTERACTIVE_TUTORIAL_STEPS: InteractiveTutorialStepDef[] = [
  {
    element: '#tutorial-pin-slots',
    modalView: 'NONE',
    title: '1. Ini Meja Tugasmu (Target Kuliah)',
    description:
      '<strong>Pilih Tugas yang Ingin Dikerjakan</strong><br>• Klik salah satu tugas di mejamu untuk menjadikannya sasaran belajar aktif.<br>• Bar atas adalah Pemahaman Kuliah, bar bawah adalah Progres Tugas (0–100%).',
    side: 'bottom',
    align: 'start',
  },
  {
    element: '#tutorial-hand-cards',
    modalView: 'NONE',
    title: '2. Ini Kartu Belajarmu (Alat Nugas)',
    description:
      '<strong>Pilih Cara Belajarmu Setiap Waktu</strong><br>• Di setiap babak kamu menarik 3 kartu teknik belajar dari catatanmu.<br>• Klik kartu untuk melihat efeknya dan mengarahkannya ke tugas target mejamu.',
    side: 'top',
    align: 'center',
  },
  {
    element: '#tutorial-vitals',
    modalView: 'NONE',
    title: '3. Jaga Energi, Joy, & Stresmu',
    description:
      '<strong>Pantau Kondisi Vitalitas Mahasiswa</strong><br>• <strong>Energi:</strong> Bahan bakar nugas (jangan sampai 0⚡).<br>• <strong>Joy:</strong> Semangat belajar (jangan biarkan 0 selama 4 babak berturut-turut).<br>• <strong>Stres:</strong> Beban pikiran (jangan biarkan 10 selama 3 babak berturut-turut).',
    side: 'bottom',
    align: 'center',
  },
  {
    element: '#tutorial-rest-button',
    modalView: 'NONE',
    title: '4. Gunakan Tombol Kopi untuk Istirahat',
    description:
      '<strong>Pulihkan Stamina & Redakan Stres</strong><br>• Saat kehabisan energi atau stres meninggi, tekan tombol cangkir Kopi untuk istirahat (+3⚡, -2 Stres).<br>• Setelah itu, tekan tombol Jalankan Aksi di tengah!',
    side: 'top',
    align: 'center',
  },
];

export function getInteractiveTutorialSteps(locale: LocaleId = getActiveLocale()): InteractiveTutorialStepDef[] {
  const isEn = locale === 'en' || locale === 'en-slang';
  const isZh = locale === 'zh';
  const isJa = locale === 'ja';
  const isEs = locale === 'es-MX';

  return [
    {
      element: '#tutorial-pin-slots',
      modalView: 'NONE',
      title: isZh ? '1. 这是你的任务桌面（学业目标）' :
             isJa ? '1. あなたの課題デスク（学習目標）' :
             isEs ? '1. Tu Escritorio de Tareas (Metas del Semestre)' :
             isEn ? '1. Active Task Docket (Study Targets)' :
             '1. Ini Meja Tugasmu (Target Kuliah)',
      description: isZh ? '<strong>选择要攻克的任务目标</strong><br>• 点击桌面上的任意一份作业将其设为当前学习目标。<br>• 上方绿条为课程理解度，下方蓝条为作业完成进度 (0–100%)。' :
                   isJa ? '<strong>取り組む課題を選択</strong><br>• 机の上の課題をクリックしてアクティブな学習対象に設定。<br>• 上の緑バーは講義理解度、下の青バーは課題の進捗率 (0〜100%) です。' :
                   isEs ? '<strong>Elige la tarea a trabajar</strong><br>• Toca una tarea en tu escritorio para enfocar tus cartas en ella.<br>• Barra superior: Comprensión. Barra inferior: Avance de tarea (0–100%).' :
                   isEn ? '<strong>Target Your Homework</strong><br>• Click an assignment on your desk to set it as active focus.<br>• Top bar is Course Understanding, bottom bar is Task Progress (0–100%).' :
                   '<strong>Pilih Tugas yang Ingin Dikerjakan</strong><br>• Klik salah satu tugas di mejamu untuk menjadikannya sasaran belajar aktif.<br>• Bar atas adalah Pemahaman Kuliah, bar bawah adalah Progres Tugas (0–100%).',
      side: 'bottom',
      align: 'start',
    },
    {
      element: '#tutorial-hand-cards',
      modalView: 'NONE',
      title: isZh ? '2. 这是你的学习手牌（解题工具）' :
             isJa ? '2. 学習カード（課題を解く道具）' :
             isEs ? '2. Tus Cartas de Estudio (Tus Herramientas)' :
             isEn ? '2. Hand Study Cards (Homework Tools)' :
             '2. Ini Kartu Belajarmu (Alat Nugas)',
      description: isZh ? '<strong>制定每一回合的学习策略</strong><br>• 每个时段你将从笔记牌库中抽取3张学习技巧卡。<br>• 点击卡牌查看具体效果，并将其施加至目标任务。' :
                   isJa ? '<strong>ターンごとの学習法を選択</strong><br>• 毎フェーズ、ノートから3枚の学習テクニックカードを引きます。<br>• カードをクリックして効果を確認し、目標課題にプレイしましょう。' :
                   isEs ? '<strong>Decide tu estrategia de estudio</strong><br>• En cada turno robas 3 cartas de técnicas de tus apuntes.<br>• Toca una carta para ver sus efectos y jugarla sobre tu tarea.' :
                   isEn ? '<strong>Choose Your Study Strategy</strong><br>• Each turn you draw 3 technique cards from your notes.<br>• Click a card to inspect its stats and direct it toward your active task.' :
                   '<strong>Pilih Cara Belajarmu Setiap Waktu</strong><br>• Di setiap babak kamu menarik 3 kartu teknik belajar dari catatanmu.<br>• Klik kartu untuk melihat efeknya dan mengarahkannya ke tugas target mejamu.',
      side: 'top',
      align: 'center',
    },
    {
      element: '#tutorial-vitals',
      modalView: 'NONE',
      title: isZh ? '3. 维持精力、愉悦与压力平衡' :
             isJa ? '3. 体力・やる気・ストレスのバランス管理' :
             isEs ? '3. Cuida tu Energía, Alegría y Estrés' :
             isEn ? '3. Balance Energy, Joy, & Stress' :
             '3. Jaga Energi, Joy, & Stresmu',
      description: isZh ? '<strong>密切监控大学生的三项核心生命体征</strong><br>• <strong>精力 (0–10):</strong> 做作业的体能储备（严禁降至0⚡）。<br>• <strong>愉悦 (0–10):</strong> 学习心态与士气（连续4回合为0将直接退学）。<br>• <strong>压力 (0–10):</strong> 精神超载负荷（连续3回合为10将过劳倒下）。' :
                   isJa ? '<strong>学生生活の3大バイタルを管理</strong><br>• <strong>エネルギー:</strong> 課題をこなす体力（0⚡にならないよう注意）。<br>• <strong>やる気 (Joy):</strong> 学習意欲（4ターン連続で0になると退学）。<br>• <strong>ストレス:</strong> 精神負荷（10のまま3ターン経過すると過労で倒れます）。' :
                   isEs ? '<strong>Monitorea los 3 signos vitales universitarios</strong><br>• <strong>Energía:</strong> Tu pila para hacer tareas (¡que no llegue a 0⚡!).<br>• <strong>Alegría (Joy):</strong> Moral de estudio (4 turnos en 0 y tiras la toalla).<br>• <strong>Estrés:</strong> Carga mental (3 turnos en 10 y colapsas al hospital).' :
                   isEn ? '<strong>Monitor Your 3 Core Student Vitals</strong><br>• <strong>Energy:</strong> Homework stamina (never let it drop to 0⚡).<br>• <strong>Joy:</strong> Study morale (0 for 4 consecutive turns causes dropout).<br>• <strong>Stress:</strong> Panic load (10 for 3 consecutive turns causes collapse).' :
                   '<strong>Pantau Kondisi Vitalitas Mahasiswa</strong><br>• <strong>Energi:</strong> Bahan bakar nugas (jangan sampai 0⚡).<br>• <strong>Joy:</strong> Semangat belajar (jangan biarkan 0 selama 4 babak berturut-turut).<br>• <strong>Stres:</strong> Beban pikiran (jangan biarkan 10 selama 3 babak berturut-turut).',
      side: 'bottom',
      align: 'center',
    },
    {
      element: '#tutorial-rest-button',
      modalView: 'NONE',
      title: isZh ? '4. 使用咖啡按钮小憩回血' :
             isJa ? '4. コーヒーボタンで休息' :
             isEs ? '4. Usa la Taza de Café para Descansar' :
             isEn ? '4. Use the Coffee Button to Rest' :
             '4. Gunakan Tombol Kopi untuk Istirahat',
      description: isZh ? '<strong>恢复体能并平复紧张神经</strong><br>• 当精力不足或压力攀升时，轻触咖啡按钮进行休息 (+3⚡, -2压力)。<br>• 随后点击正中央的“执行行动”推进学期钟表！' :
                   isJa ? '<strong>スタミナ回復＆ストレス緩和</strong><br>• 体力不足やストレス増加時は、コーヒーカップを押して休息 (+3⚡, -2ストレス)。<br>• その後、中央の「アクション実行」を押して時間を進めましょう！' :
                   isEs ? '<strong>Recupera pila y calma los nervios</strong><br>• Cuando andes sin energía o con mucho estrés, pícale a la taza de Café (+3⚡, -2 Estrés).<br>• ¡Luego presiona el botón central de Ejecutar para avanzar el reloj!' :
                   isEn ? '<strong>Recover Stamina & Cool Stress</strong><br>• When low on energy or stress spikes, press the Coffee cup to rest (+3⚡, -2 Stress).<br>• Then hit the Execute button in the center to advance the clock!' :
                   '<strong>Pulihkan Stamina & Redakan Stres</strong><br>• Saat kehabisan energi atau stres meninggi, tekan tombol cangkir Kopi untuk istirahat (+3⚡, -2 Stres).<br>• Setelah itu, tekan tombol Jalankan Aksi di tengah!',
      side: 'top',
      align: 'center',
    },
  ];
}

export function getInteractiveTutorialLabels(locale: LocaleId = getActiveLocale()) {
  switch (locale) {
    case 'zh':
      return { next: '下一步 ▶', prev: '◀ 上一步', done: '开始实训！⚡', progress: '第 {{current}} 步 / 共 {{total}} 步' };
    case 'ja':
      return { next: '次へ ▶', prev: '◀ 戻る', done: '実践スタート！⚡', progress: 'ステップ {{current}} / {{total}}' };
    case 'es-MX':
      return { next: 'Siguiente ▶', prev: '◀ Atrás', done: '¡A Practicar! ⚡', progress: 'Paso {{current}} de {{total}}' };
    case 'en':
    case 'en-slang':
      return { next: 'Next ▶', prev: '◀ Back', done: 'Start Practice! ⚡', progress: 'Step {{current}} of {{total}}' };
    default:
      return { next: 'Lanjut ▶', prev: '◀ Kembali', done: 'Mulai Praktik! ⚡', progress: 'Tahap {{current}} dari {{total}}' };
  }
}

const LOCALIZED_TOUR_STEPS: Record<LocaleId, {
  steps: Array<{ title: string; desc: string }>;
  nextBtn: string;
  prevBtn: string;
  doneBtn: string;
  progressText: string;
}> = {
  id: {
    nextBtn: 'Lanjut ▶',
    prevBtn: '◀ Kembali',
    doneBtn: 'Mengerti! 👍',
    progressText: '{{current}} dari {{total}}',
    steps: [
      {
        title: '1. Vitalitas & Beban Pikiran',
        desc: '<strong>Pantau 4 Indikator Utama Mahasiswa:</strong><br>• <strong>Energi (0–10):</strong> Stamina nugas. Pulih lewat tidur malam atau tombol Kopi.<br>• <strong>Joy (0–10):</strong> Semangat kuliah. Jangan biarkan 0 selama 4 babak berturut-turut agar tidak menyerah kuliah!<br>• <strong>Stres (0–10):</strong> Beban pikiran. Jangan biarkan 10 selama 3 babak berturut-turut agar tubuh tidak tumbang!<br>• <strong>Beban Mental (Maks Aman: 6):</strong> Akumulasi tugas aktif. Jika &gt;6, pemakaian kartu boros energi.',
      },
      {
        title: '2. Papan Tugas Kuliah (Sasaran Nugas)',
        desc: '<strong>Pilih Tugas yang Ingin Dikerjakan:</strong><br>• Klik salah satu tugas di papan ini untuk menjadikannya sasaran aksi belajarmu.<br>• <strong>Bar Hijau (Atas):</strong> Poin Pemahaman Matkul (penentu nilai akhir A–E &amp; pengali efisiensi).<br>• <strong>Bar Biru (Bawah):</strong> Progres Pengerjaan tugas (0–100%). Kumpulkan jika sudah selesai!<br>• Klik <strong>+ AMBIL TUGAS</strong> untuk menambah tugas dari Laci [Tab].',
      },
      {
        title: '3. Kartu Belajar & Tombol Aksi',
        desc: '<strong>Tentukan Aksimu di Setiap Babak:</strong><br>• <strong>3 Kartu Belajar:</strong> Sentuh kartu untuk melihat efeknya dan mengarahkannya ke tugas target.<br>• <strong>Cari Ide Lain [R]:</strong> Acak ulang 3 kartu jika kurang cocok (kuota 2x per hari).<br>• <strong>Tombol Kopi [Istirahat]:</strong> Pulihkan +3 Energi &amp; redakan -2 Stres tanpa kartu.<br>• <strong>Tombol Tengah [Jalankan Aksi]:</strong> Tekan untuk mengeksekusi pilihanmu dan memajukan waktu.',
      },
      {
        title: '4. Dokumen & Kontrol Samping',
        desc: '<strong>Akses Cepat Lembar Akademik &amp; Menu:</strong><br>• <strong>LACI [Tab]:</strong> Lembar nilai matkul, daftar tugas, &amp; ambil tugas ke meja.<br>• <strong>KARTU [D]:</strong> Tinjau isi catatan belajar &amp; ensiklopedia teknik dunia nyata.<br>• <strong>CATATAN [L]:</strong> Riwayat aktivitas belajar semester ini.<br>• <strong>BANTUAN [H]:</strong> Putar ulang panduan cepat 4 langkah ini.<br>• <strong>JEDA [Esc]:</strong> Pengaturan audio, panduan, atau keluar ke menu utama.',
      },
    ],
  },
  en: {
    nextBtn: 'Next ▶',
    prevBtn: '◀ Back',
    doneBtn: 'Got It! 👍',
    progressText: '{{current}} of {{total}}',
    steps: [
      {
        title: '1. Vitality & Mental Burden',
        desc: '<strong>Monitor 4 Core Student Vitals:</strong><br>• <strong>Energy (0–10):</strong> Homework stamina. Restores overnight or via Coffee.<br>• <strong>Joy (0–10):</strong> Study morale. Don’t let it hit 0 for 4 consecutive turns or you’ll give up!<br>• <strong>Stress (0–10):</strong> Panic load. Don’t let it stay at 10 for 3 consecutive turns or you’ll collapse!<br>• <strong>Mental Burden (Safe Max: 6):</strong> Active tasks sum. Above 6, cards cost extra energy.',
      },
      {
        title: '2. Active Assignments Board',
        desc: '<strong>Target Your Homework:</strong><br>• Click an assignment on this docket to focus your study cards on it.<br>• <strong>Top Bar (Green):</strong> Course Understanding (determines grade A–E &amp; speed multiplier).<br>• <strong>Bottom Bar (Blue):</strong> Task Progress (0–100%). Submit when complete!<br>• Click <strong>+ PIN TASK</strong> to pull more assignments from Drawer [Tab].',
      },
      {
        title: '3. Study Cards & Execution',
        desc: '<strong>Choose Your Strat Each Turn:</strong><br>• <strong>3 Hand Cards:</strong> Hover or touch a card to inspect its stats and play it.<br>• <strong>Reroll [R]:</strong> Redraw 3 cards if needed (2 charges per day).<br>• <strong>Coffee Cup [Rest]:</strong> Regain +3 Energy &amp; cool -2 Stress without playing a card.<br>• <strong>Center Button [Execute]:</strong> Advance the clock and resolve your action.',
      },
      {
        title: '4. Sidebar Documents & Shortcuts',
        desc: '<strong>Quick Access to Records &amp; Menu:</strong><br>• <strong>DRAWER [Tab]:</strong> Grades transcript, assignments list, &amp; desk slots.<br>• <strong>CARDS [D]:</strong> Study notes, deck piles, &amp; technique encyclopedia.<br>• <strong>LOG [L]:</strong> Semester turn-by-turn history.<br>• <strong>HELP [H]:</strong> Replay this 4-step desk tour.<br>• <strong>PAUSE [Esc]:</strong> Audio settings and pause menu.',
      },
    ],
  },
  'en-slang': {
    nextBtn: 'Next ▶',
    prevBtn: '◀ Back',
    doneBtn: 'Bet! 👍',
    progressText: '{{current}} of {{total}}',
    steps: [
      {
        title: '1. Vitals & Panic Meter',
        desc: '<strong>Keep An Eye on Your Vitals:</strong><br>• <strong>Energy (0–10):</strong> Homework fuel. Get it back sleeping or sipping coffee.<br>• <strong>Vibes (0–10):</strong> Campus morale. Stay off 0 for 4 straight turns or you drop out!<br>• <strong>Panic (0–10):</strong> Stress level. Stay off 10 for 3 turns or you collapse!<br>• <strong>Burden (Cap at 6):</strong> Total homework pile. Over 6 makes cards cost way more.',
      },
      {
        title: '2. Homework Board (Targets)',
        desc: '<strong>Pick What You’re Grinding:</strong><br>• Click a task to make it your active target.<br>• <strong>Top Bar:</strong> Course Understanding (doubles your homework speed).<br>• <strong>Bottom Bar:</strong> Homework Progress (0–100%). Dump it when done!<br>• Click <strong>+ GRAB TASK</strong> to pull homework from your Drawer [Tab].',
      },
      {
        title: '3. Study Cards & Action Button',
        desc: '<strong>Make Your Play:</strong><br>• <strong>3 Study Cards:</strong> Tap to check effects and play on your target.<br>• <strong>Reroll [R]:</strong> Redraw hands if cards are trash (2x a day).<br>• <strong>Coffee Break:</strong> Grab +3 Energy &amp; drop -2 Panic without playing cards.<br>• <strong>Lock In Button:</strong> Hit the center button to lock in your play.',
      },
      {
        title: '4. Binder & Side Shortcuts',
        desc: '<strong>Fast Access to Notes:</strong><br>• <strong>DRAWER [Tab]:</strong> Grades, homework, &amp; desk slots.<br>• <strong>DECK [D]:</strong> Deck piles &amp; real-life study strats.<br>• <strong>LOG [L]:</strong> Full semester history.<br>• <strong>GUIDE [H]:</strong> Replay this quick run.<br>• <strong>PAUSE [Esc]:</strong> Audio vibes and pause screen.',
      },
    ],
  },
  zh: {
    nextBtn: '下一步 ▶',
    prevBtn: '◀ 上一步',
    doneBtn: '明白了！👍',
    progressText: '第 {{current}} 步（共 {{total}} 步）',
    steps: [
      {
        title: '1. 生命体征与心理负担',
        desc: '<strong>时刻监控四大核心指标：</strong><br>• <strong>精力 (0–10)：</strong> 赶作业体力。通过熟睡或咖啡休息恢复。<br>• <strong>兴致 (0–10)：</strong> 学业士气。严禁连续4轮归零，否则心态崩溃退学！<br>• <strong>压力 (0–10)：</strong> 心理负荷。严禁连续3轮满格10，否则身体破防瘫痪！<br>• <strong>心理负担 (安全上限: 6)：</strong> 激活作业规模累计。超过6点将增加卡牌精力消耗。',
      },
      {
        title: '2. 书桌作业攻坚板',
        desc: '<strong>指定你的作业攻坚目标：</strong><br>• 点击板上的任意一项作业，将其设为本轮打牌的焦点目标。<br>• <strong>上层绿条：</strong> 课程理解度（决定期末评级 A–E，并最高翻倍赶工速度）。<br>• <strong>下层蓝条：</strong> 作业完成进度（0–100%）。满额后及时提交！<br>• 点击 <strong>+ 摆上书桌</strong> 可从作业抽屉 [Tab] 调取更多任务。',
      },
      {
        title: '3. 学习卡牌与行动执行',
        desc: '<strong>规划每轮的行动选择：</strong><br>• <strong>3张手牌：</strong> 触摸卡牌查看效果，并将其打向目标作业。<br>• <strong>换一批思路 [R]：</strong> 手牌不顺时重抽3张（每日2次免费机会）。<br>• <strong>咖啡休息：</strong> 不打卡直接回复 +3 精力并缓解 -2 压力。<br>• <strong>中央执行按键：</strong> 确认执行本轮决策，并推进时钟时间。',
      },
      {
        title: '4. 档案抽屉与快捷按键',
        desc: '<strong>学期快捷操作面板：</strong><br>• <strong>抽屉 [Tab]：</strong> 查阅成绩单、作业库并摆上书桌。<br>• <strong>卡牌 [D]：</strong> 查看学习笔记卡组与现实技巧百科。<br>• <strong>记录 [L]：</strong> 全学期各时段行动历史档案。<br>• <strong>帮助 [H]：</strong> 随时重温本四步桌面指引。<br>• <strong>暂停 [Esc]：</strong> 音频设置与暂停菜单。',
      },
    ],
  },
  ja: {
    nextBtn: '次へ ▶',
    prevBtn: '◀ 戻る',
    doneBtn: '了解！👍',
    progressText: '{{current}} / {{total}}',
    steps: [
      {
        title: '1. バイタルと精神負荷',
        desc: '<strong>学生生活の4大指標を管理：</strong><br>• <strong>エネルギー (0–10):</strong> 課題をこなす体力。睡眠やコーヒーで回復。<br>• <strong>やる気 / Joy (0–10):</strong> 学業モチベーション。4ターン連続で0になると退学！<br>• <strong>ストレス (0–10):</strong> 精神負荷。10のまま3ターン経過すると過労で倒れます！<br>• <strong>メンタル負担度 (安全上限: 6):</strong> 机上の課題総量。6を超えると消費エネルギーが増加。',
      },
      {
        title: '2. 机上課題ボード（提出目標）',
        desc: '<strong>着手する課題を選択：</strong><br>• ボード上の課題をクリックして、学習カードの進行対象に指定。<br>• <strong>上のバー (緑):</strong> 科目理解度（成績 A–E や進行倍率を決定）。<br>• <strong>下のバー (青):</strong> 課題の進捗度（0–100%）。100%になったら提出！<br>• <strong>+ 机に置く</strong> で引き出し [Tab] から新たな課題を追加。',
      },
      {
        title: '3. 学習カード＆アクション実行',
        desc: '<strong>フェーズごとの行動を決定：</strong><br>• <strong>3枚の手札カード:</strong> カードに触れて効果を確認し、課題にプレイ。<br>• <strong>リロール [R]:</strong> 手札が合わない場合は引き直し（1日2回まで）。<br>• <strong>コーヒー [休息]:</strong> カードを使わずに +3 エネルギー回復＆ -2 ストレス軽減。<br>• <strong>中央のアクション実行ボタン:</strong> 選択を確定して時間を進めます。',
      },
      {
        title: '4. サイドドック＆ショートカット',
        desc: '<strong>学業シート・メニューへのクイックアクセス：</strong><br>• <strong>引出 [Tab]:</strong> 成績表、課題一覧、机への課題配置。<br>• <strong>カード [D]:</strong> ノートデッキ、捨て札、現実テクニック図鑑。<br>• <strong>記録 [L]:</strong> 学期のアクション履歴ログ。<br>• <strong>ヘルプ [H]:</strong> この4ステップガイドをいつでも再表示。<br>• <strong>ポーズ [Esc]:</strong> サウンド設定とポーズメニュー。',
      },
    ],
  },
  'es-MX': {
    nextBtn: 'Siguiente ▶',
    prevBtn: '◀ Atrás',
    doneBtn: '¡Entendido! 👍',
    progressText: '{{current}} de {{total}}',
    steps: [
      {
        title: '1. Signos Vitales y Carga Mental',
        desc: '<strong>Monitorea los 4 Indicadores Universitarios:</strong><br>• <strong>Energía (0–10):</strong> Aguante para tareas. Se recupera durmiendo o con café.<br>• <strong>Alegría (0–10):</strong> Moral estudiantil. ¡No dejes que llegue a 0 por 4 turnos seguidos o tirarás la toalla!<br>• <strong>Estrés (0–10):</strong> Carga de pánico. ¡No dejes que se quede en 10 por 3 turnos o colapsarás del cansancio!<br>• <strong>Carga Mental (Límite Seguro: 6):</strong> Suma de tareas activas. Arriba de 6 las cartas gastan energía extra.',
      },
      {
        title: '2. Tablero de Tareas Activas',
        desc: '<strong>Elige la Tarea a Trabajar:</strong><br>• Haz clic en una tarea de tu tablero para que reciba el progreso de tus cartas.<br>• <strong>Barra Superior (Verde):</strong> Comprensión de la materia (define tu nota A–E y acelera el trabajo).<br>• <strong>Barra Inferior (Azul):</strong> Avance de la tarea (0–100%). ¡Entrégala cuando esté lista!<br>• Toca <strong>+ PONER EN ESCRITORIO</strong> para sacar tareas del Cajón [Tab].',
      },
      {
        title: '3. Cartas de Estudio y Ejecución',
        desc: '<strong>Decide tu Jugada en Cada Turno:</strong><br>• <strong>3 Cartas en Mano:</strong> Pasa el cursor o tócalas para ver sus stats y jugarlas.<br>• <strong>Cambiar Ideas [R]:</strong> Vuelve a repartir 3 cartas si no te gustan (2 usos al día).<br>• <strong>Taza de Café [Descanso]:</strong> Recupera +3 Energía y baja -2 Estrés sin gastar cartas.<br>• <strong>Botón Central [Ejecutar]:</strong> Confirma tu decisión y avanza el tiempo.',
      },
      {
        title: '4. Documentos y Atajos Laterales',
        desc: '<strong>Acceso Rápido a tus Documentos:</strong><br>• <strong>CAJÓN [Tab]:</strong> Boleta de calificaciones, lista de tareas y tablero.<br>• <strong>CARTAS [D]:</strong> Apuntes, descarte y enciclopedia de técnicas de la vida real.<br>• <strong>NOTAS [L]:</strong> Historial de acciones del semestre turno por turno.<br>• <strong>AYUDA [H]:</strong> Repite esta guía de 4 pasos en cualquier momento.<br>• <strong>PAUSA [Esc]:</strong> Opciones de audio y menú de pausa.',
      },
    ],
  },
};

/**
 * On-Demand In-Game Button Help Tour (`BANTUAN [H]`)
 * Dipadatkan menjadi 4 Kluster Esensial Meja Belajar (Berdasarkan Hukum Hick & Miller):
 * 1. Vitalitas & Beban Pikiran (Atas)
 * 2. Papan Tugas Kuliah (Kiri)
 * 3. Kartu Belajar & Tombol Aksi (Bawah)
 * 4. Dokumen & Kontrol Samping (Kanan)
 */
export const startGameplayHelpTour = (onClose?: () => void, locale: LocaleId = getActiveLocale()): Driver => {
  const tourData = LOCALIZED_TOUR_STEPS[locale] ?? LOCALIZED_TOUR_STEPS.id;
  const elements = [
    { el: '#tutorial-vitals', side: 'bottom' as const, align: 'center' as const },
    { el: '#tutorial-active-tasks', side: 'right' as const, align: 'start' as const },
    { el: '#tutorial-hand-cards', side: 'top' as const, align: 'center' as const },
    { el: '#tutorial-edge-dock', side: 'left' as const, align: 'center' as const },
  ];

  const steps: DriveStep[] = elements.map((item, idx) => ({
    element: item.el,
    popover: {
      title: tourData.steps[idx]?.title ?? '',
      description: tourData.steps[idx]?.desc ?? '',
      side: item.side,
      align: item.align,
    },
  }));

  const driverObj = driver({
    animate: true,
    allowClose: true,
    allowKeyboardControl: true,
    allowScroll: false,
    smoothScroll: false,
    overlayOpacity: 0.75,
    stagePadding: 8,
    stageRadius: 12,
    popoverClass: 'crystal-driver-popover',
    nextBtnText: tourData.nextBtn,
    prevBtnText: tourData.prevBtn,
    doneBtnText: tourData.doneBtn,
    showProgress: true,
    progressText: tourData.progressText,
    onPopoverRender: () => {
      soundManager.playSfx('open');
    },
    onDestroyed: () => {
      soundManager.playSfx('click');
      if (onClose) onClose();
    },
    steps,
  });

  driverObj.drive();
  return driverObj;
};
