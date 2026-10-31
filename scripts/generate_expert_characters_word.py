# scripts/generate_expert_characters_word.py
import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

DOCX_OUT_PATH = "d:/JadwalIn/docs/DOKUMEN_SPESIFIKASI_6_KARAKTER_EXPERT_CHR07_CHR12.docx"

# Color Palette (Student Notebook & Academic Editorial)
C_DARK = RGBColor(0x2C, 0x1E, 0x14)       # Deep Coffee Ink
C_GOLD = RGBColor(0xD9, 0x82, 0x2B)       # Warm Ochre / Amber
C_ROAST = RGBColor(0x5C, 0x3D, 0x24)      # Roasted Brown
C_MUTED = RGBColor(0x6D, 0x50, 0x39)      # Muted Ink
C_BLUE = RGBColor(0x2B, 0x5B, 0x84)       # Indigo Denim
C_GREEN = RGBColor(0x24, 0x6E, 0x48)      # Forest Green
C_CRIMSON = RGBColor(0x9E, 0x2A, 0x2B)    # Warning Red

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

def set_cell_margins(cell, top=120, bottom=120, left=160, right=160):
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
    h.paragraph_format.space_before = Pt(14)
    h.paragraph_format.space_after = Pt(4)
    h.paragraph_format.keep_with_next = True
    r = h.add_run(text)
    r.font.name = "Arial"
    r.font.bold = True
    if level == 1:
        r.font.size = Pt(14)
        r.font.color.rgb = C_DARK
    elif level == 2:
        r.font.size = Pt(12)
        r.font.color.rgb = C_ROAST
    else:
        r.font.size = Pt(10.5)
        r.font.color.rgb = C_GOLD
    return h

def add_para(doc, text, bold_prefix="", space_after=4, italic=False):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.15
    if bold_prefix:
        r_pre = p.add_run(bold_prefix + " ")
        r_pre.font.name = "Arial"
        r_pre.font.size = Pt(9.5)
        r_pre.font.bold = True
        r_pre.font.color.rgb = C_DARK
    r = p.add_run(text)
    r.font.name = "Arial"
    r.font.size = Pt(9.5)
    r.font.italic = italic
    r.font.color.rgb = C_DARK
    return p

def add_callout(doc, title, content, border_color=HEX_ACCENT):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    set_cell_background(cell, HEX_CALLOUT_BG)
    set_callout_border(cell, color=border_color, sz="24")
    set_cell_margins(cell, top=140, bottom=140, left=180, right=180)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(4)
    r_title = p.add_run(title + "\n")
    r_title.font.name = "Arial"
    r_title.font.size = Pt(10)
    r_title.font.bold = True
    r_title.font.color.rgb = C_DARK

    r_cnt = p.add_run(content)
    r_cnt.font.name = "Arial"
    r_cnt.font.size = Pt(9)
    r_cnt.font.color.rgb = C_MUTED
    
    # spacing after table
    p_after = doc.add_paragraph()
    p_after.paragraph_format.space_after = Pt(4)

def format_table(tbl, col_widths, headers, rows):
    set_table_borders(tbl)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    
    # Header row
    hdr_cells = tbl.rows[0].cells
    for i, title in enumerate(headers):
        hdr_cells[i].width = col_widths[i]
        set_cell_background(hdr_cells[i], HEX_ROAST)
        set_cell_margins(hdr_cells[i], top=100, bottom=100, left=120, right=120)
        p = hdr_cells[i].paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(title)
        r.font.name = "Arial"
        r.font.size = Pt(8.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
        
    # Data rows
    for r_idx, row_data in enumerate(rows):
        row_cells = tbl.add_row().cells
        bg_color = HEX_CREAM if r_idx % 2 == 0 else "FFFFFF"
        for c_idx, val in enumerate(row_data):
            row_cells[c_idx].width = col_widths[c_idx]
            set_cell_background(row_cells[c_idx], bg_color)
            set_cell_margins(row_cells[c_idx], top=80, bottom=80, left=100, right=100)
            p = row_cells[c_idx].paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.05
            r = p.add_run(str(val))
            r.font.name = "Arial"
            r.font.size = Pt(8)
            r.font.color.rgb = C_DARK

def generate_word():
    doc = docx.Document()
    
    for s in doc.sections:
        s.top_margin = Inches(0.85)
        s.bottom_margin = Inches(0.85)
        s.left_margin = Inches(0.85)
        s.right_margin = Inches(0.85)

    # Document Header Title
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

    doc.add_paragraph().paragraph_format.space_after = Pt(6)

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
    comp_headers = ["ID & Nama", "Fakultas & Prodi", "SKS", "Vitalitas", "Mekanik Inti (High-Risk High-Reward)", "Kartu Eksklusif"]
    comp_widths = [Inches(1.0), Inches(1.3), Inches(0.5), Inches(0.9), Inches(2.2), Inches(1.1)]
    comp_rows = [
        ["CHR-07\nTara", "Fak. Psikologi\nS1 Psikologi", "22", "E: 8\nJ: 5\nS: 2", "Emotional Transfusion: Menukar Stres -> Energi / Joy -> Reduksi Stres. Risiko: Ego Depletion (+1 Biaya Energi).", "TEK_36\nCognitive Reframing"],
        ["CHR-08\nBagas", "Fak. Kedokteran\nS1 Pend. Dokter", "24", "E: 10\nJ: 4\nS: 2", "Somatic Shutdown: Kerja 3 babak beruntun paksa istirahat (Hand=0). Hadiah: Hyper-Recharge 2x & Buff Stamina +35%.", "TEK_37\nClinical Triage"],
        ["CHR-09\nReza", "Fak. Hukum\nS1 Ilmu Hukum", "21", "E: 9\nJ: 6\nS: 1", "The Devil's Advocate & Vice: Hobi malam wajib disusupi + Joker 50:50 (+55 Progres vs -20 Progres).", "TEK_38\nThe Devil's Advocate"],
        ["CHR-10\nArka", "Fak. Teknik\nTeknik Elektro", "24", "E: 9\nJ: 4\nS: 2", "Hardware Overclock: Gandakan progres babak 2x lipat. Risiko: Short Circuit (-15 progres tugas jika Energi 0).", "TEK_39\nOvervolt Surge"],
        ["CHR-11\nDewi", "Fak. Teknik Sipil\nTeknik Sipil", "23", "E: 8\nJ: 5\nS: 3", "Prestressed Resilience: Beban Mental tinggi beri diskon -1 E & +45% Progres. Risiko: Collapse retak struktur tugas.", "TEK_40\nFinite Element Analysis"],
        ["CHR-12\nGenta", "Fak. Teknik\nTeknik Kimia", "24", "E: 10\nJ: 5\nS: 1", "Catalytic Heat: Tiap kartu tumpuk +1 Heat (+12% progres/stack). Risiko: Thermal Runaway (Energi hangus jadi 0).", "TEK_41\nCatalytic Cracking"]
    ]
    tbl_comp = doc.add_table(rows=1, cols=6)
    format_table(tbl_comp, comp_widths, comp_headers, comp_rows)

    doc.add_paragraph().paragraph_format.space_after = Pt(6)

    # DOSSIER FUNCTIONS
    def add_char_section(char_id, name, faculty, major, mbti, sks, vit, trait_name, desc, mechanic_text, guardrails_text, card_text, courses, tasks):
        add_header(doc, f"Dossier Karakter: {char_id} — {name} ({faculty})", level=1)
        add_para(doc, f"{faculty} — {major} | MBTI: {mbti} | Total Beban: {sks} SKS | Vitalitas Awal: {vit}", bold_prefix="Identitas:")
        add_para(doc, desc, bold_prefix="Latar Persona & Arketipe:")
        
        add_header(doc, f"Mekanik Utama: {trait_name}", level=2)
        add_para(doc, mechanic_text)

        add_callout(doc, f"Pedoman Guardrails (Do / Don't / Allow / Not Allow) — {name}", guardrails_text, border_color="5C3D24")

        add_header(doc, f"Kartu Eksklusif: {card_text['name']}", level=2)
        add_para(doc, f"Biaya: {card_text['cost']} Energi | Dampak: {card_text['impact']}", bold_prefix="Spesifikasi Kartu:")
        add_para(doc, card_text['effect'], bold_prefix="Efek Khusus:")
        add_para(doc, card_text['flavor'], bold_prefix="Teks Narasi:", italic=True)

        add_header(doc, f"Matriks Perkuliahan ({sks} SKS)", level=2)
        crs_headers = ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"]
        crs_widths = [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)]
        tbl_crs = doc.add_table(rows=1, cols=6)
        format_table(tbl_crs, crs_widths, crs_headers, courses)

        doc.add_paragraph().paragraph_format.space_after = Pt(4)

        add_header(doc, f"Distribusi 21 Tugas Karakter ({char_id})", level=2)
        tsk_headers = ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"]
        tsk_widths = [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)]
        tbl_tsk = doc.add_table(rows=1, cols=6)
        format_table(tbl_tsk, tsk_widths, tsk_headers, tasks)

        doc.add_paragraph().paragraph_format.space_after = Pt(12)

    # 1. TARA (CHR-07)
    tara_courses = [
        ["Psikologi Klinis & Konseling", "4", "Senin (Cycle 1, 5, 9, 13)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Psikometri & Alat Ukur", "4", "Rabu (Cycle 2, 6, 10)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Psikologi Kognitif & Neurosains", "4", "Jumat (Cycle 3, 7, 11)", "Sore", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Modifikasi Perilaku & CBT", "3", "Kamis (Cycle 4, 8, 12)", "Malam", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +10-20 Poin"],
        ["Psikologi Sosial Eksperimen", "4", "Selasa (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"],
        ["Kode Etik Psikologi", "3", "Sabtu (Minggu 1, 2, 3)", "Pagi", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"]
    ]
    tara_tasks = [
        ["TSK-0701", "Refleksi Wawancara Konseling Suportif", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-0702", "Analisis Kasus Gangguan Kecemasan Umum", "Sedang", "35 Poin / 60 Progres", "Cycle 3 - 7", "Pasti"],
        ["TSK-0703", "Panduan Pertolongan Pertama Psikologis", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 5", "Sedang"],
        ["TSK-0704", "Penyusunan Aitem Skala Regulasi Emosi", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-0705", "Uji Validitas & Reliabilitas Alpha", "Sedang", "40 Poin / 65 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-0706", "Analisis Diskriminasi Aitem Karakteristik", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Sedang"],
        ["TSK-0707", "Eksperimen Persepsi Visual Stroop Effect", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 5", "Pasti"],
        ["TSK-0708", "Makalah Arsitektur Memori Kerja", "Sedang", "40 Poin / 60 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-0709", "Review Jurnal Neuroplastisitas Otak", "Kecil", "20 Poin / 30 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-0710", "Lembar Pemantauan Pikiran Negatif", "Kecil", "20 Poin / 35 Progres", "Cycle 2 - 6", "Pasti"],
        ["TSK-0711", "Modul Intervensi Desensitisasi Sistematis", "Sedang", "45 Poin / 70 Progres", "Cycle 6 - 10", "Pasti"],
        ["TSK-0712", "Laporan Pembiasaan Operan Belajar", "Besar", "60 Poin / 85 Progres", "Cycle 7 - 11", "Sedang"],
        ["TSK-0713", "Eksperimen Lapangan Konformitas", "Kecil", "25 Poin / 35 Progres", "Cycle 3 - 6", "Pasti"],
        ["TSK-0714", "Laporan Bystander Effect di Kampus", "Sedang", "40 Poin / 60 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-0715", "Dilema Etika Kerahasiaan Klien", "Kecil", "25 Poin / 40 Progres", "Cycle 1 - 5", "Pasti"],
        ["TSK-0716", "Komparasi Informed Consent Riset Digital", "Sedang", "35 Poin / 55 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-0717", "Komparasi Humanistik vs Eksistensial", "Besar", "65 Poin / 90 Progres", "Cycle 8 - 12", "Sedang"],
        ["TSK-0718", "Standarisasi Norma Tes Bakat Minat", "Besar", "70 Poin / 95 Progres", "Cycle 9 - 13", "Kecil"],
        ["TSK-0719", "Laporan Asesmen Kasus Nyata (Standar)", "Tugas Akhir", "100 Poin / 100 Progres", "Cycle 8 - 9", "Pool Pasti"],
        ["TSK-0720", "Alat Ukur Skala Regulasi Akademik", "Tugas Akhir", "110 Poin / 125 Progres", "Cycle 8 - 9", "Pool Sedang"],
        ["TSK-0721", "Skripsi: CBT Penurunan Burnout", "Tugas Akhir", "120 Poin / 150 Progres", "Cycle 8 - 9", "Pool Kecil"]
    ]
    add_char_section(
        "CHR-07", "Tara (Batari Larasati)", "Fakultas Psikologi", "S1 Psikologi", "INFJ", 22, "Energi 8 · Joy 5 · Stres 2",
        "Emotional Transfusion & Ego Depletion",
        "Mahasiswi psikologi peka yang menunda tugas bukan karena malas, melainkan overthinking dan ketegangan mental eksistensial. Memiliki kemampuan menata energi psikisnya secara dinamis.",
        "Tara dapat mengaktifkan 1 mode Transfusi Emosional per babak sebelum memainkan kartu:\n"
        "• Mode A (Eustress Harnessing): Tukar 2 Stres -> +2 Energi (Ubah cemas jadi fokus).\n"
        "• Mode B (Catharsis): Tukar 2 Joy -> -3 Stres (Jurnaling emosi terkontrol).\n"
        "• Mode C (Mindful Respite): Tukar 2 Energi -> +2 Joy (Jeda kesadaran penuh).\n"
        "Efek Positif: Jika Stres <= 2, perolehan Pemahaman naik +15% selama 1 Cycle.\n"
        "Risiko Fatal (Ego Depletion): Melakukan transfusi 2x dalam cycle yang sama membuat kartu teknik butuh +1 Energi dan Transfusi terkunci 1 Cycle.",
        "• ALLOW: Menggunakan transfusi untuk menghindari Drop Out stres di babak krusial.\n"
        "• NOT ALLOW: Mengaktifkan mode transfusi jika stat yang dikorbankan kurang dari biaya.\n"
        "• DO: Tampilkan animasi partikel mengalir antar gauge vitalitas saat transfer berlangsung.\n"
        "• DON'T: Menggunakan istilah klinis patologis berat; gunakan bahasa ramah mahasiswa.",
        {"name": "Cognitive Reframing (TEK_36)", "cost": 2, "impact": "+20 Progres, +5 Pemahaman, +1 Joy", "effect": "Jika nilai Stres saat ini >= 5, konversi seluruh Stres di atas 4 menjadi +10 Poin Pemahaman ekstra per poin stres yang luruh.", "flavor": "Mengubah ancaman menjadi tantangan bermakna. Cemas luruh, pemahaman tumbuh."},
        tara_courses, tara_tasks
    )

    # 2. BAGAS (CHR-08)
    bagas_courses = [
        ["Anatomi & Fisiologi Lanjut", "4", "Senin (Cycle 1, 5, 9, 13)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Patologi Klinik & Parasitologi", "4", "Selasa (Cycle 2, 6, 10, 14)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Farmakologi & Terapi Obat", "4", "Kamis (Cycle 3, 7, 11)", "Sore", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Keterampilan Klinis & Bedah Minor", "4", "Jumat (Cycle 4, 8, 12)", "Malam", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Bioetika Humaniora Kedokteran", "4", "Rabu (Minggu 1, 2, 3, 4)", "Pagi", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"],
        ["Kesehatan Masyarakat & Epidemiologi", "4", "Sabtu (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"]
    ]
    bagas_tasks = [
        ["TSK-0801", "Hapalan Nervus Kranialis & Kadav", "Kecil", "25 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-0802", "Laporan Diseksi Sistem Jantung", "Sedang", "40 Poin / 65 Progres", "Cycle 3 - 7", "Pasti"],
        ["TSK-0803", "Jalur Neuromuskular Ekstremitas", "Kecil", "20 Poin / 40 Progres", "Cycle 2 - 5", "Sedang"],
        ["TSK-0804", "Identifikasi Sediaan Darah Tepi", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-0805", "Kimia Darah & Elektrolit Pasien Syok", "Sedang", "40 Poin / 60 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-0806", "Siklus Hidup Vektor Plasmodium", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Sedang"],
        ["TSK-0807", "Kalkulasi Dosis Terapi Pediatrik", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 6", "Pasti"],
        ["TSK-0808", "Mekanisme Kerja Antibiotik Beta-Laktam", "Sedang", "45 Poin / 65 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-0809", "Studi Interaksi Obat Antihipertensi", "Kecil", "25 Poin / 35 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-0810", "Pemasangan Kateter & Jalur Infus", "Kecil", "20 Poin / 35 Progres", "Cycle 2 - 5", "Pasti"],
        ["TSK-0811", "Jahit Luka Interrupted Suture", "Sedang", "40 Poin / 65 Progres", "Cycle 6 - 10", "Pasti"],
        ["TSK-0812", "Portofolio Resusitasi Jantung Paru", "Besar", "65 Poin / 90 Progres", "Cycle 7 - 11", "Sedang"],
        ["TSK-0813", "Dilema Etik Do Not Resuscitate", "Kecil", "25 Poin / 35 Progres", "Cycle 3 - 6", "Pasti"],
        ["TSK-0814", "Empati Dokter-Pasien di Ruang Darurat", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-0815", "Penyelidikan KLB Demam Berdarah", "Kecil", "25 Poin / 40 Progres", "Cycle 1 - 5", "Pasti"],
        ["TSK-0816", "Skrining Sindrom Metabolik Puskesmas", "Sedang", "40 Poin / 60 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-0817", "Kasus Polineuropati Degeneratif", "Besar", "65 Poin / 90 Progres", "Cycle 8 - 12", "Sedang"],
        ["TSK-0818", "Panduan Terapi Onkologi Molekuler", "Besar", "75 Poin / 100 Progres", "Cycle 9 - 13", "Kecil"],
        ["TSK-0819", "Laporan Kasus Klinis Bedah (Standar)", "Tugas Akhir", "100 Poin / 100 Progres", "Cycle 9 - 12", "Pool Pasti"],
        ["TSK-0820", "Meta-Analisis Terapi Kardiovaskular", "Tugas Akhir", "110 Poin / 125 Progres", "Cycle 9 - 12", "Pool Sedang"],
        ["TSK-0821", "Skripsi: Fitofarmaka Sel Kanker", "Tugas Akhir", "120 Poin / 150 Progres", "Cycle 9 - 12", "Pool Kecil"]
    ]
    add_char_section(
        "CHR-08", "Bagas (Bagas Daniswara)", "Fakultas Kedokteran", "S1 Pendidikan Dokter", "ISTP", 24, "Energi 10 · Joy 4 · Stres 2",
        "Somatic Shutdown & Awakened Stamina",
        "Mahasiswa kedokteran berdaya tahan luar biasa yang terbiasa kerja marathon. Namun memiliki batas biologis mutlak di mana tubuhnya mogok total jika dipaksa tanpa henti.",
        "Bagas memiliki pelacak internal durasi kerja beruntun (workStreak):\n"
        "• Pemicu Shutdown: Memainkan kartu belajar selama 3 babak berturut-turut memicu kondisi Somatic Shutdown pada babak ke-4 (atau saat Stres >= 8).\n"
        "• Efek Zero-Card: Seluruh kartu teknik HILANG/TERKUNCI (Hand Size = 0). Pemain 100% dipaksa hanya bisa memilih menu Istirahat.\n"
        "• Hadiah Hyper-Recharge: Pemulihan dari aksi istirahat selama shutdown berlipat ganda 2x lipat (+100%).\n"
        "• Buff Awakened Stamina: 2 babak pasca-shutdown, seluruh kartu belajar mendapat bonus +35% Progres dan diskon -1 Biaya Energi.",
        "• ALLOW: Mengatur tempo sengaja memicu shutdown sebelum babak tugas besar untuk memanen buff +35% progres.\n"
        "• NOT ALLOW: Menggunakan tombol Reroll saat Shutdown aktif (tidak ada kartu tangan yang bisa di-reroll).\n"
        "• DO: Tampilkan visual kelopak mata menutup perlahan dengan vignette gelap saat Shutdown terpicu.\n"
        "• DON'T: Menganggap Shutdown sebagai game over, ini adalah ritme biologis alami.",
        {"name": "Clinical Triage (TEK_37)", "cost": 1, "impact": "+35% Sisa Progres, +2 Stres, -1 Joy", "effect": "Langsung menyelesaikan 35% sisa target progres tugas di meja, namun menaikkan Stres +2 dan menambah +2 poin ke indikator lelah.", "flavor": "Dalam kondisi kritis, hanya ada satu prioritas: selamatkan tugas sebelum pasien kolaps."},
        bagas_courses, bagas_tasks
    )

    # 3. REZA (CHR-09)
    reza_courses = [
        ["Hukum Acara Pidana & Perdata", "4", "Senin (Cycle 1, 5, 9, 13)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Hukum Perikatan & Kontrak Bisnis", "4", "Rabu (Cycle 2, 6, 10)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Hukum Tata Negara & Konstitusi", "4", "Kamis (Cycle 3, 7, 11)", "Sore", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Praktik Peradilan Semu (Moot Court)", "3", "Jumat (Cycle 4, 8, 12)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +10-20 Poin"],
        ["Filsafat Hukum & Logika Yuridis", "3", "Selasa (Minggu 1, 2, 3)", "Sore", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"],
        ["Hukum Kekayaan Intelektual", "3", "Sabtu (Minggu 1, 2, 3)", "Pagi", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"]
    ]
    reza_tasks = [
        ["TSK-0901", "Resume BAP Saksi Pidana", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-0902", "Surat Dakwaan Alternatif Pidana", "Sedang", "40 Poin / 60 Progres", "Cycle 3 - 7", "Pasti"],
        ["TSK-0903", "Eksepsi Kewenangan Mengadili", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 5", "Sedang"],
        ["TSK-0904", "Klausul Baku Kontrak Digital", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-0905", "Audit Wanprestasi Pengadaan", "Sedang", "40 Poin / 65 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-0906", "Perjanjian Kerahasiaan (NDA)", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Sedang"],
        ["TSK-0907", "Anotasi Putusan MK Uji Materi", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 6", "Pasti"],
        ["TSK-0908", "Makalah Sengketa Lembaga Negara", "Sedang", "40 Poin / 60 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-0909", "Komparasi Sistem Pemilu Terbuka", "Kecil", "20 Poin / 30 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-0910", "Pledoi Pembelaan Sidang Semu", "Kecil", "20 Poin / 35 Progres", "Cycle 2 - 5", "Pasti"],
        ["TSK-0911", "Simulasi Pemeriksaan Silang", "Sedang", "45 Poin / 70 Progres", "Cycle 6 - 10", "Pasti"],
        ["TSK-0912", "Putusan Hakim Vonnis Lengkap", "Besar", "65 Poin / 85 Progres", "Cycle 7 - 11", "Sedang"],
        ["TSK-0913", "Keadilan Distributif John Rawls", "Kecil", "25 Poin / 35 Progres", "Cycle 3 - 6", "Pasti"],
        ["TSK-0914", "Kritik Positivisme Hans Kelsen", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-0915", "Pendaftaran Merek Dagang UKM", "Kecil", "25 Poin / 40 Progres", "Cycle 1 - 5", "Pasti"],
        ["TSK-0916", "Hak Cipta Karya Seni Berbasis AI", "Sedang", "40 Poin / 60 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-0917", "Peninjauan Kembali Novum Baru", "Besar", "65 Poin / 90 Progres", "Cycle 8 - 12", "Sedang"],
        ["TSK-0918", "Restrukturisasi Utang & Kepailitan", "Besar", "70 Poin / 95 Progres", "Cycle 9 - 13", "Kecil"],
        ["TSK-0919", "Berkas Memori Banding Tipikor", "Tugas Akhir", "100 Poin / 100 Progres", "Cycle 5 - 8", "Pool Pasti"],
        ["TSK-0920", "Legal Opinion Akuisisi Korporasi", "Tugas Akhir", "110 Poin / 125 Progres", "Cycle 5 - 8", "Pool Sedang"],
        ["TSK-0921", "Skripsi: Regulasi Digital Assets", "Tugas Akhir", "120 Poin / 150 Progres", "Cycle 5 - 8", "Pool Kecil"]
    ]
    add_char_section(
        "CHR-09", "Reza (Reza Mahendra)", "Fakultas Hukum", "S1 Ilmu Hukum", "ENTP", 21, "Energi 9 · Joy 6 · Stres 1",
        "The Compulsive Vice & Loophole Gambler",
        "Mahasiswa hukum cerdas yang gemar mencari jalan pintas dan sensasi risiko tinggi. Percaya diri berlebih menunda tugas hingga detik akhir, dan memiliki ketergantungan hobi malam.",
        "Reza memiliki dua dinamika risiko tinggi:\n"
        "1. Hobi Negatif Wajib: Setiap 3 Cycle sekali (Cycle 3, 6, 9, 12, 15) di babak Malam, kartu 'Pelarian Hobi Liar' menyusup ke tangan. Jika dimainkan: +4 Joy tapi -3 Energi dan progres tugas berkurang -10. Jika diabaikan: Joy berkurang -1 tiap babak selama 2 Cycle.\n"
        "2. Kartu Joker Pembelok Nasib (TEK_38): Taruhan celah hukum 50:50 (naik ke 75% saat Joy >= 7). Menang: +55 Progres, -3 Stres, +1 Reroll. Kalah: -20 Progres (Revisi total), +4 Stres, -2 Joy.",
        "• ALLOW: Menggunakan kartu Joker di detik genting sebelum sidang tugas akhir.\n"
        "• NOT ALLOW: Dilarang membuat kegagalan Joker langsung Drop Out otomatis; kegagalan berupa pemotongan progres.\n"
        "• DO: Tampilkan animasi koin emas berputar dramatis sebelum kartu Joker membalik.\n"
        "• DON'T: Glorifikasi hobi negatif tanpa memperlihatkan konsekuensi lelah dan kemunduran tugas.",
        {"name": "The Devil's Advocate (TEK_38)", "cost": 2, "impact": "Kalkulasi Risiko Yuridis 50:50", "effect": "Menang: +55 Progres, -3 Stres, +1 Reroll. Kalah: -20 Progres tugas, +4 Stres, -2 Joy. Peluang sukses naik ke 75% jika Joy >= 7.", "flavor": "Di hadapan pengadilan dosen pembimbing, argumen radikal ini bisa jadi mahakarya atau malapetaka."},
        reza_courses, reza_tasks
    )

    # 4. ARKA (CHR-10)
    arka_courses = [
        ["Sistem Tenaga & Mesin Elektrik", "4", "Senin (Cycle 1, 5, 9, 13)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Mikroprosesor & Embedded System", "4", "Selasa (Cycle 2, 6, 10, 14)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Kendali Robotika & Aktuator", "4", "Kamis (Cycle 3, 7, 11)", "Sore", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Pengolahan Sinyal & Sensor Cerdas", "4", "Jumat (Cycle 4, 8, 12)", "Malam", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Medan Elektromagnetik Terapan", "4", "Rabu (Minggu 1, 2, 3, 4)", "Pagi", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"],
        ["Keselamatan K3 Instalasi Industri", "4", "Sabtu (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"]
    ]
    arka_tasks = [
        ["TSK-1001", "Rangkaian Penyearah Gelombang Penuh", "Kecil", "25 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-1002", "Simulasi Aliran Daya Grid Distribusi", "Sedang", "40 Poin / 60 Progres", "Cycle 3 - 7", "Pasti"],
        ["TSK-1003", "Kalkulasi Drop Tegangan Saluran", "Kecil", "20 Poin / 40 Progres", "Cycle 2 - 5", "Sedang"],
        ["TSK-1004", "Driver Sensor Ultrasonik Robotik", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-1005", "Desain PCB Dua Lapis Modul ESP32", "Sedang", "40 Poin / 65 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-1006", "Firmware Low-Power Node Sensor", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Sedang"],
        ["TSK-1007", "Respon Frekuensi Filter Aktif Butterworth", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 6", "Pasti"],
        ["TSK-1008", "Kalibrasi Algoritma PID Manipulator", "Sedang", "45 Poin / 65 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-1009", "Analisis Stabilitas Kriteria Routh-Hurwitz", "Kecil", "25 Poin / 35 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-1010", "Filtering Noise Fast Fourier Transform", "Kecil", "20 Poin / 35 Progres", "Cycle 2 - 5", "Pasti"],
        ["TSK-1011", "Modul ADC Telemetri Nirkabel", "Sedang", "40 Poin / 65 Progres", "Cycle 6 - 10", "Pasti"],
        ["TSK-1012", "Inverter Tiga Fasa Terkendali PWM", "Besar", "65 Poin / 90 Progres", "Cycle 7 - 11", "Sedang"],
        ["TSK-1013", "Audit Grounding Panel Sirkuit", "Kecil", "25 Poin / 35 Progres", "Cycle 3 - 6", "Pasti"],
        ["TSK-1014", "Perambatan Gelombang Pandu Mikro", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-1015", "Analisis Bahaya Sengatan Listrik Arc-Flash", "Kecil", "25 Poin / 40 Progres", "Cycle 1 - 5", "Pasti"],
        ["TSK-1016", "SOP Isolasi Tegangan Menengah Industri", "Sedang", "40 Poin / 60 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-1017", "Sistem Navigasi Robot Pemadam Api", "Besar", "65 Poin / 90 Progres", "Cycle 8 - 12", "Sedang"],
        ["TSK-1018", "Otomasi SCADA Jaringan Sub-Stasiun", "Besar", "75 Poin / 100 Progres", "Cycle 9 - 13", "Kecil"],
        ["TSK-1019", "Lengan Robot 4-DOF Mikrokontroler ARM", "Tugas Akhir", "100 Poin / 100 Progres", "Cycle 9 - 12", "Pool Pasti"],
        ["TSK-1020", "Konversi Energi Surya Cerdas MPPT", "Tugas Akhir", "110 Poin / 125 Progres", "Cycle 9 - 12", "Pool Sedang"],
        ["TSK-1021", "Mobil Otonom Mini Lidar & Neural Network", "Tugas Akhir", "120 Poin / 150 Progres", "Cycle 9 - 12", "Pool Kecil"]
    ]
    add_char_section(
        "CHR-10", "Arka (Arkananta Putra)", "Fakultas Teknik", "Teknik Elektro & Robotika", "INTP", 24, "Energi 9 · Joy 4 · Stres 2",
        "Hardware Overclock & Short Circuit",
        "Mahasiswa elektro jenius yang terbiasa memacu sistem melebihi spesifikasi pabrik. Mampu melipatgandakan progres secara luar biasa namun rentan konslet jika energinya habis.",
        "Arka memiliki saklar operasional Overclock:\n"
        "• Saklar Overclock: Di awal babak, pemain dapat mengaktifkan Overclock: seluruh Progres dan Pemahaman yang diperoleh pada babak tersebut berlipat ganda 2x lipat (100% Boost)!\n"
        "• Biaya Tambahan: Tiap kartu yang dimainkan menghasilkan +1 Stres ekstra akibat beban kerja tinggi.\n"
        "• Risiko Short Circuit: Jika nilai Energi menyentuh angka 0 saat Overclock aktif: salah satu tugas di meja rusak kehilangan -15 Progres pengerjaan (komponen terbakar) dan kartu berbiaya >= 2 Energi terkunci selama 1 babak.",
        "• ALLOW: Mematikan saklar Overclock kapan saja di awal babak jika Energi mulai tipis.\n"
        "• NOT ALLOW: Mengaktifkan Overclock jika Energi saat ini <= 2.\n"
        "• DO: Tampilkan efek visual busur listrik halus warna biru neon di tepi layar saat Overclock aktif.\n"
        "• DON'T: Memberikan penalti short circuit melebihi 15 progres agar run tetap fair.",
        {"name": "Overvolt Surge (TEK_39)", "cost": 3, "impact": "+45 Progres, +10 Pemahaman, +2 Stres", "effect": "Jika sisa Energi tepat bernilai 1 atau 2 setelah memainkan kartu ini, peroleh +1 Kuota Reroll ekstra dan -2 Stres.", "flavor": "Sedikit melewati batas aman tidak masalah, selama gelombang tegangannya tidak meledakkan kapasitor utama."},
        arka_courses, arka_tasks
    )

    # 5. DEWI (CHR-11)
    dewi_courses = [
        ["Analisis Struktur Tak Tentu & Matriks", "4", "Senin (Cycle 1, 5, 9, 13)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Perancangan Struktur Beton Bertulang", "4", "Rabu (Cycle 2, 6, 10, 14)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Mekanika Tanah & Fondasi Dalam", "4", "Kamis (Cycle 3, 7, 11)", "Sore", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Manajemen Konstruksi & K3 Proyek", "4", "Jumat (Cycle 4, 8, 12)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Hidrologi Teknik & Drainase Kota", "4", "Selasa (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"],
        ["Hukum Jasa Konstruksi & Kontrak", "3", "Sabtu (Minggu 1, 2, 3)", "Pagi", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"]
    ]
    dewi_tasks = [
        ["TSK-1101", "Perhitungan Momen Metode Cross", "Kecil", "25 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-1102", "Penulangan Balok Kolom Portal Gempa", "Sedang", "40 Poin / 60 Progres", "Cycle 3 - 7", "Pasti"],
        ["TSK-1103", "Lendutan Balok Girder Jembatan", "Kecil", "20 Poin / 40 Progres", "Cycle 2 - 5", "Sedang"],
        ["TSK-1104", "Daya Dukung Fondasi Tiang Pancang", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-1105", "Uji Geser Triaksial Sampel Lempung", "Sedang", "40 Poin / 65 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-1106", "Penurunan Konsolidasi Tanah Lunak", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Sedang"],
        ["TSK-1107", "Hidrograf Limpasan Banjir Rancangan", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 6", "Pasti"],
        ["TSK-1108", "Kurva S & Jalur Kritis (CPM) Gedung", "Sedang", "45 Poin / 65 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-1109", "Estimasi Rencana Anggaran Biaya (RAB)", "Kecil", "25 Poin / 35 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-1110", "Perencanaan Dimensi Gorong-Gorong", "Kecil", "20 Poin / 35 Progres", "Cycle 2 - 5", "Pasti"],
        ["TSK-1111", "Modelling Saluran Drainase Kali Kota", "Sedang", "40 Poin / 65 Progres", "Cycle 6 - 10", "Pasti"],
        ["TSK-1112", "Jembatan Rangka Baja Bentang Panjang", "Besar", "65 Poin / 90 Progres", "Cycle 7 - 11", "Sedang"],
        ["TSK-1113", "Review Addendum Kontrak FIDIC", "Kecil", "25 Poin / 35 Progres", "Cycle 3 - 6", "Pasti"],
        ["TSK-1114", "Audit Dokumen Klaim Keterlambatan", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-1115", "Analisis Bahaya Runtuh Scaffolding K3", "Kecil", "25 Poin / 40 Progres", "Cycle 1 - 5", "Pasti"],
        ["TSK-1116", "Mitigasi Risiko Longsor Galian Basement", "Sedang", "40 Poin / 60 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-1117", "Kestabilan Lereng & Dinding Penahan", "Besar", "65 Poin / 90 Progres", "Cycle 8 - 12", "Sedang"],
        ["TSK-1118", "DED Gedung Kuliah Terpadu 5 Lantai", "Besar", "75 Poin / 100 Progres", "Cycle 9 - 13", "Kecil"],
        ["TSK-1119", "Struktur Gedung RS 8 Lantai SNI 1726", "Tugas Akhir", "100 Poin / 100 Progres", "Cycle 5 - 8", "Pool Pasti"],
        ["TSK-1120", "Optimasi Jadwal Proyek Flyover BIM", "Tugas Akhir", "110 Poin / 125 Progres", "Cycle 5 - 8", "Pool Sedang"],
        ["TSK-1121", "Analisis Non-Linier Likuefaksi Tanah", "Tugas Akhir", "120 Poin / 150 Progres", "Cycle 5 - 8", "Pool Kecil"]
    ]
    add_char_section(
        "CHR-11", "Dewi (Dewi Maharani)", "Fakultas Teknik Sipil", "S1 Teknik Sipil & Struktur", "ESTJ", 23, "Energi 8 · Joy 5 · Stres 3",
        "Prestressed Resilience & Critical Collapse",
        "Mahasiswi teknik sipil bermental baja yang terorganisir rapi. Menganggap tekanan tugas sebagai beban kompresi yang justru memadatkan fokus kinerjanya.",
        "Dewi memanfaatkan indikator Beban Mental (Mental Burden) di meja:\n"
        "• Prestressed Resilience: Jika Beban Mental >= 4, peroleh bonus +20% Progres Pengerjaan. Jika Beban Mental >= 6, peroleh diskon -1 Biaya Energi dan bonus melonjak menjadi +45% Progres!\n"
        "• Risiko Structural Collapse: Jika Stres Dewi mencapai >= 8 saat Beban Mental >= 6, terjadi keruntuhan struktur: salah satu tugas terbesar retak struktur (target progres bertambah +20 progres revisi ekstra) dan Dewi kehilangan -3 Joy.",
        "• ALLOW: Menumpuk 3 tugas aktif di meja untuk memicu diskon biaya dan lonjakan +45% progres.\n"
        "• NOT ALLOW: Menumpuk lebih dari 3 tugas aktif (batas fisik meja).\n"
        "• DO: Tampilkan animasi retakan halus pada kartu tugas jika mendekati batas Collapse.\n"
        "• DON'T: Menggunakan istilah matematika tensor rumit di teks UI.",
        {"name": "Finite Element Analysis (TEK_40)", "cost": 2, "impact": "+30 Progres, +15 Pemahaman, +1 Stres", "effect": "Membagikan +10 Progres ke seluruh tugas lain di meja dan menurunkan Beban Mental sebesar -2 poin untuk 1 babak.", "flavor": "Ketika beban diurai menjadi elemen-elemen hingga terkecil, tidak ada struktur yang mustahil untuk ditegakkan."},
        dewi_courses, dewi_tasks
    )

    # 6. GENTA (CHR-12)
    genta_courses = [
        ["Termodinamika Teknik Kimia Lanjut", "4", "Senin (Cycle 1, 5, 9, 13)", "Pagi", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Kinetika Reaksi & Perancangan Reaktor", "4", "Selasa (Cycle 2, 6, 10, 14)", "Siang", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Perpindahan Massa & Panas", "4", "Kamis (Cycle 3, 7, 11)", "Sore", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Pengendalian Proses Dinamika Pabrik", "4", "Jumat (Cycle 4, 8, 12)", "Malam", "Playable (In-Cycle)", "-3 E, -2 J, +1 S | +15-25 Poin"],
        ["Perancangan Alat Kimia & Separasi", "4", "Rabu (Minggu 1, 2, 3, 4)", "Siang", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"],
        ["Ekonomi Pabrik & Limbah B3", "4", "Sabtu (Minggu 1, 2, 3, 4)", "Pagi", "Story-Through (Off)", "Otomatis Hadir (0 Biaya)"]
    ]
    genta_tasks = [
        ["TSK-1201", "Kesetimbangan Uap-Cair Sistem Biner", "Kecil", "25 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-1202", "Desain Kolom Distilasi Minyak Bumi", "Sedang", "40 Poin / 60 Progres", "Cycle 3 - 7", "Pasti"],
        ["TSK-1203", "Koefisien Aktivitas Model NRTL", "Kecil", "20 Poin / 40 Progres", "Cycle 2 - 5", "Sedang"],
        ["TSK-1204", "Orde Reaksi Saponifikasi Ester", "Kecil", "20 Poin / 35 Progres", "Cycle 1 - 4", "Pasti"],
        ["TSK-1205", "Optimasi Reaktor CSTR Isotermal", "Sedang", "40 Poin / 65 Progres", "Cycle 4 - 8", "Pasti"],
        ["TSK-1206", "Deaktivasi Katalis Padat Heterogen", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Sedang"],
        ["TSK-1207", "Koefisien Heat Exchanger Shell-Tube", "Kecil", "25 Poin / 40 Progres", "Cycle 2 - 6", "Pasti"],
        ["TSK-1208", "Loop Kontrol Suhu PID Polimerisasi", "Sedang", "45 Poin / 65 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-1209", "Respon Dinamik Tangki Seri Orde Satu", "Kecil", "25 Poin / 35 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-1210", "Neraca Energi Boiler Uap Tekanan Tinggi", "Kecil", "20 Poin / 35 Progres", "Cycle 2 - 5", "Pasti"],
        ["TSK-1211", "Evaporator Efek Ganda Larutan Gula", "Sedang", "40 Poin / 65 Progres", "Cycle 6 - 10", "Pasti"],
        ["TSK-1212", "Kolom Stripping Amonia Limbah B3", "Besar", "65 Poin / 90 Progres", "Cycle 7 - 11", "Sedang"],
        ["TSK-1213", "Neraca Massa Kolom Absorpsi Gas", "Kecil", "25 Poin / 35 Progres", "Cycle 3 - 6", "Pasti"],
        ["TSK-1214", "Ekstraksi Cair-Cair Asam Asetat", "Sedang", "35 Poin / 55 Progres", "Cycle 5 - 9", "Pasti"],
        ["TSK-1215", "Analisis Kelayakan Finansial Pabrik", "Kecil", "25 Poin / 40 Progres", "Cycle 1 - 5", "Pasti"],
        ["TSK-1216", "Perancangan IPAL Anaerobic Baffle", "Sedang", "40 Poin / 60 Progres", "Cycle 6 - 10", "Sedang"],
        ["TSK-1217", "Simulasi Aspen HYSYS Sintesis Metanol", "Besar", "65 Poin / 90 Progres", "Cycle 8 - 12", "Sedang"],
        ["TSK-1218", "Analisis Hazop Tekanan Pabrik Pupuk", "Besar", "75 Poin / 100 Progres", "Cycle 9 - 13", "Kecil"],
        ["TSK-1219", "Pabrik Bioetanol Sawit 50.000 Ton", "Tugas Akhir", "100 Poin / 100 Progres", "Cycle 8 - 9", "Pool Pasti"],
        ["TSK-1220", "Pinch Analysis Alat Penukar Panas", "Tugas Akhir", "110 Poin / 125 Progres", "Cycle 8 - 9", "Pool Sedang"],
        ["TSK-1221", "Reaktor Membran Katalitik Hidrogen", "Tugas Akhir", "120 Poin / 150 Progres", "Cycle 8 - 9", "Pool Kecil"]
    ]
    add_char_section(
        "CHR-12", "Genta (Genta Baskara)", "Fakultas Teknik", "Teknik Kimia & Proses Industri", "ENFP", 24, "Energi 10 · Joy 5 · Stres 1",
        "Exothermic Runaway & Catalytic Cooling",
        "Mahasiswa teknik kimia energik yang mengendalikan ritme belajar seperti reaktor eksotermik. Menghasilkan progres eksponensial dari akumulasi panas, namun rentan meledak jika lupa pendinginan.",
        "Genta memiliki indikator akumulasi Heat (0 s.d. 5 stack):\n"
        "• Catalytic Heat Stacking: Setiap kartu teknik belajar yang dimainkan menghasilkan +1 Stack Heat. Tiap stack Heat memberikan efek katalis kumulatif +12% Progres Pengerjaan (pada 4 stack mencapai +48% Progres!).\n"
        "• Risiko Thermal Runaway: Jika nilai Heat >= 4 di akhir babak tanpa didinginkan, terjadi ledakan termal: seluruh Energi HANGUS menjadi 0 Energi dan Stres melonjak seketika +3 Stres! Seluruh Heat ter-reset ke 0.\n"
        "• Pendinginan Reaktor: Mengambil aksi istirahat atau minum dingin mereduksi -2 Stack Heat dan memulihkan +2 Joy.",
        "• ALLOW: Menahan Heat pada level 3 secara presisi untuk memaksimalkan efisiensi tanpa memicu ledakan.\n"
        "• NOT ALLOW: Akumulasi Heat melebihi kapasitas maksimal 5.\n"
        "• DO: Tampilkan efek distorsi panas tipis (heat haze) di sudut layar saat Heat meningkat.\n"
        "• DON'T: Menyembunyikan hitungan Heat; counter angka Heat harus selalu terbaca jelas.",
        {"name": "Catalytic Cracking (TEK_41)", "cost": 2, "impact": "+25 Progres, +10 Pemahaman, +1 Joy", "effect": "Mengonsumsi seluruh stack Heat saat ini: berikan +15 Progres ekstra per stack Heat yang dikorbankan dan reset Heat menjadi 0 secara aman.", "flavor": "Memecah rantai hidrokarbon panjang menjadi fraksi murni. Melepaskan seluruh energi tanpa meninggalkan jelaga residu."},
        genta_courses, genta_tasks
    )

    # SECTION 9: KOMPENDIUM KARTU EKSKLUSIF
    add_header(doc, "3. Kompendium Kartu Eksklusif Baru (TEK_36 s.d. TEK_41)", level=1)
    card_headers = ["ID", "Nama Kartu", "Pemilik", "Biaya", "Base Stat", "Efek Khusus & Flavor Text"]
    card_widths = [Inches(0.8), Inches(1.5), Inches(1.0), Inches(0.5), Inches(1.2), Inches(2.5)]
    card_rows = [
        ["TEK_36", "Cognitive Reframing", "Tara (CHR-07)", "2 E", "+20 Prog / +5 Paham\n0 Stres / +1 Joy", "Jika Stres >= 5, konversi seluruh Stres di atas 4 menjadi +10 Poin Pemahaman ekstra. (Cemas luruh, pemahaman tumbuh)."],
        ["TEK_37", "Clinical Triage", "Bagas (CHR-08)", "1 E", "+35% Sisa Prog\n+2 Stres / -1 Joy", "Menuntaskan 35% sisa target tugas aktif di meja, namun menambah +2 poin ke indikator lelah kerja beruntun."],
        ["TEK_38", "The Devil's Advocate", "Reza (CHR-09)", "2 E", "Taruhan 50:50\n(75% jika Joy >= 7)", "Menang: +55 Progres, -3 Stres, +1 Reroll. Kalah: -20 Progres (Revisi total), +4 Stres, -2 Joy."],
        ["TEK_39", "Overvolt Surge", "Arka (CHR-10)", "3 E", "+45 Prog / +10 Paham\n+2 Stres / -1 Joy", "Jika sisa Energi tepat bernilai 1 atau 2 setelah kartu ini dimainkan, peroleh +1 Reroll ekstra dan -2 Stres."],
        ["TEK_40", "Finite Element Analysis", "Dewi (CHR-11)", "2 E", "+30 Prog / +15 Paham\n+1 Stres / 0 Joy", "Membagikan +10 Progres ke seluruh tugas lain di meja dan menurunkan Beban Mental sebesar -2 poin untuk 1 babak."],
        ["TEK_41", "Catalytic Cracking", "Genta (CHR-12)", "2 E", "+25 Prog / +10 Paham\n0 Stres / +1 Joy", "Mengonsumsi seluruh stack Heat: berikan +15 Progres ekstra per stack Heat yang dikorbankan dan reset Heat menjadi 0."]
    ]
    tbl_cards = doc.add_table(rows=1, cols=6)
    format_table(tbl_cards, card_widths, card_headers, card_rows)

    doc.add_paragraph().paragraph_format.space_after = Pt(8)

    # SECTION 10: KEPATUHAN ARSITEKTUR
    add_header(doc, "4. Catatan Kepatuhan Arsitektur & Rekomendasi Sinkronisasi", level=1)
    add_para(doc, "1. Format Database Terisolasi: Penambahan CHR-07 s.d. CHR-12 tidak mengubah atau merusak save data lama karena format ID bersifat modular (CHR-07 s.d. CHR-12, TSK-0701 s.d. TSK-1221, dan TEK_36 s.d. TEK_41).")
    add_para(doc, "2. Fungsi Murni di Engine: Logika mekanik khusus (transfusi stat, somatic shutdown, taruhan joker, overclock, critical collapse, heat reaction) wajib ditempatkan sebagai pure functions di 'src/engine/characterTrait.ts' tanpa efek samping React.")
    add_para(doc, "3. Bahasa Ramah Non-Gamer (Hukum 12): Seluruh penamaan teks di antarmuka pengguna menghindari jargon gamer kaku, aljabar mentah, atau kode sistem. Pemain melihat nama asli karakter ('Tara', 'Bagas', 'Reza', 'Arka', 'Dewi', 'Genta') dan istilah kampus nyata.")

    # Save document
    os.makedirs(os.path.dirname(DOCX_OUT_PATH), exist_ok=True)
    doc.save(DOCX_OUT_PATH)
    print(f"Successfully generated Word document at: {DOCX_OUT_PATH}")

if __name__ == "__main__":
    generate_word()
