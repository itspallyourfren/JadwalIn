# -*- coding: utf-8 -*-
"""
apply_complete_i18n.py - Apply complete authentic localization across all locales:
- Card names strictly English canonical across all 6 locales (eliminating text collision).
- Card descriptions strictly localized 1-sentence (Law #16).
- Exclusive cards:
  - Bhumi (TEK_36): 'Membumilah.' (id) and 'Adapt.' (all others).
  - Mahika (TEK_37): 'Revival' (all).
  - Rendra (TEK_38): 'The Star, the Sun, the Moon, it is I, who conquer The World.' (all).
- Complete rests (IST_01..12) and characters (CHR-01..12) localization.
"""

import os
import json
import sys

# Ensure scripts dir is in path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from build_full_accurate_multilingual import (
    TECHNIQUE_NAMES,
    CARD_DESCRIPTIONS,
    RESTS_DATA,
    CHARACTERS_DATA,
)

LOCALES = {
    'en': 'en',
    'en_slang': 'en-slang',
    'zh': 'zh',
    'ja': 'ja',
    'es_mx': 'es-MX',
}

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'locales'))

# Complete Briefing Translations for CHR-01..12
BRIEFINGS_EXTRA = {
    'CHR-01': {
        'zh': {
            'skillName': '社交共鸣与集体赋能 (Social Butterfly)',
            'summary': '社交互动时大幅恢复愉悦感，但在深夜强行独自用功会加速精力消耗。',
            'coreMechanicDesc': '每次执行社交类休息（如食堂聚餐、开黑打游戏）时，额外获得+2愉悦(Joy)加成。在夜晚时段，打出所有学习技巧卡额外消耗+1精力。',
            'advantageDesc': '凭借社交休息的+2 Joy加成，极易将愉悦值维持在7点以上，从而常驻激活“自信满满”状态大幅提升课程出A概率。',
            'challengeDesc': '深夜学习效率极低。切忌将作业堆积至午夜完成，否则精力消耗将翻倍。',
            'studentAdvice': '善用清晨、正午和午后时段上课与专注攻克作业。夜晚时段请用于深度睡眠或轻松放松，为翌日养精蓄锐。',
            'extendedLore': '拉登作为大家庭中的长子，背负着父母与弟妹最殷切的厚望。弟弟朗加一直视他为最崇拜的榜样。在校园里他是活跃在社团里的交际达人，但阳光外表下隐藏着唯恐辜负家人的完美主义焦虑。'
        },
        'ja': {
            'skillName': 'ソーシャル・バタフライ＆共鳴 (Social Butterfly)',
            'summary': '仲間との交流でやる気が急回復する一方、深夜の孤独な勉強では体力を激しく消耗する。',
            'coreMechanicDesc': '社交的な休息（学食での雑談やゲーム）を行うたび、追加でやる気(Joy)+2のボーナスを獲得。夜のターンではすべての学習カードの消費エネルギーが+1増加する。',
            'advantageDesc': '社交休息のやる気+2ボーナスにより、やる気を7以上に保ちやすく、「自信満々」状態を発動させて単位評価Aの獲得確率を大幅に高められる。',
            'challengeDesc': '深夜の勉強は極めて非効率。夜中に課題を溜め込むとエネルギーが倍速で枯渇するため要注意。',
            'studentAdvice': '朝、昼、夕方の時間帯に講義出席と課題消化を集中させよう。夜は十分な睡眠に充てて翌日の活力を養うのが鉄則。',
            'extendedLore': '大家族の長男として、両親や弟妹の期待を一身に背負う広報学科の学生。弟のランガからは理想の兄として慕われている。明るい社交性の裏で、周囲の期待を裏切ることを過剰に恐れる完璧主義の重圧を抱えている。'
        },
        'es-MX': {
            'skillName': 'Resonancia Social y Comunitaria (Social Butterfly)',
            'summary': 'Recarga un montón de Joy conviviendo con compas, pero estudiar solo de noche le drena la pila de volada.',
            'coreMechanicDesc': 'Cada que descansas en bola (cafetería o videojuegos con compas), te llevas +2 de Joy extra. En la Noche, todas las cartas de estudio te cuestan +1⚡ más.',
            'advantageDesc': 'Con el bono de +2 de Joy por convivir, es facilísimo mantener el Joy arriba de 7 para activar Confianza y sacar puras dieces.',
            'challengeDesc': 'Estudiar de noche es pésima idea. No amontones tareas para la madrugada o te vas a quedar sin energía en dos patadas.',
            'studentAdvice': 'Aprovecha la Mañana, Mediodía y Tarde para ir a clases y sacar tareas. En la Noche mejor duérmete temprano para recargar pila.',
            'extendedLore': 'Raden es el hermano mayor de una familia numerosa y carga con todas las expectativas de sus papás. Su carnalito Rangga lo ve como su gran ídolo. En el campus es súper amiguero, pero por dentro se presiona un buen por ser perfecto.'
        }
    },
    'CHR-02': {
        'zh': {
            'skillName': '夜幕灵感绽放 (Nocturnal Muse)',
            'summary': '深夜学习生产力大幅爆发，但在清晨时段神志不清、精力消耗加剧。',
            'coreMechanicDesc': '在夜晚时段打出学习技巧卡额外获得+2任务进度并免受疲劳惩罚。但在清晨时段打出所有技巧卡额外消耗+1精力。',
            'advantageDesc': '夜间时段具备惊人的冲刺爆发力，能以极高效率迅速清空大型任务与文学创作。',
            'challengeDesc': '清晨早课极度痛苦。若早晨有必修课，容易因精力不足陷入迟到或缺勤危机。',
            'studentAdvice': '避免将清晨排满繁重的作业。白天按部就班上课，将最重要的核心任务留在夜深人静时一鼓作气完成。',
            'extendedLore': '生于文人世家的印尼文学系才女，天生对夜晚的寂静情有独钟。夜晚是她灵感喷涌的黄金时刻，白昼喧嚣反而让她心绪烦乱。'
        },
        'ja': {
            'skillName': '夜想のインスピレーション (Nocturnal Muse)',
            'summary': '深夜に驚異的な集中力を発揮する一方、早朝は寝ぼけ眼で体力の消耗が激しくなる。',
            'coreMechanicDesc': '夜のターンで学習カードをプレイすると課題進捗+2の追加ボーナスを獲得。ただし朝のターンではすべてのカードの消費エネルギーが+1増加する。',
            'advantageDesc': '夜間の課題処理能力が極めて高く、重い課題や執筆も一気に進めることができる。',
            'challengeDesc': '朝イチの講義が大敵。エネルギー管理を誤ると講義欠席の危機に直面する。',
            'studentAdvice': '朝の課題消化は無理せず控えめに。日中は無理のないペースで講義を受け、夜の集中タイムに本領を発揮しよう。',
            'extendedLore': '文学者の家系に育った文学専攻の女子学生。夜の静けさに心を開き、美しい言葉を紡ぎ出すが、朝の陽射しと人混みは大の苦手。'
        },
        'es-MX': {
            'skillName': 'Inspiración Nocturna (Nocturnal Muse)',
            'summary': 'Su productividad explota a medianoche, pero en la mañanita no da una y gasta más energía.',
            'coreMechanicDesc': 'En la Noche, tus cartas de estudio dan +2 de progreso extra. En la Mañana, todas las cartas cuestan +1⚡ más.',
            'advantageDesc': 'En la noche tiene un empuje brutal para despachar tareas pesadas en tiempo récord.',
            'challengeDesc': 'Las clases a primera hora son su pesadilla. Cuidado con desvelarte de más y faltar a la facultad.',
            'studentAdvice': 'No te satures en la mañana. Lleva las clases con calma y guarda tus proyectos pesados para la noche.',
            'extendedLore': 'Hija de familia de escritores, Nirmala florece cuando el campus se apaga y la luna sale. De día es tímida, de noche una máquina creativa.'
        }
    },
    'CHR-03': {
        'zh': {
            'skillName': '完美主义工匠 (Perfectionist Touch)',
            'summary': '精雕细琢每一份作业，排斥粗制滥造的半成品，坚决拒绝85%凑合提交。',
            'coreMechanicDesc': '提交作业时若进度达到100%，额外获得+1绩点加权评级。但无法使用“85%勉强交付”机制，必须彻底完成方可提交。',
            'advantageDesc': '交付的作品品质极高，期末所有正规提交的科目几乎稳拿A或A+评级。',
            'challengeDesc': '无法通过应急手段提前草率交差，在死线逼近时极易面临巨大的心理压力与延期违约。',
            'studentAdvice': '学会使用任务分块策略，将大作业细化分解。提早动笔，绝不能把精细修改拖延到最后一刻。',
            'extendedLore': '视觉传达设计系的高材生，对像素、配色和排版有着近乎偏执的审美标准。她无法忍受交出任何未臻完美的瑕疵品。'
        },
        'ja': {
            'skillName': '完璧主義の美学 (Perfectionist Touch)',
            'summary': 'あらゆる課題を完璧に仕上げる反面、妥協を許さず85%提出ルールを拒絶する。',
            'coreMechanicDesc': '進捗100%で課題を提出すると成績評価が1ランク上昇する。ただし「85%駆け込み提出」は一切使用できない。',
            'advantageDesc': '提出した課題の評価が跳ね上がり、単位成績でAを量産できる圧倒的な完成度を誇る。',
            'challengeDesc': '妥協して途中で出すことができないため、締切直前のスケジュール破綻に極めて弱い。',
            'studentAdvice': '大課題は分割テクニックを使って細かくこなそう。余裕を持った計画で進めるのが最大の防衛策。',
            'extendedLore': '視覚伝達デザイン専攻の秀才。フォントや色彩の1ミリの狂いも許さない職人気質で、完璧な完成度を追い求める。'
        },
        'es-MX': {
            'skillName': 'Toque Perfeccionista (Perfectionist Touch)',
            'summary': 'Pule cada trabajo hasta el mínimo detalle y jamás acepta entregar cosas a medias al 85%.',
            'coreMechanicDesc': 'Al entregar una tarea al 100%, tu calificación sube de nivel. No puedes usar la entrega de pánico al 85%.',
            'advantageDesc': 'Todo lo que entrega es de una calidad bárbara, garantizando dieces en casi todas sus materias.',
            'challengeDesc': 'Como no acepta atajos ni entregas incompletas, las fechas límite encima la pueden ahogar en estrés.',
            'studentAdvice': 'Aplica el fraccionamiento de tareas para no saturarte. Empieza con tiempo para que puedas pulir a gusto.',
            'extendedLore': 'Estudiante estrella de diseño visual. No tolera un píxel fuera de lugar ni un color desentonado; para ella es perfección o nada.'
        }
    },
    'CHR-04': {
        'zh': {
            'skillName': '实用主义实干家 (Pragmatic Hustler)',
            'summary': '追求性价比与学业投资回报率，通过精准规划以最低精力换取稳定通过。',
            'coreMechanicDesc': '使用基础学习技巧时节省1点精力消耗，但过度计算边际成本导致其在深层理论探究上进展缓慢。',
            'advantageDesc': '资源调度大师，精力充沛度常年领先，几乎从不陷入彻底精疲力竭的崩溃绝境。',
            'challengeDesc': '面对高难度理论课程时容易因敷衍了事而错失高分档次。',
            'studentAdvice': '保证充足精力的同时，挑出2到3门核心硬核课程集中深度投入，追求全面高GPA。',
            'extendedLore': '金融管理系的高材生，言谈举止充满商业头脑。在他眼中，大学是一场关于时间和精力的精准资产配置游戏。'
        },
        'ja': {
            'skillName': 'プラグマティック・ハスラー (Pragmatic Hustler)',
            'summary': '時間対効果とコスパを冷徹に計算し、最小限の労力で最大の単位獲得を狙う。',
            'coreMechanicDesc': '基本学習アクションの消費エネルギーが1軽減されるが、難解な理論科目の理解度上昇速度は控えめ。',
            'advantageDesc': '抜群のリソース管理能力を誇り、スタミナ切れで倒れるリスクが最も低い堅実派。',
            'challengeDesc': '効率を優先しすぎるあまり、高難度科目で深掘り不足による評点伸び悩みが起きやすい。',
            'studentAdvice': '余裕のあるエネルギーを活かし、主要な難関科目には意識して多めの時間を投資しよう。',
            'extendedLore': '財務管理専攻のリアリスト。学生起業や投資にも精通し、単位取得を効率的なポートフォリオ運用として捉える。'
        },
        'es-MX': {
            'skillName': 'Estratega Pragmático (Pragmatic Hustler)',
            'summary': 'Mide el costo-beneficio de cada materia y saca el semestre con la máxima eficiencia de energía.',
            'coreMechanicDesc': 'Tus acciones de estudio básicas gastan 1⚡ menos, pero las materias muy teóricas te cuestan más trabajo.',
            'advantageDesc': 'Un maestro de la administración: su pila casi nunca se apaga y esquiva el colapso por burnout.',
            'challengeDesc': 'Por buscar el camino más corto, a veces se le escapan los dieces en materias de pura teoría pesada.',
            'studentAdvice': 'Aprovecha que te sobra energía para meterle coco a un par de materias clave y asegurar buen promedio.',
            'extendedLore': 'Estudiante de finanzas con mentalidad de tiburón. Ve su carrera universitaria como un portafolio de inversión.'
        }
    },
    'CHR-05': {
        'zh': {
            'skillName': '省思笃学心境 (Reflective Learner)',
            'summary': '沉静内敛，注重知识内化与心理调谐，学习时持续恢复心态安宁。',
            'coreMechanicDesc': '每完成一次复习思考，自动降低1点压力值。然而对突如其来的死线催逼适应迟缓。',
            'advantageDesc': '心理抗压与情绪调节极佳，学期中极少出现恐慌与情绪失控。',
            'challengeDesc': '执行节奏温吞，面对突击式海量课业容易出现节奏脱节。',
            'studentAdvice': '保持每日固定的温习节拍，不被他人焦虑节奏所干扰，步步为营即可稳步拿下优异成绩。',
            'extendedLore': '英语教育专业的温和学子，手不释卷。他坚信真正的学问源于静思而非急躁的死记硬背。'
        },
        'ja': {
            'skillName': '内省的リフレクション (Reflective Learner)',
            'summary': '知識を深く咀嚼し心を整える学習法により、勉強するほど精神的余裕が生まれる。',
            'coreMechanicDesc': '復習や読書を行うたびにストレスが1自然減少する。反面、突発的な短期締切への適応はやや苦手。',
            'advantageDesc': '圧倒的なメンタル安定性を誇り、試験前のパニックとは無縁の落ち着きを保てる。',
            'challengeDesc': 'マイペースなため、突発的に課される大量の課題に対して着手が遅れがちになる。',
            'studentAdvice': '毎日のルーティンを守り、焦らず着実に課題を崩していく長期戦を組み立てよう。',
            'extendedLore': '英語教育専攻の穏やかな青年。焦って覚えた知識は身につかないと信じ、丁寧な対話と内省を重んじる。'
        },
        'es-MX': {
            'skillName': 'Aprendiz Reflexivo (Reflective Learner)',
            'summary': 'Aprende digiriendo todo con calma, bajando su nivel de estrés conforme asimila los temas.',
            'coreMechanicDesc': 'Cada que repasas a fondo, te quitas 1 punto de Estrés en automático. Le cuestan las prisas repentinas.',
            'advantageDesc': 'Tiene una paz mental envidiable: jamás entra en pánico ni se desespera en exámenes.',
            'challengeDesc': 'Como le gusta ir a su ritmo, las tareas de entrega exprés lo agarran en curva.',
            'studentAdvice': 'Mantén una rutina constante todos los días. Con tu calma natural saldrás adelante sin despeinarte.',
            'extendedLore': 'Estudiante de educación en inglés de trato apacible. Para él, aprender de verdad requiere silencio, té y reflexión.'
        }
    },
    'CHR-06': {
        'zh': {
            'skillName': '心流系统架构 (Deep Architect)',
            'summary': '进入极度专注的“心流”境界，连贯攻关任务，但负荷超载时存在猝死风险。',
            'coreMechanicDesc': '当压力低于4且精力充足时激活“心流专注”，所有技巧收益提升50%。若精力归零则立刻陷入重度虚脱。',
            'advantageDesc': '心流状态下的攻坚效率冠绝全场，单日即可攻破期末超大项目。',
            'challengeDesc': '游走于巅峰与崩溃的锋刃之上，稍有不慎即会因为精力耗尽而触发惩罚。',
            'studentAdvice': '时刻留意状态条，绝不在低精力时冒险强行冲刺，务必留足休息容错空间。',
            'extendedLore': '计算机工程系的极客天才，习惯戴着降噪耳机闭关编程。一旦思维进入深度架构模式，便无视外部世界。'
        },
        'ja': {
            'skillName': 'ディープ・アーキテクト (Deep Architect)',
            'summary': '「超集中ゾーン」へ突入し爆発的な進捗を生むが、限界を超えると一気にダウンする。',
            'coreMechanicDesc': 'ストレス4以下かつ高体力時に「ゾーン」が発動し効果+50%。体力が尽きると即座に極度の疲弊状態へ陥る。',
            'advantageDesc': 'ゾーン発動時の爆発力は全キャラ随一。大型開発課題も1日で片付ける怪物を誇る。',
            'challengeDesc': '集中が途切れた際の反動が大きく、体力管理のミスが致命傷になりやすい。',
            'studentAdvice': 'ゾーンに頼りすぎず、体力ゲージを常に確認して早めの休息を徹底しよう。',
            'extendedLore': '情報工学専攻のコード職人。ノイズキャンセリングヘッドホンを装着し、画面の向こうの仮想世界を設計し続ける。'
        },
        'es-MX': {
            'skillName': 'Arquitecto del Enfoque (Deep Architect)',
            'summary': 'Entra en la "Zona" y vuela acabando proyectos, pero si se le acaba la pila cae desmayado.',
            'coreMechanicDesc': 'Con bajo estrés y buena energía activa el "Flow", subiendo el efecto de sus cartas un +50%. Si llega a 0⚡ colapsa.',
            'advantageDesc': 'En modo Flow es una fiera imparable que se echa entregas gigantes en un solo día.',
            'challengeDesc': 'Camina por la cuerda floja: un descuido en su energía y se va directo al hospital.',
            'studentAdvice': 'Cuida tu barrita de energía como oro. Jamás te arriesgues a jugar en ceros sin descansar antes.',
            'extendedLore': 'Crack de informática que vive con audífonos puestos. Cuando se clava programando, el mundo real desaparece.'
        }
    },
    'CHR-07': {
        'zh': {
            'skillName': '顺应心境化境 (Adaptive Mind)',
            'summary': '将负面压力转化为内省认知驱动力，具备极其顽强的自愈与适应能力。',
            'coreMechanicDesc': '独有“顺应 (Adapt)”机制，能够将淤积的压力直接置换为精力储备与专注加成。',
            'advantageDesc': '越是绝境越显沉着，几乎永远不会被高压力击垮。',
            'challengeDesc': '前期节奏相对平缓，需要合理掌控压力转化的临界时机。',
            'studentAdvice': '不要害怕压力累积，在关键波次打出Adapt实现绝地反击，掌控学期主动权。',
            'extendedLore': '双修哲学与心理学的研究型学者，言语睿智沉稳。他将学业压力视作打磨心智的必要课题。'
        },
        'ja': {
            'skillName': 'アダプティブ・マインド (Adaptive Mind)',
            'summary': 'ストレスを内省的なエネルギーへと転換し、圧倒的な耐久力で難局を乗り切る。',
            'coreMechanicDesc': '専用の「順応 (Adapt)」により、蓄積したストレスを体力と理解度へとダイナミックに変換可能。',
            'advantageDesc': 'ピンチに極めて強く、ストレス10の限界状況でも起死回生の立ち直りを見せる。',
            'challengeDesc': '序盤のテンポが遅めなため、変換カードの引き時を見極める判断力が求められる。',
            'studentAdvice': 'ストレスを恐れず受け入れ、機を見計らってAdaptを発動させて盤面を支配しよう。',
            'extendedLore': '哲学と心理学を探求する寡黙な賢者。あらゆる精神的プレッシャーを自己成長の糧へと昇華させる。'
        },
        'es-MX': {
            'skillName': 'Mente Adaptable (Adaptive Mind)',
            'summary': 'Convierte el estrés en combustible mental puro, aguantando los golpes más duros del semestre.',
            'coreMechanicDesc': 'Usa su mecánica exclusiva "Adapt." para cambiar el estrés acumulado por energía y comprensión.',
            'advantageDesc': 'Es un roble: casi imposible de tumbar por burnout, crece ante la adversidad.',
            'challengeDesc': 'Arranca lento; necesitas medir bien el momento exacto para hacer la conversión.',
            'studentAdvice': 'No le huyas a la presión: cuando el agua te llegue al cuello, suelta Adapt. y dale la vuelta al juego.',
            'extendedLore': 'Estudia filosofía y psicología. Para él, las crisis no son tragedias, sino oportunidades para templar el carácter.'
        }
    },
    'CHR-08': {
        'zh': {
            'skillName': '临床急救代码蓝 (Clinical Triage)',
            'summary': '医学院冷峻学者，擅长在生理极限下实施紧急复苏，但稍有不慎即会猝然倒下。',
            'coreMechanicDesc': '拥有强力专属卡“苏生 (Revival)”，濒死状态下可直接逆转身体机能，但每次急救均透支后续精力上限。',
            'advantageDesc': '死线前拥有绝对容错的急救底牌，堪称逆天改命的战场军医。',
            'challengeDesc': '长期在高压边缘游走，稍有不慎便会触发生理系统全面崩溃。',
            'studentAdvice': '千万不要将压力推至10点绝境！尽早使用Revival救场，稳扎稳打完成医学院高强度考核。',
            'extendedLore': '医学院的高冷学姐，常年穿梭于实验室与临床病房。她对人体机能与时间管理有着手术刀般的精确认知。'
        },
        'ja': {
            'skillName': 'クリニカル・トリアージ (Clinical Triage)',
            'summary': '限界状況下で緊急蘇生を敢行する医学徒。驚異の粘り強さと紙一重の危うさを併せ持つ。',
            'coreMechanicDesc': '専売特許「リバイバル (Revival)」により、倒れる寸前でステータスを劇的に巻き戻す。',
            'advantageDesc': 'ゲームオーバー寸前からのリカバリー能力が全学生中トップクラス。',
            'challengeDesc': '常に限界ギリギリを攻めるため、蘇生後のケアを怠ると一瞬で破綻する。',
            'studentAdvice': 'ストレス10を放置しないこと。蘇生カードを温存しすぎず、早めの立て直しを意識しよう。',
            'extendedLore': '医学部で研鑽を積む才媛。冷静沈着な眼差しの奥に、人命と己の学業に対する不屈の責任感を秘めている。'
        },
        'es-MX': {
            'skillName': 'Triage Clínico (Clinical Triage)',
            'summary': 'Genio de la medicina que jala a velocidad clínica pero vive al filo del colapso físico.',
            'coreMechanicDesc': 'Usa "Revival" para revivir de golpe cuando está en las últimas, aunque cobra factura después.',
            'advantageDesc': 'Tiene vidas extra: cuando cualquiera ya habría reprobado o colapsado, ella revive y sigue.',
            'challengeDesc': 'Jugar con fuego cansa; si te confías y no cuidas tu salud después de revivir, no la cuentas.',
            'studentAdvice': '¡Jamás dejes que el estrés toque 10! Usa Revival con cabeza y programa descansos reales.',
            'extendedLore': 'Estudiante de medicina brillante y seria. Conoce el cuerpo humano al derecho y al revés, pero a veces olvida cuidarse a sí misma.'
        }
    },
    'CHR-09': {
        'zh': {
            'skillName': '魔鬼法庭辩护 (The Devil\'s Court)',
            'summary': '以法庭辩论对赌压榨胜率，打出的技巧卡最高可暴击获得4倍收益，但败诉惩罚极其惨重。',
            'coreMechanicDesc': '深夜进入“法庭审理”博弈，手牌可爆发多倍收益；但若判罚失败将扣除大量精力并背负严厉判决。',
            'advantageDesc': '赌徒式的上限爆发，单张卡牌即可完成常规数日的课业指标。',
            'challengeDesc': '下限极低且伴随巨大不可控风险，连续失利可能导致学业全盘崩盘。',
            'studentAdvice': '合理利用0精力伪装牌削减成本，在优势轮次果断加注，切忌盲目孤注一掷。',
            'extendedLore': '法学院的傲岸才俊，言辞犀利如刃。他坚信规则是用来博弈的工具，甚至敢与恶魔在法庭上对簿公堂。'
        },
        'ja': {
            'skillName': '悪魔の法廷審理 (The Devil\'s Court)',
            'summary': '勝率を賭けた法廷弁論でカード効果を最大4倍に跳ね上げる、極限のハイリスクハイリターン型。',
            'coreMechanicDesc': '夜の法廷で博弈を行い最大4倍のボーナスを得るが、敗訴すると手痛い審判ペナルティを食らう。',
            'advantageDesc': '爆発力の上限は全キャラ中最大。一発逆転で不可能を可能にする奇跡を起こせる。',
            'challengeDesc': 'ギャンブルに失敗した際の被害が甚大で、連敗すると一気に破滅へ向かう。',
            'studentAdvice': '0コストの偽装カードを駆使して安全マージンを確保し、勝率の高い盤面でのみ勝負に出よう。',
            'extendedLore': '法学部の異端児。舌鋒鋭く法廷を支配する自信家で、学業の試練すら自らの法廷劇として楽しんでいる。'
        },
        'es-MX': {
            'skillName': 'La Corte del Diablo (The Devil\'s Court)',
            'summary': 'Convierte la noche en un juicio de apuestas donde multiplica sus ganancias hasta 4x.',
            'coreMechanicDesc': 'Apuesta en juicios nocturnos multiplicando sus cartas hasta 4x, pero si pierde, el castigo es brutal.',
            'advantageDesc': 'Si la suerte y la retórica están de su lado, finiquita el semestre en un abrir y cerrar de ojos.',
            'challengeDesc': 'Si la apuesta sale mal, el Diablo le pasa una factura que lo deja en la calle.',
            'studentAdvice': 'Aprovecha las cartas de 0⚡ para ahorrar y no te aloques apostando a lo menso.',
            'extendedLore': 'Litigante nato de la Facultad de Derecho. Con traje impecable y labia de oro, juega con fuego y casi siempre gana.'
        }
    },
    'CHR-10': {
        'zh': {
            'skillName': '双核自主AI系统 (Dual-Task AI)',
            'summary': '部署自动化AI副驾驶协同攻坚，双线处理任务，但伴随系统漂移故障风险。',
            'coreMechanicDesc': 'Slot 2任务自动由AI进行并发处理；但AI会产生“漂移率(Drift)”，漂移过高会触发系统崩溃造成大额惩罚。',
            'advantageDesc': '全自动后台任务推进，相当于每回合同时推进两项作业。',
            'challengeDesc': '必须通过数独排障迷你游戏定期校准AI，一旦疏于维护将遭到毁灭性反噬。',
            'studentAdvice': '务必将标有[AI]的大型任务固定放置在Slot 2，并在漂移率攀升前及时进行数独校验。',
            'extendedLore': '人工智能与自动化系天才，日常开发自研AI算法辅助学术。他热衷于将一切繁杂劳动全部自动化。'
        },
        'ja': {
            'skillName': '自律型デュアルAI (Dual-Task AI)',
            'summary': '自作AIアシスタントを起動してタスクを同時並行処理するが、ドリフト暴走のリスクを伴う。',
            'coreMechanicDesc': 'スロット2の課題がAIによって毎ターン自動進行。ただしドリフト率が溜まるとシステム障害が発生する。',
            'advantageDesc': '2つの課題を同時にこなす並列処理能力により、課題消化スピードが倍加する。',
            'challengeDesc': '数独パズルによるデバッグ保守が必須。放置すると莫大なペナルティを被る。',
            'studentAdvice': '[AI]マークの課題は必ずスロット2へセットし、ドリフトが危険域に入る前に数独でリセットしよう。',
            'extendedLore': 'AI開発に没頭する情報科学の異才。自分の作業環境を完全に自動化することに無上の喜びを感じている。'
        },
        'es-MX': {
            'skillName': 'Sistema de IA Dual (Dual-Task AI)',
            'summary': 'Arma una IA copiloto que avanza tareas en paralelo, pero si se descalibra le truena el sistema.',
            'coreMechanicDesc': 'Avanza tareas en automático en la Ranura 2. La IA genera Drift y si llega al límite, truena feo.',
            'advantageDesc': 'Saca dos tareas al mismo tiempo como si tuviera un clon trabajando en chinga.',
            'challengeDesc': 'Tienes que jugar un minijuego de Sudoku para calibrar la IA o el castigo te arruina el semestre.',
            'studentAdvice': 'Pon siempre la tarea con sello [AI] en la Ranura 2 y hazle mantenimiento antes de que se vuelva loca.',
            'extendedLore': 'Geek de inteligencia artificial que tiene todo su cuarto automatizado. Automatiza hasta el desayuno si se deja.'
        }
    },
    'CHR-11': {
        'zh': {
            'skillName': '预应力建筑韧性 (Prestressed Resilience)',
            'summary': '建筑系硬核匠人，经受严苛的导师方案评审，在“绿标通过”与“红笔否决”间博弈。',
            'coreMechanicDesc': '设计图必须提交导师助教进行评审，评审通过(ACC)则进度直升100%，红笔否决则扣减进度并增加压力。',
            'advantageDesc': '一旦方案获批ACC即可瞬间免除海量后续肝图劳动，享受光速毕业红利。',
            'challengeDesc': '方案遭拒的挫败代价极高，心理抗压必须足够坚韧。',
            'studentAdvice': '学期初迅速清理完3个小型工作室课题，积累扎实的准备度，为核心建筑方案评审奠定胜局。',
            'extendedLore': '建筑设计系的拼命三娘，通宵画图是家常便饭。她的草图板上凝聚着结构力学与空间美学的极致追求。'
        },
        'ja': {
            'skillName': 'プレストレスト耐震構造 (Prestressed Resilience)',
            'summary': '教授の厳しい製図講評を乗り越え、「承認(ACC)」による一発合格と「赤ペン却下」の狭間で戦う。',
            'coreMechanicDesc': '図面審査で教授からACC（承認）をもらえば進捗100%即完了。赤ペン修正を食らうと進捗が削られストレス増。',
            'advantageDesc': 'ACC承認を引き当てた瞬間に莫大な作業量をスキップできる驚異の短縮力。',
            'challengeDesc': '却下時のダメージが重く、メンタルと進捗がダブルで削られるリスクがある。',
            'studentAdvice': '序盤の小規模課題3つを早めに片付け、十分な準備を整えてから大課題の講評に臨もう。',
            'extendedLore': '建築設計学科の不屈のチャレンジャー。製図室に泊まり込み、模型と図面に青春の情熱を注ぎ込む。'
        },
        'es-MX': {
            'skillName': 'Resiliencia Estructural (Prestressed Resilience)',
            'summary': 'Se rifa las revisiones de planos con el profe: si le dan el Visto Bueno (ACC) corona, si no, va para atrás.',
            'coreMechanicDesc': 'Pasa a revisión con el profesor: si sale con palomita (ACC) se completa al 100%, con tachón rojo pierde avance y gana estrés.',
            'advantageDesc': 'Un solo visto bueno del profe y se ahorra semanas enteras de desvelos en planos gigantes.',
            'challengeDesc': 'Si el profe le tacha los planos de rojo, el golpe al orgullo y al progreso duele un montón.',
            'studentAdvice': 'Despacha primero las 3 tareas chicas de taller para agarrar ritmo antes de pasar a la revisión mayor.',
            'extendedLore': 'Estudiante de arquitectura que no le teme a las amanecidas con el restirador y el cúter. Dura como el concreto.'
        }
    },
    'CHR-12': {
        'zh': {
            'skillName': '化学试剂三元反应 (Trifecta Chemistry)',
            'summary': '将书桌化作科学反应堆，调配红、蓝、黄三种化学试剂引发爆炸性的学习催化效应。',
            'coreMechanicDesc': '收集并混合试剂可触发多达10种特殊化学反应，提供海量理解力与进度爆发，但有化学中毒的副作用。',
            'advantageDesc': '掌握试剂反应配方后能够精准定向获取海量所需资源，实现学业大跨步飞跃。',
            'challengeDesc': '反应失控可能引发剧烈副作用，加剧疲劳与压力。',
            'studentAdvice': '牢记10种试剂反应合成公式，合理搭配红蓝黄试剂，安全高效地释放化学研学威力。',
            'extendedLore': '应用化学系的鬼才学妹，总是在包里备着试管与烧杯。在她的眼里，学习与生活不过是奇妙分子的化合与分解。'
        },
        'ja': {
            'skillName': '化学試薬トリフェクタ (Trifecta Chemistry)',
            'summary': '机の上を実験室に見立て、赤・青・黄の試薬を調合して爆発的な学習触媒反応を引き起こす。',
            'coreMechanicDesc': '試薬の組み合わせにより全10種類の化学反応が発動。進捗や理解度を爆発的に高めるが副作用も存在。',
            'advantageDesc': 'レシピ通りの調合を行うことで、欲しいリソースをピンポイントで大量獲得できる。',
            'challengeDesc': '調合のバランスを崩すと毒性ペナルティを受け、ステータスが大きく乱れる危険がある。',
            'studentAdvice': '10通りの化学反応レシピをしっかり把握し、計画的に試薬を集めて安全第一で実験を進めよう。',
            'extendedLore': '応用化学専攻の元気印。試験管とビーカーを相棒に、学習効果を化学反応として解析・最適化する。'
        },
        'es-MX': {
            'skillName': 'Trifecta de Reactivos Químicos (Trifecta Chemistry)',
            'summary': 'Convierte el escritorio en un laboratorio combinando reactivos para provocar reacciones explosivas de estudio.',
            'coreMechanicDesc': 'Mezcla reactivos Rojo, Azul y Amarillo para activar 10 reacciones químicas que disparan tu comprensión y avance.',
            'advantageDesc': 'Si te sabes las recetas de memoria, produces recursos a lo loco y vuelas en el semestre.',
            'challengeDesc': 'Una mala mezcla te causa intoxicación y te baja la pila de golpe.',
            'studentAdvice': 'Apréndete la tabla de 10 reacciones químicas para sacarle jugo a tus reactivos sin explotar en el intento.',
            'extendedLore': 'Química entusiasta que siempre carga matraces y pipetas en la mochila. Para ella, estudiar es una reacción en cadena.'
        }
    }
}


def apply_locale_updates():
    print("=== Starting End-to-End Multilingual Synchronization ===")

    for loc_file_key, dict_key in LOCALES.items():
        file_path = os.path.join(BASE_DIR, f'data_{loc_file_key}.json')
        if not os.path.exists(file_path):
            print(f"[WARN] File not found: {file_path}")
            continue

        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)

        # 1. Update Techniques
        tech_dict = data.get('techniques', {})
        for tid, en_name in TECHNIQUE_NAMES.items():
            if tid not in tech_dict:
                tech_dict[tid] = {}

            # RULE: Card names MUST strictly stay in English canonical across ALL locales
            tech_dict[tid]['name'] = en_name

            # RULE: Card descriptions strictly 1-sentence localized
            # Special exclusive card rules:
            if tid == 'TEK_36':
                # Bhumi exclusive: 'Adapt.' for all non-id
                tech_dict[tid]['description'] = 'Adapt.'
            elif tid == 'TEK_37':
                # Mahika exclusive: 'Revival' for all
                tech_dict[tid]['description'] = 'Revival'
            elif tid == 'TEK_38':
                # Rendra exclusive: exact quote for all
                tech_dict[tid]['description'] = 'The Star, the Sun, the Moon, it is I, who conquer The World.'
            else:
                desc_obj = CARD_DESCRIPTIONS.get(tid, {})
                loc_desc = desc_obj.get(dict_key, desc_obj.get('en', ''))
                if loc_desc:
                    tech_dict[tid]['description'] = loc_desc

        data['techniques'] = tech_dict

        # 2. Update Rests (IST_01..12)
        rests_dict = data.get('rests', {})
        for rid, rest_info in RESTS_DATA.items():
            if rid not in rests_dict:
                rests_dict[rid] = {}

            if dict_key in rest_info and isinstance(rest_info[dict_key], (tuple, list)):
                rests_dict[rid]['name'] = rest_info[dict_key][0]
                rests_dict[rid]['description'] = rest_info[dict_key][1]
            elif 'en' in rest_info and isinstance(rest_info['en'], (tuple, list)):
                rests_dict[rid]['name'] = rest_info['en'][0]
                rests_dict[rid]['description'] = rest_info['en'][1]

        data['rests'] = rests_dict

        # 3. Update Characters (CHR-01..12)
        chars_dict = data.get('characters', {})
        for cid, char_info in CHARACTERS_DATA.items():
            if cid not in chars_dict:
                chars_dict[cid] = {}

            target = chars_dict[cid]
            target['name'] = char_info['name']
            target['major'] = char_info['major'].get(dict_key, char_info['major'].get('en', ''))
            target['faculty'] = char_info['faculty'].get(dict_key, char_info['faculty'].get('en', ''))
            target['traitName'] = char_info['traitName'].get(dict_key, char_info['traitName'].get('en', ''))
            target['positiveTrait'] = char_info['positiveTrait'].get(dict_key, char_info['positiveTrait'].get('en', ''))
            target['negativeTrait'] = char_info['negativeTrait'].get(dict_key, char_info['negativeTrait'].get('en', ''))
            target['finalProjectSpawn'] = char_info['finalProjectSpawn'].get(dict_key, char_info['finalProjectSpawn'].get('en', ''))
            target['description'] = char_info['description'].get(dict_key, char_info['description'].get('en', ''))

            # Inject localized briefing fields if available in BRIEFINGS_EXTRA
            if cid in BRIEFINGS_EXTRA and dict_key in BRIEFINGS_EXTRA[cid]:
                extra = BRIEFINGS_EXTRA[cid][dict_key]
                for k, v in extra.items():
                    target[k] = v

        data['characters'] = chars_dict

        # Save back cleanly
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

        print(f"[OK] Successfully updated {file_path}")

    print("=== Multilingual Synchronization Complete! ===")


if __name__ == '__main__':
    apply_locale_updates()
