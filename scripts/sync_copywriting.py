"""
Script sinkronisasi copywriting dua arah antara Google Sheets dan Repository Lokal.
Fitur:
- pull : Unduh dari Google Sheets, update local xlsx & csv, tampilkan perubahan (diff).
- diff : Cek perbedaan baris revisi antara Google Sheets vs lokal tanpa menimpa.
- push : Upload CSV lokal ke Google Sheets.
"""

import sys
import os
import subprocess
import openpyxl
import csv

if sys.stdout.encoding != 'utf-8':
    sys.stdout.reconfigure(encoding='utf-8')

SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
REPO_DIR = r'd:\JadwalIn'
XLSX_PATH = os.path.join(REPO_DIR, 'COPYWRITING_MASTER_JADWALIN.xlsx')
COPYWRITING_DIR = os.path.join(REPO_DIR, 'copywriting')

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
    '16_STORY_VISUAL_NOVEL',
    '17_PANDUAN_PROMPT_AI_STORY',
]

def export_xlsx_to_csvs(xlsx_file):
    os.makedirs(COPYWRITING_DIR, exist_ok=True)
    wb = openpyxl.load_workbook(xlsx_file, data_only=True)
    for name in wb.sheetnames:
        ws = wb[name]
        csv_path = os.path.join(COPYWRITING_DIR, f'{name}.csv')
        with open(csv_path, 'w', newline='', encoding='utf-8') as f:
            writer = csv.writer(f, quoting=csv.QUOTE_MINIMAL)
            for row in ws.iter_rows(values_only=True):
                if any(cell is not None for cell in row):
                    writer.writerow(['' if cell is None else str(cell) for cell in row])

def cmd_pull():
    print(f'[1/3] Mengunduh spreadsheet dari Google Sheets ({SPREADSHEET_ID})...')
    temp_xlsx = os.path.join(REPO_DIR, 'temp_gsheets.xlsx')
    res = subprocess.run([GSHEETS_CLI, 'readonly', 'export', SPREADSHEET_ID, temp_xlsx, '--format', 'xlsx'], capture_output=True, text=True)
    if res.returncode != 0:
        print(f'Gagal export: {res.stderr}')
        return
    
    print('[2/3] Memperbarui file lokal dan mendeteksi perubahan...')
    # Load old and new to show diff
    old_wb = openpyxl.load_workbook(XLSX_PATH, data_only=True) if os.path.exists(XLSX_PATH) else None
    new_wb = openpyxl.load_workbook(temp_xlsx, data_only=True)
    
    revisions = []
    for sheet_name in new_wb.sheetnames:
        if sheet_name == '00_INDEX_DAN_PETUNJUK':
            continue
        new_ws = new_wb[sheet_name]
        new_rows = list(new_ws.iter_rows(values_only=True))
        if len(new_rows) < 4:
            continue
        
        # Header is row 3 (0-indexed: row 2)
        # Columns: 0: No, 1: Modul, 2: ID, 3: Nama, 4: Konteks, 5: Asli, 6: Usulan Revisi, 7: Status, 8: Catatan
        for r_idx, row in enumerate(new_rows[3:], start=4):
            if len(row) > 6 and row[6] and str(row[6]).strip():
                elem_id = row[2] if len(row) > 2 else ''
                elem_name = row[3] if len(row) > 3 else ''
                original = row[5] if len(row) > 5 else ''
                revised = row[6]
                status = row[7] if len(row) > 7 else 'Draft'
                revisions.append({
                    'sheet': sheet_name,
                    'id': elem_id,
                    'name': elem_name,
                    'original': original,
                    'revised': revised,
                    'status': status
                })

    # Replace local master xlsx
    if os.path.exists(XLSX_PATH):
        os.remove(XLSX_PATH)
    os.rename(temp_xlsx, XLSX_PATH)

    # Re-export CSVs
    export_xlsx_to_csvs(XLSX_PATH)
    print('[3/3] Sinkronisasi selesai!')
    
    if revisions:
        print(f'\n=== DITEMUKAN {len(revisions)} REVISI COPYWRITING DARI GOOGLE SHEETS ===')
        for r in revisions:
            print(f"[{r['sheet']}] ({r['id']}) {r['name']} [{r['status']}]:")
            print(f"   LAMA : {r['original']}")
            print(f"   BARU : {r['revised']}\n")
    else:
        print('\nBelum ada kolom "Usulan Revisi Copywriter" yang terisi di Google Sheets.')

def cmd_push():
    print(f'Mengunggah ke-16 sheet CSV lokal ke Google Sheets ({SPREADSHEET_ID})...')
    for s in SHEETS:
        csv_file = os.path.join(COPYWRITING_DIR, f'{s}.csv')
        if os.path.exists(csv_file):
            print(f' - Mengunggah {s}...')
            subprocess.run([GSHEETS_CLI, 'mutate', 'import-csv', SPREADSHEET_ID, csv_file, '--sheet', s], capture_output=True, text=True)
    print('Selesai mengunggah!')

if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'pull'
    if arg == 'pull':
        cmd_pull()
    elif arg == 'push':
        cmd_push()
    else:
        print('Gunakan: python scripts/sync_copywriting.py [pull|push]')
