// src/data/annaCompanionData.ts - Square Mascot Assets & Contextual Dialogue Data

export type AnnaCompanionPose = 'biasa' | 'celebrate' | 'hmm' | 'ngomong' | 'thumb';

export const ANNA_SQUARE_SPRITES: Record<AnnaCompanionPose, string> = {
  biasa: '/assets/char/anna_square/anna biasa.png',
  celebrate: '/assets/char/anna_square/anna celebrate.png',
  hmm: '/assets/char/anna_square/anna hmm.png',
  ngomong: '/assets/char/anna_square/anna ngomong.png',
  thumb: '/assets/char/anna_square/anna thumb.png',
};

export interface AnnaSpeechEntry {
  id: string;
  category:
    | 'burnout'
    | 'apathy'
    | 'exhausted'
    | 'attendance'
    | 'chapter_eve'
    | 'final_project'
    | 'character_tip'
    | 'steady';
  pose: AnnaCompanionPose;
  title: string;
  message: string;
}

/**
 * Tips karakter dalam Bahasa Indonesia ragam santai mahasiswa lokal
 * dengan sentuhan dialek daerah yang hangat (Sunda, Jawa, gaul kampus) tanpa serapan asing kaku.
 */
export const ANNA_CHARACTER_TIPS: Record<string, { pose: AnnaCompanionPose; title: string; message: string }> = {
  'CHR-01': {
    pose: 'biasa',
    title: 'Tips untuk Raden',
    message: 'Kang Raden, kopi hitam tubruk sama kartu Pomodoro ngebantu banget nyicil tugas sebelum stres numpuk, atuh!',
  },
  'CHR-02': {
    pose: 'biasa',
    title: 'Tips untuk Nirmala',
    message: 'Mbak Nirmala orangnya telaten banget. Selesaikan tugasnya berurutan satu-satu nggih, biar pikiran dan energimu nggak ambyar terbelah.',
  },
  'CHR-03': {
    pose: 'thumb',
    title: 'Tips untuk Celyn',
    message: 'Jadwal manggung Celyn padat banget! Jangan sampai Joy kamu ludes gara-gara lupa rehat santai di sela-sela latihan ya.',
  },
  'CHR-04': {
    pose: 'ngomong',
    title: 'Tips untuk Fabian',
    message: 'Bidikan kamera Fabian tajem banget! Sikat kartu berbiaya enteng biar tugas kelar cepet tanpa tekor tenaga.',
  },
  'CHR-05': {
    pose: 'thumb',
    title: 'Tips untuk Divan',
    message: 'Semangat mabar Divan emang gacor, tapi kalau begadang berlebihan ntar tenaga di babak pagi jebol total!',
  },
  'CHR-06': {
    pose: 'biasa',
    title: 'Tips untuk Sheva',
    message: 'Kalkulasi rumus kodingan Sheva presisi banget. Pantau terus target pemahaman matkul biar IPK kamu tetep stabil di puncak.',
  },
  'CHR-07': {
    pose: 'thumb',
    title: 'Tips untuk Bhumi',
    message: 'Stamina Mas Bhumi pancen jos tenan! Simpen cadangan tenaga nggih, ntar butuh banget pas babak praktikum lapangan.',
  },
  'CHR-08': {
    pose: 'ngomong',
    title: 'Tips untuk Mahika',
    message: 'Tuntutan kuliah kedokteran Mahika berat banget. Beresin tugas gawat darurat dulu sebelum beban pikiran bikin kepala mau pecah.',
  },
  'CHR-09': {
    pose: 'hmm',
    title: 'Tips untuk Rendra',
    message: 'Firasat kartu tarot Rendra misterius abis. Pasang mata awas pas malam tiba biar langkah belajarmu nggak meleset.',
  },
  'CHR-10': {
    pose: 'ngomong',
    title: 'Tips untuk Rasheed',
    message: 'Bantuan asisten AI Rasheed emang ngebut pol, tapi dijaga ya jangan sampai model AI kamu mogok di tengah babak!',
  },
  'CHR-11': {
    pose: 'biasa',
    title: 'Tips untuk Nindya',
    message: 'Desain arsitektur Nindya butuh fokus tingkat tinggi. Beresin draf tugas kecil dulu biar lembar kalkir A0 bisa kebesut rapi.',
  },
  'CHR-12': {
    pose: 'celebrate',
    title: 'Tips untuk Pia',
    message: 'Eksperimen racikan reagen Pia seru banget! Ramu formula di awal bab baru ya, biar dapet suntikan bonus belajar maksimal!',
  },
};

/**
 * Lokalisasi multi-bahasa tips karakter Anna dengan dialek kampus / bahasa gaul autentik setempat:
 * - en: Warm collegiate advice
 * - en-slang: Authentic American collegiate slang (no cap, grind, locked in, cooked)
 * - zh: Chinese university student campus banter (爆肝, 刷绩点, DDL, 摸鱼, 冲就完事了, 杠杠的)
 * - ja: Japanese university student colloquial banter with Kansai-ben / kouhai flavor
 * - es-MX: Mexican student collegiate slang (no manches, tirar paro, ponerse las pilas, cañón, en fa)
 */
export const ANNA_CHARACTER_TIPS_I18N: Record<string, Record<string, { title: string; message: string }>> = {
  'CHR-01': {
    en: { title: 'Tips for Raden', message: 'As Raden, black drip coffee and Pomodoro cards keep your tasks chipped away before stress accumulates.' },
    'en-slang': { title: 'Tips for Raden', message: 'Yo Raden, black coffee and Pomodoro cards carry hard. Chip away at tasks before stress starts stacking up, no cap!' },
    zh: { title: '给拉登的建议', message: '拉登同学！黑咖啡配上番茄钟，趁压力还没叠满前赶紧把任务切块推进，冲就完事了！' },
    ja: { title: 'ラーデンへのヒント', message: 'ラーデン先輩！ブラックコーヒーとポモドーロで、ストレスが溜まる前にコツコツ課題を片付けちゃいましょう！' },
    'es-MX': { title: 'Consejo para Raden', message: '¡Qué onda, Raden! Un café negro bien cargado y la técnica Pomodoro te tiran un súper paro para avanzar tareas antes de que el estrés te coma vivo.' },
  },
  'CHR-02': {
    en: { title: 'Tips for Nirmala', message: 'Nirmala has exceptional precision. Finish tasks sequentially so your energy and focus do not scatter.' },
    'en-slang': { title: 'Tips for Nirmala', message: "Nirmala's locked in with crazy precision. Knock out tasks one by one so your energy doesn't scatter." },
    zh: { title: '给尼尔玛拉的建议', message: '尼尔玛拉的心思真是太细致温婉了。按部就班一件件做，别把自己的精力和心思给拆散了呀。' },
    ja: { title: 'ニルマラへのヒント', message: 'ニルマラ先輩はすごく几帳面どすな。エネルギーが散らからんよう、課題は一つずつ順番にお片付けやす。' },
    'es-MX': { title: 'Consejo para Nirmala', message: 'Nirmala tiene un detalle bárbaro. Termina una tarea a la vez con calma para que no se te disperse toda la pila.' },
  },
  'CHR-03': {
    en: { title: 'Tips for Celyn', message: 'Celyn has a packed gig schedule! Do not let Joy drop to zero by skipping breaks between rehearsals.' },
    'en-slang': { title: 'Tips for Celyn', message: "Celyn's gig schedule is packed to the brim! Don't let Joy hit zero by ghosting breaks between band rehearsals." },
    zh: { title: '给塞琳的建议', message: '塞琳这演出排期也太满了吧！排练间隙赶紧摸会儿鱼回回血，心情要是彻底见底可就真要摆烂了！' },
    ja: { title: 'セリンへのヒント', message: 'セリン、ライブ予定ギチギチじゃん！リハの合間にチルしないと、やる気ゲージ一瞬で溶けちゃうよ！' },
    'es-MX': { title: 'Consejo para Celyn', message: '¡Celyn anda con toquines a morir! No dejes que el Ánimo se te vaya al suelo por no echar la hueva un ratito entre ensayos.' },
  },
  'CHR-04': {
    en: { title: 'Tips for Fabian', message: 'Fabian has a sharp lens focus. Leverage low-cost cards to clear tasks swiftly without draining stamina.' },
    'en-slang': { title: 'Tips for Fabian', message: "Fabian's lens focus is razor-sharp. Spam low-cost cards to speedrun tasks without bleeding energy." },
    zh: { title: '给法比安的建议', message: '法比安这镜头感绝了！多打几张低费轻量卡牌，把碎任务光速速通掉，省时又省力！' },
    ja: { title: 'ファビアンへのヒント', message: 'ファビアンの集中力キレッキレ！低コスト技を連打して、サクッと課題をスピードランしちゃお！' },
    'es-MX': { title: 'Consejo para Fabian', message: 'Fabian tiene el tiro bien medido. Usa cartas de bajo costo para despachar tareas en fa y sin tanto rollo.' },
  },
  'CHR-05': {
    en: { title: 'Tips for Divan', message: 'Divan has high gaming adrenaline, but excessive late-night grinding ruins your morning energy.' },
    'en-slang': { title: 'Tips for Divan', message: "Divan's gamer adrenaline is wild, but late-night grinding will leave your morning energy completely cooked!" },
    zh: { title: '给迪万的建议', message: '迪万这通宵开黑的劲头太猛了，但连夜爆肝早八直接人机分离，早课体能直接扣光哦！' },
    ja: { title: 'ディヴァンへのヒント', message: 'ディヴァンのゲーム熱ガチ勢すぎるけど、夜更かしランクマで翌朝のエネルギー溶かしたら即死だよ！' },
    'es-MX': { title: 'Consejo para Divan', message: 'La adrenalina gamer de Divan está cañona, pero si te la pasas desvelándote en el ranked, en la mañana vas a andar como zombi.' },
  },
  'CHR-06': {
    en: { title: 'Tips for Sheva', message: 'Sheva has precise formula calculations. Watch course Understanding goals to keep your GPA steady at the top.' },
    'en-slang': { title: 'Tips for Sheva', message: "Sheva's code logic is cracked. Keep your eyes on course Understanding to keep your GPA peak." },
    zh: { title: '给谢瓦的建议', message: '谢瓦这代码推演简直算无遗策！死盯各门课程理解度目标，这学期绩点第一非你莫属！' },
    ja: { title: 'シェヴァへのヒント', message: 'シェヴァの計算マジで精密すぎ！GPA首席をキープするために、科目理解度のノルマもきっちり追ってこ！' },
    'es-MX': { title: 'Consejo para Sheva', message: 'Sheva le sabe macizo a los números. Vigila las metas de Comprensión para que tu promedio siga en el mero top.' },
  },
  'CHR-07': {
    en: { title: 'Tips for Bhumi', message: 'Bhumi has immense stamina! Save energy reserves for grueling fieldwork and lab phases.' },
    'en-slang': { title: 'Tips for Bhumi', message: "Bhumi's stamina is absolute beast mode! Bank your energy reserves for heavy fieldwork phases." },
    zh: { title: '给布米的建议', message: '布米老哥这身体素质简直杠杠的！留足备用体力哈，野外大实习的时候可全指望它呢！' },
    ja: { title: 'ブミへのヒント', message: 'ブミのアニキ、体力めっちゃタフやん！過酷な野外実習に向けて、予備のスタミナしっかり温存しときや！' },
    'es-MX': { title: 'Consejo para Bhumi', message: '¡Nombre, compa Bhumi, traes una pila bárbara! Guarda reservas de energía, que para el trabajo de campo pesado se va a ocupar macizo.' },
  },
  'CHR-08': {
    en: { title: 'Tips for Mahika', message: 'Mahika faces heavy medical demands. Prioritize urgent tasks before mental burden crushes your mind.' },
    'en-slang': { title: 'Tips for Mahika', message: "Mahika's med grind is brutal. Clear emergency tasks first before mental burden crushes your brain." },
    zh: { title: '给玛希卡的建议', message: '玛希卡这医学生课业简直是人间地狱！在心理负担把脑子压爆之前，赶紧先把紧急任务清了！' },
    ja: { title: 'マヒカへのヒント', message: 'マヒカの医学部課題、鬼畜すぎ！メンタルやられる前に、緊急カルテから優先して終わらせよ！' },
    'es-MX': { title: 'Consejo para Mahika', message: 'La chinga de medicina de Mahika está pesadísima. Saca las tareas de urgencias antes de que la carga mental te haga tronar.' },
  },
  'CHR-09': {
    en: { title: 'Tips for Rendra', message: 'Rendra has mysterious tarot intuition. Stay cautious when night falls so your study steps do not falter.' },
    'en-slang': { title: 'Tips for Rendra', message: "Rendra's tarot intuition is mad mysterious. Stay sharp once night drops so your study plays don't slip up." },
    zh: { title: '给伦德拉的建议', message: '伦德拉这塔罗牌直觉神神叨叨的。晚上千万留个心眼，免得关键一步直接踩雷翻车！' },
    ja: { title: 'レンドラへのヒント', message: 'レンドラのタロット直感、マジで底知れないね。夜が来たら慎重に動いて、学業の手筋を踏み外さないでよ？' },
    'es-MX': { title: 'Consejo para Rendra', message: 'La vibra del tarot de Rendra está misteriosa. Ándate con ojo en la noche para no meter la pata en tus jugadas.' },
  },
  'CHR-10': {
    en: { title: 'Tips for Rasheed', message: 'Rasheed has blazing fast AI assistance, but do not let your AI model stall or crash mid-phase.' },
    'en-slang': { title: 'Tips for Rasheed', message: "Rasheed's AI co-pilot is blazing fast, but make sure your model doesn't crash out mid-phase!" },
    zh: { title: '给拉希德的建议', message: '拉希德的AI辅助简直起飞，但盯紧点别让大模型在阶段中途直接死机蓝屏了！' },
    ja: { title: 'ラシードへのヒント', message: 'ラシードのAIチート級に爆速だけど、フェーズの途中でモデルが熱暴走して落ちないようにね！' },
    'es-MX': { title: 'Consejo para Rasheed', message: 'La IA de Rasheed vuela, pero ponte trucha para que el modelo no se te crashee en plena sesión.' },
  },
  'CHR-11': {
    en: { title: 'Tips for Nindya', message: 'Nindya requires deep architectural focus. Finish small draft tasks to neatly unlock large A0 drafting sheets.' },
    'en-slang': { title: 'Tips for Nindya', message: 'Nindya needs laser architecture focus. Knock out small drafts to bust open the big A0 sheet locks.' },
    zh: { title: '给宁迪雅的建议', message: '宁迪雅做建筑通宵画图最吃专注力了！先把小型草图作业通了，大号A0描图纸自然就解开了！' },
    ja: { title: 'ニンディヤへのヒント', message: 'ニンディヤの図面設計は集中力が命！小さな下書きをサクッと潰して、大判A0製図のロックを解除しよ！' },
    'es-MX': { title: 'Consejo para Nindya', message: 'Nindya ocupa un foco bien clavado para la maqueta. Saca los borradores chicos para desbloquear los planos grandes de volada.' },
  },
  'CHR-12': {
    en: { title: 'Tips for Pia', message: 'Pia has exhilarating reagent synthesis! Mix lab formulas at the start of a new chapter for optimal study boosts.' },
    'en-slang': { title: 'Tips for Pia', message: "Pia's reagent brewing is so hyped! Mix up formulas at the start of the chapter for massive study buffs." },
    zh: { title: '给皮亚的建议', message: '皮亚这化学调配也太上头了！新章节刚开赶紧把药剂配齐，把学习增益全拉满！' },
    ja: { title: 'ピアへのヒント', message: 'ピアの試薬調合、超テンション上がる〜！章の初めにバフ薬を錬成して、勉強効率ガン上げしちゃお！' },
    'es-MX': { title: 'Consejo para Pia', message: '¡La química de Pia está bien chida! Mezcla fórmulas al mero inicio del capítulo para sacar bonos bien potentes.' },
  },
};
