# -*- coding: utf-8 -*-
"""
Script sinkronisasi dan update menyeluruh seluruh copywriting di:
1. copywriting/*.csv (16 file CSV)
2. COPYWRITING_MASTER_JADWALIN.xlsx (Master Excel lokal)
3. Google Sheets (198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo)
"""

import os
import sys
import csv
import subprocess
import openpyxl

sys.stdout.reconfigure(encoding='utf-8')

REPO_DIR = r'd:\JadwalIn'
COPYWRITING_DIR = os.path.join(REPO_DIR, 'copywriting')
XLSX_PATH = os.path.join(REPO_DIR, 'COPYWRITING_MASTER_JADWALIN.xlsx')
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'

SHEETS = [
    '00_INDEX_DAN_PETUNJUK',
    '01_MAIN_MENU',
    '02_PILIH_KARAKTER',
    '03_KARTU_TEKNIK_35',
    '04_TEKNIK_DUNIA_NYATA',
    '05_TUGAS_MAHASISWA',
    '06_JADWAL_KULIAH',
    '07_ISTIRAHAT_REHAT',
    '08_EVENT_KAMPUS',
    '09_KONDISI_BUFF_DEBUFF',
    '10_HUD_MEJA_BELAJAR',
    '11_DOSSIER_AKADEMIK',
    '12_TUTORIAL_LENGKAP',
    '13_ENDING_RAPOR_MAPS15',
    '14_SISTEM_MODAL_LOG',
    '15_GLOSARIUM_MEKANIK',
]

def clean_and_update_csvs():
    print("=== [1/4] Memperbarui dan Menyelaraskan 16 File CSV Copywriting ===")
    
    # 1. Update 00_INDEX_DAN_PETUNJUK.csv
    f00 = os.path.join(COPYWRITING_DIR, '00_INDEX_DAN_PETUNJUK.csv')
    with open(f00, 'r', encoding='utf-8') as fp:
        lines = fp.read()
    lines = lines.replace('Dossier Akademik', 'Laci Tugas & Lembar Akademik')
    lines = lines.replace('Dossier', 'Laci Tugas')
    lines = lines.replace('rehat cepat', 'istirahat sejenak')
    lines = lines.replace('Rehat Cepat', 'Istirahat Sejenak')
    lines = lines.replace('reroll', 'cari ide lain')
    lines = lines.replace('Reroll', 'Cari Ide Lain')
    lines = lines.replace('turn-in', 'kumpulkan tugas')
    lines = lines.replace('Turn-In', 'Kumpulkan Tugas')
    with open(f00, 'w', encoding='utf-8', newline='') as fp:
        fp.write(lines)
    print("  ✓ 00_INDEX_DAN_PETUNJUK.csv diperbarui")

    # 2. Update 02_PILIH_KARAKTER.csv (Kembalikan nama kanonik Raden, Nirmala, Celyn, Fabian, Divan, Sheva)
    f02 = os.path.join(COPYWRITING_DIR, '02_PILIH_KARAKTER.csv')
    rows02 = []
    with open(f02, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                if row[2] == 'CHR-01-NAME':
                    row[5] = 'Raden'
                    row[6] = 'Raden'
                    row[7] = 'Approved (Tetap Nama Lama)'
                elif row[2] == 'CHR-02-NAME':
                    row[5] = 'Nirmala'
                    row[6] = 'Nirmala'
                    row[7] = 'Approved (Tetap Nama Lama)'
                elif row[2] == 'CHR-03-NAME':
                    row[5] = 'Celyn'
                    row[6] = 'Celyn'
                    row[7] = 'Approved (Tetap Nama Lama)'
                elif row[2] == 'CHR-04-NAME':
                    row[5] = 'Fabian'
                    row[6] = 'Fabian'
                    row[7] = 'Approved (Tetap Nama Lama)'
                elif row[2] == 'CHR-05-NAME':
                    row[5] = 'Divan'
                    row[6] = 'Divan'
                    row[7] = 'Approved (Tetap Nama Lama)'
                elif row[2] == 'CHR-06-NAME':
                    row[5] = 'Sheva'
                    row[6] = 'Sheva'
                    row[7] = 'Approved (Tetap Nama Lama)'
            rows02.append(row)
    with open(f02, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows02)
    print("  ✓ 02_PILIH_KARAKTER.csv nama karakter dipastikan kanonik")

    # 3. Update 03_KARTU_TEKNIK_35.csv (Hapus #ERROR!)
    f03 = os.path.join(COPYWRITING_DIR, '03_KARTU_TEKNIK_35.csv')
    rows03 = []
    with open(f03, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                if '#ERROR!' in row[5]:
                    row[5] = row[6]
            rows03.append(row)
    with open(f03, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows03)
    print("  ✓ 03_KARTU_TEKNIK_35.csv sel #ERROR! dibersihkan")

    # 4. Update 06_JADWAL_KULIAH.csv
    f06 = os.path.join(COPYWRITING_DIR, '06_JADWAL_KULIAH.csv')
    rows06 = []
    with open(f06, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                if row[2] == 'LEC-ATTEND-EFFECT':
                    clean_eff = "+10 Poin Pemahaman · Menjaga catatan absensi tetap bersih"
                    row[5] = clean_eff
                    row[6] = clean_eff
                    row[7] = 'Approved (Disetujui)'
            rows06.append(row)
    with open(f06, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows06)
    print("  ✓ 06_JADWAL_KULIAH.csv diperbarui")

    # 5. Update 07_ISTIRAHAT_REHAT.csv
    f07 = os.path.join(COPYWRITING_DIR, '07_ISTIRAHAT_REHAT.csv')
    rows07 = []
    with open(f07, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                if row[2] == 'REST-OUTCOME-TITLE':
                    row[5] = 'HASIL ISTIRAHAT SEJENAK'
                    row[6] = 'HASIL ISTIRAHAT SEJENAK'
                    row[7] = 'Approved (Disetujui)'
                row[5] = row[5].replace('Rehat Cepat', 'Istirahat Sejenak').replace('rehat cepat', 'istirahat sejenak')
                row[6] = row[6].replace('Rehat Cepat', 'Istirahat Sejenak').replace('rehat cepat', 'istirahat sejenak')
            rows07.append(row)
    with open(f07, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows07)
    print("  ✓ 07_ISTIRAHAT_REHAT.csv diperbarui")

    # 6. Update 09_KONDISI_BUFF_DEBUFF.csv
    f09 = os.path.join(COPYWRITING_DIR, '09_KONDISI_BUFF_DEBUFF.csv')
    rows09 = []
    with open(f09, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                if 'The 85%' in row[2] or 'clutch' in row[2].lower():
                    row[6] = "Aturan 85% (Kumpul Nekat): Khusus Skripsi yang mencapai progres minimal 85%, pemain diizinkan mengumpulkannya secara darurat tanpa harus 100%, dengan konsekuensi nilai turun 1 tingkat."
                    row[7] = 'Approved (Disetujui)'
            rows09.append(row)
    with open(f09, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows09)
    print("  ✓ 09_KONDISI_BUFF_DEBUFF.csv diperbarui")

    # 7. Update 10_HUD_MEJA_BELAJAR.csv
    f10 = os.path.join(COPYWRITING_DIR, '10_HUD_MEJA_BELAJAR.csv')
    rows10 = []
    with open(f10, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                elem_id = row[2]
                if elem_id == 'HUD-PIN-EMPTY':
                    row[5] = "+ TARUH DI MEJA (Buka Laci [Tab])"
                    row[6] = "+ TARUH DI MEJA (Buka Laci [Tab])"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-PIN-CLUTCH-BADGE':
                    row[5] = "SIAP KUMPUL (85%)"
                    row[6] = "SIAP KUMPUL (85%)"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-DOSSIER-LAUNCHER':
                    row[5] = "LACI TUGAS"
                    row[6] = "LACI TUGAS"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-INSPECTOR-FORMULA':
                    f_text = "Kemajuan = Hasil Kartu × Penguasaan Materi × Kondisi Pikiran"
                    row[5] = f_text
                    row[6] = f_text
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-REROLL-TITLE':
                    row[5] = "Cari Ide Lain [R]"
                    row[6] = "Cari Ide Lain [R]"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-REROLL-QUOTA':
                    row[5] = "{rerollsLeft}/2 Kuota Harian"
                    row[6] = "{rerollsLeft}/2 Kuota Harian"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-EXEC-SELECTED-SUB':
                    row[5] = "{selectedCard.name.toUpperCase()} / ISTIRAHAT SEJENAK"
                    row[6] = "{selectedCard.name.toUpperCase()} / ISTIRAHAT SEJENAK"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-BTN-REST-TITLE':
                    row[5] = "Istirahat Sejenak"
                    row[6] = "Istirahat Sejenak"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'HUD-DOCK-DOSSIER':
                    row[5] = "LACI TUGAS [TAB]"
                    row[6] = "LACI TUGAS [TAB]"
                    row[7] = 'Approved (Disetujui)'
            rows10.append(row)
    with open(f10, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows10)
    print("  ✓ 10_HUD_MEJA_BELAJAR.csv diperbarui")

    # 8. Update 11_DOSSIER_AKADEMIK.csv
    f11 = os.path.join(COPYWRITING_DIR, '11_DOSSIER_AKADEMIK.csv')
    rows11 = []
    with open(f11, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                elem_id = row[2]
                if elem_id == 'DOS-TITLE':
                    row[5] = "Laci Tugas & Lembar Akademik Mahasiswa"
                    row[6] = "Laci Tugas & Lembar Akademik Mahasiswa"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'DOS-TASK-BTN-PIN':
                    row[5] = "+ TARUH DI MEJA"
                    row[6] = "+ TARUH DI MEJA"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'DOS-TASK-BTN-UNPIN':
                    row[5] = "Kembalikan ke Laci"
                    row[6] = "Kembalikan ke Laci"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'DOS-TASK-BTN-TURNIN':
                    row[5] = "Kumpulkan Sekarang!"
                    row[6] = "Kumpulkan Sekarang!"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'DOS-TASK-BTN-CLUTCH':
                    row[5] = "Kumpul Nekat (85%)"
                    row[6] = "Kumpul Nekat (85%)"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'DOS-FOOTER-NOTE':
                    fn = "Klik kartu tugas untuk target babak · Gunakan [+ TARUH DI MEJA] untuk pasang ke meja belajarmu."
                    row[5] = fn
                    row[6] = fn
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'PIN-SWAP-HEADER':
                    row[5] = "MEJA BELAJAR PENUH (3/3 TUGAS)"
                    row[6] = "MEJA BELAJAR PENUH (3/3 TUGAS)"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'TARGET-SEL-HEADER':
                    row[5] = "PILIH TUGAS FOKUS · Arahkan Ide Belajar"
                    row[6] = "PILIH TUGAS FOKUS · Arahkan Ide Belajar"
                    row[7] = 'Approved (Disetujui)'
            rows11.append(row)
    with open(f11, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows11)
    print("  ✓ 11_DOSSIER_AKADEMIK.csv diperbarui")

    # 9. Update 12_TUTORIAL_LENGKAP.csv
    f12 = os.path.join(COPYWRITING_DIR, '12_TUTORIAL_LENGKAP.csv')
    rows12 = []
    with open(f12, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                elem_id = row[2]
                row[5] = row[5].replace('Dossier', 'Laci Tugas').replace('Reroll', 'Cari Ide Lain [R]').replace('Rehat Cepat', 'Istirahat Sejenak').replace('PIN KE MEJA', '+ TARUH DI MEJA').replace('LEPAS PIN', 'Kembalikan ke Laci').replace('The 85% Clutch', 'Aturan 85% (Kumpul Nekat)')
                row[6] = row[6].replace('Dossier', 'Laci Tugas').replace('Reroll', 'Cari Ide Lain [R]').replace('Rehat Cepat', 'Istirahat Sejenak').replace('PIN KE MEJA', '+ TARUH DI MEJA').replace('LEPAS PIN', 'Kembalikan ke Laci').replace('The 85% Clutch', 'Aturan 85% (Kumpul Nekat)')
                row[7] = 'Approved (Disetujui)'
            rows12.append(row)
    with open(f12, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows12)
    print("  ✓ 12_TUTORIAL_LENGKAP.csv diperbarui")

    # 10. Update 13_ENDING_RAPOR_MAPS15.csv
    f13 = os.path.join(COPYWRITING_DIR, '13_ENDING_RAPOR_MAPS15.csv')
    rows13 = []
    with open(f13, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                if '85%' in row[2] or 'clutch' in row[2].lower():
                    row[6] = row[6].replace('The 85% Clutch', 'Aturan 85% (Kumpul Nekat)')
                    row[7] = 'Approved (Disetujui)'
            rows13.append(row)
    with open(f13, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows13)
    print("  ✓ 13_ENDING_RAPOR_MAPS15.csv diperbarui")

    # 11. Update 14_SISTEM_MODAL_LOG.csv
    f14 = os.path.join(COPYWRITING_DIR, '14_SISTEM_MODAL_LOG.csv')
    rows14 = []
    with open(f14, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                elem_id = row[2]
                if elem_id == 'TURNIN-TITLE-CLUTCH':
                    row[5] = "Konfirmasi Aturan 85% (Kumpul Nekat Skripsi)"
                    row[6] = "Konfirmasi Aturan 85% (Kumpul Nekat Skripsi)"
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'TURNIN-BTN-CONFIRM':
                    row[5] = "Kumpulkan Sekarang!"
                    row[6] = "Kumpulkan Sekarang!"
                    row[7] = 'Approved (Disetujui)'
            rows14.append(row)
    with open(f14, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows14)
    print("  ✓ 14_SISTEM_MODAL_LOG.csv diperbarui")

    # 12. Update 15_GLOSARIUM_MEKANIK.csv
    f15 = os.path.join(COPYWRITING_DIR, '15_GLOSARIUM_MEKANIK.csv')
    rows15 = []
    with open(f15, 'r', encoding='utf-8') as fp:
        r = csv.reader(fp)
        for row in r:
            if len(row) > 6:
                elem_id = row[2]
                if elem_id == 'GLOS-THE-85-RULE':
                    row[3] = 'Aturan 85% (Kumpul Nekat)'
                    row[5] = 'Khusus Tugas Akhir (Skripsi), pemain diizinkan menyerahkannya darurat jika progres telah mencapai minimal 85%, dengan penalti nilai turun 1 tingkat.'
                    row[6] = 'Aturan 85% (Kumpul Nekat): Khusus Tugas Akhir (Skripsi), jika progres telah mencapai minimal 85%, kamu diizinkan mengumpulkannya secara darurat tanpa harus 100%, dengan konsekuensi nilai akhir turun 1 tingkat.'
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'GLOS-DRAFTING':
                    row[3] = 'Pilih Ide Belajar Baru (Drafting)'
                    row[5] = 'Tiap Hari Genap (H-2, 4, 6, 8, 10, 12, 14, 16), pemain memilih 1 dari 3 opsi kartu teknik baru untuk memperkuat dek.'
                    row[6] = 'Pilih Ide Belajar Baru: Tiap hari genap (H-2, 4, 6, 8, 10, 12, 14, 16), kamu memilih 1 dari 3 ide teknik belajar baru untuk memperkaya koleksi catatan belajarmu.'
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'GLOS-THINNING':
                    row[3] = 'Rapikan Catatan Belajar (Thinning)'
                    row[5] = 'Tiap Akhir Chapter (H-4, 8, 12), pemain dapat membuang 1 kartu terlemah dari dek agar rotasi kartu semakin efektif.'
                    row[6] = 'Rapikan Catatan Belajar: Tiap akhir babak besar (H-4, 8, 12), kamu dapat membuang 1 kartu ide belajar yang kurang efektif agar rotasi belajarmu semakin lincah.'
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'GLOS-ENERGY':
                    row[3] = 'Energi (0–10)'
                    row[5] = 'Stamina aksi untuk memainkan kartu teknik dan masuk kuliah. Pulih +3 tiap pagi (atau 10 jika tidur malam) dan +3 lewat istirahat sejenak.'
                    row[6] = 'Tenaga Fisik (Energi): Bahan bakar tubuh (skala 0–10). Terkuras saat nugas, terisi saat istirahat sejenak atau tidur malam.'
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'GLOS-JOY':
                    row[3] = 'Joy (0–10)'
                    row[5] = 'Semangat hidup mahasiswa. Joy > 7 memicu daya serap tinggi. Joy = 0 selama 4 babak = Game Over (Patah Semangat / END_08).'
                    row[6] = 'Semangat Belajar (Joy): Kesenangan batin dan suasana hati (skala 0–10). Jaga agar tidak drop ke 0 agar tidak patah semangat.'
                    row[7] = 'Approved (Disetujui)'
                elif elem_id == 'GLOS-STRESS':
                    row[3] = 'Stres (0–10)'
                    row[5] = 'Tekanan akademik. Stres sedang (4–6) memacu fokus. Stres >= 8 memotong progres jadi 0.85x. Stres = 10 selama 3 babak = Game Over (Burnout / END_07).'
                    row[6] = 'Tingkat Stres: Tekanan pikiran (skala 0–10). Sedang (4–6) memacu fokus, terlalu tinggi (>8) bikin pikiran buntu.'
                    row[7] = 'Approved (Disetujui)'
            rows15.append(row)
    with open(f15, 'w', encoding='utf-8', newline='') as fp:
        csv.writer(fp).writerows(rows15)
    print("  ✓ 15_GLOSARIUM_MEKANIK.csv diperbarui")

def rebuild_master_xlsx():
    print("\n=== [2/4] Membangun Ulang COPYWRITING_MASTER_JADWALIN.xlsx ===")
    wb = openpyxl.Workbook()
    # Remove default sheet
    default_sheet = wb.active
    
    for s_name in SHEETS:
        csv_file = os.path.join(COPYWRITING_DIR, f'{s_name}.csv')
        if not os.path.exists(csv_file):
            continue
        ws = wb.create_sheet(title=s_name)
        with open(csv_file, 'r', encoding='utf-8') as fp:
            reader = csv.reader(fp)
            for row in reader:
                ws.append(row)
    
    if default_sheet in wb.worksheets:
        wb.remove(default_sheet)
    
    wb.save(XLSX_PATH)
    print(f"  ✓ Berhasil menyimpan {XLSX_PATH} ({len(wb.sheetnames)} sheets)")

def push_all_to_google_sheets():
    print(f"\n=== [3/4] Mengunggah 16 Sheet ke Google Sheets ({SPREADSHEET_ID}) ===")
    success_count = 0
    fail_count = 0
    for s in SHEETS:
        csv_file = os.path.join(COPYWRITING_DIR, f'{s}.csv')
        if not os.path.exists(csv_file):
            print(f"  - File {csv_file} tidak ditemukan, lewati.")
            continue
        print(f"  → Mengunggah {s}...", end=" ", flush=True)
        res = subprocess.run([GSHEETS_CLI, 'mutate', 'import-csv', SPREADSHEET_ID, csv_file, '--sheet', s], capture_output=True, text=True)
        if res.returncode == 0:
            print("OK")
            success_count += 1
        else:
            print(f"GAGAL: {res.stderr.strip()}")
            fail_count += 1
    print(f"  ✓ Selesai upload: {success_count} sukses, {fail_count} gagal.")

def verify_clean_status():
    print("\n=== [4/4] Verifikasi Akhir Kerapian Copywriting ===")
    error_count = 0
    for s in SHEETS:
        csv_file = os.path.join(COPYWRITING_DIR, f'{s}.csv')
        with open(csv_file, 'r', encoding='utf-8') as fp:
            content = fp.read()
            if '#ERROR!' in content:
                print(f"  [PERINGATAN] {s}.csv masih memuat #ERROR!")
                error_count += 1
    if error_count == 0:
        print("  ✓ SEMPURNA: 0 sel #ERROR! di seluruh 16 sheet copywriting!")

if __name__ == '__main__':
    clean_and_update_csvs()
    rebuild_master_xlsx()
    push_all_to_google_sheets()
    verify_clean_status()
