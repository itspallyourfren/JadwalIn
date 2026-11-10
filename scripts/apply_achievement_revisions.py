# -*- coding: utf-8 -*-
"""
Update script untuk menyempurnakan mapping ID teknik asli sheet, jumlah istirahat (8 ragam),
serta meregenerasi Excel dan JSON 120 capaian.
"""

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
import json
import shutil

json_path = r'd:\JadwalIn\docs\achievements_120.json'
with open(json_path, 'r', encoding='utf-8') as f:
    achievements = json.load(f)

# Koreksi mapping ID teknik dan istirahat agar 100% possible & sesuai sheet
tech_fixes = {
    'ACH_004': {
        'name': 'Prinsip Pemahaman Feynman',
        'desc': 'Memainkan kartu teknik Metode Feynman (TEK_15) minimal 3 kali dalam satu semester.',
        'logic': "techniqueUsageCount['TEK_15'] >= 3"
    },
    'ACH_005': {
        'name': 'Uji Ingatan Mandiri (Active Recall)',
        'desc': 'Memainkan kartu teknik Active Recall & Flashcard (TEK_16) minimal 3 kali untuk menguji daya ingat materi.',
        'logic': "techniqueUsageCount['TEK_16'] >= 3"
    },
    'ACH_007': {
        'name': 'Sistem Kotak Berulang (Leitner System)',
        'desc': 'Memainkan kartu teknik Leitner System (TEK_20) minimal 3 kali dalam satu semester.',
        'logic': "techniqueUsageCount['TEK_20'] >= 3"
    },
    'ACH_008': {
        'name': 'Peta Pikiran Menyeluruh (Mind Mapping)',
        'desc': 'Memainkan kartu teknik Mind Mapping (TEK_21) minimal 3 kali dalam satu semester.',
        'logic': "techniqueUsageCount['TEK_21'] >= 3"
    },
    'ACH_009': {
        'name': 'Prinsip 80/20 Efisiensi Tinggi (Pareto)',
        'desc': 'Memainkan kartu teknik Prinsip Pareto (TEK_10) minimal 3 kali dalam satu semester.',
        'logic': "techniqueUsageCount['TEK_10'] >= 3"
    },
    'ACH_010': {
        'name': 'Matriks Kuadran Penting (Eisenhower)',
        'desc': 'Memainkan kartu teknik Matriks Eisenhower (TEK_25) minimal 3 kali dalam satu semester.',
        'logic': "techniqueUsageCount['TEK_25'] >= 3"
    },
    'ACH_011': {
        'name': 'Taklukkan Tugas Paling Sulit (Eat That Frog)',
        'desc': 'Memainkan kartu teknik Eat That Frog! (TEK_09) di babak Pagi minimal 3 kali.',
        'logic': "morningFrogPlayedCount['TEK_09'] >= 3"
    },
    'ACH_012': {
        'name': 'Diskusi Bebek Karet (Rubber Duck)',
        'desc': 'Memainkan kartu teknik Rubber Duck Debugging (TEK_32) minimal 3 kali dalam satu semester.',
        'logic': "techniqueUsageCount['TEK_32'] >= 3"
    },
    'ACH_013': {
        'name': 'Aturan Lima Detik Langsung Gerak',
        'desc': 'Memainkan kartu teknik 5-Second Rule (TEK_31) minimal 4 kali dalam satu semester.',
        'hint': 'Hitung mundur 5-4-3-2-1 dan langsung ambil tindakan sebelum rasa malas menguasai.',
        'logic': "techniqueUsageCount['TEK_31'] >= 4"
    },
    'ACH_019': {
        'name': 'Kombinasi Ritme & Uji Ingatan',
        'desc': 'Memainkan Pomodoro Technique (TEK_01) dan Active Recall & Flashcard (TEK_16) pada 2 babak belajar berturut-turut.',
        'logic': "consecutivePhaseTechniquesPlayed == ['TEK_01', 'TEK_16']"
    },
    'ACH_094': {
        'name': 'Eksplorasi Gaya Rehat (8 Ragam Istirahat)',
        'desc': 'Pernah mencoba seluruh 8 variasi aksi istirahat yang tersedia di Jadwal-In! dalam riwayat bermain.',
        'hint': 'Cobalah berbagai cara melepas lelah dari Power Nap, Tidur Nyenyak, Podcast, Nongkrong, hingga Novel Ringan.',
        'logic': 'lifetimeUniqueRestsUsedCount >= 8'
    }
}

for ach in achievements:
    aid = ach['id']
    if aid in tech_fixes:
        for k, v in tech_fixes[aid].items():
            ach[k] = v

with open(json_path, 'w', encoding='utf-8') as f:
    json.dump(achievements, f, indent=2, ensure_ascii=False)

print('Updated technique IDs in json successfully!')

# Regenerate Excel
wb = openpyxl.Workbook()
ws = wb.active
ws.title = "120 Capaian Mahasiswa"
ws.views.sheetView[0].showGridLines = True

HEADER_BG = "3D2614"
HEADER_FG = "FFFFFF"
ZEBRA_BG = "FAF6EE"
BORDER_COLOR = "D4C3A3"

header_font = Font(name="Calibri", size=11, bold=True, color=HEADER_FG)
header_fill = PatternFill(start_color=HEADER_BG, end_color=HEADER_BG, fill_type="solid")
header_align = Alignment(horizontal="center", vertical="center", wrap_text=True)

thin_border = Border(
    left=Side(style="thin", color=BORDER_COLOR),
    right=Side(style="thin", color=BORDER_COLOR),
    top=Side(style="thin", color=BORDER_COLOR),
    bottom=Side(style="thin", color=BORDER_COLOR)
)

headers = [
    "No", "ID Capaian", "Nama Capaian (Piagam)", "Kategori Utama",
    "Sub-Kategori", "Tipe Capaian", "Seri Kontinu", "Tier Tingkat",
    "Rarity Sistem", "Deskripsi Capaian Mahasiswa", "Petunjuk Terkunci (Hint)",
    "Syarat Logika / Formula Engine", "Pemicu (Trigger)"
]

ws.append(headers)
ws.row_dimensions[1].height = 28

for col_num in range(1, len(headers) + 1):
    cell = ws.cell(row=1, column=col_num)
    cell.font = header_font
    cell.fill = header_fill
    cell.alignment = header_align
    cell.border = thin_border

body_font = Font(name="Calibri", size=10)
bold_font = Font(name="Calibri", size=10, bold=True)
italic_font = Font(name="Calibri", size=9, italic=True)

for i, ach in enumerate(achievements, start=2):
    row_data = [
        ach["no"],
        ach["id"],
        ach["name"],
        ach["category"],
        ach["sub_category"],
        ach["type"],
        ach["series"],
        ach["tier"],
        ach["rarity"],
        ach["desc"],
        ach["hint"],
        ach["logic"],
        ach["trigger"]
    ]
    ws.append(row_data)
    ws.row_dimensions[i].height = 24
    
    is_zebra = (i % 2 == 1)
    row_bg = ZEBRA_BG if is_zebra else "FFFFFF"
    default_fill = PatternFill(start_color=row_bg, end_color=row_bg, fill_type="solid")
    
    for col_idx in range(1, len(headers) + 1):
        c = ws.cell(row=i, column=col_idx)
        c.font = body_font
        c.fill = default_fill
        c.border = thin_border
        
        if col_idx in [1, 2, 6, 7, 8, 9, 13]:
            c.alignment = Alignment(horizontal="center", vertical="center")
        elif col_idx in [3, 4, 5]:
            c.alignment = Alignment(horizontal="left", vertical="center")
            if col_idx == 3:
                c.font = bold_font
        else:
            c.alignment = Alignment(horizontal="left", vertical="center", wrap_text=True)
            if col_idx == 11:
                c.font = italic_font
            elif col_idx == 12:
                c.font = Font(name="Consolas", size=9)

col_widths = {
    1: 6, 2: 13, 3: 36, 4: 32, 5: 28, 6: 18, 7: 26,
    8: 14, 9: 14, 10: 48, 11: 44, 12: 36, 13: 18
}
for col_idx, width in col_widths.items():
    col_letter = get_column_letter(col_idx)
    ws.column_dimensions[col_letter].width = width

# Sheet 2: Ringkasan & Taksonomi
ws2 = wb.create_sheet(title="Ringkasan & Taksonomi")
ws2.views.sheetView[0].showGridLines = True
ws2.append(["RINGKASAN TAKSONOMI 120 CAPAIAN PRESTASI MAHASISWA JADWAL-IN! (FINAL AUDITED)"])
ws2.cell(row=1, column=1).font = Font(name="Calibri", size=14, bold=True, color="3D2614")
ws2.row_dimensions[1].height = 30
ws2.append([])

ws2.append(["Pilar Kategori", "Tipe Capaian", "Jumlah Kuota", "Fokus Utama & Implementasi"])
ws2.row_dimensions[3].height = 24
for col_idx in range(1, 5):
    c = ws2.cell(row=3, column=col_idx)
    c.font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    c.fill = PatternFill(start_color="3D2614", end_color="3D2614", fill_type="solid")
    c.alignment = Alignment(horizontal="center", vertical="center")
    c.border = thin_border

summary_data = [
    ("1. Regulasi Diri & Strategi Belajar", "Milestone (Diskrit)", 20, "Teknik manajemen waktu (Pomodoro TEK_01, Feynman TEK_15, Active Recall TEK_16, Time Blocking TEK_12), penguraian beban mental, dan MAPS-15."),
    ("2. Kesehatan Mental & Dinamika Kampus", "Milestone (Diskrit)", 20, "Manajemen stres, The Zone, 8 ragam istirahat, event kampus, dan aturan 85% kumpul nekat."),
    ("3. Prestasi Akademik & Transkrip Nilai", "Milestone (Diskrit)", 20, "IPK 4.00, Tier S kelulusan, 0 bolos presensi, pemahaman 120 cap, ketuntasan 100% tugas, dan panen 400 pemahaman."),
    ("4. Eksplorasi 12 Karakter & Mekanik Unik", "Milestone (Diskrit)", 24, "12 kelulusan mahasiswa (6 reguler + 6 expert) dan 12 feat mekanik unik (Raden, Fabian, Divan, Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia)."),
    ("5. Koleksi, Arsip & Momen Unik Kampus", "Milestone (Diskrit)", 16, "10 Ending ensiklopedia, 39 kartu teknik buku catatan, 8 variasi istirahat, perpustakaan, tanpa reroll, dan gelar mahasiswa legendaris."),
    ("6. Prestasi Bertingkat & Ketahanan Berkelanjutan", "Bertingkat (Continuous)", 20, "5 seri bertingkat rasional: Speedrun Umum (15, 10, 7, 5 mnt), Speedrun Tier S, Total Lulus, Streak Tier S, Streak Presensi."),
    ("TOTAL KESELURUHAN", "Lengkap & Tervalidasi 100%", 120, "Seluruh capaian telah diverifikasi 100% possible dan kompatibel penuh dengan data sheet resmi.")
]

for row_idx, (pilar, tipe, kuota, fokus) in enumerate(summary_data, start=4):
    ws2.append([pilar, tipe, kuota, fokus])
    ws2.row_dimensions[row_idx].height = 22
    is_total = (pilar == "TOTAL KESELURUHAN")
    for col_idx in range(1, 5):
        c = ws2.cell(row=row_idx, column=col_idx)
        c.border = thin_border
        if is_total:
            c.font = Font(name="Calibri", size=11, bold=True, color="3D2614")
            c.fill = PatternFill(start_color="FEF3C7", end_color="FEF3C7", fill_type="solid")
        else:
            c.font = Font(name="Calibri", size=10)
        if col_idx in [2, 3]:
            c.alignment = Alignment(horizontal="center", vertical="center")
        else:
            c.alignment = Alignment(horizontal="left", vertical="center")

ws2.column_dimensions["A"].width = 38
ws2.column_dimensions["B"].width = 24
ws2.column_dimensions["C"].width = 16
ws2.column_dimensions["D"].width = 72

excel_path = r'd:\JadwalIn\docs\ACHIEVEMENT_120_JADWALIN.xlsx'
wb.save(excel_path)
print(f'Excel master saved to: {excel_path}')

# Copy to Downloads
downloads_excel = r'C:\Users\itspallyourfren\Downloads\ACHIEVEMENT_120_JADWALIN.xlsx'
shutil.copyfile(excel_path, downloads_excel)
print(f'Copied updated Excel to Downloads: {downloads_excel}')
