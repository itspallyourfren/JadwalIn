import openpyxl
import json

wb = openpyxl.load_workbook("D:/JadwalIn/sheet.xlsx", data_only=True)
dump = {}
for sheet_name in wb.sheetnames:
    ws = wb[sheet_name]
    rows = []
    for r in ws.iter_rows(values_only=True):
        # strip trailing Nones if whole row is empty
        if any(cell is not None for cell in r):
            rows.append(list(r))
    dump[sheet_name] = rows
    print(f"Sheet '{sheet_name}': {len(rows)} rows dumped")

with open("D:/JadwalIn/sheet_dump.json", "w", encoding="utf-8") as f:
    json.dump(dump, f, ensure_ascii=False, indent=2)

print("Successfully updated D:/JadwalIn/sheet_dump.json!")
