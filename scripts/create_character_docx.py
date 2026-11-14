import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

def set_cell_background(cell, hex_color):
    tcPr = cell._element.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), hex_color)
    tcPr.append(shd)

def create_complete_document():
    doc = docx.Document()

    # Margin 1 inch
    for section in doc.sections:
        section.top_margin = Inches(1)
        section.bottom_margin = Inches(1)
        section.left_margin = Inches(1)
        section.right_margin = Inches(1)

    # Style Dasar
    normal_style = doc.styles['Normal']
    normal_style.font.name = 'Calibri'
    normal_style.font.size = Pt(11)
    normal_style.font.color.rgb = RGBColor(0x24, 0x17, 0x11)

    # Title
    title = doc.add_paragraph()
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_title = title.add_run("KONSEP ROSTER KARAKTER BARU\n(6 EXPERT & 3 MUDAH) — JADWAL-IN!")
    r_title.font.name = 'Calibri'
    r_title.font.size = Pt(20)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(0x3D, 0x26, 0x14)

    p_meta = doc.add_paragraph()
    p_meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_meta = p_meta.add_run("Dokumen Perancangan Sistem & Data Komprehensif (Lengkap 100% Tanpa Potongan)\nTanggal Update: 14 November 2026")
    r_meta.font.size = Pt(10.5)
    r_meta.font.italic = True
    r_meta.font.color.rgb = RGBColor(0x7A, 0x58, 0x3A)

    doc.add_paragraph()

    # 1. Ringkasan & Struktur ID
    h1 = doc.add_heading(level=1)
    r_h1 = h1.add_run("1. Ringkasan & Struktur ID Karakter Baru")
    r_h1.font.color.rgb = RGBColor(0x3D, 0x26, 0x14)

    doc.add_paragraph(
        "Karakter baru ini tidak menimpa karakter lama, melainkan berdiri sebagai karakter tersendiri dengan kurva gameplay baru. "
        "Karakter Mahir (CHR-16 s.d. CHR-21) memiliki mekanik interaktif khusus di meja belajar, sedangkan Karakter Santai/Mudah (CHR-22 s.d. CHR-24) "
        "disederhanakan tanpa mekanik crash/penalti rumit serta memiliki beban tugas lebih ringkas (11–14 tugas seperti karakter reguler)."
    )

    t1_data = [
        ["ID", "Nama Karakter (UI)", "Fakultas / Jurusan", "Tipe", "Kesulitan", "Gimmick Utama"],
        ["CHR-16", "Raden (Mahir)", "FIKOM / Humas", "Expert", "⭐⭐⭐", "Ponsel WA, 5 Companion Trust, Dilema Sosial"],
        ["CHR-17", "Nirmala (Mahir)", "FIB / Sastra", "Expert", "⭐⭐⭐⭐⭐", "27 Kombinasi Rima, Skip Pagi, Babak Tengah Malam"],
        ["CHR-18", "Celyn (Mahir)", "FSRD / DKV", "Expert", "⭐⭐⭐⭐⭐", "Kanvas 3 Pigmen Warna, Ambang 150%, Revisi Dosen"],
        ["CHR-19", "Fabian (Mahir)", "FEB / Manajemen", "Expert", "⭐⭐⭐⭐", "Bursa Kas & Joki Legal, Utang Modal Waktu"],
        ["CHR-20", "Divan (Mahir)", "FKIP / B. Inggris", "Expert", "⭐⭐⭐⭐", "Universal Understanding 1.200, 4 Cabang PPL"],
        ["CHR-21", "Sheva (Mahir)", "FMIPA / Informatika", "Expert", "⭐⭐⭐⭐", "Compile Buffer Dual-Card, Overheat RAM"],
        ["CHR-22", "Bhumi (Santai)", "FPsi / Psikologi", "Easy", "⭐", "Auto Konversi Stres ke Energi/Joy, Anti-Burnout"],
        ["CHR-23", "Rasheed (Santai)", "FTI / Robotika", "Easy", "⭐", "3 Slot Meja, Bot AI Cicil Progres Tanpa Bug"],
        ["CHR-24", "Nindya (Santai)", "FTSP / Arsitektur", "Easy", "⭐⭐", "Asistensi Auto-ACC 100%, Checkpoint Progres"],
    ]

    table1 = doc.add_table(rows=len(t1_data), cols=len(t1_data[0]))
    table1.alignment = WD_TABLE_ALIGNMENT.CENTER
    for r_idx, row in enumerate(t1_data):
        for c_idx, val in enumerate(row):
            cell = table1.cell(r_idx, c_idx)
            cell.text = val
            p = cell.paragraphs[0]
            p.runs[0].font.name = 'Calibri'
            p.runs[0].font.size = Pt(9.5)
            if r_idx == 0:
                p.runs[0].font.bold = True
                p.runs[0].font.color.rgb = RGBColor(0x3D, 0x26, 0x14)
                set_cell_background(cell, "F5EFE6")
            else:
                if "CHR-22" in row[0] or "CHR-23" in row[0] or "CHR-24" in row[0]:
                    set_cell_background(cell, "F4FBF4")
                else:
                    set_cell_background(cell, "FFFBF7")

    doc.add_paragraph()

    # 2. Rincian 6 Karakter Mahir
    h2 = doc.add_heading(level=1)
    r_h2 = h2.add_run("2. Rincian 6 Karakter Varian Mahir (CHR-16 s.d. CHR-21)")
    r_h2.font.color.rgb = RGBColor(0x3D, 0x26, 0x14)

    # 1. Raden (Mahir)
    doc.add_heading("1. Raden (Mahir) — CHR-16", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FIKOM — S1 Hubungan Masyarakat (MBTI: ENFJ | SKS: 20)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 9 | Joy: 8 | Stres: 0\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Just a Lovely Guy\n")
    p.add_run("• Mekanik Khusus: 1 Companion Terpilih & Sistem Ponsel Interaktif\n").bold = True
    p.add_run(
        "- Di awal permainan, Raden dapat memilih 1 dari 5 temannya untuk membantunya selama perkuliahan. Karakter yang dipilih menjadi temannya, "
        "artinya visual novel Raden akan menggunakan rute bersama dengan orang tersebut. Karakter yang dipilih akan bertahan hingga akhir permainan. "
        "Setiap teman akan memberikan efeknya masing-masing untuk mempermudah perkuliahan Raden, namun mereka juga memiliki kebutuhan yang Raden perlu bantu. "
        "Setiap teman akan memiliki variasi dilema tambahan; Raden bisa memilih untuk membantunya ataupun tidak. Membantu teman akan meningkatkan tingkat kepercayaan (Trust) "
        "temannya kepada Raden, sedangkan menolak permintaan akan menurunkan tingkat kepercayaan temannya. Raden memulai tingkat kepercayaannya dengan temannya sebesar 10%. "
        "Apabila tingkat kepercayaan menyentuh minus, maka temannya akan pergi. Di perpindahan chapter berikutnya (kalau masih ada), Raden dapat memilih teman lagi dan melakukan siklusnya seperti sebelumnya. "
        "Semakin tinggi kepercayaan temannya kepadanya, semakin tinggi efektivitas kemampuan mereka.\n\n"
        "- Teman Companion & Efek Khususnya:\n"
        "  1) Nirmala: Setiap memasuki babak malam, +1 Energi Raden (butuh 15% kepercayaan untuk meningkatkannya +1 Energi lagi, kelipatan). "
        "Progres Raden mendapatkan boost bonus sebesar 10%. Akan banyak muncul permintaan di pagi dan sore hari.\n"
        "  2) Divan: Pemahaman Raden mendapatkan boost bonus sebesar 15%, dapat meningkat sesuai kepercayaan. "
        "Divan akan membantu Raden mengerjakan tugas; Divan memiliki persentase 20% (terjadi kapan pun bagaimanapun seperti AI Rasheed) memberikan pemahaman dan progres acak ke tugas Raden. "
        "Tingkat persentase Divan membantu serta jumlah pemahaman dan progresnya meningkat dari kepercayaannya.\n"
        "  3) Fabian: Raden dapat menggunakan kartu Side Hustle Fabian langsung ada di tangannya. Secara permanen ukuran tangannya menjadi 4 kartu. "
        "Joy Raden lebih mudah didapatkan (+1 Joy tambahan setiap memasuki babak pagi/berganti siklus, butuh 10% kepercayaan untuk meningkatkannya +1 Joy lagi, kelipatan). "
        "Semakin tinggi Trust, semakin tinggi kemungkinan Raden mendapatkan efek joki dari kartu Side Hustle Fabian.\n"
        "  4) Bhumi: Bhumi membantu Raden mengontrol stres, joy, dan energinya. Meningkatkan kemungkinan mendapatkan event positif setiap siang dan sore.\n"
        "  5) Nindya: Semakin tinggi beban mental Raden, semakin kuat dirinya. Meningkatkan Trust Nindya meningkatkan efektivitas efek penguatan diri ini.\n\n"
        "- Mekanik Ponsel WhatsApp:\n"
        "  * Selain buff dari teman, Raden memiliki mekanik baru yaitu ponsel. Dia memiliki pop-up yang dapat terus ia buka sepanjang game yaitu ponsel. "
        "Sesekali, ke-5 teman acaknya itu dapat mengirim pesan ke Raden, dan Raden dapat membalasnya. Bukan pemain mengetik, melainkan Raden sudah memiliki pilihan jawabannya; "
        "pemain dapat memilihnya bebas dan setiap jawaban Raden akan memengaruhi hubungannya dengan temannya.\n"
        "  * Pesan dapat diterima Raden secara acak di awal babak. Membalas chat normal gratis, namun jika teman meminta bantuan tindakan fisik (seperti menemani atau antar barang), "
        "membalasnya memakan 1 Energi. Raden tidak harus langsung menjawab teman itu (no hurry), namun semakin lama Raden tidak menjawab bisa berakibat fatal (ghosting).\n"
        "  * Apabila Raden menjawab dengan baik, hubungannya meningkat dan Raden mendapatkan efek positif ringan (misal +1 Energi babak berikutnya, bukan buff berkelanjutan). "
        "Kalau hubungannya memburuk, sebaliknya dapat berupa efek negatif; semakin buruk hubungannya, makin buruk efek negatifnya (seperti kartu Raden exhaust sementara, "
        "meningkatkan istirahat negatif, atau menurunkan progres tugas).\n"
        "  * Raden tidak dapat langsung mengetahui respon temannya itu; dia baru mengetahuinya dari respon temannya apakah dia fucked up atau tidak.\n"
        "  * Di dalam ponsel bentuknya seperti WhatsApp: ada list obrolan, avatar Raden di kanan dan teman terkait di kiri. Terdapat baris chat di tengah yaitu 'Status' "
        "yang menyampaikan efek yang Raden dapatkan. Raden tetap mendapat jawaban balasan dari temannya seperti chat biasa.\n"
        "  * Raden bisa mendapatkan chat di sepanjang game tanpa batas; dia harus menjaga hubungannya dengan teman-temannya. "
        "Raden dapat melihat hubungannya dengan melihat indikator garis pink yang melingkari avatar temannya di list chat HP.\n"
        "  * Teman yang menjadi companion Raden di game, Trust-nya akan memengaruhi hubungannya di ponsel, begitupun sebaliknya.\n"
        "  * Teman yang putus hubungan dengan Raden akan memblokir nomor Raden: mereka di ponselnya menjadi abu-abu, muncul notifikasi '... telah memblokir Anda', "
        "dan Raden tidak dapat menghubungi mereka lagi. Setiap karakter yang memblokir Raden akan memberikan efek negatif permanen yang tidak bisa dihilangkan.\n\n"
        "- Hubungan Canon Raden dan Teman-temannya:\n"
        "  * Nirmala: Nirmala adalah pacar Raden. Nirmala yang suka begadang kadang minta Raden ikut begadang juga, mereka suka jalan bareng, dan Nirmala suka minta ditemani.\n"
        "  * Divan: Teman kampus Raden yang sudah kenal lumayan lama. Divan suka membantu tugas Raden, dan Raden juga suka menemani Divan pergi ke mana-mana.\n"
        "  * Fabian: Teman kampus Raden, sering bertemu di acara organisasi.\n"
        "  * Bhumi: Satu komunitas dengan Raden, sering deep-talk bersama Raden.\n"
        "  * Nindya: Teman lama Raden. Raden kagum kepadanya karena Nindya sangat tabah dan kuat menghadapi masalahnya. Raden adalah salah satu orang yang sangat dipercaya Nindya untuk bercerita soal masalahnya.\n\n"
        "- Tantangan Negatif Raden Mahir (Social Burnout & Dilema Panitia):\n"
        "  * Raden lebih rentan stres dan kehabisan energi karena banyaknya urusan sosial dan kepanitiaan yang harus ia pikirkan.\n"
        "  * Jika ada pesan mendesak dari teman atau panitia yang belum dibalas saat pergantian hari ke babak Pagi, Raden terkena Sleep Debt (+1 Stres otomatis karena overthinking obrolan yang menggantung)."
    )

    # 2. Nirmala (Mahir)
    doc.add_heading("2. Nirmala (Mahir) — CHR-17", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FIB — S1 Sastra Indonesia (MBTI: INFP | SKS: 21)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 7 | Joy: 5 | Stres: 1\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Pitch Dark Poet\n")
    p.add_run("• Mekanik Khusus: 3 Kategori Nada, 27 Pola Rima, & Babak Tengah Malam\n").bold = True
    p.add_run(
        "- Tiap kartu terbagi 3 nada:\n"
        "  * Nada Sunyi (A): Efek fokus & perolehan poin pemahaman materi.\n"
        "  * Nada Alir (B): Efek pemulihan stat, energi, dan joy batin.\n"
        "  * Nada Gelegar (C): Efek pengerjaan progres tugas besar.\n\n"
        "- Memainkan 3 kartu berurutan sesuai pola rima akan memicu salah satu dari 27 variasi pola rima dengan efeknya masing-masing.\n"
        "- Memainkan rima yang berbeda selama 2x (tidak harus 1 berurutan) memperpanjang malam berikutnya: "
        "Nirmala dapat memainkan 3 kartu/tindakan dalam satu babak Malam tanpa memajukan waktu babak.\n"
        "- Nirmala tidak memiliki babak Pagi; dia akan selalu melewatinya (1 hari hanya 3 babak: Siang, Sore, Malam, secara sistem memang dilewati). "
        "Seluruh jadwal kuliah Pagi resmi dialihkan atau dianggap hadir mandiri agar tidak terkena penalti presensi/bolos.\n"
        "- Nirmala tidak bisa mendapatkan istirahat 'Nongkrong Kemaleman'.\n"
        "- Di babak Siang dan Sore, Nirmala hanya punya 2 kartu di tangan. Di babak Malam, Nirmala menarik 5 kartu.\n"
        "- Pasif Trait 'Poet': Setiap malam efek yang dia terima menjadi 2x lipat, baik efek negatif ataupun positif.\n"
        "- Tantangan Negatif (Kabut Putih Stres): Apabila Stres Nirmala berada di 9 atau 10, semua kartu di tangannya akan ditutupi kabut putih samar. "
        "Di deskripsi penjelasan hanya menunjukkan cost energinya saja, sisanya menjadi tanda tanya (?). Teks di kartu menjadi ?, "
        "yang tetap normal hanya nama kartu dan gambar kartu tetap terlihat normal."
    )

    # Tabel 27 Pola Rima Nirmala
    doc.add_heading("Tabel Lengkap 27 Pola Rima Nada Nirmala (Pitch Dark Poet)", level=3)
    p_rima_intro = doc.add_paragraph("Berikut adalah rincian efek konkret dari seluruh 27 kombinasi rima 3-kartu (A = Sunyi/Pemahaman, B = Alir/Stat, C = Gelegar/Progres):")

    rima_data = [
        ["No", "Pola Rima", "Kategori Pola", "Efek Khusus & Stat Payout"],
        ["1", "A - A - A", "Monolog Sunyi Murni", "+35 Pemahaman universal/matkul aktif, -2 Stres, dan kartu pemahaman berikutnya berbiaya 0 Energi."],
        ["2", "A - A - B", "Refleksi Fajar Redup", "+20 Pemahaman, +2 Joy, dan memulihkan +1 Energi seketika."],
        ["3", "A - A - C", "Inspirasi Mendadak", "+20 Pemahaman, +15 Progres pada tugas di meja, dan menghapus 1 beban debuff."],
        ["4", "A - B - A", "Siklus Pantun Klasik", "+25 Pemahaman, +2 Joy, dan menarik (draw) 1 kartu tambahan ke tangan."],
        ["5", "A - C - A", "Metrum Pemecah Kebuntuan", "+20 Pemahaman, +15 Progres, dan -2 Stres seketika."],
        ["6", "A - C - B", "Irama Sonata Seimbang", "+15 Pemahaman, +15 Progres, +2 Joy, dan +1 Energi (pemulihan merata)."],
        ["7", "A - C - C", "Klimaks Bait Penutup", "+15 Pemahaman, +30 Progres tugas seketika, namun menambah +1 Stres."],
        ["8", "A - B - B", "Elegi Hening Menenangkan", "+15 Pemahaman, +3 Joy, dan menghapus 2 Stres secara permanen babak ini."],
        ["9", "A - B - C", "Rima Tangga Sempurna", "Trifecta Sastra: +15 Pemahaman, +2 Joy, +20 Progres, dan babak ini bebas biaya Energi."],
        ["10", "B - A - A", "Mata Air Pengetahuan", "+2 Energi, +20 Pemahaman, dan menaikkan batas maksimal energi babak depan +1."],
        ["11", "B - A - B", "Distikon Harmoni Batin", "+3 Joy, +15 Pemahaman, dan memulihkan penuh kondisi lelah mental."],
        ["12", "B - A - C", "Langkah Puitis Teratur", "+2 Energi, +15 Pemahaman, dan +15 Progres pada tugas terkecil."],
        ["13", "B - B - A", "Meditasi Panjang Malam", "+4 Joy, +15 Pemahaman, dan menurunkan risiko burnout streak."],
        ["14", "B - B - B", "Aliran Jiwa Katarsis", "Pemulihan Total: +3 Energi, +4 Joy, dan Stres langsung disetel kembali ke 0."],
        ["15", "B - B - C", "Energi Memuncak", "+2 Energi, +2 Joy, dan +25 Progres pada tugas aktif di meja."],
        ["16", "B - C - A", "Resonansi Dinamis", "+15 Progres, +15 Pemahaman, dan +2 Joy."],
        ["17", "B - C - B", "Balada Istirahat Nyaman", "+2 Energi, +20 Progres, dan -2 Stres."],
        ["18", "B - C - C", "Pukulan Ritme Cepat", "+2 Energi, +35 Progres, namun biaya kartu di babak berikutnya naik +1 Energi."],
        ["19", "C - A - A", "Landasan Teori Kokoh", "+20 Progres, +25 Pemahaman, dan mengunci progres agar tidak susut."],
        ["20", "C - A - B", "Ode Perjuangan Tuntas", "+20 Progres, +15 Pemahaman, +2 Joy, dan +1 Energi."],
        ["21", "C - A - C", "Rima Silang Ambisius", "+30 Progres, +15 Pemahaman, dan meredam penalti deadline tugas terdekat."],
        ["22", "C - B - A", "Stanza Pembalik Arah", "+20 Progres, +2 Joy, +15 Pemahaman, dan mengacak ulang sisa kartu tanpa cost."],
        ["23", "C - B - B", "Lari Cepat Tanpa Lelah", "+25 Progres, +3 Joy, dan menghapus seluruh penalti energi babak ini."],
        ["24", "C - B - C", "Detak Jantung Manuskrip", "+35 Progres, +2 Joy, dan menarik 1 kartu bertipe Progres langsung ke tangan."],
        ["25", "C - C - A", "Fondasi Karya Agung", "+35 Progres, +20 Pemahaman, dan memberi proteksi terhadap event buruk."],
        ["26", "C - C - B", "Kebut Semalam Ringan", "+40 Progres tugas seketika dan +2 Joy (menuntaskan tugas dengan kepuasan tinggi)."],
        ["27", "C - C - C", "Badai Progres Gelegar", "Eksplosi Sastra: +50 Progres instan pada tugas di meja, namun memicu +2 Stres & -2 Energi."],
    ]

    table_rima = doc.add_table(rows=len(rima_data), cols=len(rima_data[0]))
    table_rima.alignment = WD_TABLE_ALIGNMENT.CENTER
    for r_idx, row in enumerate(rima_data):
        for c_idx, val in enumerate(row):
            cell = table_rima.cell(r_idx, c_idx)
            cell.text = val
            p = cell.paragraphs[0]
            p.runs[0].font.name = 'Calibri'
            p.runs[0].font.size = Pt(9.5)
            if r_idx == 0:
                p.runs[0].font.bold = True
                p.runs[0].font.color.rgb = RGBColor(0x3D, 0x26, 0x14)
                set_cell_background(cell, "F5EFE6")
            else:
                if row[1] in ["A - A - A", "B - B - B", "C - C - C", "A - B - C"]:
                    set_cell_background(cell, "FEF3C7") # Highlight rima spesial
                elif r_idx % 2 == 1:
                    set_cell_background(cell, "FFFBF7")
                else:
                    set_cell_background(cell, "FFFFFF")

    doc.add_paragraph()

    # 3. Celyn (Mahir)
    doc.add_heading("3. Celyn (Mahir) — CHR-18 [SUSAH]", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FSRD — S1 Desain Komunikasi Visual (MBTI: ISFP | SKS: 22)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 6 | Joy: 9 | Stres: 3\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Gogh?\n")
    p.add_run("• Mekanik Khusus: Kanvas 3 Pigmen Warna, Ambang 150%, & Revisi Dosen\n").bold = True
    p.add_run(
        "1) Kanvas 3 Pigmen Warna Emosi (Merah, Kuning, Biru):\n"
        "   - Setiap tugas di meja memiliki meteran 3 pigmen: Merah (Tekanan/Eksekusi), Kuning (Inspirasi/Joy), dan Biru (Riset/Konsep).\n"
        "   - Kartu teknik menyuntikkan pigmen tertentu ke karya. Tugas hanya bisa dikumpulkan jika ketiga pigmen harmonis (minimal 20% di masing-masing warna).\n\n"
        "2) Ambang Batas Karya 125%–150%:\n"
        "   - Standar Celyn melampaui tugas biasa. Mengumpulkan tugas di atas 125% memberi garansi Nilai A mutlak serta pemulihan batin besar (+4 Joy, -3 Stres).\n\n"
        "3) Tantangan Susah (Revisi Dosen 'Kurang Bernyawa' & Art Block):\n"
        "   - Ujian Revisi 100%: Tugas yang menyentuh 100% tidak bisa langsung diserahkan. Muncul catatan revisi dosen yang menuntut lapisan polesan akhir (Finishing Layer) hingga 125%.\n"
        "   - Robek Sketsa Basi: Tugas aktif di meja belajar yang tidak disentuh/dikerjakan selama 3 babak berturut-turut mengalami susut progres -10% karena Celyn merasa ide visualnya sudah basi.\n"
        "   - Krisis Eksistensial (Art Block): Jika Joy Celyn drop hingga <= 3, seluruh kartu teknik berubah menjadi kartu 'Art Block' yang tidak bisa menambah progres sampai Celyn mengambil rehat relaksasi seni."
    )

    # 4. Fabian (Mahir)
    doc.add_heading("4. Fabian (Mahir) — CHR-19", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FEB — S1 Manajemen Keuangan (MBTI: ENTJ | SKS: 24)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 10 | Joy: 4 | Stres: 1\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Tangled Trades\n")
    p.add_run("• Mekanik Khusus: Dompet Kas Proyek, Bursa Asisten, & Utang Waktu\n").bold = True
    p.add_run(
        "1) Dompet Kas & Dividen Usaha:\n"
        "   - Fabian memiliki saldo Kas (Poin Likuiditas Modal) di HUD yang diperoleh dari menyelesaikan tugas sebelum deadline, hadir kuliah tepat waktu, atau kartu Side Hustle.\n"
        "   - Panel Bursa Taktis di Meja Belajar:\n"
        "     * Sewa Asisten Riset (Outsourcing Legal): Membayar Kas untuk memberikan progres otomatis +10% pada tugas aktif tanpa memakan waktu babak.\n"
        "     * Kopi Konsentrat Premium: Membayar Kas untuk mengisi penuh 10 Energi secara instan.\n"
        "     * Jual Opsi Deadline: Fabian bertaruh menyelesaikan tugas dalam <= 3 babak; jika berhasil, saldo Kas berlipat ganda 2x lipat.\n\n"
        "2) Mekanik Utang Waktu (Leverage):\n"
        "   - Fabian dapat meminjam tenaga darurat (+4 Energi babak ini), namun ia harus membayar cicilan bunga berupa pemotongan 2 pilihan kartu di tangan selama 3 babak berikutnya.\n\n"
        "3) Tantangan Negatif (Audit Tagihan Chapter & Margin Call):\n"
        "   - Pada akhir setiap Chapter (Hari 4, 8, 12), Fabian ditagih biaya operasional bisnis. Jika saldo Kas minus/tidak mencukupi, terjadi Margin Call: Stres melonjak ke angka 9 dan 1 slot tugas di meja disita untuk audit selama 2 hari."
    )

    # 5. Divan (Mahir)
    doc.add_heading("5. Divan (Mahir) — CHR-20", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FKIP — S1 Pendidikan Bahasa Inggris (MBTI: ESFJ | SKS: 21)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 8 | Joy: 7 | Stres: 0\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Mr. Knows It All\n")
    p.add_run("• Mekanik Khusus: LINKED (Universal Understanding & Ujian Praktik Mengajar 4 Cabang)\n").bold = True
    p.add_run(
        "- Divan tidak memiliki poin pemahaman per tugas ataupun mata kuliah; semua mata kuliah miliknya terhubung dalam 1 poin pemahaman (visual laci tetap sama). "
        "Dia memiliki visual tambahan di area tengah atas layar (antara stat dan profil) yaitu pemahaman universalnya. "
        "Kebutuhan skor 100%-nya adalah 1.200, namun Divan dapat melanjutkan hingga 1.500. Kalau pemahamannya 1.500, semua mata kuliah dia dijamin A "
        "(selama semua tugasnya kelar; kalau ada yang tidak kelar, mata kuliah spesifik itu dinilai sesuai tugasnya).\n"
        "- Karena pemahamannya yang luas ini, pendapatan pemahaman Divan dipotong 30% secara permanen sebagai pasif utamanya ('Know-ed').\n"
        "- Kalau Divan mendapatkan bonus atau pengurangan pemahaman, semuanya langsung masuk dan digabung. Splash pemahaman juga akan digabung ke dalam pemahaman universalnya ini.\n"
        "- Semakin tinggi pemahaman universal Divan, semakin banyak tugas yang akan keluar. Tidak semua tugas Divan membutuhkan pemahaman; beberapa seperti praktik mengajar, "
        "urus birokrasi, dll. hanya butuh progres, tapi tetap tugas wajib. Tugas-tugas ini tidak terikat ke matkul apa pun, tapi untuk membuka tugas-tugas lainnya harus ada tugas tanpa pemahaman yang diselesaikan.\n"
        "- Tugas milik Divan tidak memiliki deadline; semuanya bisa dikerjakan sampai akhir run. Namun semuanya memiliki tahapan dan urutan.\n"
        "- Secara konteks, Divan Mahir berada di semester akhir dan dia harus menyelesaikan praktik mengajarnya (PPL). Sehingga semua tugas miliknya bertujuan untuk menyelesaikan praktik mengajarnya. "
        "Dia akan belajar cara mengajar, belajar mata pelajaran yang akan dia ajar, dan semuanya termasuk ke dalam pemahaman universal itu.\n"
        "- Tugas akhir Divan (praktik mengajarnya itu sendiri) tidak membutuhkan pemahaman, namun untuk membukanya harus setidaknya memenuhi 4 branch tugas:\n"
        "  1. Dokumen Administrasi\n"
        "  2. Mata Pelajaran\n"
        "  3. Cara Mengajar (Pedagogik)\n"
        "  4. Izin Mengajar (Birokrasi & Etika)\n"
        "- Untuk dianggap lulus semester, Divan harus menyelesaikan progres praktiknya itu. Semua tugas wajib harus selesai sebelum Divan dapat melakukan praktik mengajar. "
        "Praktik mengajar baru akan keluar dan dapat dikerjakan saat semua tugas sudah selesai.\n"
        "- Tugas Divan umumnya adalah tugas sedang (secara kebutuhan boleh menyerupai besar). Tugas besar Divan hanyalah tugas terakhir dari branch tugas masing-masing "
        "(misal: Uji akhir metode mengajar, Finalisasi birokrasi dokumen, dll.).\n\n"
        "- Ujian Pop-up Khusus Saat Mengumpulkan 4 Tugas Besar Branch:\n"
        "  * Cabang Dokumen: Saat mau mengumpulkan, Divan akan disuruh memilih tugas mana saja yang berkaitan dengan dokumen itu (memastikan semua dokumen lengkap). "
        "Barulah bisa dikumpulkan; kalau salah kena penalti babak dan progres akan terpotong.\n"
        "  * Cabang Mata Pelajaran: Memiliki sebuah mind-map kosong berbentuk flowchart 3 tingkat (Bab, Sub-bab, Dialog; tingkat teratas adalah Bahasa Inggris). "
        "Pemain menaruh tugas materi secara tepat sesuai hierarki namanya yang jelas (misal Chapter of Grammar, Sub Chapter of Grammar: Dialogue, dst.).\n"
        "  * Cabang Izin Mengajar (Birokrasi & Etika): Menyusun urutan tanda tangan surat pengantar hierarkis secara benar (Dosen Pembimbing -> Kepala Sekolah -> Guru Pamong) "
        "sebelum surat izin dinas terbit.\n"
        "  * Cabang Cara Mengajar (Pedagogik): Simulasi skenario kelas interaktif (memilih tindakan pengajar saat menghadapi siswa pasif atau alokasi waktu habis) "
        "dengan respon edukatif yang tepat demi evaluasi nilai sempurna."
    )

    # 6. Sheva (Mahir)
    doc.add_heading("6. Sheva (Mahir) — CHR-21 [SUSAH]", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FMIPA — S1 Informatika (MBTI: INTJ | SKS: 23)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 8 | Joy: 5 | Stres: 2\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Overengineered Systems\n")
    p.add_run("• Mekanik Khusus: Compile Buffer Dual-Card, Suhu RAM Mental, & Kernel Panic\n").bold = True
    p.add_run(
        "1) Slot Compile Buffer (Eksekusi 2 Kartu Sekaligus):\n"
        "   - Sheva memiliki slot antrean 'Buffer' di mejanya. Pemain bisa menaruh 1 kartu ke dalam buffer, lalu memilih kartu kedua di tangan.\n"
        "   - Menekan tombol 'Compile & Run' akan mengeksekusi kedua kartu secara berurutan dalam 1 babak yang sama!\n"
        "   - Jika kedua kartu menargetkan mata kuliah yang sama, efisiensinya mendapat pengali kombo sebesar 1.6x lipat.\n\n"
        "2) Suhu RAM Mental (Overheat 0–100%):\n"
        "   - Setiap kali kombo 2 kartu dijalankan, beban RAM kognitif Sheva bertambah +25%.\n"
        "   - Jika RAM menyentuh 100%, Sheva mengalami Kernel Panic: kartu di tangan membengkak biaya energinya (+2 Energi) dan tugas macet selama 2 babak sampai Sheva mendinginkan kepalanya lewat istirahat sepi di kamar kos.\n\n"
        "3) Tantangan Negatif (Sensitivitas Interupsi & Context Switching):\n"
        "   - Jika buffer terisi dan terjadi interupsi sosial atau ganti mata kuliah mendadak, kompilasi gagal (Syntax Error): kartu di buffer hangus terbuang ke discard pile dan Stres bertambah +2."
    )

    doc.add_paragraph()

    # 3. Rincian 3 Karakter Santai
    h3 = doc.add_heading(level=1)
    r_h3 = h3.add_run("3. Rincian 3 Karakter Varian Mudah (CHR-22 s.d. CHR-24)")
    r_h3.font.color.rgb = RGBColor(0x3D, 0x26, 0x14)

    doc.add_paragraph(
        "Karakter mudah ini cocok untuk pemain pemula atau non-gamer: tanpa mini-game dadu, tanpa crash Sudoku, dan tanpa risiko gagal asistensi dosen. "
        "Tugas mereka juga lebih sedikit dari karakter expert-nya, hanya sekitar 11–14 tugas saja seperti 6 karakter reguler lain."
    )

    # 1. Bhumi (Santai)
    doc.add_heading("1. Bhumi (Santai/Mudah) — CHR-22", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FPsi — S1 Psikologi (MBTI: INFJ | SKS: 20)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 6 | Joy: 4 | Stres: 0\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Mindfulness\n")
    p.add_run("• Efek Positif:\n").bold = True
    p.add_run(
        "  - Tiap kali Stres naik di atas 3 sekaligus (mendapatkan mulai dari +4 dan seterusnya), Bhumi mengonversi stres berlebih tersebut ke energi dan joy (prioritas ke energi).\n"
        "  - Bhumi maksimal hanya menerima +3 Stres saja dari peristiwa apa pun.\n"
    )
    p.add_run("• Efek Negatif Ringan:\n").bold = True
    p.add_run(
        "  - Sedikit lambat pada tugas skala Besar dan tugas akhir (-20% progres dasar).\n"
        "  - Menerima tugas baru (apa pun skalanya dan jenisnya) langsung mendapatkan +1 Stres saat itu juga.\n"
        "  - Mengurangi Joy yang didapat dari keseluruhan apa pun sebesar -1 (kecuali hasil konversi stres)."
    )

    # 2. Rasheed (Santai)
    doc.add_heading("2. Rasheed (Santai/Mudah) — CHR-23", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FTI — S1 Robotika & Kecerdasan Buatan (MBTI: INTP | SKS: 21)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 9 | Joy: 6 | Stres: 1\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Friendly Companion\n")
    p.add_run("• Efek Positif:\n").bold = True
    p.add_run(
        "  - Rasheed memiliki 3 tugas di meja seperti umumnya (tidak lagi terbatas 2 tugas).\n"
        "  - Bot asisten AI akan membantu Rasheed mengerjakan tugas secara otomatis, namun hanya memberikan progres saja, dimulai dari +1 progres tiap babak. Semakin tinggi pemahaman Rasheed di mata kuliah itu, semakin tinggi progres yang diberikan AI.\n"
    )
    p.add_run("• Efek Negatif Ringan:\n").bold = True
    p.add_run(
        "  - Perolehan Pemahaman berkurang (-30%) karena mengandalkan bot.\n"
        "  - Lebih sensitif terhadap tugas: setiap Beban Mental yang didapat dari tugas ditambah +1."
    )

    # 3. Nindya (Santai)
    doc.add_heading("3. Nindya (Santai/Mudah) — CHR-24", level=2)
    p = doc.add_paragraph()
    p.add_run("• Fakultas / Jurusan: ").bold = True
    p.add_run("FTSP — S1 Arsitektur (MBTI: ESTJ | SKS: 21)\n")
    p.add_run("• Vitalitas Awal: ").bold = True
    p.add_run("Energi: 9 | Joy: 6 | Stres: 3\n")
    p.add_run("• Nama Trait: ").bold = True
    p.add_run("Resilient Builder\n")
    p.add_run("• Efek Positif:\n").bold = True
    p.add_run(
        "  - Mengumpulkan tugas apa pun memulihkan +1 Energi instan saat itu juga.\n"
        "  - Semakin banyak tugas yang belum dikumpulkan (menjumlahkan total unit tugas di laci termasuk yang ada di meja aktif), sebanyak jumlah tersebut menjadi progres tambahan.\n"
    )
    p.add_run("• Efek Negatif Ringan:\n").bold = True
    p.add_run(
        "  - Jika ada kurang dari 2 tugas aktif di meja bersamaan, biaya kartu teknik naik +2 Energi (terbiasa dengan tekanan).\n"
        "  - Karena ada asistensi, setiap tugas sedang dan besar Nindya dibatasi di 50% dan 75% (akan berhenti di kedua persentase itu), namun tidak melalui pop-up penolakan biasa; Nindya dapat langsung lanjut mengerjakannya di babak berikutnya seperti biasa (selalu ACC 100%). Untuk tugas akhir dibatasi di 25%, 50%, 75%, dan 90%.\n"
        "  - Lebih rentan stres: apabila ada tugas yang progresnya di bawah 50%, meningkatkan kemungkinan Nindya mendapatkan kartu/efek istirahat negatif."
    )

    doc.add_paragraph()

    p_footer = doc.add_paragraph()
    r_foot = p_footer.add_run(
        "---\nDokumen ini telah mencakup seluruh teks verbatim aslimu tanpa ada yang dipotong, ditambah pelengkap tabel 27 variasi rima nada Nirmala, "
        "draf lengkap Celyn, Fabian, Sheva, dan 2 cabang Divan. Seluruh Nama Trait asli terkunci 100%."
    )
    r_foot.font.size = Pt(9.5)
    r_foot.font.italic = True
    r_foot.font.color.rgb = RGBColor(0x7A, 0x58, 0x3A)

    doc.save("D:/download/Konsep_Karakter_Baru.docx")
    doc.save("d:/JadwalIn/docs/Konsep_Karakter_Baru.docx")
    print("Complete DOCX successfully created at D:/download/Konsep_Karakter_Baru.docx")

if __name__ == "__main__":
    create_complete_document()
