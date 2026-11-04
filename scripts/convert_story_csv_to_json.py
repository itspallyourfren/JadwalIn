# scripts/convert_story_csv_to_json.py
import csv
import json
import os

CSV_PATH = "d:/JadwalIn/copywriting/16_STORY_VISUAL_NOVEL.csv"
CSV_EXPERT_PATH = "d:/JadwalIn/copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv"
JSON_PATH = "d:/JadwalIn/game/src/data/storyDialogue.json"
JSON_EXPERT_PATH = "d:/JadwalIn/game/src/data/storyDialogueExpert.json"

def read_dialogue_csv(csv_path):
    rows = []
    if not os.path.exists(csv_path):
        return rows
    with open(csv_path, "r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for r in reader:
            clean_row = {k.strip().replace('\ufeff', ''): v.strip() for k, v in r.items() if k}
            try:
                clean_row["Urutan_Dialog"] = int(float(clean_row["Urutan_Dialog"]))
            except (ValueError, KeyError):
                clean_row["Urutan_Dialog"] = 1
            rows.append(clean_row)
    return rows

# Read both regular and expert story dialogue
regular_rows = read_dialogue_csv(CSV_PATH)
expert_rows = read_dialogue_csv(CSV_EXPERT_PATH)

# Save modular expert JSON
os.makedirs(os.path.dirname(JSON_EXPERT_PATH), exist_ok=True)
with open(JSON_EXPERT_PATH, "w", encoding="utf-8") as f:
    json.dump(expert_rows, f, ensure_ascii=False, indent=2)

# Save unified storyDialogue.json containing all characters (CHR-01 s.d. CHR-12)
all_rows = regular_rows + expert_rows
with open(JSON_PATH, "w", encoding="utf-8") as f:
    json.dump(all_rows, f, ensure_ascii=False, indent=2)

print(f"Converted {len(regular_rows)} regular + {len(expert_rows)} expert = {len(all_rows)} total dialogue rows into {JSON_PATH}")
