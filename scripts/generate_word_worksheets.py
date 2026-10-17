import os
import shutil
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

DOCS_DIR = "d:/JadwalIn/docs"
EXTERNAL_DOCS_DIR = "D:/Documents/JadwalIn Docs"

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=80, bottom=80, left=120, right=120):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def set_table_borders(table, color="CBD5E1", sz="6", val="single"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(f'<w:tblBorders {nsdecls("w")}><w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:left w:val="none"/><w:right w:val="none"/><w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideV w:val="none"/></w:tblBorders>')
    tblPr.append(borders)

def set_callout_border(cell, color="0284C7", sz="24"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="none"/><w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="none"/><w:right w:val="none"/></w:tcBorders>')
    tcPr.append(borders)

def add_header_banner(doc, subtitle_top, title_main, subtitle_bottom):
    p_inst = doc.add_paragraph()
    p_inst.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_inst.paragraph_format.space_after = Pt(2)
    r1 = p_inst.add_run("PROGRAM STUDI PSIKOLOGI — FAKULTAS ILMU PENDIDIKAN — UNIVERSITAS PENDIDIKAN INDONESIA\n")
    r1.font.name, r1.font.size, r1.font.bold, r1.font.color.rgb = "Arial", Pt(9), True, RGBColor(0x4B, 0x55, 0x63)
    r2 = p_inst.add_run(subtitle_top + "\n")
    r2.font.name, r2.font.size, r2.font.bold, r2.font.color.rgb = "Arial", Pt(8.5), True, RGBColor(0x03, 0x69, 0xA1)

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_after = Pt(3)
    rt = p_title.add_run(title_main)
    rt.font.name, rt.font.size, rt.font.bold, rt.font.color.rgb = "Arial", Pt(12.5), True, RGBColor(0x0F, 0x17, 0x2A)

    p_sub = doc.add_paragraph()
    p_sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_sub.paragraph_format.space_after = Pt(8)
    rsub = p_sub.add_run(subtitle_bottom)
    rsub.font.name, rsub.font.size, rsub.font.italic, rsub.font.color.rgb = "Arial", Pt(8), True, RGBColor(0x47, 0x55, 0x69)

def add_section_heading(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before, p.paragraph_format.space_after = Pt(8), Pt(3)
    r = p.add_run(text)
    r.font.name, r.font.size, r.font.bold, r.font.color.rgb = "Arial", Pt(9.5), True, RGBColor(0x03, 0x69, 0xA1)
    return p

def style_Header_Row(table, headers, font_size=8):
    for col_idx, text in enumerate(headers):
        cell = table.cell(0, col_idx)
        set_cell_background(cell, "0F172A")
        set_cell_margins(cell, top=80, bottom=80, left=90, right=90)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(text)
        r.font.name, r.font.size, r.font.bold, r.font.color.rgb = "Arial", Pt(font_size), True, RGBColor(0xFF, 0xFF, 0xFF)

def populate_table_rows(table, rows_data, font_size=8, center_cols=()):
    for row_idx, data in enumerate(rows_data, start=1):
        for col_idx, text in enumerate(data):
            cell = table.cell(row_idx, col_idx)
            set_cell_background(cell, "FFFFFF" if row_idx % 2 == 1 else "F8FAFC")
            set_cell_margins(cell, top=65, bottom=65, left=90, right=90)
            p = cell.paragraphs[0]
            if col_idx in center_cols:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            r = p.add_run(text)
            r.font.name, r.font.size = "Arial", Pt(font_size)
            if col_idx == 0:
                r.font.bold = True

def add_formula_box(doc, title, formula_lines, border_color="0284C7", bg_color="F0F9FF"):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.cell(0, 0)
    set_cell_background(cell, bg_color)
    set_callout_border(cell, color=border_color, sz="20")
    set_cell_margins(cell, top=70, bottom=70, left=110, right=110)
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(2)
    r_title = p.add_run(title + "\n")
    r_title.font.name, r_title.font.size, r_title.font.bold, r_title.font.color.rgb = "Arial", Pt(8.5), True, RGBColor(0x0F, 0x17, 0x2A)
    for idx, line in enumerate(formula_lines):
        r_line = p.add_run(line + ("\n" if idx < len(formula_lines) - 1 else ""))
        r_line.font.name = "Consolas" if ("=" in line or "|" in line) else "Arial"
        r_line.font.size, r_line.font.color.rgb = Pt(8), RGBColor(0x1E, 0x29, 0x3B)
    doc.add_paragraph().paragraph_format.space_after = Pt(3)

# ==============================================================================
# 1. GENERATE LK-01: AUDIT REGULASI DIRI & TELEMETRI KELOMPOK (JEDA ANTAR-RUN)
# ==============================================================================
def build_lk01():
    doc = docx.Document()
    for s in doc.sections:
        s.top_margin = Inches(0.5)
        s.bottom_margin = Inches(0.5)
        s.left_margin = Inches(0.6)
        s.right_margin = Inches(0.6)

    add_header_banner(
        doc,
        "PRAKTIKUM INTERVENSI PELATIHAN PENGEMBANGAN DIRI (UAS 2026) — SESI TATAP MUKA 90 MENIT",
        "LEMBAR KERJA LK-01: AUDIT REGULASI DIRI, TELEMETRI LATENSI, & STRATEGI RUN #2",
        "Dasar Konstruk: Multidimensional Academic Procrastination Scale (MAPS-15; Taqiyah & Syahputra, 2025)\nWaktu Pengerjaan: Menit ke-40 s.d. 55 (Diskusi Kelompok Pasca-Simulasi Baseline Run #1)"
    )

    tbl_id = doc.add_table(rows=2, cols=2)
    tbl_id.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_id)
    for row in tbl_id.rows:
        for cell in row.cells:
            set_cell_background(cell, "F8FAFC")
            set_cell_margins(cell, top=60, bottom=60, left=100, right=100)
    tbl_id.cell(0, 0).paragraphs[0].add_run("Kode Kelompok: KEL - [ _____ ]   Karakter Run #1: __________________").font.size = Pt(8.5)
    tbl_id.cell(0, 1).paragraphs[0].add_run("Capaian Run #1 -> IPK: [ _____ ]   Skor: [ _______ ]   Status: LULUS / GUGUR").font.size = Pt(8.5)
    tbl_id.cell(1, 0).paragraphs[0].add_run("Anggota Tim: 1. ____________  2. ____________  3. ____________").font.size = Pt(8)
    tbl_id.cell(1, 1).paragraphs[0].add_run("Status Kode Rapor Run #1: [  ] Sudah Disalin ke Google Form Kelas").font.size = Pt(8)

    add_section_heading(doc, "BAGIAN A: REKAMAN TELEMETRI 3 DIMENSI MAPS-15 & KECEPATAN KEPUTUSAN (RUN #1)")
    tbl_diag = doc.add_table(rows=4, cols=4)
    tbl_diag.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_diag)
    style_Header_Row(tbl_diag, ["Dimensi MAPS-15", "Definisi Perilaku di Simulasi", "Skor Run #1", "Bukti Fakta Telemetri di Layar Game"])
    populate_table_rows(tbl_diag, [
        ("1. Inisiasi Tugas\n(Core Procrastination - LO1)", "Kecepatan menyentuh tugas baru sejak masuk ke meja belajar tanpa menunda.", "[ _____ ] / 100\n[ ] Optimal\n[ ] Waspada\n[ ] Perhatian", "Rata-rata tunda sentuh: _____ babak\nTugas mengendap (>=4 babak): _____ tugas"),
        ("2. Manajemen Waktu & Beban\n(Poor Time Management - LO2)", "Kemampuan mencicil sebelum sisa <=4 babak dan mencegah Overload malam.", "[ _____ ] / 100\n[ ] Optimal\n[ ] Waspada\n[ ] Perhatian", "Aksi mepet tenggat (<=4 babak): _____ %\nMalam Overload (Beban >=8): _____ malam"),
        ("3. Ketahanan Fokus\n(Work Disconnection - LO3)", "Konsistensi menuntaskan 1 tugas tanpa melompat-lompat atau tergoda event.", "[ _____ ] / 100\n[ ] Optimal\n[ ] Waspada\n[ ] Perhatian", "Pindah tugas belum tuntas (SWTCH): _____ x\nTergoda opsi distraksi event: _____ kali"),
    ], font_size=7.8, center_cols=(2,))

    doc.add_paragraph().paragraph_format.space_after = Pt(3)
    tbl_lat = doc.add_table(rows=2, cols=4)
    tbl_lat.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_lat)
    style_Header_Row(tbl_lat, ["Arketipe Dominan Tim (ARCH)", "Tempo & Latensi Rata-Rata", "Latensi per Chapter (Detik)", "Rasio Aksi (64 Babak)"])
    populate_table_rows(tbl_lat, [
        ("[ ] STRATEGIC   [ ] HESITANT\n[ ] DEADLINER   [ ] SWAPPER", "Rata-rata: _____ dtk/aksi\nImpulsif (<2.5s): _____% | Ragu (>15s): _____%", "Ch1: _____s | Ch2: _____s\nCh3: _____s | Ch4: _____s", "Kartu (C): _____ x\nRehat (R): _____ x | Kuliah (L): _____ x")
    ], font_size=7.8)

    add_section_heading(doc, "BAGIAN B: PEMBEDAHAN AKAR MASALAH & RENCANA 3 KARTU TEKNIK UNTUK RUN #2")
    p_q1 = doc.add_paragraph()
    p_q1.paragraph_format.space_after = Pt(3)
    r_q1 = p_q1.add_run(
        "1. Evaluasi Titik Buta (Blind Spot) Kelompok di Run #1:\n"
        "   Mengapa arketipe tersebut muncul? Pada chapter berapa waktu berpikir tim mulai panik/terburu-buru atau justru macet?\n"
        "   Jawaban Tim: _____________________________________________________________________________________________\n"
        "   _________________________________________________________________________________________________________"
    )
    r_q1.font.name = "Arial"
    r_q1.font.size = Pt(8)

    tbl_strat = doc.add_table(rows=4, cols=3)
    tbl_strat.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_strat)
    style_Header_Row(tbl_strat, ["3 Kartu Teknik Incaran (Cek Katalog Game)", "Kategori & Target Dimensi", "Aturan Pakai Spesifik di Run #2"])
    populate_table_rows(tbl_strat, [
        ("1. ________________________________\n   (Contoh: TEK_31 5-Second Rule)", "[ ] Inisiasi (LO1)\n[ ] Rencana (LO2)  [ ] Perisai (LO3)", "Dipakai saat: ____________________________\nTujuan efek: _____________________________"),
        ("2. ________________________________\n   (Contoh: TEK_02 Task Chunking)", "[ ] Inisiasi (LO1)\n[ ] Rencana (LO2)  [ ] Perisai (LO3)", "Dipakai saat: ____________________________\nTujuan efek: _____________________________"),
        ("3. ________________________________\n   (Contoh: TEK_01 Pomodoro / TEK_13 WOOP)", "[ ] Inisiasi (LO1)\n[ ] Rencana (LO2)  [ ] Perisai (LO3)", "Dipakai saat: ____________________________\nTujuan efek: _____________________________"),
    ], font_size=7.5)

    p_rule = doc.add_paragraph()
    p_rule.paragraph_format.space_before = Pt(5)
    p_rule.paragraph_format.space_after = Pt(0)
    r_rule = p_rule.add_run(
        "Kesepakatan Komitmen Kelompok Sebelum Memulai Run #2 (Centang yang disepakati):\n"
        "[  ] Sentuh Tugas Baru Maksimal 2 Babak Sejak Masuk   [  ] Batasi Tugas Aktif Maksimal 2 agar Beban Mental Aman   [  ] Hindari Pindah Target Sebelum 100%"
    )
    r_rule.font.name = "Arial"
    r_rule.font.size = Pt(8)
    r_rule.font.bold = True
    return doc

# ==============================================================================
# 2. GENERATE LK-02: EVALUASI CAPAIAN INDIVIDU & TRANSFER STUDI KASUS ON-SITE
# ==============================================================================
def build_lk02():
    doc = docx.Document()
    for s in doc.sections:
        s.top_margin = Inches(0.5)
        s.bottom_margin = Inches(0.5)
        s.left_margin = Inches(0.6)
        s.right_margin = Inches(0.6)

    add_header_banner(
        doc,
        "KIT EVALUASI LEVEL 2 & LEVEL 3 KIRKPATRICK — PENGUKURAN TUNTAS DI TEMPAT (ON-SITE ZERO-HOMEWORK)",
        "LEMBAR KERJA LK-02: EVALUASI CAPAIAN REGULASI DIRI & STUDI KASUS PERKULIAHAN NYATA",
        "Rujukan Ilmiah: MAPS-15 (Taqiyah & Syahputra, 2025), Temporal Motivation Theory (Steel, 2007), & Implementation Intentions (Gollwitzer, 1999)\nWaktu Pengerjaan: Menit ke-75 s.d. 85 (Diisi Mandiri oleh Setiap Peserta Setelah Menyelesaikan Run #2)"
    )

    tbl_pid = doc.add_table(rows=1, cols=3)
    tbl_pid.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_pid)
    for c in tbl_pid.rows[0].cells:
        set_cell_background(c, "F8FAFC")
        set_cell_margins(c, top=55, bottom=55, left=80, right=80)
    tbl_pid.cell(0, 0).paragraphs[0].add_run("Nama Mahasiswa: _______________________").font.size = Pt(8.5)
    tbl_pid.cell(0, 1).paragraphs[0].add_run("NIM: _______________________").font.size = Pt(8.5)
    tbl_pid.cell(0, 2).paragraphs[0].add_run("Kode Kelompok: KEL - [ _____ ]").font.size = Pt(8.5)

    add_section_heading(doc, "BAGIAN 1: REKAPITULASI PERBANDINGAN CAPAIAN SIMULASI (BASELINE RUN #1 VS MASTERY RUN #2)")
    tbl_comp = doc.add_table(rows=7, cols=4)
    tbl_comp.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_comp)
    style_Header_Row(tbl_comp, ["Indikator Evaluasi Telemetri", "Skor Baseline (Run #1)", "Skor Mastery (Run #2)", "Selisih / Delta (Run 2 - Run 1)"])
    populate_table_rows(tbl_comp, [
        ("1. Indeks Prestasi Kumulatif (IPK Akhir)", "[ _______ ] / 4.00", "[ _______ ] / 4.00", "[ + / - _______ ]"),
        ("2. Skor Inisiasi Tugas (LO1 - Anti Penundaan)", "[ _______ ] / 100", "[ _______ ] / 100", "[ + / - _______ ] poin"),
        ("3. Skor Manajemen Waktu & Beban (LO2)", "[ _______ ] / 100", "[ _______ ] / 100", "[ + / - _______ ] poin"),
        ("4. Skor Ketahanan Fokus & Distraksi (LO3)", "[ _______ ] / 100", "[ _______ ] / 100", "[ + / - _______ ] poin"),
        ("5. Indeks Regulasi Diri Komposit (Rata-rata MAPS)", "[ _______ ] / 100", "[ _______ ] / 100", "[ + / - _______ ] poin"),
        ("6. Rata-rata Waktu Pikir (Latensi) & Arketipe", "_____ dtk | ARCH: _________", "_____ dtk | ARCH: _________", "Perubahan: _________________"),
    ], font_size=7.8, center_cols=(1, 2, 3))

    add_section_heading(doc, "BAGIAN 2: REFLEKSI KRITIS PERUBAHAN STRATEGI REGULASI DIRI")
    p_ref = doc.add_paragraph()
    p_ref.paragraph_format.space_after = Pt(3)
    r_ref = p_ref.add_run(
        "Strategi atau kartu teknik apa yang paling menentukan keberhasilan tim Anda memperbaiki skor regulasi dan meredam stres di Run #2?\n"
        "Jawaban: ___________________________________________________________________________________________________\n"
        "____________________________________________________________________________________________________________"
    )
    r_ref.font.name = "Arial"
    r_ref.font.size = Pt(8)

    add_section_heading(doc, "BAGIAN 3: UJI TRANSFER KETERAMPILAN ON-SITE — SIMULASI KASUS TUGAS KULIAH NYATA")
    add_formula_box(
        doc,
        "SKENARIO KASUS NYATA MAHASISWA (WAJIB DISELESAIKAN SEKARANG):",
        [
            "Hari ini dosen memberikan tugas individu menyusun Makalah Kajian Literatur 15 Halaman (bobot 30% nilai akhir) dengan tenggat waktu 2 minggu (14 hari). Di saat bersamaan, Anda memiliki 2 kuis mata kuliah lain minggu depan dan ajakan rapat kepanitiaan kampus di sore hari.",
            "TUGAS ANDA: Pilih 2 Teknik Regulasi Diri yang telah Anda pelajari di game Jadwal-In!, lalu susun rencana eksekusi operasional agar makalah tersebut tuntas tepat waktu tanpa terjebak Sistem Kebut Semalam (SKS)!"
        ],
        border_color="0284C7",
        bg_color="F0F9FF"
    )

    tbl_case = doc.add_table(rows=4, cols=2)
    tbl_case.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_case)
    style_Header_Row(tbl_case, ["Tahapan Kritis Regulasi Diri", "Rencana Tindakan Operasional & Teknik Jadwal-In! yang Digunakan"])
    populate_table_rows(tbl_case, [
        ("A. Dua Teknik Belajar Pilihan Saya\n(Sebutkan nama kartu teknik di game)", "Teknik 1: _________________________________________________________________\nTeknik 2: _________________________________________________________________"),
        ("B. Langkah Inisiasi 24 Jam Pertama\n(Mengatasi Core Procrastination / LO1)", "Jika tugas makalah diumumkan hari ini, maka langkah mikro 10 menit pertama saya adalah:\n__________________________________________________________________________"),
        ("C. Dekomposisi Milestone 2 Minggu &\nPerisai Distraksi (LO2 & LO3)", "Pecahan target Pekan 1 vs Pekan 2 & cara menahan distraksi HP/ajakan nongkrong:\n- Pekan 1 (50%): _______________________ | Pekan 2 (100%): ______________________\n- Protokol Perisai Fokus: ____________________________________________________"),
    ], font_size=7.8)

    add_section_heading(doc, "BAGIAN 4: EVALUASI KESADARAN DIRI AKADEMIK (LINGKARI SKALA 1 = SANGAT TIDAK SETUJU S.D. 5 = SANGAT SETUJU)")
    tbl_self = doc.add_table(rows=4, cols=2)
    tbl_self.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_self)
    style_Header_Row(tbl_self, ["Pernyataan Refleksi Pemahaman Regulasi Diri", "Skor (Lingkari)"])
    populate_table_rows(tbl_self, [
        ("1. Saya menyadari bahwa menunda menyentuh tugas baru (0%) memperberat beban mental di hari berikutnya.", "1   -   2   -   3   -   4   -   5"),
        ("2. Saya mampu memecah tugas besar menjadi sub-target kecil (chunking) agar tidak panik di akhir pekan.", "1   -   2   -   3   -   4   -   5"),
        ("3. Saya memahami bahwa menjaga keseimbangan energi dan fokus satu per satu lebih efektif daripada begadang SKS.", "1   -   2   -   3   -   4   -   5"),
    ], font_size=7.8, center_cols=(1,))

    return doc

# ==============================================================================
# 3. GENERATE DOK-03: PANDUAN EVALUASI PELATIHAN 4 LEVEL KIRKPATRICK & RUMUS
# ==============================================================================
def build_dok03():
    doc = docx.Document()
    for s in doc.sections:
        s.top_margin = Inches(0.6)
        s.bottom_margin = Inches(0.6)
        s.left_margin = Inches(0.65)
        s.right_margin = Inches(0.65)

    add_header_banner(
        doc,
        "DOKUMEN PEDOMAN METODOLOGI, PSIKOMETRI, & EVALUASI PELATIHAN (DOK-03)",
        "PANDUAN LENGKAP EVALUASI PELATIHAN 4 LEVEL KIRKPATRICK & RUMUS TELEMETRI JADWAL-IN!",
        "Konteks Pelaksanaan: Intervensi Pelatihan 1x Pertemuan Tatap Muka (90 Menit Selesai di Tempat / On-Site Zero-Homework)\nSeluruh rumus ditulis dalam format teks standar yang bersih dan 100% terbaca di Microsoft Word tanpa simbol rusak."
    )

    # BAGIAN 1: RINGKASAN ARSITEKTUR EVALUASI 90 MENIT
    add_section_heading(doc, "1. ARSITEKTUR EVALUASI PELATIHAN ON-SITE 90 MENIT (4 LEVEL KIRKPATRICK)")
    tbl_arch = doc.add_table(rows=5, cols=4)
    tbl_arch.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_arch)
    style_Header_Row(tbl_arch, ["Level Kirkpatrick", "Fokus Pengukuran", "Instrumen & Sumber Data", "Waktu Pengambilan Data"])
    populate_table_rows(tbl_arch, [
        ("Level 1: Reaction\n(Reaksi & Kepuasan)", "Keterlibatan emosional, kemudahan UI game, kejelasan umpan balik, & manfaat diskusi.", "Kuesioner Reaksi Peserta (8 Aitem Skala Likert 1-5) di Google Form akhir sesi.", "Menit ke-85 s.d. 90\n(Akhir Sesi Pelatihan)"),
        ("Level 2: Learning\n(Pembelajaran Objektif)", "Peningkatan skor 3 dimensi MAPS-15, perbaikan latensi berpikir, & rasio aksi.", "Kode Rapor Padat JADWALIN-V2 (Pre-Test Run #1 vs Post-Test Run #2).", "Menit ke-40 (Run #1) &\nMenit ke-75 (Run #2)"),
        ("Level 3: Behavior\n(Transfer Perilaku On-Site)", "Kemampuan peserta merancang solusi operasional atas kasus tugas kuliah nyata.", "Lembar Kerja Individu LK-02 Bagian 3 (Studi Kasus Makalah 15 Halaman).", "Menit ke-75 s.d. 85\n(Selesai di Kelas)"),
        ("Level 4: Results\n(Dampak & Hasil Akademik)", "Peningkatan IPK simulasi, pergeseran arketipe ke STRATEGIC, & penurunan gugur.", "Rekapitulasi Kelas dari Kode Rapor Run #1 vs Run #2 & Audit Kelompok LK-01.", "Analisis Pasca-Pelatihan\n(Laporan Praktikum UAS)"),
    ], font_size=8)

    # BAGIAN 2: LEVEL 1 KIRKPATRICK
    add_section_heading(doc, "2. INSTRUMEN LEVEL 1 (REACTION): KUESIONER KEPUASAN & KETERLIBATAN PESERTA")
    tbl_l1 = doc.add_table(rows=9, cols=3)
    tbl_l1.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_l1)
    style_Header_Row(tbl_l1, ["No", "Aspek & Pernyataan Kuesioner Level 1 (Skala 1 = STS s.d. 5 = SS)", "Skala Nilai"])
    populate_table_rows(tbl_l1, [
        ("1", "Pelatihan ini membantu saya mengenali secara jelas pemicu emosional dan pola penundaan tugas yang selama ini sering saya lakukan di bangku kuliah.", "1 - 2 - 3 - 4 - 5"),
        ("2", "Skenario beban tugas dan dinamika energi-stres dalam pelatihan ini sangat mencerminkan kesulitan nyata yang saya hadapi dalam mengatur waktu perkuliahan.", "1 - 2 - 3 - 4 - 5"),
        ("3", "Teknik inisiasi yang dipelajari memberikan pemahaman konkret tentang cara memulai tugas lebih awal tanpa harus menunggu 'mood' atau motivasi.", "1 - 2 - 3 - 4 - 5"),
        ("4", "Pelatihan ini menyadarkan saya tentang bahaya menumpuk tugas (planning fallacy) dan pentingnya membatasi beban tugas aktif harian.", "1 - 2 - 3 - 4 - 5"),
        ("5", "Strategi perisai distraksi memberi saya cara praktis untuk melindungi fokus belajar dari godaan media sosial, smartphone, atau ajakan nongkrong.", "1 - 2 - 3 - 4 - 5"),
        ("6", "Setelah mengikuti pelatihan ini, saya merasa lebih yakin dan percaya diri mampu mengendalikan jadwal belajar serta menyelesaikan tugas tepat waktu.", "1 - 2 - 3 - 4 - 5"),
        ("7", "Latihan studi kasus tugas nyata mempermudah saya merancang langkah operasional untuk menyelesaikan tugas-tugas perkuliahan minggu ini.", "1 - 2 - 3 - 4 - 5"),
        ("8", "Secara keseluruhan, pelatihan ini sangat bernilai dan berdampak positif dalam membantu saya mengatasi kebiasaan prokrastinasi akademik.", "1 - 2 - 3 - 4 - 5"),
    ], font_size=7.8, center_cols=(0, 2))

    add_formula_box(
        doc,
        "RUMUS PERHITUNGAN INDEKS KEPUASAN LEVEL 1 (TEKS STANDAR):",
        [
            "Skor_Maksimal_Per_Peserta = 8 aitem x 5 poin = 40 poin",
            "Persentase_Kepuasan_Peserta = (Total_Skor_Peserta / 40) x 100%",
            "Rata2_Kepuasan_Kelas = Jumlah_Persentase_Seluruh_Peserta / Jumlah_Peserta (N)",
            "Kriteria Keberhasilan Level 1: Rata2_Kepuasan_Kelas >= 80% (Kategori Sangat Memuaskan)."
        ]
    )

    # BAGIAN 3: LEVEL 2 KIRKPATRICK & RUMUS LENGKAP
    add_section_heading(doc, "3. INSTRUMEN LEVEL 2 (LEARNING): DEKODING KODE RAPOR & RUMUS PSIKOMETRI IN-GAME")
    add_formula_box(
        doc,
        "CONTOH FORMAT KODE RAPOR TUNGGAL JADWALIN-V2 (~215 KARAKTER):",
        [
            "JADWALIN-V2|KEL:01|R:1|CHR:CHR-01|GPA:3.42|SCR:3420|MAPS:72,45,80,66|LAT:6.8s,I15%,H9%|CH_LAT:5.2,6.1,7.8,8.2|RATIO:42C/14R/8L|TOP:TEK_01:6,TEK_08:4,TEK_02:3|TAGS:INIT:8,PLAN:6,SHLD:4|SWTCH:5|ARCH:DEADLINER",
            "Cara Rekap Cepat di Excel / Google Sheets: Tempel seluruh kode rapor peserta di Kolom A -> Pilih menu Data -> Split text to columns -> Pilih Custom Separator: garis tegak (|)."
        ],
        border_color="0D9488",
        bg_color="F0FDFA"
    )

    tbl_code = doc.add_table(rows=10, cols=3)
    tbl_code.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_code)
    style_Header_Row(tbl_code, ["Blok Kode", "Contoh Potongan Teks", "Arti Variabel & Interpretasi Data untuk Analisis UAS"])
    populate_table_rows(tbl_code, [
        ("1. Identitas Run", "KEL:01 | R:1 | CHR:CHR-01", "Kelompok 01, Ronde ke-1 (Baseline) atau ke-2 (Mastery), Karakter CHR-01."),
        ("2. Capaian Akademik", "GPA:3.42 | SCR:3420", "IPK Akhir Semester (skala 0.00 - 4.00) dan Total Skor Akademik."),
        ("3. Skor MAPS-15", "MAPS:72,45,80,66", "Urutan: Skor_LO1 (72), Skor_LO2 (45), Skor_LO3 (80), dan Rata2_Regulasi (66)."),
        ("4. Latensi Kognitif", "LAT:6.8s,I15%,H9%", "Rata-rata pikir 6.8 detik/aksi; Impulsif (<2.5s) = 15%; Overthinking (>15s) = 9%."),
        ("5. Latensi Chapter", "CH_LAT:5.2,6.1,7.8,8.2", "Rata-rata detik pikir pada Chapter 1 (5.2s), Ch 2 (6.1s), Ch 3 (7.8s), Ch 4 (8.2s)."),
        ("6. Rasio Aksi", "RATIO:42C/14R/8L", "Komposisi aksi selama semester: 42x Kartu Teknik (C), 14x Rehat (R), 8x Kuliah (L)."),
        ("7. Kartu & Tag", "TOP:TEK_01:6... | TAGS:INIT:8...", "3 kartu paling sering dipakai dan frekuensi kartu Inisiasi (INIT), Rencana (PLAN), Perisai (SHLD)."),
        ("8. Pindah Fokus", "SWTCH:5", "Jumlah perpindahan target tugas saat tugas sebelumnya belum mencapai 100%."),
        ("9. Arketipe Tim", "ARCH:DEADLINER", "Klasifikasi profil regulasi kelompok: STRATEGIC, HESITANT, DEADLINER, atau SWAPPER."),
    ], font_size=7.8)

    add_section_heading(doc, "SPESIFIKASI DETAIL RUMUS MATEMATIKA ENGINE GAME (FORMAT TEKS STANDAR RAMAH WORD)")

    add_formula_box(
        doc,
        "A. RUMUS DIMENSI 1 — INISIASI TUGAS (LO1 / MENGATASI CORE PROCRASTINATION):",
        [
            "Rata2_Delay = Total_Babak_Tunda_Sentuh_Pertama / Jumlah_Tugas_Aktif",
            "Penalti_Inisiasi = Pembulatan(Rata2_Delay x 8) + (Jumlah_Tugas_Mangkrak x 10)",
            "Bonus_Inisiasi = min(20, Jumlah_Kartu_Inisiasi x 5)",
            "Skor_LO1 = clamp(100 - Penalti_Inisiasi + Bonus_Inisiasi, 0, 100)",
            "Keterangan: Jumlah_Tugas_Mangkrak adalah tugas yang dibiarkan 0% selama >= 4 babak (1 hari penuh). Kartu_Inisiasi mencakup TEK_31, TEK_08, TEK_09, TEK_04, TEK_27."
        ]
    )

    add_formula_box(
        doc,
        "B. RUMUS DIMENSI 2 — MANAJEMEN WAKTU & BEBAN (LO2 / MENGATASI POOR TIME MANAGEMENT):",
        [
            "Rasio_Deadliner = Jumlah_Aksi_Saat_Sisa_Babak_Kurang_Sama_Dengan_4 / Total_Aksi_Progres",
            "Penalti_Waktu = (Tugas_Gagal_Atau_Invalid x 18) + (Malam_Overload x 6) + Pembulatan(Rasio_Deadliner x 35)",
            "Bonus_Perencanaan = min(20, Jumlah_Kartu_Perencanaan x 4)",
            "Skor_LO2 = clamp(100 - Penalti_Waktu + Bonus_Perencanaan, 0, 100)",
            "Keterangan: Malam_Overload tercatat setiap transisi malam saat Beban Mental >= 8. Kartu_Perencanaan mencakup TEK_02, TEK_10, TEK_11, TEK_12, TEK_25, TEK_28, TEK_30."
        ]
    )

    add_formula_box(
        doc,
        "C. RUMUS DIMENSI 3 — KETAHANAN FOKUS (LO3 / MENGATASI WORK DISCONNECTION) & SKOR KOMPOSIT:",
        [
            "Penalti_Fokus = (Jumlah_Pindah_Tugas_Belum_Tuntas x 6) + (Pilihan_Distraksi_Event x 12)",
            "Bonus_Perisai = min(24, Jumlah_Kartu_Perisai x 4)",
            "Skor_LO3 = clamp(100 - Penalti_Fokus + Bonus_Perisai, 0, 100)",
            "Skor_Regulasi_Total = Pembulatan((Skor_LO1 + Skor_LO2 + Skor_LO3) / 3)",
            "Keterangan: Kartu_Perisai mencakup TEK_01, TEK_05, TEK_07, TEK_13, TEK_14, TEK_29, TEK_35. Kategori Skor: 75-100 = Regulasi Optimal, 50-74 = Cukup Terkendali, 0-49 = Perlu Perhatian."
        ]
    )

    add_formula_box(
        doc,
        "D. RUMUS KECEPATAN KEPUTUSAN KOGNITIF (DECISION LATENCY) & KLASIFIKASI ARKETIPE:",
        [
            "Durasi_Keputusan_Detik = (Timestamp_Klik_Aksi_Ms - Timestamp_Mulai_Babak_Ms) / 1000",
            "Rata2_Latensi_Total = Total_Detik_Seluruh_Aksi / Jumlah_Aksi_Interaktif",
            "Rata2_Latensi_Chapter = Jumlah_Detik_Babak_Chapter / Jumlah_Aksi_Chapter   (Untuk Chapter 1, 2, 3, dan 4)",
            "Rasio_Impulsif_Persen = Pembulatan((Jumlah_Aksi_Kurang_Dari_2_Koma_5_Detik / Jumlah_Aksi_Interaktif) x 100)",
            "Rasio_Overthinking_Persen = Pembulatan((Jumlah_Aksi_Lebih_Dari_15_Detik / Jumlah_Aksi_Interaktif) x 100)",
            "Skor_Deliberasi = clamp(100 - Pembulatan(Rasio_Impulsif_Persen x 0.65) - Pembulatan(Rasio_Overthinking_Persen x 0.85), 0, 100)",
            "Aturan Arketipe (ARCH): Jika Skor_Regulasi_Total >= 75 dan semua dimensi >= 65 maka STRATEGIC. Jika belum, diambil dari skor dimensi terendah: LO1 terendah = HESITANT, LO2 terendah = DEADLINER, LO3 terendah = SWAPPER."
        ]
    )

    add_formula_box(
        doc,
        "E. RUMUS UJI STATISTIK PAIRED SAMPLE T-TEST (MEMBANDINGKAN RUN #1 VS RUN #2 DI LAPORAN UAS):",
        [
            "Selisih_Pasangan (d_i) = Skor_Run2_i - Skor_Run1_i",
            "Rata2_Selisih (Mean_d) = Jumlah_Seluruh_d_i / Jumlah_Kelompok_Atau_Peserta (N)",
            "Simpangan_Baku_Selisih (SD_d) = Akar_Kuadrat( Jumlah_Kuadrat(d_i - Mean_d) / (N - 1) )",
            "Standar_Error (SE_d) = SD_d / Akar_Kuadrat(N)",
            "Nilai_t_Hitung = Mean_d / SE_d     (Derajat Kebebasan / df = N - 1)",
            "Effect_Size_Cohen_d = Mean_d / SD_d",
            "Kriteria Hipotesis: Pelatihan dinyatakan efektif secara signifikan apabila nilai p-value (2-tailed) < 0.05 dan Mean_d bernilai positif. Interpretasi Cohen's d: 0.20 = Efek Kecil, 0.50 = Efek Sedang, >= 0.80 = Efek Besar."
        ],
        border_color="7C3AED",
        bg_color="F5F3FF"
    )

    # BAGIAN 4: LEVEL 3 KIRKPATRICK (RUBRIK LK-02 ON-SITE)
    add_section_heading(doc, "4. INSTRUMEN LEVEL 3 (BEHAVIOR ON-SITE): RUBRIK PENILAIAN STUDI KASUS LK-02")
    tbl_rub = doc.add_table(rows=4, cols=5)
    tbl_rub.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_rub)
    style_Header_Row(tbl_rub, ["Dimensi Uji Kasus LK-02", "Skor 4 (Sangat Mahir)", "Skor 3 (Kompeten)", "Skor 2 (Cukup Dasar)", "Skor 1 (Belum Tepat)"])
    populate_table_rows(tbl_rub, [
        ("1. Ketepatan Memilih 2 Teknik & Inisiasi 24 Jam Pertama (LO1)", "Menyebutkan 2 teknik valid dari game & merinci langkah mikro 10 menit pertama yang sangat konkret dan terukur.", "Menyebutkan 2 teknik valid & menuliskan langkah awal namun masih agak umum.", "Hanya menyebutkan 1 teknik atau langkah inisiasi masih berupa niat abstrak.", "Tidak menyebutkan teknik game atau menunda pengerjaan ke minggu kedua."),
        ("2. Dekomposisi Milestone Makalah 2 Minggu (LO2)", "Membagi target Pekan 1 dan Pekan 2 secara proporsional (misal: kerangka & 7 halaman di Pekan 1, finalisasi di Pekan 2).", "Membagi target 2 pekan namun pembagian beban kerja belum seimbang.", "Menuliskan target tanpa batas waktu mingguan yang jelas.", "Tidak ada pembagian milestone (langsung dikerjakan mendekati tenggat)."),
        ("3. Ketangguhan Protokol Perisai Distraksi (LO3)", "Menuliskan mekanisme konkret menahan distraksi HP & jadwal kepanitiaan (misal: blok waktu Pomodoro & aturan If-Then).", "Menuliskan cara menghindari distraksi namun belum spesifik pada situasi skenario.", "Hanya menuliskan 'berusaha fokus' tanpa tindakan pencegahan nyata.", "Tidak menuliskan strategi perisai distraksi sama sekali."),
    ], font_size=7.5)

    add_formula_box(
        doc,
        "RUMUS KONVERSI NILAI TRANSFER KETERAMPILAN LEVEL 3 (LK-02):",
        [
            "Total_Skor_Rubrik = Skor_Dimensi_1 + Skor_Dimensi_2 + Skor_Dimensi_3   (Rentang: 3 s.d. 12 poin)",
            "Nilai_Akhir_Level3 = Pembulatan((Total_Skor_Rubrik / 12) x 100)",
            "Kriteria Keberhasilan Level 3: Peserta dinyatakan berhasil mentransfer keterampilan (Behavioral Readiness) apabila memperoleh Nilai_Akhir_Level3 >= 75."
        ]
    )

    # BAGIAN 5: LEVEL 4 KIRKPATRICK (RESULTS)
    add_section_heading(doc, "5. INSTRUMEN LEVEL 4 (RESULTS): INDIKATOR DAMPAK AKADEMIK & REKAPITULASI LAPORAN UAS")
    tbl_l4 = doc.add_table(rows=5, cols=4)
    tbl_l4.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(tbl_l4)
    style_Header_Row(tbl_l4, ["Indikator Dampak Level 4", "Kondisi Baseline (Run #1)", "Kondisi Pasca-Pelatihan (Run #2)", "Target Keberhasilan Kelas"])
    populate_table_rows(tbl_l4, [
        ("1. Rata-rata IPK Simulasi Kelas", "Rata2 IPK Run #1: [ _____ ]", "Rata2 IPK Run #2: [ _____ ]", "Kenaikan rata-rata IPK >= +0.30 poin"),
        ("2. Proporsi Tim Arketipe STRATEGIC", "Run #1: [ ___ ] dari [ ___ ] tim", "Run #2: [ ___ ] dari [ ___ ] tim", "Minimal 60% kelompok mencapai STRATEGIC di Run #2"),
        ("3. Tingkat Kelulusan Semester (Victory Rate)", "Lulus Run #1: [ _____ ] %", "Lulus Run #2: [ _____ ] %", "Tingkat kelulusan Run #2 mencapai >= 85%"),
        ("4. Penurunan Kasus Burnout / Drop Out", "Gugur Run #1: [ ___ ] tim", "Gugur Run #2: [ ___ ] tim", "Penurunan insiden Burnout (END_07) hingga <= 10%"),
    ], font_size=7.8)

    return doc

def main():
    os.makedirs(DOCS_DIR, exist_ok=True)
    os.makedirs(EXTERNAL_DOCS_DIR, exist_ok=True)

    # 1. LK-01
    doc_lk01 = build_lk01()
    lk01_path = os.path.join(DOCS_DIR, "LK-01_Audit_Regulasi_Diri_Kelompok.docx")
    doc_lk01.save(lk01_path)
    shutil.copy2(lk01_path, os.path.join(EXTERNAL_DOCS_DIR, "LK-01_Audit_Regulasi_Diri_Kelompok.docx"))

    # 2. LK-02 (saved under both the new descriptive name and legacy filename for compatibility)
    doc_lk02 = build_lk02()
    lk02_new_path = os.path.join(DOCS_DIR, "LK-02_Evaluasi_Capaian_dan_Transfer_Skill_Individu.docx")
    lk02_legacy_path = os.path.join(DOCS_DIR, "LK-02_Kontrak_Niat_Implementasi_Individu.docx")
    doc_lk02.save(lk02_new_path)
    shutil.copy2(lk02_new_path, lk02_legacy_path)
    shutil.copy2(lk02_new_path, os.path.join(EXTERNAL_DOCS_DIR, "LK-02_Evaluasi_Capaian_dan_Transfer_Skill_Individu.docx"))
    shutil.copy2(lk02_new_path, os.path.join(EXTERNAL_DOCS_DIR, "LK-02_Kontrak_Niat_Implementasi_Individu.docx"))

    # 3. DOK-03
    doc_dok03 = build_dok03()
    dok03_path = os.path.join(DOCS_DIR, "DOK-03_Panduan_Evaluasi_Pelatihan_4_Level_Kirkpatrick.docx")
    doc_dok03.save(dok03_path)
    shutil.copy2(dok03_path, os.path.join(EXTERNAL_DOCS_DIR, "DOK-03_Panduan_Evaluasi_Pelatihan_4_Level_Kirkpatrick.docx"))

    print("Successfully generated and synced LK-01, LK-02, and DOK-03 to both docs folders!")

if __name__ == "__main__":
    main()
