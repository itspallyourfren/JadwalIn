"""
Skrip penyesuaian:
1. Nama kartu dikembalikan persis ke nama aslinya (tanpa subtitle bahasa Indonesia).
2. Nama karakter dikembalikan persis ke nama aslinya (Budi Santoso, Citra Dewi, Doni Pratama, Elsa, Fikri Ramadhan, Gita Paramitha), hanya narasi bio/trait yang direvisi.
3. Menandai highlight berikutnya pada Kolom H & I untuk Deskripsi Kartu (TEK_xx-DESC & TEK_xx-SPECIAL).
"""

import openpyxl

XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'

CANONICAL_CARD_NAMES = {
    'TEK_01': "Pomodoro Technique",
    'TEK_02': "Task Chunking",
    'TEK_03': "Temptation Bundling",
    'TEK_04': "The Zeigarnik Effect",
    'TEK_05': "Seinfeld Strategy",
    'TEK_06': "The 85% Rule",
    'TEK_07': "Ulysses Pact",
    'TEK_08': "The 10-Minute Rule",
    'TEK_09': "Eat That Frog!",
    'TEK_10': "Prinsip Pareto (80/20)",
    'TEK_11': "The 1-3-5 Rule",
    'TEK_12': "Time Blocking",
    'TEK_13': "WOOP Framework",
    'TEK_14': "Premortem Analysis",
    'TEK_15': "Metode Feynman",
    'TEK_16': "Active Recall & Flashcard",
    'TEK_17': "SQ3R Method",
    'TEK_18': "The Blurting Method",
    'TEK_19': "Interleaving Method",
    'TEK_20': "Leitner System",
    'TEK_21': "Mind Mapping",
    'TEK_22': "Dual Coding",
    'TEK_23': "Side Hustle",
    'TEK_24': "Exhaust SKS",
    'TEK_25': "Matriks Eisenhower",
    'TEK_26': "Structured Procrastination",
    'TEK_27': "Action Method Sprint",
    'TEK_28': "Ivy Lee Method",
    'TEK_29': "Flow State Sprint",
    'TEK_30': "Kanban Focus",
    'TEK_31': "5-Second Rule",
    'TEK_32': "Rubber Duck Debugging",
    'TEK_33': "Biological Prime Time",
    'TEK_34': "Hukum Parkinson",
    'TEK_35': "Habit Stacking"
}

CANONICAL_CHAR_NAMES = {
    'CHR-01-NAME': "Budi Santoso",
    'CHR-02-NAME': "Citra Dewi",
    'CHR-03-NAME': "Doni Pratama",
    'CHR-04-NAME': "Elsa",
    'CHR-05-NAME': "Fikri Ramadhan",
    'CHR-06-NAME': "Gita Paramitha"
}

def apply_adjustments():
    wb = openpyxl.load_workbook(XLSX_PATH)

    # 1. Reset card names in 03_KARTU_TEKNIK_35
    ws_tek = wb['03_KARTU_TEKNIK_35']
    for row in list(ws_tek.iter_rows(values_only=False))[3:]:
        if len(row) < 9 or not row[2].value:
            continue
        elem_id = str(row[2].value).strip()
        parts = elem_id.split('-')
        cid = parts[0]
        field = parts[1] if len(parts) > 1 else ''

        if field == 'NAME' and cid in CANONICAL_CARD_NAMES:
            row[6].value = CANONICAL_CARD_NAMES[cid]
            row[7].value = 'Approved (Tetap Nama Utama)'
            row[8].value = "Nama kartu tetap memakai nama utama/internasional"
        elif field in ['DESC', 'SPECIAL']:
            # Highlight this as next focus
            row[7].value = 'Review (Fokus Revisi Berikutnya)'
            existing_note = str(row[8].value or '')
            if 'Fokus Utama' not in existing_note:
                row[8].value = f"★ FOKUS REVISI DESKRIPSI & MEKANIK: {existing_note}"

    # 2. Reset character names in 02_PILIH_KARAKTER
    ws_char = wb['02_PILIH_KARAKTER']
    for row in list(ws_char.iter_rows(values_only=False))[3:]:
        if len(row) < 9 or not row[2].value:
            continue
        elem_id = str(row[2].value).strip()
        if elem_id in CANONICAL_CHAR_NAMES:
            row[6].value = CANONICAL_CHAR_NAMES[elem_id]
            row[7].value = 'Approved (Tetap Nama Karakter Asli)'
            row[8].value = "Nama karakter tetap memakai nama asli resmi"

    wb.save(XLSX_PATH)
    print("Berhasil menyesuaikan nama kartu dan nama karakter di spreadsheet!")

if __name__ == '__main__':
    apply_adjustments()
