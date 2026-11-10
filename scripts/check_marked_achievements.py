# -*- coding: utf-8 -*-
import openpyxl, json

wb = openpyxl.load_workbook(r'd:\JadwalIn\docs\ACHIEVEMENT_120_JADWALIN.xlsx', data_only=False)
ws = wb['120 Capaian Mahasiswa']

green_rows = []
yellow_rows = []
red_rows = []
other_rows = []

headers = [ws.cell(row=1, column=c).value for c in range(1, ws.max_column + 1)]

for r in range(2, ws.max_row + 1):
    ach_no = ws.cell(row=r, column=1).value
    ach_id = ws.cell(row=r, column=2).value
    ach_name = ws.cell(row=r, column=3).value
    ach_cat = ws.cell(row=r, column=4).value
    ach_desc = ws.cell(row=r, column=10).value
    ach_logic = ws.cell(row=r, column=12).value
    
    cell_colors = {}
    cell_comments = {}
    for c in range(1, ws.max_column + 1):
        cell = ws.cell(row=r, column=c)
        col_name = headers[c-1]
        
        # Check comment
        if cell.comment:
            cell_comments[col_name] = cell.comment.text
            
        color = None
        if cell.fill and cell.fill.start_color:
            color = cell.fill.start_color.rgb
        if color in ['FF00B050', 'FFFFFF00', 'FFFF0000']:
            cell_colors[col_name] = color
            
    info = {
        'row': r,
        'no': ach_no,
        'id': ach_id,
        'name': ach_name,
        'category': ach_cat,
        'desc': ach_desc,
        'logic': ach_logic,
        'colored_cells': cell_colors,
        'comments': cell_comments
    }
    
    color_types = set(cell_colors.values())
    if 'FFFF0000' in color_types:
        red_rows.append(info)
    elif 'FFFFFF00' in color_types:
        yellow_rows.append(info)
    elif 'FF00B050' in color_types:
        green_rows.append(info)
    else:
        other_rows.append(info)

print(f"Total Hijau (ACC): {len(green_rows)}")
print(f"Total Kuning (Revisi/Perbaiki): {len(yellow_rows)}")
print(f"Total Merah (Kurang Fit / Ganti): {len(red_rows)}")
print(f"Total Polos: {len(other_rows)}")

print("\n=== MERAH (HARUS GANTI) ===")
for x in red_rows:
    cols = list(x['colored_cells'].keys())
    print(f"[{x['id']}] {x['name']} (Baris {x['row']})")
    print(f"  Kategori: {x['category']}")
    print(f"  Deskripsi: {x['desc']}")
    print(f"  Kolom Berwarna Merah: {cols}")
    if x['comments']:
        print(f"  Catatan/Komentar: {x['comments']}")

print("\n=== KUNING (REVISI / PERBAIKI MEKANIK) ===")
for x in yellow_rows:
    cols = list(x['colored_cells'].keys())
    print(f"[{x['id']}] {x['name']} (Baris {x['row']})")
    print(f"  Kategori: {x['category']}")
    print(f"  Deskripsi: {x['desc']}")
    print(f"  Logic: {x['logic']}")
    print(f"  Kolom Berwarna Kuning: {cols}")
    if x['comments']:
        print(f"  Catatan/Komentar: {x['comments']}")
