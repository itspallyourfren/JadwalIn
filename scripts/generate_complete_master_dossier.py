# scripts/generate_complete_master_dossier.py
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls
from master_dossier_data import (
    bhumi_courses, bhumi_tasks,
    mahika_courses, mahika_tasks,
    rendra_courses, rendra_tasks,
    rasheed_courses, rasheed_tasks,
    nindya_courses, nindya_tasks,
    pia_courses, pia_tasks
)

DOCX_PATHS = [
    r"D:\JadwalIn\docs\DOKUMEN_SPESIFIKASI_6_KARAKTER_EXPERT_CHR07_CHR12.docx",
    r"D:\Documents\JadwalIn Additional\DOKUMEN_SPESIFIKASI_6_KARAKTER_EXPERT_CHR07_CHR12_REVISI_TERKINI.docx"
]

C_DARK = RGBColor(0x2C, 0x1E, 0x14)
C_GOLD = RGBColor(0xD9, 0x82, 0x2B)
C_ROAST = RGBColor(0x5C, 0x3D, 0x24)
C_MUTED = RGBColor(0x6D, 0x50, 0x39)

HEX_CREAM = "FAF6EE"
HEX_WARM = "F5EFE6"
HEX_BORDER = "D4C3A3"
HEX_ACCENT = "D9822B"
HEX_DARK = "2C1E14"
HEX_ROAST = "5C3D24"
HEX_CALLOUT_BG = "F7F3EB"

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=90, bottom=90, left=130, right=130):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def set_table_borders(table, color=HEX_BORDER, sz="4", val="single"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(f'<w:tblBorders {nsdecls("w")}><w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:left w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:right w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideV w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/></w:tblBorders>')
    tblPr.append(borders)

def set_callout_border(cell, color=HEX_ACCENT, sz="24"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="none"/><w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="none"/><w:right w:val="none"/></w:tcBorders>')
    tcPr.append(borders)

def add_header(doc, text, level=1):
    h = doc.add_paragraph()
    h.paragraph_format.space_before = Pt(13)
    h.paragraph_format.space_after = Pt(3)
    h.paragraph_format.keep_with_next = True
    r = h.add_run(text)
    r.font.name = "Arial"
    r.font.bold = True
    if level == 1:
        r.font.size = Pt(13.5)
        r.font.color.rgb = C_DARK
    elif level == 2:
        r.font.size = Pt(11)
        r.font.color.rgb = C_ROAST
    else:
        r.font.size = Pt(9.5)
        r.font.color.rgb = C_GOLD
    return h

def add_para(doc, text, bold_prefix="", space_after=3, italic=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.15
    if bold_prefix:
        r_pre = p.add_run(bold_prefix + " ")
        r_pre.font.name = "Arial"
        r_pre.font.size = Pt(9)
        r_pre.font.bold = True
        r_pre.font.color.rgb = C_DARK
    r = p.add_run(text)
    r.font.name = "Arial"
    r.font.size = Pt(9)
    r.font.italic = italic
    r.font.color.rgb = C_DARK
    return p

def add_callout(doc, title, content, border_color=HEX_ACCENT):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    set_cell_background(cell, HEX_CALLOUT_BG)
    set_callout_border(cell, color=border_color, sz="24")
    set_cell_margins(cell, top=100, bottom=100, left=140, right=140)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(2)
    r_title = p.add_run(title + "\n")
    r_title.font.name = "Arial"
    r_title.font.size = Pt(9.5)
    r_title.font.bold = True
    r_title.font.color.rgb = C_DARK

    r_cnt = p.add_run(content)
    r_cnt.font.name = "Arial"
    r_cnt.font.size = Pt(8.5)
    r_cnt.font.color.rgb = C_MUTED
    
    p_after = doc.add_paragraph()
    p_after.paragraph_format.space_after = Pt(2)

def format_table(tbl, col_widths, headers, rows):
    set_table_borders(tbl)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    hdr_cells = tbl.rows[0].cells
    for i, title in enumerate(headers):
        hdr_cells[i].width = col_widths[i]
        set_cell_background(hdr_cells[i], HEX_ROAST)
        set_cell_margins(hdr_cells[i], top=80, bottom=80, left=100, right=100)
        p = hdr_cells[i].paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(title)
        r.font.name = "Arial"
        r.font.size = Pt(8)
        r.font.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        
    for r_idx, row_data in enumerate(rows):
        row_cells = tbl.add_row().cells
        bg_color = HEX_CREAM if r_idx % 2 == 0 else "FFFFFF"
        for c_idx, val in enumerate(row_data):
            row_cells[c_idx].width = col_widths[c_idx]
            set_cell_background(row_cells[c_idx], bg_color)
            set_cell_margins(row_cells[c_idx], top=60, bottom=60, left=80, right=80)
            p = row_cells[c_idx].paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.05
            r = p.add_run(str(val))
            r.font.name = "Arial"
            r.font.size = Pt(7.5)
            r.font.color.rgb = C_DARK

# Initialize Document
doc = docx.Document()
for s in doc.sections:
    s.top_margin = Inches(0.8)
    s.bottom_margin = Inches(0.8)
    s.left_margin = Inches(0.8)
    s.right_margin = Inches(0.8)

# Title Banner
p_top = doc.add_paragraph()
p_top.alignment = WD_ALIGN_PARAGRAPH.CENTER
p_top.paragraph_format.space_after = Pt(2)
r_sub = p_top.add_run("DOKUMEN SPESIFIKASI ARSITEKTUR & DESAIN GAMEPLAY\n")
r_sub.font.name = "Arial"
r_sub.font.size = Pt(8.5)
r_sub.font.bold = True
r_sub.font.color.rgb = C_GOLD

r_title = p_top.add_run("ROSTER 6 KARAKTER EXPERT / HARD MODE (CHR-07 s.d. CHR-12)\n")
r_title.font.name = "Arial"
r_title.font.size = Pt(15)
r_title.font.bold = True
r_title.font.color.rgb = C_DARK

r_info = p_top.add_run("Jadwal-In! — Game Simulasi Manajemen Waktu & Intervensi Prokrastinasi Akademik\nUniversitas Pendidikan Indonesia 2026")
r_info.font.name = "Arial"
r_info.font.size = Pt(8.5)
r_info.font.italic = True
r_info.font.color.rgb = C_MUTED

doc.add_paragraph().paragraph_format.space_after = Pt(4)

# SECTION 1
add_header(doc, "1. Sistem Penguncian Kode Pelatihan (Training Mode Lock Architecture)", level=1)
add_para(doc, "Berbeda dari 6 karakter starter (Raden, Nirmala, Celyn, Fabian, Divan, Sheva) yang ramah pemula dan memprioritaskan kurva belajar landai, kelompok CHR-07 s.d. CHR-12 dirancang sebagai 'Mode Tantangan / Hard Mode'. Karakter-karakter ini mengusung dinamika High-Risk High-Reward ekstrem, beban SKS padat (21–24 SKS), serta mekanisme permainan yang membutuhkan kalkulasi taktis presisi.")

add_callout(doc, "🔒 Regulasi Gating: Penguncian Otomatis Saat Sesi Pelatihan",
    "• Jika Pemain Memulai Sesi Melalui Kode Pelatihan (trainingSessionState.isActive == true):\n"
    "  Karakter CHR-07 s.d. CHR-12 otomatis berstatus TERKUNCI (LOCKED) di CharacterSelectScreen. Kartu menampilkan ikon gembok berlabel 'Terkunci Selama Sesi Pelatihan — Khusus Mode Tantangan Mandiri'. Hal ini menjamin subjek penelitian/peserta pelatihan fokus pada intervensi psikologis utama tanpa mengalami kelebihan beban kognitif.\n"
    "• Jika Pemain Bermain Bebas / Normal (trainingSessionState.isActive == false):\n"
    "  Seluruh 12 karakter terbuka secara utuh dan dapat dimainkan.",
    border_color=HEX_ACCENT)

# SECTION 2
add_header(doc, "2. Matriks Komparasi 6 Karakter Mahir (Overview)", level=1)
comp_headers = ["ID & Nama", "Fakultas & Prodi", "SKS", "Total Tugas", "Vitalitas", "Mekanik Inti (High-Risk High-Reward)", "Status Kartu Eksklusif"]
comp_widths = [Inches(0.9), Inches(1.2), Inches(0.4), Inches(0.7), Inches(0.8), Inches(2.2), Inches(1.2)]
comp_rows = [
    ["CHR-07\nBhumi", "Fak. Psikologi\nS1 Psikologi", "22", "21 Tugas", "E: 8\nJ: 5\nS: 3", "Adaptive Mind: Gacha konversi stres (Adapt), Energize simpan cadangan energi, Conscious/Subconscious. Risiko: Overwhelmed.", "TEK_36\nAdapt"],
    ["CHR-08\nMahika", "Fak. Kedokteran\nS1 Pend. Dokter", "24", "24 Tugas\n(Ekstra)", "E: 10\nJ: 4\nS: 2", "Quick Learner & Triage: Pasif Triage (+15%/+30%/+45%), Veni Vidi Vici, larangan Aturan 85%. Risiko: Critical s.d. Code Blue. Kuliah aktif lebih sedikit.", "TEK_37\nRevival"],
    ["CHR-09\nRendra", "Fak. Hukum\nS1 Ilmu Hukum", "21", "21 Tugas", "E: 9\nJ: 6\nS: 1", "The Joker & The Court: Kartu penyamar Devil Himself (30% tangan), stack Devil memicu The Court 5 kartu tarot (x2 s.d. x4 multiplier). Cap pemahaman 200.", "TEK_38\nThe Devil Himself"],
    ["CHR-10\nRasheed", "Fak. Teknik\nS1 Robotika & AI", "24", "26 Tugas\n(Ekstra)", "E: 9\nJ: 4\nS: 2", "Autonomous Sub-Agent: Slot AI otonom (+8 s.d. +15 progres). Degradasi model, crash diperbaiki lewat 6 puzzle Sudoku 6×6 (lewati 1 cycle). Imun EVT_01 & EVT_04.", "Tanpa Kartu Eksklusif\n(Vanilla Overhaul)"],
    ["CHR-11\nNindya", "FTSP\nS1 Arsitektur", "23", "16 Tugas\n(Dominan Besar)", "E: 8\nJ: 5\nS: 3", "Studio Asistensi & Daya Dukung: Dominan tugas Besar, Beban Mental kritis (-1 E & +50%), Asistensi Dosen (ACC vs Coret Merah), Karantina Studio otomatis akhir chapter.", "Tanpa Kartu Eksklusif\n(Vanilla Overhaul)"],
    ["CHR-12\nPia", "FMIPA\nS1 Kimia Murni", "24", "21 Tugas", "E: 10\nJ: 5\nS: 1", "Trifecta Reagen Kimia (Invoker): Pop-up wajib di awal Chapter meracik [H⁺], [OH⁻], [Cat] menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris (buff/debuff 4 cycle).", "Tanpa Kartu Eksklusif\n(Aktivasi Tiap Chapter)"]
]
tbl_comp = doc.add_table(rows=1, cols=7)
format_table(tbl_comp, comp_widths, comp_headers, comp_rows)

# DOSSIER CHR-07 BHUMI
add_header(doc, "Dossier Karakter: CHR-07 — Bhumi (Fakultas Psikologi)", level=1)
add_para(doc, "Fakultas Psikologi — S1 Psikologi | MBTI: INFJ | Total Beban: 22 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3", bold_prefix="Identitas:")
add_para(doc, "Mahasiswa psikologi peka yang menunda tugas bukan karena malas, melainkan overthinking dan ketegangan mental eksistensial. Memiliki kemampuan menata energi psikisnya secara dinamis. Bhumi dapat beradaptasi dengan kondisi apa pun yang dihadapinya, mengatur kondisi mental dirinya sendiri, namun itu tidak sepenuhnya baik bagi dirinya.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Adaptive Mind (Pikiran Adaptif)", level=2)
add_para(doc, "Bhumi memiliki kartu eksklusif Adapt (TEK_36) yang dapat membantunya mengonversi stres menjadi stat-stat lain. Bhumi mendraw kartu ini setiap babak, namun dibatasi hanya dapat digunakan 1x per cycle. Begitu dimainkan, kartu Adapt langsung lenyap/hilang dari tangan dan tidak akan muncul lagi di sisa babak cycle tersebut.\n"
              "Penggunaan kartu Adapt tidak melewati babak. Syarat penggunaan: Adapt TERKUNCI jika Stres = 0 (wajib minimal 1 Stres). Setiap 1 poin Stres diundi mandiri:\n"
              "• 30% tetap Stres 1:1\n"
              "• 25% diubah jadi 1 Energi\n"
              "• 20% diubah jadi 1 Joy\n"
              "• 10% diubah jadi 2 Energi\n"
              "• 5% diubah jadi Joy proporsional: 1 Stres = 0.5 Joy (dibulatkan ke bawah pada total akhir)\n"
              "• 5% memburuk jadi 1 Stres -> 3 Stres (dipotong maksimal di angka 10)\n"
              "• 5% Jackpot: 1 Stres -> 6 Energi!\n"
              "Efek Pasif Energize: Energi ekstra hasil Adapt disimpan di cadangan terpisah (energyReserve). Saat memainkan kartu berbiaya Energi, cadangan ini DIKONSUMSI LEBIH DULU sampai habis, barulah memotong Energi reguler (0–10). UI menampilkan '7 (+4)'.\n"
              "Buff Pasca-Adapt: Jika Stres bernilai 1–2, aktif Conscious (+15% Pemahaman). Jika Stres menjadi 0, aktif Subconscious (+20% seluruh hasil/output progres, pemahaman, stat, dan debuff; biaya kartu tetap normal). Keduanya bertahan sisa cycle.\n"
              "Hukuman Overwhelmed: Setiap 1 stack Burden menambah 0.75% peluang Overwhelmed di awal babak baru. Jika aktif: berlangsung 2 cycle + sisa babak cycle aktif. Efek: Stres min dikunci 6, Energi maks dikunci 4, Joy maks dikunci 1, Pemahaman & Progres dipotong 50%, Adapt terkunci, dan CADANGAN ENERGI EKSTRA HILANG TOTAL (reset 0)!")
add_callout(doc, "Pedoman Guardrails — Bhumi", "• ALLOW: Menggunakan Adapt untuk menghindari Drop Out stres di babak krusial.\n• NOT ALLOW: Menggunakan Adapt saat Stres = 0.\n• DO: Cadangan energi terpisah dikonsumsi lebih dulu sebelum memotong energi reguler.", border_color=HEX_ROAST)
add_header(doc, "Kartu Eksklusif: Adapt (TEK_36)", level=2)
add_para(doc, "Biaya: 0 Energi | Dampak: Mengonversi seluruh Stres sesuai peluang persentase mandiri", bold_prefix="Spesifikasi Kartu:")
add_para(doc, "Membumilah.", bold_prefix="Teks Narasi:", italic=True)

add_header(doc, "Matriks Perkuliahan Bhumi (22 SKS)", level=2)
tbl_c7 = doc.add_table(rows=1, cols=6)
format_table(tbl_c7, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], bhumi_courses)
add_header(doc, "Distribusi 21 Tugas Karakter Bhumi (CHR-07)", level=2)
tbl_t7 = doc.add_table(rows=1, cols=6)
format_table(tbl_t7, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], bhumi_tasks)

# DOSSIER CHR-08 MAHIKA
add_header(doc, "Dossier Karakter: CHR-08 — Mahika (Fakultas Kedokteran)", level=1)
add_para(doc, "Fakultas Kedokteran — S1 Pendidikan Dokter | MBTI: ISTP | Total Beban: 24 SKS | Total Tugas: 24 Tugas (Lebih Banyak dari Normal) | Vitalitas Awal: Energi 10 · Joy 4 · Stres 2", bold_prefix="Identitas:")
add_para(doc, "Mahasiswi kedokteran berdaya tahan luar biasa yang terbiasa kerja marathon. Menghadapi beban tugas klinis yang masif (total 24 tugas), namun perkuliahan aktif tatap mukanya lebih sedikit (3 Playable In-Cycle & 3 Story-Through Off-Cycle) karena waktu belajarnya terserap pada stase bangsal klinis naratif.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Quick Learner & Triage (Larangan Aturan 85%)", level=2)
add_para(doc, "1. Pasif Triage: Membagi sisa masa berlaku tugas (lifespan) sejak tugas MUNCUL (SPAWN) di Laci Tugas menjadi 3 bagian. Fase 1: +15% Progres, Fase 2: +30% Progres, Fase 3 (mendekati deadline): +45% Progres pengerjaan!\n"
              "2. Pasif Veni, Vidi, Vici: Memberikan bonus +3% Pemahaman dan +4% Progres secara linier permanen untuk setiap tugas yang tuntas 100%.\n"
              "3. Alur Prasyarat Linier Antar-Tugas Spesifik: Tugas medis bersifat bertingkat kaku. Tugas-tugas kecil (biomedis dasar) wajib diselesaikan terlebih dahulu untuk membuka tugas sedang, besar, dan OSCE. Setiap tugas lanjutan mencantumkan ID tugas prasyarat yang wajib tuntas 100% sebelum bisa dipindahkan ke meja belajar.\n"
              "4. Tugas Akhir Tunggal (OSCE Kedokteran Nasional): Mahika TIDAK memiliki variasi opsi skripsi di pool. Tugas akhirnya murni 1 ujian raksasa tunggal: TSK-0824 Ujian Keterampilan Klinis Komprehensif (OSCE Nasional) berbobot 120 Poin Pemahaman dan 260 Target Progres.\n"
              "5. RESTRIKSI KEDOKTERAN (LARANGAN ATURAN 85%): Mahika DILARANG KERAS MENGGUNAKAN ATURAN 85% (KUMPUL NEKAT) karena standar presisi medis; seluruh tugas wajib tuntas 100% penuh!\n"
              "6. Perkuliahan Manual Lebih Sedikit: Hanya 3 mata kuliah hadir aktif In-Cycle (Anatomi, Patologi, Farmakologi, total 11 sesi). Keterampilan Klinis & Bedah Minor dialihkan menjadi Story-Through stase bangsal naratif.\n"
              "7. Critical & Code Blue: Setiap babak Mahika memiliki Stres 10, ia mendapat +1 stack Critical. Critical 1–4 memotong efektivitas istirahat -20%/stack. Saat Critical mencapai 5, babak berikutnya masuk fase CODE BLUE (Hand Size = 0, 50% Revival, lewati babak dihitung bolos jika ada kuliah).\n"
              "8. Relaksasi Burnout Mahika: Ambang burnout Mahika dilonggarkan dari 3 menjadi 5 babak berturut-turut Stres >= 10.")
add_callout(doc, "Pedoman Guardrails — Mahika", "• DO: Hanya bisa istirahat untuk skip babak saat Code Blue jika Revival tidak keluar.\n• DON'T: Mengalami ending burnout selama berada di dalam fase Code Blue.\n• NOT ALLOW: Dilarang menggunakan Aturan 85% (Kumpul Nekat).", border_color=HEX_ROAST)
add_header(doc, "Kartu Eksklusif: Revival (TEK_37)", level=2)
add_para(doc, "Biaya: 1 Energi | Dampak: -6 Stres, -1 Joy | Peluang muncul: 50% selama Code Blue", bold_prefix="Spesifikasi Kartu:")
add_para(doc, "Memotong 1 Energi yang sedang terkunci (sehingga Energi menjadi 0 saat tiba di babak Pagi cycle berikutnya). Me-reset seluruh stack Critical ke 0, keluar dari Code Blue. Melompati sisa babak hingga langsung ke Pagi cycle berikutnya. Jika setelah -6 Stres nilainya masih di atas 10 (misal 12), Stres tetap dibiarkan di atas 10, dan streak burnout mulai berjalan di babak ke-1.", bold_prefix="Efek Khusus:")
add_para(doc, "Takdir ada bersamaku.", bold_prefix="Teks Narasi:", italic=True)

add_header(doc, "Matriks Perkuliahan Mahika (24 SKS — Hadir Manual Lebih Sedikit)", level=2)
tbl_c8 = doc.add_table(rows=1, cols=6)
format_table(tbl_c8, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], mahika_courses)
add_header(doc, "Distribusi 24 Tugas Karakter Mahika (CHR-08)", level=2)
tbl_t8 = doc.add_table(rows=1, cols=6)
format_table(tbl_t8, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], mahika_tasks)

# DOSSIER CHR-09 RENDRA
add_header(doc, "Dossier Karakter: CHR-09 — Rendra (Fakultas Hukum)", level=1)
add_para(doc, "Fakultas Hukum — S1 Ilmu Hukum | MBTI: ENTP | Total Beban: 21 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 9 · Joy 6 · Stres 1", bold_prefix="Identitas:")
add_para(doc, "Mahasiswa hukum cerdas yang gemar mencari jalan pintas dan sensasi risiko tinggi. Percaya diri berlebih menunda tugas hingga detik akhir. Batas Pemahaman per mata kuliah khusus Rendra dinaikkan menjadi 200 poin agar selaras dengan target Tugas Akhir 140/140/190.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: The Joker & The Court", level=2)
add_para(doc, "1. Kartu Penyamar (The Devil Himself TEK_38): Tidak masuk antrean drawPile. Di babak reguler, 30% peluang 1 slot tangan menjadi kartu misteri (50% Devil asli, 50% teknik asli dari deck). Jika Devil asli: biaya Energi tetap mengikuti Devil (2 Energi), namun teks Joy, Stres, dan efek visual meniru kartu teknik yang ditiru. Efek Devil diundi Kategori dulu (33.3% Positif, 33.3% Netral, 33.3% Negatif), lalu pilih 1 efek di dalamnya. Indikator Stack Devil tetap tampil di HUD.\n"
              "2. Akumulasi The Court: Tiap memainkan kartu teknik biasa menambah +1 stack Devil (+1.5% peluang The Court di babak Malam berikutnya). The Court tidak boleh terjadi di Malam hari ke-16. Begitu Court terjadi, stack Devil di-reset ke 0.\n"
              "3. Babak The Court: Rendra menarik 5 kartu (semua bertampilan tanda tanya The Devil Himself). Biaya kartu gratis (0 Energi), dilarang istirahat. Pemain memilih dan memainkan TEPAT 1 KARTU untuk menentukan nasib. Pengali (x2, x3, x4) melipatgandakan SEMUA angka kartu (termasuk penalti buruk!).\n"
              "• The Fool: 4 Devil negatif, 1 teknik asli. Pengali x3. Dapat teknik -> Carpe Diem; dapat Devil -> Judgement.\n"
              "• The High Priestess: 3 Devil negatif, 1 Devil positif, 1 teknik. Pengali x2 (positif x3). Teknik/Positif -> Carpe Diem; Negatif -> Judgement.\n"
              "• Wheel of Fortune: 4 Devil kosong (tanpa efek), 1 teknik. Pengali x4. Dapat teknik -> Carpe Diem; dapat kosong -> Judgement.\n"
              "• Justice: 3 teknik, 2 Devil netral. Pengali acak x1 s.d. x4. Tanpa buff/debuff Carpe Diem/Judgement.\n"
              "• The Hanged Man: 4 Devil netral, 1 teknik. Pengali x2. Dapat teknik -> Carpe Diem. Tanpa Judgement.\n"
              "• The Hermit: 3 Devil positif, 1 teknik, 1 Devil negatif. Pengali x2. Teknik -> Carpe Diem; Negatif -> Judgement.\n"
              "• Death: 5 Devil negatif. Pengali x2. Memilih apa pun pasti terkena Judgement.\n"
              "4. Buff Carpe Diem (1 Cycle): Energi dikunci di 10 (infinite), peningkatan Joy x2, cipratan progres +30% ke 2 tugas lain, cipratan pemahaman +50% ke 4 matkul lain, Beban Mental = 0.\n"
              "5. Debuff Judgement (1 Cycle): Pagi setelah Court Energi langsung 0, regenerasi Energi -50%, peningkatan Joy -50%, peningkatan Stres +100%, Progres dan Pemahaman dipotong -70%!")
add_callout(doc, "Pedoman Guardrails — Rendra", "• NOT ALLOW: The Court tidak dapat terjadi di babak Malam cycle 16 (hari terakhir).\n• DO: Stack Devil tetap ditampilkan di HUD pemain.\n• Pengecualian Matkul Pasif: Penalti -3 Pemahaman di Court hanya memotong mata kuliah aktif (Playable In-Cycle), Story-Through Off-Cycle dikecualikan.", border_color=HEX_ROAST)
add_header(doc, "Kartu Eksklusif: The Devil Himself (TEK_38)", level=2)
add_para(doc, "Biaya: 2 Energi | Kategori Efek: 33.3% Positif, 33.3% Netral, 33.3% Negatif", bold_prefix="Spesifikasi Kartu:")
add_para(doc, "The Star, The Sun, The Moon, is I, who conquer The World.", bold_prefix="Teks Narasi:", italic=True)

add_header(doc, "Matriks Perkuliahan Rendra (21 SKS)", level=2)
tbl_c9 = doc.add_table(rows=1, cols=6)
format_table(tbl_c9, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], rendra_courses)
add_header(doc, "Distribusi 21 Tugas Karakter Rendra (CHR-09)", level=2)
tbl_t9 = doc.add_table(rows=1, cols=6)
format_table(tbl_t9, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], rendra_tasks)

# DOSSIER CHR-10 RASHEED
add_header(doc, "Dossier Karakter: CHR-10 — Rasheed (Fakultas Teknik)", level=1)
add_para(doc, "Fakultas Teknik — S1 Rekayasa Robotika & Kecerdasan Buatan | MBTI: INTP | Total Beban: 24 SKS | Total Tugas: 26 Tugas (Maksimal Masif) | Vitalitas Awal: Energi 9 · Joy 4 · Stres 2", bold_prefix="Identitas:")
add_para(doc, "Mahasiswa AI visioner yang membangun asisten lokal (co-pilot bot) mandiri untuk membantunya menyelesaikan beban perkuliahan yang masif. Memiliki bank tugas terbanyak (26 tugas) dengan target progres tinggi, tetapi dapat mengeksekusi dua tugas sekaligus secara paralel.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Autonomous Sub-Agent (Co-Pilot AI) & Crash Sudoku 6×6", level=2)
add_para(doc, "STATUS KARTU EKSKLUSIF: TANPA KARTU EKSKLUSIF (Merombak sistem Stage/Desk dan alur waktu).\n"
              "1. Mekanisme Dual-Task di Meja: Slot 1 (Manual - Rasheed memainkan kartu reguler) dan Slot 2 (Autonomous - AI Co-Pilot yang berjalan otomatis di background).\n"
              "2. Kompatibilitas Tugas & Splash Progress Linier: Tugas berlabel [AI] dapat dipasang ke Slot AI. Setiap tugas kecil dasar yang tuntas memberikan 'Splash Progress' sebesar +10% s.d. +15% ke tugas besar/TA terkait. Setelah semua modul dasar tuntas, barulah tugas besar/TA terbuka dan siap dikerjakan di meja!\n"
              "3. Progres Otonom AI: Setiap pergantian babak (Pagi ➔ Siang ➔ Sore ➔ Malam), AI menghasilkan +8 s.d. +15 Progres pengerjaan secara acak pada tugas di Slot AI tanpa memotong Energi Rasheed.\n"
              "4. Imunitas Event Kampus Otomatis: Secara sistem, Rasheed TIDAK BISA MENDAPATKAN EVENT EVT_01 ('Jurus Kilat Prompt AI vs Riset Mandiri') dan EVT_04 ('War Perpus vs Jebol Dompet') karena ia selalu mengandalkan komputasi AI lokal mandiri.\n"
              "5. Degradasi Model & Risiko Crash: Tiap babak AI bekerja, parameter driftRisk bertambah +5%. Evaluasi akhir babak: Halusinasi (15% peluang: tugas mundur -10 progres, Stres +1), Out of Context (10% peluang: AI macet 2 babak kecuali di-refine dengan 1 Energi), dan Catastrophic Crash (5% peluang akumulatif).\n"
              "6. Protokol Perbaikan Crash (1 Papan Sudoku 6×6 Berfitur Hint Debugger): Saat crash total, AI mati. Rasheed wajib menyelesaikan 1 papan puzzle Sudoku 6×6 (sub-grid 3×2, angka 1 s.d. 6) yang di-generate prosedural secara acak. Pemain dibekali fitur 3x 'Minta Bantuan Debugger' (membocorkan 1 angka yang benar secara acak jika kesulitan). Proses perbaikan ini MELOMPATI 1 CYCLE PENUH (4 BABAK TERLEWAT) dan kuliah yang terlewat DIHITUNG BOLOS (absenceCount bertambah)!")
add_callout(doc, "Pedoman Guardrails — Rasheed", "• ALLOW: Memindahkan tugas [AI] antar slot meja belajar.\n• KEBAL EVENT: Imun otomatis terhadap kemunculan EVT_01 dan EVT_04.\n• HUKUMAN: Melompati 1 Cycle penuh jika AI crash total dan kuliah terlewat dihitung bolos.", border_color=HEX_ROAST)

add_header(doc, "Matriks Perkuliahan Rasheed (24 SKS)", level=2)
tbl_c10 = doc.add_table(rows=1, cols=6)
format_table(tbl_c10, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], rasheed_courses)
add_header(doc, "Distribusi 26 Tugas Karakter Rasheed (CHR-10)", level=2)
tbl_t10 = doc.add_table(rows=1, cols=6)
format_table(tbl_t10, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], rasheed_tasks)

# DOSSIER CHR-11 NINDYA
add_header(doc, "Dossier Karakter: CHR-11 — Nindya (FTSP / S1 Arsitektur)", level=1)
add_para(doc, "Fakultas Teknik Sipil dan Perencanaan (FTSP) — S1 Arsitektur | MBTI: ESTJ | Total Beban: 23 SKS | Total Tugas: 16 Tugas (Dominan Skala Besar ~56%) | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3", bold_prefix="Identitas:")
add_para(doc, "Mahasiswi arsitektur perfeksionis dengan daya tahan studio legendaris. Memiliki jumlah tugas lebih sedikit (16 tugas), namun rasio tugas Besar dan Tugas Akhir maket sangat dominan dengan target capaian progres tinggi. Di setiap cycle terakhir chapter, perkuliahan diliburkan agar Nindya fokus karantina studio.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Studio Asistensi & Karantina Siklus Akhir Chapter", level=2)
add_para(doc, "STATUS KARTU EKSKLUSIF: TANPA KARTU EKSKLUSIF (Memaksimalkan fitur vanilla meja, beban mental, dan siklus babak).\n"
              "1. Gerbang Wajib Selesai Tugas Kecil (Scale Lock Chapter 1): Nindya dibekali 4 tugas kecil studio dasar di awal (Cycle 1–4). Selama masih ada tugas kecil yang aktif, SELURUH TUGAS SEDANG, BESAR, DAN TA TERKUNCI (gated). Pemain HARUS menyelesaikan ke-4 tugas kecil studio dasar ini terlebih dahulu sebelum gerbang tugas besar terbuka!\n"
              "2. Komposisi 16 Tugas Padat: 4 Kecil dasar, 3 Sedang, 6 Besar, dan 3 Pool TA Maket Raksasa (Target progres maket 110–140, TA 220–290).\n"
              "3. Daya Dukung Beban Mental: Beban Mental >= 4 memberi bonus +25% Progres. Beban Mental >= 6 (Beban Kritis) memberi diskon -1 Biaya Energi dan bonus melonjak menjadi +50% Progres! Risiko jika Stres >= 8 saat Beban Mental >= 6: Drafting Fatigue (kartu di tangan dibatasi hanya 2 kartu selama 2 babak).\n"
              "4. Revisi Asistensi Dosen (ACC vs Coret Merah Dinamis): Saat progres tugas >= 70%, pemain mengajukan asistensi. Peluang ACC dihitung dinamis dari Pemahaman: Peluang ACC = min(95%, 40% + 0.5 * Pemahaman). Jika ACC Dosen, Nindya TIDAK mendapat bonus instan, melainkan tugas DISETUJUI UNTUK DILANJUTKAN sampai 100%! Jika Coret Merah (ditolak), progres dipotong mundur -20% dan Stres bertambah +2.\n"
              "5. Karantina Studio Otomatis (Setiap Cycle Terakhir Chapter — Cycle 4, 8, 12, 16): Pada cycle 4, 8, 12, dan 16, Nindya OTOMATIS MASUK FASE STUDIO SEHARIAN PENUH (Pagi s.d. Malam). Tag babak berubah menjadi 'Studio'. Seluruh perkuliahan pada cycle ini digeser/libur. Efek: kartu 0 Energi, progres +40%, dilarang istirahat seharian. Pagi cycle berikutnya kena debuff Studio Hangover (Energi awal dikunci di 2, Joy -2).")
add_callout(doc, "Pedoman Guardrails — Nindya", "• DO: Ajukan asistensi dosen saat progres tugas maket >= 70%.\n• STUDIO OTOMATIS: Cycle 4, 8, 12, 16 otomatis menjadi babak Studio seharian tanpa kuliah.\n• RISK: Coret merah memotong progres mundur -20% dan menambah +2 Stres.", border_color=HEX_ROAST)

add_header(doc, "Matriks Perkuliahan Nindya (23 SKS — Bebas Kuliah Cycle 4, 8, 12, 16)", level=2)
tbl_c11 = doc.add_table(rows=1, cols=6)
format_table(tbl_c11, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], nindya_courses)
add_header(doc, "Distribusi 16 Tugas Karakter Nindya (CHR-11)", level=2)
tbl_t11 = doc.add_table(rows=1, cols=6)
format_table(tbl_t11, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], nindya_tasks)

# DOSSIER CHR-12 PIA
add_header(doc, "Dossier Karakter: CHR-12 — Pia (FMIPA / S1 Kimia Murni)", level=1)
add_para(doc, "FMIPA (Fakultas Matematika dan Ilmu Pengetahuan Alam, satu fakultas dengan Sheva) — S1 Kimia Murni | MBTI: ENFP | Total Beban: 24 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 10 · Joy 5 · Stres 1", bold_prefix="Identitas:")
add_para(doc, "Mahasiswi kimia analitik dan sintesis laboratorium murni yang memperlakukan ritme hidupnya persis seperti dinamika kesetimbangan stoikiometri di tabung reaksi. Pia tidak bekerja dengan mesin pabrik industri (bukan teknik kimia), melainkan dengan larutan reagen analitik, titrasi asam-basa, dan katalisis organologam.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Trifecta Reagen Kimia Laboratorium (10 Real Chemical Reactions — Invoker System)", level=2)
add_para(doc, "STATUS KARTU EKSKLUSIF: TANPA KARTU EKSKLUSIF.\n"
              "Aktivasi Reagen Otomatis Setiap Awal Chapter (Bebas Memilih Kombinasi Sama): Di awal setiap Chapter (Cycle 1, 5, 9, 13), muncul pop-up wajib interaktif di mana Pia meracik 3 botol reagen (pemain bebas memilih formula yang sama di chapter selanjutnya):\n"
              "• [H⁺] — Proton Asam Kuat (Asam Sulfat Pekat H2SO4): Oksidator agresif berorientasi Kecepatan Progres Pengerjaan.\n"
              "• [OH⁻] — Hidroksida Penstabil (Saline Buffer NaOH): Larutan dapar berorientasi Pemulihan Energi & Reduksi Stres.\n"
              "• [Cat] — Katalis Logam Transisi (Katalis Platina / Organologam): Penurun energi aktivasi berorientasi Poin Pemahaman & Joy Eksplorasi.\n"
              "Begitu ramuan dieksekusi, 1 dari 10 reaksi kimia riil bahasa Inggris langsung aktif sebagai pasif selama 4 Cycle ke depan:")

pia_chem_headers = ["Kombinasi Formula", "Nama Reaksi Kimia Utama (English)", "Keterangan Indonesia", "Efek Positif (Buff Laboratorium)", "Efek Negatif (Resiko Reaksi / Debuff)"]
pia_chem_widths = [Inches(1.1), Inches(1.6), Inches(1.4), Inches(1.8), Inches(1.6)]
pia_chem_rows = [
    ["[H⁺][H⁺][H⁺]", "Piranha Solution", "Reaksi Oksidasi Asam Kuat Pekat", "+60% Progres Pengerjaan pada seluruh kartu teknik belajar.", "Asam pekat korosif: +2 Stres setiap kali memainkan kartu teknik belajar."],
    ["[OH⁻][OH⁻][OH⁻]", "Phosphate-Buffered Saline", "Larutan Penyangga Fisiologis", "Stres tidak bisa melebihi angka 5, dan pemulihan aksi istirahat naik +50%.", "Hiporeaktivitas: Tekanan deadline hilang, Progres pengerjaan dipotong -30%."],
    ["[Cat][Cat][Cat]", "Ziegler-Natta Polymerization", "Polimerisasi Katalitik Berantai", "+50% Poin Pemahaman di seluruh mata kuliah, serta +2 Joy.", "Overload kognitif: Biaya seluruh kartu teknik bertambah +1 Energi."],
    ["[H⁺][H⁺][OH⁻]", "Acidic Titration Curve", "Titrasi Asam-Basa Bertingkat", "+35% Progres dan diskon -1 Biaya Energi pada babak Pagi & Siang.", "Drop kelelahan fisik: -2 Joy setiap babak Malam."],
    ["[H⁺][H⁺][Cat]", "Fischer Esterification", "Esterifikasi Asam Eksotermik", "Tugas tuntas memicu cipratan splash +30% ke seluruh tugas di meja.", "Kalor reaksi bocor: +1 Stres setiap kali efek cipratan (splash) terpicu."],
    ["[OH⁻][OH⁻][H⁺]", "Alkaline Buffer Salt", "Netralisasi Garam Dapar", "Biaya Energi kartu teknik tidak pernah bisa melebihi 1 Energi (cap 1 E).", "Kapasitas tertahan: Poin pemahaman maksimal terkunci di angka 70 per matkul."],
    ["[OH⁻][OH⁻][Cat]", "Hydroxide Flocculation", "Presipitasi Koloid Stabil", "Aksi istirahat memulihkan stat 2x lipat (+100%) dan mereduksi -3 Stres.", "Viskositas mengental: Opsi kartu di tangan berkurang menjadi hanya 2 kartu saja."],
    ["[Cat][Cat][H⁺]", "Grignard Reagent Synthesis", "Sintesis Organologam Reaktif", "Setiap tugas tuntas memberi +1 Reroll permanen & +15 Pemahaman acak.", "Ikatan rapuh: Jika ada tugas yang deadline-nya <= 4 babak, Joy dikunci di 1."],
    ["[Cat][Cat][OH⁻]", "Fractional Crystallization", "Kristalisasi Fraksional Bertingkat", "Tiap Pemahaman naik otomatis menambah +10 Progres gratis ke tugas terkait.", "Waktu inkubasi lab: Tidak dapat memainkan kartu teknik pada babak Malam."],
    ["[H⁺][OH⁻][Cat]", "Le Chatelier's Dynamic Equilibrium", "Kesetimbangan Dinamis Asas Le Chatelier", "Harmoni prima: +15% Progres, +15% Pemahaman, dan +1 Cadangan Energi tiap Pagi.", "Sensitif gangguan: Jika Stres >= 8, kesetimbangan pecah (seluruh buff padam 1 Chapter)."]
]
tbl_pia_chem = doc.add_table(rows=1, cols=5)
format_table(tbl_pia_chem, pia_chem_widths, pia_chem_headers, pia_chem_rows)

add_callout(doc, "Pedoman Guardrails — Pia", "• DO: Pilih kombinasi 3 botol reagen di pop-up wajib awal Chapter.\n• TANPA KARTU: Seluruh mekanisme kimia dijalankan lewat pop-up interaktif awal chapter.\n• RISK: Hindari stres >= 8 saat menggunakan Le Chatelier agar kesetimbangan tidak pecah.", border_color=HEX_ROAST)

add_header(doc, "Matriks Perkuliahan Pia (24 SKS)", level=2)
tbl_c12 = doc.add_table(rows=1, cols=6)
format_table(tbl_c12, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], pia_courses)
add_header(doc, "Distribusi 21 Tugas Karakter Pia (CHR-12)", level=2)
tbl_t12 = doc.add_table(rows=1, cols=6)
format_table(tbl_t12, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], pia_tasks)

# SECTION 3: KOMPENDIUM KARTU EKSKLUSIF
add_header(doc, "3. Kompendium Status Kartu Eksklusif Baru (CHR-07 s.d. CHR-12)", level=1)
card_headers = ["ID", "Nama Kartu", "Pemilik", "Biaya", "Base Stat", "Efek Khusus & Implementasi Sistem"]
card_widths = [Inches(0.8), Inches(1.5), Inches(1.0), Inches(0.5), Inches(1.2), Inches(2.5)]
card_rows = [
    ["TEK_36", "Adapt", "Bhumi (CHR-07)", "0 E", "Gacha Konversi Stres Mandiri", "Mengonversi seluruh Stres menjadi stat lain per 1 poin (Energi, Joy, Stres, Jackpot 1:6). Menghasilkan 1-5 Burden. (Membumilah)."],
    ["TEK_37", "Revival", "Mahika (CHR-08)", "1 E", "-6 Stres / -1 Joy\n(Pagi Cycle Berikutnya)", "Keluar dari Code Blue, reset Critical ke 0, melompati sisa babak cycle hingga pagi berikutnya. Energi jadi 0. (Takdir ada bersamaku)."],
    ["TEK_38", "The Devil Himself", "Rendra (CHR-09)", "2 E", "Peluang 3 Kategori (33.3% Tiap Sisi)", "Kartu penyamar di babak reguler dan kartu tarot di The Court (x2 s.d. x4 multiplier). (The Star, The Sun, The Moon, is I)."],
    ["-", "Tanpa Kartu Eksklusif", "Rasheed (CHR-10)", "-", "Autonomous AI Co-Pilot", "Memodifikasi Stage/Desk dengan Slot AI otonom (+8 s.d. +15 progres). Crash diperbaiki lewat 6 Sudoku 6×6 (lewati 1 cycle). Imun EVT_01 & EVT_04."],
    ["-", "Tanpa Kartu Eksklusif", "Nindya (CHR-11)", "-", "Meja Asistensi & Karantina Studio", "16 tugas dominan Besar. Beban Mental kritis diskon -1 E & +50% progres. Meja Asistensi (ACC 65% vs Coret Merah 35%). Studio otomatis cycle 4, 8, 12, 16."],
    ["-", "Tanpa Kartu Eksklusif", "Pia (CHR-12)", "-", "Trifecta Reagen Kimia (Pop-up Awal Chapter)", "Pop-up wajib di awal Chapter meracik [H⁺], [OH⁻], [Cat] menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris selama 4 Cycle."]
]
tbl_cards = doc.add_table(rows=1, cols=6)
format_table(tbl_cards, card_widths, card_headers, card_rows)

# SECTION 4: KEPATUHAN ARSITEKTUR
add_header(doc, "4. Catatan Kepatuhan Arsitektur & Rekomendasi Sinkronisasi", level=1)
add_para(doc, "1. Format Database Terisolasi: Penambahan CHR-07 s.d. CHR-12 tidak mengubah atau merusak save data lama karena format ID bersifat modular (CHR-07 s.d. CHR-12, TSK-0701 s.d. TSK-1221, dan TEK_36 s.d. TEK_38).")
add_para(doc, "2. Karakter Tanpa Kartu Eksklusif: Rasheed, Nindya, dan Pia membuktikan inovasi desain bahwa keunikan karakter dapat dicapai melalui modifikasi sistem permainan (Slot AI meja, Meja Asistensi Dosen, dan Pop-up Reagen Awal Chapter) tanpa menambah kartu khusus di deck.")
add_para(doc, "3. Bahasa Ramah Non-Gamer (Hukum 12): Seluruh penamaan teks di antarmuka pengguna menghindari jargon gamer kaku atau aljabar mentah. Pemain melihat nama asli karakter ('Bhumi', 'Mahika', 'Rendra', 'Rasheed', 'Nindya', 'Pia') dan istilah perkuliahan nyata.")

for path in DOCX_PATHS:
    try:
        doc.save(path)
        print(f"Successfully saved Word document at: {path}")
    except PermissionError:
        print(f"Skipping locked file: {path}")

print("Master Word generation complete!")
