# scripts/convert_story_csv_to_json.py
import csv
import json
import os

CSV_PATH = "d:/JadwalIn/copywriting/16_STORY_VISUAL_NOVEL.csv"
JSON_PATH = "d:/JadwalIn/game/src/data/storyDialogue.json"

CSV_EXPERT_PATH = "d:/JadwalIn/copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv"
JSON_EXPERT_PATH = "d:/JadwalIn/game/src/data/storyDialogueExpert.json"

def convert_csv_to_json(csv_path, json_path):
    rows = []
    if not os.path.exists(csv_path):
        return
    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for r in reader:
            clean_row = {k.strip(): v.strip() for k, v in r.items() if k}
            try:
                clean_row["Urutan_Dialog"] = int(float(clean_row["Urutan_Dialog"]))
            except (ValueError, KeyError):
                clean_row["Urutan_Dialog"] = 1
            rows.append(clean_row)

    os.makedirs(os.path.dirname(json_path), exist_ok=True)
    with open(json_path, "w", encoding="utf-8") as f:
        json.dump(rows, f, ensure_ascii=False, indent=2)

    print(f"Converted {len(rows)} dialogue rows from {csv_path} to {json_path}")

convert_csv_to_json(CSV_PATH, JSON_PATH)
convert_csv_to_json(CSV_EXPERT_PATH, JSON_EXPERT_PATH)
