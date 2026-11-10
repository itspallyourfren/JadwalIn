# scripts/audit_code_leaks.py
import os
import json
import re

DATA_DIR = r"D:\JadwalIn\game\src\data"
PATTERN_PAREN = re.compile(r"\((TEK_\d+|FAL_\d+|CHR-\d+|END_\d+|TSK-\d+|ACH_\d+|IST_\d+|ACT_\d+|EVT_\d+)\)")
PATTERN_CODE = re.compile(r"\b(TEK_\d+|FAL_\d+|CHR-\d+|END_\d+|TSK-\d+|ACH_\d+)\b")

PLAYER_FIELDS = {"name", "desc", "description", "title", "hint", "sub_category", "epilogue", "reflection", "flavorText"}

for fname in os.listdir(DATA_DIR):
    if not fname.endswith(".json") or fname == "sheet_dump.json":
        continue
    fpath = os.path.join(DATA_DIR, fname)
    with open(fpath, "r", encoding="utf-8") as f:
        try:
            data = json.load(f)
        except Exception as e:
            continue
    
    leaks = []
    
    def check_obj(obj, path=""):
        if isinstance(obj, dict):
            for k, v in obj.items():
                if k in PLAYER_FIELDS and isinstance(v, str):
                    if PATTERN_CODE.search(v):
                        leaks.append((f"{path}.{k}", v))
                else:
                    check_obj(v, f"{path}.{k}")
        elif isinstance(obj, list):
            for idx, item in enumerate(obj):
                check_obj(item, f"{path}[{idx}]")

    check_obj(data)
    if leaks:
        print(f"File: {fname} has {len(leaks)} text leaks:")
        for field, text in leaks[:10]:
            print(f"  [{field}]: {text}")
        if len(leaks) > 10:
            print(f"  ... and {len(leaks) - 10} more.")
