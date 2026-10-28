# scripts/process_expressions.py
import os
from PIL import Image

SRC_DIR = r"D:\Download\jadwalin karakter ekspresi lengkap"
DEST_DIR = r"d:\JadwalIn\game\public\assets\char\expressions"

os.makedirs(DEST_DIR, exist_ok=True)

# Map raw filename keywords to standard IDs and expressions
MAPPING = {
    # Raden (CHR-01)
    "raden normal.png": "chr_01_raden_biasa.webp",
    "raden senyum.png": "chr_01_raden_senang.webp",
    "raden panik.png": "chr_01_raden_panik.webp",
    "raden lelah.png": "chr_01_raden_lelah.webp",
    "raden fokus.png": "chr_01_raden_fokus.webp",

    # Nirmala (CHR-02)
    "nirmala_normal.png": "chr_02_nirmala_biasa.webp",
    "nirmala senyum.png": "chr_02_nirmala_senang.webp",
    "nirmala panik.png": "chr_02_nirmala_panik.webp",
    "nirmala lelah.png": "chr_02_nirmala_lelah.webp",
    "nirmala fokus.png": "chr_02_nirmala_fokus.webp",

    # Celyn (CHR-03)
    "celyn_normal.png": "chr_03_celyn_biasa.webp",
    "celyn senyum.png": "chr_03_celyn_senang.webp",
    "celyn panik.png": "chr_03_celyn_panik.webp",
    "celyn lelah.png": "chr_03_celyn_lelah.webp",
    "celyn fokus.png": "chr_03_celyn_fokus.webp",

    # Fabian (CHR-04)
    "fabian normal.png": "chr_04_fabian_biasa.webp",
    "fabian senyum.png": "chr_04_fabian_senang.webp",
    "fabian panik.png": "chr_04_fabian_panik.webp",
    "fabian lelah.png": "chr_04_fabian_lelah.webp",
    "fabian fokus.png": "chr_04_fabian_fokus.webp",

    # Divan (CHR-05)
    "divan normal.png": "chr_05_divan_biasa.webp",
    "divan senyum.png": "chr_05_divan_senang.webp",
    "divan panik.png": "chr_05_divan_panik.webp",
    "divan lelah.png": "chr_05_divan_lelah.webp",
    "divan fokus.png": "chr_05_divan_fokus.webp",
}

total_orig_size = 0
total_webp_size = 0

for src_name, dest_name in MAPPING.items():
    src_path = os.path.join(SRC_DIR, src_name)
    dest_path = os.path.join(DEST_DIR, dest_name)

    if not os.path.exists(src_path):
        print(f"Warning: {src_path} not found!")
        continue

    orig_size = os.path.getsize(src_path)
    total_orig_size += orig_size

    with Image.open(src_path) as img:
        # Convert P or RGBA to RGBA cleanly
        if img.mode != 'RGBA':
            img = img.convert('RGBA')

        # Save to WebP with lossy compression quality 85 and method 6
        img.save(dest_path, "WEBP", quality=85, method=6)

    webp_size = os.path.getsize(dest_path)
    total_webp_size += webp_size
    print(f"Converted {src_name} -> {dest_name} ({orig_size/1024:.1f} KB -> {webp_size/1024:.1f} KB, -{(1 - webp_size/orig_size)*100:.1f}%)")

print("\n--- Summary ---")
print(f"Total original size: {total_orig_size / (1024 * 1024):.2f} MB")
print(f"Total WebP size: {total_webp_size / (1024 * 1024):.2f} MB")
print(f"Saved: {(1 - total_webp_size / total_orig_size) * 100:.1f}% storage bandwidth!")
