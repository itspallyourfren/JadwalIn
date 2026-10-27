"""
Script untuk menganalisis dan menandai (flagging) seluruh copywriting in-game yang:
1. Menggunakan jargon game hardcore (dossier, buff, debuff, deck, discard, exhaust, reroll, thinning).
2. Menggunakan rumus aljabar/matematis abstrak (+14%, x1.5, -2E -> +3J).
3. Belum ramah bagi pemain perempuan / khalayak umum usia 17-25 tahun non-gamer.
Menuliskan catatan diagnosis di Kolom I dan memperbarui Status di Kolom H.
"""

import openpyxl
import os
import csv
import subprocess

XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'
COPYWRITING_DIR = r'd:\JadwalIn\copywriting'
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'

JARGON_DICT = {
    'dossier': "Ganti istilah asing 'Dossier' menjadi 'Laci Tugas' atau 'Buku Catatan Tugas' agar langsung dipahami pemain non-gamer.",
    'deck': "Ganti konsep 'Deck' menjadi 'Koleksi Kartu Ide' atau 'Daftar Rencana Belajar'.",
    'hand': "Ganti 'Hand' menjadi 'Kartu di Tangan' atau 'Ide yang Terbuka'.",
    'draw': "Ganti 'Draw Pile' menjadi 'Tumpukan Ide'.",
    'discard': "Ganti 'Discard' menjadi 'Catatan Selesai' / 'Ide yang Sudah Dipakai'.",
    'reroll': "Ganti 'Reroll' menjadi 'Cari Ide Lain' atau 'Ganti Kartu'.",
    'exhaust': "Ganti 'Exhaust' menjadi 'Kartu Darurat (Sekali Pakai)'.",
    'thinning': "Ganti 'Thinning' menjadi 'Rapikan Catatan' atau 'Buang Kebiasaan Buruk'.",
    'buff': "Ganti istilah gaming 'Buff' menjadi 'Kondisi Positif' atau 'Dorongan Semangat'.",
    'debuff': "Ganti 'Debuff' menjadi 'Beban Pikiran' atau 'Gangguan Fokus'.",
    'burnout': "Ganti 'Burnout' menjadi 'Tumbang / Terlalu Lelah' agar lebih membumi.",
    'apathy': "Ganti 'Apathy' menjadi 'Hilang Semangat / Kejenuhan Parah'.",
    'clutch': "Ganti 'The 85% Rule / Clutch Submit' menjadi 'Kumpul Nekat (Aturan 85%)' agar pemain paham konteksnya menyerahkan tugas darurat.",
    'pool': "Ganti 'Shared Course Pool' menjadi 'Tabungan Pemahaman Mata Kuliah'.",
    'hud': "Ganti 'HUD' menjadi 'Meja Belajar'.",
    'rumus': "Hapus rumus matematis formal; ganti dengan penjelasan naratif aksi + dampak langsung.",
    'biological prime time': "SANGAT KRITIS: Ubah kode aljabar '-2E -> +3J, +6U' menjadi narasi ritme jam tubuh (Pagi, Siang, Sore, Malam) dengan kata-kata utuh.",
    'multiplier': "Ganti istilah 'Pengali' menjadi 'Bonus Tambahan' atau 'Dorongan'."
}

def analyze_and_annotate():
    wb = openpyxl.load_workbook(XLSX_PATH)
    total_flagged = 0

    for name in wb.sheetnames:
        if name == '00_INDEX_DAN_PETUNJUK':
            continue
        ws = wb[name]
        rows = list(ws.iter_rows(values_only=False))
        if len(rows) < 4:
            continue
        
        # Row 3 is header (index 2)
        for row in rows[3:]:
            if len(row) < 9:
                continue
            
            elem_id = str(row[2].value or '').strip()
            elem_name = str(row[3].value or '').strip()
            context = str(row[4].value or '').strip()
            text_asli = str(row[5].value or '').strip()
            curr_status = row[7]
            curr_note = row[8]
            
            combined = f"{elem_id} {elem_name} {context} {text_asli}".lower()
            
            reasons = []
            if 'biological prime time' in combined or elem_id == 'TEK_33':
                reasons.append(JARGON_DICT['biological prime time'])
            
            for key, tip in JARGON_DICT.items():
                if key in combined and tip not in reasons:
                    reasons.append(tip)
            
            # Check for math formulas or raw symbols
            if any(sym in text_asli for sym in ['->', '→', 'x1.5', 'pt)', 'min. +1 pt', 'Progres =', 'Pengali Stres']):
                if JARGON_DICT['rumus'] not in reasons:
                    reasons.append("Terdapat notasi rumus/singkatan stat. Ubah menjadi narasi dampak langsung.")

            # Card special review
            if name == '03_KARTU_TEKNIK_35' and not reasons:
                reasons.append("Sederhanakan penjelasan mekanik kartu menjadi cerita aksi nyata yang mudah dibayangkan mahasiswi non-gamer.")

            if reasons:
                total_flagged += 1
                curr_status.value = 'Perlu Disederhanakan (Non-Gamer)'
                existing_note = str(curr_note.value or '').strip()
                new_note = " | ".join(reasons)
                curr_note.value = f"{new_note} (Note Asli: {existing_note})" if existing_note else new_note

    wb.save(XLSX_PATH)
    print(f'Analisis selesai! Sebanyak {total_flagged} entri berhasil ditandai.')

if __name__ == '__main__':
    analyze_and_annotate()
