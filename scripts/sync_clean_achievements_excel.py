# scripts/sync_clean_achievements_excel.py
import json
import shutil
import openpyxl

EXCEL_DOCS = r"D:\JadwalIn\docs\ACHIEVEMENT_120_JADWALIN.xlsx"
EXCEL_DOWN = r"C:\Users\itspallyourfren\Downloads\ACHIEVEMENT_120_JADWALIN.xlsx"
JSON_PATH = r"D:\JadwalIn\docs\achievements_120.json"

with open(JSON_PATH, "r", encoding="utf-8") as f:
    data = json.load(f)

wb = openpyxl.load_workbook(EXCEL_DOCS)
ws = wb["158 Capaian Mahasiswa"]

# Column map based on header row 3
# 1: No, 2: ID Capaian, 3: Nama Capaian, 4: Pilar Kategori, 5: Sub-Kategori,
# 6: Tipe Capaian, 7: Seri Bertingkat, 8: Tingkatan, 9: Rarity, 10: Narasi & Makna,
# 11: Petunjuk, 12: Formula Logika, 13: Waktu Pemicu

row_start = 4
for idx, item in enumerate(data):
    r = row_start + idx
    ws.cell(row=r, column=3, value=item["name"])
    ws.cell(row=r, column=10, value=item["desc"])
    ws.cell(row=r, column=11, value=item["hint"])
    ws.cell(row=r, column=5, value=item["sub_category"])

wb.save(EXCEL_DOCS)
shutil.copy2(EXCEL_DOCS, EXCEL_DOWN)
print("Updated Excel files in docs and Downloads successfully.")
