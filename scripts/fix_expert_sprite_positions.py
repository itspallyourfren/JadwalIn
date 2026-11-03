# -*- coding: utf-8 -*-
"""
Fix Posisi_Sprite in expert story dialogue files:
- Hero (the character of the file) MUST ALWAYS be 'Kiri'
- Other characters / NPCs MUST ALWAYS be 'Kanan'
- Narator / Narasi Penutup MUST ALWAYS be 'None'
"""

import os
import re

CHAR_HERO_MAP = {
    "chr07_bhumi.py": "Bhumi",
    "chr08_mahika.py": "Mahika",
    "chr09_rendra.py": "Rendra",
    "chr10_rasheed.py": "Rasheed",
    "chr11_nindya.py": "Nindya",
    "chr12_pia.py": "Pia",
}

STORY_DATA_DIR = os.path.abspath(r"d:\JadwalIn\scripts\story_data")

for filename, hero in CHAR_HERO_MAP.items():
    filepath = os.path.join(STORY_DATA_DIR, filename)
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    # We want to replace "Posisi_Sprite": "..." based on "Nama_Pembicara": "..."
    # A single dictionary entry looks like:
    # {"Story_Id": "...", ..., "Nama_Pembicara": "...", "Posisi_Sprite": "...", ...}
    
    # We can parse line-by-line or entry-by-entry
    def fix_entry(match):
        speaker = match.group(1)
        if speaker in ("Narator", "Narasi Penutup"):
            pos = "None"
        elif speaker == hero:
            pos = "Kiri"
        else:
            pos = "Kanan"
        return f'"Nama_Pembicara": "{speaker}", "Posisi_Sprite": "{pos}"'

    pattern = r'"Nama_Pembicara":\s*"([^"]+)",\s*"Posisi_Sprite":\s*"[^"]*"'
    new_content, count = re.subn(pattern, fix_entry, content)

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(new_content)

    print(f"Fixed {filename}: {count} occurrences updated for hero '{hero}'.")

print("All story_data source files updated!")
