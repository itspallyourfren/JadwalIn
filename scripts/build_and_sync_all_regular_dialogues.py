# -*- coding: utf-8 -*-
"""
Master Build & Sync Script: Visual Novel Dialogues for 6 Regular Characters (CHR-01..06)
- Preserves all original 359 story dialogue lines (Baseline / Varian 1)
- Appends the new interpersonal & relationship story lines as Varian 2 (_VAR2)
- Total regular dialogue lines: 701 lines across 313 unique scenes
- Generates copywriting/16_STORY_VISUAL_NOVEL.csv
- Updates COPYWRITING_MASTER_JADWALIN.xlsx (Sheets: 16_STORY_VISUAL_NOVEL, 02_PILIH_KARAKTER, 17_PANDUAN_PROMPT_AI_STORY)
- Calls convert_story_csv_to_json.py to rebuild game/src/data/storyDialogue.json
- Syncs to Google Sheets via gsheets CLI
"""

import os
import sys
import csv
import json
import subprocess
import openpyxl

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from story_data.chr01_raden import RADEN_DIALOGUES
from story_data.chr02_nirmala import NIRMALA_DIALOGUES
from story_data.chr03_celyn import CELYN_DIALOGUES
from story_data.chr04_fabian import FABIAN_DIALOGUES
from story_data.chr05_divan import DIVAN_DIALOGUES
from story_data.chr06_sheva import SHEVA_DIALOGUES

FIELDNAMES = [
    "Story_Id",
    "Kategori",
    "Character_Id",
    "Chapter",
    "Kondisi_Pemicu",
    "Urutan_Dialog",
    "Nama_Pembicara",
    "Posisi_Sprite",
    "Ekspresi_Sprite",
    "Teks_Dialog",
    "Catatan_Konteks"
]

def main():
    all_regular_lines = []
    print("=" * 70)
    print("BUILDING UNIFIED REGULAR STORY DATASET (ORIGINAL + VARIAN 2)")
    print("=" * 70)

    # 1. Load Original Baseline Stories (Varian 1) from original_16_story.csv
    orig_csv_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "story_data", "original_16_story.csv")
    if os.path.exists(orig_csv_path):
        with open(orig_csv_path, "r", encoding="utf-8-sig") as f:
            reader = csv.DictReader(f)
            for row in reader:
                cleaned = dict(row)
                cleaned["Urutan_Dialog"] = int(cleaned.get("Urutan_Dialog", 1))
                cleaned["Chapter"] = str(cleaned.get("Chapter", "1"))
                all_regular_lines.append(cleaned)
        print(f"[OK] Loaded {len(all_regular_lines)} original baseline story lines from {orig_csv_path}")
    else:
        print(f"[ERROR] Original story file not found: {orig_csv_path}")
        sys.exit(1)

    # 2. Append New Variant 2 Stories (_VAR2) with interpersonal & family relationships
    variant_characters = [
        ("CHR-01", "Raden", RADEN_DIALOGUES),
        ("CHR-02", "Nirmala", NIRMALA_DIALOGUES),
        ("CHR-03", "Celyn", CELYN_DIALOGUES),
        ("CHR-04", "Fabian", FABIAN_DIALOGUES),
        ("CHR-05", "Divan", DIVAN_DIALOGUES),
        ("CHR-06", "Sheva", SHEVA_DIALOGUES),
    ]

    var2_count = 0
    for char_id, name, dataset in variant_characters:
        scenes = set(x["Story_Id"] for x in dataset)
        print(f"[VAR2 - {char_id} {name}]: {len(dataset)} lines across {len(scenes)} variant scenes")
        for row in dataset:
            cleaned = dict(row)
            # Ensure Story_Id has _VAR2 suffix
            if not cleaned["Story_Id"].endswith("_VAR2"):
                cleaned["Story_Id"] = f"{cleaned['Story_Id']}_VAR2"
            cleaned["Urutan_Dialog"] = int(cleaned.get("Urutan_Dialog", 1))
            cleaned["Chapter"] = str(cleaned.get("Chapter", "1"))
            all_regular_lines.append(cleaned)
            var2_count += 1

    total_scenes = len(set(x["Story_Id"] for x in all_regular_lines))
    print("=" * 70)
    print(f"TOTAL UNIFIED REGULAR LINES: {len(all_regular_lines)} lines ({len(all_regular_lines) - var2_count} original + {var2_count} Varian 2) across {total_scenes} scenes.")
    print("=" * 70)

    # 3. Write CSV file: copywriting/16_STORY_VISUAL_NOVEL.csv
    csv_path = os.path.abspath("copywriting/16_STORY_VISUAL_NOVEL.csv")
    with open(csv_path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        for row in all_regular_lines:
            writer.writerow({k: row.get(k, "") for k in FIELDNAMES})
    print(f"[OK] CSV written: {csv_path} ({os.path.getsize(csv_path)} bytes)")

    # 4. Update Excel file COPYWRITING_MASTER_JADWALIN.xlsx
    excel_path = os.path.abspath("COPYWRITING_MASTER_JADWALIN.xlsx")
    if os.path.exists(excel_path):
        try:
            wb = openpyxl.load_workbook(excel_path)
            # Update 16_STORY_VISUAL_NOVEL
            sheet_title = "16_STORY_VISUAL_NOVEL"
            if sheet_title in wb.sheetnames:
                del wb[sheet_title]
            ws = wb.create_sheet(title=sheet_title)
            ws.append(FIELDNAMES)
            for row in all_regular_lines:
                ws.append([row.get(k, "") for k in FIELDNAMES])
            print(f"[OK] Excel updated: {excel_path} (Sheet: {sheet_title})")

            # Update 02_PILIH_KARAKTER from CSV
            pilih_csv = os.path.abspath("copywriting/02_PILIH_KARAKTER.csv")
            if os.path.exists(pilih_csv) and "02_PILIH_KARAKTER" in wb.sheetnames:
                del wb["02_PILIH_KARAKTER"]
                ws2 = wb.create_sheet(title="02_PILIH_KARAKTER")
                with open(pilih_csv, "r", encoding="utf-8-sig") as pf:
                    preader = csv.reader(pf)
                    for prow in preader:
                        ws2.append(prow)
                print(f"[OK] Excel updated: {excel_path} (Sheet: 02_PILIH_KARAKTER)")

            # Update 17_PANDUAN_PROMPT_AI_STORY from CSV
            panduan_csv = os.path.abspath("copywriting/17_PANDUAN_PROMPT_AI_STORY.csv")
            if os.path.exists(panduan_csv) and "17_PANDUAN_PROMPT_AI_STORY" in wb.sheetnames:
                del wb["17_PANDUAN_PROMPT_AI_STORY"]
                ws3 = wb.create_sheet(title="17_PANDUAN_PROMPT_AI_STORY")
                with open(panduan_csv, "r", encoding="utf-8-sig") as qf:
                    qreader = csv.reader(qf)
                    for qrow in qreader:
                        ws3.append(qrow)
                print(f"[OK] Excel updated: {excel_path} (Sheet: 17_PANDUAN_PROMPT_AI_STORY)")

            wb.save(excel_path)
            print(f"[OK] Master Excel successfully saved: {excel_path}")
        except Exception as e:
            print(f"[WARN] Failed to update Excel: {e}")

    # 5. Call scripts/convert_story_csv_to_json.py to rebuild storyDialogue.json
    print("=" * 70)
    print("REBUILDING UNIFIED storyDialogue.json VIA convert_story_csv_to_json.py")
    print("=" * 70)
    convert_script = os.path.abspath("scripts/convert_story_csv_to_json.py")
    subprocess.run([sys.executable, convert_script], check=True)

    # 6. Sync to Google Sheets using gsheets CLI
    print("=" * 70)
    print("SYNCING TO GOOGLE SHEETS VIA GSHEETS CLI")
    print("=" * 70)
    gsheets_cli = r"C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe"
    spreadsheet_id = "198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo"

    sync_targets = [
        ("16_STORY_VISUAL_NOVEL", csv_path),
        ("02_PILIH_KARAKTER", os.path.abspath("copywriting/02_PILIH_KARAKTER.csv")),
        ("17_PANDUAN_PROMPT_AI_STORY", os.path.abspath("copywriting/17_PANDUAN_PROMPT_AI_STORY.csv")),
    ]

    if os.path.exists(gsheets_cli):
        for target_sheet, target_csv in sync_targets:
            cmd = [
                gsheets_cli,
                "mutate",
                "import-csv",
                spreadsheet_id,
                target_csv,
                "--sheet",
                target_sheet
            ]
            print(f"Executing: {' '.join(cmd)}")
            res = subprocess.run(cmd, capture_output=True, text=True)
            if res.returncode == 0:
                print(f"[SUCCESS] Google Sheet '{target_sheet}' synced successfully!")
                print(res.stdout.strip())
            else:
                print(f"[ERROR] Syncing '{target_sheet}' failed with code {res.returncode}:")
                print(res.stderr.strip() or res.stdout.strip())
    else:
        print(f"[SKIP] gsheets CLI not found at {gsheets_cli}")

    print("=" * 70)
    print("ALL OPERATIONS COMPLETED SUCCESSFULLY!")
    print("=" * 70)

if __name__ == "__main__":
    main()
