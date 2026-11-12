// src/data/locales/tutorialGuideData.ts - Multi-Language Academic Guide Content for TutorialModal
import type { LocaleId } from './types'

export interface AcademicGuideContent {
  headerTitle: string
  headerDesc: string
  closeTooltip: string
  tabs: {
    overview: string
    vitality: string
    tasks: string
    mechanics: string
  }
  readyBtn: string

  // Tab 1: Overview
  timeTitle: string
  timeBullets: string[]
  lectureTitle: string
  lectureBullets: string[]
  anatomyTitle: string
  anatomyCards: Array<{ title: string; desc: string }>

  // Tab 2: Vitality
  energyTitle: string
  energyBadge: string
  energyDesc: string
  joyTitle: string
  joyBadge: string
  joyDesc: string
  stressTitle: string
  stressBadge: string
  stressDesc: string
  burdenTitle: string
  burdenDesc: string
  characterTitle: string
  characterDesc: string

  // Tab 3: Tasks
  drawerTitle: string
  drawerDesc: string
  understandingTitle: string
  understandingDesc: string
  grades: string[]
  progressTitle: string
  progressBullets: string[]

  // Tab 4: Mechanics
  mechanicsTitle: string
  mechanicsBullets: string[]
  winTitle: string
  winBullets: string[]
  dockTitle: string
  dockBullets: string[]
}

export const ACADEMIC_GUIDE_DATA: Record<LocaleId, AcademicGuideContent> = {
  id: {
    headerTitle: 'PANDUAN AKADEMIK MAHASISWA',
    headerDesc: 'Pedoman lengkap 16 hari semester, cara kerja belajar, anatomi tampilan meja, dan standar kelulusan',
    closeTooltip: 'Tutup Panduan',
    tabs: {
      overview: 'Waktu, Kuliah & Catatan',
      vitality: '3 Stat Vital & Karakter',
      tasks: 'Laci Tugas, Meja & Nilai',
      mechanics: 'Alur Main & Cara Lulus',
    },
    readyBtn: 'Saya Siap Berkuliah! ▶',
    timeTitle: '16 Hari (4 Chapter) & 4 Babak Harian',
    timeBullets: [
      '4 Babak per Hari: Pagi → Siang → Sore → Malam (1 aksi kartu atau istirahat per babak).',
      'Ganti Hari: Energi pulih +3 (atau penuh 10 jika memakai kartu Tidur Malam).',
      'Hari Genap (H-2, 4, 6...): Ambil 1 ide belajar baru dari 3 pilihan (Pilih Ide Baru).',
      'Akhir Chapter (H-4, 8, 12): Hapus 1 metode lama dari catatan belajarmu (Rapikan Catatan).',
    ],
    lectureTitle: 'Kuliah Wajib: Masuk Kelas vs Bolos Kuliah',
    lectureBullets: [
      'Jadwal Kuliah: Muncul otomatis di babak & hari kuliah sesuai karaktermu.',
      'Masuk Kelas & Simak Materi: Bayar -3 Energi, +1 Stres ➔ Dapat +20 Poin Pemahaman pada matkul bersangkutan.',
      'Bolos Kuliah: Melewati sesi kelas untuk beraktivitas bebas di meja belajar, TAPI toleransi bolos maks. 1x per semester!',
      'Awas: Bolos ke-2 kali bakal langsung dikeluarkan dari kampus (Drop Out)!',
    ],
    anatomyTitle: 'Bedah Kotak Detail Kartu Teknik (Anatomi 4 Bagian)',
    anatomyCards: [
      { title: '1. HEADER KARTU', desc: 'Kode ID, Rarity kartu, dan Syarat Babak (Bebas / khusus Pagi/Siang/Sore/Malam).' },
      { title: '2. VITALITAS', desc: 'Perubahan instan Energi, Joy, dan Stres saat kartu dieksekusi.' },
      { title: '3. OUTPUT POIN', desc: 'Poin Pemahaman (+pt matkul) dan Progres Dasar (+pt tugas aktif).' },
      { title: '4. STATUS & EFEK', desc: 'Efek khusus, status kombo, atau Catatan Sekali Pakai (hanya 1x per semester).' },
    ],
    energyTitle: '⚡ ENERGI (0–10)',
    energyBadge: 'Tenaga Fisik',
    energyDesc: 'Dibutuhkan untuk memainkan kartu dan masuk kuliah. Jika 0, kartu berenergi tidak bisa dimainkan. Pulihkan lewat Istirahat Sejenak (+3 Energi) atau Tidur Malam.',
    joyTitle: '★ JOY (0–10)',
    joyBadge: 'Semangat Belajar',
    joyDesc: 'Joy > 7: Bonus Semangat Diri (kocok ulang otomatis jika dapat nilai huruf rendah). Joy = 0 selama 4 babak: Kamu bakal putus asa dan menyerah kuliah!',
    stressTitle: '⚠ STRES (0–10)',
    stressBadge: 'Beban Pikiran',
    stressDesc: 'Stres ≥ 8: Kecepatan nugas mulai melambat. Stres = 10: Pikiran penat maksimal, dan jika bertahan 3 babak tubuhmu bakal tumbang karena kelelahan!',
    burdenTitle: 'Beban Mental (Ambang Batas Aman: Maks. 6)',
    burdenDesc: 'Dihitung dari seluruh tugas aktif: Kecil (+1), Sedang (+2), Besar (+3), Skripsi (+4). Jika melebihi 6, kartu akan boros energi! Selesaikan tugas untuk menurunkan beban mental.',
    characterTitle: 'Profil Karakter & Baki Kondisi Aktif',
    characterDesc: 'Klik Avatar Karakter di pojok kiri atas untuk melihat Sifat Unik dan Jadwal Skripsi. Baki di sampingnya memuat Kondisi Positif & Beban Pikiran aktif (seperti The Zone).',
    drawerTitle: 'Laci Tugas [TAB] & Taruh 3 Slot di Meja Belajar',
    drawerDesc: 'Mejamu menampung maksimal 3 tugas aktif sekaligus. Tekan LACI TUGAS [TAB] lalu klik + TARUH DI MEJA untuk memasang tugas. Prioritaskan memilih tugas yang tenggat harinya paling mendesak atau yang mata kuliahnya sudah kamu kuasai!',
    understandingTitle: '1. Poin Pemahaman Matkul (0–120 pt)',
    understandingDesc: 'Pemahaman bersifat permanen per mata kuliah. Semakin tinggi poin saat tugas dikumpulkan, semakin tinggi Nilai Huruf yang didapat:',
    grades: ['91–120: A (80%)', '71–90: B+ / A-', '46–70: B / B-', '26–45: C / C+', '11–25: D', '0–10: E'],
    progressTitle: '2. Kemajuan Tugas & Aturan 85% (Kumpul Nekat)',
    progressBullets: [
      'Tugas Reguler: Wajib mencapai 100% sebelum batas waktu babak habis agar tidak kedaluwarsa (Nilai E/D).',
      'Khusus Skripsi (Tugas Akhir): Jika waktu mepet di akhir semester dan progres sudah mencapai ≥ 85%, kamu bisa menggunakan tombol ATURAN 85% (KUMPUL NEKAT) untuk lulus darurat (nilai turun 1 tingkat)!',
    ],
    mechanicsTitle: 'Bagaimana Kecepatan Mengerjakan Tugas Ditentukan?',
    mechanicsBullets: [
      'Poin Pemahaman Mempercepat Kerja: Semakin tinggi penguasaan materimu (hingga 100 pt), kemajuan tugas yang dihasilkan dari kartu belajarmu meningkat hingga 2x lipat lebih cepat!',
      'Stres Tinggi Memperlambat Belajar: Jika Stres mencapai ≥ 8 poin, pikiranmu mulai penat dan kecepatan mencicil tugas akan melambat secara signifikan.',
      'Kondisi Positif: Keadaan fokus seperti The Zone atau konsentrasi penuh memberi dorongan kemajuan tugas ekstra tanpa menguras energimu.',
    ],
    winTitle: 'Syarat Mutlak Kelulusan (Menang)',
    winBullets: [
      '1. Selesaikan 16 Hari: Bertahan hidup tanpa drop out hingga akhir semester.',
      '2. Kumpulkan Skripsi: Wajib selesai (100% atau ≥85% Kumpul Nekat).',
      '3. IPK Akhir Minimal 2.00: Nilai rata-rata seluruh mata kuliah wajib di atas batas kelulusan universitas!',
    ],
    dockTitle: 'Pintasan 5 Tombol Menu Kanan',
    dockBullets: [
      'LACI [TAB]: Buka daftar tugas, lembar akademik, & taruh tugas di meja.',
      'KARTU [D]: Lihat tumpukan ide, catatan tersimpan, & katalog teknik.',
      'CATATAN [L]: Buku harian riwayat aksi babak per babak.',
      'BANTUAN [H]: Panduan interaktif petunjuk cara bermain.',
      'JEDA [ESC]: Pengaturan audio & jeda permainan.',
    ],
  },
  en: {
    headerTitle: 'ACADEMIC STUDENT GUIDE',
    headerDesc: 'Comprehensive guide to 16 semester days, study mechanics, desk UI anatomy, and graduation criteria',
    closeTooltip: 'Close Guide',
    tabs: {
      overview: 'Time, Classes & Cards',
      vitality: '3 Vital Stats & Character',
      tasks: 'Task Drawer, Desk & Grades',
      mechanics: 'Game Loop & Graduation',
    },
    readyBtn: 'Ready to Study! ▶',
    timeTitle: '16 Days (4 Chapters) & 4 Daily Phases',
    timeBullets: [
      '4 Phases per Day: Morning → Noon → Afternoon → Night (1 card action or rest per phase).',
      'Day Change: Restores +3 Energy (or full 10 if playing Sleep Well at night).',
      'Even Days (Day 2, 4, 6...): Draft 1 new study idea from 3 choices.',
      'End of Chapter (Day 4, 8, 12): Purge 1 outdated method from your notes.',
    ],
    lectureTitle: 'Mandatory Classes: Attend vs Skip',
    lectureBullets: [
      'Class Schedule: Appears automatically during your character’s scheduled phases.',
      'Attend Class & Take Notes: Costs -3 Energy, +1 Stress ➔ Grants +20 Understanding Points in that course.',
      'Skip Class: Free up the phase to work on desk assignments, BUT max 1 absence allowed per semester!',
      'Warning: A 2nd absence results in immediate academic expulsion (Drop Out)!',
    ],
    anatomyTitle: 'Study Card Breakdown (4 Core Components)',
    anatomyCards: [
      { title: '1. CARD HEADER', desc: 'ID code, card rarity, and Phase requirement (Anytime / Morning/Noon/Afternoon/Night).' },
      { title: '2. VITALITY IMPACT', desc: 'Instant delta changes to Energy, Joy, and Stress upon execution.' },
      { title: '3. POINT OUTPUT', desc: 'Understanding Points (+pt course) and Base Progress (+pt target task).' },
      { title: '4. STATUS & COMBO', desc: 'Special effects, combo conditions, or single-use exhaust notes.' },
    ],
    energyTitle: '⚡ ENERGY (0–10)',
    energyBadge: 'Physical Stamina',
    energyDesc: 'Required to play study cards and attend classes. If 0, costly cards cannot be played. Recover with Quick Rest (+3 Energy) or Night Sleep.',
    joyTitle: '★ JOY (0–10)',
    joyBadge: 'Morale & Spirit',
    joyDesc: 'Joy > 7: Confident state (automatic grade reroll if you roll low). Joy = 0 for 4 consecutive phases: You lose all hope and drop out!',
    stressTitle: '⚠ STRESS (0–10)',
    stressBadge: 'Mental Burden',
    stressDesc: 'Stress ≥ 8: Homework progress slows down significantly. Stress = 10: Severe burnout; staying at 10 for 3 phases collapses your health!',
    burdenTitle: 'Mental Burden (Safe Ceiling: Max 6)',
    burdenDesc: 'Calculated from all active assignments: Small (+1), Medium (+2), Large (+3), Thesis (+4). Exceeding 6 forces extra energy costs! Submit tasks to relieve burden.',
    characterTitle: 'Character Profile & Active Conditions',
    characterDesc: 'Click your Character Avatar in the top-left to inspect Traits and Thesis timeline. The tray beside it displays positive and negative conditions (such as The Zone).',
    drawerTitle: 'Assignment Drawer [TAB] & 3 Desk Slots',
    drawerDesc: 'Your desk holds up to 3 active assignments simultaneously. Press [TAB] and click + PIN TO DESK. Prioritize tasks nearing deadlines or subjects where your understanding is already high!',
    understandingTitle: '1. Course Understanding (0–120 pt)',
    understandingDesc: 'Understanding is permanent per course. Higher points when submitting guarantee higher letter grades:',
    grades: ['91–120: A (80%)', '71–90: B+ / A-', '46–70: B / B-', '26–45: C / C+', '11–25: D', '0–10: E'],
    progressTitle: '2. Progress & The 85% Clutch Rule',
    progressBullets: [
      'Regular Tasks: Must reach 100% before their deadline phase expires to prevent failing grades (D/E).',
      'Final Project (Thesis): If running out of time in Chapter 4 and progress is ≥ 85%, use the 85% Clutch Rule to submit for an emergency pass (grade reduced by 1 tier)!',
    ],
    mechanicsTitle: 'What Determines Task Completion Speed?',
    mechanicsBullets: [
      'Understanding Multiplier: Higher course mastery (up to 100 pt) boosts homework progress output by up to 2.0x!',
      'High Stress Penalty: When Stress reaches ≥ 8 points, mental fatigue sets in and progress generation drops drastically.',
      'Positive Buffs: Focus states like The Zone provide free progress boosts without spending extra stamina.',
    ],
    winTitle: 'Absolute Graduation Criteria (Victory)',
    winBullets: [
      '1. Survive 16 Days: Complete all 4 chapters without dropping out.',
      '2. Submit Thesis: Must complete (100% normal or ≥85% Clutch Rule).',
      '3. Final GPA ≥ 2.00: Cumulative grade point average must meet university standards!',
    ],
    dockTitle: 'Right Side Dock Shortcuts',
    dockBullets: [
      'DRAWER [TAB]: Open task list, transcript grades, and pin tasks to desk.',
      'CARDS [D]: Review study notes, deck piles, and technique encyclopedia.',
      'LOG [L]: Phase-by-phase semester action history.',
      'HELP [H]: Interactive 4-step desk tour guide.',
      'PAUSE [ESC]: Audio preferences and pause menu.',
    ],
  },
  'en-slang': {
    headerTitle: 'COLLEGE SURVIVAL GUIDE',
    headerDesc: 'Complete blueprint for surviving 16 days, cards, desk layout, and not getting kicked out of campus',
    closeTooltip: 'Close',
    tabs: {
      overview: 'Time, Classes & Cards',
      vitality: '3 Vitals & Homies',
      tasks: 'Drawer, Desk & Grades',
      mechanics: 'Game Loop & Graduation',
    },
    readyBtn: 'Time to Lock In! ▶',
    timeTitle: '16 Days (4 Chapters) & 4 Turns a Day',
    timeBullets: [
      '4 Turns Every Day: Morning → Noon → Afternoon → Night (1 card play or chill per turn).',
      'New Day Reset: Get +3 Energy back (or 10 full juice if you sleep at night).',
      'Even Days (Day 2, 4, 6...): Draft 1 new study strat from 3 choices.',
      'End of Chapter (Day 4, 8, 12): Toss 1 useless note out of your binder.',
    ],
    lectureTitle: 'Mandatory Classes: Pull Up vs Ditch',
    lectureBullets: [
      'Class Schedule: Pops up on your character’s scheduled turns automatically.',
      'Pull Up to Class: Pay -3 Energy, +1 Stress ➔ Bag +20 Course Understanding.',
      'Ditch Class: Skip the lecture to grind homework at your desk, BUT you only get 1 skip per semester!',
      'Dead Serious: Ditch twice and you get kicked out of college immediately (Drop Out)!',
    ],
    anatomyTitle: 'Anatomy of a Study Card',
    anatomyCards: [
      { title: '1. CARD HEADER', desc: 'Rarity, card code, and required turn (Morning/Noon/Afternoon/Night).' },
      { title: '2. STAT IMPACT', desc: 'Instant changes to Energy, Vibes, and Panic levels.' },
      { title: '3. POINT JUICE', desc: 'Understanding boost and Base Homework Progress.' },
      { title: '4. SPECIAL PERKS', desc: 'Passive buffs, combo triggers, or 1-time exhaust mechanics.' },
    ],
    energyTitle: '⚡ ENERGY (0–10)',
    energyBadge: 'Stamina',
    energyDesc: 'Fuel to play study cards and attend lectures. Hit 0 and you can’t play heavy cards. Recharge with a Coffee Break (+3⚡) or sleeping.',
    joyTitle: '★ VIBES (0–10)',
    joyBadge: 'Morale',
    joyDesc: 'Vibes > 7: Confident state (free grade reroll if you roll bad). Vibes = 0 for 4 turns straight: You tweak out and drop out!',
    stressTitle: '⚠ PANIC (0–10)',
    stressBadge: 'Stress Level',
    stressDesc: 'Panic ≥ 8: Homework grind slows to a crawl. Panic = 10: Total burnout; stay here 3 turns and you collapse!',
    burdenTitle: 'Mental Burden (Keep Under 6!)',
    burdenDesc: 'Calculated from all active homework: Small (+1), Medium (+2), Large (+3), Thesis (+4). Over 6 and cards cost way more energy! Turn in homework to cool off.',
    characterTitle: 'Homie Profile & Active Conditions',
    characterDesc: 'Click your profile picture in the top-left to check your passive perks and thesis timeline. The tray beside it shows your buffs like The Zone.',
    drawerTitle: 'Homework Drawer [TAB] & 3 Desk Slots',
    drawerDesc: 'Your desk holds 3 active tasks at once. Hit [TAB] and click + PUT ON DESK. Prioritize tasks due soon or courses you already understand!',
    understandingTitle: '1. Understanding Points (0–120 pt)',
    understandingDesc: 'Permanent mastery per course. Higher mastery = cleaner grades when turning in assignments:',
    grades: ['91–120: Straight A', '71–90: B+ / A-', '46–70: B / B-', '26–45: C / C+', '11–25: D', '0–10: F'],
    progressTitle: '2. Homework Progress & The 85% Clutch Rule',
    progressBullets: [
      'Regular Tasks: Must hit 100% before deadline or you fail the class (D/F).',
      'Final Boss Thesis: If time runs out in Chapter 4 and you hit ≥ 85%, use the 85% Clutch Rule to pass anyway (drops 1 grade tier)!',
    ],
    mechanicsTitle: 'How to Speedrun Homework',
    mechanicsBullets: [
      'Understanding Multiplier: Mastering the subject (up to 100 pt) doubles your homework speed up to 2.0x!',
      'High Panic Penalty: Hit ≥ 8 stress and you freeze up; progress drops drastically.',
      'The Zone: Focus buffs give free extra progress without draining your stamina.',
    ],
    winTitle: 'How to Win (Securing the Bag)',
    winBullets: [
      '1. Survive 16 Days: Make it through all 4 chapters without getting expelled.',
      '2. Defend Thesis: Turn in your final project (100% normal or ≥85% Clutch Rule).',
      '3. Final GPA ≥ 2.00: Keep your grades above the university expulsion line!',
    ],
    dockTitle: 'Right Side Dock Shortcuts',
    dockBullets: [
      'DRAWER [TAB]: Open assignments, check grades, and pin tasks to desk.',
      'DECK [D]: Review study notes, discard pile, and technique catalog.',
      'LOG [L]: Turn-by-turn semester action log.',
      'GUIDE [H]: Quick interactive desk tour.',
      'PAUSE [ESC]: Audio tweaks and pause screen.',
    ],
  },
  zh: {
    headerTitle: '大学生学术与学业指南',
    headerDesc: '16天学期循环、学习机制、书桌界面全貌与毕业标准的完整操作指引',
    closeTooltip: '关闭指南',
    tabs: {
      overview: '时间、课程与卡牌',
      vitality: '三大生命体征与角色',
      tasks: '作业抽屉、书桌与成绩',
      mechanics: '主循环与毕业法则',
    },
    readyBtn: '我已准备好开启学期！▶',
    timeTitle: '16天学期（4大章节）与每日4个时段',
    timeBullets: [
      '每日4个时段：早晨 → 中午 → 傍晚 → 深夜（每时段打出一张卡或休息）。',
      '日期结算：自动恢复 +3 精力（若在深夜打出熟睡卡可恢复至满格10）。',
      '双数天（第2, 4, 6...天）：从3项新卡牌中挑选1项新技巧（选牌环节）。',
      '章节末尾（第4, 8, 12天）：从笔记卡组中永久剔除1张老旧卡牌（精简卡组）。',
    ],
    lectureTitle: '必修课堂面授：按时出勤 vs 果断旷课',
    lectureBullets: [
      '课程日程表：根据角色课表，在特定时段自动触发课堂面授。',
      '按时到课·认真听讲：消耗 -3 精力、+1 压力 ➔ 获得该课程 +20 理解度点数。',
      '果断旷课：跳过上课以腾出书桌赶作业，但整学期容错仅有 1 次！',
      '严正警告：第二次旷课将被大学立即予以退学处分（Drop Out）！',
    ],
    anatomyTitle: '学习技巧卡面解析（4大核心结构）',
    anatomyCards: [
      { title: '1. 卡面抬头', desc: '卡牌编号、稀有度与时段限制（全时段通用 / 专限早中晚夜）。' },
      { title: '2. 生命体征消耗', desc: '打出该卡时对精力、兴致与压力的即时增减数值。' },
      { title: '3. 产出点数', desc: '课程理解度提升（+pt）与目标作业的基础进度（+pt）。' },
      { title: '4. 特效与连击', desc: '专属效果、状态联动或单次消耗标记（全学期仅限打出1次）。' },
    ],
    energyTitle: '⚡ 精力 (0–10)',
    energyBadge: '身体体力',
    energyDesc: '打出卡牌和上课的核心资源。归零时无法打出高费卡。可通过小憩休息（+3精力）或夜晚熟睡回复。',
    joyTitle: '★ 兴致 (0–10)',
    joyBadge: '学业士气',
    joyDesc: '兴致 > 7：触发自信状态（期末评级掷骰较低时自动免费重骰）。兴致连续4轮归零：心态彻底崩溃退学！',
    stressTitle: '⚠ 压力 (0–10)',
    stressBadge: '心理负荷',
    stressDesc: '压力 ≥ 8：写作业效率严重降低。压力满格10：极度内耗；若在10维持连续3轮，身体将彻底破防瘫痪！',
    burdenTitle: '心理负担（安全警戒线：最大 6 点）',
    burdenDesc: '按书桌激活作业总规模累计：小型(+1)、中型(+2)、大型(+3)、毕业论文(+4)。超过6点将导致卡牌精力消耗暴增！按时提交作业以减轻负担。',
    characterTitle: '角色档案与当前增益状态栏',
    characterDesc: '点击左上方角色头像查看专属被动特性与毕业论文触发时间。旁侧托盘实时展示当前拥有的正面心流（如 The Zone）与负面状态。',
    drawerTitle: '作业抽屉 [TAB] 与书桌 3 个作业槽位',
    drawerDesc: '你的书桌最多同时容纳3项进行中的作业。按 [TAB] 打开抽屉并点击 + 摆上书桌。优先安排截止日期紧急或自身理解度已达标的科目！',
    understandingTitle: '1. 课程理解度点数 (0–120 pt)',
    understandingDesc: '每门课程的理解度永久累积。提交作业时点数越高，获得优异评级的概率越高：',
    grades: ['91–120: A等 (80%)', '71–90: B+ / A-', '46–70: B / B-', '26–45: C / C+', '11–25: D等', '0–10: E等挂科'],
    progressTitle: '2. 作业进度与 85% 孤注一掷法则',
    progressBullets: [
      '常规作业：必须在截止时段前刷满 100% 进度，否则逾期判定挂科（D/E等）。',
      '毕业论文（最终攻坚）：学期末冲刺若时间耗尽且进度已达 ≥ 85%，可使用 85% 孤注一掷法则强行提交毕业（成绩降一级评定）！',
    ],
    mechanicsTitle: '决定作业赶工速度的底层机制',
    mechanicsBullets: [
      '理解度倍率放大：课程掌握越透彻（最高100pt），打牌带来的作业进度增幅最高可翻倍至 2.0x 飞速！',
      '高压减速惩罚：一旦压力达到 ≥ 8 点，思维陷入迟滞，进度产出大幅缩水。',
      '正面心流增益：如 The Zone 等专注状态可在不增加精力负担的前提下提供额外进度奖励。',
    ],
    winTitle: '顺利毕业的绝对条件（胜利结局）',
    winBullets: [
      '1. 存活满16天：平稳度过4个章节，中途未被劝退。',
      '2. 完成毕业论文：论文成功提交（100%全额或 ≥85%紧急交稿）。',
      '3. 最终综合绩点（GPA）≥ 2.00：平均成绩必须达到大学学位授予线！',
    ],
    dockTitle: '右侧侧边栏快捷键',
    dockBullets: [
      '抽屉 [TAB]：打开作业列表、成绩单与书桌槽位管理。',
      '卡牌 [D]：浏览学习笔记卡组、弃牌堆与现实技巧百科。',
      '记录 [L]：查看学期全时段行动履历。',
      '帮助 [H]：随时调出书桌4步上手指南。',
      '暂停 [ESC]：音量设置与游戏暂停菜单。',
    ],
  },
  ja: {
    headerTitle: '学生アカデミック学習手引',
    headerDesc: '16日間の学期サイクル、課題の仕組み、机上UIの全容と卒業基準の完全ガイド',
    closeTooltip: '手引を閉じる',
    tabs: {
      overview: '時間・講義・カード',
      vitality: '3大バイタル＆キャラ特性',
      tasks: '課題引出・机・成績',
      mechanics: '学期ループ＆卒業の道',
    },
    readyBtn: '履修の準備完了！▶',
    timeTitle: '16日間（全4章）と1日4フェーズ',
    timeBullets: [
      '1日4フェーズ: 朝 → 昼 → 夕 → 夜（各フェーズでカード1枚プレイまたは休息）。',
      '日替わり更新: エネルギーが +3 回復（夜フェーズで熟睡カードを使うと全快10）。',
      '偶数日（2, 4, 6日目...）: 3枚の選択肢から新しい学習アイデアを1枚獲得（ドラフト）。',
      '章の節目（4, 8, 12日目）: 不要になった過去のノートを1枚永久除外（デッキ圧縮）。',
    ],
    lectureTitle: '必修対面講義: 出席受講 vs 講義サボり',
    lectureBullets: [
      '講義日程: 各キャラクターの時間割に基づき、所定のフェーズで自動発生。',
      '出席して受講: エネルギー -3、ストレス +1 を支払い ➔ 該当科目の理解度 +20 pt 獲得。',
      '講義サボり: 授業をパスして机で課題を消化可能。ただし学期中のサボり許容は最大1回！',
      '厳重警告: 2回目のサボりで即座に大学から退学処分（Drop Out）となります！',
    ],
    anatomyTitle: '学習カードの構造（4大構成要素）',
    anatomyCards: [
      { title: '1. カードヘッダー', desc: 'カードID、レアリティ、発動可能フェーズ（全時間帯 / 朝昼夕夜限定）。' },
      { title: '2. バイタル消費', desc: '実行時のエネルギー、Joy（やる気）、ストレスの即時増減。' },
      { title: '3. 獲得ポイント', desc: '科目理解度の上昇（+pt）と対象課題の基礎進捗（+pt）。' },
      { title: '4. 特殊効果・コンボ', desc: 'パッシブ効果、コンボ条件、使い切り（学期中1回のみ使用可能）注記。' },
    ],
    energyTitle: '⚡ エネルギー (0–10)',
    energyBadge: '身体的体力',
    energyDesc: 'カード使用や講義出席の源。0になると高コストカードが使用不可。ひとやすみ（+3回復）や夜の睡眠で補充。',
    joyTitle: '★ JOY / やる気 (0–10)',
    joyBadge: '学業モチベーション',
    joyDesc: 'やる気 > 7: 自信満々状態（期末評価が低い場合、自動で1回再ロール）。やる気 0 が4ターン継続: 絶望して自主退学！',
    stressTitle: '⚠ ストレス (0–10)',
    stressBadge: '精神的負荷',
    stressDesc: 'ストレス ≥ 8: 課題消化スピードが著しく低下。ストレス 10: 限界突破；10のまま3ターン経過すると過労で倒れます！',
    burdenTitle: 'メンタル負担度（安全上限: 最大 6 点）',
    burdenDesc: '机上の課題規模で算出: 小(+1)、中(+2)、大(+3)、卒論(+4)。6を超えるとカードの消費エネルギーが急増！ 課題を提出して負担を減らしましょう。',
    characterTitle: 'キャラクター特性＆発動中コンディション',
    characterDesc: '画面左上のキャラアイコンをクリックしてパッシブ特性と卒論日程を確認。隣のトレイに発動中のバフ（The Zone等）が表示されます。',
    drawerTitle: '課題の引き出し [TAB] と机上 3 スロット',
    drawerDesc: '机には最大3つの課題を同時に配置可能。[TAB] を押して引き出しを開き、+ 机に置く を選択。提出期限が迫っている課題や、理解度が高い科目を優先しましょう！',
    understandingTitle: '1. 科目理解度ポイント (0–120 pt)',
    understandingDesc: '理解度は科目ごとに恒久蓄積。課題提出時の点数が高いほど、最終成績の評語が高くなります:',
    grades: ['91–120: A評価 (80%)', '71–90: B+ / A-', '46–70: B / B-', '26–45: C / C+', '11–25: D評価', '0–10: E評価（落単）'],
    progressTitle: '2. 課題進捗＆85%背水の陣ルール',
    progressBullets: [
      '通常課題: 期限フェーズ終了までに100%達成必須。間に合わないと落単評価（D/E）になります。',
      '卒業論文: 学期末に時間がなくとも進捗が85%以上あれば、85%背水の陣ルールで緊急提出して卒業可能（評価1ランク低下）！',
    ],
    mechanicsTitle: '課題消化スピードを決める計算の仕組み',
    mechanicsBullets: [
      '理解度による加速: 科目を深く理解するほど（最大100pt）、カードから得られる進捗が最大2.0倍まで急上昇！',
      '高ストレスペナルティ: ストレスが8以上になると、思考が停滞して進捗獲得量が大幅に落ち込みます。',
      '心流バフ: The Zone などの集中バフは、スタミナを余計に使わずに大量の追加進捗をもたらします。',
    ],
    winTitle: '正規卒業の絶対条件（勝利エンド）',
    winBullets: [
      '1. 16日間生存: 4章すべてを退学にならずに生き残る。',
      '2. 卒業論文の提出: 論文を完成させる（100%通常または85%背水の陣）。',
      '3. 累積GPA ≥ 2.00: 全科目の平均成績が大学の修了基準を上回っていること！',
    ],
    dockTitle: '右サイドドックのショートカット',
    dockBullets: [
      '引出 [TAB]: 課題一覧、成績表の確認、机への課題配置。',
      'カード [D]: ノートデッキ、捨て札、現実テクニック図鑑の閲覧。',
      '記録 [L]: 学期のアクション履歴の閲覧。',
      'ヘルプ [H]: 机上4ステップガイドの再表示。',
      '一時停止 [ESC]: サウンド調整とポーズメニュー。',
    ],
  },
  'es-MX': {
    headerTitle: 'GUÍA ACADÉMICA ESTUDIANTIL',
    headerDesc: 'Manual completo de los 16 días de semestre, mecánicas de estudio, escritorio y requisitos de graduación',
    closeTooltip: 'Cerrar Guía',
    tabs: {
      overview: 'Tiempo, Clases y Cartas',
      vitality: '3 Vitals y Compas',
      tasks: 'Cajón, Escritorio y Notas',
      mechanics: 'Ciclo de Juego y Graduación',
    },
    readyBtn: '¡Listo Para Clases! ▶',
    timeTitle: '16 Días (4 Capítulos) y 4 Turnos Diarios',
    timeBullets: [
      '4 Turnos al Día: Mañana → Mediodía → Tarde → Noche (1 jugada de carta o descanso por turno).',
      'Cambio de Día: Recuperas +3 de Energía (o los 10 completos si juegas la carta de Dormir Chido en la noche).',
      'Días Pares (Día 2, 4, 6...): Escoges 1 nueva técnica de estudio entre 3 opciones.',
      'Fin de Capítulo (Día 4, 8, 12): Borras 1 método viejo de tu libreta (limpieza de mazo).',
    ],
    lectureTitle: 'Clases Obligatorias: Entrar al Salón vs Irse de Pinta',
    lectureBullets: [
      'Horario de Clases: Aparece automáticamente en los turnos asignados a tu compa.',
      'Entrar a Clase: Gastas -3 Energía, +1 Estrés ➔ Ganas +20 Puntos de Comprensión en esa materia.',
      'Irse de Pinta: Te saltas la clase para avanzar tareas en el escritorio, ¡pero sólo tienes 1 falta de tolerancia por semestre!',
      'Cuidado: ¡A la segunda falta te dan de baja directa de la uni (Drop Out)!',
    ],
    anatomyTitle: 'Anatomía de una Carta de Estudio',
    anatomyCards: [
      { title: '1. ENCABEZADO', desc: 'Rareza, clave de la carta y turno permitido (Cualquiera / Mañana/Mediodía/Tarde/Noche).' },
      { title: '2. IMPACTO VITAL', desc: 'Cambios directos en Energía, Alegría y Estrés al jugarla.' },
      { title: '3. PUNTOS OBTENIDOS', desc: 'Aumento en Comprensión (+pt materia) y Avance Base de la tarea (+pt).' },
      { title: '4. EFECTOS ESPECIALES', desc: 'Bonificaciones, combos o nota de uso único por semestre.' },
    ],
    energyTitle: '⚡ ENERGÍA (0–10)',
    energyBadge: 'Aguante Físico',
    energyDesc: 'Necesaria para jugar cartas y entrar a clase. Si llega a 0 no puedes jugar cartas pesadas. Recupérala con un Descanso (+3) o durmiendo.',
    joyTitle: '★ ALEGRÍA (0–10)',
    joyBadge: 'Ánimo Universitario',
    joyDesc: 'Alegría > 7: Estado Confiado (reintento automático si sacas baja calificación). Alegría = 0 por 4 turnos seguidos: Te desanimas y tiras la toalla.',
    stressTitle: '⚠ ESTRÉS (0–10)',
    stressBadge: 'Carga Mental',
    stressDesc: 'Estrés ≥ 8: Avanzas las tareas mucho más lento. Estrés = 10: Bloqueo mental; ¡si te quedas aquí 3 turnos colapsas del cansancio!',
    burdenTitle: 'Carga Mental (Límite Seguro: Máximo 6)',
    burdenDesc: 'Se calcula con todas las tareas activas: Chica (+1), Mediana (+2), Grande (+3), Tesis (+4). Arriba de 6 gastas un dineral de energía por carta. ¡Entrega tareas para bajar la carga!',
    characterTitle: 'Perfil del Compa y Condiciones Activas',
    characterDesc: 'Toca la foto de tu estudiante arriba a la izquierda para ver sus ventajas y fecha de tesis. La bandeja al lado muestra tus buffs como The Zone.',
    drawerTitle: 'Cajón de Tareas [TAB] y los 3 Espacios del Escritorio',
    drawerDesc: 'Tu escritorio aguanta hasta 3 tareas activas a la vez. Presiona [TAB] y dale a + PONER EN ESCRITORIO. ¡Prioriza las que tengan fecha límite próxima o materias que ya domines!',
    understandingTitle: '1. Puntos de Comprensión (0–120 pt)',
    understandingDesc: 'La comprensión es permanente en cada materia. A más puntos al entregar, mejor calificación obtienes:',
    grades: ['91–120: A (80%)', '71–90: B+ / A-', '46–70: B / B-', '26–45: C / C+', '11–25: D', '0–10: E (Reprobado)'],
    progressTitle: '2. Avance de Tareas y la Regla del 85% (Entrega Kamikaze)',
    progressBullets: [
      'Tareas Normales: Tienen que llegar al 100% antes de la fecha límite para no reprobar (D/E).',
      'Tesis Final: Si se te acaba el tiempo en el Capítulo 4 y llevas al menos 85%, ¡usa la Regla del 85% para entregar de emergencia y salvar la carrera (baja un nivel de nota)!',
    ],
    mechanicsTitle: '¿Qué Determina la Rapidez al Hacer Tareas?',
    mechanicsBullets: [
      'Multiplicador de Comprensión: Entre más domines el tema (hasta 100 pt), ¡el avance que da cada carta puede duplicarse hasta 2.0x!',
      'Penalización de Estrés: Con Estrés ≥ 8 te atoras y el avance cae drásticamente.',
      'Estados Positivos: El estado The Zone te da avance gratis sin gastar energía extra.',
    ],
    winTitle: 'Requisitos Obligatorios Para Graduarte (Victoria)',
    winBullets: [
      '1. Sobrevivir los 16 Días: Pasar los 4 capítulos sin que te expulsen.',
      '2. Entregar la Tesis: Terminarla al 100% o aplicar la Regla del 85%.',
      '3. Promedio Final (GPA) ≥ 2.00: ¡Tu promedio general debe superar el mínimo universitario!',
    ],
    dockTitle: 'Atajos del Menú Derecho',
    dockBullets: [
      'CAJÓN [TAB]: Abrir lista de tareas, boleta de calificaciones y poner tareas en el escritorio.',
      'CARTAS [D]: Revisar apuntes, descarte y la enciclopedia de técnicas reales.',
      'NOTAS [L]: Historial turno a turno del semestre.',
      'AYUDA [H]: Guía interactiva de 4 pasos.',
      'PAUSA [ESC]: Ajustes de audio y menú de pausa.',
    ],
  },
}
