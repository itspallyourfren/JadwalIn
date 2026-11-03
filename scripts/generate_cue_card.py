import docx
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import qn, nsdecls

def build_cue_card():
    doc = docx.Document()
    
    # Section setup: A5 Landscape
    sec = doc.sections[0]
    sec.page_width = Pt(595.35)
    sec.page_height = Pt(419.6)
    sec.top_margin = Pt(28.35)
    sec.bottom_margin = Pt(28.35)
    sec.left_margin = Pt(28.35)
    sec.right_margin = Pt(28.35)
    
    # Styles helper
    def set_font(run, name='Calibri', size=10, bold=False, italic=False, color_rgb=None):
        run.font.name = name
        run.font.size = Pt(size)
        run.bold = bold
        run.italic = italic
        if color_rgb:
            run.font.color.rgb = color_rgb

    def set_cell_shd(cell, hex_color):
        tcPr = cell._tc.get_or_add_tcPr()
        for child in list(tcPr):
            if child.tag.endswith('shd'):
                tcPr.remove(child)
        shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
        tcPr.append(shd)

    def set_cell_padding(cell, top=60, bottom=60, left=120, right=120):
        tcPr = cell._tc.get_or_add_tcPr()
        tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}>'
                          f'<w:top w:w="{top}" w:type="dxa"/>'
                          f'<w:bottom w:w="{bottom}" w:type="dxa"/>'
                          f'<w:left w:w="{left}" w:type="dxa"/>'
                          f'<w:right w:w="{right}" w:type="dxa"/>'
                          f'</w:tcMar>')
        tcPr.append(tcMar)

    def set_tbl_borders(table, hex_color="B0C4DE"):
        tblPr = table._tbl.tblPr
        tblBorders = parse_xml(
            f'<w:tblBorders {nsdecls("w")}>'
            f'<w:top w:val="single" w:sz="6" w:space="0" w:color="{hex_color}"/>'
            f'<w:bottom w:val="single" w:sz="6" w:space="0" w:color="{hex_color}"/>'
            f'<w:left w:val="single" w:sz="6" w:space="0" w:color="{hex_color}"/>'
            f'<w:right w:val="single" w:sz="6" w:space="0" w:color="{hex_color}"/>'
            f'<w:insideH w:val="single" w:sz="4" w:space="0" w:color="{hex_color}"/>'
            f'<w:insideV w:val="none"/>'
            f'</w:tblBorders>'
        )
        tblPr.append(tblBorders)

    # ----------------------------------------------------
    # COVER CARD
    # ----------------------------------------------------
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(4)
    p_title.paragraph_format.space_after = Pt(2)
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p_title.add_run("CUE CARD FINAL (DUO MC)")
    set_font(r, name='Aptos Display', size=22, bold=True, color_rgb=RGBColor(0x17, 0x36, 0x5D))

    p_sub = doc.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(2)
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p_sub.add_run("REVALINA (RERE) & DZIKRA")
    set_font(r, name='Aptos Display', size=14, bold=True, color_rgb=RGBColor(0xC0, 0x00, 0x6F))

    p_ev = doc.add_paragraph()
    p_ev.paragraph_format.space_before = Pt(0)
    p_ev.paragraph_format.space_after = Pt(3)
    p_ev.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p_ev.add_run("PELATIHAN PENCEGAHAN PROKRASTINASI AKADEMIK MELALUI METODE GAMIFIKASI\nPROGRAM JADWAL-IN!")
    set_font(r, name='Aptos Display', size=10, bold=True, color_rgb=RGBColor(0x2F, 0x55, 0x97))

    # Cover Table
    tbl_cover = doc.add_table(rows=5, cols=2)
    tbl_cover.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_tbl_borders(tbl_cover, "17365D")
    
    cover_data = [
        ("Petugas MC", "Dzikra Sholahudin & Revalina Nurhaliza (Rere) — Duo Host Interaktif"),
        ("Durasi & Format", "90 Menit Tatap Muka | Non-Formal, Hype, Fun, Relatable (Tanpa Gua-Elu)"),
        ("Lokasi Acara", "Kelas (2), Lantai 9, Gedung Perpusinfo FIP UPI"),
        ("Tim Pelaksana", "Tsaniah & Chynta (Pemateri), Fath (Fasilitator Diskusi), Avriza & Seluruh Tim"),
        ("Konsep Game", "2 Run Simulasi Digital Jadwal-In! (Run 1 Baseline -> Debriefing In-Game -> Run 2 Mastery)")
    ]
    
    for i, (k, v) in enumerate(cover_data):
        row = tbl_cover.rows[i]
        c0, c1 = row.cells[0], row.cells[1]
        c0.width = Pt(130)
        c1.width = Pt(400)
        set_cell_padding(c0, top=40, bottom=40, left=100, right=100)
        set_cell_padding(c1, top=40, bottom=40, left=100, right=100)
        set_cell_shd(c0, "17365D")
        set_cell_shd(c1, "F3F6FA" if i % 2 == 0 else "FFFFFF")
        
        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_before = Pt(0)
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(k)
        set_font(r0, name='Calibri', size=9, bold=True, color_rgb=RGBColor(0xFF, 0xFF, 0xFF))
        
        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_before = Pt(0)
        p1.paragraph_format.space_after = Pt(0)
        r1 = p1.add_run(v)
        set_font(r1, name='Calibri', size=9, bold=(i==0 or i==4), color_rgb=RGBColor(0x17, 0x36, 0x5D) if (i==0 or i==4) else RGBColor(0x33, 0x33, 0x33))

    p_note = doc.add_paragraph()
    p_note.paragraph_format.space_before = Pt(4)
    p_note.paragraph_format.space_after = Pt(0)
    p_note.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_n = p_note.add_run("Panduan Bicara Duo Host, Transisi Energi, Ice Breaking Polling, & Pengondisian Peserta 90 Menit")
    set_font(r_n, name='Calibri', size=8.5, italic=True, color_rgb=RGBColor(0x64, 0x6E, 0x78))

    doc.add_page_break()

    # ----------------------------------------------------
    # Helper to add standard Cue Card page
    # ----------------------------------------------------
    def add_cue_card_page(card_num, agenda_title, timing, objective, dialog_rows):
        # Header Box / Paragraph
        p_hdr = doc.add_paragraph()
        p_hdr.paragraph_format.space_before = Pt(0)
        p_hdr.paragraph_format.space_after = Pt(1)
        r_num = p_hdr.add_run(f"KARTU {card_num} | {agenda_title.upper()} ")
        set_font(r_num, name='Aptos Display', size=11, bold=True, color_rgb=RGBColor(0x17, 0x36, 0x5D))
        r_time = p_hdr.add_run(f"[{timing}]")
        set_font(r_time, name='Aptos Display', size=10, bold=True, color_rgb=RGBColor(0xC0, 0x00, 0x6F))
        
        p_obj = doc.add_paragraph()
        p_obj.paragraph_format.space_before = Pt(0)
        p_obj.paragraph_format.space_after = Pt(3)
        r_obj = p_obj.add_run(f"Fokus Aksi: {objective}")
        set_font(r_obj, name='Calibri', size=8.5, italic=True, color_rgb=RGBColor(0x64, 0x6E, 0x78))
        
        # Table of Dialog
        table = doc.add_table(rows=len(dialog_rows), cols=1)
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        set_tbl_borders(table, "B0C4DE")
        
        for idx, (speaker, cue_instruction, speech_text) in enumerate(dialog_rows):
            cell = table.rows[idx].cells[0]
            cell.width = Pt(538)
            set_cell_padding(cell, top=35, bottom=35, left=100, right=100)
            
            # Speaker color logic
            if "DZIKRA" in speaker and "RERE" in speaker:
                shd_color = "FBD4B4" # Soft Peach (Barengan)
                tag_color = RGBColor(0xB2, 0x59, 0x00)
            elif "DZIKRA" in speaker:
                shd_color = "D6E3BC" # Soft Sage Green
                tag_color = RGBColor(0x38, 0x57, 0x23)
            elif "RERE" in speaker:
                shd_color = "CCC0D9" # Soft Lavender Purple
                tag_color = RGBColor(0x5F, 0x37, 0x8A)
            else:
                shd_color = "DBE5F1" # Soft Blue
                tag_color = RGBColor(0x17, 0x36, 0x5D)
                
            set_cell_shd(cell, shd_color)
            
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(0)
            p.paragraph_format.space_after = Pt(1)
            p.paragraph_format.line_spacing = 1.15
            
            # Speaker badge & cue
            r_spk = p.add_run(f"[{speaker}] ")
            set_font(r_spk, name='Calibri', size=9.5, bold=True, color_rgb=tag_color)
            
            if cue_instruction:
                r_cue = p.add_run(f"({cue_instruction}) ")
                set_font(r_cue, name='Calibri', size=8.5, italic=True, color_rgb=RGBColor(0x40, 0x40, 0x40))
            
            # Dialogue
            r_txt = p.add_run(speech_text)
            set_font(r_txt, name='Calibri', size=9.5, color_rgb=RGBColor(0x11, 0x11, 0x11))

        if card_num < 8:
            doc.add_page_break()

    # ----------------------------------------------------
    # CARDS DATA
    # ----------------------------------------------------
    
    # CARD 1: AGENDA 1 (Menit 00-05)
    card1_dialog = [
        ("DZIKRA", "Menyapa lantang, senyum lebar & penuh energi",
         "Halo semuanya! Selamat pagi/siang rekan-rekan mahasiswa FIP UPI yang luar biasa!"),
        ("RERE", "Menyambut ceria, melambaikan tangan ke peserta",
         "Selamat pagi/siang semuanya! Senang banget bisa bertatap muka langsung sama teman-teman hari ini! Gimana kabarnya? Masih pada aman atau kepalanya udah mulai ngebul mikirin tugas kuliah nih?"),
        ("DZIKRA", "Playful, menunjuk tatapan peserta",
         "Kelihatan dari tatapannya ya, Re... Ada yang senyumnya manis, tapi di kepalanya lagi muter deadline tugas yang bejibun! Kenalin semuanya, aku Dzikra!"),
        ("RERE", "Ramah & antusias",
         "Dan aku Rere! Selama 90 menit ke depan, kita berdua bakal nemenin teman-teman semua di pelatihan yang dijamin seru, asik, dan nggak bakal bikin ngantuk!"),
        ("DZIKRA", "Bangga & tegas",
         "Selamat datang di Pelatihan Pencegahan Prokrastinasi Akademik melalui Metode Gamifikasi pada Mahasiswa—dengan program andalan kita: Jadwal-In!"),
        ("RERE", "Mengajak interaksi, mulai Ice Breaking",
         "Sebelum melangkah lebih jauh, kita pengen uji kejujuran dulu nih lewat polling kilat: 'Pernah Nggak Sih...' Yang merasa relate banget, wajib angkat tangan setinggi-tingginya ya!"),
        ("DZIKRA", "Skenario 1, ekspresi komikal relate",
         "Pertanyaan pertama: Siapa di sini yang niat awalnya buka laptop jam 7 malam mau ngetik makalah, tapi pas laptop kebuka, tangannya malah otomatis buka TikTok, Instagram, atau YouTube... Tau-tau pas sadar udah jam 11 malam dan layarnya masih kosong melompong? Angkat tangan!"),
        ("RERE", "Tertawa bersama audiens, lempar skenario 2",
         "Wah, hampir seisi kelas angkat tangan ya! Sekarang pertanyaan kedua: Siapa yang kalau dikasih tugas sama dosen tenggatnya masih dua minggu lagi, otaknya langsung bilang: 'Santai, masih dua minggu lagi kok...' Tapi pas H-1 jam sebelum link ditutup, baru ngetik kesurupan sambil keringat dingin dan berdoa wifi lancar? Siapa yang sering?"),
        ("DZIKRA & RERE", "Kompak tertawa & meyakinkan peserta",
         "Ternyata kita semua satu server ya! Tenang teman-teman, kalian nggak sendirian, dan hari ini kita bakal beresin kebiasaan menunda itu bareng-bareng!")
    ]
    add_cue_card_page(1, "Agenda 1: Pembukaan & Ice Breaking Polling", "Menit 00–05 (5')", 
                      "Sapaan Hype, Kenalan Duo MC & Polling Interaktif Relate Mahasiswa 'Pernah Nggak Sih...'", card1_dialog)

    # CARD 2: AGENDA 2 (Menit 05-10)
    card2_dialog = [
        ("RERE", "Transisi dari ice breaking ke konsep pelatihan",
         "Nah, kebiasaan menunda-nunda tadi itu yang sering kita sebut sebagai prokrastinasi akademik. Dan kabar baiknya, hari ini kita nggak akan dengerin ceramah panjang ngebosenin yang bikin ngantuk!"),
        ("DZIKRA", "Menjelaskan konsep game Jadwal-In!",
         "Bener banget! Hari ini kita bakal belajar cara menaklukkan tugas lewat simulasi game RPG interaktif: Jadwal-In! Di game ini nanti teman-teman bakal merasakan langsung gimana serunya mengatur energi, menjaga joy, menghindari stres jebol, dan menyelesaikan tugas kuliah di meja belajar virtual!"),
        ("RERE", "Mengarahkan ke Pre-Test",
         "Tapi, sebelum kita mulai bertualang di dalam game dan menyimak materi dari rekan kita, kita perlu tahu dulu nih potret awal kebiasaan belajar teman-teman lewat Pre-Test Singkat."),
        ("DZIKRA", "Mengarahkan pandangan ke layar proyektor / link",
         "Silakan teman-teman keluarkan HP masing-masing, lalu scan QR Code yang ada di layar proyektor atau klik tautan yang sudah dibagikan panitia di grup WhatsApp. Di situ ada 15 butir pernyataan singkat dari instrumen MAPS-15."),
        ("RERE", "Menenangkan peserta agar mengisi jujur",
         "Isinya santai aja ya teman-teman, pilih jawaban yang paling jujur menggambarkan kebiasaan sehari-hari kalian. Nggak ada jawaban salah, dan ini sama sekali nggak memengaruhi nilai akademik kalian di kampus kok!"),
        ("DZIKRA", "Antisipasi kendala teknis",
         "Kita beri waktu sekitar 3 sampai 4 menit ya. Kalau ada yang terkendala link atau sinyal internetnya ngadat, langsung angkat tangan aja, tim fasilitator kami siap langsung meluncur ke meja kalian!"),
        ("DZIKRA & RERE", "Memantau ruangan & memastikan pengisian",
         "(MC berkeliling pandangan memastikan peserta mulai membuka link, berkoordinasi dengan fasilitator yang berjaga di barisan peserta)")
    ]
    add_cue_card_page(2, "Agenda 2: Pengantar Jadwal-In! & Pre-Test", "Menit 05–10 (5')",
                      "Orientasi Singkat Game Simulasi & Arahan Teknis Pengisian Pre-Test MAPS-15 via HP", card2_dialog)

    # CARD 3: AGENDA 3 (Menit 10-12)
    card3_dialog = [
        ("RERE", "Mengecek status submit peserta",
         "Oke teman-teman semua, apakah form pre-test-nya sudah berhasil di-submit semuanya? Ada yang masih proses submit? Aman ya? Mantap!"),
        ("DZIKRA", "Membangun jembatan ke sesi pematerian",
         "Luar biasa gerak cepatnya! Nah, setelah kita tahu potret awal kebiasaan kita, sekarang kita bakal masuk ke sesi pematerian yang bakal ngebongkar rahasia: Kenapa sih otak kita suka banget menunda tugas? Apakah emang kita yang mageran, atau sebenarnya ada emosi tertentu yang lagi kita hindari?"),
        ("RERE", "Menyambut pemateri dengan antusias",
         "Biar nggak makin penasaran, materi yang sangat daging ini bakal dibawakan langsung oleh dua rekan kita yang luar biasa. Langsung saja kita sambut pemateri hebat kita hari ini: Tsaniah dan Chynta! Beri tepuk tangan yang paling meriah semuanya!"),
        ("DZIKRA & RERE", "Mundur teratur memberi panggung",
         "(MC memimpin tepuk tangan gemuruh, mundur ke sisi panggung, dan menyerahkan kendali panggung sepenuhnya kepada Tsaniah & Chynta selama 10–12 menit pematerian regulasi diri & 3 dimensi MAPS-15)")
    ]
    add_cue_card_page(3, "Agenda 3: Transisi & Sambut Pemateri", "Menit 10–12 (2')",
                      "Pengecekan Submit Pre-Test & Sambutan Penuh Hype untuk Pemateri (Tsaniah & Chynta)", card3_dialog)

    # CARD 4: AGENDA 4 (Menit 20-25)
    card4_dialog = [
        ("DZIKRA", "Masuk panggung penuh semangat, tepuk tangan",
         "Wih, keren banget ya pemaparan materi dari Tsaniah dan Chynta tadi! Sekarang kita jadi paham kalau menunda tugas itu bukan cuma soal malas, tapi soal regulasi emosi! Beri tepuk tangan sekali lagi buat kedua pemateri kita!"),
        ("RERE", "Membuka sesi simulasi game",
         "Nah, teorinya udah dapet, sekarang saatnya kita uji langsung di medan pertempuran sesungguhnya! Saatnya kita masuk ke Simulasi Game Jadwal-In! Putaran Pertama: Spontaneous Baseline!"),
        ("DZIKRA", "Instruksi pengelompokan & laptop",
         "Silakan teman-teman bergabung ke kelompok yang sudah ditentukan. Masing-masing kelompok terdiri dari 3 sampai 4 orang. Dan ingat ya, cukup gunakan satu laptop saja per kelompok!"),
        ("RERE", "Memastikan link game terbuka",
         "Laptopnya sudah siap di meja masing-masing? Silakan buka browser kalian, lalu akses tautan game Jadwal-In! yang sudah dibagikan panitia. Kalau ada kelompok yang terkendala koneksi, langsung lambaikan tangan ke fasilitator terdekat ya!"),
        ("DZIKRA", "Menyampaikan misi & tantangan Run 1",
         "Di putaran pertama ini, misi kelompok kalian cuma satu: Bantulah karakter mahasiswa kalian menjalani satu semester penuh (16 cycle) dan raihlah IPK setinggi mungkin semampu kelompok kalian!"),
        ("RERE", "Pesan kerja sama tim",
         "Kalian bebas main pakai strategi spontan kalian sendiri dulu. Tapi ingat, setiap mau ambil kartu tugas atau mau istirahat, diskusikan bareng teman satu tim ya! Jangan sampai mahasiswanya stres jebol atau drop out di tengah jalan!"),
        ("DZIKRA", "Hitung mundur mulai main",
         "Waktu bermain untuk Putaran Pertama adalah 15 menit. Are you ready guys?! Hitung mundur bareng yuk: Tiga... Dua... Satu... Selamat bermain dan selamatkan mahasiswa kalian!")
    ]
    add_cue_card_page(4, "Agenda 4: Briefing Simulasi Run #1", "Menit 20–25 (5')",
                      "Pengondisian Kelompok (3–4 Orang, 1 Laptop) & Hype Challenge 'Luluskan Mahasiswa!'", card4_dialog)

    # CARD 5: AGENDA 5 (Menit 35-45)
    card5_dialog = [
        ("RERE", "Masuk panggung ceria, memotong sesi game",
         "Time's up! Waktu putaran pertama resmi habis! Silakan semua tangan dilepaskan dari mouse dan keyboard laptop masing-masing!"),
        ("DZIKRA", "Melihat reaksi audiens dengan ekspresi lucu",
         "Aduh aduh, aku perhatiin dari atas panggung tadi suasananya heboh banget ya! Ada yang ketawa puas, tapi banyak juga yang mukanya melongo panik! Re, coba kita sensus kilat dulu yuk!"),
        ("RERE", "Cek kelompok berprestasi",
         "Kelompok mana yang mahasiswanya sukses lulus dengan IPK di atas 3,5? Coba angkat tangan yang tinggi! Wih, ada beberapa ya!"),
        ("DZIKRA", "Roasting santai kelompok yang gagal",
         "Nah sekarang giliran yang lebih seru... Kelompok mana yang mahasiswanya stresnya jebol sampai burnout, patah semangat, atau kena drop out presensi? Jujur ayo, kelompok mana aja?!"),
        ("RERE", "Mendatangi salah satu meja peserta bersama mic",
         "(Mendatangi kelompok yang burnout) Coba nih kelompok sebelah sini... Tadi ceritanya gimana kok mahasiswanya bisa sampai burnout? Tugasnya diambil semua sekaligus atau lupa rehat?"),
        ("DZIKRA", "Respons hasil interaksi & arahkan ke Cermin Game",
         "Relate banget ya! Nah teman-teman, kabar baiknya kita nggak perlu lagi repot nulis lembar kerja kertas, karena sistem Jadwal-In! sudah merekam semuanya! Coba klik tab 'Cermin Regulasi Diri' atau 'Rapor MAPS-15' di Ending Screen laptop kalian!"),
        ("RERE", "Menjelaskan fitur Cermin & Katalog Teknik",
         "Di situ kelihatan jelas bukti perilaku kalian: apakah tim kalian hobi menunda inisiasi, salah kelola waktu, atau gampang terdistraksi! Dan di game ini juga ada menu Katalog 35 Teknik Belajar yang siap kalian pakai!"),
        ("DZIKRA", "Mengajak kolaborasi tim & Fath bedah strategi",
         "Biar di putaran kedua nanti strategi kalian matang dan nggak burnout lagi, mari kita bedah bareng fasilitator kita, Fath dan tim! Silakan dicermati teknik apa yang bakal jadi senjata kalian di semester kedua nanti!")
    ]
    add_cue_card_page(5, "Agenda 5: Debriefing Antar-Run & Bedah Rapor", "Menit 35–45 (10')",
                      "Roasting Santai Hasil Run 1, Cek Ending/Stres & Bedah Strategi In-Game bareng Tim (Tanpa LK Kertas)", card5_dialog)

    # CARD 6: AGENDA 6 (Menit 45-50)
    card6_dialog = [
        ("RERE", "Kembali ke tengah panggung penuh energi",
         "Gimana teman-teman? Sudah tahu kan titik lengah dan kesalahan strategi kalian di semester pertama tadi?"),
        ("DZIKRA", "Membakar motivasi balas dendam",
         "Di semester pertama mungkin ada yang IPK-nya anjlok atau mahasiswanya nangis di pojokan. Tapi tenang, di kampus Jadwal-In!, selalu ada kesempatan kedua untuk bangkit dan balas dendam akademik!"),
        ("RERE", "Memperkenalkan Mastery Run",
         "Betul banget! Sekarang saatnya kita masuk ke Simulasi Putaran Kedua: Mastery Run! Ini adalah ajang pembuktian strategi baru kalian!"),
        ("DZIKRA", "Tantangan dan target baru",
         "Kalian sekarang sudah tahu teknik inisiasi cepat, cara membatasi beban mental biar nggak overload, dan cara pasang perisai fokus. Target kalian: perbaiki dimensi terlemah kalian, pertahankan stres di zona hijau, dan cetak IPK terbaik!"),
        ("RERE", "Memberi bocoran apresiasi penghargaan",
         "Dan ingat teman-teman, di akhir putaran kedua ini, bakal ada Apresiasi Khusus untuk Kelompok dengan IPK Tertinggi dan Kelompok dengan Peningkatan / Comeback Paling Luar Biasa!"),
        ("DZIKRA & RERE", "Countdown bersama",
         "Sudah siap bikin mahasiswanya lulus dengan bangga?! Pasang strategi terbaik kalian! Tiga... Dua... Satu... Gaspol semester dua!")
    ]
    add_cue_card_page(6, "Agenda 6: Hype & Countdown Run #2", "Menit 45–50 (5')",
                      "Membakar Semangat Balas Dendam IPK, Eksekusi Teknik Belajar Baru & Countdown Masuk Run 2", card6_dialog)

    # CARD 7: AGENDA 7 (Menit 70-80)
    card7_dialog = [
        ("RERE", "Masuk panggung sambil tepuk tangan heboh",
         "Selesaaaaai! Waktu simulasi putaran kedua resmi berakhir! Boleh beri tepuk tangan yang paling gemuruh untuk kerja keras dan perjuangan kalian semua!"),
        ("DZIKRA", "Mengapresiasi atmosfer permainan",
         "Luar biasa! Energinya beda banget dibanding putaran pertama tadi. Kelihatan jauh lebih tenang, diskusinya taktis, dan nggak ada lagi kepanikan stres jebol!"),
        ("RERE", "Cek juara dan kelompok ter-comeback",
         "Sekarang saatnya kita cek hasil akhir! Siapa kelompok yang IPK-nya naik drastis dibanding putaran pertama tadi? Coba sebutkan kelompok berapa dan naik berapa poin? (Interaksi kilat 1–2 menit, mention kelompok terhebat)"),
        ("DZIKRA", "Selamat dan apresiasi",
         "Selamat untuk kelompok-kelompok hebat yang sukses membuktikan bahwa strategi regulasi diri itu beneran ngaruh nyata ke hasil akademik! Keren banget!"),
        ("RERE", "Instruksi Post-Test & Evaluasi Reaksi",
         "Nah teman-teman, sebelum kita masuk ke penutupan, kami memohon bantuan teman-teman untuk menyelesaikan tahap akhir evaluasi melalui dua formulir: Post-Test MAPS-15 dan Kuesioner Evaluasi Reaksi Pelatihan."),
        ("DZIKRA", "Mengarahkan scan QR Code",
         "Silakan teman-teman scan QR Code yang ada di layar proyektor. Post-test ini untuk melihat perkembangan setelah simulasi, dan form evaluasi untuk masukan jujur mengenai pelaksanaan pelatihan hari ini."),
        ("RERE", "Mengingatkan pengiriman",
         "Mohon pastikan seluruh pertanyaan terisi dan berhasil terkirim ya. Kita tunggu sekitar 4 sampai 5 menit sambil santai sejenak.")
    ]
    add_cue_card_page(7, "Agenda 7: Selebrasi Run #2 & Post-Test", "Menit 70–80 (10')",
                      "Cek Kelompok Ter-Comeback / IPK Terbaik, Apresiasi Tim & Arahan Pengisian Post-Test + Evaluasi", card7_dialog)

    # CARD 8: AGENDA 8 (Menit 80-90)
    card8_dialog = [
        ("DZIKRA", "Membuka sesi penutup dengan hangat",
         "Alhamdulillah, semua respons evaluasi sudah berhasil masuk ya. Teman-teman semua, nggak terasa ya, 90 menit kita seru-seruan bareng ternyata cepat banget berlalu!"),
        ("RERE", "Pesan refleksi utama (Small Wins)",
         "Dari petualangan kita di game Jadwal-In! hari ini, kita sama-sama belajar satu hal penting: mengatasi tugas kuliah itu bukan soal nunggu 'mood' sempurna atau nunggu deadline mepet."),
        ("DZIKRA", "Pesan aksi nyata",
         "Kuncinya adalah keberanian kita mengambil satu langkah kecil pertama—atau small wins! Nggak perlu nunggu mood, cukup mulai aja 5 menit pertama."),
        ("RERE", "Doa & harapan untuk peserta",
         "Semoga teknik-teknik yang kalian pelajari hari ini bisa bener-bener kalian bawa ke kehidupan perkuliahan nyata di kampus nanti ya!"),
        ("DZIKRA", "Mengarahkan sesi foto bersama",
         "Sebelum kita akhiri, momen berharga hari ini wajib banget kita abadikan bareng-bareng! Semuanya, yuk kita rapikan posisi duduk dan pasang senyum terbaik dan paling glowing!"),
        ("RERE", "Memanggil tim dokumentasi",
         "Untuk tim dokumentasi PDD, waktu dan aba-aba kami persilakan! (MC memandu pose 1 formal & pose 2 gaya bebas/hype Jadwal-In!)"),
        ("DZIKRA", "Ucapan terima kasih",
         "Kami berdua mengucapkan terima kasih yang sebesar-besarnya kepada seluruh teman-teman mahasiswa FIP UPI atas antusiasme, tawa, dan partisipasi luar biasa hari ini!"),
        ("RERE", "Permohonan maaf & closing punchline",
         "Kami juga memohon maaf apabila ada kata-kata atau kekurangan selama kami memandu acara. Ingat selalu: jadwalkan harimu sebelum harimu menjadwalkanmu!"),
        ("DZIKRA & RERE", "Salam penutup barengan",
         "Aku Dzikra... dan aku Rere... pamit undur diri! Wassalamu'alaikum warahmatullahi wabarakatuh, dan sampai jumpa di puncak kelulusan!")
    ]
    add_cue_card_page(8, "Agenda 8: Refleksi Small Wins, Foto & Penutupan", "Menit 80–90 (10')",
                      "Refleksi Aksi Small Wins, Sesi Foto Bersama Dokumentasi & Penutupan Hangat Berkesan Duo MC", card8_dialog)

    # Save
    out_path = r"D:\Download\Revisi Cue Card.docx"
    doc.save(out_path)
    print(f"Cue card successfully generated and saved to: {out_path}")

if __name__ == '__main__':
    build_cue_card()
