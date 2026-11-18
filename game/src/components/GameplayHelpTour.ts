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

export interface PracticeStepText {
  title: string;
  description: string;
  badge?: string;
  bannerTitle?: string;
  instruction?: string;
  tip?: string;
}

export function getInteractivePracticeStepText(
  stepKey: string,
  variant: 'drawer' | 'slot' | 'normal' = 'normal',
  locale: LocaleId = getActiveLocale()
): PracticeStepText {
  const isEnSlang = locale === 'en-slang';
  const isEn = locale === 'en' || isEnSlang;
  const isZh = locale === 'zh';
  const isJa = locale === 'ja';
  const isEs = locale === 'es-MX';

  switch (stepKey) {
    case 'PRACTICE_PIN_TASK':
      if (variant === 'drawer') {
        return {
          title: isZh ? '实训 1/7: 将任务置于书桌' :
                 isJa ? '実践 1/7: 課題をデスクに配置' :
                 isEs ? 'Práctica 1/7: Poner Tarea en la Mesa' :
                 isEnSlang ? 'Practice 1/7: Pin an Assignment' :
                 isEn ? 'Practice 1/7: Dock Task to Desk' :
                 'Praktik 1/7: Taruh Tugas ke Meja',
          description: isZh ? '在作业抽屉中点击“数字受众研究”任务的 [+ 置于书桌] 按钮，将其固定在桌面卡槽！' :
                       isJa ? '課題引き出しの「デジタル読者層リサーチ」で [+ デスクに置く] を押してスロットにセット！' :
                       isEs ? '¡Pícale a [+ PONER EN MESA] en la tarea Investigación de Audiencia Digital para fijarla en tu escritorio!' :
                       isEnSlang ? 'Smack that [+ PIN TO DESK] button on Digital Audience Research to lock it into your desk slot!' :
                       isEn ? 'Click [+ DOCK TO DESK] on Digital Audience Research to pin it into your active desk slot!' :
                       'Klik tombol [+ TARUH DI MEJA] pada tugas Riset Audiens Digital agar tugas ini dipasang di slot mejamu!',
          badge: isZh ? '实训 1/7 · 放置任务' :
                 isJa ? '実践 1/7 · 課題配置' :
                 isEs ? 'PRÁCTICA 1/7 · PONER TAREA' :
                 isEnSlang ? 'PRACTICE 1/7 · PIN TASK' :
                 isEn ? 'PRACTICE 1/7 · DOCK TASK' :
                 'PRAKTIK 1/7 · TARUH TUGAS',
          bannerTitle: isZh ? '将任务放入桌面槽位' :
                       isJa ? '課題をスロットにセット' :
                       isEs ? 'Fijar Tarea en el Escritorio' :
                       isEnSlang ? 'Lock Task onto Your Desk' :
                       isEn ? 'Place Task in Desk Slot' :
                       'Taruh Tugas ke Slot Meja',
          instruction: isZh ? '在抽屉中点击“数字受众研究”的 [+ 置于书桌] 按钮。' :
                       isJa ? '引き出しで「デジタル読者層リサーチ」の [+ デスクに置く] をクリック。' :
                       isEs ? 'Pícale a [+ PONER EN MESA] en Investigación de Audiencia Digital dentro del Cajón.' :
                       isEnSlang ? 'Tap [+ PIN TO DESK] on Digital Audience Research inside your Homework Drawer.' :
                       isEn ? 'Click [+ DOCK TO DESK] on Digital Audience Research in the Homework Drawer.' :
                       'Klik [+ TARUH DI MEJA] pada tugas Riset Audiens Digital di Laci Tugas.',
          tip: isZh ? '桌面最多同时放置3项任务，以免分散注意力。' :
               isJa ? '集中力を保つため、デスクには最大3つの課題まで同時に置けます。' :
               isEs ? 'Tu mesa aguanta hasta 3 tareas activas para no sobrecargar tu mente.' :
               isEnSlang ? 'Your desk maxes out at 3 active tasks so your brain doesn\'t completely fry.' :
               isEn ? 'Your desk holds up to 3 active assignments at once to keep your study focus sharp.' :
               'Meja dapat menampung maksimal 3 tugas aktif sekaligus agar fokus pikiranmu tidak terpecah.',
        };
      }
      return {
        title: isZh ? '实训 1/7: 认领新作业' :
               isJa ? '実践 1/7: 新しい課題を置く' :
               isEs ? 'Práctica 1/7: Elige Nueva Tarea' :
               isEnSlang ? 'Practice 1/7: Grab a New Task' :
               isEn ? 'Practice 1/7: Pick a New Task' :
               'Praktik 1/7: Taruh Tugas Baru',
        description: isZh ? '你的书桌有3个卡槽，第3个槽位目前空置！点击 [+ 认领任务] 或打开任务抽屉 [TAB] 选择作业。' :
                     isJa ? 'デスクには3つのスロットがあり、3つ目が空いています！[+ 課題を取る] または引き出し [TAB] で選択しましょう。' :
                     isEs ? 'Tu mesa tiene 3 ranuras y la 3ra está vacía. Pícale a [+ AGARRAR TAREA] o abre el Cajón [TAB].' :
                     isEnSlang ? 'Your study desk has 3 slots, and the 3rd one is wide open! Hit [+ GRAB TASK] or open the Drawer [TAB].' :
                     isEn ? 'Your desk has 3 assignment slots, and the 3rd is empty! Click [+ PICK TASK] or open the Drawer [TAB].' :
                     'Meja belajarmu memiliki 3 slot tugas, dan slot ke-3 masih kosong! Klik slot [+ AMBIL TUGAS] atau buka LACI TUGAS [TAB] untuk memilih tugas.',
        badge: isZh ? '实训 1/7 · 放置任务' :
               isJa ? '実践 1/7 · 課題配置' :
               isEs ? 'PRÁCTICA 1/7 · PONER TAREA' :
               isEnSlang ? 'PRACTICE 1/7 · PIN TASK' :
               isEn ? 'PRACTICE 1/7 · DOCK TASK' :
               'PRAKTIK 1/7 · TARUH TUGAS',
        bannerTitle: isZh ? '将任务放入桌面槽位' :
                     isJa ? '課題をスロットにセット' :
                     isEs ? 'Fijar Tarea en el Escritorio' :
                     isEnSlang ? 'Lock Task onto Your Desk' :
                     isEn ? 'Place Task in Desk Slot' :
                     'Taruh Tugas ke Slot Meja',
        instruction: isZh ? '点击空卡槽 [+ 认领任务 [3]] 或打开作业抽屉。' :
                     isJa ? '空きスロット [+ 課題を取る [3]] または引き出しを開く。' :
                     isEs ? 'Pícale al espacio vacío [+ AGARRAR TAREA [3]] o abre el Cajón de Tareas.' :
                     isEnSlang ? 'Tap the empty slot [+ GRAB TASK [3]] or pull open the Drawer.' :
                     isEn ? 'Click empty slot [+ PICK TASK [3]] or open the Homework Drawer.' :
                     'Klik slot kosong [+ AMBIL TUGAS [3]] atau buka Laci Tugas.',
        tip: isZh ? '桌面最多同时放置3项任务，以免分散注意力。' :
             isJa ? '集中力を保つため、デスクには最大3つの課題まで同時に置けます。' :
             isEs ? 'Tu mesa aguanta hasta 3 tareas activas para no sobrecargar tu mente.' :
             isEnSlang ? 'Your desk maxes out at 3 active tasks so your brain doesn\'t completely fry.' :
             isEn ? 'Your desk holds up to 3 active assignments at once to keep your study focus sharp.' :
             'Meja dapat menampung maksimal 3 tugas aktif sekaligus agar fokus pikiranmu tidak terpecah.',
      };

    case 'PRACTICE_ACTIVATE_TASK':
      return {
        title: isZh ? '实训 2/7: 锁定目标作业' :
               isJa ? '実践 2/7: 目標課題をアクティブ化' :
               isEs ? 'Práctica 2/7: Enfocar Tarea Objetivo' :
               isEnSlang ? 'Practice 2/7: Lock In Your Target Task' :
               isEn ? 'Practice 2/7: Focus Target Assignment' :
               'Praktik 2/7: Aktifkan Tugas sebagai Target',
        description: isZh ? '点击书桌上的“期刊综述”任务卡，将其设为当前学习目标（带有铜色边框与 [正在攻关] 便签）。' :
                     isJa ? '机の上の「ジャーナルレビュー」課題をクリックして学習対象に指定（銅枠と [取り組み中] 付箋が目印）。' :
                     isEs ? 'Pícale a la tarjeta de Reseña de Artículo en tu mesa para convertirla en tu objetivo activo (marcada con borde cobrizo y nota [TRABAJANDO]).' :
                     isEnSlang ? 'Tap that Journal Review card on your desk to lock it as your active study target (marked by a copper glow and a [WORKING ON IT] sticky note).' :
                     isEn ? 'Click the Journal Review task card on your desk to set it as your active study target (highlighted with a copper border and a [WORKING ON IT] sticky note).' :
                     'Klik kartu tugas Review Jurnal di meja belajar untuk menjadikannya sasaran aksi belajarmu (ditandai border tembaga dan sticky note [SEDANG DIKERJAKAN]).',
        badge: isZh ? '实训 2/7 · 目标任务' :
               isJa ? '実践 2/7 · 目標課題' :
               isEs ? 'PRÁCTICA 2/7 · TAREA OBJETIVO' :
               isEnSlang ? 'PRACTICE 2/7 · LOCK IN TASK' :
               isEn ? 'PRACTICE 2/7 · TARGET TASK' :
               'PRAKTIK 2/7 · TARGET TUGAS',
        bannerTitle: isZh ? '激活并锁定目标作业' :
                     isJa ? '課題の指定と確認' :
                     isEs ? 'Enfocar Tarea de Estudio' :
                     isEnSlang ? 'Lock Down Your Study Target' :
                     isEn ? 'Target & Focus Assignment' :
                     'Tanda & Cara Aktifkan Tugas',
        instruction: isZh ? '点击书桌上的“期刊综述”任务卡。' :
                     isJa ? '机の上の「ジャーナルレビュー」課題をクリック。' :
                     isEs ? 'Toca la tarjeta Reseña de Artículo en tu escritorio.' :
                     isEnSlang ? 'Tap the Journal Review card on your desk.' :
                     isEn ? 'Click the Journal Review task card on your desk.' :
                     'Klik kartu tugas Review Jurnal di meja belajar.',
        tip: isZh ? '当前激活的任务会显示铜色高亮边框和 [正在攻关] 标签。' :
             isJa ? '選択中の課題は銅色の枠と [取り組み中] 付箋で強調されます。' :
             isEs ? 'La tarea activa se resalta con un borde cobrizo y la nota [TRABAJANDO].' :
             isEnSlang ? 'Target tasks get a slick copper border plus a [WORKING ON IT] sticky note.' :
             isEn ? 'Active tasks are highlighted by a copper border and a [WORKING ON IT] sticky note.' :
             'Tugas yang aktif ditandai border tembaga serta sticky note [SEDANG DIKERJAKAN].',
      };

    case 'PRACTICE_REROLL':
      return {
        title: isZh ? '实训 3/7: 重抽卡牌寻新思路 [R]' :
               isJa ? '実践 3/7: 別のアイデアを探す [R]' :
               isEs ? 'Práctica 3/7: Buscar Otras Ideas [R]' :
               isEnSlang ? 'Practice 3/7: Cook Up New Ideas [R]' :
               isEn ? 'Practice 3/7: Reroll Cards [R]' :
               'Praktik 3/7: Cari Ide Lain [R]',
        description: isZh ? '如果手牌不太合适或消耗过大，每天有2次免费重手机会！立刻点击“重构思路 [R]”。' :
                     isJa ? '手札のカードが合わない場合や消費が大きい時は、1日2回まで引き直せます！「アイデア変更 [R]」を押してみましょう。' :
                     isEs ? 'Si las cartas de tu mano no te convencen o gastan mucha energía, ¡tienes 2 cambios al día! Presiona Buscar Ideas [R].' :
                     isEnSlang ? 'If your cards suck or cost too much stamina, you got 2 rerolls a day to switch \'em up! Hit Cook Up Ideas [R] right now.' :
                     isEn ? 'If your hand cards don\'t fit or cost too much stamina, you get 2 rerolls per day to find better ideas! Click Reroll Cards [R] now.' :
                     'Jika kartu di tanganmu kurang cocok atau biaya energinya berat, kamu punya kuota 2x sehari untuk mencari ide lain! Klik tombol Cari Ide Lain [R] sekarang.',
        badge: isZh ? '实训 3/7 · 重构思路' :
               isJa ? '実践 3/7 · アイデア変更' :
               isEs ? 'PRÁCTICA 3/7 · CAMBIAR IDEAS' :
               isEnSlang ? 'PRACTICE 3/7 · COOK UP IDEAS' :
               isEn ? 'PRACTICE 3/7 · REROLL CARDS' :
               'PRAKTIK 3/7 · CARI IDE LAIN',
        bannerTitle: isZh ? '刷新手牌库' :
                     isJa ? '手札のリロール' :
                     isEs ? 'Barajar Mano de Cartas' :
                     isEnSlang ? 'Redraw Hand Cards' :
                     isEn ? 'Shuffle Hand Cards' :
                     'Kocok Ulang Kartu di Tangan',
        instruction: isZh ? '点击手牌下方的“重构思路 [R]”按钮。' :
                     isJa ? '手札の下にある「アイデア変更 [R]」ボタンをクリック。' :
                     isEs ? 'Pícale al botón Buscar Ideas [R] abajo de tus cartas.' :
                     isEnSlang ? 'Tap Cook Up Ideas [R] right below your card hand.' :
                     isEn ? 'Click the Reroll Cards [R] button below your hand.' :
                     'Klik tombol Cari Ide Lain [R] di bawah tangan kartu.',
        tip: isZh ? '每天早晨都会自动补满2次重抽手牌额度。' :
             isJa ? '1日2回のリロール枠は、毎朝自動で全快します。' :
             isEs ? 'Tus 2 cambios de cartas diarios se recargan cada Mañana.' :
             isEnSlang ? 'Your 2 free rerolls reload automatically every Morning shift.' :
             isEn ? 'Your 2 daily rerolls refresh automatically every Morning.' :
             'Kuota 2x Cari Ide Lain diisi ulang otomatis setiap awal waktu Pagi.',
      };

    case 'PRACTICE_REST':
      return {
        title: isZh ? '实训 4/7: 选择小憩休息' :
               isJa ? '実践 4/7: ちょっと休憩を選択' :
               isEs ? 'Práctica 4/7: Tomar un Descanso Corto' :
               isEnSlang ? 'Practice 4/7: Take a Coffee Break' :
               isEn ? 'Practice 4/7: Choose Quick Rest' :
               'Praktik 4/7: Pilih Istirahat Sejenak',
        description: isZh ? '不打手牌的放松行动：回复 +3 精力并缓解 -2 压力。点击中央执行按钮旁的咖啡小憩按钮！' :
                     isJa ? 'カードを使わない息抜きアクション：スタミナ+3回復＆ストレス-2軽減。実行ボタン横のコーヒーを押してください！' :
                     isEs ? 'Pausa sin gastar cartas: recupera +3 de Energía y alivia -2 de Estrés. ¡Pícale a la taza de Café junto al botón central!' :
                     isEnSlang ? 'Card-free chill session: restores +3 Stamina and dumps -2 Panic. Hit the Coffee Cup next to the main execute button!' :
                     isEn ? 'A card-free breather: restores +3 Stamina and calms -2 Stress. Click the Coffee Cup rest button next to the execute button!' :
                     'Aksi jeda santai tanpa kartu: memulihkan +3 Energi dan meredakan -2 Stres. Klik tombol Istirahat Sejenak di sebelah tombol eksekusi!',
        badge: isZh ? '实训 4/7 · 咖啡小憩' :
               isJa ? '実践 4/7 · ひと息休憩' :
               isEs ? 'PRÁCTICA 4/7 · DESCANSO CORTO' :
               isEnSlang ? 'PRACTICE 4/7 · CHILL OUT' :
               isEn ? 'PRACTICE 4/7 · QUICK REST' :
               'PRAKTIK 4/7 · ISTIRAHAT SEJENAK',
        bannerTitle: isZh ? '体能恢复与降压' :
                     isJa ? 'スタミナ回復とストレス緩和' :
                     isEs ? 'Recuperar Energía y Bajar Estrés' :
                     isEnSlang ? 'Stamina Boost & Chill Out' :
                     isEn ? 'Stamina Recovery & Stress Relief' :
                     'Pemulihan Energi & Meredakan Stres',
        instruction: isZh ? '点击中央执行按钮旁的咖啡小憩按钮。' :
                     isJa ? '実行ボタンの横にあるコーヒー休憩ボタンをクリック。' :
                     isEs ? 'Presiona el botón de la taza de Café junto al botón central.' :
                     isEnSlang ? 'Tap the Chill Out coffee button next to the middle button.' :
                     isEn ? 'Click the Coffee Cup rest button next to the center button.' :
                     'Pilih tombol Istirahat Sejenak di sebelah tombol eksekusi.',
        tip: isZh ? '小憩一杯咖啡能恢复+3精力，并减少-2压力。' :
             isJa ? 'ちょっと休むだけでスタミナが+3回復し、ストレスが-2減ります。' :
             isEs ? 'Un café rápido recupera +3 de Energía y quita -2 de Estrés.' :
             isEnSlang ? 'Chilling out restores +3 Stamina and knocks off -2 Panic.' :
             isEn ? 'Taking a quick rest recovers +3 Stamina and relieves -2 Stress.' :
             'Istirahat sejenak memulihkan +3 Energi dan membuang -2 Stres.',
      };

    case 'PRACTICE_EXECUTE_REST':
      return {
        title: isZh ? '实训 4/7: 执行小憩行动' :
               isJa ? '実践 4/7: 休憩を実行' :
               isEs ? 'Práctica 4/7: Ejecutar el Descanso' :
               isEnSlang ? 'Practice 4/7: Lock In the Chill Session' :
               isEn ? 'Practice 4/7: Execute Quick Rest' :
               'Praktik 4/7: Jalankan Istirahat Sejenak',
        description: isZh ? '中央按钮已切换为“小憩休息”！点击享受片刻宁静，查看大学生的轻松故事。' :
                     isJa ? '中央ボタンが「ひと息休憩」に変化！押して休息を取り、日常の一コマを楽しみましょう。' :
                     isEs ? '¡El botón central ahora dice TOMAR UN RESPIRO! Pícale para descansar y ver la anécdota de tu estudiante.' :
                     isEnSlang ? 'The middle button is now CHILL OUT! Click it to kick back and peep your character\'s chill notes.' :
                     isEn ? 'The center button has changed to TAKE A BREAK! Click it to enjoy your rest and check out your student vignette.' :
                     'Tombol tengah kini berubah menjadi ISTIRAHAT SEJENAK! Klik untuk menikmati istirahat dan melihat catatan santai karaktermu.',
        badge: isZh ? '实训 4/7 · 执行休息' :
               isJa ? '実践 4/7 · 休憩実行' :
               isEs ? 'PRÁCTICA 4/7 · TOMAR RESPIRO' :
               isEnSlang ? 'PRACTICE 4/7 · CHILL OUT' :
               isEn ? 'PRACTICE 4/7 · EXECUTE REST' :
               'PRAKTIK 4/7 · ISTIRAHAT SEJENAK',
        bannerTitle: isZh ? '立即执行小憩' :
                     isJa ? 'ひと息休憩の実行' :
                     isEs ? 'Disfrutar del Descanso' :
                     isEnSlang ? 'Hit That Break' :
                     isEn ? 'Take Your Quick Rest' :
                     'Jalankan Istirahat Sejenak',
        instruction: isZh ? '点击桌面正中央的“小憩休息”按钮。' :
                     isJa ? '机の中央にある「ひと息休憩」ボタンを押す。' :
                     isEs ? 'Presiona el botón TOMAR UN RESPIRO en el centro.' :
                     isEnSlang ? 'Smack the CHILL OUT button right in the middle.' :
                     isEn ? 'Hit the TAKE A BREAK button in the center.' :
                     'Tekan tombol ISTIRAHAT SEJENAK di tengah meja.',
        tip: isZh ? '适度休息是防止学期中途过劳崩溃的核心秘诀。' :
             isJa ? 'こまめな休息こそが、途中で燃え尽きない（バーンアウト防止の）秘訣です。' :
             isEs ? 'Descansar a tiempo evita que te dé un colapso por estrés a mitad de semestre.' :
             isEnSlang ? 'Pacing yourself is literally how you stay alive and dodge burnout.' :
             isEn ? 'Resting properly is the secret to avoiding severe student burnout.' :
             'Istirahat yang cukup adalah kunci agar kamu tidak tumbang (burnout) di tengah jalan.',
      };

    case 'PRACTICE_REST_OUTCOME':
      return {
        title: isZh ? '实训 5/7: 休息成果随笔' :
               isJa ? '実践 5/7: 休息の成果メモ' :
               isEs ? 'Práctica 5/7: Notas del Descanso' :
               isEnSlang ? 'Practice 5/7: Break Recap & Chill Lore' :
               isEn ? 'Practice 5/7: Rest Activity Notes' :
               'Praktik 5/7: Catatan Hasil Istirahat',
        description: isZh ? '这是休息成果弹窗！每次休息恢复体能的同时，还会触发轻松有趣的校园日常故事。点击弹窗（或按 ESC）关闭。' :
                     isJa ? 'これが休憩リザルトです！体力回復とともに学生生活の楽しい日常エピソードが発生します。ポップアップ（またはESC）で閉じましょう。' :
                     isEs ? '¡Aquí está el resultado de tu descanso! Cada pausa recupera energía y cuenta una historia de la vida universitaria. Pícale (o presiona ESC) para cerrarlo.' :
                     isEnSlang ? 'Here\'s your chill recap! Taking breaks refills your stamina and drops fun campus stories. Click the card (or tap ESC) to close it.' :
                     isEn ? 'Here is your rest recap! Each break restores Stamina while triggering a slice-of-life campus story. Click this popup (or press ESC) to dismiss.' :
                     'Inilah pop-up hasil istirahatmu! Setiap istirahat memulihkan Energi sekaligus memicu cerita santai ringan khas mahasiswa. Klik pop-up ini (atau tekan ESC) untuk menutupnya.',
        badge: isZh ? '实训 5/7 · 休息成果' :
               isJa ? '実践 5/7 · 休息成果' :
               isEs ? 'PRÁCTICA 5/7 · RESUMEN DESCANSO' :
               isEnSlang ? 'PRACTICE 5/7 · CHILL RECAP' :
               isEn ? 'PRACTICE 5/7 · REST RECAP' :
               'PRAKTIK 5/7 · HASIL ISTIRAHAT',
        bannerTitle: isZh ? '查看休息记录' :
                     isJa ? '休憩リザルトの確認' :
                     isEs ? 'Resumen de tu Descanso' :
                     isEnSlang ? 'Chill Session Notes' :
                     isEn ? 'Rest Activity Summary' :
                     'Catatan Hasil Istirahat',
        instruction: isZh ? '点击成果弹窗或按 [ESC] 键关闭。' :
                     isJa ? 'ポップアップをクリックするか [ESC] を押して閉じる。' :
                     isEs ? 'Toca la tarjeta o presiona [ESC] para cerrar.' :
                     isEnSlang ? 'Click the chill popup or press [ESC] to dismiss.' :
                     isEn ? 'Click the rest recap popup or press [ESC] to close.' :
                     'Klik pop-up hasil istirahat atau tekan [ESC] untuk menutup.',
        tip: isZh ? '精力已充沛就绪，随时可以开启下一轮高效作业！' :
             isJa ? 'スタミナが回復し、次の課題に取り組む準備が整いました。' :
             isEs ? 'Tu pila está cargada y lista para la siguiente sesión de tareas.' :
             isEnSlang ? 'Your stamina bar is juiced up and ready for the next grind.' :
             isEn ? 'Your stamina is topped up and ready for your next study grind.' :
             'Energimu kini sudah terisi kembali untuk sesi nugas berikutnya.',
      };

    case 'SELECT_POMODORO':
      return {
        title: isZh ? '实训 6/7: 选择番茄工作法卡牌' :
               isJa ? '実践 6/7: ポモドーロ・テクニックを選択' :
               isEs ? 'Práctica 6/7: Elige la Técnica Pomodoro' :
               isEnSlang ? 'Practice 6/7: Pick the Pomodoro Card' :
               isEn ? 'Practice 6/7: Select Pomodoro Card' :
               'Praktik 6/7: Pilih Kartu Pomodoro',
        description: isZh ? '开始攻坚！点击手牌中的“番茄工作法”卡牌，将其锁定在桌面上作为本回合的学习计划。' :
                     isJa ? '課題開始！手札の「ポモドーロ・テクニック」をクリックして、今ターンの学習プランとしてセットしましょう。' :
                     isEs ? '¡Hora de estudiar! Toca la tarjeta Técnica Pomodoro en tu mano para fijarla en el escritorio como tu plan de este turno.' :
                     isEnSlang ? 'Time to lock in! Tap the Pomodoro Technique card in your hand to drop it onto your study desk for this round.' :
                     isEn ? 'Time to grind! Click the Pomodoro Technique card in your hand to lock it on your desk as this round\'s study plan.' :
                     'Saatnya nugas! Klik kartu Pomodoro Technique di tanganmu untuk menguncinya di meja belajar sebagai rencana aksi giliran ini.',
        badge: isZh ? '实训 6/7 · 选择卡牌' :
               isJa ? '実践 6/7 · カード選択' :
               isEs ? 'PRÁCTICA 6/7 · ELEGIR CARTA' :
               isEnSlang ? 'PRACTICE 6/7 · PICK CARD' :
               isEn ? 'PRACTICE 6/7 · SELECT CARD' :
               'PRAKTIK 6/7 · PILIH KARTU',
        bannerTitle: isZh ? '首项攻坚: 番茄专注法' :
                     isJa ? '最初の挑戦: ポモドーロ集中' :
                     isEs ? 'Primer Reto: Enfoque Pomodoro' :
                     isEnSlang ? 'First Grind: Pomodoro Focus' :
                     isEn ? 'First Assignment: Pomodoro Focus' :
                     'Tugas Pertama: Fokus Pomodoro',
        instruction: isZh ? '选择手牌中的“番茄工作法”卡牌。' :
                     isJa ? '手札の「ポモドーロ・テクニック」カードを選択。' :
                     isEs ? 'Elige la Técnica Pomodoro de tu mano inferior.' :
                     isEnSlang ? 'Select the Pomodoro Technique card from your hand.' :
                     isEn ? 'Choose the Pomodoro Technique card in your bottom hand.' :
                     'Pilih kartu Pomodoro Technique di tangan bawah.',
        tip: isZh ? '课程理解度储备越高，作业进度的增长速度就越快！' :
             isJa ? '講義の理解度が高いほど、課題の進捗率がグングン伸びます！' :
             isEs ? '¡Entre más alta tu comprensión de la materia, más rápido avanza tu tarea!' :
             isEnSlang ? 'The more course understanding you stack, the faster your homework progress spikes!' :
             isEn ? 'The higher your course understanding bank, the faster your task progress fills up!' :
             'Makin tinggi tabungan pemahaman materimu, makin cepat persentase tugasmu merayap naik!',
      };

    case 'EXECUTE_POMODORO':
      return {
        title: isZh ? '实训 6/7: 执行学习行动' :
               isJa ? '実践 6/7: 学習プランを実行' :
               isEs ? 'Práctica 6/7: Ejecutar Plan de Estudio' :
               isEnSlang ? 'Practice 6/7: Hit the Books!' :
               isEn ? 'Practice 6/7: Execute Study Action' :
               'Praktik 6/7: Jalankan Rencana Belajar',
        description: isZh ? '点击正中亮起的执行按钮，将番茄法应用于“期刊综述”任务，一口气将其进度推满至 100%！' :
                     isJa ? '光っている中央ボタンを押して、「ジャーナルレビュー」にポモドーロを適用し、進捗を一気に100%まで完了させましょう！' :
                     isEs ? '¡Presiona el botón brillante del centro para aplicar Pomodoro a la Reseña de Artículo y llevar su progreso al 100%!' :
                     isEnSlang ? 'Smack the glowing center button to drop Pomodoro on that Journal Review task and send the progress straight to 100%!' :
                     isEn ? 'Click the glowing center button to apply Pomodoro to your Journal Review task and push its progress straight to 100%!' :
                     'Klik tombol jalankan rencana yang kini menyala untuk menerapkan Pomodoro ke tugas Review Jurnal dan menuntaskan progresnya hingga 100%!',
        badge: isZh ? '实训 6/7 · 执行计划' :
               isJa ? '実践 6/7 · プラン実行' :
               isEs ? 'PRÁCTICA 6/7 · EJECUTAR PLAN' :
               isEnSlang ? 'PRACTICE 6/7 · HIT THE BOOKS' :
               isEn ? 'PRACTICE 6/7 · EXECUTE PLAN' :
               'PRAKTIK 6/7 · JALANKAN RENCANA',
        bannerTitle: isZh ? '执行学习计划' :
                     isJa ? '学習プランの実行' :
                     isEs ? 'Ejecutar Plan de Estudio' :
                     isEnSlang ? 'Lock in the Study Plan' :
                     isEn ? 'Execute Study Plan' :
                     'Jalankan Rencana Belajar',
        instruction: isZh ? '点击桌面中央的“执行计划”按钮。' :
                     isJa ? '机の中央にある「プラン実行」ボタンを押す。' :
                     isEs ? 'Presiona EJECUTAR PLAN en el centro de la mesa.' :
                     isEnSlang ? 'Hit the HIT THE BOOKS button in the center.' :
                     isEn ? 'Press the EXECUTE PLAN button in the center.' :
                     'Tekan tombol JALANKAN RENCANA di tengah meja.',
        tip: isZh ? '该行动将直接把“期刊综述”作业进度拉满至100%，准备提交。' :
             isJa ? 'このアクションで「ジャーナルレビュー」の課題進捗が100%になり提出準備完了です。' :
             isEs ? 'Esta acción llevará tu Reseña de Artículo directo al 100% lista para entregar.' :
             isEnSlang ? 'This finishes the Journal Review right up to 100% so it\'s ready to turn in.' :
             isEn ? 'This action will max out Journal Review progress to 100%, ready for submission.' :
             'Aksi ini langsung menuntaskan progres tugas Review Jurnal hingga 100% tuntas siap kumpul.',
      };

    case 'CLICK_TURN_IN':
      return {
        title: isZh ? '实训 7/7: 提交100%完成的作业！' :
               isJa ? '実践 7/7: 100%完了した課題を提出！' :
               isEs ? 'Práctica 7/7: ¡Entrega la Tarea al 100%!' :
               isEnSlang ? 'Practice 7/7: Turn In That 100% Assignment!' :
               isEn ? 'Practice 7/7: Submit 100% Finished Task!' :
               'Praktik 7/7: Kumpulkan Tugas 100%!',
        description: isZh ? '“期刊综述”进度已达100%！点击提示弹窗或任务卡旁边的“立即提交！”将其上交授课导师。' :
                     isJa ? '「ジャーナルレビュー」の進捗が100%になりました！通知ポップアップまたは課題カードの「今すぐ提出！」をクリックして教授に提出しましょう。' :
                     isEs ? '¡La Reseña de Artículo ya está al 100%! Pícale a "¡Entregar Ahora!" en la notificación o en la tarjeta para mandársela al profe.' :
                     isEnSlang ? 'Journal Review just hit 100%! Tap "Turn In Now!" on the notification popup or task tab to hand it over to the professor.' :
                     isEn ? 'Journal Review has hit 100% progress! Click "Turn In Now!" on the notification popup or task card to submit it to your professor.' :
                     'Tugas Review Jurnal telah mencapai progres 100%! Klik tombol "Kumpulkan Sekarang!" pada notifikasi atau klip kartu tugas untuk menyerahkannya ke dosen.',
      };

    case 'CONFIRM_TURN_IN':
      return {
        title: isZh ? '实训 7/7: 锁定课程成绩与理解度' :
               isJa ? '実践 7/7: 成績と理解度を確定' :
               isEs ? 'Práctica 7/7: Asegurar Calificación y Liberar Carga' :
               isEnSlang ? 'Practice 7/7: Lock in Your Grade & Mental Space' :
               isEn ? 'Practice 7/7: Lock In Grades & Understanding' :
               'Praktik 7/7: Kunci Nilai & Pemahaman',
        description: isZh ? '提交后，课程理解度将被锁定用于评定最终字母等级 (A–E)，同时该任务的精神负担将立即从书桌上移除。点击“立即提交！”！' :
                     isJa ? '提出すると講義の理解度ポイントが確定して成績（A〜E）に反映され、精神的負担も解消されます。「今すぐ提出！」を押してください！' :
                     isEs ? 'Al entregar, los puntos de comprensión se fijan para tu calificación (A–E) y la carga mental desaparece de tu mesa. ¡Pícale a "¡Entregar Ahora!"!' :
                     isEnSlang ? 'Turning in locks your course understanding for your letter grade (A–E) and instantly clears that mental baggage off your desk. Hit "Turn In Now!"!' :
                     isEn ? 'When turned in, course comprehension points are locked to secure your Letter Grade (A–E), and mental burden is immediately lifted from your desk. Click "Turn In Now!"!' :
                     'Saat dikumpulkan, poin pemahaman mata kuliah akan dikunci untuk penentuan Nilai Huruf (A–E) dan beban pikiran tugas ini langsung terangkat dari mejamu. Klik "Kumpulkan Sekarang!"!',
      };

    default:
      return { title: '', description: '' };
  }
}
