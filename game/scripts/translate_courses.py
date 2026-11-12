# -*- coding: utf-8 -*-
"""
translate_courses.py - Fully translate all 83 academic courses into authentic zh, ja, and es-MX.
"""

import os
import json

COURSES_TRANSLATIONS = {
    'Komunikasi Massa': {
        'zh': '大众传播学',
        'ja': 'マス・コミュニケーション論',
        'es-MX': 'Comunicación Masiva'
    },
    'Metodologi Penelitian': {
        'zh': '学术研究方法论',
        'ja': '学術研究方法論',
        'es-MX': 'Metodología de la Investigación'
    },
    'Statistika Terapan': {
        'zh': '应用统计学',
        'ja': '応用統計学',
        'es-MX': 'Estadística Aplicada'
    },
    'Psikologi Belajar': {
        'zh': '学习心理学',
        'ja': '学習心理学',
        'es-MX': 'Psicología del Aprendizaje'
    },
    'Etika Akademik': {
        'zh': '学术伦理规范',
        'ja': '学術倫理・研究倫理',
        'es-MX': 'Ética Académica'
    },
    'Teori Media': {
        'zh': '媒介理论',
        'ja': 'メディア論',
        'es-MX': 'Teoría de Medios'
    },
    'Desain Informasi': {
        'zh': '信息设计学',
        'ja': '情報デザイン論',
        'es-MX': 'Diseño de Información'
    },
    'Manajemen Waktu': {
        'zh': '时间规划与管理',
        'ja': 'タイムマネジメント論',
        'es-MX': 'Gestión del Tiempo'
    },
    'Sosiologi Kampus': {
        'zh': '大学社会学',
        'ja': 'キャンパス社会学',
        'es-MX': 'Sociología del Campus'
    },
    'Filsafat Ilmu': {
        'zh': '科学哲学',
        'ja': '科学哲学・認識論',
        'es-MX': 'Filosofía de la Ciencia'
    },
    'Tugas Akhir': {
        'zh': '毕业论文与终期设计 (TA)',
        'ja': '卒業研究・卒業論文 (TA)',
        'es-MX': 'Tesis de Titulación (TA)'
    },
    'Manajemen PR & Krisis': {
        'zh': '公关危机与声誉管理',
        'ja': 'PR＆危機管理マネジメント',
        'es-MX': 'Gestión de PR y Manejo de Crisis'
    },
    'Riset Komunikasi': {
        'zh': '传播学实证研究',
        'ja': 'コミュニケーション調査・実証研究',
        'es-MX': 'Investigación en Comunicación'
    },
    'Teknik Presentasi & Negosiasi': {
        'zh': '商业演讲与谈判技巧',
        'ja': 'プレゼンテーション＆交渉技法',
        'es-MX': 'Técnicas de Negociación y Presentación'
    },
    'Etika & Hukum Pers': {
        'zh': '新闻法与传播伦理',
        'ja': 'メディア法＆報道倫理',
        'es-MX': 'Ética y Leyes de Prensa'
    },
    'Komunikasi Antarbudaya': {
        'zh': '跨文化沟通传播',
        'ja': '異文化間コミュニケーション',
        'es-MX': 'Comunicación Intercultural'
    },
    'Teori Kritik Sastra': {
        'zh': '文学批评理论',
        'ja': '文学批評理論',
        'es-MX': 'Teoría de Crítica Literaria'
    },
    'Filologi Nusantara': {
        'zh': '群岛文献与古文字学',
        'ja': '群島文献学・古典解読',
        'es-MX': 'Filología del Archipiélago'
    },
    'Sosiolinguistik': {
        'zh': '社会语言学',
        'ja': '社会言語学',
        'es-MX': 'Sociolingüística'
    },
    'Penulisan Prosa Kreatif': {
        'zh': '创意散文写作',
        'ja': '創作散文・クリエイティブライティング',
        'es-MX': 'Escritura Creativa de Prosa'
    },
    'Sejarah Kebudayaan Indonesia': {
        'zh': '印尼文化史',
        'ja': 'インドネシア文化史',
        'es-MX': 'Historia Cultural de Indonesia'
    },
    'Semantik & Pragmatik': {
        'zh': '语义学与语用学',
        'ja': '意味論＆語用論',
        'es-MX': 'Semántica y Pragmática'
    },
    'Desain Identitas Visual': {
        'zh': '视觉识别系统设计',
        'ja': 'ヴィジュアル・アイデンティティ設計',
        'es-MX': 'Diseño de Identidad Visual'
    },
    'Tipografi Aplikatif': {
        'zh': '应用排版与字体设计',
        'ja': '応用タイポグラフィ設計',
        'es-MX': 'Tipografía Aplicada'
    },
    'Ilustrasi Digital': {
        'zh': '数字插画创作',
        'ja': 'デジタルイラストレーション',
        'es-MX': 'Ilustración Digital'
    },
    'Fotografi Komersial': {
        'zh': '商业摄影实践',
        'ja': '商業広告写真演習',
        'es-MX': 'Fotografía Comercial'
    },
    'UI/UX Dasar': {
        'zh': '界面与交互设计基础',
        'ja': 'UI/UX基礎・ユーザー体験設計',
        'es-MX': 'Fundamentos de UI/UX'
    },
    'Sejarah Seni Rupa Modern': {
        'zh': '现代艺术史',
        'ja': '近代美術史',
        'es-MX': 'Historia del Arte Moderno'
    },
    'Analisis Laporan Keuangan': {
        'zh': '财务报表深度分析',
        'ja': '財務諸表分析論',
        'es-MX': 'Análisis de Estados Financieros'
    },
    'Manajemen Pemasaran Lanjutan': {
        'zh': '高级市场营销管理',
        'ja': 'アドバンスド・マーケティングマネジメント',
        'es-MX': 'Mercadotecnia Avanzada'
    },
    'Studi Kelayakan Bisnis': {
        'zh': '商业可行性评估',
        'ja': 'ビジネス実行可能性調査 (FS)',
        'es-MX': 'Estudio de Factibilidad de Negocios'
    },
    'Pasar Modal & Investasi': {
        'zh': '资本市场与投资学',
        'ja': '資本市場論＆投資戦略',
        'es-MX': 'Mercado de Capitales e Inversiones'
    },
    'Perpajakan Perusahaan': {
        'zh': '企业税务筹划',
        'ja': '企業租税法＆税務会計',
        'es-MX': 'Tributación Corporativa'
    },
    'Ekonomi Manajerial': {
        'zh': '管理经济学',
        'ja': 'マネジリアル・エコノミクス',
        'es-MX': 'Economía Gerencial'
    },
    'Kepemimpinan & Negosiasi Bisnis': {
        'zh': '商业领导力与谈判策略',
        'ja': 'ビジネスリーダーシップ＆交渉戦略',
        'es-MX': 'Liderazgo y Negociación Empresarial'
    },
    'Perencanaan Pembelajaran (RPP)': {
        'zh': '教学设计与教案编撰',
        'ja': '授業指導案・カリキュラム設計 (RPP)',
        'es-MX': 'Planeación Didáctica (RPP)'
    },
    'Pengajaran Mikro (Microteaching)': {
        'zh': '微格教学实训',
        'ja': 'マイクロティーチング実習',
        'es-MX': 'Microenseñanza Práctica'
    },
    'Evaluasi Pembelajaran Bahasa': {
        'zh': '语言学习评估与测试',
        'ja': '言語教育評価・テスト論',
        'es-MX': 'Evaluación del Aprendizaje Lingüístico'
    },
    'Psikologi Perkembangan Peserta Didik': {
        'zh': '学习者发展心理学',
        'ja': '発達心理学・学習者理解',
        'es-MX': 'Psicología del Desarrollo Educativo'
    },
    'Pengembangan Bahan Ajar Digital': {
        'zh': '数字多媒体课件开发',
        'ja': 'デジタル教材開発演習',
        'es-MX': 'Desarrollo de Material Didáctico Digital'
    },
    'Sosiologi Pendidikan': {
        'zh': '教育社会学',
        'ja': '教育社会学',
        'es-MX': 'Sociología de la Educación'
    },
    'Algoritma & Struktur Data Lanjutan': {
        'zh': '高级算法与数据结构',
        'ja': '高度アルゴリズム＆データ構造',
        'es-MX': 'Algoritmos y Estructuras de Datos Avanzadas'
    },
    'Pemrograman Berorientasi Objek': {
        'zh': '面向对象程序设计 (OOP)',
        'ja': 'オブジェクト指向プログラミング (OOP)',
        'es-MX': 'Programación Orientada a Objetos (POO)'
    },
    'Metode Numerik & Optimasi': {
        'zh': '数值计算与优化算法',
        'ja': '数値計算法＆最適化理論',
        'es-MX': 'Métodos Numéricos y Optimización'
    },
    'Sistem Basis Data Terdistribusi': {
        'zh': '分布式数据库系统',
        'ja': '分散型データベースシステム',
        'es-MX': 'Sistemas de Bases de Datos Distribuidas'
    },
    'Kecerdasan Komputasional Dasar': {
        'zh': '计算智能导论',
        'ja': '計算知能概論',
        'es-MX': 'Inteligencia Computacional Fundamental'
    },
    'Statistika Probabilitas Lanjut': {
        'zh': '高等概率论与数理统计',
        'ja': '高度確率論＆数理統計',
        'es-MX': 'Probabilidad y Estadística Avanzada'
    },
    'Psikologi Klinis & Konseling Dasar': {
        'zh': '临床心理学与心理咨询基础',
        'ja': '臨床心理学＆カウンセリング基礎',
        'es-MX': 'Psicología Clínica y Consejería Básica'
    },
    'Psikometri & Alat Ukur': {
        'zh': '心理测量学与量表编制',
        'ja': '心理測定論・テスト尺設計',
        'es-MX': 'Psicometría y Herramientas de Medición'
    },
    'Psikologi Kognitif & Neurosains': {
        'zh': '认知心理学与神经科学',
        'ja': '認知心理学＆神経科学',
        'es-MX': 'Psicología Cognitiva y Neurociencias'
    },
    'Modifikasi Perilaku & CBT': {
        'zh': '行为矫正与认知行为疗法 (CBT)',
        'ja': '行動修正法＆認知行動療法 (CBT)',
        'es-MX': 'Modificación de Conducta y TCC'
    },
    'Psikologi Sosial Eksperimen': {
        'zh': '实验社会心理学',
        'ja': '実験社会心理学演習',
        'es-MX': 'Psicología Social Experimental'
    },
    'Kode Etik Psikologi': {
        'zh': '心理咨询伦理守则',
        'ja': '心理士倫理綱領',
        'es-MX': 'Código Ético de Psicología'
    },
    'Anatomi & Fisiologi Lanjut': {
        'zh': '高级系统解剖与生理学',
        'ja': '人体解剖生理学・高次機能',
        'es-MX': 'Anatomía y Fisiología Avanzada'
    },
    'Patologi Klinik & Parasitologi': {
        'zh': '临床病理学与寄生虫学',
        'ja': '臨床病理学＆寄生虫学',
        'es-MX': 'Patología Clínica y Parasitología'
    },
    'Farmakologi Medis & Terapi Obat': {
        'zh': '医学药理学与药物治疗学',
        'ja': '医用薬理学＆薬物療法論',
        'es-MX': 'Farmacología Médica y Farmacoterapia'
    },
    'Keterampilan Klinis & Bedah Minor': {
        'zh': '临床诊疗技能与门诊小手术',
        'ja': '臨床手技演習＆小外科実習',
        'es-MX': 'Habilidades Clínicas y Cirugía Menor'
    },
    'Bioetika Humaniora Kedokteran': {
        'zh': '生命伦理学与医学人文',
        'ja': '生命倫理学＆医学人文学',
        'es-MX': 'Bioética y Humanidades Médicas'
    },
    'Kesehatan Masyarakat & Epidemiologi': {
        'zh': '公共卫生与流行病学',
        'ja': '公衆衛生学＆疫学調査',
        'es-MX': 'Salud Pública y Epidemiología'
    },
    'Hukum Acara Pidana & Perdata': {
        'zh': '刑事诉讼法与民事诉讼法',
        'ja': '刑事訴訟法＆民事訴訟手続法',
        'es-MX': 'Derecho Procesal Penal y Civil'
    },
    'Hukum Perikatan & Kontrak Bisnis': {
        'zh': '债权法与商事合同法',
        'ja': '債権法＆ビジネス契約実務',
        'es-MX': 'Derecho de Obligaciones y Contratos'
    },
    'Hukum Tata Negara & Konstitusi': {
        'zh': '宪法学与国家组织法',
        'ja': '憲法学＆統治機構法',
        'es-MX': 'Derecho Constitucional y del Estado'
    },
    'Praktik Peradilan Semu (Moot Court)': {
        'zh': '模拟法庭实务抗辩',
        'ja': '模擬裁判実務 (Moot Court)',
        'es-MX': 'Juicios Orales y Corte Simulada'
    },
    'Filsafat Hukum & Logika Yuridis': {
        'zh': '法哲学与法理逻辑学',
        'ja': '法哲学＆法的論理学',
        'es-MX': 'Filosofía del Derecho y Lógica Jurídica'
    },
    'Hukum Kekayaan Intelektual': {
        'zh': '知识产权法',
        'ja': '知的財産権法',
        'es-MX': 'Propiedad Intelectual y Patentes'
    },
    'Kecerdasan Buatan & Jaringan Saraf Tiruan': {
        'zh': '人工智能与人工神经网络',
        'ja': '人工知能＆ニューラルネットワーク',
        'es-MX': 'Inteligencia Artificial y Redes Neuronales'
    },
    'Kinematika & Dinamika Robot Otonom': {
        'zh': '自主机器人运动学与动力学',
        'ja': '自律ロボット運動学＆力学制御',
        'es-MX': 'Cinemática y Dinámica de Robots Autónomos'
    },
    'Computer Vision & Sensor Fusion': {
        'zh': '计算机视觉与多传感器融合',
        'ja': 'コンピュータビジョン＆センサフュージョン',
        'es-MX': 'Visión por Computadora y Fusión de Sensores'
    },
    'Sistem Tertanam & IoT Cerdas': {
        'zh': '嵌入式系统与智能物联网',
        'ja': '組み込みシステム＆スマートIoT',
        'es-MX': 'Sistemas Embebidos e IoT Inteligente'
    },
    'Pemrosesan Bahasa Alami (NLP) Lanjut': {
        'zh': '高级自然语言处理 (NLP)',
        'ja': '高度自然言語処理 (Advanced NLP)',
        'es-MX': 'Procesamiento de Lenguaje Natural Avanzado'
    },
    'Etika Komputasi & Keamanan AI': {
        'zh': '计算伦理与人工智能安全',
        'ja': '計算機倫理＆AIセキュリティ保証',
        'es-MX': 'Ética en Computación y Seguridad de IA'
    },
    'Studio Perancangan Arsitektur Lanjut': {
        'zh': '高级建筑设计工作室',
        'ja': 'アドバンスド建築設計スタジオ',
        'es-MX': 'Taller de Diseño Arquitectónico Avanzado'
    },
    'Struktur & Konstruksi Bangunan Bentang Lebar': {
        'zh': '大跨度建筑构造与结构力学',
        'ja': '大スパン建築構造力学＆施工計画',
        'es-MX': 'Estructuras y Construcción de Gran Claro'
    },
    'Sains Bangunan & Arsitektur Hijau Tropis': {
        'zh': '建筑物理环境与热带绿色建筑',
        'ja': '建築環境工学＆熱帯パッシブ建築',
        'es-MX': 'Física de Edificios y Arquitectura Bioclimática'
    },
    'Teknologi Bahan & Detail Arsitektur': {
        'zh': '建筑材料技术与节点大样',
        'ja': '建築材料技術＆ディテール設計実務',
        'es-MX': 'Tecnología de Materiales y Detalles Arquitectónicos'
    },
    'Teori & Kritik Arsitektur Kontemporer': {
        'zh': '当代建筑理论与建筑评论',
        'ja': '現代建築理論＆アーキテクチャ批評',
        'es-MX': 'Teoría y Crítica de la Arquitectura Contemporánea'
    },
    'Kode Etik Arsitek & Manajemen Properti': {
        'zh': '注册建筑师职业守则与项目管理',
        'ja': '建築士業務倫理＆不動産マネジメント',
        'es-MX': 'Ética Profesional y Gestión Inmobiliaria'
    },
    'Kimia Fisika & Termodinamika Larutan': {
        'zh': '物理化学与溶液热力学',
        'ja': '物理化学＆溶液熱力学',
        'es-MX': 'Fisicoquímica y Termodinámica de Soluciones'
    },
    'Kimia Organik Sintesis & Mekanisme Reaksi': {
        'zh': '有机合成化学与反应机理',
        'ja': '有機合成化学＆反応機構論',
        'es-MX': 'Química Orgánica Sintética y Mecanismos'
    },
    'Kimia Analitik Spektroskopi & Kromatografi': {
        'zh': '仪器分析：光谱学与色谱法',
        'ja': '機器分析化学：分光法＆クロマトグラフィー',
        'es-MX': 'Química Analítica: Espectroscopía y Cromatografía'
    },
    'Biokimia Struktur & Kinetika Enzim': {
        'zh': '结构生物化学与酶动力学',
        'ja': '構造生化学＆酵素反応速度論',
        'es-MX': 'Bioquímica Estructural y Cinética Enzimática'
    },
    'Kimia Anorganik & Struktur Kristal': {
        'zh': '无机化学与晶体结构学',
        'ja': '無機化学＆結晶構造解析',
        'es-MX': 'Química Inorgánica y Estructuras Cristalinas'
    },
    'Metodologi Riset Kimia & Keselamatan Lab B3': {
        'zh': '化学科研方法论与危险品实验室安全',
        'ja': '化学研究方法論＆危険物実験室安全管理',
        'es-MX': 'Metodología de Investigación Química y Seguridad de Lab'
    }
}

def update_courses():
    locales_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'src', 'data', 'locales'))
    for loc_file, lang_key in [('data_zh.json', 'zh'), ('data_ja.json', 'ja'), ('data_es_mx.json', 'es-MX')]:
        path = os.path.join(locales_dir, loc_file)
        if not os.path.exists(path):
            continue
        with open(path, 'r', encoding='utf-8') as f:
            data = json.load(f)
        courses = data.get('courses', {})
        for cname, trans_map in COURSES_TRANSLATIONS.items():
            if lang_key in trans_map:
                courses[cname] = trans_map[lang_key]
        data['courses'] = courses
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"[OK] Updated courses in {loc_file}")

if __name__ == '__main__':
    update_courses()
