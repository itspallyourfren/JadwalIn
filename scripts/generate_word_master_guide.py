# scripts/generate_word_master_guide.py
import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

MD_PATH = "d:/JadwalIn/docs/PANDUAN_LENGKAP_JADWALIN_MASTER.md"
DOCX_OUT_LOCAL = "d:/JadwalIn/docs/PANDUAN_LENGKAP_JADWALIN_MASTER.docx"
DOCX_OUT_DEST = "D:/Documents/JadwalIn Additional/PANDUAN_LENGKAP_JADWALIN_MASTER.docx"

def set_cell_background(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=140, right=140):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'<w:tcMar {nsdecls("w")}><w:top w:w="{top}" w:type="dxa"/><w:bottom w:w="{bottom}" w:type="dxa"/><w:left w:w="{left}" w:type="dxa"/><w:right w:w="{right}" w:type="dxa"/></w:tcMar>')
    tcPr.append(tcMar)

def set_table_borders(table, color="D4C3A3", sz="4", val="single"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(f'<w:tblBorders {nsdecls("w")}><w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:left w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:right w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/><w:insideV w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/></w:tblBorders>')
    tblPr.append(borders)

def set_callout_border(cell, color="D9822B", sz="18"):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'<w:tcBorders {nsdecls("w")}><w:top w:val="none"/><w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/><w:bottom w:val="none"/><w:right w:val="none"/></w:tcBorders>')
    tcPr.append(borders)

def create_document():
    doc = docx.Document()

    # Set Margins (Normal 1 inch)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)

    # Read Markdown
    with open(MD_PATH, "r", encoding="utf-8") as f:
        md_text = f.read()

    lines = md_text.split("\n")

    # Colors
    C_DARK = RGBColor(0x2C, 0x1E, 0x14)
    C_GOLD = RGBColor(0xD9, 0x82, 0x2B)
    C_MUTED = RGBColor(0x6D, 0x50, 0x39)
    C_ROAST = RGBColor(0x5C, 0x3D, 0x24)

    # Title Banner
    p_top = doc.add_paragraph()
    p_top.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_top = p_top.add_run("PEDOMAN RESMI PERMAINAN — UNIVERSITAS PENDIDIKAN INDONESIA 2026\n")
    r_top.font.name = "Arial"
    r_top.font.size = Pt(8.5)
    r_top.font.bold = True
    r_top.font.color.rgb = C_GOLD

    r_title = p_top.add_run("PANDUAN LENGKAP & BUKU PETUNJUK UTAMA JADWAL-IN!\n")
    r_title.font.name = "Arial"
    r_title.font.size = Pt(17)
    r_title.font.bold = True
    r_title.font.color.rgb = C_DARK

    r_sub = p_top.add_run("Buku Manual Mahasiswa, Panduan Mekanik Akademik, Tutorial Interaktif, dan Bedah Strategi A to Z\n")
    r_sub.font.name = "Arial"
    r_sub.font.size = Pt(10.5)
    r_sub.font.italic = True
    r_sub.font.color.rgb = C_MUTED

    p_div = doc.add_paragraph()
    p_div.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_div.paragraph_format.space_after = Pt(14)
    r_div = p_div.add_run("═" * 55)
    r_div.font.color.rgb = C_GOLD

    i = 0
    in_table = False
    table_lines = []

    while i < len(lines):
        line = lines[i].strip()

        # Check table
        if line.startswith("|") and line.endswith("|"):
            table_lines.append(line)
            i += 1
            continue
        elif table_lines:
            # Process table
            headers = [c.strip() for c in table_lines[0].split("|")[1:-1]]
            rows_data = []
            for t_line in table_lines[1:]:
                cells = [c.strip() for c in t_line.split("|")[1:-1]]
                if all(all(ch == '-' or ch == ':' for ch in c) for c in cells):
                    continue
                rows_data.append(cells)

            if headers and rows_data:
                table = doc.add_table(rows=len(rows_data) + 1, cols=len(headers))
                table.alignment = WD_TABLE_ALIGNMENT.CENTER
                set_table_borders(table)

                # Format Header
                for col_idx, h_text in enumerate(headers):
                    cell = table.cell(0, col_idx)
                    set_cell_background(cell, "EFE7DA")
                    set_cell_margins(cell, top=120, bottom=120, left=140, right=140)
                    p = cell.paragraphs[0]
                    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                    r = p.add_run(h_text)
                    r.font.name = "Arial"
                    r.font.size = Pt(9.5)
                    r.font.bold = True
                    r.font.color.rgb = C_DARK

                # Format Data Rows
                for row_idx, r_data in enumerate(rows_data):
                    bg_color = "FAF6EE" if row_idx % 2 == 1 else "FFFFFF"
                    for col_idx, c_text in enumerate(r_data):
                        if col_idx < len(headers):
                            cell = table.cell(row_idx + 1, col_idx)
                            set_cell_background(cell, bg_color)
                            set_cell_margins(cell, top=100, bottom=100, left=140, right=140)
                            p = cell.paragraphs[0]
                            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                            # Clean bold markup
                            clean_text = c_text.replace("**", "").replace("*", "")
                            r = p.add_run(clean_text)
                            r.font.name = "Arial"
                            r.font.size = Pt(9)
                            r.font.color.rgb = C_DARK

                doc.add_paragraph().paragraph_format.space_after = Pt(6)

            table_lines = []

        if not line:
            i += 1
            continue

        # Skip main header since we added banner
        if line.startswith("# PANDUAN LENGKAP") or line.startswith("## *Buku Manual"):
            i += 1
            continue

        # Check Screenshots
        if "[TANGKAPAN LAYAR:" in line:
            ss_text = line.replace("[TANGKAPAN LAYAR:", "").replace("]", "").strip()
            tbl = doc.add_table(rows=1, cols=1)
            tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
            cell = tbl.cell(0, 0)
            set_cell_background(cell, "F4ECE1")
            set_callout_border(cell, color="D9822B", sz="24")
            set_cell_margins(cell, top=140, bottom=140, left=180, right=180)
            p = cell.paragraphs[0]
            r1 = p.add_run("📸 TEMPAT TANGKAPAN LAYAR (SCREENSHOT):\n")
            r1.font.name = "Arial"
            r1.font.size = Pt(10)
            r1.font.bold = True
            r1.font.color.rgb = C_GOLD
            r2 = p.add_run(f"[{ss_text}]\n(Catatan: Anda dapat menempelkan gambar screenshot in-game langsung di posisi ini.)")
            r2.font.name = "Arial"
            r2.font.size = Pt(9.5)
            r2.font.italic = True
            r2.font.color.rgb = C_MUTED
            doc.add_paragraph().paragraph_format.space_after = Pt(6)
            i += 1
            continue

        # Headings
        if line.startswith("# BAB"):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(18)
            p.paragraph_format.space_after = Pt(8)
            r = p.add_run(line.replace("# ", ""))
            r.font.name = "Arial"
            r.font.size = Pt(13.5)
            r.font.bold = True
            r.font.color.rgb = C_DARK
            i += 1
            continue

        if line.startswith("### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(12)
            p.paragraph_format.space_after = Pt(4)
            r = p.add_run(line.replace("### ", "").replace("**", ""))
            r.font.name = "Arial"
            r.font.size = Pt(11.5)
            r.font.bold = True
            r.font.color.rgb = C_ROAST
            i += 1
            continue

        if line.startswith("#### "):
            p = doc.add_paragraph()
            p.paragraph_format.space_before = Pt(8)
            p.paragraph_format.space_after = Pt(3)
            r = p.add_run(line.replace("#### ", "").replace("**", ""))
            r.font.name = "Arial"
            r.font.size = Pt(10.5)
            r.font.bold = True
            r.font.color.rgb = C_GOLD
            i += 1
            continue

        # List items
        if line.startswith("- ") or line.startswith("* "):
            p = doc.add_paragraph(style='List Bullet')
            p.paragraph_format.space_after = Pt(3)
            content = line[2:]
            parts = content.split("**")
            for idx, part in enumerate(parts):
                r = p.add_run(part)
                r.font.name = "Arial"
                r.font.size = Pt(9.5)
                r.font.color.rgb = C_DARK
                if idx % 2 == 1:
                    r.font.bold = True
            i += 1
            continue

        # Numbered list item
        if line[0].isdigit() and (line[1:3] == ". " or line[2:4] == ". "):
            dot_pos = line.find(". ")
            p = doc.add_paragraph(style='List Number')
            p.paragraph_format.space_after = Pt(3)
            content = line[dot_pos+2:]
            parts = content.split("**")
            for idx, part in enumerate(parts):
                r = p.add_run(part)
                r.font.name = "Arial"
                r.font.size = Pt(9.5)
                r.font.color.rgb = C_DARK
                if idx % 2 == 1:
                    r.font.bold = True
            i += 1
            continue

        # Regular Paragraph
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(6)
        p.paragraph_format.line_spacing = 1.15
        parts = line.split("**")
        for idx, part in enumerate(parts):
            r = p.add_run(part)
            r.font.name = "Arial"
            r.font.size = Pt(9.5)
            r.font.color.rgb = C_DARK
            if idx % 2 == 1:
                r.font.bold = True

        i += 1

    # Save to both paths
    doc.save(DOCX_OUT_LOCAL)
    doc.save(DOCX_OUT_DEST)
    print(f"Word Document successfully created at:\n  - {DOCX_OUT_LOCAL}\n  - {DOCX_OUT_DEST}")

if __name__ == "__main__":
    create_document()
