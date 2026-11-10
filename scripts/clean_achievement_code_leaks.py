# scripts/clean_achievement_code_leaks.py
import json
import re

FILES = [
    r"D:\JadwalIn\game\src\data\achievements.json",
    r"D:\JadwalIn\docs\achievements_120.json"
]

PATTERN = re.compile(r"\s*\((TEK_\d+|FAL_\d+|CHR-\d+|END_\d+|TSK-\d+|ACH_\d+|IST_\d+|ACT_\d+|EVT_\d+)\)")

for fpath in FILES:
    with open(fpath, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    modified_count = 0
    for item in data:
        for field in ["name", "desc", "hint", "sub_category"]:
            val = item.get(field)
            if val and PATTERN.search(val):
                new_val = PATTERN.sub("", val)
                # Clean up any residual double spaces
                new_val = re.sub(r"\s+", " ", new_val).strip()
                item[field] = new_val
                modified_count += 1
    
    with open(fpath, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    print(f"Cleaned {fpath}: {modified_count} fields updated.")
