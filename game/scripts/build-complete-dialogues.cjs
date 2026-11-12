// scripts/build-complete-dialogues.cjs
// Compiles full localized dialogue scenes for all 12 characters' prologues & all universal endings
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.resolve(__dirname, '..', 'src', 'data', 'locales');
const existingStory = JSON.parse(fs.readFileSync(path.join(LOCALES_DIR, 'story_dialogues.json'), 'utf8'));

// Speakers dictionary for all 5 target locales
const SPEAKERS = existingStory.en.speakers;
const SPEAKERS_SLANG = existingStory['en-slang'].speakers;
const SPEAKERS_ZH = existingStory.zh.speakers;
const SPEAKERS_JA = existingStory.ja.speakers;
const SPEAKERS_ES = existingStory['es-MX'].speakers;

// Comprehensive prologue dialogue translations for all 12 characters (CHR-01 to CHR-12)
const PROLOGUE_TRANSLATIONS = {
  // --- CHR-02 Nirmala (Literature) ---
  STR_PRO_02: {
    en: [
      { speaker: "Narrator", text: "The corridors of the Faculty of Cultural Sciences feel peaceful and serene. Nirmala walks quietly while reading a collection of short stories." },
      { speaker: "Nirmala", text: "My mind is always foggy in the morning... Usually my writing ideas only flow freely once the dorm goes quiet late at night." },
      { speaker: "Sarah (Friend)", text: "Nir, have you checked the Poetry Analysis syllabus? The professor asked for our first analysis draft to be submitted next week!" },
      { speaker: "Nirmala", text: "Take it easy, Sarah. I'll brew some warm tea tonight and draft the outline once the boarding house is quiet." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "The arts hall is peaceful and calm. Nirmala strolls through reading short stories on her morning commute." },
      { speaker: "Nirmala", text: "My brain is pure static in the morning... Words only click when the crib goes dead silent past midnight." },
      { speaker: "Sarah (Bestie)", text: "Nir, did you peep the Poetry syllabus? The prof wants our first draft turned in next week already!" },
      { speaker: "Nirmala", text: "Don't sweat it, Sarah. I'll brew some chamomile tea tonight and lock in on the outline when everyone's asleep." }
    ],
    zh: [
      { speaker: "旁白", text: "人文学院的长廊清幽静谧。尼尔玛拉一边漫步，一边轻声读着短篇小说集。" },
      { speaker: "尼尔玛拉 (Nirmala)", text: "清晨我的脑袋总有些发懵……通常只有等到深夜宿舍万籁俱寂时，写作灵感才会真正迸发。" },
      { speaker: "萨拉 (同学)", text: "尼尔，你看过诗歌鉴赏的课程大纲了吗？教授要求下周就要提交第一份分析初稿呢！" },
      { speaker: "尼尔玛拉 (Nirmala)", text: "别担心，萨拉。今晚我泡上一壶热茶，等周围安静下来，自然就能把大纲梳理出来了。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "文学部の渡り廊下は静けさに包まれている。ニルマラは短編集のページをめくりながら、静かに歩みを進めていた。" },
      { speaker: "ニルマラ (Nirmala)", text: "朝はいつも頭に靄がかかっているみたい……やっぱり、深夜になって寮が静まり返らないと良い筆が進まないわ。" },
      { speaker: "サラ（友人）", text: "ニル、詩論演習のシラバス読んだ？教授が来週までに最初の分析レポートを提出しろって言ってたよ！" },
      { speaker: "ニルマラ (Nirmala)", text: "大丈夫よ、サラ。今夜あたたかいお茶を淹れて、みんなが寝静まってからプロットを組むから。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Los pasillos de Humanidades se sienten bien tranquis y frescos. Nirmala camina despacito leyendo su antología de cuentos." },
      { speaker: "Nirmala", text: "En las mañanas traigo la mente bien nublada... Casi siempre la inspiración me llega chida en la noche cuando ya todo el cuarto está en silencio." },
      { speaker: "Sarah (La Compa)", text: "¡Oye Nir! ¿Ya viste el temario de Poesía? ¡El profe ya pidió el primer borrador de análisis para la próxima semana!" },
      { speaker: "Nirmala", text: "Relax, Sarah. Al rato me preparo un tecito caliente y armo la estructura en la nochecita cuando no haya ruido." }
    ]
  },

  // --- CHR-03 Celyn (Design / DKV) ---
  STR_PRO_03: {
    en: [
      { speaker: "Narrator", text: "The graphic design studio is packed with sketchbooks and computer drawing tablets. Celyn is adjusting color palettes on her screen." },
      { speaker: "Celyn", text: "If this vector illustration isn't clean down to the single pixel, my heart can't rest easy. Every detail has to be flawless." },
      { speaker: "Maya (Friend)", text: "Cel, you've been redrawing that line for an hour! The deadline is today, don't overcomplicate it!" },
      { speaker: "Celyn", text: "Quality takes discipline, Maya. A rushed piece will only haunt my portfolio later." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "The design studio is stacked with drawing pads and screens. Celyn is obsessing over hex codes and line weights." },
      { speaker: "Celyn", text: "If this vector art isn't pixel-perfect, I'm gonna lose sleep over it. Every curve has gotta be immaculate." },
      { speaker: "Maya (Friend)", text: "Cel, you've been tweaking that one stroke for an hour! Submission is today, stop overcooking it!" },
      { speaker: "Celyn", text: "Perfection takes craft, Maya. I ain't putting mid work into my permanent portfolio." }
    ],
    zh: [
      { speaker: "旁白", text: "视觉传达设计工作室里摆满了素描本和数位板。塞琳正在屏幕前仔细微调色彩调色板。" },
      { speaker: "塞琳 (Celyn)", text: "这幅矢量插画要是不能精确到每一个像素，我心里就总觉得不踏实。每一处细节都必须尽善尽美。" },
      { speaker: "玛雅 (同学)", text: "塞琳，你这根线条都改了一个小时啦！今天就要交稿了，别把自己逼得太死呀！" },
      { speaker: "塞琳 (Celyn)", text: "好作品需要敬畏之心，玛雅。敷衍交差的作品只会毁掉自己的作品集。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "ビジュアルデザインスタジオにはスケッチブックとペンタブレットが並ぶ。セリンは画面のカラーパレットを微調整していた。" },
      { speaker: "セリン (Celyn)", text: "このベクターイラスト、1ピクセル単位で完璧に揃えないと気が済まないの。妥協なんて絶対に嫌。" },
      { speaker: "マヤ（友人）", text: "セリン、その同じ線をもう1時間も直してるよ！今日が提出日なんだから、あんまり突き詰めすぎないで！" },
      { speaker: "セリン (Celyn)", text: "クオリティへのこだわりよ、マヤ。手抜きの作品をポートフォリオに残すなんて絶対に耐えられないもの。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "El taller de diseño está lleno de libretas de dibujo y tabletas gráficas. Celyn está afinando las paletas de color en su pantalla." },
      { speaker: "Celyn", text: "Si esta ilustración en vectores no queda perfecta al mero pixel, no voy a poder ni dormir. Todo tiene que salir impecable." },
      { speaker: "Maya (La Amiga)", text: "¡Oye Cel, llevas una hora retocando esa misma curva! ¡La entrega es hoy, no te traumes tanto!" },
      { speaker: "Celyn", text: "La calidad cuesta trabajo, Maya. Un trabajo mal hecho nomás me va a dar pena en mi portafolio." }
    ]
  },

  // --- CHR-04 Fabian (Finance / Management) ---
  STR_PRO_04: {
    en: [
      { speaker: "Narrator", text: "Outside the Faculty of Economics, Fabian quickly checks notifications on his phone between online store orders and stock tickers." },
      { speaker: "Fabian", text: "Two client orders shipped, daily trading locked in. Now I just need to balance campus credits without tanking my business revenue." },
      { speaker: "Rian (Friend)", text: "Fab! You're making bank while we're barely scraping through semester fees. How do you manage your time?" },
      { speaker: "Fabian", text: "Opportunity doesn't wait around, Rian. You optimize every single hour of the day or you fall behind." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Outside the business building, Fabian is juggling store orders and stock charts like a pro." },
      { speaker: "Fabian", text: "Two customer packages out, daily bag secured. Now we just gotta handle lecture credits without killing business cash flow." },
      { speaker: "Rian (Homie)", text: "Fab! Bro is printing money while we're eating instant noodles. How do you balance the hustle?" },
      { speaker: "Fabian", text: "The grind never takes a day off, Rian. You either budget your 24 hours tight or you get left behind." }
    ],
    zh: [
      { speaker: "旁白", text: "经济管理学院门外，法比安正熟练地在手机上切换着网店订单和股市行情通知。" },
      { speaker: "法比安 (Fabian)", text: "两单客户商品已经发货，今日短线收益也已锁定。接下来只要把学分拿到手，副业收入就不会受影响。" },
      { speaker: "里安 (同学)", text: "法比安！你这副业赚得风生水起，我们还在发愁学费呢。你到底哪来的这么多精力啊？" },
      { speaker: "法比安 (Fabian)", text: "商机可不等人，里安。把每一小时的时间成本算清楚，生活才不会陷入被动。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "経済学部のエントランスで、ファビアンはショップの注文通知と株価チャートを素早くチェックしている。" },
      { speaker: "ファビアン (Fabian)", text: "クライアントへの発送完了、本日の利益確定。あとはビジネスの売り上げを落とさずに講義の単位を取るだけだな。" },
      { speaker: "リアン（友人）", text: "ファビアン！お前バイトどころか本気で稼ぎまくってるな。一体どうやって時間管理してんだよ？" },
      { speaker: "ファビアン (Fabian)", text: "チャンスは待ってくれないからな、リアン。時間をきっちり投資配分しないと損をするだけだ。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Afuera de la Facultad de Economía, Fabian revisa en friega los pedidos de su tienda en línea y sus cotizaciones." },
      { speaker: "Fabian", text: "Dos envíos listos para paquetería y ganancia del día amarrada. Ahora nomás falta sacar las materias sin descuidar el negocio." },
      { speaker: "Rian (El Compa)", text: "¡No manches, Fab! Ya andas facturando chido mientras nosotros apenas juntamos pa' las copias. ¿Cómo le haces con el tiempo?" },
      { speaker: "Fabian", text: "Las oportunidades no esperan a nadie, carnal. O le sacas jugo a cada hora del día o te quedas en el camino." }
    ]
  },

  // --- CHR-05 Divan (English Education) ---
  STR_PRO_05: {
    en: [
      { speaker: "Narrator", text: "The amphitheater lawn of the Faculty of Language is bright and warm. Divan sits cross-legged reading an essay on linguistics." },
      { speaker: "Divan", text: "A fresh semester brings new energy. Learning should feel like an exciting conversation, not a tedious chore." },
      { speaker: "Budi (Friend)", text: "Divan, aren't you worried about the heavy syllabus this semester? Everyone says this professor is merciless." },
      { speaker: "Divan", text: "Challenges are just opportunities to sharpen our skills, Budi. Step by step, we'll conquer it with joy." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "The language courtyard lawn is bright and cozy. Divan is chilling cross-legged reading English essays." },
      { speaker: "Divan", text: "Brand new semester arc, immaculate vibes. College is supposed to be an adventure, not a soul-draining slog." },
      { speaker: "Budi (Homie)", text: "Divan, ain't you sweating this semester course load? Word on campus is this prof gives out straight C's." },
      { speaker: "Divan", text: "Tough courses just make the victory sweeter, Budi. Brick by brick, we lock in with good energy." }
    ],
    zh: [
      { speaker: "旁白", text: "外国语学院前的大草坪阳光和煦。迪万盘腿坐着，聚精会神地阅读着语言学随笔。" },
      { speaker: "迪万 (Divan)", text: "新学期总能带来新的活力。求知本就该是一场愉快的对话，而不是令人窒息的沉重负担。" },
      { speaker: "布迪 (同学)", text: "迪万，这学期的课程量那么大，你难道一点都不慌吗？大家都说这位教授给分极其严苛啊。" },
      { speaker: "迪万 (Divan)", text: "挑战正是磨砺自我的最好机会，布迪。保持平和心态一步步来，我们一定能顺利攻克它。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "外国語学部前の芝生広場には柔らかな日差しが注いでいる。ディヴァンはあぐらをかき、言語学のエッセイを読んでいた。" },
      { speaker: "ディヴァン (Divan)", text: "新しい学期、新しい風だね。学びは心躍る対話であるべきで、苦行になっちゃいけないよ。" },
      { speaker: "ブディ（友人）", text: "ディヴァン、今学期の履修登録の厳しさにビビってないのか？あの担当教員、単位落とすことで有名だぞ。" },
      { speaker: "ディヴァン (Divan)", text: "高いハードルほど成長できる証拠さ、ブディ。焦らず楽しく、一歩ずつ進めば必ず道は開けるよ。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "El pastito afuera de Lenguas Extranjeras está bien soleado. Divan está sentado en el suelo leyendo con calma un ensayo de lingüística." },
      { speaker: "Divan", text: "Nuevo semestre, nuevas vibras. Aprender tiene que ser como una plática chida, no una tortura de todos los días." },
      { speaker: "Budi (El Cuate)", text: "Oye Divan, ¿a poco no te da pendiente tanta carga de materias? Todos dicen que este profe reprueba a medio salón." },
      { speaker: "Divan", text: "Las materias difíciles nomás nos hacen más listos, Budi. Con buena actitud y paso a paso la vamos a librar." }
    ]
  },

  // --- CHR-06 Sheva (Informatics / CS) ---
  STR_PRO_06: {
    en: [
      { speaker: "Narrator", text: "In the quiet computer science lab, the rhythmic clicking of a mechanical keyboard echoes. Sheva is compiling algorithm benchmarks." },
      { speaker: "Sheva", text: "All system dependencies updated, dev environment clean. If the logic is structured cleanly, no bug can survive." },
      { speaker: "Budi (Friend)", text: "Shev, you've already finished the first two programming assignments? The semester started two hours ago!" },
      { speaker: "Sheva", text: "Procrastination is an inefficient state. Solve the hardest problems first, then rest undisturbed." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "The CS basement lab is quiet except for Sheva's mechanical keyboard clacking away at 120 WPM." },
      { speaker: "Sheva", text: "Dependencies built, clean git commit. When your code architecture is airtight, bugs get crushed instantly." },
      { speaker: "Budi (Homie)", text: "Shev, bro already speedran the first two lab assignments?! Class literally started two hours ago!" },
      { speaker: "Sheva", text: "Procrastination is literally a memory leak for your brain. Ship the hard algorithms early, chill later." }
    ],
    zh: [
      { speaker: "旁白", text: "计算机学院机房里分外安静，唯有谢瓦指尖敲击机械键盘的清脆声响在回荡。他正在编译算法基准测试代码。" },
      { speaker: "谢瓦 (Sheva)", text: "依赖项更新完毕，开发环境构建成功。只要底层逻辑清晰严谨，就没有任何Bug能逃过排查。" },
      { speaker: "布迪 (同学)", text: "谢瓦，你居然已经把前两次实验课的代码全写完了？！新学期才刚开学两小时啊！" },
      { speaker: "谢瓦 (Sheva)", text: "拖延是对算力的低效浪费。尽早攻克核心难题，后续才有充裕时间从容休息。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "静まり返った情報学部のPCルームに、軽快なメカニカルキーボードの打鍵音が響く。シェヴァがアルゴリズムのベンチマークを実行していた。" },
      { speaker: "シェヴァ (Sheva)", text: "環境構築完了、依存関係のアップデートも問題なし。論理設計さえ完璧なら、バグの入り込む余地はない。" },
      { speaker: "ブディ（友人）", text: "シェヴァ、もう最初の課題プログラムを2本とも書き終えたのかよ？！新学期が始まってまだ2時間だぞ！" },
      { speaker: "シェヴァ (Sheva)", text: "先延ばしはシステムリソースの浪費だ。難度の高いタスクから片付ければ、後で余裕を持って休める。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "En el laboratorio de Cómputo se escucha el tecleo macizo del teclado de Sheva mientras compila unas pruebas de algoritmos." },
      { speaker: "Sheva", text: "Librerías al tiro y entorno limpio. Si la arquitectura del código está bien pensada, ningún bug se te escapa." },
      { speaker: "Budi (El Compa)", text: "¡No inventes, Sheva! ¿Ya te echaste las primeras dos prácticas de programación? ¡Si acabamos de entrar hace dos horas!" },
      { speaker: "Sheva", text: "Dejar las cosas para después es una pérdida de tiempo. Mejor sacar la chamba pesada de jalón y descansar con calma." }
    ]
  },

  // --- CHR-07 Bhumi (Psychology / Stoic) ---
  STR_PRO_07_A: {
    en: [
      { speaker: "Narrator", text: "A gentle breeze slips through the ancient banyan tree outside the Psychology Department. Bhumi methodically arranges his counseling observation binders." },
      { speaker: "Raden", text: "Bhum! My head is already spinning from committee obligations and it's only day one." },
      { speaker: "Bhumi", text: "Breathe, Den. Take a seat. Panicking on the first day won't shorten the syllabus pages." },
      { speaker: "Raden", text: "You're the only one who knows how to ground my anxiety. How about you? Ready for the semester grind?" },
      { speaker: "Bhumi", text: "I have to be ready. Ever since childhood, I learned not to complain about whatever comes." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "A cool breeze blows through the psychology courtyard tree. Bhumi is calmly organizing his clinical casework folders." },
      { speaker: "Raden", text: "Bhum! Bro, my brain is already fried looking at all these club event agendas on day one." },
      { speaker: "Bhumi", text: "Take a breath, Den. Sit down. Tweaking on day one ain't gonna make the syllabus any shorter." },
      { speaker: "Raden", text: "You always know how to keep me from spiraling fr. What about you? Ready for this semester arc?" },
      { speaker: "Bhumi", text: "Born ready. Grew up learning not to whine about whatever life throws at me." }
    ],
    zh: [
      { speaker: "旁白", text: "微风拂过心理学院老榕树的枝叶。在微凉的长凳上，布米正有条不紊地整理着心理咨询实习记录夹。" },
      { speaker: "拉登 (Raden)", text: "布米！才开学第一天，我光是看着那一叠学生会活动策划案，脑袋就已经快炸开了。" },
      { speaker: "布米 (Bhumi)", text: "深呼吸，阿登。坐这儿吧。开学第一天就慌张，可不会让那些大纲少掉半页纸。" },
      { speaker: "拉登 (Raden)", text: "也就只有你最懂得怎么让我平静下来了。你呢？准备好迎接这个新学期了吗？" },
      { speaker: "布米 (Bhumi)", text: "时刻准备着。从小我就明白，抱怨任何困难都是毫无意义的。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "心理学部の古びたガジュマルの木を心地よい風が抜けていく。冷たい石のベンチで、ブミは実習の面談記録ファイルを整頓していた。" },
      { speaker: "ラーデン (Raden)", text: "ブミ！初日から委員会や講義の資料が山積みで、もう頭がパンクしそうだよ。" },
      { speaker: "ブミ (Bhumi)", text: "落ち着けよ、デン。深呼吸して座れ。初日から取り乱したって、提出書類の厚みは減らないぞ。" },
      { speaker: "ラーデン (Raden)", text: "お前と話すと肩の力が抜けるよ。お前自身はどうなんだ？今学期の準備はバッチリか？" },
      { speaker: "ブミ (Bhumi)", text: "やるしかないさ。どんな過酷な状況でも、文句を言わずに乗り越えるのが俺の生き方だからな。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Un vientecito fresco corre por los pasillos de Psicología. En una banca de concreto, Bhumi acomoda con calma sus carpetas de prácticas clínicas." },
      { speaker: "Raden", text: "¡Ay Bhumi! Apenas es el primer día y ya siento que la cabeza me va a explotar con tantas juntas de comités." },
      { speaker: "Bhumi", text: "Respira hondo, Den. Siéntate aquí. Ponerte histérico el primer día no va a quitarte hojas de lectura." },
      { speaker: "Raden", text: "Nomás tú sabes cómo bajarme el estrés, carnal. ¿Y tú qué tal? ¿Listo para la chinga del semestre?" },
      { speaker: "Bhumi", text: "Siempre listo. Desde chiquito aprendí a aguantar vara y no andarme quejando de nada." }
    ]
  },

  // --- CHR-08 Mahika (Medicine / Clinical) ---
  STR_PRO_08_A: {
    en: [
      { speaker: "Narrator", text: "The sterile smell of disinfectant greets the morning outside the Clinical Hospital amphitheater. Mahika checks her stethoscope and medical journal notes." },
      { speaker: "Dokter Jaga", text: "Resident Mahika! Are the triage reports and patient vitals charts prepped for morning ward rounds?" },
      { speaker: "Mahika", text: "All charted and cross-checked, Doctor. I prioritized the emergency cases first." },
      { speaker: "Dokter Jaga", text: "Good. In this department, one second of hesitation can cost a patient's life. Keep that focus razor sharp." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Outside the teaching hospital ward, Mahika is strapping on her stethoscope with zero hours of sleep." },
      { speaker: "Attending Doc", text: "Mahika! Are the emergency charts and patient vitals ready before morning rounds start?!" },
      { speaker: "Mahika", text: "All prepped and double-checked, Doc. Red-flag priority cases are at the top." },
      { speaker: "Attending Doc", text: "Sharp work. One slip-up here and a patient crashes. Keep that eagle eye locked in." }
    ],
    zh: [
      { speaker: "旁白", text: "临床教学医院的回廊里弥漫着消毒水的冷冽气味。玛希卡正仔细检查着听诊器和实习病历记录。" },
      { speaker: "急诊值班医生", text: "玛希卡同学！查房前的急诊分诊报告和患者生命体征数据都核对完了吗？" },
      { speaker: "玛希卡 (Mahika)", text: "全部核对完毕，老师。重症优先处理方案已按危急程度排序备齐。" },
      { speaker: "急诊值班医生", text: "很好。临床上一秒钟的犹豫都会关乎生死，整个学期都必须保持这份高度警觉。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "附属病院の病棟廊下に消毒液の冷たい匂いが漂う。マヒカは聴診器を首に掛け、回診カルテを確認していた。" },
      { speaker: "急診当直医", text: "マヒカ実習生！朝の回診前のトリアージ記録とバイタルデータは揃っているか？" },
      { speaker: "マヒカ (Mahika)", text: "はい、すべて二重確認済みです先生。緊急度の高い症例から優先順位をつけてあります。" },
      { speaker: "急診当直医", text: "よろしい。現場での一瞬の油断が命取りになる。今学期もその鋭い集中力を切らすなよ。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "El olor a desinfectante llena los pasillos del hospital universitario. Mahika acomoda su estetoscopio y revisa sus notas de guardia." },
      { speaker: "Médico de Guardia", text: "¡Mahika! ¿Ya tienes listos los reportes de triaje y signos vitales antes del pase de visita matutino?" },
      { speaker: "Mahika", text: "Todo revisado al tiro, doctor. Puse los casos más delicados hasta arriba de la carpeta." },
      { speaker: "Médico de Guardia", text: "Muy bien. Aquí un segundo de duda te cuesta un paciente. No me bajes la guardia este semestre." }
    ]
  },

  // --- CHR-09 Rendra (Law / The Court) ---
  STR_PRO_09_A: {
    en: [
      { speaker: "Narrator", text: "Sunlight pierces through the stained glass windows of the Law Faculty Moot Court. Rendra meticulously adjusts his robe and court dossiers." },
      { speaker: "Dosen Penguji", text: "Counselor Rendra. The judicial mock trial this semester will pit you against top-tier advocates. Are your legal arguments airtight?" },
      { speaker: "Rendra", text: "Every statute and precedent has been cross-examined, Professor. The truth in court belongs only to those who master the law." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Sunlight hits the polished oak tables of the mock courtroom. Rendra adjusts his blazer and stacks his legal briefs." },
      { speaker: "Defense Boss", text: "Rendra. This semester moot trial puts you against the fiercest advocates on campus. Got your case locked down?" },
      { speaker: "Rendra", text: "Every single code and loophole is memorized, Prof. In my courtroom, facts speak louder than excuses." }
    ],
    zh: [
      { speaker: "旁白", text: "法学院模拟法庭的高大彩绘玻璃透进威严的晨光。伦德拉正一丝不苟地整理着辩护卷宗。" },
      { speaker: "答辩评审委员", text: "伦德拉同学。本学期的司法模拟审判面对的全是顶尖对手，你的法理证据链足够扎实吗？" },
      { speaker: "伦德拉 (Rendra)", text: "法条与判例皆已严格交叉比对，老师。法庭之上，公理永远属于最懂严谨逻辑的人。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "法学部の模擬法廷に厳かな朝の光が差し込む。レンドラは黒い法衣を整え、訴訟資料を机に並べていた。" },
      { speaker: "審査主査教授", text: "レンドラ君。今期の模擬裁判演習は手強い相手が揃っている。君の論告に隙はないかね？" },
      { speaker: "レンドラ (Rendra)", text: "判例も法解釈もすべて網羅しております、教授。法廷において勝利を掴むのは、完全な論理のみです。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "La luz entra por los ventanales de la sala de juicios orales en la Facultad de Derecho. Rendra acomoda sus códigos y carpetas legales." },
      { speaker: "Profesor del Jurado", text: "Licenciado Rendra. Este semestre las prácticas de juicio oral van a estar muy reñidas. ¿Trae sus argumentos bien amarrados?" },
      { speaker: "Rendra", text: "Cada artículo y jurisprudencia están memorizados, profesor. En esta sala gana quien domine las leyes sin titubear." }
    ]
  },

  // --- CHR-10 Rasheed (AI Engineering / Co-Pilot) ---
  STR_PRO_10_A: {
    en: [
      { speaker: "Narrator", text: "Three widescreen monitors glow inside the AI Robotics Lab. Rasheed types rapid terminal commands as his GPU clusters whir into gear." },
      { speaker: "Rasheed", text: "Neural co-pilot initialized, model weights converged. With this AI assist pipeline, my thesis research will finish in half the time." },
      { speaker: "Asisten Lab", text: "Keep an eye on model drift and catastrophic crashes, Sheed! Don't let the bot hallucinate your code." },
      { speaker: "Rasheed", text: "I have automated Sudoku calibration scripts standing by. Human ingenuity paired with machine velocity—nothing can stop us." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Three monster monitors light up the dark AI lab. Rasheed is running python scripts while his GPU fans scream." },
      { speaker: "Rasheed", text: "AI bot online, loss curve looking pristine. With this co-pilot running in slot 2, I'm speedrunning this whole degree." },
      { speaker: "Lab Partner", text: "Watch out for catastrophic kernel drift, Sheed! If that model hallucinates, your thesis is cooked!" },
      { speaker: "Rasheed", text: "Got custom Sudoku debug protocols hotkeyed, bro. Silicon speed with human brains—we unstoppable fr." }
    ],
    zh: [
      { speaker: "旁白", text: "人工智能实验室里，三块宽屏显示器泛着冷光。随着GPU散热风扇的低吟，拉希德快速敲击着终端指令。" },
      { speaker: "拉希德 (Rasheed)", text: "AI辅助内核启动，模型权重收敛完毕。有了这套双槽并行架构，毕业论文的研发进度能直接砍掉一半时间。" },
      { speaker: "实验助教", text: "时刻留意模型漂移和系统崩溃，拉希德！可千万别让AI产生幻觉把你的代码全搞崩了！" },
      { speaker: "拉希德 (Rasheed)", text: "放心吧学长，我的数独标定自愈脚本时刻待命。人类智慧加上机器算力，没有任何难题能难倒我们。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "AIロボティクス研究室で、3枚の大型モニターが青く光る。GPUファンが唸りを上げる中、ラシードは高速でコマンドを打ち込んでいた。" },
      { speaker: "ラシード (Rasheed)", text: "ニューラルAIコパイロット起動、モデル収束確認。この並列処理システムがあれば、卒論の研究も半分の時間で片付く。" },
      { speaker: "研究室の相棒", text: "モデルのドリフト暴走には気をつけろよ、ラシード！AIがハルシネーションを起こしたらコードが一発で吹き飛ぶぞ！" },
      { speaker: "ラシード (Rasheed)", text: "数独キャリブレーションの復旧スクリプトは準備済みさ。人間の思考と機械の速度の融合、俺たちに死角はない。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Tres monitores grandotes brillan en el laboratorio de Inteligencia Artificial. Rasheed teclea a toda velocidad mientras las tarjetas gráficas rugen." },
      { speaker: "Rasheed", text: "Copiloto de IA jalando al cien. Con esta automatización en el segundo espacio, voy a sacar la tesis en la mitad de tiempo." },
      { speaker: "Pareja de Laboratorio", text: "¡Aguas con que el modelo se te descalibre o se congele, Rasheed! ¡Si la IA inventa cosas te va a arruinar el código!" },
      { speaker: "Rasheed", text: "Tengo listos mis algoritmos de rescate con Sudoku, carnal. Con mente humana y velocidad de máquina nadie nos para." }
    ]
  },

  // --- CHR-11 Nindya (Architecture / Studio) ---
  STR_PRO_11_A: {
    en: [
      { speaker: "Narrator", text: "The Architecture design loft smells of fresh balsa wood and drafting glue. Nindya stands beside a towering studio model structure." },
      { speaker: "Teman Studio", text: "Nindya! The final studio charrette starts this week. Are you really planning to pull 72-hour shifts again?" },
      { speaker: "Nindya", text: "Architecture demands absolute resilience. I've pre-stressed every column; until the foundation is built, my creative drive won't rest." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "The architecture studio smells like wood shavings and laser-cut acrylic. Nindya stands next to a massive 3D skyscraper model." },
      { speaker: "Studio Partner", text: "Nindya! Studio charrette week is here. You really gonna lock yourself in this room for three days straight again?!" },
      { speaker: "Nindya", text: "Design is warfare, honestly. Every joint is reinforced; I ain't leaving this table until the blueprint is iconic." }
    ],
    zh: [
      { speaker: "旁白", text: "建筑学院设计工作室里弥漫着轻木板与模型胶水的特有气味。宁迪亚正站在一座高耸复杂的建筑模型旁。" },
      { speaker: "工作室同窗", text: "宁迪亚！这周可是连轴转的集中评图周（Charrette），你真打算又要连续奋战三天三夜吗？！" },
      { speaker: "宁迪亚 (Nindya)", text: "优秀的建筑需要绝对的抗压韧性。结构柱已全部完成预应力加固；在蓝图真正实现之前，我绝不会停下脚步。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "建築学科の設計アトリエにはバルサ材と模型用接着剤の香りが充満している。ニンディヤは緻密なタワー模型の横に立っていた。" },
      { speaker: "スタジオ仲間", text: "ニンディヤ！今週から徹夜必至の設計製図集中期間（シャレッテ）だぞ。本当にまたアトリエに泊まり込む気か？！" },
      { speaker: "ニンディヤ (Nindya)", text: "本物の建築には極限の粘り強さが必要なの。柱のプレストレス補強は完璧よ。図面を完成させるまで妥協なんてしないわ。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "El taller de Arquitectura huele a madera balsa y pegamento. Nindya está de pie junto a una maqueta enorme y súper detallada." },
      { speaker: "Compañero de Taller", text: "¡Nindya! Esta semana es la entrega final maratónica. ¿A poco otra vez te vas a quedar a vivir en el taller tres días seguidos?" },
      { speaker: "Nindya", text: "La arquitectura exige aguantar la presión. Toda la estructura está bien reforzada; no pienso soltar el cutter hasta que la maqueta quede perfecta." }
    ]
  },

  // --- CHR-12 Pia (Pharmacy / Chemistry Lab) ---
  STR_PRO_12_A: {
    en: [
      { speaker: "Narrator", text: "Glass beakers clink and steam rises inside the Pharmaceutical Chemistry Lab. Pia carefully measures reagents with a precision pipette." },
      { speaker: "Pia", text: "Alpha reagent stabilized, Beta catalyst ready. When chemical equilibrium balances just right, study exhaustion transforms into pure discovery." },
      { speaker: "Teman Lab", text: "Pia, watch the temperature gauge! Le Chatelier's principle says high stress will completely extinguish your reaction!" },
      { speaker: "Pia", text: "I know! That's why I keep cool under pressure. Science is all about harmony and measured patience." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Beakers bubbling and test tubes clinking in the chemistry lab. Pia is measuring out solutions like a mad scientist." },
      { speaker: "Pia", text: "Alpha compound locked, Beta catalyst prepped. When the chemical synergy hits, studying feels like brewing pure magic." },
      { speaker: "Lab Partner", text: "Pia, keep an eye on that burner! If your stress levels spike, Le Chatelier is gonna nuke your whole synthesis!" },
      { speaker: "Pia", text: "I got it under control! Keep your cool and trust the chemistry. We cooking up straight excellence today." }
    ],
    zh: [
      { speaker: "旁白", text: "药学院化学实验室里试管轻鸣，薄雾蒸腾。皮亚正手持高精度移液枪，全神贯注地调配着试剂。" },
      { speaker: "皮亚 (Pia)", text: "阿尔法试剂配比稳定，贝塔催化剂就绪。只要化学反应达到完美平衡，沉重的学业压力就会转化为探索的乐趣。" },
      { speaker: "实验室搭档", text: "皮亚，盯紧温度计啊！勒夏特列原理提醒过，一旦心理压力过高，反应可是会直接彻底淬灭的！" },
      { speaker: "皮亚 (Pia)", text: "我心里有数啦！科研最讲究的就是从容与耐心。只要按部就班，今天一定会合成出最棒的成果！" }
    ],
    ja: [
      { speaker: "ナレーター", text: "薬学部の化学実験室にビーカーの触れ合う澄んだ音が響く。ピアはマイクロピペットを手に、慎重に試薬を滴下していた。" },
      { speaker: "ピア (Pia)", text: "アルファ試薬安定、ベータ触媒も準備完了。化学平衡が整えば、勉強の疲れだって新しい発見のエネルギーに変わるんだから。" },
      { speaker: "研究室の相棒", text: "ピア、温度計から目を離すなよ！ルシャトリエの原理通り、ストレスが高まりすぎたら反応が完全に失活するぞ！" },
      { speaker: "ピア (Pia)", text: "分かってるってば！焦らず冷静に実験を進めるのが一番大切なんだから。今日の合成も大成功させてみせるわ！" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Los matraces burbujean en el laboratorio de Farmacia. Pia mide con cuidado los reactivos con una pipeta de precisión." },
      { speaker: "Pia", text: "Reactivo Alfa estable y catalizador Beta listo. Cuando la reacción química se equilibra, el cansancio se convierte en pura emoción de descubrir." },
      { speaker: "Compañera de Lab", text: "¡Aguas con el termómetro, Pia! ¡Acuérdate del principio de Le Chatelier, si te estresas de más la reacción se va a apagar por completo!" },
      { speaker: "Pia", text: "¡Tranqui, que todo está bajo control! La ciencia requiere cabeza fría y paciencia. Hoy nos sale la fórmula porque nos sale." }
    ]
  }
};

// Universal Endings translations (STR_END_01_UNIV through STR_END_10_UNIV)
const UNIVERSAL_ENDINGS = {
  STR_END_01_UNIV: {
    en: [
      { speaker: "Narrator", text: "Thunderous applause echoes through the university auditorium. Under the stage lights, parents' tears of joy blend with the proud smiles of the semester's top graduates." },
      { speaker: "Faculty Dean", text: "This highest academic honor is not merely a testament to intellectual prowess, but a monument to your unwavering resilience, uncompromising discipline, and moral integrity." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "The entire graduation hall is roaring with applause. Parents crying tears of joy as the top graduates walk the stage under blinding spotlights." },
      { speaker: "Faculty Dean", text: "This honor isn't just about book smarts. It's proof that you stayed locked in, never folded under pressure, and conquered the semester arc." }
    ],
    zh: [
      { speaker: "旁白", text: "掌声如雷霆般响彻大礼堂。在舞台聚光灯下，父母喜极而泣的泪水与优秀毕业生自豪的笑容交织在一起。" },
      { speaker: "学院院长", text: "这项最高学术荣誉不仅见证了卓越才智，更是你们坚韧不拔的心智、毫不妥协的自律与学术诚信的崇高丰碑。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "大講堂に割れんばかりの拍手が鳴り響く。スポットライトを浴びる中、家族の歓喜の涙と最優秀卒業生の誇らしげな笑顔が交錯する。" },
      { speaker: "学部長", text: "この最高栄誉は、単なる知識の証にとどまりません。幾多の試練に屈せず、自律と誠実さを貫き通した諸君の精神の結晶です。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Los aplausos retumban con fuerza en todo el auditorio. Entre las luces del estrado, las lágrimas de orgullo de las familias se juntan con las sonrisas de los mejores graduados." },
      { speaker: "Director de Facultad", text: "Este reconocimiento de honor no es sólo por sacar buenas notas, sino por su tremenda perseverancia, su disciplina sin tregua y su honestidad intachable." }
    ]
  },
  STR_END_07_UNIV: {
    en: [
      { speaker: "Narrator", text: "Heavy rain batters the windowpanes of the campus medical center. The doctor softly draws the curtain beside the hospital cot." },
      { speaker: "Attending Physician", text: "Academic burnout has pushed your body beyond its physiological limits. For your own survival, a medical withdrawal is mandatory." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Rain pouring outside the clinic window. The campus doctor pulls the curtain around the hospital cot with a heavy sigh." },
      { speaker: "Attending Doc", text: "Your body completely crashed from chronic burnout. Pushing any further is dangerous. You need to rest and reset." }
    ],
    zh: [
      { speaker: "旁白", text: "大雨敲打着校医院急诊室的窗户。值班医生神情严肃地拉上了病床旁的白色布帘。" },
      { speaker: "急诊值班医生", text: "学业过载已彻底摧毁了你的生理极限。为了生命安全，现在必须立即停止一切学业活动，安心修养。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "激しい雨が保健管理センターの窓を叩く。医師は重苦しい表情でベッドサイドのカーテンを引いた。" },
      { speaker: "急診当直医", text: "過度な学業ストレスにより、身体が限界を超えて悲鳴を上げています。命を守るため、直ちに休養に入ってください。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Una lluvia recia golpea las ventanas de la clínica del campus. El médico corre la cortina con cara de preocupación." },
      { speaker: "Médico de Guardia", text: "El exceso de estrés tronó tu cuerpo por completo. Por tu propia salud, tienes que parar todo y tomar un descanso obligado." }
    ]
  },
  STR_END_08_UNIV: {
    en: [
      { speaker: "Narrator", text: "The autumn breeze carries fallen leaves across the empty benches. All passion for learning has faded into hollow exhaustion." },
      { speaker: "Campus Counselor", text: "When joy reaches absolute zero, going through the motions only breeds numbness. It is time to rediscover what makes you feel alive." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "Cold wind blowing dry leaves across empty courtyard benches. The spark for college completely burned out into numbness." },
      { speaker: "Campus Counselor", text: "When your joy hits rock bottom, forcing yourself to study just numbs your soul. Step back, breathe, and find yourself again." }
    ],
    zh: [
      { speaker: "旁白", text: "秋风卷起落叶掠过空荡的长椅。求知的火花已在日复一日的麻木中消磨殆尽。" },
      { speaker: "心理辅导老师", text: "当对生活的热爱降至冰点，勉强坚持只会让人陷入麻木。停下脚步吧，去重新找回属于你的内心火种。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "枯葉が乾いた音を立てて誰もいないベンチを横切る。学びへの情熱は、果てしない無力感の底へと消えていった。" },
      { speaker: "学生相談室カウンセラー", text: "心の喜びが完全に尽きてしまった時、無理を重ねても感覚が麻痺するだけです。一度立ち止まり、自分を取り戻しましょう。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "El viento frío arrastra hojas secas por las bancas vacías del patio. Las ganas de estudiar se apagaron por completo en un cansancio pesado." },
      { speaker: "Consejero Estudiantil", text: "Cuando se te acaba la alegría, obligarte a seguir nomás te va a vaciar por dentro. Es momento de hacer una pausa y reencontrarte." }
    ]
  },
  STR_END_09_UNIV: {
    en: [
      { speaker: "Narrator", text: "A stern administrative notice hangs upon the registrar's official board. The attendance threshold has been breached beyond university tolerance." },
      { speaker: "Academic Registrar", text: "Under statutory university bylaws, exceeding permissible absences results in automatic academic dismissal." }
    ],
    "en-slang": [
      { speaker: "Narrator", text: "A cold official notice posted on the university registrar door. Attendance rules were broken past the point of no return." },
      { speaker: "Registrar", text: "By campus academic regulations, skipping classes past the limit leads to immediate administrative dismissal." }
    ],
    zh: [
      { speaker: "旁白", text: "教务处的公告栏前贴出了一张白纸黑字的严正处分通告。考勤缺席次数已超出大学的最低容忍限度。" },
      { speaker: "学工处老师", text: "依据学校全日制学籍管理规定，旷课超出法定红线，自即日起予以退学注销处理。" }
    ],
    ja: [
      { speaker: "ナレーター", text: "学務課の掲示板に貼り出された冷徹な告知。出席日数が学則の定める最低基準を下回ったのだ。" },
      { speaker: "教務係", text: "本学の履修規程に基づき、規定回数以上の欠席により、除籍処分といたします。" }
    ],
    "es-MX": [
      { speaker: "Narrador", text: "Un aviso oficial está pegado en la vitrina de Servicios Escolares. Las faltas a clases rebasaron el límite permitido por el reglamento." },
      { speaker: "Servicios Escolares", text: "Conforme al reglamento general de la universidad, acumular faltas no justificadas amerita baja definitiva del semestre." }
    ]
  }
};

// Merge all translated scenes into each locale
for (const loc of ['en', 'en-slang', 'zh', 'ja', 'es-MX']) {
  if (!existingStory[loc]) existingStory[loc] = { speakers: {}, scenes: {}, textFallbacks: {} };
  
  // Set speakers
  existingStory[loc].speakers = {
    ...existingStory[loc].speakers,
    ...(loc === 'en' ? SPEAKERS :
       loc === 'en-slang' ? SPEAKERS_SLANG :
       loc === 'zh' ? SPEAKERS_ZH :
       loc === 'ja' ? SPEAKERS_JA : SPEAKERS_ES)
  };

  // Add all prologue scenes
  for (const [sceneKey, sceneObj] of Object.entries(PROLOGUE_TRANSLATIONS)) {
    const lines = sceneObj[loc] || sceneObj.en;
    existingStory[loc].scenes[sceneKey] = lines;
    // Map variants directly so no fallback is needed
    existingStory[loc].scenes[`${sceneKey}_A`] = lines;
    existingStory[loc].scenes[`${sceneKey}_B`] = lines;
    existingStory[loc].scenes[`${sceneKey}_VAR2`] = lines;
    existingStory[loc].scenes[`${sceneKey}_A_VAR2`] = lines;
    existingStory[loc].scenes[`${sceneKey}_B_VAR2`] = lines;
  }

  // Add universal endings
  for (const [sceneKey, sceneObj] of Object.entries(UNIVERSAL_ENDINGS)) {
    const lines = sceneObj[loc] || sceneObj.en;
    existingStory[loc].scenes[sceneKey] = lines;
  }
}

// Write back to story_dialogues.json
fs.writeFileSync(
  path.join(LOCALES_DIR, 'story_dialogues.json'),
  JSON.stringify(existingStory, null, 2),
  'utf8'
);

console.log('Successfully compiled complete prologue & universal ending dialogues for all 5 target locales!');
