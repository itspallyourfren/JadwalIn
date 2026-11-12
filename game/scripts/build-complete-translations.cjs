// game/scripts/build-complete-translations.cjs
// Comprehensive task and campus event translation generator for JadwalIn
const fs = require('fs');
const path = require('path');

const LOCALES_DIR = path.resolve(__dirname, '..', 'src', 'data', 'locales');
const tasksMaster = require('../src/data/tugas_karakter.json');
const eventsMaster = require('../src/data/event_kampus.json');

// --- 1. ALL 12 CAMPUS EVENTS (EVT_01 to EVT_12) TRANSLATIONS ---
const EVENTS_TRANSLATIONS = {
  EVT_01: {
    en: {
      title: 'AI Quick-Prompt vs Rigorous Research',
      description: 'Your analysis chapter is completely stalled. A generative AI tool can cook up instant draft paragraphs in seconds, but you risk stumbling during oral defense when the examiner probes your methodology.',
      optionA: 'Spam AI Prompts!',
      thoughtA: 'Using AI generates a draft in minutes to clear the analysis chapter, but if the prof quizzes the theoretical logic, I will have to scramble.',
      optionB: 'Type It From Scratch!',
      thoughtB: 'Digging through citations one by one burns an entire day, but the conceptual grasp will stick with me through final defense.'
    },
    'en-slang': {
      title: 'AI Prompt Speedrun vs Solo Research',
      description: 'Your thesis chapter is completely stalled. A generative AI tool can cook up a whole chapter in five seconds, but if the prof quizzes your logic during presentation, you might get cooked.',
      optionA: 'Spam AI Prompts!',
      thoughtA: 'If I use AI, the draft finishes in minutes and the chapter is done, but if the examiner grills my arguments, my brain will be fried.',
      optionB: 'Type Every Word Solo!',
      thoughtB: 'Combing through papers one by one eats up my whole day, but the theory will be rock solid for defense day.'
    },
    zh: {
      title: 'AI极速代笔 vs 扎实文献研读',
      description: '论文数据分析章节陷入僵局。生成式AI可以在几秒内生成完整草稿，但答辩时导师追问核心逻辑你将面临被考倒的巨大风险。',
      optionA: '极速AI生成草稿！',
      thoughtA: '用AI几分钟就能交差把分析章节搞定，但要是答辩老师追问论证逻辑，我就得当场抓瞎了。',
      optionB: '老老实实逐字手打！',
      thoughtB: '逐本翻阅文献确实耗时耗力，但真正吃透的概念能一直撑到毕业答辩稳操胜券。'
    },
    ja: {
      title: 'AIプロンプト即効 vs 地道な独自調査',
      description: '論文の分析章の執筆が完全にストップ。生成AIを使えば一瞬で下書きが完成するが、口頭試問で教授に論理展開を突っ込まれた際に答えられないリスクを伴う。',
      optionA: 'AIプロンプトで即作成！',
      thoughtA: 'AIを使えば数分で草稿ができて分析章をクリアできるが、試問で論理を突かれたら頭を抱えることになる。',
      optionB: 'ゼロから手打ちで執筆！',
      thoughtB: '文献を1冊ずつ読み直すのは丸一日潰れるが、本質的な理解は最終試問まで確実に頭に残る。'
    },
    'es-MX': {
      title: 'Prompt Rápido con IA vs Investigación Propia',
      description: 'El capítulo de análisis está totalmente atascado. Una IA generativa puede darte un borrador en segundos, pero corres el riesgo de no poder defender los conceptos ante el sínodo.',
      optionA: '¡Métele Prompts a la IA!',
      thoughtA: 'Con la IA el borrador queda en minutos y termino el capítulo, pero si el profe pregunta de dónde salió cada idea, tendré que improvisar.',
      optionB: '¡Escribir Todo Desde Cero!',
      thoughtB: 'Revisar fuentes una por una me va a tomar todo el día, pero dominaré los conceptos hasta el examen profesional.'
    }
  },
  EVT_02: {
    en: {
      title: 'Restful Sleep vs All-Nighter Crunch',
      description: 'The clock strikes 11:00 PM and the major assignment deadline is looming. Forcing an all-nighter could hit the milestone before dawn, but risks wrecking your stamina and cognitive focus tomorrow.',
      optionA: 'Pull an All-Nighter!',
      thoughtA: 'Grinding tonight pushes the project forward before dawn, but my body will be shattered and my head will pound tomorrow morning.',
      optionB: 'Hit the Pillow and Sleep!',
      thoughtB: 'Sleeping now guarantees a refreshed body and sharp mind for tomorrow, even if the assignment queue remains waiting.'
    },
    'en-slang': {
      title: 'Catching Sleep vs All-Nighter Grind',
      description: 'It is 11 PM and the massive deadline is breathing down your neck. Pulling an all-nighter might hit the target before sunrise, but tomorrow morning you will feel like a zombie.',
      optionA: 'Grind Till Sunrise!',
      thoughtA: 'If I power through tonight, the big project is basically rescued before morning, but I will be completely fried tomorrow.',
      optionB: 'Hit the Hay, Sleep First!',
      thoughtB: 'Going to bed now gives me crisp brain cells for tomorrow, even if tomorrow-me has to face the deadline backlog.'
    },
    zh: {
      title: '安稳入眠 vs 极限通宵突击',
      description: '时钟已指向夜间11点，大作业截止时间迫在眉睫。熬夜通宵能在黎明前赶出成果，但次日身体透支和注意力涣散的代价极为沉重。',
      optionA: '直接通宵战到天亮！',
      thoughtA: '今晚通宵硬肝确实能把大作业进度抢出来，但代价是明天早晨头痛欲裂身体垮掉。',
      optionB: '拉上被子倒头大睡！',
      thoughtB: '现在睡觉能保住明天的体力和清醒头脑，哪怕未完成的作业依然在桌上等我。'
    },
    ja: {
      title: 'ぐっすり快眠 vs 恐怖の徹夜スプリント',
      description: '時計はすでに午後11時。大課題の提出期限が目前に迫る。徹夜で追い込めば夜明け前に提出できるが、翌朝の体力と集中力は完全に崩壊するリスクがある。',
      optionA: '夜明けまで一気に完徹！',
      thoughtA: '今夜追い込めば大課題の進捗は一気に稼げるが、明日の朝は体がボロボロで頭痛に悩まされる。',
      optionB: '布団をかぶって即就寝！',
      thoughtB: '今寝れば明日はスッキリした頭で活動できる。残った課題と向き合う覚悟さえあれば。'
    },
    'es-MX': {
      title: 'Dormir Bien vs Desvelada Extrema',
      description: 'Son las 11:00 PM y la entrega del proyecto final está encima. Desvelarse toda la noche salvaría la entrega, pero arriesga arruinar tu cuerpo y concentración para mañana.',
      optionA: '¡A Desvelarse sin Piedad!',
      thoughtA: 'Si me desvelo avanzo un montón antes del amanecer, aunque mañana por la mañana traeré el cuerpo destrozado.',
      optionB: '¡A la Cama a Descansar!',
      thoughtB: 'Dormir ahorita me dará la mente fresca y energía para mañana, aunque los pendientes sigan esperando.'
    }
  },
  EVT_03: {
    en: {
      title: 'Ambitious Extra Credit',
      description: 'The lecturer opens an optional self-directed assignment for students aiming to lock down an A grade in a critical course. Accepting it, however, adds to your already heavy semester workload.',
      optionA: 'Take the Extra Assignment!',
      thoughtA: 'Grabbing this extra credit locks down an A on my transcript and deepens mastery, provided I can balance an even tighter calendar.',
      optionB: 'Pass for Now, Focus on Main Work!',
      thoughtB: 'Passing leaves my energy intact to finish core projects with excellence, free from side-task clutter.'
    },
    'en-slang': {
      title: 'Sweaty Extra Credit Hustle',
      description: 'The prof drops an optional extra credit task for tryhards wanting to clutch an A. But claiming it packs yet another heavy assignment onto your desk.',
      optionA: 'Grab That Extra Credit!',
      thoughtA: 'Snatching this locks down an A on my transcript and buffs my knowledge, assuming I do not collapse under the workload.',
      optionB: 'Hard Pass, Stick to Core Work!',
      thoughtB: 'Passing keeps my stamina intact so I can polish my main project without side-quest distraction.'
    },
    zh: {
      title: '绩点内卷加分题',
      description: '主讲教授发布了一项自选加分大作业，为追求满绩A等的同学提供加分机会。但接下它意味着本已拥挤的学期任务栏又多了一项重担。',
      optionA: '拿下加分大作业！',
      thoughtA: '拿下这个加分项能把成绩单锁定在A等并深化理解，前提是我必须扛得住更紧凑的日程。',
      optionB: '果断放弃，死守核心大作！',
      thoughtB: '放弃加分能把全部精力集中在核心项目上做到最好，不用被旁枝末节的任务分心。'
    },
    ja: {
      title: '成績A狙いの追加課題',
      description: '担当教授が成績評価Aを目指す学生向けに任意の追加レポートを提示。受託すれば成績は跳ね上がるが、すでに過密な課題スケジュールがさらに圧迫される。',
      optionA: '追加課題を全力で受託！',
      thoughtA: '追加課題を取れば成績Aがほぼ確定し理解度も深まるが、さらに過密になる予定を乗り切る必要がある。',
      optionB: '見送ってメイン課題に集中！',
      thoughtB: '見送ることで体力を温存し、メインプロジェクトを完璧に仕上げることに専念できる。'
    },
    'es-MX': {
      title: 'Puntos Extra para Matados',
      description: 'El profesor ofrece una tarea opcional para quienes buscan asegurar un 10. Pero aceptarla cargará aún más tu ya pesada lista de pendientes del semestre.',
      optionA: '¡Échate la Tarea Extra!',
      thoughtA: 'Tomar la tarea extra asegura el 10 en mi boleta y aprendo más, siempre y cuando aguante la carga de trabajo.',
      optionB: '¡Paso, Mejor el Proyecto Principal!',
      thoughtB: 'Rechazarla me deja la pila completa para terminar mi proyecto principal con calidad y sin distracciones.'
    }
  },
  EVT_04: {
    en: {
      title: 'Library War vs Draining Wallet',
      description: 'The main course textbook only has one physical copy left in the library, and another student checked it out. Your choices are buying a brand-new copy that costs a whole week of grocery money, or patiently waiting on the library waitlist.',
      optionA: 'Buy the Book Outright!',
      thoughtA: 'Buying it puts the reference right on my desk whenever I need it, but my grocery budget this week is toast.',
      optionB: 'Join Library Waitlist!',
      thoughtB: 'Waiting for the library copy keeps my finances safe, though I must plan study blocks whenever it finally becomes available.'
    },
    'en-slang': {
      title: 'Library Book War vs Empty Wallet',
      description: 'The sacred exam textbook only has one copy in the library and someone snagged it. Either drop a full week of food money on a brand new copy, or pray on the library waitlist.',
      optionA: 'Buy the Book Right Now!',
      thoughtA: 'Buying it puts the book right on my desk 24/7, but my food wallet for the week is officially obliterated.',
      optionB: 'Camp the Library Waitlist!',
      thoughtB: 'Waiting keeps my bank account breathing, even if I have to scramble to read it once it is returned.'
    },
    zh: {
      title: '抢占图书馆 vs 掏空钱包',
      description: '期末核心指定教材在图书馆仅剩孤本且已被他人借走。摆在你面前的抉择是：花掉整整一周饭钱自费买新书，还是在预约等待队列中耐心排队。',
      optionA: '狠心直接自费买新书！',
      thoughtA: '咬牙买下能随时把核心教材摊在桌前查阅，代价是这周的生活费预算瞬间见底。',
      optionB: '进图书馆预约名单等轮转！',
      thoughtB: '排队借阅能保住生活费开销，但必须时刻留意归还动态，一旦到手就得争分夺秒研读。'
    },
    ja: {
      title: '図書館の争奪戦 vs 財布の危機',
      description: '試験の必須参考文献が図書館に最後の1冊しかなく、他の学生に借りられている。1週間分の食費を叩いて新品を買うか、図書館の返却順番待ちに並ぶかの選択。',
      optionA: '原著を自費で即購入！',
      thoughtA: '本を買えばいつでも机の上で調べられるが、今週の食費は完全に吹き飛ぶ。',
      optionB: '図書館の予約リストで待機！',
      thoughtB: '順番待ちなら出費ゼロで済むが、本が戻ってきた時に集中して読み切る計画性が必要だ。'
    },
    'es-MX': {
      title: 'Guerra en la Biblioteca vs Romper el Cochinito',
      description: 'El libro clave del examen solo tiene un ejemplar en la biblioteca y ya lo apartaron. O compras el libro nuevo con el dinero de la comida de la semana, o esperas turno.',
      optionA: '¡Comprar el Libro Nuevo!',
      thoughtA: 'Comprarlo me deja el libro en el escritorio cuando quiera, pero el presupuesto de comida de la semana se acabó.',
      optionB: '¡Anotarme en Lista de Espera!',
      thoughtB: 'Esperar turno cuida mi cartera, aunque tendré que apurarme a leerlo en cuanto lo devuelvan.'
    }
  },
  EVT_05: {
    en: {
      title: 'Trendy Café Vibe vs Dorm Hermit Cave',
      description: 'Your project squad invites you to study at a bustling aesthetic café with loud background playlists. The vibe is lively and social, but way too noisy for deep, complex analytical reasoning.',
      optionA: 'Head to the Café Together!',
      thoughtA: 'Studying at the café with friends lifts morale and beats isolation, even if noisy banter chips away at raw concentration.',
      optionB: 'Lock Down in the Dorm Room!',
      thoughtB: 'A silent dorm room unlocks peak analytical depth, even if total silence can feel lonely and monotonous.'
    },
    'en-slang': {
      title: 'Hyped Café Vibe vs Dorm Hermit Grind',
      description: 'The squad invites you to study at a hyped café blasting loud indie beats. Great for vibes and killing burnout, but horrible for actual brain-melting analytical work.',
      optionA: 'Roll to the Café With Squad!',
      thoughtA: 'Café study with the crew brings massive positive vibes, even if people chatting splits my focus in half.',
      optionB: 'Hermit Mode in the Dorm Room!',
      thoughtB: 'Locking myself in my room lets me crack deep theory at 100% focus, even if it gets lonely fast.'
    },
    zh: {
      title: '网红咖啡馆聚研 vs 寝室闭门苦读',
      description: '组内同学邀请去一家播放劲爆音乐的热门网红咖啡馆赶作业。现场氛围热闹适合社交解闷，但嘈杂的环境难以进行高难度深度逻辑分析。',
      optionA: '一起去咖啡馆抱团赶工！',
      thoughtA: '和朋友在咖啡馆赶工氛围超棒能提振心情，但背景音乐和聊天声会让注意力分散。',
      optionB: '在寝室闭关修炼闭门研读！',
      thoughtB: '寝室安静的环境能让分析深度达到极限，尽管孤独清冷的气氛容易滋生枯燥感。'
    },
    ja: {
      title: 'おしゃれカフェ勉強会 vs 孤独な下宿籠城',
      description: 'グループの仲間からBGMが鳴り響く人気カフェでの作業に誘われる。気分転換には最高だが、難解な分析課題に集中するには少々騒がしすぎる。',
      optionA: 'みんなとカフェへ合流！',
      thoughtA: '友達とカフェで作業すればやる気は急上昇するが、雑音とおしゃべりで集中力は削がれる。',
      optionB: '下宿の部屋で徹底籠城！',
      thoughtB: '静まり返った部屋なら難解な分析も限界まで深められるが、静かすぎて孤独感が募る。'
    },
    'es-MX': {
      title: 'Café de Moda con Amigos vs Reclusión en el Cuarto',
      description: 'Tu equipo te invita a hacer tarea en un café concurrido con música fuerte. El ambiente está bueno para convivir, pero hay demasiado ruido para concentrarse en análisis pesados.',
      optionA: '¡Jalar al Café con la Banda!',
      thoughtA: 'Hacer tarea en el café con amigos sube el ánimo, aunque el cotorreo y la música me van a distraer.',
      optionB: '¡Encerrarme en el Cuarto a Estudiar!',
      thoughtB: 'El silencio de mi cuarto me permite concentrarme al máximo, aunque se sienta solitario y tedioso.'
    }
  },
  EVT_06: {
    en: {
      title: 'Slacker Free-Rider Vanishes',
      description: 'One day before a major project submission, your teammate suddenly goes ghost with the classic excuse "my laptop died back home." Their assigned section is totally blank and your grade is on the line!',
      optionA: 'Carry the Whole Load Solo!',
      thoughtA: 'Powering through their missing section myself guarantees an on-time submit, but my stamina will be completely wiped out tonight.',
      optionB: 'Report to Professor & Do My Part!',
      thoughtB: 'Flagging it to the instructor and focusing on my own scope keeps workload fair, even if group chats get awkward.'
    },
    'en-slang': {
      title: 'Free-Rider Goes Ghost',
      description: '24 hours before a massive project is due, your slacker groupmate drops off the face of the earth with the "laptop broke" excuse. Their slide is empty and your GPA is on the line!',
      optionA: '1v9 Carry the Entire Thing!',
      thoughtA: 'Solo-carrying the blank section guarantees the project gets submitted, but my body will be thoroughly wrecked tonight.',
      optionB: 'Snitch to Prof & Polish My Part!',
      thoughtB: 'Reporting the slacker to the prof keeps my workload fair, even if the group chat goes nuclear.'
    },
    zh: {
      title: '搭便车组员人间蒸发',
      description: '大项目截止日前一天，组员以“电脑坏在老家”为由突然失联人间蒸发。他的任务板块一片空白，而你的学期总评成绩已被直接绑定！',
      optionA: '独力扛包，一人包揽全场！',
      thoughtA: '自己把空白部分全部肝完能确保按时无误提交，但今晚我的体力注定要被彻底榨干。',
      optionB: '向授课导师汇报，专心做好自己的部分！',
      thoughtB: '向导师如实反映并专注己任能保证工作量公平，尽管事后得面对微妙尴尬的组内关系。'
    },
    ja: {
      title: 'フリーライダーの失踪',
      description: '大プロジェクト提出前日、グループメンバーが「PCが壊れた」と言い残して音信不通に。担当箇所は完全な白紙で、あなたの成績も道連れにされかねない！',
      optionA: '一人で全部背負って完成させる！',
      thoughtA: '穴埋めを全部自分でやれば締め切りには確実に間に合うが、今夜の体力は限界突破で擦り減る。',
      optionB: '教授に報告して自分の担当に専念！',
      thoughtB: '教授に報告して自分の分だけに集中すれば負担は公平だが、グループ内の空気は確実に凍りつく。'
    },
    'es-MX': {
      title: 'El Flojo del Equipo Desaparece',
      description: 'A un día de entregar el proyecto grande, tu compañero de equipo se esfuma con la típica excusa de "se me descompuso la compu". Su parte está vacía y tu calificación está en juego.',
      optionA: '¡Hacer Todo Yo Mismo!',
      thoughtA: 'Terminar su parte yo solo garantiza que entreguemos a tiempo, pero mi energía quedará en ceros esta noche.',
      optionB: '¡Acusarlo con el Profe y Salvar mi Parte!',
      thoughtB: 'Avisar al profesor y hacer solo lo mío es lo más justo, aunque el ambiente en el grupo se ponga tenso.'
    }
  },
  EVT_07: {
    en: {
      title: 'Late Night Hangout vs Lurking Deadlines',
      description: 'Your close circle of friends suddenly calls a midnight coffee meetup because an old friend is visiting town. On your desk, piles of weekly quizzes and tomorrow morning readings remain completely untouched.',
      optionA: 'Go Hang Out First!',
      thoughtA: 'Catching up with old buddies tonight relieves tension and clears my head, but I must face tomorrow morning quizzes completely blind.',
      optionB: 'Stay in the Room & Study!',
      thoughtB: 'Staying in clears every quiz and reading before morning, even if missing out on the group hangout stings.'
    },
    'en-slang': {
      title: 'Homie Coffee Invite vs Looming Deadline',
      description: 'The homies call an emergency midnight coffee meetup because a buddy is back in town. Meanwhile, weekly quizzes and tomorrow morning prep are sitting untouched on your desk.',
      optionA: 'Pull Up to the Hangout!',
      thoughtA: 'Seeing old friends clears the mental clutter and restores morale, but tomorrow morning quiz will definitely test my luck.',
      optionB: 'Lock the Door and Grind!',
      thoughtB: 'Staying put gets all my prep and quizzes wrapped up, even if seeing their stories on Instagram gives me FOMO.'
    },
    zh: {
      title: '深夜咖啡局之约 vs 临头截止期',
      description: '好友圈突然发起深夜咖啡小聚，因为外地老友难得回城。但在你书桌上，明早的每周随堂小测与预习材料还一字未动。',
      optionA: '先去赴约聚会叙旧！',
      thoughtA: '今晚见老朋友能极大舒缓心理压力放松神经，但明早的小测我得做好毫无准备硬着头皮上的打算。',
      optionB: '坚守寝室！抵制聚会诱惑！',
      thoughtB: '留守寝室能把明早的所有复习和小测准备得妥妥当当，即便看到朋友圈聚会动态心里有点落寞。'
    },
    ja: {
      title: '深夜のカフェ誘惑 vs 迫り来る締切',
      description: '旧友が帰省したため、仲良しグループから深夜のお茶会の誘いが届く。しかし机の上には、明朝の小テストと予習課題が手つかずのまま山積みだ。',
      optionA: '思い切って集まりに参加！',
      thoughtA: '今夜旧友に会えば気分転換になりストレスは吹き飛ぶが、明朝のテストは無対策で受ける覚悟がいる。',
      optionB: '部屋に留まり誘惑を断ち切る！',
      thoughtB: '部屋に残れば明日のテストと予習は完璧に仕上げられる。友達の楽しそうな声を我慢さえすれば。'
    },
    'es-MX': {
      title: 'Invitación a Café vs Entregas Encima',
      description: 'Tu grupito de amigos organiza salida por un café en la noche porque un viejo amigo vino de visita. En tu escritorio, las lecturas y quizes de mañana están en blanco.',
      optionA: '¡Jalar al Café un Rato!',
      thoughtA: 'Ver a mis amigos me va a relajar y despejar la mente, pero mañana llegaré al quiz sin haber repasado nada.',
      optionB: '¡Quedarme en el Cuarto a Estudiar!',
      thoughtB: 'Quedarme me permite terminar los quizes y lecturas de mañana, aunque me dé tristeza ver las fotos en redes.'
    }
  },
  EVT_08: {
    en: {
      title: 'Blue Screen of Death Crisis!',
      description: 'Your laptop screen suddenly flashes the dreaded Blue Screen of Death (BSOD) right in the middle of final project rendering before you could sync to cloud storage. The cooling fan screeches loudly before total shutdown.',
      optionA: 'Tinker & Fix It Solo!',
      thoughtA: 'Tearing it down myself builds deeper hardware troubleshooting skills and saves cash, but if the fault is fatal, I will burn hours of precious time.',
      optionB: 'Drop at Repair Shop & Run to Campus Lab!',
      thoughtB: 'Handing it to a professional technician guarantees hardware safety, even if scrambling between campus computer labs is a headache.'
    },
    'en-slang': {
      title: 'BSOD Crash Right Before Deadline!',
      description: 'Your screen turns completely blue with the dreaded BSOD right while rendering your final project with zero cloud backup. The fan screams like a jet engine and dies.',
      optionA: 'DIY Hardware Surgery!',
      thoughtA: 'Taking the machine apart myself saves cash and boosts technical chops, but if the motherboard is fried, I just wasted three hours.',
      optionB: 'Hand to Tech & Camp Campus Lab!',
      thoughtB: 'Dropping it with the repair guy keeps my machine safe, even if camping the campus desktop lab is a major pain.'
    },
    zh: {
      title: '终期渲染蓝屏危机 (BSOD)！',
      description: '笔记本屏幕在期末项目最终渲染途中突然死机跳出蓝屏（BSOD），甚至还没来得及同步到云端。散热风扇发出刺耳尖叫后彻底黑屏断电。',
      optionA: '自主拆机排查抢修！',
      thoughtA: '自己动手拆机排障能锻炼硬件技能还省钱，但万一故障太严重，就会白白浪费宝贵的赶工时间。',
      optionB: '送修专业售后，转战学校机房！',
      thoughtB: '把电脑交给专业师傅处理最稳妥安全，虽然这意味着我得来回奔波借用学校机房电脑。'
    },
    ja: {
      title: '提出直前のブルースクリーン (BSOD)！',
      description: 'クラウド未保存の最終プロジェクトをレンダリング中、画面が突如ブルースクリーンに。冷却ファンが甲高い音を立てて完全に沈黙した。',
      optionA: '自力で分解して緊急修理！',
      thoughtA: '自分で直せば費用も浮いてハードの知識もつくが、重症だった場合は貴重な時間を失うリスクがある。',
      optionB: '修理屋へ持ち込み、大学ラボへ急行！',
      thoughtB: '専門の技術者に預ければ機材の安全性は確実。学内PC室に通う手間は増えるけれど。'
    },
    'es-MX': {
      title: '¡Pantallazo Azul Antes de la Entrega!',
      description: 'La laptop te da pantallazo azul (BSOD) a mitad del render final del proyecto sin respaldo en la nube. El ventilador ruge fuertísimo y se apaga por completo.',
      optionA: '¡Meterle Mano Yo Mismo!',
      thoughtA: 'Intentar arreglarla yo mismo me ahorra lana y aprendo, pero si el daño es grave perderé horas valiosas.',
      optionB: '¡Llevarla a Reparar y Usar el Centro de Cómputo!',
      thoughtB: 'Dejarla con el técnico garantiza que no la arruine más, aunque tenga que ir a batallar a las computadoras de la escuela.'
    }
  },
  EVT_09: {
    en: {
      title: 'Emergency Health Warning!',
      description: 'Your body shivers with dizzying fever when waking up after consecutive all-nighters fueled by instant noodles. Pushing yourself to campus risks collapsing, but total bedrest delays your daily schedule.',
      optionA: 'Total Bedrest & Recovery Meds!',
      thoughtA: 'Resting all day restores raw stamina and heals physical illness, even if missing today lectures and assignments creates backlog.',
      optionB: 'Take Medicine & Power Through to Class!',
      thoughtB: 'Pushing through class keeps attendance and lecture notes secure, with the danger that my weakened body could faint midway.'
    },
    'en-slang': {
      title: 'Body Shuts Down / Flu Emergency!',
      description: 'You wake up shivering with fever after three days of ramen-fueled all-nighters. Going to campus might make you pass out, but staying in bed pauses your whole grind.',
      optionA: 'Full Bedrest & Chug Medicine!',
      thoughtA: 'Staying in bed all day heals my body and resets my stamina, even if my attendance and task queues take a hit.',
      optionB: 'Pop Pills and Drag Myself to Class!',
      thoughtB: 'Dragging myself to lecture protects my attendance record, but my feverish body might collapse in the hallway.'
    },
    zh: {
      title: '肠胃暴击与发烧警报！',
      description: '连日泡面熬夜后醒来，浑身发冷头晕目眩。硬撑着去学校极有可能当场晕厥，但全天卧床休息又会打乱既定日程。',
      optionA: '全天卧床静养吃药！',
      thoughtA: '老老实实卧床休息能保住体力战胜疾病，哪怕今天的课程考勤和作业进度不得不暂时搁置。',
      optionB: '吞下药片，硬撑着上课去！',
      thoughtB: '带病坚持去教室能守住出勤率并记下笔记，但虚弱的身体随时面临在走廊虚脱倒下的风险。'
    },
    ja: {
      title: '体調崩壊！胃痛＆発熱アラート！',
      description: 'カップ麺生活と連夜の徹夜がたたり、悪寒とめまいで目が覚める。無理して登校すれば倒れかねないが、完全休養は予定を大幅に狂わせる。',
      optionA: '完全休養して薬を飲んで寝る！',
      thoughtA: '一日中ベッドで静養すれば体力は戻り病気も治るが、本日の講義出席と課題進行は犠牲になる。',
      optionB: '市販薬を流し込み講義へ突撃！',
      thoughtB: '無理して出席すれば欠席は防げてノートも取れるが、衰弱した体が途中で倒れる危険を伴う。'
    },
    'es-MX': {
      title: '¡Alerta Médica: El Cuerpo No Da Más!',
      description: 'Te despiertas temblando de fiebre tras días de desveladas a base de sopas instantáneas. Forzarte a ir a la escuela puede hacer que te desmayes, pero descansar atrasa todo.',
      optionA: '¡Reposo Total y Medicina!',
      thoughtA: 'Descansar todo el día me recuperará las fuerzas y la salud, aunque se me junten faltas y tareas pendientes.',
      optionB: '¡Tomar Pastillas e Ir a Clases Como Sea!',
      thoughtB: 'Forzarme a ir asegura mi asistencia y los apuntes, con el riesgo de desmayarme a mitad del pasillo.'
    }
  },
  EVT_10: {
    en: {
      title: 'Overtime Pay vs Group Solidarity',
      description: 'The shift supervisor at your part-time coffee shop offers an emergency evening shift with double overtime wages. However, your major course project team has locked in a critical strategy meeting at that exact hour.',
      optionA: 'Take the Overtime Cash!',
      thoughtA: 'Working the overtime shift injects much-needed cash into my monthly allowance, but I will have to catch up on project decisions later.',
      optionB: 'Attend the Team Meeting!',
      thoughtB: 'Being present at the meeting ensures clean task division and swift progress, even if giving up double wages stings.'
    },
    'en-slang': {
      title: 'Overtime Cash Bag vs Group Work',
      description: 'Your boss at your part-time barista gig offers emergency double-pay overtime tonight. But your course project group has their most critical strategy meeting at that exact hour.',
      optionA: 'Secure the Overtime Bag!',
      thoughtA: 'Taking the shift injects fat cash into my wallet for rent, but I will have to catch up on group decisions afterwards.',
      optionB: 'Show Up to Group Meeting!',
      thoughtB: 'Showing up makes sure the project workload is split cleanly and done fast, even if forfeiting the extra pay hurts.'
    },
    zh: {
      title: '兼职加班双薪 vs 小组战略全员会',
      description: '兼职打工的咖啡店主管抛来今晚紧急顶班的橄榄枝，并开出双倍加班时薪。然而，你的学期大作业小组偏偏在同一时间锁定了至关重要的统筹全员会。',
      optionA: '接下兼职加班赚外快！',
      thoughtA: '去顶班能给本月生活费补上一大笔可观收入，代价是我必须在事后加倍努力跟上讨论进度。',
      optionB: '准时出席小组战略会议！',
      thoughtB: '亲自参会能保证项目分工清晰高效推进，尽管我不得不忍痛放弃今晚的双倍加班费。'
    },
    ja: {
      title: 'バイトの残業代 vs チームの結束',
      description: 'アルバイト先の店長から、今夜の緊急シフトに入れば時給2倍を出すと打診される。しかし大課題のチームは、まったく同じ時間帯に極めて重要な戦略会議を設定していた。',
      optionA: '時給2倍の残業シフトに入る！',
      thoughtA: 'シフトに入れば今月の生活費に大きな余裕ができるが、会議の決定事項は後から自力で追う必要がある。',
      optionB: 'チームの全体会議に出席！',
      thoughtB: '会議に出席すれば分担がスムーズに進み早く片付くが、臨時収入のチャンスは諦めざるを得ない。'
    },
    'es-MX': {
      title: 'Turno Doble Pagado vs Junta de Equipo',
      description: 'El supervisor de tu trabajo de medio tiempo te ofrece turno extra hoy con paga doble. Pero tu equipo del proyecto final ya tiene agendada una junta crucial a esa misma hora.',
      optionA: '¡Tomar el Turno Extra y Cobrar!',
      thoughtA: 'Trabajar el turno extra me aliviana bastante los gastos del mes, aunque luego tendré que ponerme al corriente con el equipo.',
      optionB: '¡Cumplir con la Junta del Equipo!',
      thoughtB: 'Ir a la junta asegura que nos repartamos bien el trabajo del proyecto, aunque me pierda la lana extra.'
    }
  },
  EVT_11: {
    en: {
      title: 'Stalled Thesis Survey Crisis',
      description: 'Your research questionnaire link has been circulating in student groups for days, but responses are still far below minimum sample thresholds. The proposal seminar is approaching and data analysis cannot start.',
      optionA: 'Launch an E-Wallet Giveaway!',
      thoughtA: 'Dangling digital gift card draws fills respondent quotas in no time so data crunching can begin, with the risk of hasty, noisy responses.',
      optionB: 'Hit the Field and Interview People!',
      thoughtB: 'Approaching respondents face-to-face guarantees deep, valid answers, though tracking them down one by one drains significant energy.'
    },
    'en-slang': {
      title: 'Thesis Survey Data Stalled',
      description: 'Your thesis survey link has been spamming group chats for a week, but you are nowhere near the sample quota. Seminar deadline is creeping closer and you cannot crunch numbers.',
      optionA: 'Bribe Respondents with Gift Cards!',
      thoughtA: 'Throwing gift cards at people fills the survey quota overnight so I can crunch data, even if half of them clicked randomly.',
      optionB: 'Pound the Pavement Solo!',
      thoughtB: 'Interviewing people in person gives pristine, airtight data, but walking up to strangers all day burns tons of energy.'
    },
    zh: {
      title: '毕业论文样本量告急',
      description: '你的问卷星链接在各大微信群连发数日，收集到的样本量依然远未达到统计学最低门槛。预答辩日期日益逼近，统计建模软件根本无法开跑。',
      optionA: '自费发红包抽奖吸引填答！',
      thoughtA: '用抽奖红包作诱饵能在短时间内集齐所需样本量让分析开跑，风险是难免混入敷衍乱填的数据。',
      optionB: '亲自深入实地逐一调研访谈！',
      thoughtB: '深入实地面访能确保收集到的数据真实且极具深度，尽管逐一拜访会耗尽我的体力与精力。'
    },
    ja: {
      title: '卒論アンケート回収危機',
      description: '研究アンケートをSNSに流して数日が経過したが、回収数は最低必要サンプル数に到底及ばない。中間発表が迫り、データ分析に進むことができない。',
      optionA: 'ギフト券懸賞で急速回収！',
      thoughtA: 'ギフト券の抽選を付ければ一瞬で回答が集まり分析に進めるが、適当な回答が混ざるリスクがある。',
      optionB: '現場へ足を運び対面で集める！',
      thoughtB: '対面で集めれば信憑性の高い確実なデータが得られるが、1人ずつ声をかけるのは体力を激しく消耗する。'
    },
    'es-MX': {
      title: '¡No Hay Respuestas para la Encuesta de Tesis!',
      description: 'La liga de tu encuesta lleva días en grupos de WhatsApp pero las respuestas no llegan al mínimo estadístico. El seminario de tesis está cerca y no puedes correr los datos.',
      optionA: '¡Armar Sorteo de Tarjetas de Regalo!',
      thoughtA: 'Ofrecer premios juntará las respuestas rapidísimo para empezar el análisis, con el riesgo de que contesten a lo loco.',
      optionB: '¡Salir al Campus a Encuestar en Persona!',
      thoughtB: 'Buscar a la gente en persona asegura respuestas válidas y sinceras, aunque me canse los pies y la energía buscándolos uno por uno.'
    }
  },
  EVT_12: {
    en: {
      title: 'Dream Tech Internship vs Fast-Track Diploma',
      description: 'You passed the prestigious selection for a top tech company internship, but the department denies full course credit transfer. Accepting demands a dual life: corporate professional by day, thesis warrior by night.',
      optionA: 'Accept the Dream Internship!',
      thoughtA: 'Accepting this builds real industry connections and career leverage, though I must muster the grit to grind my thesis late at night.',
      optionB: 'Decline for Now, Graduate on Time!',
      thoughtB: 'Focusing exclusively on graduation guarantees finishing with honors, even if postponing corporate portfolio building is tough.'
    },
    'en-slang': {
      title: 'Dream Internship vs Cap & Gown Speedrun',
      description: 'You got an offer at a massive tech company, but academic advising refuses to count it for course credits. Taking it means being a 9-to-5 corporate drone by day and a thesis goblin by night.',
      optionA: 'Take the Dream Internship Offer!',
      thoughtA: 'Taking the offer puts a gold stamp on my resume, but balancing thesis grind after 5 PM is going to be brutal.',
      optionB: 'Decline and Speedrun Graduation!',
      thoughtB: 'Focusing 100% on the thesis locks in my degree on time with high honors, even if passing on the corporate bag hurts.'
    },
    zh: {
      title: '大厂梦中实习 vs 准时毕业直通车',
      description: '你成功斩获顶尖大厂的管培生实习Offer，然而院系教务处却拒绝认定这20个实践学分。接下它意味着你必须开启白天职场精英、夜晚论文社畜的双面人生。',
      optionA: '果断接下大厂实习Offer！',
      thoughtA: '去大厂能积累真正的行业资历和求职背书，代价是我必须顶住夜间挑灯赶论文的高压节奏。',
      optionB: '婉拒实习，全力冲刺准时毕业！',
      thoughtB: '专心致志做毕业设计能确保如期毕业且成果过硬，尽管错过提前抢跑大厂履历的黄金机会令人扼腕。'
    },
    ja: {
      title: '憧れの大手インターン vs スピード定時卒業',
      description: '大手IT企業の超難関インターンに合格したが、学部側は単位互換を認めず。承諾すれば、昼は社会人として働き、夜は卒論に打ち込む二重生活が始まる。',
      optionA: '憧れのインターンへ挑戦！',
      thoughtA: 'インターンに行けば実務経験とキャリアの道が開けるが、夜間に卒论を進める強靭な体力が必要だ。',
      optionB: '辞退して定時卒業に全集中！',
      thoughtB: '卒論に専念すれば優等で定時卒業できる確証が得られる。就活の実績作りが少し遅れるとしても。'
    },
    'es-MX': {
      title: 'Prácticas Profesionales Soñadas vs Graduarte a Tiempo',
      description: 'Quedaste en la vacante de prácticas de una empresa tech de ensueño, pero la facultad no te revalida materias. Aceptarlo te obliga a ser empleado de día y esclavo de tesis de noche.',
      optionA: '¡Aceptar las Prácticas Soñadas!',
      thoughtA: 'Aceptar me abre las puertas al campo laboral real, aunque tendré que partirme el lomo avanzando la tesis de noche.',
      optionB: '¡Rechazar y Enfocarme en Graduarme a Tiempo!',
      thoughtB: 'Dedicarme al 100% a la tesis me asegura titularme a tiempo con honores, aunque posponga entrar al mundo corporativo.'
    }
  }
};

// --- 2. COMPILE ALL 255 TASKS ---
// We generate clean translations for tasks across each character domain.
const TASK_NAME_TRANSLATIONS = {
  // CHR-01 Raden (PR & Mass Comm)
  'TSK-0101': { en: 'Mass Media Journal Review', slang: 'Mass Media Journal Teardown', zh: '大众传媒学术期刊综述', ja: 'マスメディア学術論文レビュー', es: 'Reseña de Medios Masivos' },
  'TSK-0102': { en: 'TV News Framing Analysis', slang: 'TV News Framing Teardown', zh: '电视新闻框架分析', ja: 'テレビニュースのフレーミング分析', es: 'Análisis de Encuadre Noticioso' },
  'TSK-0103': { en: 'Digital Agenda Setting Tracker', slang: 'Digital Trend Agenda Tracker', zh: '数字议程设置监测', ja: 'デジタルアジェンダ設定の追跡', es: 'Monitoreo de Agenda Digital' },
  'TSK-0104': { en: 'Press Release Simulation', slang: 'Crisis Press Release Draft', zh: '新闻发布会模拟通稿', ja: 'プレスリリース作成シミュレーション', es: 'Simulación de Comunicado de Prensa' },
  'TSK-0105': { en: 'Crisis Issue Mitigation Campaign', slang: 'PR Firefighting Campaign Plan', zh: '公关危机化解公关案', ja: '危機対応キャンペーン企画', es: 'Campaña de Mitigación de Crisis' },
  'TSK-0106': { en: 'Corporate Image & Sentiment Audit', slang: 'Brand Sentiment Deep Dive', zh: '企业形象与公众舆情审计', ja: '企業イメージ＆世論監査', es: 'Auditoría de Imagen Corporativa' },
  'TSK-0107': { en: 'Survey Questionnaire Design', slang: 'Public Poll Questionnaire Craft', zh: '公众调研问卷设计', ja: '調査アンケート設計', es: 'Diseño de Cuestionario de Opinión' },
  'TSK-0108': { en: 'Public Opinion Index Reliability Test', slang: 'Polling Index Reliability Check', zh: '民意指数信效度检验', ja: '世論指標の信頼性テスト', es: 'Prueba de Confiabilidad de Encuesta' },
  'TSK-0109': { en: 'Student Product Pitching Deck', slang: 'Startup Pitch Deck Showcase', zh: '创新商业路演提案', ja: 'プレゼン用ピッチデッキ作成', es: 'Deck de Presentación de Producto' },
  'TSK-0110': { en: 'B2B Sponsorship Negotiation Roleplay', slang: 'B2B Brand Deal Negotiation', zh: 'B2B赞助谈判实战模拟', ja: 'B2Bスポンサー交渉ロールプレイ', es: 'Simulación de Negociación B2B' },
  'TSK-0111': { en: 'Stakeholder Dispute Mediation Drill', slang: 'Clashing Stakeholders Mediation', zh: '利益相关方争端调解模拟', ja: 'ステークホルダー紛争調停訓練', es: 'Mediación de Disputas de Interés' },
  'TSK-0112': { en: 'Cyber Law Dispute Case Study', slang: 'Cyber Defamation Case Teardown', zh: '网络信息法侵权案例分析', ja: 'サイバー法判例ケーススタディ', es: 'Estudio de Caso de Delito Digital' },
  'TSK-0113': { en: 'Journalistic Ethics Violation Audit', slang: 'Journalism Ethics Roast', zh: '新闻伦理违规案例审查', ja: 'ジャーナリズム倫理違反分析', es: 'Auditoría de Ética Periodística' },
  'TSK-0114': { en: 'Community Ethnography Field Notes', slang: 'Street Culture Field Study', zh: '社区民俗民族志田野观察', ja: 'コミュニティ民族誌フィールド調査', es: 'Observación Etnográfica de Campo' },
  'TSK-0115': { en: 'Socio-Cultural Mini Documentary', slang: 'Indie Cultural Doc Short', zh: '社会文化微纪录片制作', ja: '社会文化ミニドキュメンタリー', es: 'Mini Documental Sociocultural' },
  'TSK-0116': { en: 'Comparative Cultural Diplomacy Brief', slang: 'Global Soft Power Diplomacy Brief', zh: '跨国文化外交对比研究', ja: '比較文化外交ブリーフィング', es: 'Diplomacia Cultural Comparada' },
  'TSK-0117': { en: 'Local Brand Perception Focus Group', slang: 'Focus Group Brand Vibe Check', zh: '本土品牌认知焦点小组访谈', ja: '地元ブランド認知FGD調査', es: 'Grupo Focal de Percepción de Marca' },
  'TSK-0118': { en: 'Disaster Relief Emergency Press Conference', slang: 'Disaster Crisis Press Briefing', zh: '突发灾害应急新闻发布会', ja: '緊急災害対応記者会見演習', es: 'Conferencia de Prensa de Emergencia' },
  'TSK-0119': { en: 'Comprehensive Public Perception Report', slang: 'Full-Scale Perception Intelligence Dossier', zh: '公众舆论综合研究报告 (标准)', ja: '世論調査総合報告書 (標準)', es: 'Reporte Completo de Percepción Pública' },
  'TSK-0120': { en: 'Multinational Crisis Communications Strategy', slang: 'Global Crisis PR War Room Strategy', zh: '跨国企业危机公关战略蓝图', ja: '多国籍企業危機管理広報戦略', es: 'Estrategia de Comunicación de Crisis Global' },
  'TSK-0121': { en: 'Thesis: Global Reputation Audit & Advocacy', slang: 'Senior Thesis: Global Brand Defense & Public Advocacy', zh: '毕业论文: 全球声誉审计与公共政策倡导', ja: '卒業論文: 国際評価監査と政策アドボカシー', es: 'Tesis: Auditoría de Reputación Global y Políticas Públicas' },

  // CHR-02 Nirmala (Indonesian Literature & Philology)
  'TSK-0201': { en: 'Anthology of 45 Generation Poetry Review', slang: 'War-Era Poetry Anthology Roast', zh: '45一代战火诗集鉴赏评论', ja: '45年代詩選集レビュー', es: 'Crítica de Poesía Generación 45' },
  'TSK-0202': { en: 'Comparative Structuralist Critique Essay', slang: 'Structuralist Theory Smackdown', zh: '结构主义文学批评对比论文', ja: '構造主義比較批評エッセイ', es: 'Ensayo Comparativo Estructuralista' },
  'TSK-0203': { en: 'Ancient Script Paleography Transcription', slang: 'Ancient Palm Script Decryption', zh: '古文字与古手稿字形转写', ja: '古文書文字解読・転写', es: 'Transcripción de Manuscrito Antiguo' },
  'TSK-0204': { en: 'Classical Malay Manuscript Textual Apparatus', slang: 'Ancient Malay Text Apparatus', zh: '古典马来语手稿校勘考证', ja: '古典マレー語写本校訂注記', es: 'Aparato Crítico de Manuscrito Clásico' },
  'TSK-0205': { en: 'Palm Leaf Manuscript Restoration Codicology', slang: 'Palm Leaf Manuscript Lab Restoration', zh: '贝叶经古籍版本学修复报告', ja: 'ロンタル椰子写本の古文書学修復', es: 'Restauración Codicología de Manuscrito' },
  'TSK-0206': { en: 'Youth Slang & Sociolinguistic Lexicon', slang: 'Gen-Z Campus Slang Dictionary', zh: '青年群体亚文化俚语分类图谱', ja: '若者スラング＆社会言語学語彙集', es: 'Léxico de Jerga Juvenil y Sociolingüística' },
  'TSK-0207': { en: 'Social Media Code-Switching Analysis', slang: 'Twitter Code-Switching Teardown', zh: '社交网络双语语码转换研究', ja: 'SNSコードスイッチング言語分析', es: 'Análisis de Alternancia de Código en Redes' },
  'TSK-0208': { en: 'Urban Community Dialectology Mapping', slang: 'City Slang Dialect Cartography', zh: '都市方言与口音地理测绘', ja: '都市方言学マッピング調査', es: 'Mapeo Dialectológico Urbano' },
  'TSK-0209': { en: 'Fiction Character & Premise Drafting', slang: 'Protagonist Arc & Core Hook Pitch', zh: '虚构小说人物小传与核心设定', ja: '小説キャラクター設定＆プロット草案', es: 'Borrador de Personajes y Premisa' },
  'TSK-0210': { en: 'Thematic Short Story Anthology', slang: 'Indie Short Story Collection', zh: '主题短篇小说集创编', ja: 'テーマ短編小説アンソロジー', es: 'Antología de Cuentos Temáticos' },
  'TSK-0211': { en: 'Magical Realism Metaphor Exploration', slang: 'Trippy Magical Realism Metaphors', zh: '魔幻现实主义隐喻意象探索', ja: '魔術的リアリズム隠喩表現探究', es: 'Metáforas del Realismo Mágico' },
  'TSK-0212': { en: 'Archaeological Heritage Reflection Essay', slang: 'Ancient Temple Ruins Reflection', zh: '考古遗迹与远古文明哲学随笔', ja: '考古学遺産探訪リフレクション', es: 'Ensayo de Patrimonio Arqueológico' },
  'TSK-0213': { en: 'Modernist Literary Renaissance Historiography', slang: 'Literary Renaissance Movement History', zh: '新文学运动编年史学研究', ja: '文芸復興運動文学史編纂', es: 'Historiografía del Renacimiento Literario' },
  'TSK-0214': { en: 'Political Discourse Implicature Analysis', slang: 'Politician Doublespeak Deconstruction', zh: '政治家公开演说会话含意探析', ja: '政治家演説の会話含意分析', es: 'Análisis de Implicatura Política' },
  'TSK-0215': { en: 'Critical Discourse Deconstruction Report', slang: 'Propaganda Discourse Teardown', zh: '批判性话语解构分析报告', ja: '批判的言説脱構築レポート', es: 'Reporte de Deconstrucción del Discurso' },
  'TSK-0216': { en: 'Op-Ed Column Cohesion & Coherence Study', slang: 'Newspaper Column Logic Breakdown', zh: '社论专栏篇章衔接与连贯分析', ja: '論説コラムの結束性＆首尾一貫性分析', es: 'Cohesión y Coherencia en Artículos de Opinión' },
  'TSK-0217': { en: 'Fictional Character Psychoanalytic Critique', slang: 'Freudian Character Psychoanalysis', zh: '虚构人物精神分析学深度评析', ja: '文学登場人物の精神分析批評', es: 'Crítica Psicoanalítica de Personaje Ficticio' },
  'TSK-0218': { en: 'Contemporary Theatrical Stage Script', slang: 'Indie Stage Play Screenplay', zh: '当代先锋实验舞台剧本创编', ja: '現代前衛演劇ステージ脚本', es: 'Guion Teatral Contemporáneo' },
  'TSK-0219': { en: 'Postcolonial Literary Studies Monograph', slang: 'Postcolonial Literary Theory Monograph', zh: '后殖民文学批判专题专著 (标准)', ja: 'ポストコロニアル文学批判モノグラフ (標準)', es: 'Monografía de Estudios Poscoloniales' },
  'TSK-0220': { en: 'Classical Epic Literary Reconstruction & Hermeneutics', slang: 'Ancient Island Epic Reconstruction', zh: '群岛古典史诗还原与诠释学重构', ja: '古典文学叙事詩再構築＆解釈学探求', es: 'Reconstrucción Épica Clásica y Hermenéutica' },
  'TSK-0221': { en: 'Thesis: Cross-Continental Comparative Literature', slang: 'Senior Thesis: Transcontinental Comparative Literature', zh: '毕业论文: 跨洲比较文学巨著与核心期刊专著', ja: '卒業論文: 大陸横断比較文学大作＆査読論文', es: 'Tesis: Literatura Comparada Transcontinental' },

  // CHR-03 Celyn (Visual Communication Design / DKV)
  'TSK-0301': { en: 'Logo Moodboard & Brainstorming', slang: 'Logo Moodboard & Concept Dump', zh: '品牌标志情绪板与概念头脑风暴', ja: 'ロゴのムードボード＆発想ブレスト', es: 'Moodboard y Lluvia de Ideas de Logo' },
  'TSK-0302': { en: 'Vector Sketch Geometry Exploration', slang: 'Vector Bezier Curve Exploration', zh: '矢量网格与几何度草图探索', ja: 'ベクタースケッチ＆幾何学探究', es: 'Bocetos y Geometría Vectorial' },
  'TSK-0303': { en: 'Local SME Product Packaging Redesign', slang: 'SME Packaging Makeover', zh: '本土中小微企业包装视觉重塑', ja: '地域企業パッケージのリデザイン', es: 'Rediseño de Empaque para PyME' },
  'TSK-0304': { en: 'Hand-Lettering Event Poster Experiment', slang: 'Hand-Drawn Indie Gig Poster', zh: '手绘字体海报设计探索', ja: '手描きレタリングポスター実験', es: 'Póster de Hand-Lettering Experimental' },
  'TSK-0305': { en: 'Custom Brand Identity Font Specimen', slang: 'Custom Display Font Specimen Sheet', zh: '定制品牌标识字体样本集', ja: 'ブランド専用フォント見本帳作成', es: 'Espécimen Tipográfico Corporativo' },
  'TSK-0306': { en: 'Digital Kinetic Typography Motion Reel', slang: 'Kinetic Type Motion Reel', zh: '动态数字动态排版动效短片', ja: 'デジタルキネティックタイポグラフィ', es: 'Tipografía Cinética Digital en Movimiento' },
  'TSK-0307': { en: 'Fundamental Anatomy & Lighting Studies', slang: 'Form, Shading & Lighting Grinds', zh: '基础人体透视与光影明暗研习', ja: '美術解剖学＆基礎ライティング習作', es: 'Estudio de Anatomía y Luz Básica' },
  'TSK-0308': { en: 'Character Concept Art Turnaround Sheet', slang: 'Character Turnaround Reference Sheet', zh: '游戏角色原画概念设定三视图', ja: 'キャラクターコンセプト三面図', es: 'Hoja de Concepto de Personaje' },
  'TSK-0309': { en: 'Environment Concept & Matte Painting', slang: 'Sci-Fi World Matte Painting', zh: '概念场景氛围图与数字遮罩绘画', ja: '背景コンセプトアート＆マットペイント', es: 'Pintura Mate y Concepto de Entorno' },
  'TSK-0310': { en: 'Studio Commercial Product Lighting', slang: 'Product Photo Studio Light Setup', zh: '商业摄影棚产品专业布光技法', ja: 'スタジオ製品撮影ライティング演習', es: 'Iluminación de Producto en Estudio' },
  'TSK-0311': { en: 'Fashion Lookbook Editorial Layout', slang: 'Streetwear Fashion Lookbook', zh: '时尚先锋造型画册排版设计', ja: 'ファッションルックブック編集レイアウト', es: 'Lookbook Editorial de Moda' },
  'TSK-0312': { en: 'Conceptual Editorial Story Photo Series', slang: 'Conceptual Storytelling Photo Essay', zh: '概念纪实叙事摄影专题组图', ja: 'コンセプチュアルフォト連作シリーズ', es: 'Serie Fotográfica Conceptual Narrativa' },
  'TSK-0313': { en: 'Mobile App User Flow & Wireframing', slang: 'App Wireframing & User Flow', zh: '移动端应用用户旅程与线框图绘制', ja: 'アプリのユーザーフロー＆ワイヤーフレーム', es: 'Flujo de Usuario y Wireframes de App' },
  'TSK-0314': { en: 'Hi-Fi Interactive App Prototype', slang: 'Figma Hi-Fi Interactive Prototype', zh: '高保真可交互应用原型设计', ja: '高精度インタラクティブプロトタイプ', es: 'Prototipo Interactivo de Alta Fidelidad' },
  'TSK-0315': { en: 'Usability Testing & UX Heuristic Audit', slang: 'UX Heuristic Audit & User Roast', zh: '可用性测试与十项启发式UX审查', ja: 'ユーザビリティテスト＆ヒューリスティック診断', es: 'Pruebas de Usabilidad y Auditoría UX' },
  'TSK-0316': { en: 'Surrealism vs Pop Art Comparative Essay', slang: 'Surrealism vs Pop Art Showdown', zh: '超现实主义与波普艺术对比论文', ja: 'シュルレアリスムvsポップアート比較論考', es: 'Ensayo Comparativo: Surrealismo vs Pop Art' },
  'TSK-0317': { en: 'Virtual Art Gallery Exhibition Curation', slang: 'VR Art Gallery Metaverse Showcase', zh: '虚拟3D线上艺术画廊策展方案', ja: 'バーチャル美術館企画展キュレーション', es: 'Curaduría de Galería de Arte Virtual' },
  'TSK-0318': { en: 'Logo Bumper Motion Graphic Animation', slang: 'Logo Motion Bumper Stinger', zh: '动态Logo演绎与片头片尾动效', ja: 'ロゴモーショングラフィックス映像', es: 'Animación Motion Graphics de Logotipo' },
  'TSK-0319': { en: 'Comprehensive Brand Identity Manual', slang: 'Airtight 80-Page Brand Guidelines', zh: '完整企业品牌视觉识别手册 (标准)', ja: '完全版ブランドアイデンティティ規定書 (標準)', es: 'Manual Integral de Identidad Corporativa' },
  'TSK-0320': { en: 'Omni-Channel Corporate Ecosystem Rebrand', slang: 'Omni-Channel Mega Corporate Rebrand', zh: '大型企业全渠道生态重塑企划', ja: 'オムニチャネル企業ブランド再構築設計', es: 'Rebranding Integral de Ecosistema Omnicanal' },
  'TSK-0321': { en: 'Thesis: Smart City Design & Wayfinding System', slang: 'Senior Thesis: Smart City Wayfinding & Interactive Design System', zh: '毕业设计: 智慧城市级数字导视系统与交互体系', ja: '卒業制作: スマートシティ景観サイン＆都市UI設計', es: 'Tesis: Sistema de Diseño e Identidad para Smart City' },

  // CHR-04 Fabian (Business Management & Corporate Finance)
  'TSK-0401': { en: 'Liquidity Ratio Calculation', slang: 'Quick & Current Ratio Math', zh: '企业流动性与偿债比率核算', ja: '流動性比率の計算＆財務健全性分析', es: 'Cálculo de Ratios de Liquidez' },
  'TSK-0402': { en: '5-Year Blue-Chip Equity Performance Audit', slang: '5-Year Bluechip Stock Teardown', zh: '蓝筹股五年期投资回报深度审计', ja: '優良銘柄5年間パフォーマンス監査', es: 'Auditoría de Rendimiento Bursátil a 5 Años' },
  'TSK-0403': { en: 'Corporate Solvency Stress-Testing', slang: 'Bankruptcy Solvency Stress-Test', zh: '企业长期偿债能力极限压力测试', ja: '企業ソルベンシー・ストレステスト', es: 'Prueba de Estrés de Solvencia Corporativa' },
  'TSK-0404': { en: 'F&B Brand Social Media Campaign Audit', slang: 'Food Brand Social Campaign Audit', zh: '快消餐饮品牌社媒营销活动复盘', ja: '飲食チェーンSNSキャンペーン監査', es: 'Auditoría de Campaña Digital de Alimentos' },
  'TSK-0405': { en: 'Go-To-Market (GTM) Strategy Blueprint', slang: 'Startup GTM Playbook', zh: '创新产品GTM全面上市策略方案', ja: 'GTM (市場投入) 戦略ブループリント', es: 'Estrategia Go-To-Market (GTM)' },
  'TSK-0406': { en: 'Customer CAC & LTV Acquisition Model', slang: 'CAC vs LTV Unit Economics Model', zh: '获客成本(CAC)与终身价值(LTV)测算', ja: '顧客獲得単価(CAC)＆LTV収益分析モデル', es: 'Análisis de Adquisición de Clientes CAC y LTV' },
  'TSK-0407': { en: 'Market Research & Problem Validation', slang: 'Customer Pain-Point Market Validation', zh: '细分市场调研与客户痛点需求验证', ja: '市場調査＆ペインポイント検証', es: 'Investigación de Mercado y Validación' },
  'TSK-0408': { en: 'DCF Cash Flow Projection & Sensitivity', slang: 'Discounted Cash Flow Excel Model', zh: '折现现金流(DCF)预测与敏感性分析', ja: 'DCFキャッシュフロー予測＆感応度分析', es: 'Proyección de Flujo de Caja y Sensibilidad' },
  'TSK-0409': { en: 'Day Trading Portfolio Simulation', slang: 'Day Trading Terminal Simulation', zh: '高频日内证券交易模拟盘操盘', ja: 'デイトレード仮想ポートフォリオ運用', es: 'Simulación de Portafolio de Trading Diario' },
  'TSK-0410': { en: 'Banking Sector Equity Valuation', slang: 'Bank Stock DCF Valuation Model', zh: '商业银行板块股票绝对估值建模', ja: '銀行セクター株式バリュエーション', es: 'Valuación Bursátil del Sector Bancario' },
  'TSK-0411': { en: 'Options Derivatives Hedging Strategy', slang: 'Options Volatility Hedging Strategy', zh: '期权衍生品对冲风险套期保值方案', ja: '金融派生商品オプションヘッジ戦略', es: 'Estrategia de Cobertura con Opciones Derivadas' },
  'TSK-0412': { en: 'Corporate Fiscal Reconciliation & Tax Filing', slang: 'Corporate Income Tax Reconciliation', zh: '企业所得税汇算清缴与税会差异调整', ja: '法人税申告調整＆税務会計照合', es: 'Conciliación Fiscal y Declaración Corporativa' },
  'TSK-0413': { en: 'Corporate Payroll & Strategic Tax Planning', slang: 'Tax Loophole Planning & Payroll', zh: '工资薪金个税代扣代缴与税务筹划', ja: '源泉徴収税計算＆戦略的節税プラン', es: 'Cálculo de Nómina y Planeación Fiscal' },
  'TSK-0414': { en: 'Price Elasticity of Demand Econometrics', slang: 'Demand Curve Elasticity Modeling', zh: '商品需求价格弹性实证计量分析', ja: '価格弾力性計量経済モデル分析', es: 'Estudio de Elasticidad Precio de la Demanda' },
  'TSK-0415': { en: 'Oligopoly Game Theory Pricing Model', slang: 'Nash Equilibrium Pricing War Model', zh: '寡头垄断市场博弈论定价模型', ja: '寡占市場ゲーム理論価格設定モデル', es: 'Modelo de Fijación de Precios en Oligopolio' },
  'TSK-0416': { en: 'Labor Union Dispute Resolution Simulation', slang: 'Labor Strike Wage Negotiation Drill', zh: '工会劳资集体谈判与仲裁实景模拟', ja: '労働争議調停＆労使交渉シミュレーション', es: 'Simulación de Negociación con Sindicatos' },
  'TSK-0417': { en: 'C-Level Strategic Leadership Style Audit', slang: 'Tech CEO Leadership Audit', zh: '大厂高管战略领导力风格诊断', ja: '経営幹部 (C-Level) リーダーシップ監査', es: 'Diagnóstico de Liderazgo Estratégico Ejecutivo' },
  'TSK-0418': { en: 'Investor Pitch Deck & ESG Risk Assessment', slang: 'VC Investor Pitch & ESG Due Diligence', zh: '风险投资路演底稿与ESG风险评估', ja: '投資家向けピッチ＆ESGリスク評価', es: 'Presentación para Inversionistas y Riesgo ESG' },
  'TSK-0419': { en: 'Comprehensive Investor Business Plan', slang: 'Venture Capital Ready Business Plan', zh: '全套商业计划书与融投资方案 (标准)', ja: '総合ビジネスプラン＆事業計画書 (標準)', es: 'Plan de Negocios Integral para Inversionistas' },
  'TSK-0420': { en: 'Unicorn Startup M&A Valuation & Debt Restructure', slang: 'Unicorn Tech M&A Buyout Model', zh: '独角兽初创并购估值与债务重组案', ja: 'ユニコーン企業M&A評価＆債務再編', es: 'Valuación de M&A y Reestructuración de Deuda' },
  'TSK-0421': { en: 'Thesis: Conglomerate IPO Blueprint & Global Prospectus', slang: 'Senior Thesis: Conglomerate IPO & Global Market Prospectus', zh: '毕业论文: 跨国财阀IPO上市招股意向书与全球发售蓝图', ja: '卒業論文: 巨大財閥IPO上場目論見書＆グローバル展開', es: 'Tesis: Oferta Pública Inicial (IPO) y Prospecto Global' },

  // CHR-05 Divan (Education & Pedagogy)
  'TSK-0501': { en: 'Curriculum Teaching Module Blueprint', slang: 'Curriculum Lesson Module Blueprint', zh: '国家标准课程教案教学模块编制', ja: 'カリキュラム学習指導案モジュール設計', es: 'Diseño de Módulo de Aprendizaje Curricular' },
  'TSK-0502': { en: 'Interactive Digital Media Lesson Plan', slang: 'Interactive Multimedia Lesson Plan', zh: '多媒体交互式教案融合设计', ja: 'インタラクティブ教材指導案の統合', es: 'Plan de Clase con Medios Interactivos' },
  'TSK-0503': { en: 'Differentiated Learning Outcomes Mapping', slang: 'Differentiated Classroom Learning Map', zh: '差异化教学目标与分层进阶图谱', ja: '習熟度別学習到達度マッピング', es: 'Mapeo de Aprendizaje Diferenciado' },
  'TSK-0504': { en: 'Teaching Practice Scenario Design', slang: 'Classroom Roleplay Scenario Script', zh: '微格教学模拟演练情境脚本编写', ja: '模擬授業実践シナリオ立案', es: 'Diseño de Escenario de Práctica Docente' },
  'TSK-0505': { en: 'Guided Microteaching Recorded Practicum', slang: 'Live Microteaching Classroom Practicum', zh: '导师指导下的实录微格试讲实践', ja: '指導付き録画マイクロティーチング実習', es: 'Práctica Docente Grabada con Tutoría' },
  'TSK-0506': { en: 'Peer Assessment & Classroom Management Drill', slang: 'Classroom Chaos Management Drill', zh: '同伴互评与课堂突发秩序调控演练', ja: '相互評価＆学級経営シミュレーション', es: 'Evaluación entre Pares y Gestión del Aula' },
  'TSK-0507': { en: 'HOTS Assessment Question Bank Creation', slang: 'Big-Brain HOTS Exam Question Bank', zh: '高阶思维能力(HOTS)题库编撰', ja: '高次思考力 (HOTS) 評価問題バンク作成', es: 'Creación de Banco de Preguntas HOTS' },
  'TSK-0508': { en: 'Exam Item Validity & Reliability Testing', slang: 'Exam Item Difficulty & Reliability Math', zh: '考卷试题难度、区分度与信度检验', ja: 'テスト項目の妥当性＆信頼性分析', es: 'Prueba de Validez y Confiabilidad de Examen' },
  'TSK-0509': { en: 'Student Diagnostic Assessment Rubric Design', slang: 'Student Diagnostic Grading Rubric', zh: '学情诊断性评价量规设计', ja: '学習診断ルーブリック評価基準策定', es: 'Diseño de Rúbrica de Evaluación Diagnóstica' },
  'TSK-0510': { en: 'Child Learning Disability Case Study', slang: 'ADHD & Dyslexia Student Case Study', zh: '儿童学习障碍(注意力/读写困难)个案研究', ja: '学習障害児の臨床事例ケーススタディ', es: 'Estudio de Caso de Dificultades de Aprendizaje' },
  'TSK-0511': { en: 'Inclusive Educational Guidance Program', slang: 'Inclusive Education Support Plan', zh: '融合教育与特殊支持辅导方案', ja: 'インクルーシブ教育個別支援計画', es: 'Programa de Orientación para Educación Inclusiva' },
  'TSK-0512': { en: 'Gamified Quiz Storyboard Design', slang: 'Kahoot-Style Gamified Quiz Storyboard', zh: '游戏化互动测验剧情脚本分镜', ja: 'ゲーミフィケーション小テスト絵コンテ', es: 'Guion Gráfico de Trivia Gamificada' },
  'TSK-0513': { en: 'Interactive Audiovisual Learning Module', slang: 'Interactive Video Study Module', zh: '视听交互式数字微课课件开发', ja: '視聴覚インタラクティブ学習モジュール', es: 'Módulo de Aprendizaje Audiovisual Interactivo' },
  'TSK-0514': { en: 'Vocabulary Gamification Mobile App Prototype', slang: 'Duolingo-Style Vocab Game Prototype', zh: '背单词游戏化学习App原型', ja: '語彙学習ゲーミフィケーション試作', es: 'Prototipo de App Gamificada de Vocabulario' },
  'TSK-0515': { en: 'Remote Region Educational Disparity Study', slang: 'Rural Education Digital Divide Study', zh: '边远偏远地区教育资源失衡调研', ja: '過疎地・へき地教育格差の社会学的調査', es: 'Estudio de Desigualdad Educativa en Zonas Rurales' },
  'TSK-0516': { en: 'School Zoning & Equal Access Policy Essay', slang: 'Public School Zoning Debate Essay', zh: '划片入学与教育均衡化政策评论', ja: '学校区制度＆教育格差是正政策論考', es: 'Ensayo sobre Políticas de Zonificación Escolar' },
  'TSK-0517': { en: 'Marginalized Community Parental Survey', slang: 'Low-Income Community Parent Polling', zh: '边缘社群家长教育参与度问卷调查', ja: '困窮家庭・保護者教育参加実態調査', es: 'Encuesta de Participación Familiar en Comunidades' },
  'TSK-0518': { en: 'Project-Based Learning (PjBL) Workshop', slang: 'Hands-On PjBL Classroom Workshop', zh: '项目式学习(PjBL)研讨会设计方案', ja: 'PBL (課題解決型学習) ワークショップ企画', es: 'Taller de Aprendizaje Basado en Proyectos (ABP)' },
  'TSK-0519': { en: 'Interactive E-Learning Platform Module', slang: 'Full-Stack E-Learning Platform Course', zh: '数字化在线交互学习平台模块 (标准)', ja: 'オンライン対話型学習プラットフォーム (標準)', es: 'Módulo de Plataforma E-Learning Interactiva' },
  'TSK-0520': { en: 'AI Adaptive Learning Ecosystem for Rural Schools', slang: 'AI-Powered Rural Adaptive Learning Engine', zh: '面向偏远地区的AI自适应个性化教学平台', ja: 'へき地向けAI適応型学習エコシステム', es: 'Ecosistema de Aprendizaje Adaptativo con IA' },
  'TSK-0521': { en: 'Thesis: Nationwide VR Language Acquisition Platform', slang: 'Senior Thesis: Nationwide Immersive VR Language Pedagogy', zh: '毕业论文: 全国级沉浸式VR外语习得平台与通识课改方案', ja: '卒業論文: 全国規模VR言語習得プラットフォーム構築', es: 'Tesis: Plataforma Inmersiva de Realidad Virtual para Idiomas' },

  // CHR-06 Sheva (Computer Science & Software Systems)
  'TSK-0601': { en: "Dijkstra's Graph Algorithm Implementation", slang: "Dijkstra Shortest Path in C++", zh: '迪杰斯特拉图论最短路径算法实现', ja: 'ダイクストラ最短経路アルゴリズム実装', es: 'Implementación del Algoritmo de Dijkstra' },
  'TSK-0602': { en: 'Time & Memory Big-O Complexity Benchmark', slang: 'Big-O Latency & Memory Profiling', zh: '时间与空间复杂度Big-O基准压测', ja: '計算量 (Big-O)＆メモリベンチマーク', es: 'Benchmark de Complejidad de Tiempo y Memoria' },
  'TSK-0603': { en: 'Huffman Compression Tree Optimization', slang: 'Huffman Tree Bit-Level Compression', zh: '哈夫曼编码无损压缩树结构优化', ja: 'ハフマン符号化木構造データ圧縮最適化', es: 'Optimización de Compresión con Árbol de Huffman' },
  'TSK-0604': { en: 'MVC Design Pattern Architectural Refactoring', slang: 'MVC Clean Code Spaghetti Refactoring', zh: 'MVC设计模式系统架构重构', ja: 'MVCデザインパターン構造リファクタリング', es: 'Refactorización Arquitectónica de Patrón MVC' },
  'TSK-0605': { en: 'Warehouse Management Desktop Application', slang: 'CRUD Desktop App with SQLite', zh: '仓储物流进销存桌面客户端开发', ja: '在庫管理デスクトップアプリケーション開発', es: 'Aplicación de Escritorio de Gestión de Almacén' },
  'TSK-0606': { en: 'Microservices Mock Architecture & Unit Tests', slang: 'Mocked Microservices & Jest Unit Tests', zh: '微服务架构模拟与自动化单元测试套件', ja: 'マイクロサービスモック設計＆単体テスト', es: 'Pruebas Unitarias y Arquitectura de Microservicios' },
  'TSK-0607': { en: 'Non-Linear Equation Root Numerical Approximation', slang: 'Newton-Raphson Numerical Root Finder', zh: '非线性方程根的数值逼近算法', ja: '非線形方程式の数値解析求根アルゴリズム', es: 'Aproximación Numérica de Ecuaciones No Lineales' },
  'TSK-0608': { en: 'Multivariate Matrix Computational Solver', slang: 'Fast Linear Algebra Matrix Solver', zh: '多元高维矩阵大规模计算求解器', ja: '多変量行列計算大規模数値ソルバー', es: 'Solucionador Computacional de Matrices' },
  'TSK-0609': { en: 'Runge-Kutta Differential Equation Simulation', slang: 'RK4 Physics Differential Simulator', zh: '龙格-库塔(RK4)微分方程动力学仿真', ja: 'ルンゲ＝クッタ法による微分方程式シミュレーション', es: 'Simulación de Ecuaciones Diferenciales Runge-Kutta' },
  'TSK-0610': { en: 'Database ERD Normalization & Sharding Schema', slang: '3NF Database Normalization & Sharding', zh: '数据库实体关系图(ERD)范式化与分库分表', ja: 'ERD正規化＆シャーディングスキーマ設計', es: 'Normalización de BD y Esquema de Sharding' },
  'TSK-0611': { en: 'Database Cluster Replication & Query Profiler', slang: 'Postgres Cluster Replication & Query Optimization', zh: '数据库集群主从复制与慢查询性能调优', ja: 'DBレプリケーション＆クエリプロファイリング', es: 'Replicación de Clúster de BD y Optimización de Consultas' },
  'TSK-0612': { en: 'Raft Distributed Consensus Protocol Engine', slang: 'Raft Distributed Consensus in Go', zh: 'Raft分布式共识协议完整算法实现', ja: 'Raft分散合意プロトコルエンジン実装', es: 'Implementación del Protocolo de Consenso Raft' },
  'TSK-0613': { en: 'Feedforward Neural Network from Scratch', slang: 'Numpy Neural Net from Scratch', zh: '从零构建前馈全连接神经网络', ja: 'スクラッチ実装の順伝播ニューラルネット', es: 'Red Neuronal Feedforward desde Cero' },
  'TSK-0614': { en: 'SVM Algorithm High-Dimensional Classification', slang: 'Support Vector Machine High-D Classifier', zh: '支持向量机(SVM)高维特征分类器训练', ja: 'サポートベクターマシン (SVM) 高次元分類', es: 'Clasificación de Datos con Máquinas de Soporte Vectorial' },
  'TSK-0615': { en: 'Convolutional Neural Network (CNN) Image Model', slang: 'PyTorch CNN Computer Vision Model', zh: '卷积神经网络(CNN)计算机视觉模型', ja: 'CNN画像認識ディープラーニングモデル', es: 'Modelo de Redes Neuronales Convolucionales (CNN)' },
  'TSK-0616': { en: 'Markov Chain & Monte Carlo Simulation Model', slang: 'MCMC Monte Carlo Probabilistic Simulation', zh: '马尔可夫链蒙特卡洛(MCMC)随机模拟', ja: 'マルコフ連鎖モンテカルロ (MCMC) 解析モデル', es: 'Modelado con Cadenas de Markov y Monte Carlo' },
  'TSK-0617': { en: 'Multivariate ANOVA & Chi-Square Statistical Test', slang: 'Multivariate Statistics ANOVA & Chi-Square', zh: '多变量方差分析(ANOVA)与卡方检验验证', ja: '多変量分散分析 (ANOVA)＆カイ二乗検定', es: 'Pruebas Estadísticas Multivariadas ANOVA y Chi-Cuadrada' },
  'TSK-0618': { en: 'Bayesian Inference Parameter Estimation', slang: 'Bayesian MCMC Parameter Estimation', zh: '贝叶斯推断先验后验概率参数估计', ja: 'ベイズ推論による確率パラメータ推定', es: 'Estimación de Parámetros con Inferencia Bayesiana' },
  'TSK-0619': { en: 'Real-Time Integrated Database System', slang: 'Production Real-Time Web Service Stack', zh: '高并发高可用实时数据库系统 (标准)', ja: 'リアルタイム統合データベース基盤 (標準)', es: 'Sistema de Base de Datos Integrado en Tiempo Real' },
  'TSK-0620': { en: 'High-Throughput Fault-Tolerant Distributed Cluster', slang: 'Zero-Downtime Distributed Cluster Architecture', zh: '高容错海量并发分布式数据库架构', ja: '超高スループット耐障害性分散クラスタ', es: 'Clúster Distribuido de Alto Rendimiento y Tolerancia a Fallos' },
  'TSK-0621': { en: 'Thesis: Enterprise Distributed Autonomous Stream Engine', slang: 'Senior Thesis: Enterprise Distributed Realtime Streaming Engine', zh: '毕业设计: 企业级高并发分布式自主账本与实时流计算分析引擎', ja: '卒業研究: エンタープライズ向け自律分散ストリーム解析基盤', es: 'Tesis: Motor Distribuido de Análisis de Flujos en Tiempo Real' },

  // CHR-07 Bhumi (Clinical & Cognitive Psychology)
  'TSK-0701': { en: 'Supportive Counseling Interview Reflection', slang: 'Active Listening Therapy Reflection Notes', zh: '支持性心理咨询访谈实录与自省笔记', ja: '支持的カウンセリング面接内省録', es: 'Reflexión de Entrevista de Consejería de Apoyo' },
  'TSK-0702': { en: 'Generalized Anxiety Disorder Clinical Case Analysis', slang: 'Severe Anxiety Disorder Case Analysis', zh: '广泛性焦虑障碍(GAD)临床病例病理剖析', ja: '全般性不安障害 (GAD) 臨床症例分析', es: 'Análisis de Caso de Trastorno de Ansiedad Generalizada' },
  'TSK-0703': { en: 'Psychological First Aid (PFA) Field Protocol', slang: 'Emergency Psych First Aid Field Guide', zh: '突发危机事件心理急救(PFA)实战指南', ja: '心理的応急処置 (PFA) 現場対応ガイドライン', es: 'Protocolo de Primeros Auxilios Psicológicos' },
  'TSK-0704': { en: 'Emotion Regulation Psychological Scale Design', slang: 'Self-Regulation Survey Item Construction', zh: '情绪调节能力心理量表自评条目编制', ja: '感情調節尺度テスト項目作成', es: 'Diseño de Ítems para Escala de Regulación Emocional' },
  'TSK-0705': { en: 'Psychometric Reliability & Cronbach Alpha Test', slang: "Cronbach's Alpha Scale Reliability Run", zh: '克隆巴赫Alpha系数与心理测量信效度检验', ja: 'クロンバックのα係数＆心理統計信頼性検定', es: 'Pruebas de Validez y Alfa de Cronbach' },
  'TSK-0706': { en: 'Psychometric Item Discrimination Index Analysis', slang: 'Psych Item Discrimination Curve Math', zh: '测验题项区分度与特征曲线分析', ja: '項目弁別力＆特性曲線分析', es: 'Análisis de Discriminación de Reactivos Psicométricos' },
  'TSK-0707': { en: 'Visual Stroop Effect Perception Experiment', slang: 'Stroop Effect Reaction Time Experiment', zh: '斯特鲁普(Stroop)认知冲突视觉反应时实验', ja: 'ストループ効果認知干渉心理実験', es: 'Experimento de Percepción Visual Efecto Stroop' },
  'TSK-0708': { en: 'Working Memory Architecture Cognitive Paper', slang: 'Baddeley Working Memory Model Teardown', zh: '巴德利工作记忆模型与认知架构论文', ja: 'ワーキングメモリ構造認知心理学論文', es: 'Ensayo sobre la Arquitectura de la Memoria de Trabajo' },
  'TSK-0709': { en: 'Neuroplasticity & Brain Adaptation Review', slang: 'Neuroplasticity Brain Science Review', zh: '大脑神经可塑性与认知功能代偿前沿文献综述', ja: '神経可塑性＆脳適応学術レビュー', es: 'Revisión de Literatura sobre Neuroplasticidad Cerebral' },
  'TSK-0710': { en: 'Negative Automatic Thought Tracking Sheet', slang: 'Cognitive Distortion Journal Log', zh: '认知扭曲与负性自动化思维监控日记', ja: '自動思考記録表 (コラム法ワークシート)', es: 'Registro de Pensamientos Automáticos Negativos' },
  'TSK-0711': { en: 'Systematic Desensitization Therapy Manual', slang: 'Phobia Desensitization Therapy Manual', zh: '恐惧症系统脱敏疗法实操干预指南', ja: '系統的脱感作療法臨床マニュアル', es: 'Manual de Intervención con Desensibilización Sistemática' },
  'TSK-0712': { en: 'Operant Conditioning Behavioral Modification Report', slang: 'Skinner Box Operant Habit Conditioning Report', zh: '操作性条件反射与习惯强化行为矫正报告', ja: 'オペラント条件づけ行動修正レポート', es: 'Informe de Modificación de Conducta por Condicionamiento' },
  'TSK-0713': { en: 'Social Conformity Field Experiment (Asch Paradigm)', slang: 'Asch Social Conformity Campus Prank-Experiment', zh: '阿希从众范式校园现场心理学实验', ja: '集団同調行動 (アッシュパラダイム) 実験', es: 'Experimento de Conformidad Social de Asch' },
  'TSK-0714': { en: 'Campus Bystander Effect Observational Study', slang: 'Campus Bystander Apathy Field Study', zh: '旁观者效应与校园冷漠现象实地观察报告', ja: '傍観者効果キャンパス観察調査報告書', es: 'Estudio de Observación del Efecto Espectador' },
  'TSK-0715': { en: 'Client Confidentiality Ethical Dilemma Brief', slang: 'Psych Patient Confidentiality Dilemma Brief', zh: '心理咨询保密原则与预警界限伦理困境研讨', ja: 'クライエント守秘義務と倫理的ジレンマ', es: 'Dilema Ético de Confidencialidad del Paciente' },
  'TSK-0716': { en: 'Digital Research Informed Consent Protocol', slang: 'Online Experiment Informed Consent Legal Review', zh: '网络心理实验知情同意书设计与伦理审查', ja: 'デジタル研究インフォームドコンセント規定', es: 'Protocolo de Consentimiento Informado Digital' },
  'TSK-0717': { en: 'Humanistic vs Existential Psychology Comparison', slang: 'Rogers vs Frankl Existential Therapy Faceoff', zh: '罗杰斯人本主义与弗兰克尔存在主义疗法比较', ja: '人間性心理学vs実存主義心理学比較', es: 'Comparativa de Psicología Humanista y Existencial' },
  'TSK-0718': { en: 'Aptitude & Vocational Test Standardization', slang: 'Personality & Career Aptitude Test Norming', zh: '多元职业兴趣与性格能力测验全国常模标准化', ja: '職業適性・能力検査の全国標準化', es: 'Estandarización de Normas de Pruebas Vocacionales' },
  'TSK-0719': { en: 'Comprehensive Real-World Clinical Assessment', slang: 'Complete Diagnostic Clinical Psychological Profile', zh: '临床实操综合评估与心理诊断报告 (标准)', ja: '実践臨床心理アセスメント総合報告書 (標準)', es: 'Evaluación Psicológica Integral de Caso Clínico' },
  'TSK-0720': { en: 'Academic Self-Regulation Psychometric Scale', slang: 'Procrastination Psych Scale Validation', zh: '大学生学业自我调节能力标准化测量量表', ja: '学業自己調整力標準化心理尺度開発', es: 'Batería de Medición de Autorregulación Académica' },
  'TSK-0721': { en: 'Thesis: CBT Intervention for Academic Burnout', slang: 'Senior Thesis: Cognitive Behavioral Therapy to Cure Student Burnout', zh: '毕业论文: 认知行为疗法(CBT)干预重度学业倦怠实证研究', ja: '卒業論文: 学業バーンアウトに対する認知行動療法介入研究', es: 'Tesis: Terapia Cognitivo-Conductual contra el Burnout Académico' },

  // CHR-08 Mahika (General Medicine & Surgery)
  'TSK-0801': { en: 'Cranial Nerves Anatomy & Cadaver Dissection Drill', slang: '12 Cranial Nerves Cadaver Speed-Drill', zh: '12对脑神经走行与尸体解剖实操记忆', ja: '脳神経12対＆解剖標本速解きドリル', es: 'Memorización de Nervios Craneales y Disección' },
  'TSK-0802': { en: 'Cardiac Anatomy & Coronary Dissection Report', slang: 'Open Heart Dissection Anatomy Lab Report', zh: '心血管系统冠脉循环与解剖实操报告', ja: '心臓血管系解剖実習レポート', es: 'Reporte de Disección del Sistema Cardiovascular' },
  'TSK-0803': { en: 'Extremity Neuromuscular Pathway Mapping', slang: 'Arm & Leg Neuromuscular Plexus Mapping', zh: '四肢神经肌腱通路与周围神经分布图谱', ja: '四肢神経筋走行マッピング', es: 'Mapeo Neuromuscular de Extremidades' },
  'TSK-0804': { en: 'Peripheral Blood Smear Cell Identification', slang: 'Blood Smear Microscope Cell Counting', zh: '外周血涂片显微镜相细胞形态学鉴别', ja: '末梢血塗抹標本顕微鏡細胞同定', es: 'Identificación en Frotis de Sangre Periférica' },
  'TSK-0805': { en: 'Shock Patient Blood Chemistry & Electrolytes', slang: 'ICU Septic Shock Blood Gas & Electrolyte Panel', zh: '感染性休克患者血生化、血气与电解质纠正', ja: 'ショック患者の血液生化学＆電解質補正', es: 'Química Sanguínea y Electrolitos en Paciente en Choque' },
  'TSK-0806': { en: 'Plasmodium Vector Parasite Life Cycle', slang: 'Malaria Parasite Life Cycle Diagram', zh: '疟原虫病原体生活史与按蚊媒介传病机制', ja: 'マラリア原虫生活環と媒介蚊メカニズム', es: 'Ciclo Biológico del Parásito Plasmodium' },
  'TSK-0807': { en: 'Pediatric Pharmacotherapy Dosage Calculation', slang: 'Pediatric Drug Dosage Safety Calculations', zh: '儿科临床药物基于体表面积精确剂量测算', ja: '小児薬物療法投与量精密計算', es: 'Cálculo de Dosis Farmacológica Pediátrica' },
  'TSK-0808': { en: 'Beta-Lactam Antibiotics Mechanism Analysis', slang: 'Penicillin & Beta-Lactam Attack Mechanism', zh: 'β-内酰胺类抗生素作用靶点与耐药机制剖析', ja: 'β-ラクタム系抗菌薬作用機序解析', es: 'Mecanismo de Acción de Antibióticos Betalactámicos' },
  'TSK-0809': { en: 'Antihypertensive Multi-Drug Interaction Study', slang: 'Blood Pressure Meds Dangerous Cross-Reactions', zh: '多重抗高血压药物相互作用与配伍禁忌', ja: '降圧薬併用相互作用＆禁忌研究', es: 'Interacciones de Fármacos Antihipertensivos' },
  'TSK-0810': { en: 'Venous Catheterization & IV Line Placement', slang: 'IV Needle Cannula Insertion Drill', zh: '深静脉导管穿刺与外周留置针实操考核', ja: '静脈カテーテル留置＆点滴ルート確保', es: 'Canalización de Catéter y Vía Intravenosa' },
  'TSK-0811': { en: 'Simple Interrupted Surgical Suture Technique', slang: 'Wound Stitching & Knot Tying Drill', zh: '外科单纯间断缝合与伤口打结实操考核', ja: '単純結節縫合術＆外科結び実技試験', es: 'Técnica de Sutura Quirúrgica Discontinua' },
  'TSK-0812': { en: 'Advanced CPR & Resuscitation Skills Portfolio', slang: 'Code Blue CPR & Defibrillator Portfolio', zh: '心肺复苏(CPR)与除颤高级生命支持实训档案', ja: '一次心肺蘇生法 (CPR)＆救急救命ポートフォリオ', es: 'Portafolio de Reanimación Cardiopulmonar (RCP)' },
  'TSK-0813': { en: 'Do Not Resuscitate (DNR) Bioethics Dilemma', slang: 'Terminal Patient DNR Bioethics Dilemma', zh: '生前预嘱(DNR)放弃心肺复苏生命伦理研讨', ja: '尊厳死 (DNR) 臨床生命倫理ジレンマ', es: 'Dilema Bioético de No Reanimar (DNR)' },
  'TSK-0814': { en: 'ER Doctor-Patient Communication & Empathy', slang: 'Emergency Room De-escalation & Empathy Notes', zh: '急诊高压场景医患沟通与共情技巧实训', ja: '救急外来における患者対話＆共感コミュニケーション', es: 'Empatía y Comunicación Médico-Paciente en Urgencias' },
  'TSK-0815': { en: 'Dengue Hemorrhagic Fever Outbreak Investigation', slang: 'Dengue Outbreak Contact Tracing Field Report', zh: '登革热突发公共卫生疫情流行病学溯源流调', ja: 'デング熱集団発生・疫学クラスター調査', es: 'Investigación de Brote de Dengue Hemorrágico' },
  'TSK-0816': { en: 'Community Clinic Metabolic Syndrome Screening', slang: 'Diabetes & Hypertension Free Clinic Screening', zh: '社区卫生服务中心代谢综合征普查建档', ja: '地域診療所におけるメタボリックシンドローム検診', es: 'Tamizaje Comunitario de Síndrome Metabólico' },
  'TSK-0817': { en: 'Degenerative Polyneuropathy Clinical Case Review', slang: 'ALS & Degenerative Nerve Disease Case Workup', zh: '退行性多发性周围神经病疑难病例讨论', ja: '変性多発ニューロパチー難症例カンファレンス', es: 'Revisión de Caso de Polineuropatía Degenerativa' },
  'TSK-0818': { en: 'Targeted Molecular Oncology Therapeutics Guide', slang: 'Targeted Chemo & Immunotherapy Playbook', zh: '分子靶向抗癌药物与免疫治疗临床指南', ja: '分子標的薬がん薬物療法臨床ガイド', es: 'Guía de Terapia Oncológica Molecular Dirigida' },
  'TSK-0819': { en: 'ICU Nosocomial Infection & Pathogen Audit', slang: 'ICU Superbug Cross-Infection Audit', zh: 'ICU重症监护室医院获得性耐药菌交叉感染审计', ja: 'ICU院内感染＆多剤耐性菌サーベイランス', es: 'Auditoría de Infecciones Intrahospitalarias en UCI' },
  'TSK-0820': { en: 'Anaphylactic Shock Emergency Medical Protocol', slang: 'Emergency Epinephrine Anaphylaxis Protocol', zh: '过敏性休克肾上腺素急救标准抢救流程', ja: 'アナフィラキシーショック緊急救命プロトコル', es: 'Protocolo de Emergencia para Choque Anafiláctico' },
  'TSK-0821': { en: 'Blunt Abdominal Trauma Clinical Management', slang: 'Emergency Liver & Spleen Rupture Trauma Workup', zh: '腹部闭合性外伤肝脾破裂急救多学科综合管理', ja: '腹部鈍的外傷・内臓破裂緊急マネジメント', es: 'Manejo Clínico de Traumatismo Abdominal Cerrado' },
  'TSK-0822': { en: 'General Surgery & Inpatient Clinical Clerkship', slang: 'Surgical Wards Inpatient Clerkship Log', zh: '普外科住院部轮转病历临床实习手记', ja: '一般外科＆病棟臨床実習ポートフォリオ', es: 'Rotación Clínica de Cirugía General y Hospitalización' },
  'TSK-0823': { en: 'Tropical Diseases & Multi-Drug Resistance Audit', slang: 'Superbug Tropical Disease Antibiotic Audit', zh: '热带烈性传染病与超级耐药菌临床防治方案', ja: '熱帯感染症＆多剤耐性菌撲滅対策レポート', es: 'Auditoría de Enfermedades Tropicales y Resistencia Antibiótica' },
  'TSK-0824': { en: 'Graduation Exam: National Clinical Skills (OSCE)', slang: 'Medical Licensing OSCE Clinical Board Exam', zh: '毕业大考: 国家执业医师临床技能综合客观考核 (OSCE)', ja: '卒業試験: 医師国家実技試験 (OSCE) 総合合格演習', es: 'Examen Nacional de Competencias Clínicas (OSCE)' },

  // CHR-09 Rendra (Law School & Moot Court)
  'TSK-0901': { en: 'Witness Deposition Summary', slang: 'Witness Statement Teardown', zh: '刑事证人问讯笔录事实审查提要', ja: '刑事証人尋問調書要約', es: 'Resumen de Declaración Testimonial Penal' },
  'TSK-0902': { en: 'Alternative Criminal Indictment Drafting', slang: 'Alternative Indictment Trap Drafting', zh: '备位性选择性刑事起诉书拟定', ja: '予備的選択的起訴状起草', es: 'Redacción de Acusación Penal Alternativa' },
  'TSK-0903': { en: 'Jurisdictional Demurrer & Court Objection', slang: 'Court Jurisdiction Throwout Objection', zh: '法院管辖权异议辩护状(抗辩)', ja: '管轄権欠缺抗弁書起草', es: 'Excepción de Incompetencia de Jurisdicción' },
  'TSK-0904': { en: 'Standard Digital Terms of Service Clauses', slang: 'Digital TOS Fine Print Clauses', zh: '互联网平台数字格式合同条款合规审查', ja: 'デジタル約款・利用規約適合性審査', es: 'Cláusulas Estándar de Contrato Digital' },
  'TSK-0905': { en: 'Procurement Breach of Contract Audit', slang: 'Vendor Contract Default Audit', zh: '政府采购违约责任与损害赔偿审计', ja: '調達契約不履行・違約金監査', es: 'Auditoría por Incumplimiento de Contrato' },
  'TSK-0906': { en: 'Non-Disclosure Agreement (NDA) Drafting', slang: 'Airtight NDA Contract Drafting', zh: '高管商业保密协议(NDA)严密起草', ja: '秘密保持契約書 (NDA) 精密起草', es: 'Redacción de Acuerdo de Confidencialidad (NDA)' },
  'TSK-0907': { en: 'Judicial Review Constitutional Annotation', slang: 'Constitutional Court Precedent Annotation', zh: '宪法法院司法审查违宪判例法理评注', ja: '憲法裁判所違憲審査判例評釈', es: 'Anotación de Sentencia de Revisión Constitucional' },
  'TSK-0908': { en: 'State Agency Dispute Research Paper', slang: 'Government Branch Powers Turf War Paper', zh: '国家机关权力争议与宪政危机学术论文', ja: '国家機関権限争議憲法論文', es: 'Ensayo sobre Controversias Constitucionales' },
  'TSK-0909': { en: 'Open Electoral Systems Comparative Analysis', slang: 'Open-List Voting Law Showdown', zh: '开放式比例代表选举制度合宪性跨国比较', ja: '非拘束名簿式選挙制度比較分析', es: 'Comparativa de Sistemas Electorales Abiertos' },
  'TSK-0910': { en: 'Moot Court Defense Plea (Pledoi)', slang: 'Moot Court Closing Defense Argument', zh: '模拟法庭终审无罪辩护词(Pledoi)', ja: '模擬裁判被告側最終弁论趣意書', es: 'Alegato Final de Defensa en Juicio Simulado' },
  'TSK-0911': { en: 'Witness Cross-Examination Drill', slang: 'Hostile Witness Cross-Exam Grilling', zh: '法庭敌对证人交叉询问破绽攻防演练', ja: '反対尋問シミュレーション演習', es: 'Simulación de Contrainterrogatorio de Testigos' },
  'TSK-0912': { en: 'Comprehensive Judicial Verdict Drafting', slang: 'Full Bench Judicial Ruling Drafting', zh: '合议庭刑事判决书与裁判理由书撰写', ja: '裁判官完全判決書起草', es: 'Redacción de Sentencia Judicial Integral' },
  'TSK-0913': { en: 'Rawlsian Distributive Justice Essay', slang: 'Rawls Veil of Ignorance Justice Essay', zh: '约翰·罗尔斯正义论与无知之幕法哲学研读', ja: 'ジョン・ロールズ分配的正義論考', es: 'Ensayo sobre la Justicia Distributiva de Rawls' },
  'TSK-0914': { en: 'Kelsen Pure Theory of Law Critique', slang: 'Kelsen Legal Positivism Teardown', zh: '汉斯·凯尔森法律实证主义纯粹法理论批评', ja: 'ハンス・ケルゼン純粋法学批判', es: 'Crítica al Positivismo Jurídico de Hans Kelsen' },
  'TSK-0915': { en: 'SME Trademark Registration Dossier', slang: 'Startup Trademark Legal Filing', zh: '初创中小企业商标专利注册全套合规档案', ja: '中小企業商標登録出願申請書作成', es: 'Expediente de Registro de Marca para PyME' },
  'TSK-0916': { en: 'AI-Generated Art Copyright Legal Brief', slang: 'AI Art Copyright Lawsuit Defense Brief', zh: 'AIGC生成式人工智能艺术版权归属法律意见书', ja: '生成AI著作権侵害法務意見書', es: 'Dictamen de Propiedad Intelectual en Obras con IA' },
  'TSK-0917': { en: 'Judicial Re-examination of New Evidence (Novum)', slang: 'Fresh Novum Murder Case Appeal', zh: '发现重大新证据(Novum)刑事再审申请书', ja: '新証拠 (Novum) 発見による再審請求書', es: 'Recurso de Revisión por Prueba Nueva (Novum)' },
  'TSK-0918': { en: 'Corporate Debt Restructuring & Insolvency Plan', slang: 'Chapter 11 Bankruptcy Restructuring', zh: '濒危集团债务重整与破产清算清偿重组案', ja: '企業債務再編＆破産再生計画書', es: 'Plan de Reestructuración de Deuda y Quiebra' },
  'TSK-0919': { en: 'Anti-Corruption Appeal Memorial Brief', slang: 'High-Stakes Corruption Appeal Memorial', zh: '反腐败特别法庭二审上诉理由书(标准)', ja: '汚職特別裁判所控訴趣意書 (標準)', es: 'Recurso de Apelación en Delitos de Corrupción' },
  'TSK-0920': { en: 'Corporate M&A Legal Opinion & Due Diligence', slang: 'Hostile Takeover M&A Legal Opinion Memo', zh: '跨国巨头股权并购与反垄断法律意见书', ja: '企業M&A買収適法性デューデリジェンス意見書', es: 'Dictamen Legal de Adquisición Corporativa' },
  'TSK-0921': { en: 'Thesis: Digital Assets Regulatory Framework', slang: 'Senior Thesis: Cryptocurrency & Smart Contract Law', zh: '毕业论文: 数字虚拟资产与智能合约跨境监管法律规制', ja: '卒業論文: 暗号資産＆デジタル資産法規制の国際比較', es: 'Tesis: Regulación Jurídica de Activos Digitales y Cripto' },

  // CHR-10 Rasheed (AI & Autonomous Robotics)
  'TSK-1001': { en: 'Computer Vision Dataset Preprocessing [AI]', slang: 'Image Dataset Data Augmentation [AI]', zh: '计算机视觉图像数据集预处理管道 [AI]', ja: '画像データセット前処理パイプライン [AI]', es: 'Pipeline de Procesamiento de Datos de Imagen [AI]' },
  'TSK-1002': { en: 'ResNet Transfer Learning Fine-Tuning [AI]', slang: 'ResNet-50 Fine-Tuning Run [AI]', zh: 'ResNet模型迁移学习参数微调 [AI]', ja: 'ResNet転移学習ファインチューニング [AI]', es: 'Ajuste Fino de Modelo ResNet [AI]' },
  'TSK-1003': { en: 'Confusion Matrix & F1-Score Metric Analysis [AI]', slang: 'Confusion Matrix & F1-Score Breakdown [AI]', zh: '混淆矩阵与F1-Score多指标性能剖析 [AI]', ja: '混同行列＆F1スコア評価解析 [AI]', es: 'Análisis de Matriz de Confusión y F1-Score [AI]' },
  'TSK-1004': { en: 'Robot Inverse Kinematics Motion Simulation [AI]', slang: '6-DOF Inverse Kinematics Physics Sim [AI]', zh: '机械臂逆运动学轨迹闭环模拟 [AI]', ja: 'ロボット逆運動学シミュレーション [AI]', es: 'Simulación de Cinemática Inversa de Robot [AI]' },
  'TSK-1005': { en: 'Extended Kalman Filter Sensor Fusion [AI]', slang: 'EKF IMU & Odometry Sensor Fusion [AI]', zh: '扩展卡尔曼滤波(EKF)传感器融合位姿校准 [AI]', ja: '拡張カルマンフィルタ・センサフュージョン [AI]', es: 'Calibración con Filtro de Kalman Extendido [AI]' },
  'TSK-1006': { en: 'A* Path Planning Algorithm Implementation [AI]', slang: 'A* Star Autonomous Navigation Pathfinding [AI]', zh: 'A*全局路径规划算法实现与障碍避让 [AI]', ja: 'A*アルゴリズム経路計画実装 [AI]', es: 'Implementación de Algoritmo de Búsqueda A* [AI]' },
  'TSK-1007': { en: 'YOLOv8 Real-Time Object Segmentation [AI]', slang: 'YOLOv8 Real-Time Object Detection [AI]', zh: 'YOLOv8高帧率实时目标检测与实例分割 [AI]', ja: 'YOLOv8リアルタイム物体検出・セグメンテーション [AI]', es: 'Segmentación de Objetos en Tiempo Real YOLOv8 [AI]' },
  'TSK-1008': { en: 'Stereo Vision Disparity & Depth Estimation [AI]', slang: 'Dual Stereo Camera 3D Depth Map [AI]', zh: '双目双摄视差图计算与3D深度估计 [AI]', ja: 'ステレオカメラ視差・3D深度推定 [AI]', es: 'Estimación de Profundidad con Visión Estéreo [AI]' },
  'TSK-1009': { en: 'Edge AI INT8 Model Quantization [AI]', slang: 'TensorRT Edge Model INT8 Quantization [AI]', zh: '端侧嵌入式AI模型INT8量化与剪枝加速 [AI]', ja: 'エッジAI向けINT8モデル量子化 [AI]', es: 'Cuantización de Modelos para Edge Computing [AI]' },
  'TSK-1010': { en: 'RTOS CAN Bus Firmware Driver [No-AI]', slang: 'C Bare-Metal CAN Bus RTOS Driver [No-AI]', zh: '嵌入式RTOS系统CAN总线底层驱动编程 [非AI]', ja: 'RTOSリアルタイムCAN通信ファームウェア [非AI]', es: 'Firmware de RTOS para Comunicación CAN Bus [No-AI]' },
  'TSK-1011': { en: 'MOSFET H-Bridge Motor Driver Assembly [No-AI]', slang: 'Soldering Heavy MOSFET Motor Drivers [No-AI]', zh: '大功率MOSFET H桥电机驱动模块焊接装配 [非AI]', ja: 'MOSFET Hブリッジモータドライバ実装 [非AI]', es: 'Ensamble de Controlador de Motor Puente H [No-AI]' },
  'TSK-1012': { en: '4-Layer Sensor Fusion PCB Layout Design [No-AI]', slang: 'KiCad 4-Layer SMD PCB Layout [No-AI]', zh: '4层高密度SMD抗干扰传感器PCB绘制 [非AI]', ja: '4層SMDセンサフュージョン基板CAD設計 [非AI]', es: 'Diseño de PCB de 4 Capas para Sensores [No-AI]' },
  'TSK-1013': { en: 'LiDAR Rig Soldering & LiPo Power Balancing [No-AI]', slang: 'Soldering 3D LiDAR & LiPo Battery Pack [No-AI]', zh: '激光雷达支架高精度组装与锂聚合物电源配平 [非AI]', ja: 'LiDAR治具溶接＆LiPo電源バランシング [非AI]', es: 'Montaje de Sensor LiDAR y Baterías LiPo [No-AI]' },
  'TSK-1014': { en: 'Transformer Tokenization & Text Embedding [AI]', slang: 'LLM Transformer Tokenizer & Vector Embeds [AI]', zh: '自注意力机制Transformer分词与向量嵌入 [AI]', ja: 'Transformerトークナイズ＆ベクトル埋め込み [AI]', es: 'Tokenización e Incrustación en Transformers [AI]' },
  'TSK-1015': { en: 'Algorithmic Fairness & Bias Audit in AI [AI]', slang: 'AI Model Demographic Bias Audit [AI]', zh: '深度学习黑盒算法公平性与隐性偏见审计 [AI]', ja: 'AIアルゴリズム公平性＆バイアス監査 [AI]', es: 'Auditoría de Sesgo en Algoritmos de IA [AI]' },
  'TSK-1016': { en: 'Autonomous AI Ethics & Intellectual Property Panel [No-AI]', slang: 'AI Ethics & Copyright Campus Hearing [No-AI]', zh: '自主智能体道德责任与版权归属听证答辩 [非AI]', ja: '自律型AI倫理＆知的所有権公聴会 [非AI]', es: 'Panel de Ética en IA y Derechos de Autor [No-AI]' },
  'TSK-1017': { en: 'Field Autonomous Robot Crash Testing [No-AI]', slang: 'Outdoor Autonomous Buggy Crash Test [No-AI]', zh: '户外极端路况轮式机器人碰撞越野实测 [非AI]', ja: '屋外フィールド自律走行クラッシュテスト [非AI]', es: 'Pruebas de Impacto de Robots en Terreno [No-AI]' },
  'TSK-1018': { en: 'Swarm Robotics Telemetry Mesh Deployment [AI]', slang: 'Multi-Robot Swarm Mesh Telemetry Network [AI]', zh: '群体协同机器人无线自组网遥测系统部署 [AI]', ja: '群ロボット自律分散テレメトリ展開 [AI]', es: 'Despliegue de Telemetría para Enjambres Robóticos [AI]' },
  'TSK-1019': { en: 'Deep Reinforcement Learning Navigation Policy [AI]', slang: 'PPO Reinforcement Learning Robot Navigation [AI]', zh: '深度强化学习(DRL)避障导航策略训练 [AI]', ja: '強化学習 (DRL) ナビゲーション方策実験 [AI]', es: 'Políticas de Navegación por Aprendizaje Reforzado [AI]' },
  'TSK-1020': { en: 'Embedded AI Model Latency Benchmark [AI]', slang: 'Nvidia Jetson Inference Latency Benchmark [AI]', zh: '边缘计算板卡端到端低延迟性能基准测试 [AI]', ja: '組み込みAI推論レイテンシベンチマーク [AI]', es: 'Evaluación de Latencia de IA Embebida [AI]' },
  'TSK-1021': { en: 'Linux I2C Kernel Driver Kernel Debugging [No-AI]', slang: 'Linux Kernel I2C Panic Debugging [No-AI]', zh: 'Linux嵌入式内核I2C总线底层驱动调试 [非AI]', ja: 'Linux組み込みI2Cカーネルドライバデバッグ [非AI]', es: 'Depuración de Controladores I2C en Kernel Linux [No-AI]' },
  'TSK-1022': { en: 'Autonomous Warehouse Patrol Robot Base [No-AI]', slang: 'Factory AMR Warehouse Autonomous Robot [No-AI]', zh: '智能仓储自主巡检重载移动底盘工程 [非AI]', ja: '自律巡回倉庫搬送ロボットプラットフォーム [非AI]', es: 'Plataforma de Robot Autónomo de Patrullaje [No-AI]' },
  'TSK-1023': { en: 'Multi-Modal LLM Robotic Agent Architecture [AI]', slang: 'Vision-Language Robot Agent System [AI]', zh: '多模态大语言模型具身智能体软件架构 [AI]', ja: 'マルチモーダルLLMロボティクスエージェント [AI]', es: 'Arquitectura de Agente Robótico con LLM Multimodal [AI]' },
  'TSK-1024': { en: '6-DOF Autonomous AI Robotic Arm Prototype', slang: 'AI Computer-Vision 6-DOF Robotic Arm', zh: '六自由度(6-DOF)智能视觉机械手原型机制作', ja: '6軸多関節自律AIロボットアーム試作機', es: 'Prototipo de Brazo Robótico Autónomo de 6 Grados' },
  'TSK-1025': { en: 'SLAM LiDAR Autonomous Mini-Vehicle Navigation', slang: 'SLAM LiDAR Self-Driving RC Car Navigation', zh: '基于激光SLAM的自主微型自动驾驶车辆', ja: 'LiDAR SLAM自律走行小型EVナビゲーション', es: 'Sistema de Navegación de Vehículo Autónomo con SLAM LiDAR' },
  'TSK-1026': { en: 'Thesis: Deep Reinforcement Learning for Autonomous Robotics', slang: 'Senior Thesis: Deep Reinforcement Learning in Agile Robotics', zh: '毕业设计: 基于深度强化学习的高机动自律机器人自主控制体系', ja: '卒業論文: 深層強化学習を用いた高機動自律ロボット制御体系', es: 'Tesis: Aprendizaje por Refuerzo Profundo en Robótica Autónoma' },

  // CHR-11 Nindya (Architecture & Tropical Sustainable Design)
  'TSK-1101': { en: 'Communal Residential Spatial Typology [Early Phase]', slang: 'Communal Housing Space Typology [Early Phase]', zh: '合院式青年公租房空间形态学研究 [首轮必选]', ja: '集合住宅コモンスペース空間類型学 [序盤必須]', es: 'Tipología de Espacio Residencial Comunitario [Fase Inicial]' },
  'TSK-1102': { en: 'Tropical Microclimate & Site Analysis [Early Phase]', slang: 'Sun Path & Wind Tropical Site Study [Early Phase]', zh: '热带湿热气候基地微气象与日照风环境分析 [首轮必选]', ja: '熱帯微気候＆敷地風向日照解析 [序盤必須]', es: 'Análisis de Sitio y Microclima Tropical [Fase Inicial]' },
  'TSK-1103': { en: 'Structural Steel Joints & Glass Façade [Early Phase]', slang: 'Curtain Wall & Steel Truss Detail [Early Phase]', zh: '大跨度钢结构节点与双层通风玻璃幕墙 [首轮必选]', ja: '鉄骨構造接合部＆ガラスファサード詳細図 [序盤必須]', es: 'Detalle de Unión de Acero y Fachada [Fase Inicial]' },
  'TSK-1104': { en: 'Daylight Autonomy & Façade Shading Study', slang: 'Daylighting & Passive Louver Solar Study', zh: '自然采光系数与外遮阳百叶节能测算', ja: '自然採光シミュレーション＆ルーバー日射遮蔽', es: 'Estudio de Iluminación Natural y Parasoles' },
  'TSK-1105': { en: 'Massing Transformation & Form Generation', slang: 'Concept Massing Iterations & Model Pulls', zh: '建筑体量削减推演与形体生成逻辑', ja: 'マスヴォリューム変形＆空間形態生成スタディ', es: 'Transformación de Masas y Volumetría' },
  'TSK-1106': { en: 'Building Computational Energy Modeling', slang: 'Green Building Energy Modeling Simulation', zh: '建筑全生命周期碳排与暖通能耗能效仿真', ja: '環境建築エネルギー負荷計算シミュレーション', es: 'Modelado Computacional de Energía de Edificios' },
  'TSK-1107': { en: 'Public Civic Facility Floor Plan Layouts', slang: 'Civic Cultural Center Blueprint Floorplans', zh: '大型公共文化综合体各层平面功能分区图', ja: '公共文化施設平面図＆空間動線レイアウト', es: 'Diseño de Plantas Arquitectónicas para Espacios Públicos' },
  'TSK-1108': { en: 'Wide-Span Shell Structure Physical Model', slang: 'Concrete Shell Structure Scale Model', zh: '大跨度自由曲面混凝土薄壳结构物理模型', ja: '大スパン自由曲面シェル構造スケール模型', es: 'Maqueta Física de Estructura de Cascarón de Gran Luz' },
  'TSK-1109': { en: '5-Story Building Detailed Engineering Design (DED)', slang: 'Full 5-Story DED Construction Blueprint Set', zh: '5层中高层公建施工图全套深化(DED)', ja: '5階建て複合ビル実施設計図面集 (DED)', es: 'Diseño Detallado de Ingeniería (DED) para 5 Pisos' },
  'TSK-1110': { en: 'Communal Arts & Cultural Center Masterplan', slang: 'Cultural Arts Campus Complex Blueprint', zh: '当代社区艺术与民俗文化交流中心总图方案', ja: '地域文化芸術センター総合マスタープラン', es: 'Proyecto de Centro Comunitario de Arte y Cultura' },
  'TSK-1111': { en: 'Acrylic Pedestrian Truss Bridge Structural Model', slang: 'Laser-Cut Acrylic Skybridge Truss Model', zh: '激光切割亚克力步行天桥复杂空间桁架模型', ja: 'アクリル製歩道橋トラス構造ディテール模型', es: 'Maqueta de Acrílico de Estructura de Puente Peatonal' },
  'TSK-1112': { en: 'Urban Transit Oriented Development (TOD) Masterplan', slang: 'Subway TOD Station Mixed-Use Masterplan', zh: '公共交通导向型(TOD)高密度站城一体化规划', ja: 'TOD (公共交通指向型都市開発) 複合街区計画', es: 'Plan Maestro Urbano de Desarrollo Orientado al Tránsito (TOD)' },
  'TSK-1113': { en: 'International Architectural Competition Portfolio', slang: 'Winning Arch Competition Portfolio Spread', zh: '国际建筑概念设计竞赛获奖级作品集排版', ja: '国際建築コンペティション出品ポートフォリオ', es: 'Portafolio de Concurso Internacional de Arquitectura' },
  'TSK-1114': { en: 'Eco-Friendly Airport Terminal Masterplan', slang: 'Net-Zero Green Airport Terminal Blueprint', zh: '绿色低碳生态型国际航空枢纽航站楼 (标准)', ja: '環境配慮型空港ターミナル基本計画 (標準)', es: 'Diseño de Terminal Aérea Sostenible y Verde' },
  'TSK-1115': { en: 'Floating Oceanographic Research Shell Station', slang: 'Offshore Floating Marine Research Station', zh: '离岸浮动式海洋观测站薄壳混凝土综合体', ja: '浮体式海洋研究所コンクリートシェル建築', es: 'Centro de Investigación Oceanográfica Flotante' },
  'TSK-1116': { en: 'Thesis & Master Model: 1:100 Waterfront Heritage Revitalization', slang: 'Senior Thesis: 1:100 Historic Harbor Waterfront Renewal', zh: '毕业设计与终极巨模: 1:100 滨水历史街区有机更新与空间活化', ja: '卒業設計＆大模型: 1:100 歴史的ウォーターフロント再生計画', es: 'Tesis y Maqueta Maestra 1:100: Revitalización de Centro Histórico' },

  // CHR-12 Pia (Chemical Sciences & Pharmaceutical Synthesis)
  'TSK-1201': { en: 'UV-Vis Heavy Metal Spectrophotometric Assay', slang: 'UV-Vis Lead & Mercury Spectrophotometry Lab', zh: '重金属离子紫外-可见可见分光光度定量测定', ja: 'UV-Vis分光光度計による重金属定量分析', es: 'Determinación Espectrofotométrica UV-Vis de Metales Pesados' },
  'TSK-1202': { en: 'Cobalt Coordination Complex Synthesis', slang: 'Cobalt Crystal Coordination Chemistry Lab', zh: '钴过渡金属配合物配位化学合成与表征', ja: 'コバルト配位化合物精密合成実験', es: 'Síntesis de Complejos de Coordinación de Cobalto' },
  'TSK-1203': { en: 'Thin Layer Chromatography (TLC) of Plant Extracts', slang: 'Herbal TLC Plate Chromatography Run', zh: '天然药用植物提取物薄层色谱(TLC)定性纯化', ja: '薄層クロマトグラフィー (TLC) 生薬定性分析', es: 'Cromatografía en Capa Fina (TLC) de Productos Naturales' },
  'TSK-1204': { en: 'Second-Order Ester Hydrolysis Reaction Kinetics', slang: 'Ester Hydrolysis Reaction Kinetics Math', zh: '二级乙酸乙酯水解反应动力学速率方程测定', ja: '二分子エステル加水分解反応速度論解析', es: 'Cinética Química de Hidrólisis de Éster de Segundo Orden' },
  'TSK-1205': { en: 'Herbal Leaf Alkaloid Isolation & Purification', slang: 'Green Leaf Bioactive Alkaloid Extractions', zh: '天然草药叶片中生物碱有效成分萃取提纯', ja: '薬用植物からのアルカロイド単離・精製', es: 'Aislamiento y Purificación de Alcaloides Vegetales' },
  'TSK-1206': { en: 'FTIR Molecular Structure Spectroscopy', slang: 'FTIR Infrared Functional Group Spectroscopy', zh: '傅里叶红外光谱(FTIR)官能团特征谱图解析', ja: 'フーリエ変換赤外分光法 (FTIR) 構造解析', es: 'Caracterización Estructural Molecular con Espectroscopía FTIR' },
  'TSK-1207': { en: 'Bomb Calorimetry Combustion Enthalpy Analysis', slang: 'Bomb Calorimeter Explosion Enthalpy Lab', zh: '氧弹量热仪标准摩尔燃烧焓精确热力学测定', ja: 'ボンブ熱量計による燃焼エンタルピー測定', es: 'Análisis de Entalpía de Combustión con Calorímetro de Bomba' },
  'TSK-1208': { en: 'Density Functional Theory (DFT) Quantum Chemistry', slang: 'Quantum Chemistry DFT Orbital Calculations', zh: '密度泛函理论(DFT)量子化学前沿分子轨道模拟', ja: '密度汎関数法 (DFT) 量子化学計算モデリング', es: 'Modelado Computacional de Química Cuántica con DFT' },
  'TSK-1209': { en: 'Cyclic Voltammetry Redox Potential Evaluation', slang: 'Cyclic Voltammetry Electrochemistry Redox Curve', zh: '循环伏安法(CV)测定醌类分子电化学氧化还原电位', ja: 'サイクリックボルタンメトリー酸化還元電位測定', es: 'Evaluación Redox por Voltametría Cíclica' },
  'TSK-1210': { en: 'Michaelis-Menten Enzyme Kinetics Modeling', slang: 'Enzyme Vmax & Km Michaelis-Menten Kinetics', zh: '米氏方程(Michaelis-Menten)生物酶促动力学模型', ja: 'ミカエリス・メンテン型酵素反応速度論モデリング', es: 'Análisis Cinético Enzimático de Michaelis-Menten' },
  'TSK-1211': { en: 'SDS-PAGE Protein Polyacrylamide Gel Electrophoresis', slang: 'SDS-PAGE Protein Gel Electrophoresis Run', zh: '十二烷基硫酸钠聚丙烯酰胺凝胶电泳(SDS-PAGE)', ja: 'SDS-PAGEタンパク質ポリアクリルアミドゲル電気泳動', es: 'Electroforesis en Gel de Poliacrilamida (SDS-PAGE) de Proteínas' },
  'TSK-1212': { en: 'Green Eco-Friendly Chalcone Derivative Synthesis', slang: 'Green Organic Chemistry Chalcone Synthesis', zh: '无溶剂绿色化学合成查尔酮衍生物反应', ja: 'グリーンケミストリーによるカルコン誘導体合成', es: 'Síntesis Ecológica de Derivados de Chalcona' },
  'TSK-1213': { en: 'Zinc Oxide Nanoparticle X-Ray Diffraction (XRD)', slang: 'ZnO Nanoparticle Crystal XRD Analysis', zh: '氧化锌(ZnO)纳米粉体X射线衍射(XRD)晶相分析', ja: '酸化亜鉛ナノ粒子X線回折 (XRD) 結晶構造解析', es: 'Difracción de Rayos X (XRD) de Nanopartículas de ZnO' },
  'TSK-1214': { en: '2D-NMR Complex Organic Molecular Elucidation', slang: '2D-NMR COSY & NOESY Molecular Structure Puzzle', zh: '二维核磁共振波谱(2D-NMR)复杂化合物全归属', ja: '2次元NMR (2D-NMR) 有機分子立体構造決定', es: 'Elucidación de Estructuras Complejas con RMN 2D' },
  'TSK-1215': { en: 'GC-MS Chromatography Mass Spectrometry Validation', slang: 'GC-MS Gas Chromatography Mass Spec Run', zh: '气相色谱-质谱联用仪(GC-MS)痕量定量方法学验证', ja: 'ガスクロマトグラフ質量分析 (GC-MS) 分析法バリデーション', es: 'Validación de Métodos por Cromatografía GC-MS' },
  'TSK-1216': { en: 'Natural Silica-Based Mesoporous Zeolite Synthesis', slang: 'Green Mesoporous Zeolite Nano-Catalyst Lab', zh: '基于天然非金属矿物硅源合成介孔分子筛催化剂', ja: '天然シリカ原料メソポーラスゼオライト触媒合成', es: 'Síntesis de Zeolitas Mesoporosas Basadas en Sílice' },
  'TSK-1217': { en: 'Dye-Sensitized Solar Cell (DSSC) Fabrication & Testing', slang: 'Solar Cell Dye Photovoltaic Efficiency Test', zh: '染料敏化太阳能电池(DSSC)组装与光电转化效率测试', ja: '色素増感太陽電池 (DSSC) 作製＆光電変換効率評価', es: 'Fabricación y Eficiencia de Celdas Solares Sensibilizadas (DSSC)' },
  'TSK-1218': { en: 'Non-Enzymatic Glucose Electrochemical Biosensor', slang: 'Non-Enzyme Blood Sugar Electrochemical Biosensor', zh: '非酶型电化学葡萄糖高灵敏度生物传感器研制', ja: '非酵素型グルコース電気化学バイオセンサ開発', es: 'Sensor Electroquímico No Enzimático para Detección de Glucosa' },
  'TSK-1219': { en: 'Endemic Bioactive Antimalarial Compound Isolation', slang: 'Rare Rainforest Antimalarial Compound Extractions', zh: '热带特有药用植物抗疟疾天然产物分离 (标准)', ja: '固有熱帯植物由来抗マラリア天然物単離 (標準)', es: 'Aislamiento de Compuestos Bioactivos Antipalúdicos' },
  'TSK-1220': { en: 'Photocatalytic Nanocomposite for Hazardous Waste Detox', slang: 'Nanocatalyst Water Toxic Waste Decontamination', zh: '降解有毒有害重危污染物的光催化纳米复合物设计', ja: '有害化学物質分解用光触媒ナノコンポジット設計', es: 'Diseño de Nanocompuestos Fotocatalíticos para Degradación' },
  'TSK-1221': { en: 'Thesis: Total Synthesis of Anti-Cancer Flavonoid & Bioavailability', slang: 'Senior Thesis: Total Chemical Synthesis of Anti-Cancer Flavonoid', zh: '毕业论文: 抗癌黄酮类化合物的全化学合成路线与生物利用度体内验证', ja: '卒業論文: 新規抗がん性フラボノイドの全合成＆体内動態評価', es: 'Tesis: Síntesis Total de Flavonoide Anticanceroso y Biodisponibilidad' },
};

// --- 3. EXECUTE UPDATES ON LOCALES FILES ---
const locales = ['en', 'en_slang', 'zh', 'ja', 'es_MX'];

for (const locName of locales) {
  const filePath = path.join(LOCALES_DIR, `data_${locName}.json`);
  if (!fs.existsSync(filePath)) {
    console.error('File not found:', filePath);
    continue;
  }

  const locKey = locName === 'en_slang' ? 'en-slang' : (locName === 'es_MX' ? 'es-MX' : locName);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

  // A. UPDATE EVENTS
  data.events = data.events || {};
  for (const [evtId, transMap] of Object.entries(EVENTS_TRANSLATIONS)) {
    const trans = transMap[locKey] || transMap.en;
    if (trans) {
      data.events[evtId] = {
        title: trans.title,
        description: trans.description,
        optionA: trans.optionA,
        thoughtA: trans.thoughtA,
        optionB: trans.optionB,
        thoughtB: trans.thoughtB,
      };
    }
  }

  // B. UPDATE TASKS
  data.tasks = data.tasks || {};
  for (const task of tasksMaster) {
    const transEntry = TASK_NAME_TRANSLATIONS[task.id];
    let titleVal = task.name;
    if (transEntry) {
      if (locKey === 'en-slang') titleVal = transEntry.slang || transEntry.en;
      else if (locKey === 'en') titleVal = transEntry.en;
      else if (locKey === 'zh') titleVal = transEntry.zh || transEntry.en;
      else if (locKey === 'ja') titleVal = transEntry.ja || transEntry.en;
      else if (locKey === 'es-MX') titleVal = transEntry.es || transEntry.en;
    }

    // Keep course translated via courses mapping
    const courseVal = data.courses?.[task.course] || task.course;

    data.tasks[task.id] = {
      title: titleVal,
      name: titleVal,
      course: courseVal,
    };
  }

  // C. ENFORCE CARD NAMES STAY IN ENGLISH AS USUAL
  // User Rule: "untuk nama kartu tetep apke inggris aja as usual, yang berubah hanya penjelasannya aja.
  // dan untuk kartu eksklusif jangan dirubah yang mahika dan rendra karena udah inggris, yang bumi teksnya hanya ada indo inggris aja, untuk verso inggris, teksyn jadi Adapt aja."
  const teknikMaster = require('../src/data/teknik.json');
  data.techniques = data.techniques || {};
  for (const card of teknikMaster) {
    const cleanName = card.name.replace(/\s*\([^)]*\)/g, '').trim();
    if (!data.techniques[card.id]) {
      data.techniques[card.id] = {};
    }
    // Always keep English card name
    if (card.id === 'TEK_36') {
      data.techniques[card.id].name = 'Adapt';
      data.techniques[card.id].description = 'Adapt.';
    } else {
      data.techniques[card.id].name = cleanName;
    }
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
  console.log(`Updated ${filePath} successfully (Tasks: ${Object.keys(data.tasks).length}, Events: ${Object.keys(data.events).length})`);
}

console.log('ALL LOCALES DATA SUCCESSFULLY COMPILED!');
