# -*- coding: utf-8 -*-
"""
build_full_accurate_multilingual.py
Complete, high-fidelity multi-language generator for Jadwal-In!
Covers 6 locales: id, en, en-slang, zh, ja, es-MX.

Rules:
1. Card names: ALWAYS English across all languages (Pomodoro Technique, etc.).
2. Card descriptions: 1 sentence, authentic natural translation, no formulas.
3. Exclusive cards:
   - TEK_37 (Mahika): "Revival" everywhere.
   - TEK_38 (Rendra): "The Star, the Sun, the Moon, it is I, who conquer The World." everywhere.
   - TEK_36 (Bhumi): "Membumilah." in id, "Adapt." in all other locales.
4. Rests (IST_01..12): fully localized in all 5 target locales.
5. Characters (CHR-01..12): traits, summaries, lore, studentAdvice fully localized in all 5 target locales.
6. Retains all tasks, events, endings, achievements, and courses intact.
"""

import json
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOCALES_DIR = os.path.join(BASE_DIR, 'src', 'data', 'locales')

TECHNIQUE_NAMES = {
    'TEK_01': 'Pomodoro Technique',
    'TEK_02': 'Task Chunking',
    'TEK_03': 'Temptation Bundling',
    'TEK_04': 'The Zeigarnik Effect',
    'TEK_05': 'Seinfeld Strategy',
    'TEK_06': 'The 85% Rule',
    'TEK_07': 'Ulysses Pact',
    'TEK_08': 'The 10-Minute Rule',
    'TEK_09': 'Eat That Frog!',
    'TEK_10': 'Pareto Principle',
    'TEK_11': 'The 1-3-5 Rule',
    'TEK_12': 'Time Blocking',
    'TEK_13': 'WOOP Framework',
    'TEK_14': 'Premortem Analysis',
    'TEK_15': 'Feynman Technique',
    'TEK_16': 'Active Recall & Flashcards',
    'TEK_17': 'SQ3R Method',
    'TEK_18': 'The Blurting Method',
    'TEK_19': 'Interleaving Method',
    'TEK_20': 'Leitner System',
    'TEK_21': 'Mind Mapping',
    'TEK_22': 'Dual Coding',
    'TEK_23': 'Productive Procrastination',
    'TEK_24': 'All-Nighter Cramming',
    'TEK_25': 'Eisenhower Matrix',
    'TEK_26': 'Structured Procrastination',
    'TEK_27': 'Action Method Sprint',
    'TEK_28': 'Ivy Lee Method',
    'TEK_29': 'Flow State Sprint',
    'TEK_30': 'Kanban Focus',
    'TEK_31': '5-Second Rule',
    'TEK_32': 'Rubber Duck Debugging',
    'TEK_33': 'Biological Prime Time',
    'TEK_34': "Parkinson's Law",
    'TEK_35': 'Habit Stacking',
    'TEK_36': 'Adapt',
    'TEK_37': 'Revival',
    'TEK_38': 'The Devil Himself',
    'TEK_39': 'Sleep Consolidation',
    'TEK_40': 'Power Nap',
    'TEK_41': 'Exercise Snack',
    'TEK_42': 'Nature Break',
    'TEK_43': 'Peer Teaching',
    'TEK_44': 'Study Group',
    'TEK_45': 'Office Hours',
    'TEK_46': 'Error Log',
    'TEK_47': 'Practice Test',
    'TEK_48': 'Judgment of Learning',
    'TEK_49': 'If-Then Plan',
    'TEK_50': 'Environment Design',
    'TEK_51': 'Cornell Notes',
    'TEK_52': 'Freewriting Sprint',
    'TEK_53': 'Self-Compassion Break',
    'TEK_54': 'Spaced Echo',
    'TEK_55': 'Desirable Difficulty',
    'TEK_56': 'Incubation Walk',
    'TEK_57': 'Elaborative Interrogation',
    'TEK_58': 'Deliberate Practice',
    'FAL_01': 'Ad Hominem',
    'FAL_02': 'Straw Man',
    'FAL_03': 'Survivorship Bias',
    'FAL_04': 'Appeal to Authority',
    'FAL_05': 'False Dilemma',
}

# 1-Sentence Descriptions for Cards in all 5 languages
CARD_DESCRIPTIONS = {
    'TEK_01': {
        'en': "Setting a 25-minute timer to concentrate on your materials without distractions, followed by a 5-minute break.",
        'en-slang': "Setting a 25-minute timer to lock in with zero distractions, then taking a chill 5-minute breather.",
        'zh': "设定25分钟专注计时心无旁骛学习，随后进行5分钟短暂休息恢复精力。",
        'ja': "25分間のタイマーをセットして雑念なく集中し、5分間の小休憩を取る。",
        'es-MX': "Pones una alarma de 25 minutos para concentrarte sin distracciones y descansas 5 minutos para despejarte."
    },
    'TEK_02': {
        'en': "Breaking a massive, multi-page paper into smaller steps: finding sources, outlining, and drafting.",
        'en-slang': "Chopping a massive project into bite-sized pieces so you can knock it out step-by-step.",
        'zh': "将繁杂冗长的大作业拆解成查资料、写大纲、填正文等小任务逐步攻克。",
        'ja': "膨大で重い課題を小さなステップに分割し、着実に一歩ずつ進める。",
        'es-MX': "Partes una tarea pesadísima en pedacitos manejables para irla sacando paso a paso."
    },
    'TEK_03': {
        'en': "Pairing your favorite study playlist with warm coffee to keep yourself comfortable through tedious work.",
        'en-slang': "Pairing your favorite playlist and warm iced coffee with boring homework to make the grind fun.",
        'zh': "把最爱的音乐歌单和温热咖啡与枯燥课业绑定，让学习过程更舒适愉快。",
        'ja': "お気に入りの音楽や温かいコーヒーを課題のお供にして、退屈な作業を楽しく進める。",
        'es-MX': "Pones tu playlist favorita y un buen café para que la chinga de la tarea sea más llevadera."
    },
    'TEK_04': {
        'en': "Opening the first chapter and reading just a little so your brain stays eager to finish the rest.",
        'en-slang': "Opening the first page and reading a snippet so your brain gets hooked on finishing.",
        'zh': "立刻翻开第一章读上几句，利用大脑未完成事件效应驱动自己坚持读完。",
        'ja': "とりあえず最初の1段落だけ読み始め、未完了の課題をやり遂げたくなる心理を利用する。",
        'es-MX': "Abres la primera página y lees tantito para que a tu cerebro le den ganas de acabarlo todo."
    },
    'TEK_05': {
        'en': "Marking a red cross on your calendar each day you study to keep an unbroken streak of consistency.",
        'en-slang': "Dropping a red X on your calendar every day you grind so you never break the streak.",
        'zh': "每天坚持打卡学习便在日历上画红叉，通过延续不间断的链条保持自律习惯。",
        'ja': "勉強した日はカレンダーに赤いバツをつけ、連続記録の鎖を途切れさせないようにする。",
        'es-MX': "Marcas una equis roja en tu calendario cada día que estudias para no romper la racha."
    },
    'TEK_06': {
        'en': "Submitting your assignment once it reaches solid quality instead of endlessly chasing perfection.",
        'en-slang': "Turning that paper in once it hits a solid 85% instead of overthinking perfection all night.",
        'zh': "只要作业质量达到八成五便果断提交，避免为了苛求百分之百完美而无限拖延。",
        'ja': "完璧を追い求めて先延ばしにするより、85%の仕上がりでスパッと提出する。",
        'es-MX': "Entregas la tarea en cuanto llega al 85% en vez de quedarte puliendo pendejadas toda la noche."
    },
    'TEK_07': {
        'en': "Handing your phone to a trusted friend until your chapter outline is completely done.",
        'en-slang': "Tossing your phone to your homie until you finish writing up your whole chapter.",
        'zh': "在章节大纲彻底完成前，主动将手机交给信任的同伴保管以斩断分心退路。",
        'ja': "章の構成案が完成するまで、スマホを友人に預けて退路を断つ。",
        'es-MX': "Le dejas tu celular a un compa hasta que no acabes todo el esquema del capítulo."
    },
    'TEK_08': {
        'en': "Committing to working on your assignment for just ten minutes before deciding whether to stop.",
        'en-slang': "Telling yourself you'll only grind for 10 minutes, but once you start, you stay locked in.",
        'zh': "承诺只坐下来专注写十分钟，一旦迈过阻力大门便能顺理成章进入心流。",
        'ja': "「とりあえず10分だけ」と自分に言い聞かせて着手し、作業の弾みをつける。",
        'es-MX': "Te sientas a darle solo 10 minutos para quitarte la hueva y luego ya agarras ritmo."
    },
    'TEK_09': {
        'en': "Tackling your hardest, most intimidating homework assignment first thing in the morning.",
        'en-slang': "Knocking out your ugliest, most stressful assignment right away so the rest of the day is light.",
        'zh': "清晨第一件事先搞定难度最高、最让人头疼的核心作业，扫除整日心理负担。",
        'ja': "朝一番に最も難解で気後れする課題を片付け、残りの時間を身軽にする。",
        'es-MX': "Te avientas la tarea más perra y pesada a primera hora para quitarte la bronca del día."
    },
    'TEK_10': {
        'en': "Focusing on the 20% of core concepts that deliver 80% of your exam results.",
        'en-slang': "Locking in on the 20% high-yield concepts that make up 80% of your test score.",
        'zh': "精准抓住决定考试八成成绩的两成核心考点，集中精力进行高效攻坚。",
        'ja': "試験の8割を占める最も重要な2割の核心部分に絞って効率よく学ぶ。",
        'es-MX': "Te enfocas en el 20% de los temas clave que te van a dar el 80% de la calificación."
    },
    'TEK_11': {
        'en': "Limiting your daily to-do list to 1 major task, 3 medium assignments, and 5 quick chores.",
        'en-slang': "Setting a tight daily quota: 1 heavy task, 3 mid assignments, and 5 quick chores.",
        'zh': "合理规划每日待办清单：1项核心大作业、3项中等任务和5个日常小杂务。",
        'ja': "1日のやることを「大課題1つ、中課題3つ、小用事5つ」に厳選して整理する。",
        'es-MX': "Organizas tu día con 1 tarea pesada, 3 medianas y 5 pendientes rápidos."
    },
    'TEK_12': {
        'en': "Dedication-blocking specific hours on your daily calendar exclusively for deep coursework.",
        'en-slang': "Blocking off dedicated hours on your schedule solely for deep coursework grinding.",
        'zh': "在日程表上圈出专属时段并贴上标签，全神贯注专门攻坚某门具体科目。",
        'ja': "カレンダーに特定の時間枠をブロックし、その時間帯は指定の課題だけに没頭する。",
        'es-MX': "Apartas un bloque fijo de horas en tu agenda dedicado exclusivamente a avanzar tu materia."
    },
    'TEK_13': {
        'en': "Clarifying your study wish and outcome while preparing practical fixes for obstacles ahead.",
        'en-slang': "Manifesting the goal while preparing practical fixes for any obstacles in your way.",
        'zh': "明确学业愿望与美好愿景，同时预先构想应对潜在阻碍的具体防范方案。",
        'ja': "目標と理想の成果を明確にし、直面しそうな障害と対策をあらかじめ想定する。",
        'es-MX': "Defines tu meta con claridad y anticipas soluciones prácticas para cualquier bronca."
    },
    'TEK_14': {
        'en': "Imagining your project deadline went wrong so you can fix potential oversights in advance.",
        'en-slang': "Simulating a project disaster beforehand so you can patch all weak points early.",
        'zh': "预先设想项目截止期遭遇挫败的惨状，从而倒推并排除所有潜在疏漏隐患。",
        'ja': "課題提出が失敗する未来をあらかじめシミュレーションし、弱点を事前に潰す。",
        'es-MX': "Imaginas qué podría salir mal en la entrega para parchar cualquier error con tiempo."
    },
    'TEK_15': {
        'en': "Explaining complex course concepts in plain language as if teaching a younger classmate.",
        'en-slang': "Breaking down complex college topics in simple terms as if explaining them to a freshman.",
        'zh': "尝试用最浅显通俗的大白话把高深概念讲给刚入学的新生听，自查理解盲区。",
        'ja': "難しい専門用語を使わず、後輩に教えるような平易な言葉で説明し直す。",
        'es-MX': "Explicas conceptos complicados con palabras tan sencillas que hasta tu hermanito te entendería."
    },
    'TEK_16': {
        'en': "Shutting your lecture notes and testing memory retention using flashcard stacks without peeking at answers.",
        'en-slang': "Flipping closed your notes and testing your memory with flashcards without cheating.",
        'zh': "合上课本笔记本，手握抽认卡遮住答案凭记忆进行主动检索与自我默写。",
        'ja': "ノートを閉じて単語カードをめくり、答えを覗き見ずに記憶だけを頼りにテストする。",
        'es-MX': "Cierras tus apuntes y usas tarjetas de estudio para repasar de memoria sin hacer trampa."
    },
    'TEK_17': {
        'en': "Surveying, questioning, reading, reciting, and reviewing academic chapters thoroughly.",
        'en-slang': "Scanning, questioning, reading, reciting, and reviewing heavy textbook chapters.",
        'zh': "通过浏览全貌、提炼设问、细致通读、闭卷复述与定期复习五步吃透教材。",
        'ja': "概観、質問、熟読、暗唱、復習の5段階を通じて、難解な学術書を深く理解する。",
        'es-MX': "Revisas, preguntas, lees, recitas y repasas cada capítulo para que se te quede grabado."
    },
    'TEK_18': {
        'en': "Writing down everything you can recall on a blank sheet within five minutes after reading.",
        'en-slang': "Brain-dumping everything you remember onto a blank page within five minutes.",
        'zh': "合上书本后在白纸上疯狂默写五分钟内所能记起的所有知识点，精准揪出漏网之鱼。",
        'ja': "テキストを読んだ直後、白紙の上に思い出せる限りの知識を5分間で一気に書き殴る。",
        'es-MX': "Vacias en una hoja en blanco todo lo que te acuerdes en cinco minutos sin ver el libro."
    },
    'TEK_19': {
        'en': "Alternating study sessions between different subjects instead of burning out on just one.",
        'en-slang': "Switching between different subjects in one session so your brain stays fresh.",
        'zh': "交替穿插复习不同性质的学科科目，防止大脑对单一知识过度疲倦并提升辨析力。",
        'ja': "1科目だけに固執せず、異なる科目を交互に学ぶことで脳の疲弊を防ぎ識別力を高める。",
        'es-MX': "Vas alternando entre materias diferentes para que tu mente no se embote con lo mismo."
    },
    'TEK_20': {
        'en': "Sorting flashcards into multiple boxes based on how well you have memorized each concept.",
        'en-slang': "Sorting study cards into boxes so you only review the hard ones more often.",
        'zh': "依据掌握熟练度将抽认卡分流至不同卡盒，重点攻坚生疏内容并拉长熟记卡复习间隔。",
        'ja': "理解度に応じてカードを異なるボックスに仕分け、苦手な概念だけを頻繁に復習する。",
        'es-MX': "Separas tus tarjetas en cajitas para repasar más seguido solo los temas que se te complican."
    },
    'TEK_21': {
        'en': "Connecting ideas and lecture topics into colorful branching tree diagrams across wide paper.",
        'en-slang': "Drawing colorful branching mind maps across large sketch paper to connect every concept.",
        'zh': "在大张绘图纸上用彩色线条勾勒思维导图，直观展现各章节考点之间的内在脉络。",
        'ja': "大きな紙に色鮮やかなマインドマップを描き、講義の重要トピック同士の関連性を可視化する。",
        'es-MX': "Haces mapas mentales coloridos en hojas grandes para ver cómo se conectan los temas."
    },
    'TEK_22': {
        'en': "Pairing verbal lecture notes with visual doodles, sketches, and flowcharts on the margins.",
        'en-slang': "Pairing lecture words with diagrams and doodles in the margins so facts stick in your head.",
        'zh': "在文字笔记旁空白处随手绘制简易示意图与流程框图，实现图文双通道深度记忆。",
        'ja': "講義の文字ノートに図解やイラストを添えて、視覚と言語の両面から記憶を定着させる。",
        'es-MX': "Acompañas tus apuntes con dibujitos y esquemas al margen para entender todo al tiro."
    },
    'TEK_23': {
        'en': "Productive refreshing by working on a fun side quest to reset your mood.",
        'en-slang': "Taking a chill side quest to reset your vibes while still staying productive.",
        'zh': "做点有趣的副线小项目换换脑子，在放松的同时调节学习心态。",
        'ja': "気分転換に楽しいサイドプロジェクトを進めて、モチベーションを取り戻す。",
        'es-MX': "Despejarte avanzando en un proyecto secundario chido para recuperar el ánimo."
    },
    'TEK_24': {
        'en': "Staying up until dawn fueled by instant noodles and coffee to push assignments under tight deadlines.",
        'en-slang': "Pulling an all-nighter powered by coffee and energy drinks to beat the morning deadline.",
        'zh': "靠浓缩咖啡与泡面硬撑通宵冲刺，在天亮前的绝境中拼命赶出作业成品。",
        'ja': "夜通しエナジードリンクとインスタント麺で凌ぎ、明け方の提出リミットに滑り込む。",
        'es-MX': "Quedarte en vela toda la madrugada a base de café para entregar antes de que cante el gallo."
    },
    'TEK_25': {
        'en': "Sorting your coursework into four quadrants: Urgent & Important, down to Not Urgent & Not Important.",
        'en-slang': "Sorting tasks into four quadrants: what needs doing now versus what can be put off.",
        'zh': "根据紧急与重要程度将待办事项划分为四个象限，把宝贵精力留给最重要的事情。",
        'ja': "課題を「緊急度」と「重要度」の4象限に分類し、本当に必要なタスクから着手する。",
        'es-MX': "Clasificas tus pendientes en cuatro cuadrantes para saber qué urge y qué puede esperar."
    },
    'TEK_26': {
        'en': "Procrastinating on your primary paper by knocking out two easier, smaller assignments instead.",
        'en-slang': "Procrastinating on your main essay by knocking out two easier, smaller assignments instead.",
        'zh': "通过优先顺手搞定另外两件轻松的小作业，在合理避让主作业的同时保持产出动力。",
        'ja': "大課題を先延ばしにする代わりに、軽めの課題を2つ片付けて生産性をキープする。",
        'es-MX': "Le das la vuelta a la tarea principal sacando dos más facilitas para no quedarte parado."
    },
    'TEK_27': {
        'en': "Transforming messy creative ideas into immediate actionable next steps with defined verbs.",
        'en-slang': "Turning messy ideas into instant next-action checklists with clear verbs.",
        'zh': "将脑海中凌乱发散的灵感迅速转化为以具体动词开头的行动清单并立即落地。",
        'ja': "散らかったアイデアを具体的な動詞で始まる行動リストへ即座に落とし込み、即実行に移す。",
        'es-MX': "Conviertes ideas enredadas en una lista de acciones concretas con verbos claros."
    },
    'TEK_28': {
        'en': "Writing down the six most crucial tasks before bed and tackling them strictly in order tomorrow.",
        'en-slang': "Listing 6 top tasks before hitting the bed and tackling them one by one tomorrow.",
        'zh': "睡前工整写下明天必须优先解决的六件要事，次日依序逐个执行绝不三心二意。",
        'ja': "就寝前に翌日の最重要タスクを6つだけ書き出し、翌日は番号順に1つずつこなす。",
        'es-MX': "Anotas las seis tareas clave antes de dormir y las vas tachando en orden al día siguiente."
    },
    'TEK_29': {
        'en': "Shutting off all notifications and diving into unbroken deep concentration for 90 minutes straight.",
        'en-slang': "Muting all group chats and diving into deep 90-minute hyperfocus sprints.",
        'zh': "彻底静音一切社交软件通知，进入浑然忘我的九十分钟高能沉浸专注冲刺。",
        'ja': "通知を全ミュートして雑音を遮断し、90分間の完全没入ゾーンへと突入する。",
        'es-MX': "Silencias todas las notificaciones y te clavas 90 minutos seguidos en pura concentración."
    },
    'TEK_30': {
        'en': "Moving sticky notes across your board from To Do to In Progress and finally to Done.",
        'en-slang': "Moving sticky notes across your desk from To-Do to Doing to Done for that dopamine hit.",
        'zh': "把便利贴从“待办”拖动到“进行中”，最后亲手贴进“已完成”，收获直观成就感。",
        'ja': "付箋を「未着手」から「進行中」、そして「完了」へと移動させて進捗を視覚化する。",
        'es-MX': "Mueves tus notas adhesivas de 'Por Hacer' a 'En Proceso' y luego a 'Completado'."
    },
    'TEK_31': {
        'en': "Counting down 5-4-3-2-1 and launching out of your chair to open your textbook before doubt creeps in.",
        'en-slang': "Counting down 5-4-3-2-1 and launching straight into your textbook before your brain makes excuses.",
        'zh': "心中默数五、四、三、二、一，在脑海浮现借口前毫不犹豫翻开课本立刻行动。",
        'ja': "5・4・3・2・1とカウントダウンし、迷いが生じる前に教科書を開いて行動を起こす。",
        'es-MX': "Cuentas 5-4-3-2-1 y te levantas de golpe a abrir el libro antes de que te gane la flojera."
    },
    'TEK_32': {
        'en': "Explaining your logic line-by-line to a rubber duck on your desk until the mistake reveals itself.",
        'en-slang': "Explaining your messy logic to a rubber duck on your desk until the error clicks.",
        'zh': "对着书桌上的橡皮鸭逐行大声讲述代码与论据逻辑，在倾诉中让隐藏破绽自行显形。",
        'ja': "机の上のアヒル人形に向かって論理を順序立てて説明し、自己矛盾や見落としに気づく。",
        'es-MX': "Le explicas tu razonamiento paso a paso al muñequito en tu escritorio hasta dar con el error."
    },
    'TEK_33': {
        'en': "Scheduling your most demanding academic work during your natural personal peak energy hours.",
        'en-slang': "Saving your hardest homework for when your brain is naturally buzzing at peak energy.",
        'zh': "摸清自身昼夜生物节律高潮，把最具挑战性的攻坚大题安排在精力最充沛的黄金时段。",
        'ja': "自分の体内時計を見極め、最も頭が冴え渡る黄金時間帯に最難関の課題をぶつける。",
        'es-MX': "Haces la tarea más pesada en las horas del día en que tu mente está al tiro y con más pila."
    },
    'TEK_34': {
        'en': "Setting artificial tight deadlines so you finish hours earlier instead of letting work expand.",
        'en-slang': "Setting fake early deadlines so you don't spend all day dragging your feet.",
        'zh': "主动设立紧迫的人为截止期，倒逼自己提高专注度，阻止作业膨胀耗尽整个下午。",
        'ja': "あえて厳しい前倒し締め切りを自分に課し、作業時間が無駄に伸びるのを防ぐ。",
        'es-MX': "Te pones una fecha límite inventada más corta para no hacerte pato todo el santo día."
    },
    'TEK_35': {
        'en': "Attaching five minutes of coursework immediately after your morning coffee routine.",
        'en-slang': "Attaching 5 minutes of study right after grabbing morning coffee so it becomes second nature.",
        'zh': "将每天喝完早晨咖啡的固定生活习惯，自然顺畅地与翻阅五分钟复习笔记绑定叠加。",
        'ja': "「朝のコーヒーを淹れたら、その足で5分課題を開く」という習慣の積み重ねを作る。",
        'es-MX': "Pegas 5 minutos de estudio justo después de tu café matutino para agarrar hábito."
    },
    'TEK_36': {
        'en': "Adapt.",
        'en-slang': "Adapt.",
        'zh': "Adapt.",
        'ja': "Adapt.",
        'es-MX': "Adapt."
    },
    'TEK_37': {
        'en': "Revival",
        'en-slang': "Revival",
        'zh': "Revival",
        'ja': "Revival",
        'es-MX': "Revival"
    },
    'TEK_38': {
        'en': "The Star, the Sun, the Moon, it is I, who conquer The World.",
        'en-slang': "The Star, the Sun, the Moon, it is I, who conquer The World.",
        'zh': "The Star, the Sun, the Moon, it is I, who conquer The World.",
        'ja': "The Star, the Sun, the Moon, it is I, who conquer The World.",
        'es-MX': "The Star, the Sun, the Moon, it is I, who conquer The World."
    },
    'TEK_39': {
        'en': "Going to bed early after studying to let your sleeping brain consolidate memories overnight.",
        'en-slang': "Going to bed early after studying so your brain cements memories while you sleep.",
        'zh': "复习完毕后早早入睡，让大脑在夜间深度睡眠中自动整理并固化新记忆痕迹。",
        'ja': "勉強後に早めに眠りにつき、睡眠中の脳に記憶をしっかりと定着・整理させる。",
        'es-MX': "Te vas a dormir temprano después de repasar para que tu cerebro guarde todo en la noche."
    },
    'TEK_40': {
        'en': "Taking a 20-minute power nap to recharge mental stamina without grogginess.",
        'en-slang': "Crashing for a quick 20-minute power nap to reload your mental stamina.",
        'zh': "小憩二十分钟快速为大脑充电回血，扫清疲惫的同时避免睡得过深引起头晕。",
        'ja': "20分間の仮眠で頭をすっきりリセットし、寝起きのだるさを残さずスタミナを回復。",
        'es-MX': "Te echas un sueñito de 20 minutos para recargar pila sin levantarte todo atontado."
    },
    'TEK_41': {
        'en': "Doing a quick burst of jumping jacks or pushups to boost blood flow and wipe away study lethargy.",
        'en-slang': "Busting out a quick set of push-ups or stretching to shock your brain awake.",
        'zh': "起身进行两分钟开合跳或俯卧撑微运动，促进血液循环瞬间驱散哈欠连天的困意。",
        'ja': "軽くスクワットやストレッチをして血流を促し、勉強の睡魔と倦怠感を吹き飛ばす。",
        'es-MX': "Haces unas cuantas lagartijas o estiramientos para que circule la sangre y se vaya el sueño."
    },
    'TEK_42': {
        'en': "Stepping outside to walk through campus trees and greenery to restore tired mental focus.",
        'en-slang': "Stepping outside to touch grass and stroll around campus trees to reset your focus.",
        'zh': "漫步穿过校园树林与林荫小道，在清爽绿意中让过度紧张的视觉与注意系统得以修整。",
        'ja': "緑豊かなキャンパスの木立を散歩し、疲弊した集中力を自然の力で回復させる。",
        'es-MX': "Sales a dar la vuelta entre los árboles del campus para despejar la vista y respirar aire fresco."
    },
    'TEK_43': {
        'en': "Partnering with a classmate to quiz and teach each other alternating sections of the syllabus.",
        'en-slang': "Teaming up with a classmate to teach each other tough concepts until both of you master them.",
        'zh': "和同学结成互助搭子，轮流扮演授课者向对方详细讲解各自负责的课程难点。",
        'ja': "クラスメイトとペアを組み、お互いに担当パートを教え合って理解の穴を埋める。",
        'es-MX': "Te juntas con un compañero para explicarse los temas difíciles el uno al otro."
    },
    'TEK_44': {
        'en': "Gathering in the library to work side-by-side with friends for mutual accountability.",
        'en-slang': "Hitting the library table with your crew so everyone stays accountable and on task.",
        'zh': "与好友相约图书馆大自习桌，在彼此专注氛围的无声监督下克制偷看手机的冲动。",
        'ja': "図書館に友人と集まり、お互いの存在を刺激にしてサボらず課題に向き合う。",
        'es-MX': "Te sientas en la biblioteca con amigos para que la presencia del grupo te obligue a jalar."
    },
    'TEK_45': {
        'en': "Dropping by the professor's office during consultation hours to get direct clarity on difficult material.",
        'en-slang': "Pulling up to the professor's office hours to get straight answers on confusing points.",
        'zh': "抓住答疑咨询时段带着问题拜访教授办公室，当面请教并扫清课业核心疑惑。",
        'ja': "オフィスアワーに教授の部屋を訪ね、講義で曖昧だった箇所を直接質問して解決する。",
        'es-MX': "Vas a asesorías con el profesor para que te aclare de frente las dudas más pesadas."
    },
    'TEK_46': {
        'en': "Maintaining a running log of practice quiz mistakes to avoid repeating the exact same errors.",
        'en-slang': "Keeping a hit-list of all your test mistakes so you never trip over the same problem twice.",
        'zh': "细心记录做错的每一道习题与症结所在，定期翻阅错题本防止在考场上重蹈覆辙。",
        'ja': "間違えた小テストの問題と原因を記録し、同じミスを二度と繰り返さないようにする。",
        'es-MX': "Llevas un registro de tus errores en exámenes pasados para no regarla en lo mismo."
    },
    'TEK_47': {
        'en': "Testing yourself under exam conditions with past papers before the real test arrives.",
        'en-slang': "Running a mock exam under timed conditions with past papers to test your real level.",
        'zh': "找来往年期末真题严格模拟考场时间闭卷模考，在实战演练中检验真才实学。",
        'ja': "過去問を使って制限時間付きの模擬テストを行い、本番さながらの緊張感で力を試す。",
        'es-MX': "Haces un examen de simulación con cronómetro en mano para ver si ya estás listo."
    },
    'TEK_48': {
        'en': "Predicting how well you actually understood a topic right after reading to counter the illusion of competence.",
        'en-slang': "Rating your real understanding right after studying to bust the illusion of competence.",
        'zh': "学完一个章节立即打分预测自己的真实掌握度，打破自以为已经全懂的虚假熟练幻觉。",
        'ja': "学習直後に理解度を客観的に自己採点し、「分かったつもり」の思い込みを砕く。",
        'es-MX': "Evalúas con sinceridad qué tanto entendiste para no engañarte creyendo que te lo sabes todo."
    },
    'TEK_49': {
        'en': "Setting explicit if-then triggers in advance, like: 'If it hits 2 PM, then I open my thesis draft.'",
        'en-slang': "Locking in an If-Then trigger: 'If the clock hits 2 PM, then I immediately open my draft.'",
        'zh': "预先制定行动触发条件：例如“只要时钟走到下午两点，我就立刻坐下写开题报告”。",
        'ja': "「もし午後2時になったら、即座に原稿ファイルを開く」とあらかじめ行動条件を決めておく。",
        'es-MX': "Fijas una regla clara: 'Si dan las dos de la tarde, de inmediato me pongo a escribir la tesis'."
    },
    'TEK_50': {
        'en': "Clearing all clutter, gaming gear, and snacks off your desk to leave only your active books.",
        'en-slang': "Stashing your phone, game controllers, and snacks in another room so your desk stays pure.",
        'zh': "将桌面上的游戏手柄、零食和杂物全数收进抽屉，只留当前正在研读的书籍文献。",
        'ja': "机の上からゲームやお菓子を片付け、今必要なテキストだけを置いて誘惑を断つ。",
        'es-MX': "Quitas todo el desmadre, controles y botanas de la mesa para dejar solo tu libreta."
    },
    'TEK_51': {
        'en': "Dividing your page into main lecture notes, left-hand recall cues, and a bottom summary.",
        'en-slang': "Splitting your notebook page into lecture notes, margin recall cues, and a bottom summary.",
        'zh': "采用康奈尔笔记版式：主栏记录课堂重点、左栏归纳检索线索词、底部手写精炼摘要。",
        'ja': "ノートを「主記録・手がかりキーワード・要約まとめ」の3区画に分けて整理する。",
        'es-MX': "Divides tu hoja en apuntes principales, palabras clave al margen y un resumen abajo."
    },
    'TEK_52': {
        'en': "Typing thoughts continuously onto the screen for 15 minutes without stopping to edit typos.",
        'en-slang': "Typing thoughts nonstop for 15 minutes without backspacing to conquer the blank page fear.",
        'zh': "打开空白文档连续打字十五分钟不停手，绝不按退格键修改错字以克服起步恐惧。",
        'ja': "15分間バックスペースを押さず、誤字脱字を気にせず思考をひたすらタイピングする。",
        'es-MX': "Escribes sin parar durante 15 minutos sin corregir errores para vencer la hoja en blanco."
    },
    'TEK_53': {
        'en': "Forgiving yourself kindly for procrastinating earlier and calmly taking the next constructive step.",
        'en-slang': "Dropping the self-guilt over slacking off earlier and taking the next smart step calmly.",
        'zh': "温柔原谅自己先前的拖延自责，卸下愧疚包袱，从容踏出接下来建设性的一小步。",
        'ja': "先延ばしにしてしまった過去の自分を責めず、穏やかな気持ちで次の一歩を踏み出す。",
        'es-MX': "Dejas de darte de topes por haber procrastinado y te pones a avanzar con calma."
    },
    'TEK_54': {
        'en': "Reviewing a topic across escalating intervals: tomorrow, three days later, and next week.",
        'en-slang': "Reviewing tricky facts at spaced intervals: tomorrow, in three days, and next week.",
        'zh': "拉开时间跨度进行阶梯式复习：次日初查、三天后回看、一周后再测以铸就长久记忆。",
        'ja': "翌日、3日後、1週間後と間隔を広げながら復習し、忘れかけた記憶を強化する。",
        'es-MX': "Repasas el tema al día siguiente, luego a los tres días y otra vez en una semana."
    },
    'TEK_55': {
        'en': "Choosing challenging active practice questions over passive rereading to build deeper mastery.",
        'en-slang': "Picking tough practice questions over easy rereading so your brain actually builds muscle.",
        'zh': "主动选择具有挑战性的进阶综合题，通过适度烧脑的深加工建立更稳固的知识网络。",
        'ja': "楽な再読ではなくあえて骨のある難問に挑み、頭に負荷をかけて理解を深める。",
        'es-MX': "Eliges resolver preguntas difíciles en vez de solo leer por encima para que de verdad aprendas."
    },
    'TEK_56': {
        'en': "Walking around the block to let your subconscious mind quietly connect unresolved essay arguments.",
        'en-slang': "Taking a walk around the block so your subconscious mind connects the essay puzzle pieces.",
        'zh': "遇到卡壳时下楼散步绕操场走两圈，让潜意识在后台默默打通卡顿的论文论证逻辑。",
        'ja': "課題の壁にぶつかったら散歩に出て、無意識のうちにアイデアが繋がるのを待つ。",
        'es-MX': "Sales a caminar una vuelta para que tu mente subconsciente acomode las ideas trabadas."
    },
    'TEK_57': {
        'en': "Asking yourself 'Why does this concept work this way?' repeatedly until the core mechanism clicks.",
        'en-slang': "Asking yourself 'Why does this actually work?' over and over until the root cause clicks.",
        'zh': "不断追问自己“这个公式或结论为什么会成立？”，层层溯源直到弄懂底层核心机理。",
        'ja': "「なぜこの定理が成立するのか？」と自問自答を繰り返し、本質的な仕組みを掴む。",
        'es-MX': "Te preguntas '¿por qué funciona así este rollo?' una y otra vez hasta que te caiga el veinte."
    },
    'TEK_58': {
        'en': "Focusing single-mindedly on practicing your weakest syllabus areas with continuous targeted feedback.",
        'en-slang': "Drilling your absolute weakest subjects over and over with brutal self-feedback until you conquer them.",
        'zh': "跳出舒适区专门针对自己最薄弱的考点进行刻意强化训练，死磕痛点直至彻底精通。",
        'ja': "得意分野に逃げず、一番苦手な弱点箇所だけを狙い撃ちして集中的に反復訓練する。",
        'es-MX': "Te clavas practicando justo la parte que peor se te da hasta que la domines por completo."
    },
    'FAL_01': {
        'en': "Blaming the professor for being unfair and refusing to put effort into the assignment.",
        'en-slang': "Saying the professor is a hater so why even bother trying on the homework.",
        'zh': "把责任全怪在教授偏心针对上，索性摆烂不愿认真写作业。",
        'ja': "「教授が理不尽だから」と責任転嫁して課題に本気で取り組まない。",
        'es-MX': "Quejarse de que el profe te trae ganas en vez de ponerse a jalar en la tarea."
    },
    'FAL_02': {
        'en': "Dismissing the paper as busywork meant to rob sleep, justifying rushed and sloppy work.",
        'en-slang': "Calling the paper a scheme to steal your sleep so you just phone it in.",
        'zh': "借口说论文只是为了折腾人，理直气壮地胡乱应付差事。",
        'ja': "「どうせ嫌がらせの課題だ」と論点をすり替え、手抜きで適当に済ませる。",
        'es-MX': "Decir que el ensayo solo es para fregar y entregarlo todo al aventón."
    },
    'FAL_03': {
        'en': "Assuming you can slack off and pull an all-nighter for an A just because one senior did it.",
        'en-slang': "Thinking you can pull an all-nighter for an easy A just because one senior got lucky.",
        'zh': "坚信自己也能像极少数通宵拿A的前辈一样临时抱佛脚侥幸过关。",
        'ja': "「先輩も一夜漬けでA取れたし」と根拠のない楽観で先延ばしにする。",
        'es-MX': "Creer que como un compa sacó 10 en una desvelada, a ti te va a salir igual."
    },
    'FAL_04': {
        'en': "Believing an online hustle influencer that sleep is for the weak and running on empty.",
        'en-slang': "Following some grindset influencer who says sleep is for the weak and running on fumes.",
        'zh': "盲信网络博主所谓“睡眠是弱者的借口”，硬撑着熬夜假装自律。",
        'ja': "「寝るのは負け犬」というネット言説を鵜呑みにして無理に徹夜する。",
        'es-MX': "Creerle a un influencer de TikTok que dormir es de débiles y quedarse en vela."
    },
    'FAL_05': {
        'en': "Believing that if you cannot complete the paper perfectly, it is not worth starting today.",
        'en-slang': "Telling yourself if it’s not 100% flawless, you might as well not touch it at all.",
        'zh': "执念于做不到完全完美就干脆今天一个字都不写，陷入极端拖延。",
        'ja': "「完璧にできないなら今日はやらない」と極端なゼロサム思考に陥る。",
        'es-MX': "Pensar que si no va a quedar impecable al cien, mejor ni abrir el archivo hoy."
    }
}

# Rests (IST_01..12) definitions
RESTS_DATA = {
    'IST_01': {
        'id': 'Power Nap',
        'en': ('Power Nap', 'Closing your eyes for 20 minutes to reset your mental alertness.'),
        'en-slang': ('Power Nap', 'Crashing for 20 minutes to reboot your brain without the grogginess.'),
        'zh': ('课间小憩', '闭目养神20分钟，迅速重启大脑清醒状态。'),
        'ja': ('パワーナップ', '20分間目を閉じて、脳の覚醒度をリセットします。'),
        'es-MX': ('Siesta Reparadora', 'Cierras los ojos 20 minutos para reiniciar la mente y recuperar pila.')
    },
    'IST_02': {
        'id': 'Tidur Nyenyak',
        'en': ('Deep Sleep', 'Sleeping soundly through the night to restore energy reserves fully.'),
        'en-slang': ('Deep Sleep', 'Getting a full night of deep sleep to reload your full battery.'),
        'zh': ('深度睡眠', '彻底熟睡一整夜，全面恢复体能与精力储备。'),
        'ja': ('深い睡眠', 'ぐっすり熟睡して、体力とエネルギーを完全回復。'),
        'es-MX': ('Sueño Profundo', 'Te duermes como tronco toda la noche para amanecer al tiro.')
    },
    'IST_03': {
        'id': 'Tidur Kebablasan',
        'en': ('Oversleeping', 'Sleeping through your alarms and losing valuable daylight study hours.'),
        'en-slang': ('Accidental Coma', 'Sleeping straight through your alarms and waking up at sunset.'),
        'zh': ('睡过头', '闹钟没能叫醒沉重的身体，不小心一觉睡到下午。'),
        'ja': ('二度寝・寝坊', '目覚ましを止めて爆睡し、気づけば大幅に寝坊してしまう。'),
        'es-MX': ('Quedarse Dormido', 'Se te pegan las cobijas y despiertas tardísimo con culpa.')
    },
    'IST_04': {
        'id': 'Podcast',
        'en': ('Listening to Podcasts', 'Tuning into an entertaining podcast to unwind mental tension.'),
        'en-slang': ('Podcast Chill', 'Popping in earbuds to catch up on podcasts and let your brain breathe.'),
        'zh': ('听播客电台', '戴上耳机聆听有趣的谈话，让紧绷的思绪放松下来。'),
        'ja': ('ポッドキャスト', 'イヤホンでトーク番組を聴きながら、張り詰めた思考を緩めます。'),
        'es-MX': ('Escuchar Podcast', 'Te pones los audífonos con tu podcast favorito para despejarte.')
    },
    'IST_05': {
        'id': 'Doomscrolling',
        'en': ('Doomscrolling', 'Aimlessly scrolling social media feeds while precious study hours slip away.'),
        'en-slang': ('Brainrot Scrolling', 'Endlessly scrolling TikTok videos until hours vanish into thin air.'),
        'zh': ('无休止刷手机', '手指漫无目的地滑动短视频，不知不觉浪费了大把时间。'),
        'ja': ('無限スクロール', 'SNSやショート動画を延々と眺め、時間を浪費してしまいます。'),
        'es-MX': ('Doomscrolling', 'Te quedas scrolleando TikTok a lo menso sin darte cuenta de la hora.')
    },
    'IST_06': {
        'id': 'Nongkrong',
        'en': ('Campus Hangout', 'Chilling at the student cafeteria with close friends to boost morale.'),
        'en-slang': ('Cafeteria Kickback', 'Hanging out at the campus canteen with your crew to boost your vibes.'),
        'zh': ('食堂社交聚会', '和同班好友在食堂谈天说地，欢声笑语驱散所有烦恼。'),
        'ja': ('学食で雑談', '学食で友人とダベって笑い合い、気分を一気にリフレッシュ。'),
        'es-MX': ('Echar Cotorreo', 'Te juntas con la banda en la cafetería a echar chisme y botanear.')
    },
    'IST_07': {
        'id': 'Nongkrong Kemaleman',
        'en': ('Staying Out Late', 'Losing track of time hanging out past midnight and crashing exhausted.'),
        'en-slang': ('Staying Out Too Late', 'Staying out at the diner way past midnight and waking up completely wiped.'),
        'zh': ('深夜聚餐过头', '和朋友在外逗留太晚，回家后精疲力竭且睡眠不足。'),
        'ja': ('夜更かしの集まり', '夜遅くまで遊びすぎて、翌朝に重い疲労が残ってしまいます。'),
        'es-MX': ('Parranda Nocturna', 'Se te hace tardísimo cotorreando y al día siguiente no das una.')
    },
    'IST_08': {
        'id': 'Membaca Novel Ringan',
        'en': ('Reading Light Novels', 'Immersing yourself in a light fantasy story to escape academic stress.'),
        'en-slang': ('Reading Fiction', 'Getting lost in a cozy light novel to escape college homework stress.'),
        'zh': ('阅读轻小说', '沉浸在轻松奇幻的文字世界中，享受片刻宁静。'),
        'ja': ('ライトノベル読書', '軽快な物語の世界に没頭して、束の間の静寂を楽しみます。'),
        'es-MX': ('Leer Novela Ligera', 'Te clavas en una lectura ligera y entretenida para desconectar.')
    },
    'IST_09': {
        'id': 'Rebahan & Overthinking',
        'en': ('Bedtime Overthinking', 'Lying in bed meant to rest, but trapped in spirals about future deadlines.'),
        'en-slang': ('Ceiling Staring Spiral', 'Lying in bed pretending to nap while having mini panic attacks over deadlines.'),
        'zh': ('床上胡思乱想', '本想躺在床上休息片刻，脑海里却全是论文和作业截止日。'),
        'ja': ('横になって考えすぎ', 'ベッドで休むつもりが、課題と卒論の締め切りが頭を離れない。'),
        'es-MX': ('Tumbado y Sobrepensando', 'Te acuestas a descansar tantito pero te gana la ansiedad de las entregas.')
    },
    'IST_10': {
        'id': 'Binge Watch Maraton',
        'en': ('Binge-Watching Marathon', 'Watching episode after episode of a series until afternoon turns to dark.'),
        'en-slang': ('Binge-Watching Marathon', 'Bingeing a whole season in one sitting until day turns to night.'),
        'zh': ('连续刷剧追更', '一口气连看好几集热门电视剧，回过神来天都快黑了。'),
        'ja': ('ドラマ一気見', '気になっていたドラマを連続視聴してしまい、時間を忘れる。'),
        'es-MX': ('Maratón de Series', 'Te avientas 4 capítulos seguidos de tu serie y se te va el día.')
    },
    'IST_11': {
        'id': 'Makan Berat & Food Coma',
        'en': ('Heavy Meal & Food Coma', 'Overeating delicious food until your eyelids feel like lead weights.'),
        'en-slang': ('Heavy Meal Food Coma', 'Eating way too much heavy food until you catch the unshakeable food coma.'),
        'zh': ('饱腹食困昏睡', '午餐吃得实在太饱，眼皮沉重难以保持清醒。'),
        'ja': ('食べ過ぎ・食後昏睡', '満腹まで食べすぎて頭がボーッとし、集中力が完全に消失。'),
        'es-MX': ('El Mal del Puerco', 'Comes pesado hasta reventar y te da una modorra inaguantable.')
    },
    'IST_12': {
        'id': 'Bersih-bersih Kamar Impulsif',
        'en': ('Impulsive Room Cleaning', 'Suddenly vacuuming and organizing shelves just to delay starting homework.'),
        'en-slang': ('Panic Cleaning', 'Suddenly deep cleaning your whole bedroom just to dodge writing your essay.'),
        'zh': ('突发性打扫房间', '为了逃避写作业，突然把书架和房间里里外外整理得一尘不染。'),
        'ja': ('突発的な部屋掃除', '課題から逃避するために、突然部屋や本棚の大掃除を始める。'),
        'es-MX': ('Limpieza Impulsiva', 'Te pones a trapear y ordenar tu cuarto con tal de no hacer la tarea.')
    }
}

# Characters (CHR-01..12) localized profiles
CHARACTERS_DATA = {
    'CHR-01': {
        'name': 'Raden',
        'major': {'en': 'B.A. Public Relations', 'en-slang': 'PR Major', 'zh': '公共关系学士', 'ja': '広報・PR専攻', 'es-MX': 'Lic. en Relaciones Públicas'},
        'faculty': {'en': 'Faculty of Communication', 'en-slang': 'Comms School', 'zh': '传播学院', 'ja': 'コミュニケーション学部', 'es-MX': 'Facultad de Comunicación'},
        'traitName': {'en': 'Social Butterfly', 'en-slang': 'Social Butterfly', 'zh': '社交达人', 'ja': 'ソーシャル・バタフライ', 'es-MX': 'Alma de la Fiesta'},
        'positiveTrait': {
            'en': 'Gains an extra +2 Joy bonus during social rests (cafeteria hangout or gaming with friends).',
            'en-slang': 'Grabs an extra +2 Joy boost whenever taking social breaks with friends.',
            'zh': '每次进行社交类休息（食堂聚会或开黑）额外获得 +2 兴致加成，随时保持好心情。',
            'ja': '社交的な休息（学食での雑談やゲーム）でやる気+2ボーナスを獲得。',
            'es-MX': 'Gana un bono extra de +2 Alegría cada vez que sale a cotorrear con amigos.'
        },
        'negativeTrait': {
            'en': 'Energy drains faster when forcing late-night study. Cards played at Night cost +1 more Energy.',
            'en-slang': 'Drains energy way faster studying late at night. Night cards cost +1 extra Energy.',
            'zh': '深夜强撑学习精力消耗加剧。夜间打出的所有学习技巧卡额外消耗 +1 精力。',
            'ja': '夜更かし学習でスタミナが急激に消耗。夜フェーズのカードは消費エネルギー+1。',
            'es-MX': 'Se cansa el doble si estudia de noche. Cada carta en la Noche cuesta +1 Energía más.'
        },
        'finalProjectSpawn': {
            'en': 'Thesis project appears between Day 8 and Day 9.',
            'en-slang': 'Senior thesis drops between Day 8 and Day 9.',
            'zh': '毕业论文将在第8至第9天之间正式下达。',
            'ja': '卒業論文は第8日〜第9日の間に提示されます。',
            'es-MX': 'La tesis de titulación aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'A friendly PR student shouldering eldest-child expectations. Thrives among crowds but wastes energy late at night.',
            'en-slang': 'Friendly PR kid carrying big family expectations. Great in groups, but burns out quick studying alone at night.',
            'zh': '开朗随和的公关专业长子，背负着家庭厚望。在人群中如鱼得水，但深夜独处容易过度思虑。',
            'ja': '長男のプレッシャーを背負う陽気な広報学生。人と関わることで輝くが、深夜の一人勉強は苦手。',
            'es-MX': 'Estudiante de relaciones públicas buena onda. Le encanta la gente pero se agota de noche.'
        }
    },
    'CHR-02': {
        'name': 'Nirmala',
        'major': {'en': 'B.A. Indonesian Literature', 'en-slang': 'Literature Major', 'zh': '印度尼西亚文学', 'ja': 'インドネシア文学専攻', 'es-MX': 'Lic. en Letras'},
        'faculty': {'en': 'Faculty of Humanities', 'en-slang': 'Humanities School', 'zh': '人文学院', 'ja': '人文学部', 'es-MX': 'Facultad de Humanidades'},
        'traitName': {'en': 'Literary Solitude', 'en-slang': 'Literary Solitude', 'zh': '书斋静修', 'ja': '文学的孤独', 'es-MX': 'Soledad Literaria'},
        'positiveTrait': {
            'en': 'Enjoys deep focus when studying solo. Reading and solitary rests grant +2 Joy bonus.',
            'en-slang': 'Gets in the zone when studying alone. Reading and quiet breaks grant +2 Joy.',
            'zh': '独处学习时极其专注。个人阅读与安静休息额外获得 +2 兴致加成。',
            'ja': '一人で勉強する際に深い集中力を発揮。読書や静かな休息でやる気+2ボーナス。',
            'es-MX': 'Se concentra cañón cuando estudia sola. Leer y descansar en silencio le dan +2 Alegría.'
        },
        'negativeTrait': {
            'en': 'Overwhelmed by noisy social crowds. Group activities drain Joy and increase Stress.',
            'en-slang': 'Gets drained by loud crowds. Social gatherings drop her Joy and raise Stress.',
            'zh': '面对嘈杂社交环境感到疲惫。集体活动容易消耗兴致并增加压力。',
            'ja': '騒がしい集まりが苦手。大勢での行動はやる気を減らしストレスを増やします。',
            'es-MX': 'Se agobia en fiestas ruidosas. Las reuniones masivas le bajan el ánimo y le dan estrés.'
        },
        'finalProjectSpawn': {
            'en': 'Literary anthology thesis appears between Day 8 and Day 9.',
            'en-slang': 'Literary thesis drops between Day 8 and Day 9.',
            'zh': '文学专著论文将在第8至第9天之间正式下达。',
            'ja': '文学論考の卒業論文は第8日〜第9日の間に提示されます。',
            'es-MX': 'La tesis de análisis literario aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'A quiet literature student finding peace in poetry and quiet library corners.',
            'en-slang': 'Quiet literature major who finds her sanctuary in poetry and library corners.',
            'zh': '文静内敛的文学系才女，在诗歌与图书馆安静角落中寻得心灵宁静。',
            'ja': '詩と静かな図書館を愛する物静かな文学部生。',
            'es-MX': 'Estudiante de letras reservada que ama los libros y los rincones tranquilos de la biblioteca.'
        }
    },
    'CHR-03': {
        'name': 'Celyn',
        'major': {'en': 'B.Des. Visual Communication', 'en-slang': 'Graphic Design', 'zh': '视觉传达设计学士', 'ja': 'ビジュアルデザイン専攻', 'es-MX': 'Lic. en Diseño Gráfico'},
        'faculty': {'en': 'Faculty of Art & Design', 'en-slang': 'Art & Design School', 'zh': '艺术与设计学院', 'ja': '美術デザイン学部', 'es-MX': 'Facultad de Artes y Diseño'},
        'traitName': {'en': 'Artistic Perfectionism', 'en-slang': 'Perfectionist Grind', 'zh': '完美主义画手', 'ja': '完璧主義アーティスト', 'es-MX': 'Perfeccionismo Artístico'},
        'positiveTrait': {
            'en': 'Visual notes and mind maps yield +25% extra Course Understanding.',
            'en-slang': 'Visual notes and diagrams produce +25% extra Understanding.',
            'zh': '运用视觉笔记和思维导图学习时，额外获得 +25% 理解度收益。',
            'ja': 'ビジュアルノートやマインドマップを使った学習で理解度+25%ボーナス。',
            'es-MX': 'Sus notas visuales y mapas mentales le dan un +25% extra de Comprensión.'
        },
        'negativeTrait': {
            'en': 'Rejects the 85% Rule. Refuses to turn in assignments unless 100% finished.',
            'en-slang': 'Refuses the 85% Rule. Will not submit anything until it’s 100% complete.',
            'zh': '坚决拒绝85%及格提交规则。非得将进度打磨至100%才肯交差。',
            'ja': '85%ルールを拒絶。進捗が100%に達するまで課題の提出を認めない。',
            'es-MX': 'Rechaza la regla del 85%. Se niega rotundamente a entregar si no está al 100%.'
        },
        'finalProjectSpawn': {
            'en': 'Design portfolio final project appears between Day 5 and Day 8.',
            'en-slang': 'Graduation design portfolio drops between Day 5 and Day 8.',
            'zh': '毕业设计作品集将在第5至第8天之间正式下达。',
            'ja': '卒業制作ポートフォリオは第5日〜第8日の間に提示されます。',
            'es-MX': 'El portafolio de titulación aparecerá entre el Día 5 y el Día 8.'
        },
        'description': {
            'en': 'A passionate designer who crafts beautiful visual assets but obsesses over every pixel.',
            'en-slang': 'Passionate graphic designer whose work is fire, but who stresses over every pixel.',
            'zh': '才华横溢的视觉设计师，作品惊艳绝伦，却因对每个像素的苛求而频频熬夜。',
            'ja': '細部までこだわり抜く情熱的な美大生。ピクセル単位の完璧さを求める。',
            'es-MX': 'Diseñadora apasionada que hace cosas increíbles pero sufre corrigiendo cada detalle.'
        }
    },
    'CHR-04': {
        'name': 'Fabian',
        'major': {'en': 'B.B.A. Financial Management', 'en-slang': 'Finance Major', 'zh': '财务管理学士', 'ja': '財務管理専攻', 'es-MX': 'Lic. en Finanzas'},
        'faculty': {'en': 'Faculty of Economics', 'en-slang': 'Biz School', 'zh': '经济管理学院', 'ja': '経済学部', 'es-MX': 'Facultad de Economía'},
        'traitName': {'en': 'Calculated Efficiency', 'en-slang': 'ROI Hustler', 'zh': '精算效率', 'ja': '計算された効率性', 'es-MX': 'Eficiencia Calculada'},
        'positiveTrait': {
            'en': 'Master of Pareto principle. Energy costs reduced by 1 for strategic cards.',
            'en-slang': 'Master of ROI. Energy cost dropped by 1 for strategic cards.',
            'zh': '深谙二八定律精髓。打出策略规划类卡牌时消耗精力减少 1 点。',
            'ja': 'パレートの法則の達人。戦略的カードの消費エネルギーが1軽減。',
            'es-MX': 'Domina el principio de Pareto. Las cartas de planeación le cuestan 1 menos de Energía.'
        },
        'negativeTrait': {
            'en': 'Stress spikes rapidly if GPA projections or task deadlines fall behind schedule.',
            'en-slang': 'Stresses out immediately if GPA projections dip or deadlines slip.',
            'zh': '若预期GPA或课业进度落后于预定计划，压力将大幅激增。',
            'ja': '成績予測や課題進捗が計画を下回ると、急激にストレスが上昇する。',
            'es-MX': 'Le da un ataque de nervios si sus notas o entregas se retrasan tantito.'
        },
        'finalProjectSpawn': {
            'en': 'Financial valuation thesis appears between Day 8 and Day 9.',
            'en-slang': 'Financial model thesis drops between Day 8 and Day 9.',
            'zh': '企业财务估值论文将在第8至第9天之间正式下达。',
            'ja': '企業財務分析の卒業論文は第8日〜第9日の間に提示されます。',
            'es-MX': 'La tesis de valuación financiera aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'An ambitious business student who views semester schedules like investment portfolios.',
            'en-slang': 'Ambitious business student who treats his college schedule like an investment portfolio.',
            'zh': '野心勃勃的经管尖子生，将学期日程当成精准投资组合一般精密运营。',
            'ja': '学期スケジュールをポートフォリオのように厳密に管理する野心的な経済学部生。',
            'es-MX': 'Estudiante de finanzas ambicioso que organiza sus materias como inversiones de bolsa.'
        }
    },
    'CHR-05': {
        'name': 'Divan',
        'major': {'en': 'B.Ed. English Education', 'en-slang': 'English Ed Major', 'zh': '英语教育学士', 'ja': '英語教育専攻', 'es-MX': 'Lic. en Enseñanza del Inglés'},
        'faculty': {'en': 'Faculty of Language Education', 'en-slang': 'Education School', 'zh': '教师教育学院', 'ja': '教育学部', 'es-MX': 'Facultad de Educación'},
        'traitName': {'en': 'Pedagogical Empathy', 'en-slang': 'Peer Mentor', 'zh': '共情助学', 'ja': '教育的共感', 'es-MX': 'Empatía Pedagógica'},
        'positiveTrait': {
            'en': 'Feynman and teaching techniques grant +30% extra Understanding and boost Joy.',
            'en-slang': 'Feynman and peer teaching techniques grant +30% Understanding and boost Joy.',
            'zh': '使用费曼技巧与同伴教学卡牌时，额外获得 +30% 理解度并提升兴致。',
            'ja': 'ファインマン技法や指導テクニックで理解度+30%ボーナス＆やる気上昇。',
            'es-MX': 'Usar la técnica Feynman o enseñar a otros le da +30% de Comprensión y le sube el ánimo.'
        },
        'negativeTrait': {
            'en': 'Spends too much time helping others and neglects personal homework deadlines.',
            'en-slang': 'Spends too much time coaching others and neglects his own deadlines.',
            'zh': '经常热心帮同学解题答疑，导致自身独立作业被推迟至压线边缘。',
            'ja': '他人の世話を焼きすぎて、自分の課題の締め切りが後回しになりがち。',
            'es-MX': 'Pierde mucho tiempo ayudando a los demás y deja sus propias tareas al último momento.'
        },
        'finalProjectSpawn': {
            'en': 'Curriculum development thesis appears between Day 8 and Day 9.',
            'en-slang': 'Curriculum design thesis drops between Day 8 and Day 9.',
            'zh': '英语课程开发论文将在第8至第9天之间正式下达。',
            'ja': '英語カリキュラム開発の卒業論文は第8日〜第9日の間に提示されます。',
            'es-MX': 'La tesis de diseño curricular aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'A warm-hearted future teacher who learns best by explaining concepts to peers.',
            'en-slang': 'Warm future teacher who learns best when breaking down concepts for his classmates.',
            'zh': '温厚热心的准英语教师，通过给同学们讲题传道实现自身知识的高效飞跃。',
            'ja': '人に教えることで自らも学ぶ、心優しい英語教育志望の学生。',
            'es-MX': 'Futuro profe bonachón que aprende mucho mejor cuando le explica las cosas a otros.'
        }
    },
    'CHR-06': {
        'name': 'Sheva',
        'major': {'en': 'B.S. Computer Science', 'en-slang': 'CS Major', 'zh': '计算机科学学士', 'ja': '情報科学・CS専攻', 'es-MX': 'Ing. en Computación'},
        'faculty': {'en': 'Faculty of Computer Science', 'en-slang': 'CS School', 'zh': '计算机学院', 'ja': '情報理工学部', 'es-MX': 'Facultad de Ingeniería'},
        'traitName': {'en': 'Algorithmic Flow', 'en-slang': 'Hyperfocus Hacker', 'zh': '算法心流', 'ja': 'アルゴリズミック・フロー', 'es-MX': 'Flujo Algorítmico'},
        'positiveTrait': {
            'en': 'Enters deep flow during coding sprints. Progress gains increased by +20%.',
            'en-slang': 'Hits insane flow during coding sprints. Task Progress boosted by +20%.',
            'zh': '进入编程冲刺时沉浸感极强。所有作业进度获取速度大幅提升 +20%。',
            'ja': 'コーディングのスプリントで深いフロー状態に入り、進捗獲得量が+20%増加。',
            'es-MX': 'Entra en un estado de flujo impresionante al programar y avanza +20% más rápido.'
        },
        'negativeTrait': {
            'en': 'Ignores physical needs when hyperfocused. Forgetting meals and sleep spikes Stress.',
            'en-slang': 'Forgets food and sleep while hyperfocused, causing sudden Stress spikes.',
            'zh': '过度沉迷时完全忽视身体需求。漏餐与熬夜会导致压力突发性飙升。',
            'ja': '集中しすぎると食事や睡眠を忘れ、急激に体調を崩してストレスが増加する。',
            'es-MX': 'Se le olvida comer y dormir cuando se clava programando y el estrés se le va al cielo.'
        },
        'finalProjectSpawn': {
            'en': 'Full-stack software thesis project appears between Day 8 and Day 9.',
            'en-slang': 'Full-stack graduation project drops between Day 8 and Day 9.',
            'zh': '全栈软件开发毕业设计将在第8至第9天之间正式下达。',
            'ja': 'フルスタック開発の卒業制作は第8日〜第9日の間に提示されます。',
            'es-MX': 'El proyecto de software de titulación aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'A sharp computer science student who can code full projects in single hyperfocus runs.',
            'en-slang': 'Cracked CS kid who can code whole apps in one sitting, if he remembers to eat.',
            'zh': '思路极其敏锐的程序员，能在一轮高能沉浸中写完整个大作业项目。',
            'ja': '一度ゾーンに入れば驚異的なスピードでコードを書き上げる凄腕プログラマー。',
            'es-MX': 'Ingeniero brillante que puede programar un proyecto entero de una sola sentada.'
        }
    },
    'CHR-07': {
        'name': 'Bhumi',
        'major': {'en': 'B.S. Psychology', 'en-slang': 'Psych Major', 'zh': '心理学学士', 'ja': '心理学専攻', 'es-MX': 'Lic. en Psicología'},
        'faculty': {'en': 'Faculty of Psychology', 'en-slang': 'Psych School', 'zh': '心理学院', 'ja': '心理学部', 'es-MX': 'Facultad de Psicología'},
        'traitName': {'en': 'Adaptive Mind', 'en-slang': 'Adaptive Mind', 'zh': '自适心灵', 'ja': '適応マインド', 'es-MX': 'Mente Adaptable'},
        'positiveTrait': {
            'en': 'Channels high stress into energy reserves via the Adapt technique.',
            'en-slang': 'Turns high panic into surplus energy reserves using his Adapt strat.',
            'zh': '在重压下展现顽强心理弹性。可通过独门技巧将压力顺畅转化为备用能量储备。',
            'ja': '高いプレッシャー下で真価を発揮。独自の適応テクニックでストレスを予備エネルギーに変換。',
            'es-MX': 'Convierte el estrés en reservas de energía con su técnica exclusiva Adapt.'
        },
        'negativeTrait': {
            'en': 'If mental burden exceeds safe limits, energy reserves can be suddenly purged.',
            'en-slang': 'If burden piles up too high, all his reserve energy can blow out at once.',
            'zh': '若心理负荷严重超限，可能遭遇突发性心理脱力，瞬间清空所有储备能量。',
            'ja': '過度な精神負荷が蓄積すると突発的な脱力感に襲われ、予備エネルギーを一気に失う恐れがある。',
            'es-MX': 'Si la carga mental se desborda, puede quemar todas sus reservas de golpe.'
        },
        'finalProjectSpawn': {
            'en': 'Clinical psychology thesis appears between Day 8 and Day 9.',
            'en-slang': 'Psychology senior thesis drops between Day 8 and Day 9.',
            'zh': '心理学毕业论文将在第8至第9天之间正式下达。',
            'ja': '心理学の卒業論文は第8日〜第9日の間に提示されます。',
            'es-MX': 'La tesis de psicología aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'A reflective psychology student possessing deep emotional resilience and self-regulation.',
            'en-slang': 'Reflective psych major who knows how to regulate his mind under crazy pressure.',
            'zh': '深具自省精神的心理系学者，拥有卓越的情绪调节力与逆境适应潜能。',
            'ja': '卓越した感情知性と精神の回復力を持つ、思慮深い心理学部生。',
            'es-MX': 'Estudiante de psicología reflexivo con una resiliencia emocional admirable.'
        }
    },
    'CHR-08': {
        'name': 'Mahika',
        'major': {'en': 'M.D. Medical Sciences', 'en-slang': 'Pre-Med / Med Student', 'zh': '临床医学学士', 'ja': '医学科専攻', 'es-MX': 'Médico Cirujano'},
        'faculty': {'en': 'Faculty of Medicine', 'en-slang': 'Med School', 'zh': '医学院', 'ja': '医学部', 'es-MX': 'Facultad de Medicina'},
        'traitName': {'en': 'Clinical Triage & Code Blue', 'en-slang': 'Triage & Code Blue', 'zh': '临床急救与蓝码', 'ja': '臨床トリアージ＆コード・ブルー', 'es-MX': 'Triaje Clínico y Código Azul'},
        'positiveTrait': {
            'en': 'Phenomenal stamina for heavy clinical tasks. Cleared tasks boost speed on upcoming assignments.',
            'en-slang': 'Crazy endurance for heavy hospital shifts. Clearing tasks speeds up the next ones.',
            'zh': '经受过严格临床轮转淬炼。完成的任务越多，后续作业处理速度呈阶梯式爆发。',
            'ja': '過密な臨床実習で鍛え抜かれた驚異の処理速度。課題をこなすほど次が加速する。',
            'es-MX': 'Aguante brutal para turnos pesados. Entre más tareas saca, más rápido vuela en las siguientes.'
        },
        'negativeTrait': {
            'en': 'Vulnerable to Code Blue emergency collapses if high fatigue is ignored.',
            'en-slang': 'Risks entering Code Blue collapse if she ignores severe burnout signs.',
            'zh': '在光鲜医术背后隐藏着身心崩溃的蓝码危机，忽视疲劳会导致紧急休克强制住院。',
            'ja': '疲労を放置すると突如コード・ブルー（救急崩壊）に陥り、強制休息を余儀なくされる。',
            'es-MX': 'Corre riesgo de entrar en Código Azul si ignora las señales de agotamiento extremo.'
        },
        'finalProjectSpawn': {
            'en': 'Comprehensive OSCE clinical exam appears between Day 9 and Day 12 after all ward rotations are cleared.',
            'en-slang': 'OSCE clinical board exam drops between Day 9 and Day 12 after ward shifts.',
            'zh': 'OSCE临床综合技能考核将在完成全部前置科室实习后，于第9至第12天正式启动。',
            'ja': 'OSCE総合臨床実技試験は病棟実習完了後、第9日〜第12日の間に提示されます。',
            'es-MX': 'El examen clínico práctico OSCE aparecerá entre el Día 9 y el Día 12.'
        },
        'description': {
            'en': 'A brilliant medical student who operates at peak clinical efficiency, but must manage critical burnout risk.',
            'en-slang': 'Brilliant med student operating on pure clinical efficiency, but living on the edge of burnout.',
            'zh': '顶尖医学院天才少女，工作节奏雷厉风行，但必须时刻警惕突发体力断崖。',
            'ja': '圧倒的な頭脳と集中力を持つ医学生。ただし限界を超えると一気に倒れる危うさを秘める。',
            'es-MX': 'Genio de la medicina que jala a velocidad clínica pero vive al filo del colapso físico.'
        }
    },
    'CHR-09': {
        'name': 'Rendra',
        'major': {'en': 'LL.B. Jurisprudence', 'en-slang': 'Law Student', 'zh': '法学学士', 'ja': '法学・法律専攻', 'es-MX': 'Lic. en Derecho'},
        'faculty': {'en': 'Faculty of Law', 'en-slang': 'Law School', 'zh': '法学院', 'ja': '法学部', 'es-MX': 'Facultad de Derecho'},
        'traitName': {'en': "The Devil's Court", 'en-slang': "The Devil's Court", 'zh': '魔鬼法庭辩护', 'ja': '悪魔の法廷', 'es-MX': 'La Corte del Diablo'},
        'positiveTrait': {
            'en': 'Turns night shifts into high-stakes court gambles that multiply study gains up to 4x.',
            'en-slang': 'Turns midnight study into wild gambles that can multiply card gains up to 4x.',
            'zh': '善于在深夜法庭辩论博弈中压榨胜率，打出的技巧卡最高可获得4倍爆发性收益。',
            'ja': '夜の法廷審理でハイリスクな賭けに挑み、カード効果を最大4倍に跳ね上げる。',
            'es-MX': 'Convierte la noche en un juicio de apuestas donde multiplica sus ganancias hasta 4x.'
        },
        'negativeTrait': {
            'en': 'Playing with the Devil risks severe Judgement penalties that drain morale and GPA.',
            'en-slang': 'Gambling with the Devil can backfire with nasty Judgement penalties.',
            'zh': '与魔鬼博弈一旦失足便会招致“严惩审判”，被扣除大量精力与学业积分。',
            'ja': '悪魔の賭けに敗れると重い「審判」デバフを受け、やる気と成績に大打撃を被る。',
            'es-MX': 'Si pierde en sus apuestas nocturnas, recibe castigos duros que le pegan a sus notas.'
        },
        'finalProjectSpawn': {
            'en': 'Moot court legal advocacy project appears between Day 5 and Day 8.',
            'en-slang': 'Moot court advocacy case drops between Day 5 and Day 8.',
            'zh': '模拟法庭辩护案终审项目将在第5至第8天之间正式下达。',
            'ja': '模擬裁判の弁護事案は第5日〜第8日の間に提示されます。',
            'es-MX': 'El caso de juicio simulado para titulación aparecerá entre el Día 5 y el Día 8.'
        },
        'description': {
            'en': 'A charismatic law student who leverages rhetorical loopholes and midnight courtroom stakes to turn the tide.',
            'en-slang': 'Charismatic law kid who finds every loophole and gambles at midnight to clutch victories.',
            'zh': '言辞犀利、魅力非凡的法学辩手，擅长利用深夜策略博弈实现惊险绝地反杀。',
            'ja': '深夜の法廷で舌戦を繰り広げ、圧倒的弁舌で不利な戦況を覆すカリスマ法学生。',
            'es-MX': 'Abogado carismático y mañoso que aprovecha cualquier resquicio legal para salirse con la suya.'
        }
    },
    'CHR-10': {
        'name': 'Rasheed',
        'major': {'en': 'B.S. Robotics & Artificial Intelligence', 'en-slang': 'Robotics & AI Major', 'zh': '机器人与人工智能学士', 'ja': 'ロボティクス＆AI専攻', 'es-MX': 'Ing. en Robótica e IA'},
        'faculty': {'en': 'Faculty of Industrial Technology', 'en-slang': 'Tech & Engineering', 'zh': '工业技术学院', 'ja': '情報工学部', 'es-MX': 'Facultad de Ingeniería'},
        'traitName': {'en': 'Dual-Task Autonomous AI', 'en-slang': 'Dual-Task AI Bot', 'zh': '双核自主AI协战', 'ja': '自律型AIデュアルタスク', 'es-MX': 'IA Autónoma de Doble Tarea'},
        'positiveTrait': {
            'en': 'Delegates AI-compatible tasks to an autonomous bot in Slot 2 to build progress and understanding passively.',
            'en-slang': 'Offloads tasks to his custom AI bot in Slot 2 to grind progress and Understanding on autopilot.',
            'zh': '可将兼容作业指派给2号位的自主AI助手协同处理，坐享持续稳定的理解度与进度收益。',
            'ja': 'AI対応課題をスロット2の自律アシスタントに委任し、放置しながら自動で進捗と理解度を稼ぐ。',
            'es-MX': 'Le encarga tareas a su bot de IA en el Espacio 2 para avanzar en automático.'
        },
        'negativeTrait': {
            'en': 'AI caps progress at 75% (must finish manually). Overheated drift risk triggers 4x4 Sudoku logic crash.',
            'en-slang': 'AI caps out at 75% (gotta finish it yourself). If drift gets too high, it crashes and needs a Sudoku fix.',
            'zh': 'AI最多只能推进至75%进度，且漂移风险过高会导致系统死机，需要解开4x4数独谜题方能修复。',
            'ja': 'AIは75%までしか進められず（残りは手動）。過熱によるドリフトでクラッシュすると4x4数独の修復が必要。',
            'es-MX': 'La IA solo llega al 75% (el resto es a mano). Si se sobrecalienta, se traba y ocupa resolver un Sudoku 4x4.'
        },
        'finalProjectSpawn': {
            'en': 'Autonomous robotics prototype final project begins between Day 5 and Day 8.',
            'en-slang': 'Autonomous robot hardware prototype drops between Day 5 and Day 8.',
            'zh': '智能机器人硬件原型设计将在第5至第8天之间正式启动。',
            'ja': '自律型ロボットのハードウェア試作は第5日〜第8日の間に提示されます。',
            'es-MX': 'El prototipo robótico de titulación comenzará a ensamblarse entre el Día 5 y el Día 8.'
        },
        'description': {
            'en': 'A robotics prodigy who offloads assignments to his custom AI bot, but must prevent system crashes.',
            'en-slang': 'Robotics prodigy who automates his homework with an AI bot, but has to stop it from overheating.',
            'zh': '精通算法与硬件的机器人天才，依靠自主AI协助完成繁杂学业，但需严控系统崩溃风险。',
            'ja': '自作AIに課題を代行させる天才ロボット工学者。ただしシステムのオーバーヒートには要注意。',
            'es-MX': 'Prodigio de la robótica que automatiza sus tareas con IA pero debe cuidar que no se le queme el sistema.'
        }
    },
    'CHR-11': {
        'name': 'Nindya',
        'major': {'en': 'B.Arch. Architecture', 'en-slang': 'Architecture Major', 'zh': '建筑学士', 'ja': '建築学専攻', 'es-MX': 'Lic. en Arquitectura'},
        'faculty': {'en': 'Faculty of Civil Engineering & Planning', 'en-slang': 'Architecture School', 'zh': '土木工程与环境规划学院', 'ja': '建築環境デザイン学部', 'es-MX': 'Facultad de Arquitectura'},
        'traitName': {'en': 'Prestressed Resilience', 'en-slang': 'Studio Charrette', 'zh': '预应力韧性设计', 'ja': 'プレストレスト・レジリエンス', 'es-MX': 'Resiliencia Preesforzada'},
        'positiveTrait': {
            'en': 'Steel-like mental resilience under heavy task piles. Gaining studio efficiency when cards stack.',
            'en-slang': 'Gets more locked in the bigger her homework stack gets. Studio runs boost card efficiency.',
            'zh': '抗压能力坚如磐石。书桌堆积的作业越多，专注度越高，精力消耗反而更低。',
            'ja': '重圧に負けない鋼のメンタル。課題が山積みになるほど集中力とエネルギー効率がアップ。',
            'es-MX': 'Mente de acero. Entre más se le juntan los planos, más rápido y enfocado trabaja.'
        },
        'negativeTrait': {
            'en': 'Architectural studio sheets require rigorous professor reviews at 70% progress. Rejection costs -20% progress.',
            'en-slang': 'Major studio drawings hit a hard gate at 70% that needs professor critique. Rejection slashes -20% progress.',
            'zh': '所有大型建筑图纸达到70%进度时强制锁定，必须通过导师严苛过审（ACC），驳回将削减20%进度。',
            'ja': '主要な図面課題は70%で教授の講評（ACC）が必須。突き返されると進捗が-20%カットされる。',
            'es-MX': 'Los planos se bloquean al 70% y ocupan revisión del profesor. Si te reprueba, pierdes -20% de avance.'
        },
        'finalProjectSpawn': {
            'en': 'Comprehensive studio architectural design project appears between Day 9 and Day 12.',
            'en-slang': 'Graduation architectural design studio drops between Day 9 and Day 12.',
            'zh': '大型建筑设计终期综合图纸将在第9至第12天之间正式下达。',
            'ja': '総合建築設計の卒業制作は第9日〜第12日の間に提示されます。',
            'es-MX': 'El proyecto final de diseño arquitectónico aparecerá entre el Día 9 y el Día 12.'
        },
        'description': {
            'en': 'A determined architecture student whose work shines brightest in the pressure of late-night studio charrettes.',
            'en-slang': 'Tenacious architecture major who thrives in midnight studio charrettes, surviving on sheer grit.',
            'zh': '韧性极强的建筑系女生，在深夜制图工坊的重压下展现出惊人的专业定力与抗剪切强度。',
            'ja': '深夜の製図室で本領を発揮するタフな建築学科生。重圧がかかるほど図面が冴え渡る。',
            'es-MX': 'Arquitecta tenaz que saca lo mejor de sí en las desveladas de taller bajo máxima presión.'
        }
    },
    'CHR-12': {
        'name': 'Pia',
        'major': {'en': 'B.S. Pure Chemistry', 'en-slang': 'Chemistry Major', 'zh': '纯粹化学学士', 'ja': '純粋化学専攻', 'es-MX': 'Lic. en Química Pura'},
        'faculty': {'en': 'Faculty of Mathematics & Natural Sciences', 'en-slang': 'Science School', 'zh': '数学与自然科学学院', 'ja': '理学部化学科', 'es-MX': 'Facultad de Ciencias Químicas'},
        'traitName': {'en': 'Chemical Trifecta Reagents', 'en-slang': 'Lab Chemical Trifecta', 'zh': '三元化学反应试剂', 'ja': '化学反応トリフェクタ', 'es-MX': 'Trifecta de Reactivos Químicos'},
        'positiveTrait': {
            'en': 'Synthesizes combinations of three chemical reagents (Acid, Base, Catalyst) to produce explosive study reactions.',
            'en-slang': 'Mixes three chemical reagents (Acid, Base, Catalyst) to brew insane study buffs.',
            'zh': '在章节开端调配酸、碱、催化剂三元试剂，诱发剧烈化学反应以成倍强化学习表现。',
            'ja': '酸・塩基・触媒の3つの試薬を調合し、爆発的な学習ブースト反応を引き起こす。',
            'es-MX': 'Mezcla reactivos (Ácido, Base y Catalizador) para crear reacciones químicas que disparan su estudio.'
        },
        'negativeTrait': {
            'en': 'Every explosive reaction demands an equal trade-off in stress, energy, or stability.',
            'en-slang': 'Every explosive chemical reaction comes with a price in stress or energy stability.',
            'zh': '每一场强烈的化学反应都遵循等价交换法则，伴随不容小觑的副反应代价。',
            'ja': 'すべての爆発的反応には等価交換の法則が働き、相応の代償（ストレス等）を伴う。',
            'es-MX': 'Cada reacción química potente cobra su factura en estrés, cansancio o inestabilidad.'
        },
        'finalProjectSpawn': {
            'en': 'Laboratory chemistry research project appears between Day 8 and Day 9.',
            'en-slang': 'Senior lab research thesis drops between Day 8 and Day 9.',
            'zh': '化学实验室终期研究大课题将在第8至第9天之间正式下达。',
            'ja': '化学実験の卒業研究は第8日〜第9日の間に提示されます。',
            'es-MX': 'El proyecto de investigación en laboratorio aparecerá entre el Día 8 y el Día 9.'
        },
        'description': {
            'en': 'A cheerful chemistry student who treats her desk like an experimental laboratory for explosive study reactions.',
            'en-slang': 'Bubbly chemistry major who treats her study desk like a mad-science lab for explosive productivity.',
            'zh': '元气满满的化学系学妹，把书桌当成科学实验室，热衷于调配化学试剂创造爆炸性学习成效。',
            'ja': '机を実験室に見立てて試薬を調合し、爆発的な学習効果を生み出す明るい化学徒。',
            'es-MX': 'Química entusiasta que convierte su escritorio en un laboratorio de experimentos bien prendidos.'
        }
    }
}

print("Loaded all technique, rest, and character localization data.")
