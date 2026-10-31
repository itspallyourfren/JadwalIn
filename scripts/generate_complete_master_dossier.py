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
    r"D:\JadwalIn\docs\DOKUMEN_SPESIFIKASI_6_KARAKTER_EXPERT_CHR07_CHR12.docx"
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
r_sub = p_top.add_run("DOKUMEN SPESIFIKASI ARSITEKTUR & DESAIN GAMEPLAY (SINGLE SOURCE OF TRUTH)\n")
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
    ["CHR-07\nBhumi", "Fak. Psikologi\nS1 Psikologi", "22", "21 Tugas", "E: 8\nJ: 5\nS: 3", "Adaptive Mind & Energize: Konversi tiap poin Stres mandiri via Adapt (1x/cycle), simpan energi ekstra (energyReserve), buff Conscious/Subconscious. Risiko: Overwhelmed (1-5 Burden/Adapt, +0.75%/stack).", "TEK_36\nAdapt\n(0 Energi)"],
    ["CHR-08\nMahika", "Fak. Kedokteran\nS1 Pend. Dokter", "24", "24 Tugas\n(Prasyarat & OSCE)", "E: 10\nJ: 4\nS: 2", "Quick Learner & Triage: Pasif Triage (+15%/+30%/+45%), Veni Vidi Vici (+3% Paham/+4% Prog per tugas), +50% Energi istirahat saat 0 Critical, larangan Aturan 85%. Risiko: 5 stack Critical -> Code Blue.", "TEK_37\nRevival\n(1 Energi)"],
    ["CHR-09\nRendra", "Fak. Hukum\nS1 Ilmu Hukum", "21", "21 Tugas", "E: 9\nJ: 6\nS: 1", "The Joker & The Court: Deck awal 5 teknik + 1 Devil. Peluang 30% kartu menyamar jadi Devil (0 Energi, 50:50 teknik asli vs 28 efek Devil). Tiap teknik biasa +1 stack Devil (+1.5% peluang The Court 7 Tarot). Cap pemahaman 200.", "TEK_38\nThe Devil Himself\n(0 Energi)"],
    ["CHR-10\nRasheed", "Fak. Teknik\nS1 Robotika & AI", "24", "26 Tugas\n(Ekstra)", "E: 9\nJ: 4\nS: 2", "Autonomous Sub-Agent: Slot AI otonom (+8 s.d. +15 progres/babak). Degradasi model, crash diperbaiki lewat 1 papan puzzle Sudoku 6×6 berfitur 3x Hint Debugger (lewati 1 cycle). Imun EVT_01 & EVT_04.", "Tanpa Kartu Eksklusif\n(Vanilla Overhaul)"],
    ["CHR-11\nNindya", "FTSP\nS1 Arsitektur", "23", "16 Tugas\n(Dominan Besar)", "E: 8\nJ: 5\nS: 3", "Studio Asistensi & Daya Dukung: Scale Lock 4 tugas kecil awal, Beban Mental kritis (-1 E & +50%), Asistensi Dosen dinamis (ACC vs Coret Merah), Karantina Studio otomatis cycle 4, 8, 12, 16.", "Tanpa Kartu Eksklusif\n(Vanilla Overhaul)"],
    ["CHR-12\nPia", "FMIPA\nS1 Kimia Murni", "24", "21 Tugas", "E: 10\nJ: 5\nS: 1", "Trifecta Reagen Kimia (Invoker): Pop-up wajib di awal Chapter meracik 3 botol [H⁺], [OH⁻], [Cat] menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris (buff/debuff 4 cycle).", "Tanpa Kartu Eksklusif\n(Aktivasi Tiap Chapter)"]
]
tbl_comp = doc.add_table(rows=1, cols=7)
format_table(tbl_comp, comp_widths, comp_headers, comp_rows)

# ==============================================================================
# DOSSIER CHR-07 BHUMI
# ==============================================================================
add_header(doc, "Dossier Karakter: CHR-07 — Bhumi (Fakultas Psikologi)", level=1)
add_para(doc, "Fakultas Psikologi — S1 Psikologi | MBTI: INFJ | Total Beban: 22 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3", bold_prefix="Identitas:")
add_para(doc, "Mahasiswa psikologi peka yang menunda tugas bukan karena malas, melainkan overthinking dan ketegangan mental eksistensial. Memiliki kemampuan menata energi psikisnya secara dinamis. Bhumi dapat beradaptasi dengan kondisi apa pun yang dihadapinya, mengatur kondisi mental dirinya sendiri, namun itu tidak sepenuhnya baik bagi dirinya.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Adaptive Mind, Energize, & Overwhelmed", level=2)
add_para(doc,
    "1. Kartu Eksklusif Adapt (TEK_36) & Aturan Draw (3 Kartu Teknik + 1 Adapt = 4 Kartu di Tangan):\n"
    "   • Bhumi memiliki kartu eksklusif Adapt (TEK_36) berbiaya 0 Energi yang membantunya mengonversi Stres menjadi stat-stat lain, sehingga ia dapat terus memainkan kartu teknik tanpa perlu istirahat khusus atau menyelamatkan diri saat terpojok.\n"
    "   • Selama kartu Adapt belum digunakan pada cycle tersebut, Bhumi SELALU men-draw kartu Adapt sebagai kartu ke-4 ekstra di setiap babak (3 kartu teknik reguler + 1 kartu Adapt = total 4 kartu di tangan). Kartu Adapt dibatasi HANYA DAPAT DIGUNAKAN 1X DALAM SETIAP CYCLE (HARI). Begitu dimainkan, kartu Adapt langsung lenyap dari tangan (menyisakan 3 kartu teknik reguler) dan tidak akan muncul lagi di sisa babak pada cycle tersebut (di sisa babak cycle itu Bhumi men-draw 3 kartu teknik reguler seperti biasa).\n"
    "   • Penggunaan kartu Adapt TIDAK melewati babak: setelah mengeksekusi kartu Adapt, pemain tetap berada di babak yang sama untuk langsung menikmati hasil konversinya dan melanjutkan memilih dari 3 kartu teknik di tangan.\n"
    "   • Syarat Penggunaan: Kartu Adapt TERKUNCI apabila Stres Bhumi saat ini = 0 (wajib memiliki minimal 1 Stres) atau ketika Bhumi sedang mengalami kondisi Overwhelmed.\n\n"
    "2. Tabel Probabilitas Konversi Mandiri (Per 1 Poin Stres):\n"
    "   Saat Adapt digunakan, seluruh poin Stres yang dimiliki Bhumi dikonversi secara acak. Perhitungan diundi per masing-masing 1 poin Stres secara independen (bukan dihitung kolektif satu paket):\n"
    "   • 30% kesempatan: Tetap menjadi Stres 1:1 (1 Stres tetap menjadi 1 Stres)\n"
    "   • 25% kesempatan: Diubah menjadi Energi 1:1 (1 Stres menjadi 1 Energi)\n"
    "   • 20% kesempatan: Diubah menjadi Joy 1:1 (1 Stres menjadi 1 Joy)\n"
    "   • 10% kesempatan: Diubah menjadi Energi 1:2 (1 Stres menjadi 2 Energi)\n"
    "   • 5% kesempatan: Diubah menjadi Joy 2:1 (2 Stres menjadi 1 Joy; dihitung proporsional 1 Stres = 0.5 Joy lalu dibulatkan ke bawah pada total akhir konversi)\n"
    "   • 5% kesempatan: Memburuk menjadi Stres 1:3 (1 Stres menjadi 3 Stres, dipotong maksimal pada batas stat 10)\n"
    "   • 5% kesempatan: JACKPOT! Diubah menjadi Energi 1:6 (1 Stres menjadi 6 Energi!)\n\n"
    "3. Efek Pasif 'Energize' (Tabungan Energi Cadangan / energyReserve):\n"
    "   • Seluruh Energi yang didapatkan dari efek kartu Adapt PASTI tersimpan oleh Bhumi. Meskipun Energi reguler Bhumi sudah mencapai 10, ia tetap menyimpan energi tambahan hasil Adapt melewati batas maksimum 10 tanpa batas atas (unlimited), dan cadangan ini TIDAK AKAN EXPIRE (baru berkurang saat dipakai).\n"
    "   • Secara sistem, energi ekstra ini disimpan di variabel cadangan terpisah (energyReserve, ditampilkan di UI seperti '7 (+4)'). Saat memainkan kartu berbiaya Energi, cadangan energyReserve DIKONSUMSI LEBIH DULU sampai habis, barulah memotong Energi reguler (0–10).\n\n"
    "4. Buff Pasca-Adapt ('Conscious' & 'Subconscious'):\n"
    "   • Conscious: Apabila setelah menggunakan Adapt nilai Stres Bhumi kurang dari 3 (yaitu bernilai 1 atau 2), ia mengaktifkan buff positif 'Conscious' yang meningkatkan perolehan Pemahaman sebesar +15%.\n"
    "   • Subconscious: Apabila setelah menggunakan Adapt nilai Stres Bhumi mencapai tepat 0, daripada mengaktifkan Conscious, ia mengaktifkan buff 'Subconscious' yang meningkatkan SEMUA efek yang didapatkannya selama sisa cycle (hari) sebesar +20%. Ini memengaruhi seluruh efek pada Bhumi: baik buff positif, debuff negatif, perolehan Joy, Stres, Energi, Pemahaman, maupun Progres pengerjaan (biaya kartu tetap normal).\n"
    "   • Kedua buff tersebut bertahan hingga cycle berakhir, dan Bhumi dapat mengaktifkannya kembali di cycle berikutnya apabila kembali mencapai kondisi tersebut.\n\n"
    "5. Akumulasi Stack 'Burden' & Kondisi Prioritas Tertinggi 'Overwhelmed':\n"
    "   • Setiap 1x penggunaan kartu Adapt akan memberikan 1 s.d. 5 stack 'Burden' secara acak.\n"
    "   • Setiap 1 stack Burden meningkatkan +0.75% kemungkinan Bhumi untuk mengalami kondisi 'Overwhelmed'. Stack Burden tidak memiliki batas maksimal, namun langsung di-reset menjadi 0 apabila Bhumi mengalami Overwhelmed.\n"
    "   • Perhitungan peluang Overwhelmed dievaluasi setiap kali memasuki babak baru.\n"
    "   • Apabila Bhumi terkena Overwhelmed, efek ini berlangsung selama 2 CYCLE KE DEPAN (ditambah sisa babak di cycle aktif sejak efek ini terpicu). Overwhelmed adalah efek PRIORITAS PALING TINGGI dan tidak dapat diganggu gugat oleh efek lainnya:\n"
    "     a) Bhumi TIDAK BISA menggunakan kartu Adapt selama Overwhelmed aktif.\n"
    "     b) Seluruh cadangan energi ekstra (energyReserve) HANGUS TOTAL (di-reset menjadi 0).\n"
    "     c) Stres minimum Bhumi dikunci di angka 6 (tidak dapat turun di bawah 6).\n"
    "     d) Energi maksimum Bhumi dikunci di angka 4 (tidak bisa lebih dari 4).\n"
    "     e) Joy maksimum Bhumi dikunci di angka 1 (tidak bisa lebih dari 1).\n"
    "     f) Seluruh Pemahaman yang didapatkan Bhumi dipotong -50%.\n"
    "     g) Seluruh Progres pengerjaan yang didapatkan Bhumi dipotong -50%."
)
add_callout(doc, "Pedoman Guardrails — Bhumi",
    "• ALLOW: Menggunakan Adapt untuk menghindari Drop Out stres di babak krusial.\n"
    "• NOT ALLOW: Menggunakan Adapt saat Stres = 0 atau saat sedang terkena kondisi Overwhelmed.\n"
    "• DO: Cadangan energi terpisah (energyReserve) dikonsumsi lebih dulu sebelum memotong energi reguler, dan langsung hangus menjadi 0 jika Overwhelmed terpicu.\n"
    "• DON'T: Menggunakan istilah klinis patologis berat di UI pemain; gunakan bahasa ramah mahasiswa.",
    border_color=HEX_ROAST)
add_header(doc, "Kartu Eksklusif: Adapt (TEK_36)", level=2)
add_para(doc, "Biaya: 0 Energi | Batas Pakai: Maksimal 1x per Cycle (selalu di-draw tiap babak sebelum dipakai, tidak melewati babak) | Dampak: Mengonversi seluruh Stres per 1 poin mandiri + memberikan 1–5 stack Burden", bold_prefix="Spesifikasi Kartu:")
add_para(doc, "Membumilah.", bold_prefix="Teks Narasi:", italic=True)

add_header(doc, "Matriks Perkuliahan Bhumi (22 SKS)", level=2)
tbl_c7 = doc.add_table(rows=1, cols=6)
format_table(tbl_c7, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], bhumi_courses)
add_header(doc, "Distribusi 21 Tugas Karakter Bhumi (CHR-07)", level=2)
tbl_t7 = doc.add_table(rows=1, cols=6)
format_table(tbl_t7, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], bhumi_tasks)

# ==============================================================================
# DOSSIER CHR-08 MAHIKA
# ==============================================================================
add_header(doc, "Dossier Karakter: CHR-08 — Mahika (Fakultas Kedokteran)", level=1)
add_para(doc, "Fakultas Kedokteran — S1 Pendidikan Dokter | MBTI: ISTP | Total Beban: 24 SKS | Total Tugas: 24 Tugas (Prasyarat Linier & OSCE Tunggal) | Vitalitas Awal: Energi 10 · Joy 4 · Stres 2", bold_prefix="Identitas:")
add_para(doc, "Mahasiswi kedokteran berdaya tahan luar biasa yang terbiasa kerja marathon. Namun memiliki batas biologis mutlak di mana tubuhnya mogok total jika dipaksa tanpa henti. Menghadapi tugas-tugas klinis berjangka panjang dengan target progres berbeda dari karakter lain (total 24 tugas), memiliki kecerdasan tinggi dan cepat memahami pelajaran, serta jadwal kuliah tatap muka manual yang lebih sedikit (3 Playable In-Cycle & 3 Story-Through Off-Cycle) karena waktunya terserap pada stase bangsal klinis naratif.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Quick Learner, Hard Worker (Triage, Veni Vidi Vici, & Code Blue)", level=2)
add_para(doc,
    "1. Pasif Bawaan 'Triage' (Bonus Progres Berdasarkan Sisa Umur Deadline):\n"
    "   • Mahika membagi durasi deadline tugas (sejak tugas muncul/spawn di Laci Tugas) menjadi 3 bagian sama panjang:\n"
    "     - Bagian ke-1 (1/3 durasi awal): Bonus +15% Progres pengerjaan.\n"
    "     - Bagian ke-2 (1/3 durasi tengah): Bonus +30% Progres pengerjaan.\n"
    "     - Bagian ke-3 (1/3 durasi akhir / sangat mendekati deadline): Bonus +45% Progres pengerjaan!\n"
    "   • Contoh: Jika sebuah tugas memiliki durasi 28 babak, maka dibagi 3 menjadi sekitar 9 babak per bagian. Saat mulai mengerjakan di bagian 1 (hingga tersisa 20 babak menuju deadline), Mahika mendapat +15% Progres; memasuki bagian 2 mendapat +30% Progres; dan di bagian 3 mendapat +45% Progres.\n\n"
    "2. Pasif Bawaan 'Veni, Vidi, Vici' (Scaling Permanen Tanpa Batas):\n"
    "   • Mahika mendapatkan bonus +3% Pemahaman dan +4% Progres pengerjaan secara permanen untuk setiap 1 tugas yang berhasil diselesaikan (tuntas 100%) dalam skala apa pun.\n"
    "   • Pasif ini tidak memiliki batas maksimal dan dapat terus bertumpuk sepanjang permainan.\n\n"
    "3. Alur Prasyarat Linier 24 Tugas, OSCE Tunggal, Larangan Aturan 85%, & Stase Bangsal:\n"
    "   • Mahika memiliki kebutuhan target progres pengerjaan yang lebih tinggi dan berbeda dari karakter lain (total 24 tugas).\n"
    "   • Tugas medis bersifat bertingkat kaku: tugas-tugas prasyarat wajib tuntas 100% terlebih dahulu sebelum tugas lanjutan/besar/OSCE dapat dipindahkan ke meja belajar.\n"
    "   • Tugas Akhir Tunggal (OSCE Nasional): Tidak memiliki variasi opsi skripsi di pool; tugas akhirnya murni 1 ujian komprehensif tunggal yaitu TSK-0824 Ujian Keterampilan Klinis (OSCE Nasional) berbobot 120 Poin Pemahaman dan 260 Target Progres.\n"
    "   • RESTRIKSI KEDOKTERAN (LARANGAN ATURAN 85%): Mahika DILARANG KERAS menggunakan Aturan 85% (Kumpul Nekat) karena standar presisi medis; seluruh tugas wajib tuntas 100% penuh!\n"
    "   • Perkuliahan Manual Lebih Sedikit: Hanya 3 mata kuliah yang hadir aktif In-Cycle (Anatomi, Patologi, Farmakologi; total 11 sesi). Keterampilan Klinis & Bedah Minor dialihkan menjadi Story-Through stase bangsal naratif.\n\n"
    "4. Kerentanan Stres, Bonus Istirahat Prima, & Stack 'Critical':\n"
    "   • Apabila Mahika TIDAK memiliki stack Critical (0 stack), ia mendapatkan BONUS +50% PEMULIHAN ENERGI saat melakukan aksi Istirahat.\n"
    "   • Mahika sangat rapuh terhadap tekanan puncak: setiap babak di mana Mahika memiliki Stres 10 (stres penuh), ia mendapatkan +1 stack 'Critical'.\n"
    "   • Setiap 1 stack Critical mengurangi efektivitas istirahat yang dilakukan Mahika sebesar -20% berupa pengurangan regenerasi Energi dan Joy (TIDAK berpengaruh pada efek pengurangan Stres dari istirahat).\n\n"
    "5. Fase Khusus 'Code Blue' (Saat Mencapai 5 Stack Critical):\n"
    "   • Ketika stack Critical mencapai 5, pada babak berikutnya Mahika otomatis masuk ke fase 'Code Blue':\n"
    "     a) Selama Code Blue terjadi, teks informasi babak di layar (yang biasanya menunjukkan Pagi, Siang, Sore, Malam) berubah menampilkan tulisan 'Code Blue'.\n"
    "     b) Code Blue mengunci Energi dan Joy Mahika tepat di angka 1 (tidak bisa bertambah dan tidak akan berkurang selama Code Blue).\n"
    "     c) Mahika tidak akan mengeluarkan/menarik kartu teknik reguler apa pun (Hand Size = 0), KECUALI 50% kemungkinan memunculkan kartu eksklusifnya yaitu 'Revival' (TEK_37).\n"
    "     d) Mahika TIDAK DAPAT melakukan Reroll selama Code Blue.\n"
    "     e) Setiap babak Mahika mengalami Code Blue, ia mendapatkan +1 Stres tambahan.\n"
    "     f) Apabila kartu Revival tidak keluar, Mahika hanya dapat melakukan Istirahat. Dengan 5 stack Critical (-100% efektivitas), istirahat selama Code Blue 100% memunculkan istirahat khusus 'Spaced Out' yang tidak memberikan efek apa pun.\n"
    "     g) Kuliah aktif (Playable In-Cycle) yang terlewat selama fase Code Blue maupun akibat lompatan babak Revival tetap dihitung BOLOS (absenceCount bertambah).\n\n"
    "6. Aturan Relaksasi & Override Burnout Mahika:\n"
    "   • Di babak reguler (di luar Code Blue), ambang streak Burnout Mahika dilonggarkan dari 3 menjadi 5 babak berturut-turut dengan Stres >= 10 (agar Mahika dapat mengumpulkan 5 stack Critical untuk masuk ke Code Blue).\n"
    "   • Selama berada di dalam fase Code Blue, efek Code Blue meng-override batas ending Burnout: Stres Mahika dapat terus bertambah hingga MELEBIHI 10 (misal 11, 12, dst.) dan Mahika TIDAK AKAN mengalami ending Burnout selama Code Blue berlangsung.\n"
    "   • KECUALI setelah Mahika menggunakan kartu Revival (yang mengurangi -6 Stres), apabila nilai Stres-nya ternyata masih berada di angka >= 10 (jika masih di atas 10, nilainya tetap dibiarkan di atas 10), maka hitungan streak Burnout kembali ke aturan normal (3 babak berturut-turut) dan mulai dihitung berjalan di babak ke-1 sejak Pagi pasca-Revival."
)
add_callout(doc, "Pedoman Guardrails — Mahika",
    "• DO: Berikan +50% pemulihan Energi istirahat saat stack Critical = 0, dan ubah teks indikator babak menjadi 'Code Blue' saat fase Code Blue aktif.\n"
    "• DO: Hanya bisa istirahat ('Spaced Out', 0 efek) untuk skip babak saat Code Blue jika kartu Revival tidak keluar.\n"
    "• DON'T: Mengalami ending Burnout selama berada di dalam fase Code Blue.\n"
    "• NOT ALLOW: Dilarang menggunakan Aturan 85% (Kumpul Nekat).",
    border_color=HEX_ROAST)
add_header(doc, "Kartu Eksklusif: Revival (TEK_37)", level=2)
add_para(doc, "Biaya: 1 Energi | Dampak: -6 Stres, -1 Joy | Peluang Muncul: 50% di setiap babak selama fase Code Blue", bold_prefix="Spesifikasi Kartu:")
add_para(doc, "Mengembalikan Mahika dari kondisi kritis ke kondisi normal, menghilangkan/me-reset seluruh stack Critical menjadi 0, dan keluar dari fase Code Blue. Menggunakan kartu ini langsung men-skip sisa babak hingga Mahika loncat ke babak Pagi di cycle berikutnya (di babak apa pun kartu ini dimainkan). Karena biaya 1 Energi memotong 1 Energi yang sedang terkunci saat Code Blue (1 - 1 = 0), maka saat tiba di babak Pagi cycle berikutnya Energi Mahika menjadi 0. Apabila setelah pengurangan -6 Stres nilainya masih >= 10, nilai Stres tetap dibiarkan dan streak Burnout 3 babak mulai berjalan di babak ke-1.", bold_prefix="Efek Khusus:")
add_para(doc, "Takdir ada bersamaku.", bold_prefix="Teks Narasi:", italic=True)

add_header(doc, "Matriks Perkuliahan Mahika (24 SKS — Hadir Manual Lebih Sedikit)", level=2)
tbl_c8 = doc.add_table(rows=1, cols=6)
format_table(tbl_c8, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], mahika_courses)
add_header(doc, "Distribusi 24 Tugas Karakter Mahika (CHR-08)", level=2)
tbl_t8 = doc.add_table(rows=1, cols=6)
format_table(tbl_t8, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], mahika_tasks)

# ==============================================================================
# DOSSIER CHR-09 RENDRA
# ==============================================================================
add_header(doc, "Dossier Karakter: CHR-09 — Rendra (Fakultas Hukum)", level=1)
add_para(doc, "Fakultas Hukum — S1 Ilmu Hukum | MBTI: ENTP | Total Beban: 21 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 9 · Joy 6 · Stres 1", bold_prefix="Identitas:")
add_para(doc, "Mahasiswa hukum cerdas yang gemar mencari jalan pintas dan sensasi risiko tinggi. Percaya diri berlebih menunda tugas hingga detik akhir, dan memiliki ketergantungan taruhan malam. Batas maksimal Pemahaman per mata kuliah khusus Rendra dinaikkan menjadi 200 poin (karakter lain 120 poin) agar selaras dengan syarat Tugas Akhir hukumnya (140 / 140 / 190 Poin).", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: The Joker & Sidang Malam 'The Court'", level=2)
add_para(doc,
    "1. Komposisi Deck Awal Khusus & Batas Pemahaman 200 Poin:\n"
    "   • Saat memulai permainan, Rendra hanya memiliki 5 kartu teknik reguler dan 1 kartu eksklusifnya (The Devil Himself / TEK_38) di dalam deck (total 6 kartu awal).\n"
    "   • Kapasitas maksimum Poin Pemahaman per mata kuliah Rendra diperluas hingga 200 Poin.\n\n"
    "2. Kartu Penyamar (The Devil Himself / TEK_38) di Babak Reguler:\n"
    "   • Dalam babak reguler, Rendra memiliki 30% kesempatan untuk memunculkan 1 kartu berwujud 'The Devil Himself' di dalam tangannya.\n"
    "   • Kartu yang muncul sebagai The Devil Himself tersebut memiliki peluang 50:50:\n"
    "     - 50% sebenarnya adalah sebuah kartu teknik reguler dari dalam deck Rendra yang disamarkan wujudnya menjadi The Devil Himself.\n"
    "     - 50% benar-benar merupakan kartu The Devil Himself yang sesungguhnya.\n"
    "   • Tidak ada perbedaan visual yang dapat dilihat langsung oleh pemain: keduanya tampil sebagai kartu The Devil Himself dengan deskripsi penuh tanda tanya dan BIAYA 0 ENERGI (GRATIS) — sehingga kartu teknik yang tersamarkan menjadi Devil pun ikut menjadi gratis (0 Energi) demi meningkatkan tensi pertaruhan!\n"
    "   • Apabila kartu tersebut merupakan The Devil Himself yang sebenarnya, 1 efek spesifiknya (dari pool Reguler) SUDAH DITENTUKAN SEJAK AWAL KARTU DI-DRAW (bukan baru di-roll saat kartu dieksekusi).\n\n"
    "3. Akumulasi Stack 'Devil' & Rumus Pemicu 'The Court':\n"
    "   • Setiap kali Rendra memainkan kartu teknik biasa (dan BUKAN kartu eksklusif The Devil Himself), Rendra mendapatkan +1 stack 'Devil' (ditampilkan di HUD).\n"
    "   • Setiap 1 stack Devil memberikan +1.5% kesempatan bagi Rendra untuk memicu babak khusus 'The Court' pada babak Malam berikutnya:\n"
    "     Peluang The Court = Stack Devil × 1.5%\n"
    "   • The Court TIDAK DAPAT terjadi pada babak Malam di Cycle 16 (hari terakhir).\n"
    "   • Begitu The Court terjadi, stack Devil langsung di-reset menjadi 0.\n"
    "   • ATURAN PAUSE STACK: Saat efek buff 'Carpe Diem' ataupun debuff 'Judgement' sedang berlangsung, stack Devil TIDAK AKAN BERTAMBAH DULU, dan baru akan kembali mulai bertambah di cycle berikutnya setelah buff/debuff tersebut berakhir.\n\n"
    "4. Mekanik Babak 'The Court' & 7 Varian Persidangan Tarot:\n"
    "   • Ketika terjadi The Court di babak Malam, Rendra menarik 5 kartu yang SEMUANYA berpenampilan kartu The Devil Himself (penjelasan di pop-up deskripsi penuh tanda tanya).\n"
    "   • Selama The Court berlangsung:\n"
    "     - Teks informasi babak di layar berubah menyesuaikan nama varian The Court yang sedang berlangsung (misal: 'The Fool', 'Death', dll.).\n"
    "     - Rendra TIDAK BISA beristirahat dan tidak bisa Reroll.\n"
    "     - Penggunaan seluruh kartu menjadi 0 Energi (GRATIS). Pemain wajib memilih dan memainkan TEPAT 1 KARTU.\n"
    "     - Pengali varian The Court (×2, ×3, ×4) melipatgandakan SEMUA angka efek kartu yang dipilih (termasuk penalti buruk!).\n"
    "   • Kesempatan Rendra mendapatkan masing-masing dari 7 varian The Court adalah SEIMBANG (1/7):\n"
    "     • The Fool: 4 kartu adalah The Devil Himself berefek Negatif, dan 1 kartu adalah Teknik yang sebenarnya. Kartu apa pun yang dimainkan efeknya dikali 3x lipat (×3). Berhasil mendapatkan kartu Teknik memberikan buff 'Carpe Diem'; memainkan kartu The Devil memberikan debuff 'Judgement'.\n"
    "     • The High Priestess: 3 kartu adalah The Devil Himself berefek Negatif, 1 kartu The Devil berefek Positif, dan 1 kartu adalah Teknik yang sebenarnya. Mendapatkan kartu Devil Negatif atau kartu Teknik efeknya dikali 2x lipat (×2); mendapatkan kartu Devil Positif efeknya dikali 3x lipat (×3). Mendapatkan kartu Teknik atau kartu Devil Positif mengaktifkan buff 'Carpe Diem'; mendapatkan kartu Devil Negatif memberikan debuff 'Judgement'.\n"
    "     • Wheel of Fortune: 4 kartu adalah The Devil Himself KOSONG (tidak memiliki efek instan apa pun), dan 1 kartu adalah Teknik yang sebenarnya. Mendapatkan kartu Teknik yang benar efeknya dikali 4x lipat (×4) dan mengaktifkan buff 'Carpe Diem'; mendapatkan kartu kosong The Devil memberikan debuff 'Judgement'.\n"
    "     • Justice: 3 kartu adalah Teknik yang sebenarnya, dan 2 kartu adalah The Devil Himself berefek Netral. Memilih kartu mana pun akan secara acak melipatgandakan efeknya antara 1x sampai 4x lipat (×1 s.d. ×4). TIDAK memberikan buff Carpe Diem maupun debuff Judgement.\n"
    "     • The Hanged Man: 4 kartu adalah The Devil Himself berefek Netral, dan 1 kartu adalah Teknik yang sebenarnya. Semua efek kartu dikali 2x lipat (×2). Mendapatkan kartu Teknik memberikan buff 'Carpe Diem'. TIDAK ADA debuff Judgement (memilih Devil Netral hanya memicu efek netral ×2 tanpa Judgement).\n"
    "     • The Hermit: 3 kartu adalah The Devil Himself berefek Positif, 1 kartu adalah Teknik yang sebenarnya, dan 1 kartu adalah The Devil berefek Negatif. Semua efek kartu dikali 2x lipat (×2). Mendapatkan kartu Teknik memberikan buff 'Carpe Diem'; mendapatkan kartu Devil Negatif memberikan debuff 'Judgement'; sedangkan mendapatkan kartu Devil Positif TIDAK memberikan buff maupun debuff tambahan.\n"
    "     • Death: Kelima (5) kartu semuanya adalah The Devil Himself berefek Negatif. Semua efek kartu dikali 2x lipat (×2), dan memilih kartu yang mana pun PASTI memberikan debuff 'Judgement'.\n\n"
    "5. Buff 'Carpe Diem' (Berlangsung 1 Cycle Penuh di Hari Berikutnya):\n"
    "   • Energi Rendra berada di angka 10 dan TIDAK AKAN BERKURANG selama 1 cycle penuh (Infinite Energy).\n"
    "   • Semua efek peningkatan Joy menjadi 2x lipat.\n"
    "   • Progres apa pun yang didapatkan akan memberikan cipratan (splash) +30% ke 2 tugas acak lain.\n"
    "   • Pemahaman apa pun yang didapatkan akan memberikan cipratan (splash) +50% ke 4 mata kuliah lain.\n"
    "   • Beban Mental menjadi 0 selama 1 cycle penuh (mengabaikan poin beban dari tugas aktif yang dimiliki).\n"
    "   • Selama Carpe Diem aktif, stack Devil tidak bertambah.\n\n"
    "6. Debuff 'Judgement' (Berlangsung 1 Cycle Penuh di Hari Berikutnya):\n"
    "   • Di babak Pagi setelah The Court, Energi Rendra langsung menjadi 0, dan semua efek regenerasi Energi dipotong -50%.\n"
    "   • Semua efek peningkatan Joy dipotong -50%.\n"
    "   • Semua efek peningkatan Stres ditambah +100% (2x lipat).\n"
    "   • Seluruh Pemahaman dan Progres apa pun yang didapatkan dipotong -70%.\n"
    "   • Selama Judgement aktif, stack Devil tidak bertambah."
)
add_callout(doc, "Pedoman Guardrails — Rendra",
    "• NOT ALLOW: The Court tidak dapat terjadi di babak Malam pada Cycle 16 (hari terakhir).\n"
    "• DO: Tampilkan indikator Stack Devil di HUD pemain, dan hentikan penambahan stack selama Carpe Diem atau Judgement aktif.\n"
    "• DO: Teks header babak saat The Court wajib menampilkan nama Tarot yang aktif (The Fool, Death, dll.).\n"
    "• Pengecualian Matkul Pasif: Penalti -3 Pemahaman untuk seluruh mata kuliah di The Court hanya memotong mata kuliah aktif (Playable In-Cycle), sedangkan mata kuliah pasif (Story-Through Off-Cycle) dikecualikan.",
    border_color=HEX_ROAST)

add_header(doc, "Kartu Eksklusif: The Devil Himself (TEK_38) — Daftar Lengkap 28 Variasi Efek", level=2)
add_para(doc, "Biaya: 0 Energi (Gratis) | Teks deskripsi detail tidak menampilkan informasi efek apa pun kecuali biaya 0 Energi. Efek dibagi menjadi 3 kategori (Positif, Netral, Negatif — peluang kategori seimbang 33.3%), dan di dalam tiap kategori terbagi menjadi efek 'Reguler' (dapat muncul di Babak Reguler MAUPUN di The Court) serta efek khusus 'The Court' (HANYA dapat muncul saat The Court). Persentase masing-masing efek untuk terpilih adalah seimbang dan sudah ditentukan sejak kartu di-draw.", bold_prefix="Spesifikasi Kartu:")
add_para(doc, "The Star, The Sun, The Moon, is I, who conquer The World.", bold_prefix="Teks Narasi:", italic=True)

devil_headers = ["Kategori (33.3%)", "Scope Kemunculan", "No", "Rincian Efek Saat Kartu Dieksekusi (Sebelum Pengali The Court)"]
devil_widths = [Inches(1.2), Inches(1.4), Inches(0.4), Inches(4.5)]
devil_rows = [
    # POSITIF (11 Efek: 6 Reguler + 5 The Court)
    ["POSITIF\n(Total 11 Efek)", "Reguler & The Court", "1", "-3 Stres"],
    ["POSITIF", "Reguler & The Court", "2", "+10 Pemahaman Acak (1 mata kuliah acak)"],
    ["POSITIF", "Reguler & The Court", "3", "+5 Pemahaman Acak (1 mata kuliah acak)"],
    ["POSITIF", "Reguler & The Court", "4", "+2 Joy"],
    ["POSITIF", "Reguler & The Court", "5", "+3 Energi"],
    ["POSITIF", "Reguler & The Court", "6", "+2 Energi"],
    ["POSITIF", "Khusus The Court", "7", "+15 Pemahaman Acak (1 mata kuliah acak)"],
    ["POSITIF", "Khusus The Court", "8", "+2 Kuota Reroll di cycle berikutnya"],
    ["POSITIF", "Khusus The Court", "9", "-2 Beban Mental untuk 1 Cycle"],
    ["POSITIF", "Khusus The Court", "10", "+20 Pemahaman untuk 2 mata kuliah acak"],
    ["POSITIF", "Khusus The Court", "11", "+10 Pemahaman untuk 4 mata kuliah acak"],
    # NETRAL (9 Efek: 5 Reguler + 4 The Court)
    ["NETRAL\n(Total 9 Efek)", "Reguler & The Court", "12", "-10 Pemahaman acak (1 mata kuliah acak), +2 Energi"],
    ["NETRAL", "Reguler & The Court", "13", "-5 Energi, +6 Joy"],
    ["NETRAL", "Reguler & The Court", "14", "+5 Pemahaman acak untuk 2 mata kuliah acak, dan -10 Pemahaman untuk 1 mata kuliah acak"],
    ["NETRAL", "Reguler & The Court", "15", "+2 Energi, +2 Joy, +4 Stres"],
    ["NETRAL", "Reguler & The Court", "16", "+4 Stres"],
    ["NETRAL", "Khusus The Court", "17", "+5 Energi, -5 Pemahaman acak (1 mata kuliah acak)"],
    ["NETRAL", "Khusus The Court", "18", "+2 Stres, -2 Pemahaman acak (1 mata kuliah acak), +3 Joy"],
    ["NETRAL", "Khusus The Court", "19", "+12 Pemahaman acak untuk 1 mata kuliah, -4 Pemahaman acak untuk 3 mata kuliah"],
    ["NETRAL", "Khusus The Court", "20", "+20 Pemahaman acak untuk 2 mata kuliah, -20 Pemahaman acak untuk 1 mata kuliah"],
    # NEGATIF (8 Efek: 5 Reguler + 3 The Court)
    ["NEGATIF\n(Total 8 Efek)", "Reguler & The Court", "21", "-3 Joy"],
    ["NEGATIF", "Reguler & The Court", "22", "+4 Stres"],
    ["NEGATIF", "Reguler & The Court", "23", "-6 Energi"],
    ["NEGATIF", "Reguler & The Court", "24", "-8 Pemahaman untuk 1 mata kuliah acak"],
    ["NEGATIF", "Reguler & The Court", "25", "-10 Pemahaman untuk seluruh mata kuliah dari tugas yang ada di pinned/meja (aktif ataupun tidak; jika tidak ada tugas di-pin, maka tidak ada yang terkena pengurangan)"],
    ["NEGATIF", "Khusus The Court", "26", "Me-reset Pemahaman dari 1 mata kuliah acak menjadi 0"],
    ["NEGATIF", "Khusus The Court", "27", "-10 Pemahaman untuk 4 mata kuliah acak"],
    ["NEGATIF", "Khusus The Court", "28", "-3 Pemahaman untuk seluruh mata kuliah aktif (selain yang pasif / Story-Through Off-Cycle)"]
]
tbl_devil = doc.add_table(rows=1, cols=4)
format_table(tbl_devil, devil_widths, devil_headers, devil_rows)

add_header(doc, "Matriks Perkuliahan Rendra (21 SKS)", level=2)
tbl_c9 = doc.add_table(rows=1, cols=6)
format_table(tbl_c9, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], rendra_courses)
add_header(doc, "Distribusi 21 Tugas Karakter Rendra (CHR-09)", level=2)
tbl_t9 = doc.add_table(rows=1, cols=6)
format_table(tbl_t9, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], rendra_tasks)

# ==============================================================================
# DOSSIER CHR-10 RASHEED
# ==============================================================================
add_header(doc, "Dossier Karakter: CHR-10 — Rasheed (Fakultas Teknik)", level=1)
add_para(doc, "Fakultas Teknik — S1 Rekayasa Robotika & Kecerdasan Buatan | MBTI: INTP | Total Beban: 24 SKS | Total Tugas: 26 Tugas (Maksimal Masif) | Vitalitas Awal: Energi 9 · Joy 4 · Stres 2", bold_prefix="Identitas:")
add_para(doc, "Mahasiswa AI visioner yang membangun asisten lokal (co-pilot bot) mandiri untuk membantunya menyelesaikan beban perkuliahan yang masif. Memiliki bank tugas terbanyak (26 tugas) dengan target progres tinggi, tetapi dapat mengeksekusi dua tugas sekaligus secara paralel. Proyek Tugas Akhir robotika cerdasnya mulai muncul di antara hari ke-5 sampai ke-8 perkuliahan (Cycle 5–8), namun membutuhkan penyelesaian modul program dasar terlebih dahulu.", bold_prefix="Latar Persona & Arketipe:")
add_header(doc, "Mekanik Utama: Autonomous Sub-Agent (Co-Pilot AI) & Crash Sudoku 6×6", level=2)
add_para(doc, "STATUS KARTU EKSKLUSIF: TANPA KARTU EKSKLUSIF (Merombak sistem Stage/Desk dan alur waktu).\n"
              "1. Mekanisme Dual-Task di Meja: Slot 1 (Manual - Rasheed memainkan kartu reguler) dan Slot 2 (Autonomous - AI Co-Pilot yang berjalan otomatis di background).\n"
              "2. Kompatibilitas Tugas & Splash Progress Linier: Tugas berlabel [AI] dapat dipasang ke Slot AI. Setiap tugas kecil dasar yang tuntas memberikan 'Splash Progress' sebesar +10% s.d. +15% ke tugas besar/TA terkait. Setelah semua modul dasar tuntas, barulah tugas besar/TA terbuka dan siap dikerjakan di meja!\n"
              "3. Progres Otonom AI: Setiap pergantian babak (Pagi ➔ Siang ➔ Sore ➔ Malam), AI menghasilkan +8 s.d. +15 Progres pengerjaan secara acak pada tugas di Slot AI tanpa memotong Energi Rasheed.\n"
              "4. Imunitas Event Kampus Otomatis: Secara sistem, Rasheed TIDAK BISA MENDAPATKAN EVENT EVT_01 ('Jurus Kilat Prompt AI vs Riset Mandiri') dan EVT_04 ('War Perpus vs Jebol Dompet') karena ia selalu mengandalkan komputasi AI lokal mandiri.\n"
              "5. Degradasi Model & Risiko Crash: Tiap babak AI bekerja, parameter driftRisk bertambah +5%. Evaluasi akhir babak: Halusinasi (15% peluang: tugas mundur -10 progres, Stres +1), Out of Context (10% peluang: AI macet 2 babak kecuali di-refine dengan 1 Energi), dan Catastrophic Crash (5% peluang akumulatif).\n"
              "6. Protokol Perbaikan Crash (1 Papan Sudoku 6×6 Berfitur Hint Debugger): Saat crash total, AI mati. Rasheed wajib menyelesaikan 1 papan puzzle Sudoku 6×6 (sub-grid 3×2, angka 1 s.d. 6) yang di-generate prosedural secara acak. Pemain dibekali fitur 3x 'Minta Bantuan Debugger' (membocorkan 1 angka yang benar secara acak jika kesulitan). Proses perbaikan ini MELOMPATI 1 CYCLE PENUH (4 BABAK TERLEWAT) dan kuliah yang terlewat DIHITUNG BOLOS (absenceCount bertambah)!")
add_callout(doc, "Pedoman Guardrails — Rasheed", "• ALLOW: Memindahkan tugas [AI] antar slot meja belajar.\n• KEBAL EVENT: Imun otomatis terhadap kemunculan EVT_01 dan EVT_04.\n• HUKUMAN: Melompati 1 Cycle penuh jika AI crash total (setelah menyelesaikan 1 papan Sudoku 6×6) dan kuliah terlewat dihitung bolos.", border_color=HEX_ROAST)

add_header(doc, "Matriks Perkuliahan Rasheed (24 SKS)", level=2)
tbl_c10 = doc.add_table(rows=1, cols=6)
format_table(tbl_c10, [Inches(1.8), Inches(0.4), Inches(1.3), Inches(0.7), Inches(1.3), Inches(1.5)], ["Mata Kuliah", "SKS", "Hari & Cycle", "Babak", "Tipe Sesi", "Dampak Sesi"], rasheed_courses)
add_header(doc, "Distribusi 26 Tugas Karakter Rasheed (CHR-10)", level=2)
tbl_t10 = doc.add_table(rows=1, cols=6)
format_table(tbl_t10, [Inches(0.9), Inches(2.5), Inches(0.7), Inches(1.3), Inches(0.9), Inches(0.7)], ["ID", "Nama Tugas", "Skala", "Target Pemahaman / Progres", "Rentang Cycle", "Peluang"], rasheed_tasks)

# ==============================================================================
# DOSSIER CHR-11 NINDYA
# ==============================================================================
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

# ==============================================================================
# DOSSIER CHR-12 PIA
# ==============================================================================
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
    ["TEK_36", "Adapt", "Bhumi (CHR-07)", "0 E", "Gacha Konversi Stres Mandiri (1x/Cycle)", "Mengonversi tiap 1 poin Stres mandiri (30% tetap, 25% 1E, 20% 1J, 10% 2E, 5% 0.5J, 5% 3S, 5% Jackpot 6E). Simpan ke energyReserve. Tambah 1-5 Burden (+0.75%/stack Overwhelmed). (Membumilah)."],
    ["TEK_37", "Revival", "Mahika (CHR-08)", "1 E", "-6 Stres / -1 Joy\n(Pagi Cycle Berikutnya)", "Muncul 50% saat Code Blue. Keluar dari Code Blue, reset Critical ke 0, loncat ke Pagi cycle berikutnya dengan Energi = 0 (1E terkunci dikurangi 1E biaya). (Takdir ada bersamaku)."],
    ["TEK_38", "The Devil Himself", "Rendra (CHR-09)", "0 E", "Peluang 3 Kategori (28 Efek: Reguler & The Court)", "Biaya 0 Energi (teknik yang tersamar jadi Devil ikut gratis 0 E). Efek ditentukan saat draw. Tiap teknik biasa +1 stack Devil (+1.5% The Court 7 Tarot). (The Star, The Sun, The Moon, is I, who conquer The World)."],
    ["-", "Tanpa Kartu Eksklusif", "Rasheed (CHR-10)", "-", "Autonomous AI Co-Pilot", "Memodifikasi Stage/Desk dengan Slot AI otonom (+8 s.d. +15 progres/babak). Crash diperbaiki lewat 1 papan Sudoku 6×6 berfitur 3x Hint Debugger (lewati 1 cycle). Imun EVT_01 & EVT_04."],
    ["-", "Tanpa Kartu Eksklusif", "Nindya (CHR-11)", "-", "Meja Asistensi & Karantina Studio", "16 tugas dominan Besar (Scale Lock 4 tugas kecil awal). Beban Mental kritis diskon -1 E & +50% progres. Asistensi dinamis min(95%, 40% + 0.5*Paham). Studio otomatis cycle 4, 8, 12, 16."],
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
