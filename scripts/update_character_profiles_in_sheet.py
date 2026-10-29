# scripts/update_character_profiles_in_sheet.py
import subprocess
import openpyxl
import os
import csv

GSHEETS_CLI = r"C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe"
SPREADSHEET_ID = "198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo"

profile_text = (
    "CHR-01 (Raden - Laki-laki): Mahasiswa Humas (Fikom). Social butterfly, mudah bergaul, overthinker, perfeksionis, sangat rapi tapi mudah cemas jika rencana meleset.\n"
    "CHR-02 (Nirmala - Perempuan): Mahasiswi Sastra Indonesia (FIB). Kontemplatif, puitis, nocturnal muse (fokus di malam hari), penuh empati, peka pada perasaan orang lain.\n"
    "CHR-03 (Celyn - Perempuan): Mahasiswi Desain Komunikasi Visual (FSRD). Perfeksionis estetika detail hingga overcap 120%, sering terkena artistic block jika mood belum pas.\n"
    "CHR-04 (Fabian - Laki-laki): Mahasiswa Manajemen Keuangan (FEB). Pragmatic hustler, kuliah sambil kerja freelance, berorientasi hasil cepat, fisik rawan drop jika lupa istirahat.\n"
    "CHR-05 (Divan - Laki-laki): Mahasiswa Pendidikan Bahasa Inggris (FKIP). Calon pendidik reflektif (Reflective Learner), santai, menyerap pemahaman lewat bacaan & istirahat berkualitas.\n"
    "CHR-06 (Sheva - Laki-laki / Cowok): Mahasiswa Ilmu Komputasi / Informatika (FMIPA). Tipe Deep Architect analitikal, introvert akut, benci nongkrong basa-basi (nongkrong malah bikin energinya drop), puncak produktivitas di mode fokus mendalam (The Zone), sangat menikmati tidur lelap dan cepat melibas tugas-tugas kecil."
)

csv_path = "d:/JadwalIn/copywriting/17_PANDUAN_PROMPT_AI_STORY.csv"
rows = []
with open(csv_path, "r", encoding="utf-8") as f:
    reader = csv.reader(f)
    rows = list(reader)

# Update row 6 (0-indexed) which is PROFIL 6 KARAKTER RESMI
for i, r in enumerate(rows):
    if len(r) > 0 and "PROFIL 6 KARAKTER RESMI" in r[0]:
        rows[i][1] = profile_text
        break

with open(csv_path, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(rows)

print("Updated local CSV. Now importing to Google Sheets...")
cmd = [GSHEETS_CLI, "mutate", "import-csv", SPREADSHEET_ID, csv_path, "--sheet", "17_PANDUAN_PROMPT_AI_STORY"]
res = subprocess.run(cmd, capture_output=True, text=True, check=True)
print("Result:", res.stdout)
