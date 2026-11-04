# -*- coding: utf-8 -*-
"""
Master Build & Sync Script: Visual Novel Dialogues for 6 Regular Characters (CHR-01..06)
- Merges chr01..chr06 dialogue datasets with relational lore & authentic voice
- Preserves universal endings (ALL)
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

UNIVERSAL_ENDINGS = [
    {"Story_Id": "STR_END_01_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Gemuruh tepuk tangan membahana di sekeliling aula rektorat. Di bawah sorot lampu panggung, senyum bangga para wisudawan terbaik menyatu dalam rasa syukur yang membuncah.",
     "Catatan_Konteks": "Momen sakral kelulusan terbaik."},
    {"Story_Id": "STR_END_01_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rektor Universitas", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Predikat Cum Laude ini bukan sekadar lambang kecerdasan intelektual, melainkan saksi atas kedisiplinan dan integritas kalian dalam menaklukkan setiap batas.",
     "Catatan_Konteks": "Pidato kelulusan resmi rektor."},

    {"Story_Id": "STR_END_02_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Lagu kebangsaan berkumandang mengiringi prosesi pemindahan kuncir toga. Langkah-langkah sarjana baru menuruni tangga aula dengan senyum lega tak terkira.",
     "Catatan_Konteks": "Prosesi kelulusan tepat waktu memuaskan."},
    {"Story_Id": "STR_END_02_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Dekan Fakultas", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Selamat kepada seluruh wisudawan. Ketekunan kalian menyelesaikan studi tepat waktu adalah modal berharga untuk mengabdi di tengah masyarakat.",
     "Catatan_Konteks": "Apresiasi dekan atas kelulusan tepat waktu."},

    {"Story_Id": "STR_END_03_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di ruang sidang fakultas, suasana khidmat menyelimuti pengumuman yudisium. Perjuangan panjang berbuah lembar ijazah yang sah.",
     "Catatan_Konteks": "Pengumuman yudisium kelulusan catatan khusus."},
    {"Story_Id": "STR_END_03_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Wakil Dekan Akademik", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kelulusan ini telah disahkan. Bawalah setiap pengalaman dan koreksi selama kuliah sebagai pemandu langkah profesional kalian.",
     "Catatan_Konteks": "Amanat akademik pimpinan fakultas."},

    {"Story_Id": "STR_END_04_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Map berkas yudisium bersyarat terserahkan di loket administrasi dekanat. Masih ada tenggat singkat untuk menyelesaikan catatan teknis.",
     "Catatan_Konteks": "Kelulusan bersyarat revisi."},
    {"Story_Id": "STR_END_04_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Staf Akademik", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Harap segera menuntaskan revisi naskah akhir sebelum batas akhir unggah repositori agar berkas wisuda resmi diproses.",
     "Catatan_Konteks": "Pemberitahuan administratif syarat kelulusan."},

    {"Story_Id": "STR_END_05_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Lembar Kartu Hasil Studi menunjukkan beberapa mata kuliah wajib yang belum memenuhi standar nilai kelulusan minimum.",
     "Catatan_Konteks": "Evaluasi akhir mengulang semester."},
    {"Story_Id": "STR_END_05_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Dosen Wali", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Jangan berkecil hati. Mengulang semester adalah kesempatan untuk memperkuat fondasi pemahaman sebelum mengambil tugas akhir kembali.",
     "Catatan_Konteks": "Konseling dosen wali untuk semester perbaikan."},

    {"Story_Id": "STR_END_06_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Surat permohonan cuti studi sementara resmi disetujui dekanat. Suasana kampus perlahan ditinggalkan untuk sejenak rehat.",
     "Catatan_Konteks": "Persetujuan cuti akademik."},
    {"Story_Id": "STR_END_06_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Kepala Program Studi", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Gunakan masa cuti ini sebaik-baiknya untuk memulihkan energi dan fokus. Pintu program studi akan selalu terbuka saat kalian siap kembali.",
     "Catatan_Konteks": "Pesan kaprodi masa cuti."},

    {"Story_Id": "STR_END_07_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Hening mencekam menyelimuti ruang konseling mahasiswa. Surat ketetapan terhenti studi tergeletak di samping rekam medis kelelahan mental akut.",
     "Catatan_Konteks": "Suasana drop out karena stres dan kelelahan mental."},
    {"Story_Id": "STR_END_07_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Konselor Kampus", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kesehatan jiwa dan ragamu jauh lebih utama dari segalanya. Menghentikan langkah di sini bukan akhir dari kehidupan, melainkan waktu untuk pulih.",
     "Catatan_Konteks": "Nasihat empatik konselor kampus."},

    {"Story_Id": "STR_END_08_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Loker akademik dikosongkan perlahan. Buku-buku kuliah tersimpan kembali ke dalam kardus seiring hilangnya minat melanjutkan semester.",
     "Catatan_Konteks": "Pengunduran diri karena apatis / kehilangan minat."},
    {"Story_Id": "STR_END_08_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Staf Administrasi", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Berkas pengunduran diri telah tercatat di pangkalan data universitas. Semoga kalian menemukan jalur baru yang lebih sesuai dengan panggilan jiwa.",
     "Catatan_Konteks": "Penyelesaian berkas pengunduran diri sukarela."},

    {"Story_Id": "STR_END_09_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Papan pengumuman dekanat memuat daftar sanksi akademik atas pelanggaran presensi perkuliahan di bawah batas toleransi minimum.",
     "Catatan_Konteks": "Sanksi drop out presensi."},
    {"Story_Id": "STR_END_09_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Komisi Disiplin Kampus", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kedisiplinan kehadiran adalah pilar mutlak integritas akademik. Ketetapan pembatalan status mahasiswa ini diterbitkan sesuai regulasi resmi.",
     "Catatan_Konteks": "Pemberitahuan sanksi disiplin."},

    {"Story_Id": "STR_END_10_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kalender akademik semester resmi ditutup sore ini. Namun lembaran tugas akhir masih menggantung tanpa status penyelesaian final.",
     "Catatan_Konteks": "Semester gantung / evaluasi tertunda."},
    {"Story_Id": "STR_END_10_UNIV", "Kategori": "Ending_Universal", "Character_Id": "ALL", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Narasi Penutup", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Sebuah babak perkuliahan telah usai, menyisakan pertanyaan yang belum terjawab dan tantangan yang menanti untuk diselesaikan di masa depan.",
     "Catatan_Konteks": "Penutup naratif semester gantung."},
]

def main():
    characters = [
        ("CHR-01", "Raden", RADEN_DIALOGUES),
        ("CHR-02", "Nirmala", NIRMALA_DIALOGUES),
        ("CHR-03", "Celyn", CELYN_DIALOGUES),
        ("CHR-04", "Fabian", FABIAN_DIALOGUES),
        ("CHR-05", "Divan", DIVAN_DIALOGUES),
        ("CHR-06", "Sheva", SHEVA_DIALOGUES),
    ]

    all_regular_lines = []
    print("=" * 70)
    print("COMPILING REGULAR CHARACTERS STORY DATASETS (CHR-01..06)")
    print("=" * 70)

    for char_id, name, dataset in characters:
        scenes = set(x["Story_Id"] for x in dataset)
        print(f"[{char_id} - {name}]: {len(dataset)} lines across {len(scenes)} scenes")
        for row in dataset:
            cleaned = dict(row)
            cleaned["Urutan_Dialog"] = int(cleaned.get("Urutan_Dialog", 1))
            cleaned["Chapter"] = str(cleaned.get("Chapter", "1"))
            all_regular_lines.append(cleaned)

    print(f"[ALL - Universal Endings]: {len(UNIVERSAL_ENDINGS)} lines")
    for row in UNIVERSAL_ENDINGS:
        cleaned = dict(row)
        cleaned["Urutan_Dialog"] = int(cleaned.get("Urutan_Dialog", 1))
        cleaned["Chapter"] = str(cleaned.get("Chapter", "4"))
        all_regular_lines.append(cleaned)

    total_scenes = len(set(x["Story_Id"] for x in all_regular_lines))
    print("=" * 70)
    print(f"TOTAL REGULAR LINES: {len(all_regular_lines)} across {total_scenes} scenes.")
    print("=" * 70)

    # 1. Write CSV file: copywriting/16_STORY_VISUAL_NOVEL.csv
    csv_path = os.path.abspath("copywriting/16_STORY_VISUAL_NOVEL.csv")
    with open(csv_path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        for row in all_regular_lines:
            writer.writerow({k: row.get(k, "") for k in FIELDNAMES})
    print(f"[OK] CSV written: {csv_path} ({os.path.getsize(csv_path)} bytes)")

    # 2. Update Excel file COPYWRITING_MASTER_JADWALIN.xlsx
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

    # 3. Call scripts/convert_story_csv_to_json.py to rebuild storyDialogue.json
    print("=" * 70)
    print("REBUILDING UNIFIED storyDialogue.json VIA convert_story_csv_to_json.py")
    print("=" * 70)
    convert_script = os.path.abspath("scripts/convert_story_csv_to_json.py")
    subprocess.run([sys.executable, convert_script], check=True)

    # 4. Sync to Google Sheets using gsheets CLI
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
