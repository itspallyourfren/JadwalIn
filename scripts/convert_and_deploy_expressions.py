# -*- coding: utf-8 -*-
r"""
Convert, Compress, and Deploy New Expressions for Expert Characters (CHR-07..12)
Source: D:\Download\New JI Char\Expressions
Destination:
  - game/public/assets/char/expressions/
  - game/public/assets/char/sprites/
Target Resolution: (1200, 1600) WebP with quality=85
"""

import os
import sys
from PIL import Image

TARGET_WIDTH = 1200
TARGET_HEIGHT = 1600
QUALITY = 85

SOURCE_BASE = r"D:\Download\New JI Char\Expressions"
EXPR_DEST = r"d:\JadwalIn\game\public\assets\char\expressions"
SPRITE_DEST = r"d:\JadwalIn\game\public\assets\char\sprites"

CONFIG = {
    "CHR-07": {
        "folder": "Bhumi",
        "prefix": "chr_07_bhumi",
        "sprite_name": "sprite_chr_07_bhumi.webp",
        "sprite_source": "Bhumi Biasa.png",
        "map": {
            "biasa": "Bhumi Biasa.png",
            "fokus": "Bhumi Biasa.png",  # User request: "bumi gada ekspresi fokus, jadi pake yg biasa"
            "lelah": "Bhumi Lelah.png",
            "panik": "Bhumi Panik.png",
            "senang": "Bhumi Senang.png",
            "getir": "Bhumi Stres.png",   # Bhumi's canonical signature in assetMap
            "tertekan": "Bhumi Stres.png",
            "menangis": "Bhumi Menangis.png",
            "pasrah": "Bhumi Lelah.png",
            "hangat": "Bhumi Senang.png",
        }
    },
    "CHR-08": {
        "folder": "Mahika",
        "prefix": "chr_08_mahika",
        "sprite_name": "sprite_chr_08_mahika.webp",
        "sprite_source": "Mahika Biasa.png",
        "map": {
            "biasa": "Mahika Biasa.png",
            "fokus": "Mahika Fokus.png",
            "lelah": "Mahika Lelah.png",
            "malu": "Mahika Malu.png",
            "panik": "Mahika Panik.png",
            "senang": "Mahika Senang.png",
            "code_blue": "Mahika Fokus.png", # Clinical intense focus
            "cemas": "Mahika Panik.png",
            "getir": "Mahika Lelah.png",
            "hangat": "Mahika Senang.png",
            "menangis": "Mahika Panik.png",
            "pasrah": "Mahika Lelah.png",
        }
    },
    "CHR-09": {
        "folder": "Rendra",
        "prefix": "chr_09_rendra",
        "sprite_name": "sprite_chr_09_rendra.webp",
        "sprite_source": "Rendra Biasa.png",
        "map": {
            "biasa": "Rendra Biasa.png",
            "fokus": "Rendra Fokus.png",
            "lelah": "Rendra Lelah.png",
            "panik": "Rendra Panik.png",
            "senang": "Rendra Senang.png",
            "sinis": "Rendra Sinis.png",   # Rendra's canonical signature in assetMap
            "percaya_diri": "Rendra Sinis.png",
            "tertekan": "Rendra Panik.png",
            "marah": "Rendra Sinis.png",
            "cemas": "Rendra Panik.png",
            "getir": "Rendra Lelah.png",
            "menangis": "Rendra Lelah.png",
            "terpukul": "Rendra Lelah.png",
        }
    },
    "CHR-10": {
        "folder": "Rasheed",
        "prefix": "chr_10_rasheed",
        "sprite_name": "sprite_chr_10_rasheed.webp",
        "sprite_source": "Rasheed Biasa.png",
        "map": {
            "biasa": "Rasheed Biasa.png",
            "fokus": "Rasheed Fokus.png",
            "lelah": "Rasheed Lelah.png",
            "panik": "Rasheed Panik.png",
            "senang": "Rasheed Senang.png",
            "bangga": "Rasheed Terharu.png", # Rasheed's canonical signature in assetMap
            "sedih": "Rasheed Terharu.png",
            "menangis": "Rasheed Terharu.png",
            "hangat": "Rasheed Senang.png",
            "cemas": "Rasheed Panik.png",
        }
    },
    "CHR-11": {
        "folder": "Nindya",
        "prefix": "chr_11_nindya",
        "sprite_name": "sprite_chr_11_nindya.webp",
        "sprite_source": "Nindya Biasa.png",
        "map": {
            "biasa": "Nindya Biasa.png",
            "fokus": "Nindya Fokus.png",
            "lelah": "Nindya Lelah.png",
            "panik": "Nindya Panik.png",
            "senang": "Nindya Senang.png",
            "tertekan": "Nindya Tertekan.png", # Nindya's canonical signature in assetMap
            "marah": "Nindya Tertekan.png",
            "terpukul": "Nindya Tertekan.png",
            "bangga": "Nindya Senang.png",
            "hangat": "Nindya Senang.png",
            "cemas": "Nindya Panik.png",
            "pasrah": "Nindya Lelah.png",
            "sedih": "Nindya Lelah.png",
            "menangis": "Nindya Tertekan.png",
        }
    },
    "CHR-12": {
        "folder": "Pia",
        "prefix": "chr_12_pia",
        "sprite_name": "sprite_chr_12_pia.webp",
        "sprite_source": "Pia.jpg.png",
        "map": {
            "biasa": "Pia.jpg.png",
            "fokus": "Pia Fokus.png",
            "lelah": "Pia Lelah.png",
            "malu": "Pia Malu.png",         # Pia's canonical signature in assetMap
            "panik": "Pia Panik.png",
            "senang": "Pia Senang.png",
            "kaget": "Pia Panik.png",
            "cemas": "Pia Panik.png",
            "hangat": "Pia Senang.png",
            "getir": "Pia Lelah.png",
            "sedih": "Pia Lelah.png",
        }
    }
}

def process_image(src_path: str, dest_path: str):
    with Image.open(src_path) as img:
        img_rgba = img.convert("RGBA")
        if img_rgba.size != (TARGET_WIDTH, TARGET_HEIGHT):
            resized = img_rgba.resize((TARGET_WIDTH, TARGET_HEIGHT), Image.Resampling.LANCZOS)
        else:
            resized = img_rgba
        os.makedirs(os.path.dirname(dest_path), exist_ok=True)
        resized.save(dest_path, "WEBP", quality=QUALITY, method=6)
        size_kb = os.path.getsize(dest_path) / 1024.0
        return size_kb

def main():
    print("=" * 70)
    print("CONVERTING & COMPRESSING EXPERT CHARACTER EXPRESSIONS")
    print("=" * 70)

    total_converted = 0
    total_bytes = 0

    for char_id, conf in CONFIG.items():
        folder_path = os.path.join(SOURCE_BASE, conf["folder"])
        prefix = conf["prefix"]
        print(f"\nProcessing {char_id} ({conf['folder']})...")

        # 1. Update sprite in sprites/
        sprite_src = os.path.join(folder_path, conf["sprite_source"])
        sprite_dest = os.path.join(SPRITE_DEST, conf["sprite_name"])
        if os.path.exists(sprite_src):
            kb = process_image(sprite_src, sprite_dest)
            total_converted += 1
            total_bytes += os.path.getsize(sprite_dest)
            print(f"  [SPRITE] -> {conf['sprite_name']} ({kb:.1f} KB)")
        else:
            print(f"  [WARN] Sprite source missing: {sprite_src}")

        # 2. Update expressions in expressions/
        for expr_key, filename in conf["map"].items():
            src_file = os.path.join(folder_path, filename)
            dest_file = os.path.join(EXPR_DEST, f"{prefix}_{expr_key}.webp")

            if not os.path.exists(src_file):
                print(f"  [ERROR] Source not found: {src_file}")
                continue

            kb = process_image(src_file, dest_file)
            total_converted += 1
            total_bytes += os.path.getsize(dest_file)
            print(f"  [EXPR] {expr_key:<12} <- {filename:<22} -> {os.path.basename(dest_file)} ({kb:.1f} KB)")

    print("\n" + "=" * 70)
    print(f"DONE! Successfully generated {total_converted} WebP assets (Total: {total_bytes / (1024*1024):.2f} MB).")
    print("=" * 70)

if __name__ == "__main__":
    main()
