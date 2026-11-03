# -*- coding: utf-8 -*-
"""
Master Build & Sync Script: 240 Visual Novel Scenes for 6 Expert Characters (CHR-07..12)
- Merges chr07..chr12 dialogue modules
- Normalizes Posisi_Sprite (Kiri, Kanan, None)
- Generates copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv
- Updates COPYWRITING_MASTER_JADWALIN.xlsx (Sheet: 16B_STORY_VN_EXPERT)
- Generates game/src/data/storyDialogueExpert.json
- Merges into game/src/data/storyDialogue.json
- Syncs to Google Sheets via gsheets CLI
"""

import os
import sys
import csv
import json
import subprocess
from collections import defaultdict

# Add parent path for imports
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from story_data.chr07_bhumi import BHUMI_DIALOGUES
from story_data.chr08_mahika import MAHIKA_DIALOGUES
from story_data.chr09_rendra import RENDRA_DIALOGUES
from story_data.chr10_rasheed import RASHEED_DIALOGUES
from story_data.chr11_nindya import NINDYA_DIALOGUES
from story_data.chr12_pia import PIA_DIALOGUES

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

def normalize_posisi(pos: str) -> str:
    if not pos or pos in ("None", "none", "NONE"):
        return "None"
    pos_clean = pos.strip().capitalize()
    if pos_clean in ("Left", "Kiri"):
        return "Kiri"
    if pos_clean in ("Right", "Kanan"):
        return "Kanan"
    if pos_clean in ("Center", "Tengah"):
        return "Tengah"
    return pos_clean

def normalize_line(line: dict, hero_name: str) -> dict:
    cleaned = dict(line)
    speaker = cleaned.get("Nama_Pembicara", "").strip()
    if speaker in ("Narator", "Narasi Penutup"):
        cleaned["Posisi_Sprite"] = "None"
    elif speaker == hero_name:
        cleaned["Posisi_Sprite"] = "Kiri"
    else:
        cleaned["Posisi_Sprite"] = "Kanan"
    cleaned["Urutan_Dialog"] = int(cleaned.get("Urutan_Dialog", 1))
    cleaned["Chapter"] = str(cleaned.get("Chapter", "1"))
    return cleaned

def main():
    characters = [
        ("CHR-07", "Bhumi", BHUMI_DIALOGUES),
        ("CHR-08", "Mahika", MAHIKA_DIALOGUES),
        ("CHR-09", "Rendra", RENDRA_DIALOGUES),
        ("CHR-10", "Rasheed", RASHEED_DIALOGUES),
        ("CHR-11", "Nindya", NINDYA_DIALOGUES),
        ("CHR-12", "Pia", PIA_DIALOGUES),
    ]

    all_expert_lines = []
    print("=" * 70)
    print("VALIDATING EXPERT CHARACTERS STORY DATASETS")
    print("=" * 70)

    for char_id, name, dataset in characters:
        scenes = defaultdict(list)
        for row in dataset:
            cleaned = normalize_line(row, name)
            all_expert_lines.append(cleaned)
            scenes[cleaned["Story_Id"]].append(cleaned)

        prologue_scenes = [sid for sid in scenes if scenes[sid][0]["Kategori"] == "Prologue"]
        trans_scenes = [sid for sid in scenes if scenes[sid][0]["Kategori"] == "Chapter_Transition"]
        epilogue_scenes = [sid for sid in scenes if scenes[sid][0]["Kategori"] == "Ending_Epilogue"]

        print(f"[{char_id} - {name}]")
        print(f"  Total Lines    : {len(dataset)}")
        print(f"  Total Scenes   : {len(scenes)} (Target: 40)")
        print(f"  - Prologue     : {len(prologue_scenes)} scenes (Target: 2)")
        print(f"  - Transition   : {len(trans_scenes)} scenes (Target: 18)")
        print(f"  - Epilogue     : {len(epilogue_scenes)} scenes (Target: 20)")

        assert len(scenes) == 40, f"Error: {char_id} has {len(scenes)} scenes instead of 40!"
        assert len(prologue_scenes) == 2, f"Error: {char_id} has {len(prologue_scenes)} prologues!"
        assert len(trans_scenes) == 18, f"Error: {char_id} has {len(trans_scenes)} transitions!"
        assert len(epilogue_scenes) == 20, f"Error: {char_id} has {len(epilogue_scenes)} epilogues!"

    total_scenes = len(set(x["Story_Id"] for x in all_expert_lines))
    print("=" * 70)
    print(f"ALL CHECKS PASSED: {len(characters)} Characters, {total_scenes} Unique Scenes, {len(all_expert_lines)} Total Lines.")
    print("=" * 70)

    # 1. Write CSV file
    csv_path = os.path.abspath("copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv")
    os.makedirs(os.path.dirname(csv_path), exist_ok=True)
    with open(csv_path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        for row in all_expert_lines:
            writer.writerow({k: row.get(k, "") for k in FIELDNAMES})
    print(f"[OK] CSV written: {csv_path} ({os.path.getsize(csv_path)} bytes)")

    # 2. Update Excel file COPYWRITING_MASTER_JADWALIN.xlsx
    excel_path = os.path.abspath("COPYWRITING_MASTER_JADWALIN.xlsx")
    if os.path.exists(excel_path):
        try:
            import openpyxl
            wb = openpyxl.load_workbook(excel_path)
            sheet_title = "16B_STORY_VN_EXPERT"
            if sheet_title in wb.sheetnames:
                del wb[sheet_title]
            ws = wb.create_sheet(title=sheet_title)

            # Write header
            ws.append(FIELDNAMES)
            for row in all_expert_lines:
                ws.append([row.get(k, "") for k in FIELDNAMES])

            wb.save(excel_path)
            print(f"[OK] Excel updated: {excel_path} (Sheet: {sheet_title})")
        except Exception as e:
            print(f"[WARN] Failed to update Excel: {e}")

    # 3. Write storyDialogueExpert.json
    expert_json_path = os.path.abspath("game/src/data/storyDialogueExpert.json")
    with open(expert_json_path, "w", encoding="utf-8") as f:
        json.dump(all_expert_lines, f, ensure_ascii=False, indent=2)
    print(f"[OK] Expert JSON written: {expert_json_path}")

    # 4. Merge into game/src/data/storyDialogue.json
    master_json_path = os.path.abspath("game/src/data/storyDialogue.json")
    if os.path.exists(master_json_path):
        with open(master_json_path, "r", encoding="utf-8") as f:
            existing_dialogues = json.load(f)

        expert_char_ids = {"CHR-07", "CHR-08", "CHR-09", "CHR-10", "CHR-11", "CHR-12"}
        # Filter out existing expert character lines
        base_dialogues = [line for line in existing_dialogues if line.get("Character_Id") not in expert_char_ids]
        
        merged_dialogues = base_dialogues + all_expert_lines
        with open(master_json_path, "w", encoding="utf-8") as f:
            json.dump(merged_dialogues, f, ensure_ascii=False, indent=2)
        print(f"[OK] Merged master JSON written: {master_json_path} (Total lines: {len(merged_dialogues)})")

    # 5. Sync to Google Sheets using gsheets CLI
    print("=" * 70)
    print("SYNCING TO GOOGLE SHEETS VIA GSHEETS CLI")
    print("=" * 70)
    gsheets_cli = r"C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe"
    spreadsheet_id = "198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo"
    target_sheet = "16B_STORY_VN_EXPERT"

    if os.path.exists(gsheets_cli):
        cmd = [
            gsheets_cli,
            "mutate",
            "import-csv",
            spreadsheet_id,
            csv_path,
            "--sheet",
            target_sheet
        ]
        print("Executing:", " ".join(cmd))
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode == 0:
            print(f"[SUCCESS] Google Sheet synced successfully!")
            print(res.stdout.strip())
        else:
            print(f"[ERROR] Google Sheet sync returned code {res.returncode}:")
            print(res.stderr.strip() or res.stdout.strip())
    else:
        print(f"[SKIP] gsheets CLI not found at {gsheets_cli}")

    print("=" * 70)
    print("ALL BUILD & SYNC OPERATIONS COMPLETE!")
    print("=" * 70)

if __name__ == "__main__":
    main()
