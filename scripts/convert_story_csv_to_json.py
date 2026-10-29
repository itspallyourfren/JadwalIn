# scripts/convert_story_csv_to_json.py
import csv
import json
import os

CSV_PATH = "d:/JadwalIn/copywriting/16_STORY_VISUAL_NOVEL.csv"
JSON_PATH = "d:/JadwalIn/game/src/data/storyDialogue.json"

rows = []
with open(CSV_PATH, "r", encoding="utf-8") as f:
    reader = csv.DictReader(f)
    for r in reader:
        # Strip keys and values
        clean_row = {k.strip(): v.strip() for k, v in r.items() if k}
        # Cast Urutan_Dialog to int
        try:
            clean_row["Urutan_Dialog"] = int(float(clean_row["Urutan_Dialog"]))
        except (ValueError, KeyError):
            clean_row["Urutan_Dialog"] = 1
        rows.append(clean_row)

os.makedirs(os.path.dirname(JSON_PATH), exist_ok=True)
with open(JSON_PATH, "w", encoding="utf-8") as f:
    json.dump(rows, f, ensure_ascii=False, indent=2)

print(f"Converted {len(rows)} dialogue rows from {CSV_PATH} to {JSON_PATH}")
