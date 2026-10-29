# -*- coding: utf-8 -*-
"""
Script untuk memangkas usulan yang tidak jadi diubah (dikosongkan),
memastikan Teks In-Game Asli (Saat Ini) ter-update dengan teks in-game yang baru,
dan mengunggah hasil bersih ke Google Sheets dan Excel Master.
"""

import os
import sys
import csv
import json
import subprocess
import openpyxl

sys.stdout.reconfigure(encoding='utf-8')

REPO_DIR = r'd:\JadwalIn'
COPYWRITING_DIR = os.path.join(REPO_DIR, 'copywriting')
XLSX_PATH = os.path.join(REPO_DIR, 'COPYWRITING_MASTER_JADWALIN.xlsx')
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'

# Load teknik.json
with open(os.path.join(REPO_DIR, 'game/src/data/teknik.json'), 'r', encoding='utf-8') as f:
    cards = json.load(f)
card_map = {c['id']: c for c in cards}

# Load kondisi.json
with open(os.path.join(REPO_DIR, 'game/src/data/kondisi.json'), 'r', encoding='utf-8') as f:
    conditions = json.load(f)
cond_map = {c['name']: c for c in conditions}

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

def prune_and_update():
    print("=== [1/3] Memperbarui Teks In-Game & Mengosongkan Usulan yang Tidak Jadi Diubah ===")

    # 0. 00_INDEX_DAN_PETUNJUK
    p00 = os.path.join(COPYWRITING_DIR, '00_INDEX_DAN_PETUNJUK.csv')
    with open(p00, 'r', encoding='utf-8') as f:
        t00 = f.read()
    t00 = t00.replace('(END_09)', '(Sanksi Presensi)')
    t00 = t00.replace('10 Ending,', '10 Capaian Kelulusan,')
    t00 = t00.replace('85% clutch, formula kelulusan', 'Aturan 85%, standar kelulusan')
    with open(p00, 'w', encoding='utf-8', newline='') as f:
        f.write(t00)
    print("  ✓ 00_INDEX_DAN_PETUNJUK: Dibersihkan dari kode teknis END_")

    # 1. 01_MAIN_MENU (Semua tetap sesuai in-game, kosongkan usulan)
    p01 = os.path.join(COPYWRITING_DIR, '01_MAIN_MENU.csv')
    rows01 = []
    with open(p01, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                row[6] = ""
                row[7] = "Tetap (Sesuai Asli)"
            rows01.append(row)
    with open(p01, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows01)
    print("  ✓ 01_MAIN_MENU: Usulan dikosongkan (menu tetap)")

    # 2. 02_PILIH_KARAKTER (Semua tetap sesuai in-game, nama lama tetap, kosongkan usulan)
    p02 = os.path.join(COPYWRITING_DIR, '02_PILIH_KARAKTER.csv')
    rows02 = []
    with open(p02, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                row[6] = ""
                row[7] = "Tetap (Sesuai Asli)"
            rows02.append(row)
    with open(p02, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows02)
    print("  ✓ 02_PILIH_KARAKTER: Usulan dikosongkan (karakter & trait tetap)")

    # 3. 03_KARTU_TEKNIK_35
    # Yang diubah di game: specialEffect & description ke-35 kartu
    # Yang tidak diubah: NAME, VITALS, OUTPUT -> kosongkan usulan!
    p03 = os.path.join(COPYWRITING_DIR, '03_KARTU_TEKNIK_35.csv')
    rows03 = []
    with open(p03, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                card_id = elem_id.split('-')[0]
                card = card_map.get(card_id)
                if elem_id.endswith('-SPECIAL') and card:
                    new_val = card['specialEffect']
                    row[5] = new_val  # Teks in-game saat ini
                    row[6] = new_val  # Usulan yang disetujui
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                elif elem_id.endswith('-DESC') and card:
                    new_val = card['description']
                    row[5] = new_val  # Teks in-game saat ini
                    row[6] = new_val  # Usulan yang disetujui
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    # Name, vitals, output
                    if elem_id.endswith('-NAME') and card:
                        row[5] = card['name']
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows03.append(row)
    with open(p03, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows03)
    print("  ✓ 03_KARTU_TEKNIK_35: 70 baris Efek Khusus & Deskripsi diupdate, sisanya dikosongkan")

    # 4. 04_TEKNIK_DUNIA_NYATA (Tidak diubah di game, kosongkan usulan)
    p04 = os.path.join(COPYWRITING_DIR, '04_TEKNIK_DUNIA_NYATA.csv')
    rows04 = []
    with open(p04, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                row[6] = ""
                row[7] = "Tetap (Sesuai Asli)"
            rows04.append(row)
    with open(p04, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows04)
    print("  ✓ 04_TEKNIK_DUNIA_NYATA: Usulan dikosongkan (grimoire sains tetap)")

    # 5. 05_TUGAS_MAHASISWA (Tidak diubah di game, kosongkan usulan)
    p05 = os.path.join(COPYWRITING_DIR, '05_TUGAS_MAHASISWA.csv')
    rows05 = []
    with open(p05, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                row[6] = ""
                row[7] = "Tetap (Sesuai Asli)"
            rows05.append(row)
    with open(p05, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows05)
    print("  ✓ 05_TUGAS_MAHASISWA: Usulan dikosongkan (tugas karakter tetap)")

    # 6. 06_JADWAL_KULIAH (Hanya tombol/efek kuliah yang diubah di kode, sisanya kosongkan)
    p06 = os.path.join(COPYWRITING_DIR, '06_JADWAL_KULIAH.csv')
    rows06 = []
    with open(p06, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if elem_id == 'LEC-ATTEND-EFFECT':
                    eff = "+10 Poin Pemahaman · Menjaga catatan absensi tetap bersih"
                    row[5] = eff
                    row[6] = eff
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                elif elem_id == 'LEC-ATTEND-BTN':
                    btn = "Masuk Kelas & Simak Materi"
                    row[5] = btn
                    row[6] = btn
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                elif elem_id == 'LEC-SKIP-BTN':
                    btn = "Titip Absen / Bolos Kuliah"
                    row[5] = btn
                    row[6] = btn
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows06.append(row)
    with open(p06, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows06)
    print("  ✓ 06_JADWAL_KULIAH: Dampak & tombol kuliah diupdate, sisanya dikosongkan")

    # 7. 07_ISTIRAHAT_REHAT (Hanya modal hasil istirahat sejenak yang diubah di kode)
    p07 = os.path.join(COPYWRITING_DIR, '07_ISTIRAHAT_REHAT.csv')
    rows07 = []
    with open(p07, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if elem_id == 'REST-OUTCOME-TITLE':
                    row[5] = "HASIL ISTIRAHAT SEJENAK"
                    row[6] = "HASIL ISTIRAHAT SEJENAK"
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows07.append(row)
    with open(p07, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows07)
    print("  ✓ 07_ISTIRAHAT_REHAT: Hasil istirahat sejenak diupdate, sisanya dikosongkan")

    # 8. 08_EVENT_KAMPUS (Tidak diubah di game, kosongkan usulan)
    p08 = os.path.join(COPYWRITING_DIR, '08_EVENT_KAMPUS.csv')
    rows08 = []
    with open(p08, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                row[6] = ""
                row[7] = "Tetap (Sesuai Asli)"
            rows08.append(row)
    with open(p08, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows08)
    print("  ✓ 08_EVENT_KAMPUS: Usulan dikosongkan (12 dilema kampus tetap)")

    # 9. 09_KONDISI_BUFF_DEBUFF (Update kondisi yang diubah di kondisi.json, sisanya kosongkan)
    p09 = os.path.join(COPYWRITING_DIR, '09_KONDISI_BUFF_DEBUFF.csv')
    rows09 = []
    with open(p09, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if 'The Zone' in elem_id:
                    c = cond_map.get('The Zone')
                    if c:
                        row[5] = f"{c['description']} {c['effect']}"
                        row[6] = row[5]
                        row[7] = "Approved (Sudah Diupdate ke Game)"
                elif 'Burnout' in elem_id:
                    c = cond_map.get('Burnout Kronis')
                    if c:
                        row[5] = f"{c['description']} {c['effect']}"
                        row[6] = row[5]
                        row[7] = "Approved (Sudah Diupdate ke Game)"
                elif 'Mastery' in elem_id:
                    c = cond_map.get('Mastery Sempurna (Over-Cap Mastery)')
                    if c:
                        row[5] = f"{c['description']} {c['effect']}"
                        row[6] = row[5]
                        row[7] = "Approved (Sudah Diupdate ke Game)"
                elif '85%' in elem_id or 'clutch' in elem_id.lower():
                    desc = "Aturan 85% (Kumpul Nekat): Khusus Skripsi yang mencapai progres minimal 85%, pemain diizinkan mengumpulkannya secara darurat tanpa harus 100%, dengan konsekuensi nilai akhir turun 1 tingkat."
                    row[5] = desc
                    row[6] = desc
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows09.append(row)
    with open(p09, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows09)
    print("  ✓ 09_KONDISI_BUFF_DEBUFF: Kondisi aktif diupdate, sisanya dikosongkan")

    # 10. 10_HUD_MEJA_BELAJAR (Hanya kontrol yang diubah di kode yang punya usulan, sisanya kosongkan)
    p10 = os.path.join(COPYWRITING_DIR, '10_HUD_MEJA_BELAJAR.csv')
    rows10 = []
    hud_changes = {
        'HUD-PIN-EMPTY': "+ TARUH DI MEJA (Buka Laci [Tab])",
        'HUD-PIN-CLUTCH-BADGE': "SIAP KUMPUL (85%)",
        'HUD-DOSSIER-LAUNCHER': "LACI TUGAS",
        'HUD-INSPECTOR-FORMULA': "Kemajuan = Hasil Kartu × Penguasaan Materi × Kondisi Pikiran",
        'HUD-REROLL-TITLE': "Cari Ide Lain [R]",
        'HUD-REROLL-QUOTA': "{rerollsLeft}/2 Kuota Harian",
        'HUD-EXEC-SELECTED-SUB': "{selectedCard.name.toUpperCase()} / ISTIRAHAT SEJENAK",
        'HUD-BTN-REST-TITLE': "Istirahat Sejenak",
        'HUD-DOCK-DOSSIER': "LACI TUGAS [TAB]",
    }
    with open(p10, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if elem_id in hud_changes:
                    val = hud_changes[elem_id]
                    row[5] = val
                    row[6] = val
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows10.append(row)
    with open(p10, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows10)
    print("  ✓ 10_HUD_MEJA_BELAJAR: 9 kontrol HUD diupdate, 26 baris lainnya dikosongkan")

    # 11. 11_DOSSIER_AKADEMIK (Hanya tombol/label yang diubah di kode yang punya usulan, sisanya kosongkan)
    p11 = os.path.join(COPYWRITING_DIR, '11_DOSSIER_AKADEMIK.csv')
    rows11 = []
    dos_changes = {
        'DOS-TITLE': "Laci Tugas & Lembar Akademik Mahasiswa",
        'DOS-TASK-BTN-PIN': "+ TARUH DI MEJA",
        'DOS-TASK-BTN-UNPIN': "Kembalikan ke Laci",
        'DOS-TASK-BTN-TURNIN': "Kumpulkan Sekarang!",
        'DOS-TASK-BTN-CLUTCH': "Kumpul Nekat (85%)",
        'DOS-FOOTER-NOTE': "Klik kartu tugas untuk target babak · Gunakan [+ TARUH DI MEJA] untuk pasang ke meja belajarmu.",
        'PIN-SWAP-HEADER': "MEJA BELAJAR PENUH (3/3 TUGAS)",
        'TARGET-SEL-HEADER': "PILIH TUGAS FOKUS · Arahkan Ide Belajar",
    }
    with open(p11, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if elem_id in dos_changes:
                    val = dos_changes[elem_id]
                    row[5] = val
                    row[6] = val
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows11.append(row)
    with open(p11, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows11)
    print("  ✓ 11_DOSSIER_AKADEMIK: 8 tombol Laci Tugas diupdate, sisanya dikosongkan")

    # 12. 12_TUTORIAL_LENGKAP (Seluruh 50 item tutorial diupdate dan diapprove karena semuanya diubah di kode)
    p12 = os.path.join(COPYWRITING_DIR, '12_TUTORIAL_LENGKAP.csv')
    rows12 = []
    with open(p12, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                # Pastikan teks in-game saat ini terisi dengan teks usulan yang disetujui
                if row[6].strip():
                    row[5] = row[6]
                    row[7] = "Approved (Sudah Diupdate ke Game)"
            rows12.append(row)
    with open(p12, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows12)
    print("  ✓ 12_TUTORIAL_LENGKAP: Seluruh modul tutorial diselaraskan ke teks in-game baru")

    # 13. 13_ENDING_RAPOR_MAPS15 (Hanya syarat clutch END_05 yang diubah, sisanya kosongkan)
    p13 = os.path.join(COPYWRITING_DIR, '13_ENDING_RAPOR_MAPS15.csv')
    rows13 = []
    with open(p13, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if elem_id == 'END_05-COND':
                    val = "TA: ≥85%, IPK: ≥2.00, Joy: Bebas, Stres: Bebas, Khusus: Tuntas via Aturan 85% (Kumpul Nekat)"
                    row[5] = val
                    row[6] = val
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows13.append(row)
    with open(p13, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows13)
    print("  ✓ 13_ENDING_RAPOR_MAPS15: Syarat END_05 diupdate, 71 baris lainnya dikosongkan")

    # 14. 14_SISTEM_MODAL_LOG (Hanya modal turnin clutch & button yang diubah di kode, sisanya kosongkan)
    p14 = os.path.join(COPYWRITING_DIR, '14_SISTEM_MODAL_LOG.csv')
    rows14 = []
    with open(p14, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                if elem_id == 'TURNIN-TITLE-CLUTCH':
                    val = "Konfirmasi Aturan 85% (Kumpul Nekat Skripsi)"
                    row[5] = val
                    row[6] = val
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                elif elem_id == 'TURNIN-BTN-CONFIRM':
                    val = "Kumpulkan Sekarang!"
                    row[5] = val
                    row[6] = val
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows14.append(row)
    with open(p14, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows14)
    print("  ✓ 14_SISTEM_MODAL_LOG: Modal turn-in diupdate, 36 baris lainnya dikosongkan")

    # 15. 15_GLOSARIUM_MEKANIK (Hanya 3 istilah baru yang diubah, sisanya kosongkan)
    p15 = os.path.join(COPYWRITING_DIR, '15_GLOSARIUM_MEKANIK.csv')
    rows15 = []
    glos_changes = {
        'GLOS-THE-85-RULE': "Aturan 85% (Kumpul Nekat): Khusus Tugas Akhir (Skripsi), jika progres telah mencapai minimal 85%, kamu diizinkan mengumpulkannya secara darurat tanpa harus 100%, dengan konsekuensi nilai akhir turun 1 tingkat.",
        'GLOS-DRAFTING': "Pilih Ide Belajar Baru: Tiap hari genap (H-2, 4, 6, 8, 10, 12, 14, 16), kamu memilih 1 dari 3 ide teknik belajar baru untuk memperkaya koleksi catatan belajarmu.",
        'GLOS-THINNING': "Rapikan Catatan Belajar: Tiap akhir babak besar (H-4, 8, 12), kamu dapat membuang 1 kartu ide belajar yang kurang efektif agar rotasi belajarmu semakin lincah.",
    }
    with open(p15, 'r', encoding='utf-8') as f:
        for row in csv.reader(f):
            if len(row) > 6 and row[0].isdigit():
                elem_id = row[2]
                row[5] = row[5].replace('(Patah Semangat / END_08)', '(Patah Semangat)')
                row[5] = row[5].replace('(Burnout / END_07)', '(Tumbang Total / Burnout)')
                row[5] = row[5].replace('(END_09)', '')
                row[5] = row[5].replace('Game Over', 'Gugur Semester')
                if elem_id in glos_changes:
                    val = glos_changes[elem_id]
                    row[5] = val
                    row[6] = val
                    row[7] = "Approved (Sudah Diupdate ke Game)"
                else:
                    row[6] = ""
                    row[7] = "Tetap (Sesuai Asli)"
            rows15.append(row)
    with open(p15, 'w', encoding='utf-8', newline='') as f:
        csv.writer(f).writerows(rows15)
    print("  ✓ 15_GLOSARIUM_MEKANIK: 3 istilah diupdate, 12 baris lainnya dikosongkan")

def rebuild_excel():
    print("\n=== [2/3] Membangun Ulang File Master Excel COPYWRITING_MASTER_JADWALIN.xlsx ===")
    wb = openpyxl.Workbook()
    default_ws = wb.active
    
    for s_name in SHEETS:
        csv_file = os.path.join(COPYWRITING_DIR, f'{s_name}.csv')
        if not os.path.exists(csv_file):
            continue
        ws = wb.create_sheet(title=s_name)
        with open(csv_file, 'r', encoding='utf-8') as fp:
            reader = csv.reader(fp)
            for r_idx, row in enumerate(reader, start=1):
                ws.append(row)
                # Styling sederhana jika header
                if r_idx == 3:
                    for cell in ws[r_idx]:
                        cell.font = openpyxl.styles.Font(bold=True)
    
    if default_ws in wb.worksheets:
        wb.remove(default_ws)
        
    wb.save(XLSX_PATH)
    print(f"  ✓ Berhasil menyimpan {XLSX_PATH}")

def push_to_google_sheets():
    print(f"\n=== [3/3] Mengunggah Ulang Seluruh Sheet ke Google Sheets ({SPREADSHEET_ID}) ===")
    success = 0
    fail = 0
    for s in SHEETS:
        csv_file = os.path.join(COPYWRITING_DIR, f'{s}.csv')
        if not os.path.exists(csv_file):
            continue
        print(f"  → Mengunggah {s}...", end=" ", flush=True)
        res = subprocess.run([GSHEETS_CLI, 'mutate', 'import-csv', SPREADSHEET_ID, csv_file, '--sheet', s], capture_output=True, text=True)
        if res.returncode == 0:
            print("OK")
            success += 1
        else:
            print(f"GAGAL: {res.stderr.strip()}")
            fail += 1
    print(f"\n  ✓ Selesai upload: {success} berhasil, {fail} gagal.")

if __name__ == '__main__':
    prune_and_update()
    rebuild_excel()
    push_to_google_sheets()
