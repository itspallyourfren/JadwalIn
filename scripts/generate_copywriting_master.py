# scripts/generate_copywriting_master.py
import json
import os
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter

BASE_DIR = r"d:\JadwalIn"
DATA_DIR = os.path.join(BASE_DIR, "game", "src", "data")
OUTPUT_PATH = os.path.join(BASE_DIR, "COPYWRITING_MASTER_JADWALIN.xlsx")

def load_json(rel_path):
    p = os.path.join(BASE_DIR, rel_path)
    if os.path.exists(p):
        with open(p, "r", encoding="utf-8") as f:
            return json.load(f)
    return []

FONT_FAMILY = "Segoe UI"
header_font = Font(name=FONT_FAMILY, size=11, bold=True, color="FAF6EE")
header_fill = PatternFill(start_color="3D2614", end_color="3D2614", fill_type="solid")
section_font = Font(name=FONT_FAMILY, size=11, bold=True, color="3D2614")
section_fill = PatternFill(start_color="EADBCE", end_color="EADBCE", fill_type="solid")
data_font = Font(name=FONT_FAMILY, size=10, color="2B1810")
bold_data_font = Font(name=FONT_FAMILY, size=10, bold=True, color="2B1810")
code_font = Font(name="Consolas", size=9.5, bold=True, color="5C3D28")

thin_border_side = Side(border_style="thin", color="D4C3A3")
cell_border = Border(top=thin_border_side, bottom=thin_border_side, left=thin_border_side, right=thin_border_side)
thick_bottom = Border(bottom=Side(border_style="medium", color="8C6D53"), top=thin_border_side, left=thin_border_side, right=thin_border_side)

align_left_wrap = Alignment(horizontal="left", vertical="top", wrap_text=True)
align_center_wrap = Alignment(horizontal="center", vertical="top", wrap_text=True)
align_center_nowrap = Alignment(horizontal="center", vertical="center")

COLUMNS = [
    ("No", 6, align_center_nowrap),
    ("Modul / Layar", 20, align_left_wrap),
    ("ID / Kode Elemen", 18, align_left_wrap),
    ("Nama Elemen / Lokasi Tampilan", 26, align_left_wrap),
    ("Konteks & Kapan Ditampilkan", 30, align_left_wrap),
    ("Teks In-Game Asli (Saat Ini)", 55, align_left_wrap),
    ("Usulan Revisi Copywriter", 45, align_left_wrap),
    ("Status Revisi", 15, align_center_wrap),
    ("Catatan & Tone of Voice", 30, align_left_wrap),
]

def format_sheet_headers(ws, title, columns=COLUMNS):
    ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=len(columns))
    title_cell = ws.cell(row=1, column=1)
    title_cell.value = f"JADWAL-IN! — MASTER COPYWRITING IN-GAME [{title.upper()}]"
    title_cell.font = Font(name=FONT_FAMILY, size=13, bold=True, color="FAF6EE")
    title_cell.fill = PatternFill(start_color="2A1810", end_color="2A1810", fill_type="solid")
    title_cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[1].height = 36

    ws.merge_cells(start_row=2, start_column=1, end_row=2, end_column=len(columns))
    sub_cell = ws.cell(row=2, column=1)
    sub_cell.value = "Dokumen inventaris seluruh copywriting in-game untuk pemain. Silakan tulis revisi pada kolom 'Usulan Revisi Copywriter' dan ubah status revisi."
    sub_cell.font = Font(name=FONT_FAMILY, size=9.5, italic=True, color="5C3D28")
    sub_cell.fill = PatternFill(start_color="F5EFE6", end_color="F5EFE6", fill_type="solid")
    sub_cell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws.row_dimensions[2].height = 24

    ws.row_dimensions[3].height = 28
    for col_idx, (col_name, width, _) in enumerate(columns, start=1):
        c = ws.cell(row=3, column=col_idx)
        c.value = col_name
        c.font = header_font
        c.fill = header_fill
        c.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
        c.border = thick_bottom
        ws.column_dimensions[get_column_letter(col_idx)].width = width

    ws.freeze_panes = "A4"

def append_section_row(ws, section_title, col_count=len(COLUMNS)):
    row_idx = ws.max_row + 1
    ws.merge_cells(start_row=row_idx, start_column=1, end_row=row_idx, end_column=col_count)
    c = ws.cell(row=row_idx, column=1)
    c.value = f"▶ {section_title}"
    c.font = section_font
    c.fill = section_fill
    c.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    c.border = cell_border
    ws.row_dimensions[row_idx].height = 24

def append_data_row(ws, row_idx, row_data, columns=COLUMNS):
    curr_row = ws.max_row + 1
    ws.cell(row=curr_row, column=1, value=row_idx).alignment = align_center_wrap
    ws.cell(row=curr_row, column=1).font = data_font
    ws.cell(row=curr_row, column=1).border = cell_border

    for i, val in enumerate(row_data, start=2):
        cell = ws.cell(row=curr_row, column=i, value=str(val) if val is not None else "")
        cell.border = cell_border
        _, _, col_align = columns[i - 1]
        cell.alignment = col_align
        if i in (2, 3):
            cell.font = code_font
        elif i == 4:
            cell.font = bold_data_font
        else:
            cell.font = data_font

def build_workbook():
    wb = openpyxl.Workbook()

    # Load All Core JSONs
    karakter_json = load_json(r"game\src\data\karakter.json")
    teknik_json = load_json(r"game\src\data\teknik.json")
    teknik_realita_json = load_json(r"game\src\data\teknik_realita.json")
    tugas_karakter_json = load_json(r"game\src\data\tugas_karakter.json")
    skala_tugas_json = load_json(r"game\src\data\skala_tugas.json")
    jadwal_kuliah_json = load_json(r"game\src\data\jadwal_kuliah.json")
    istirahat_json = load_json(r"game\src\data\istirahat.json")
    event_kampus_json = load_json(r"game\src\data\event_kampus.json")
    kondisi_json = load_json(r"game\src\data\kondisi.json")
    ending_json = load_json(r"game\src\data\ending.json")

    sheet_counts = {}

    # -------------------------------------------------------------
    # SHEET 1: 01_MAIN_MENU
    # -------------------------------------------------------------
    ws_main = wb.create_sheet("01_MAIN_MENU")
    format_sheet_headers(ws_main, "Main Menu & Navigasi Layar Utama")
    main_rows = [
        ("Main Menu", "MM-LOGO", "Logo & Identitas Judul", "Tengah atas layar utama", "Jadwal-In!", "", "Draft", "Identitas nama game"),
        ("Main Menu", "MM-SUBTITLE", "Tagline / Banner Semester", "Pita bawah menu utama", "64 Babak, 16 Hari, 1 Semester!", "", "Draft", "Pacing & scope game"),
        ("Main Menu", "MM-BTN-01-TITLE", "Tombol Utama (Run Baru)", "Tombol kartu binder terbesar [01]", "MULAI SEMESTER BARU", "", "Draft", "Kondisi belum ada run aktif"),
        ("Main Menu", "MM-BTN-01-SUB", "Subtitle Tombol Run Baru", "Di bawah judul tombol [01]", "Pilih Mahasiswa & Tempur di Meja Belajar", "", "Draft", "Instruksi aksi"),
        ("Main Menu", "MM-BTN-01-BADGE", "Badge Header Tombol [01]", "Badge kiri atas kartu [01]", "[01] UTAMA · Semester Baru", "", "Draft", "Penomoran binder"),
        ("Main Menu", "MM-BTN-01-STAMP", "Stempel Fisik Tombol [01]", "Stempel cap miring kartu [01]", "KRS TERDAFTAR", "", "Draft", "Flavor administrasi kampus"),
        ("Main Menu", "MM-BTN-01-CTA", "Teks Tombol Aksi Run Baru", "Pill aksi kanan kartu [01]", "Mulai Sekarang", "", "Draft", "CTA"),
        ("Main Menu", "MM-BTN-RESUME-TITLE", "Tombol Utama (Lanjut)", "Tombol kartu binder saat ada run aktif", "LANJUTKAN RUN AKTIF", "", "Draft", "Kondisi ada run aktif"),
        ("Main Menu", "MM-BTN-RESUME-SUB", "Subtitle Tombol Lanjut", "Menampilkan posisi cycle & phase aktif", "Semester Hari Ke-{cycle} · Babak {phase.toUpperCase()}", "", "Draft", "Info progres tersimpan"),
        ("Main Menu", "MM-BTN-RESUME-STAMP", "Stempel Fisik Tombol Lanjut", "Stempel cap miring kartu [01]", "SESI AKTIF", "", "Draft", "Flavor administrasi kampus"),
        ("Main Menu", "MM-BTN-RESUME-CTA", "Teks Tombol Aksi Lanjut", "Pill aksi kanan kartu [01]", "Lanjutkan", "", "Draft", "CTA"),
        ("Main Menu", "MM-BTN-02-TITLE", "Tombol Menu [02] Arsip", "Grid menu baris 2 kiri", "ARSIP PERMAINAN", "", "Draft", "Histori kelulusan"),
        ("Main Menu", "MM-BTN-02-SUB", "Subtitle Menu [02]", "Di bawah judul [02]", "Riwayat & Transkrip KHS", "", "Draft", "KHS & evaluasi diri"),
        ("Main Menu", "MM-BTN-02-BADGE", "Badge Header Menu [02]", "Badge sudut kartu [02]", "[02] HISTORI", "", "Draft", "Kategori arsip"),
        ("Main Menu", "MM-BTN-02-STAMP", "Stempel Menu [02]", "Stempel cap kartu [02]", "ARSIP", "", "Draft", "Flavor kantor akademik"),
        ("Main Menu", "MM-BTN-03-TITLE", "Tombol Menu [03] Galeri Kartu", "Grid menu baris 2 kanan", "GALERI KARTU", "", "Draft", "Katalog kartu teknik & istirahat"),
        ("Main Menu", "MM-BTN-03-SUB", "Subtitle Menu [03]", "Di bawah judul [03]", "Teknik, Istirahat, Event & Riset", "", "Draft", "Katalog referensi sains"),
        ("Main Menu", "MM-BTN-03-BADGE", "Badge Header Menu [03]", "Badge sudut kartu [03]", "[03] KATALOG", "", "Draft", "Koleksi kartu"),
        ("Main Menu", "MM-BTN-03-STAMP", "Stempel Menu [03]", "Stempel cap kartu [03]", "KOLEKSI", "", "Draft", "Flavor koleksi"),
        ("Main Menu", "MM-BTN-04-TITLE", "Tombol Menu [04] Panduan", "Grid menu baris 3 kiri", "CARA BERMAIN", "", "Draft", "Handbook & tutorial"),
        ("Main Menu", "MM-BTN-04-SUB", "Subtitle Menu [04]", "Di bawah judul [04]", "Pedoman & Simulasi Praktik", "", "Draft", "Format panduan ganda"),
        ("Main Menu", "MM-BTN-04-BADGE", "Badge Header Menu [04]", "Badge sudut kartu [04]", "[04] PANDUAN", "", "Draft", "Buku panduan"),
        ("Main Menu", "MM-BTN-04-TAPE", "Washi Tape Menu [04]", "Aksesoris pita washi kartu [04]", "HANDBOOK", "", "Draft", "Stationery notebook"),
        ("Main Menu", "MM-BTN-04-STAMP", "Stempel Menu [04]", "Stempel cap kartu [04]", "PANDUAN", "", "Draft", "Buku petunjuk"),
        ("Main Menu", "MM-BTN-05-TITLE", "Tombol Menu [05] Sistem", "Grid menu baris 3 kanan", "PENGATURAN", "", "Draft", "Audio & ambience"),
        ("Main Menu", "MM-BTN-05-SUB", "Subtitle Menu [05]", "Di bawah judul [05]", "Audio & Suasana Belajar", "", "Draft", "Preset ambience"),
        ("Main Menu", "MM-BTN-05-BADGE", "Badge Header Menu [05]", "Badge sudut kartu [05]", "[05] SISTEM", "", "Draft", "Konfigurasi"),
        ("Main Menu", "MM-BTN-05-TAPE", "Washi Tape Menu [05]", "Aksesoris pita washi kartu [05]", "AMBIENCE", "", "Draft", "Stationery notebook"),
        ("Main Menu", "MM-BTN-05-STAMP", "Stempel Menu [05]", "Stempel cap kartu [05]", "AUDIO", "", "Draft", "Pengaturan suara"),
        ("Main Menu", "MM-ENDING-BADGE", "Pojok Bawah Kanan Ending", "Tombol ensiklopedia ending", "Ending Terbuka: {unlockedCount} / 10", "", "Draft", "Capaian ending mahasiswa"),
    ]
    append_section_row(ws_main, "Layar Utama Main Menu (PG-01)")
    for i, row in enumerate(main_rows, start=1):
        append_data_row(ws_main, i, row)
    sheet_counts["01_MAIN_MENU"] = len(main_rows)

    # -------------------------------------------------------------
    # SHEET 2: 02_PILIH_KARAKTER
    # -------------------------------------------------------------
    ws_char = wb.create_sheet("02_PILIH_KARAKTER")
    format_sheet_headers(ws_char, "Pemilihan Karakter Mahasiswa (PG-02)")
    char_rows = [
        ("Pilih Karakter", "PG02-HEADER-TITLE", "Header Layar", "Bagian atas layar setup", "PILIH KARAKTER MAHASISWA", "", "Draft", "Judul halaman PG-02"),
        ("Pilih Karakter", "PG02-HEADER-SUB", "Subtitle Header", "Di bawah judul halaman", "Fase Persiapan Semester · Tentukan Profil & Ambisi Akademik", "", "Draft", "Pengantar fase konfigurasi"),
        ("Pilih Karakter", "PG02-HEADER-BADGE", "Badge Kode Layar", "Badge oranye di sebelah judul", "PG-02", "", "Draft", "Kode arsitektur halaman"),
        ("Pilih Karakter", "PG02-ROSTER-LABEL", "Label Grid Roster", "Di atas 6 kartu KTM mahasiswa", "PILIH KARAKTERMU", "", "Draft", "Instruksi daftar karakter"),
        ("Pilih Karakter", "PG02-BTN-CONFIRM", "Tombol CTA Masuk Semester", "Podium kanan bawah layar setup", "MASUK SEMESTER", "", "Draft", "CTA konfirmasi pemilihan"),
        ("Pilih Karakter", "PG02-BTN-CONFIRM-SUB", "Subtitle Tombol CTA", "Di bawah teks MASUK SEMESTER", "Mulai Perjalanan · 16 Cycle", "", "Draft", "Durasi semester"),
        ("Pilih Karakter", "PG02-BTN-BACK", "Tombol Kembali", "Pojok kiri atas header", "KEMBALI KE MENU", "", "Draft", "Navigasi kembali"),
    ]
    append_section_row(ws_char, "Elemen Antarmuka Setup Mahasiswa (PG-02)")
    for i, row in enumerate(char_rows, start=1):
        append_data_row(ws_char, i, row)

    char_entry_rows = []
    for c in karakter_json:
        cid = c.get("id")
        cname = c.get("name")
        char_entry_rows.extend([
            ("Profil Karakter", f"{cid}-NAME", f"Nama Karakter ({cid})", "Kartu KTM & Berkas Dossier", cname, "", "Draft", "Nama lengkap karakter"),
            ("Profil Karakter", f"{cid}-MBTI", f"Tipe MBTI ({cid})", "Badge kepribadian", c.get("mbti", ""), "", "Draft", "Arketipe psikologis"),
            ("Profil Karakter", f"{cid}-FACULTY", f"Fakultas ({cid})", "Identitas fakultas", c.get("faculty", ""), "", "Draft", "Fakultas studi"),
            ("Profil Karakter", f"{cid}-MAJOR", f"Jurusan ({cid})", "Identitas program studi", c.get("major", ""), "", "Draft", "Program studi"),
            ("Profil Karakter", f"{cid}-SKS", f"Beban SKS ({cid})", "Total beban perkuliahan", f"{c.get('totalSks', 20)} SKS", "", "Draft", "Beban SKS semester"),
            ("Profil Karakter", f"{cid}-DESC", f"Biografi Karakter ({cid})", "Dossier deskripsi latar belakang", c.get("description", ""), "", "Draft", "Narasi profil mahasiswa"),
            ("Profil Karakter", f"{cid}-TRAIT-NAME", f"Nama Trait Unik ({cid})", "Judul trait mahasiswa", c.get("traitName", ""), "", "Draft", "Nama trait kepribadian"),
            ("Profil Karakter", f"{cid}-TRAIT-POS", f"Trait Positif ({cid})", "Keunggulan pasif karakter", c.get("positiveTrait", ""), "", "Draft", "Buff alami mahasiswa"),
            ("Profil Karakter", f"{cid}-TRAIT-NEG", f"Trait Negatif ({cid})", "Hambatan / pantangan karakter", c.get("negativeTrait", ""), "", "Draft", "Debuff alami mahasiswa"),
            ("Profil Karakter", f"{cid}-TA-SPAWN", f"Jadwal Skripsi ({cid})", "Waktu turunnya Tugas Akhir", c.get("finalProjectSpawn", ""), "", "Draft", "Momen kritis skripsi"),
            ("Profil Karakter", f"{cid}-VITALS", f"Vitalitas Awal ({cid})", "Stat awal semester", f"Energi: {c.get('initialEnergy')}/10, Joy: {c.get('initialJoy')}/10, Stres: {c.get('initialStress')}/10", "", "Draft", "Stat pembuka"),
        ])
    append_section_row(ws_char, "6 Berkas Dossier Mahasiswa (Karakter Lengkap)")
    start_no = len(char_rows) + 1
    for i, row in enumerate(char_entry_rows, start=start_no):
        append_data_row(ws_char, i, row)
    sheet_counts["02_PILIH_KARAKTER"] = len(char_rows) + len(char_entry_rows)

    # -------------------------------------------------------------
    # SHEET 3: 03_KARTU_TEKNIK_35
    # -------------------------------------------------------------
    ws_tek = wb.create_sheet("03_KARTU_TEKNIK_35")
    format_sheet_headers(ws_tek, "35 Kartu Teknik Belajar & Formula In-Game")
    tek_rows = []
    for t in teknik_json:
        tid = t.get("id")
        tname = t.get("name")
        tek_rows.extend([
            ("Kartu Teknik", f"{tid}-NAME", f"Nama Kartu ({tid})", "Judul kartu teknik", tname, "", "Draft", f"Rarity: {t.get('rarity')}, Waktu: {t.get('timeRequirement')}"),
            ("Kartu Teknik", f"{tid}-VITALS", f"Biaya & Stat ({tid})", "Badge stat biaya vitalitas", f"Energi: {t.get('energy')}, Joy: {t.get('joy')}, Stres: {t.get('stress')}", "", "Draft", "Stat cost & impact"),
            ("Kartu Teknik", f"{tid}-OUTPUT", f"Output Poin ({tid})", "Poin pemahaman & progres dasar", f"Pemahaman: +{t.get('understanding')} pt, Progres: +{t.get('progress')} pt", "", "Draft", "Dasar formula progres"),
            ("Kartu Teknik", f"{tid}-SPECIAL", f"Efek Khusus ({tid})", "Kotak detail efek khusus in-game", t.get("specialEffect", "-"), "", "Draft", "Mekanik kombo/buff khusus"),
            ("Kartu Teknik", f"{tid}-DESC", f"Keterangan / Mekanik ({tid})", "Deskripsi lengkap kartu di katalog", t.get("description", "-"), "", "Draft", "Penjelasan teknis pengerjaan"),
        ])
    append_section_row(ws_tek, "Daftar 35 Kartu Teknik Belajar Lengkap (Data Sheet Master)")
    for i, row in enumerate(tek_rows, start=1):
        append_data_row(ws_tek, i, row)
    sheet_counts["03_KARTU_TEKNIK_35"] = len(tek_rows)

    # -------------------------------------------------------------
    # SHEET 4: 04_TEKNIK_DUNIA_NYATA
    # -------------------------------------------------------------
    ws_rw = wb.create_sheet("04_TEKNIK_DUNIA_NYATA")
    format_sheet_headers(ws_rw, "Grimoire Sains & Riset Dunia Nyata (33 Teknik Nyata)")
    rw_rows = []
    for rw in teknik_realita_json:
        rid = rw.get("id")
        rname = rw.get("name")
        rw_rows.extend([
            ("Sains Nyata", f"{rid}-TITLE", f"Judul & Kategori ({rid})", "Header modal detail dunia nyata", f"{rname} (Kategori: {rw.get('category')})", "", "Draft", f"Pencetus: {rw.get('creator', '-')}, Tahun: {rw.get('originYear', '-')}"),
            ("Sains Nyata", f"{rid}-DEF", f"Definisi Nyata ({rid})", "Definisi operasional teknik di dunia nyata", rw.get("realDefinition", ""), "", "Draft", "Konsep dasar"),
            ("Sains Nyata", f"{rid}-COG", f"Mekanisme Kognitif ({rid})", "Penjelasan cara kerja otak & memori", rw.get("cognitiveMechanism", ""), "", "Draft", "Landasan neurosains"),
            ("Sains Nyata", f"{rid}-PRAC", f"Penerapan Praktis Mahasiswa ({rid})", "Aplikasi nyata dalam nugas & belajar", rw.get("practicalApplication", ""), "", "Draft", "Actionable protocol"),
            ("Sains Nyata", f"{rid}-REF", f"Referensi Literatur ({rid})", "Sumber buku ilmiah atau paper", rw.get("sourceBookOrPaper", ""), "", "Draft", "Sitasi ilmiah"),
        ])
    append_section_row(ws_rw, "Ensiklopedia Sains Belajar Dunia Nyata (Grimoire)")
    for i, row in enumerate(rw_rows, start=1):
        append_data_row(ws_rw, i, row)
    sheet_counts["04_TEKNIK_DUNIA_NYATA"] = len(rw_rows)

    # -------------------------------------------------------------
    # SHEET 5: 05_TUGAS_MAHASISWA
    # -------------------------------------------------------------
    ws_tsk = wb.create_sheet("05_TUGAS_MAHASISWA")
    format_sheet_headers(ws_tsk, "Tugas Karakter Mahasiswa & Skala Tugas")
    scale_rows = []
    scales_list = skala_tugas_json.get("scales", []) if isinstance(skala_tugas_json, dict) else skala_tugas_json
    for sc in scales_list:
        scale_name = sc.get("scale") or sc.get("Skala_Tugas") or "Skala"
        scale_rows.append((
            "Skala Tugas",
            f"SCALE-{scale_name}",
            f"Definisi Skala {scale_name}",
            "Tabel referensi skala penugasan",
            f"Target Progres: {sc.get('baseProgress')}, Beban Mental: +{sc.get('mentalBurden')} pt, Batas Waktu: {sc.get('lifespanBabak')} Babak",
            "",
            "Draft",
            "Standar skala tugas",
        ))
    append_section_row(ws_tsk, "Master Standar Skala Penugasan Akademik")
    for i, row in enumerate(scale_rows, start=1):
        append_data_row(ws_tsk, i, row)

    task_entry_rows = []
    for tsk in tugas_karakter_json:
        tid = tsk.get("id") or tsk.get("ID_Tugas")
        tname = tsk.get("name") or tsk.get("Nama_Tugas")
        tcourse = tsk.get("course") or tsk.get("Mata_Kuliah")
        tscale = tsk.get("scale") or tsk.get("Skala_Tugas")
        tchar = tsk.get("characterId") or tsk.get("ID_Karakter")
        task_entry_rows.extend([
            ("Tugas Mahasiswa", f"{tid}-NAME", f"Judul Tugas ({tid})", f"Mata kuliah: {tcourse} ({tchar})", tname, "", "Draft", f"Karakter: {tchar}, Skala: {tscale}"),
            ("Tugas Mahasiswa", f"{tid}-SPEC", f"Target & Batas Babak ({tid})", "Parameter penugasan", f"Target Progres: {tsk.get('targetProgress')}, Target Paham: {tsk.get('targetUnderstanding')} pt, SKS: {tsk.get('sks')} SKS, Rentang Cycle: {tsk.get('cycleRangeText', '-')}, Peluang: {tsk.get('probability', '-')}", "", "Draft", "Spesifikasi pengerjaan"),
        ])
    append_section_row(ws_tsk, "Daftar Seluruh Tugas Karakter Mahasiswa (TSK-01 s/d TSK-06)")
    start_no = len(scale_rows) + 1
    for i, row in enumerate(task_entry_rows, start=start_no):
        append_data_row(ws_tsk, i, row)
    sheet_counts["05_TUGAS_MAHASISWA"] = len(scale_rows) + len(task_entry_rows)

    # -------------------------------------------------------------
    # SHEET 6: 06_JADWAL_KULIAH
    # -------------------------------------------------------------
    ws_jadwal = wb.create_sheet("06_JADWAL_KULIAH")
    format_sheet_headers(ws_jadwal, "Jadwal Perkuliahan & Sesi Kuliah Wajib")
    modal_kuliah_rows = [
        ("Sesi Kuliah", "LEC-MODAL-TITLE", "Header Pop-up Kuliah Wajib", "Muncul di babak perkuliahan terjadwal", "JADWAL KULIAH WAJIB", "", "Draft", "Notifikasi sesi tatap muka"),
        ("Sesi Kuliah", "LEC-MODAL-SUB", "Subtitle Pop-up Kuliah", "Di bawah header pop-up kuliah", "Sesi Perkuliahan Tatap Muka", "", "Draft", "Konteks kehadiran kelas"),
        ("Sesi Kuliah", "LEC-MODAL-DESC", "Deskripsi Kelas", "Di foto kelas tatap muka", "Dosen pengampu sedang membagikan materi esensial di kelas tatap muka.", "", "Draft", "Pengantar dosen"),
        ("Sesi Kuliah", "LEC-ABSENCE-STATUS", "Indikator Status Bolos", "Pojok kanan atas pop-up kuliah", "Absen Bolos: {absenceCount}/1", "", "Draft", "Batas toleransi bolos"),
        ("Sesi Kuliah", "LEC-ATTEND-TITLE", "Opsi Hadir Perkuliahan", "Kartu pilihan sisi kiri", "Hadiri Perkuliahan", "", "Draft", "Pilihan masuk kelas"),
        ("Sesi Kuliah", "LEC-ATTEND-EFFECT", "Dampak Masuk Kelas", "Di bawah judul Hadiri Perkuliahan", "+15 Poin Pemahaman materi kuliah bersangkutan.", "", "Draft", "Hadiah poin pemahaman"),
        ("Sesi Kuliah", "LEC-ATTEND-COST", "Biaya Masuk Kelas", "Rincian biaya stat", "Biaya: -3 Energi, -2 Joy, +1 Stres.", "", "Draft", "Konsumsi energi belajar"),
        ("Sesi Kuliah", "LEC-ATTEND-BTN", "Tombol Hadir Kelas", "Tombol eksekusi pilihan hadir", "HADIRI KELAS", "", "Draft", "CTA hadir"),
        ("Sesi Kuliah", "LEC-SKIP-TITLE", "Opsi Bolos Kuliah", "Kartu pilihan sisi kanan", "Bolos Kuliah", "", "Draft", "Pilihan bolos"),
        ("Sesi Kuliah", "LEC-SKIP-SAFE", "Keterangan Bolos (Aman)", "Saat sisa toleransi masih ada (0/1)", "Toleransi bolos tersisa 1x. Tidak dapat pemahaman.", "", "Draft", "Peringatan bolos perdana"),
        ("Sesi Kuliah", "LEC-SKIP-DANGER", "Keterangan Bolos (Bahaya)", "Saat toleransi bolos sudah habis (1/1)", "PERINGATAN KRITIS: Bolos sekarang langsung DO (Game Over)!", "", "Draft", "Pemicu END_09 DO"),
        ("Sesi Kuliah", "LEC-SKIP-EFFECT", "Dampak Bolos Kuliah", "Di bawah peringatan bolos", "Dapat +2 Joy instan santai di kos.", "", "Draft", "Kompensasi kesenangan"),
        ("Sesi Kuliah", "LEC-SKIP-BTN", "Tombol Bolos Kuliah", "Tombol eksekusi pilihan bolos", "BOLOS KULIAH", "", "Draft", "CTA bolos"),
        ("Sesi Kuliah", "LEC-BANNER-TITLE", "Banner Kuliah Pasif", "Muncul pada matkul story-through", "KULIAH: {courseName.toUpperCase()}", "", "Draft", "Pemberitahuan kelas pasif"),
        ("Sesi Kuliah", "LEC-BANNER-DESC", "Deskripsi Kuliah Pasif", "Isi pesan kuliah story-through", "Kamu menghadiri sesi perkuliahan di kampus. Pemahaman materi bertambah secara pasif tanpa menguras energi nugas.", "", "Draft", "Studi mandiri tanpa biaya"),
        ("Sesi Kuliah", "LEC-BANNER-BTN", "Tombol Tutup Banner", "Tombol kembali ke meja", "KEMBALI KE MEJA NUGAS", "", "Draft", "CTA tutup banner"),
    ]
    append_section_row(ws_jadwal, "Dialog & Pilihan Sesi Kuliah Wajib (PG-08 / LectureSlot)")
    for i, row in enumerate(modal_kuliah_rows, start=1):
        append_data_row(ws_jadwal, i, row)

    jadwal_entry_rows = []
    for j in jadwal_kuliah_json:
        jid = f"{j.get('characterId')}-C{j.get('cycle')}-{j.get('phase')}"
        jadwal_entry_rows.append((
            "Jadwal Semester",
            jid,
            f"{j.get('course')} ({j.get('characterId')})",
            f"Hari {j.get('cycle')} Babak {j.get('phase')}",
            f"Mata Kuliah: {j.get('course')} ({j.get('sks')} SKS), Dosen: {j.get('lecturer')}, Ruangan: {j.get('room')}, Metode: {j.get('method')}, Sesi: {j.get('sessionType', 'Reguler')}",
            "",
            "Draft",
            "Jadwal rutin karakter",
        ))
    append_section_row(ws_jadwal, "Daftar Jadwal Kuliah Lengkap Seluruh Karakter Mahasiswa")
    start_no = len(modal_kuliah_rows) + 1
    for i, row in enumerate(jadwal_entry_rows, start=start_no):
        append_data_row(ws_jadwal, i, row)
    sheet_counts["06_JADWAL_KULIAH"] = len(modal_kuliah_rows) + len(jadwal_entry_rows)

    # -------------------------------------------------------------
    # SHEET 7: 07_ISTIRAHAT_REHAT
    # -------------------------------------------------------------
    ws_ist = wb.create_sheet("07_ISTIRAHAT_REHAT")
    format_sheet_headers(ws_ist, "Aksi Istirahat Cepat & Peristiwa Rehat")
    rest_action_rows = []
    for r in istirahat_json:
        rid = r.get("id")
        rname = r.get("name")
        rest_action_rows.extend([
            ("Aksi Istirahat", f"{rid}-NAME", f"Nama Istirahat ({rid})", "Kartu pilihan istirahat cepat", rname, "", "Draft", f"Rarity: {r.get('rarity', 'Umum')}"),
            ("Aksi Istirahat", f"{rid}-EFFECT", f"Efek Vitalitas ({rid})", "Dampak pemulihan stat", f"Energi: {r.get('energy', 0)}, Joy: {r.get('joy', 0)}, Stres: {r.get('stress', 0)}, Pemahaman: {r.get('understanding', 0)}", "", "Draft", "Pemulihan vitalitas"),
            ("Aksi Istirahat", f"{rid}-DESC", f"Deskripsi Istirahat ({rid})", "Narasi aksi rehat mahasiswa", r.get("description", ""), "", "Draft", "Flavor aktivitas rehat"),
        ])
    append_section_row(ws_ist, "Aktivitas Istirahat Mahasiswa (IST Master)")
    for i, row in enumerate(rest_action_rows, start=1):
        append_data_row(ws_ist, i, row)

    rest_event_rows = [
        ("Event Rehat Acak", "REST-EVT-01", "Kopi Susu Gula Aren", "Pemicu event rehat ringan", "Secangkir kopi dingin mengembalikan fokus belajarmu. (+1 Joy tambahan)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-02", "Obrolan Santai di Selasar", "Pemicu event rehat ringan", "Bertemu kawan seangkatan dan berbagi keluh kesah tugas kuliah. (-1 Stres tambahan)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-03", "Kucing Kampus Mendekat", "Pemicu event rehat ringan", "Kucing oranye kampus tidur di pangkuanmu saat istirahat di bangku taman. (+2 Joy)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-04", "Playlist Lo-Fi Favorit", "Pemicu event rehat ringan", "Lagu bernuansa lembut mengalir tenang lewat earphone. (-1 Stres, +1 Energi)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-05", "Camilan Gorengan Hangat", "Pemicu event rehat ringan", "Bala-bala renyah dari kantin mengganjal perut yang keroncongan. (+1 Energi)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-06", "Hembusan Angin Sore", "Pemicu event rehat ringan", "Udara sejuk di balkon gedung kuliah menyegarkan pikiran yang suntuk. (-1 Stres)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-07", "Stretching Ringan 5 Menit", "Pemicu event rehat ringan", "Merenggangkan punggung dan leher yang kaku karena seharian menatap laptop. (+1 Energi)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-08", "Meme Kocak Grup Angkatan", "Pemicu event rehat ringan", "Melihat lelucon dosen di grup obrolan membuatmu tertawa lepas. (+1 Joy)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-09", "Tegukan Air Mineral Dingin", "Pemicu event rehat ringan", "Dahaga terbasuh tuntas, rasa kantuk sedikit terhalau. (+1 Energi)", "", "Draft", "Varian rehat"),
        ("Event Rehat Acak", "REST-EVT-10", "Dukungan Singkat Kawan", "Pemicu event rehat ringan", "Pesan singkat masuk: 'Semangat nugasnya, pasti kelar!' (+1 Joy, -1 Stres)", "", "Draft", "Varian rehat"),
        ("Modal Hasil Rehat", "REST-OUTCOME-TITLE", "Header Pop-up Rehat", "Bagian atas kartu notifikasi rehat", "HASIL REHAT MAHASISWA", "", "Draft", "Notifikasi hasil istirahat"),
        ("Modal Hasil Rehat", "REST-OUTCOME-HINT", "Petunjuk Tutup Pop-up", "Di bawah kartu notifikasi rehat", "Klik di mana saja untuk menutup atau tekan [ESC]", "", "Draft", "Instruksi interaksi"),
    ]
    append_section_row(ws_ist, "10 Varian Acak & Notifikasi Pop-up Hasil Rehat (RestOutcomeModal)")
    start_no = len(rest_action_rows) + 1
    for i, row in enumerate(rest_event_rows, start=start_no):
        append_data_row(ws_ist, i, row)
    sheet_counts["07_ISTIRAHAT_REHAT"] = len(rest_action_rows) + len(rest_event_rows)

    # -------------------------------------------------------------
    # SHEET 8: 08_EVENT_KAMPUS
    # -------------------------------------------------------------
    ws_evt = wb.create_sheet("08_EVENT_KAMPUS")
    format_sheet_headers(ws_evt, "12 Dilema Event Kampus & Konsekuensi Pilihan")
    evt_rows = [
        ("Event Header", "EVT-MODAL-HEADER", "Header Dialog Dilema", "Bagian atas pop-up event kampus", "EVENT KAMPUS · DILEMA MAHASISWA", "", "Draft", "Judul pop-up visual novel"),
        ("Event Header", "EVT-MODAL-INSTRUCTION", "Instruksi Pilihan", "Di atas dua kartu pilihan", "Tentukan keputusanmu untuk menghadapi situasi ini:", "", "Draft", "Instruksi keputusan"),
    ]
    for e in event_kampus_json:
        eid = e.get("id")
        etitle = e.get("title")
        ca = e.get("choiceA", {})
        cb = e.get("choiceB", {})
        evt_rows.extend([
            ("Event Kampus", f"{eid}-TITLE", f"Judul Event ({eid})", "Header kartu dilema kampus", etitle, "", "Draft", f"Peluang: {e.get('probability')}, Target: {e.get('targetScope')}"),
            ("Event Kampus", f"{eid}-STORY", f"Narasi Skenario ({eid})", "Kotak narasi visual novel", e.get("description", ""), "", "Draft", "Situasi dilema mahasiswa"),
            ("Event Kampus", f"{eid}-CH-A-TITLE", f"Pilihan [A] ({eid})", "Judul tombol pilihan A", ca.get("text", ""), "", "Draft", "Keputusan opsi A"),
            ("Event Kampus", f"{eid}-CH-A-EFFECT", f"Dampak Pilihan [A] ({eid})", "Stat & dampak pengerjaan opsi A", f"Energi: {ca.get('energy', 0)}, Joy: {ca.get('joy', 0)}, Stres: {ca.get('stress', 0)}, Paham: {ca.get('understanding', 0)}, Progres: {ca.get('progress', 0)}", "", "Draft", "Konsekuensi mekanik opsi A"),
            ("Event Kampus", f"{eid}-CH-A-LOG", f"Narasi Hasil [A] ({eid})", "Catatan hasil di buku log aksi", ca.get("outcomeNarrative", ca.get("text", "")), "", "Draft", "Refleksi hasil pilihan A"),
            ("Event Kampus", f"{eid}-CH-B-TITLE", f"Pilihan [B] ({eid})", "Judul tombol pilihan B", cb.get("text", ""), "", "Draft", "Keputusan opsi B"),
            ("Event Kampus", f"{eid}-CH-B-EFFECT", f"Dampak Pilihan [B] ({eid})", "Stat & dampak pengerjaan opsi B", f"Energi: {cb.get('energy', 0)}, Joy: {cb.get('joy', 0)}, Stres: {cb.get('stress', 0)}, Paham: {cb.get('understanding', 0)}, Progres: {cb.get('progress', 0)}", "", "Draft", "Konsekuensi mekanik opsi B"),
            ("Event Kampus", f"{eid}-CH-B-LOG", f"Narasi Hasil [B] ({eid})", "Catatan hasil di buku log aksi", cb.get("outcomeNarrative", cb.get("text", "")), "", "Draft", "Refleksi hasil pilihan B"),
        ])
    append_section_row(ws_evt, "12 Skenario Dilema Event Kampus & Dampak Pilihan (EVT_01 s/d EVT_12)")
    for i, row in enumerate(evt_rows, start=1):
        append_data_row(ws_evt, i, row)
    sheet_counts["08_EVENT_KAMPUS"] = len(evt_rows)

    # -------------------------------------------------------------
    # SHEET 9: 09_KONDISI_BUFF_DEBUFF
    # -------------------------------------------------------------
    ws_kondisi = wb.create_sheet("09_KONDISI_BUFF_DEBUFF")
    format_sheet_headers(ws_kondisi, "Kondisi Aktif (Buff, Debuff & Status Kunci)")
    kondisi_rows = []
    for k in kondisi_json:
        kname = k.get("name") or "Kondisi"
        ktype = k.get("type") or "Mekanik"
        kondisi_rows.extend([
            ("Status Effect", f"COND-{kname}", f"Kondisi: {kname}", f"Tipe: {ktype}", kname, "", "Draft", f"Tipe status: {ktype}"),
            ("Status Effect", f"COND-{kname}-EFFECT", f"Dampak Stat: {kname}", "Pengaruh terhadap mekanisme game", k.get("effect", ""), "", "Draft", "Mekanik formula"),
            ("Status Effect", f"COND-{kname}-DESC", f"Deskripsi Tooltip: {kname}", "Tooltip baki kondisi pemain", k.get("description", ""), "", "Draft", "Penjelasan in-game"),
        ])
    code_conditions = [
        ("Status Effect", "COND-theZone", "The Zone (Flow State)", "Buff konsentrasi tinggi", "The Zone: Fokus tinggi: +4 Progres & konsumsi Energi berkurang 1 pt per aksi.", "", "Draft", "Buff fokus"),
        ("Status Effect", "COND-adrenalineRush", "Adrenaline Rush", "Buff kepepet malam", "Adrenaline Rush: Malam: Progres 2x lipat & kebal kantuk (Pagi: Stres +4, Energi = 1).", "", "Draft", "Buff mepet deadline"),
        ("Status Effect", "COND-calmNoon", "Calm Noon", "Buff ketenangan siang", "Calm Noon: Siang: -5 Stres & +2 Joy, +6 Progres ke 2 tugas acak saat Malam.", "", "Draft", "Buff istirahat siang"),
        ("Status Effect", "COND-chronicBurnout", "Burnout Kronis", "Debuff stres ekstrem", "Burnout Kronis: Beban mental ekstrem: Batas maksimal Energi terkunci di 5 poin.", "", "Draft", "Debuff energi"),
        ("Status Effect", "COND-sleepDebt", "Sleep Debt", "Debuff begadang", "Sleep Debt: Kurang tidur: Energi pagi terpotong -2 poin.", "", "Draft", "Debuff kurang tidur"),
        ("Status Effect", "COND-taskFreeze", "Task Freeze", "Debuff kelumpuhan tugas", "Task Freeze: Stres tinggi: Tidak dapat memainkan teknik dengan biaya Energi > 5.", "", "Draft", "Debuff panik"),
        ("Status Effect", "COND-in_a_mood", "In A Mood (Nirmala)", "Buff pas suasana hati", "In A Mood: Suasana hati pas: Bonus +15% Progres dan +15% Pemahaman pada babak ini.", "", "Draft", "Buff inspirasi"),
        ("Status Effect", "COND-highStress", "High Stress Penalty", "Penalti stres >= 8", "Stres Tinggi (>=8): Pengali progres terpotong menjadi 0.85x dan risiko 25% nilai turun 1 grade saat kumpul.", "", "Draft", "Ambang stres"),
        ("Status Effect", "COND-mentalBurden", "Beban Mental Overload", "Penalti beban mental > 6", "Beban Mental (>6 pt): Akumulasi tugas aktif membebani pikiran; biaya energi kartu membengkak +1 pt.", "", "Draft", "Ambang beban"),
        ("Status Effect", "COND-clutchSubmit", "The 85% Clutch Rule", "Mekanik kelulusan darurat TA", "The 85% Clutch: Khusus Skripsi yang mencapai progres >= 85%, pemain dapat menyerahkannya darurat (nilai turun 1 grade).", "", "Draft", "Penyelamat darurat"),
    ]
    kondisi_rows.extend(code_conditions)
    append_section_row(ws_kondisi, "Status Buff, Debuff & Efek Mental Karakter")
    for i, row in enumerate(kondisi_rows, start=1):
        append_data_row(ws_kondisi, i, row)
    sheet_counts["09_KONDISI_BUFF_DEBUFF"] = len(kondisi_rows)

    # -------------------------------------------------------------
    # SHEET 10: 10_HUD_MEJA_BELAJAR
    # -------------------------------------------------------------
    ws_hud = wb.create_sheet("10_HUD_MEJA_BELAJAR")
    format_sheet_headers(ws_hud, "HUD Inti Meja Belajar, Pinned Tasks & Kontrol (PG-03)")
    hud_rows = [
        ("HUD Meja Belajar", "HUD-WATERMARK-DAY", "Watermark Hari", "Latar belakang tengah layar", "HARI {cycle}/16", "", "Draft", "Kalender semester"),
        ("HUD Meja Belajar", "HUD-WATERMARK-PHASE", "Watermark Babak", "Latar belakang tengah layar", "{phase.toUpperCase()} (PAGI / SIANG / SORE / MALAM)", "", "Draft", "Waktu babak"),
        ("HUD Meja Belajar", "HUD-WATERMARK-CH", "Watermark Chapter", "Latar belakang tengah layar", "CHAPTER {chapter}", "", "Draft", "Tingkat chapter"),
        ("HUD Meja Belajar", "HUD-STAT-ENERGY", "Gauge Bar Energi", "Pojok kanan atas HUD", "Energi: {val}/10 pt (Stamina memainkan kartu & masuk kuliah)", "", "Draft", "Vitalitas aksi"),
        ("HUD Meja Belajar", "HUD-STAT-JOY", "Gauge Bar Joy", "Pojok kanan atas HUD", "Joy: {val}/10 pt (Motivasi & Semangat Belajar; >7 Confidence Boost, 0 DO)", "", "Draft", "Vitalitas moral"),
        ("HUD Meja Belajar", "HUD-STAT-STRESS", "Gauge Bar Stres", "Pojok kanan atas HUD", "Stres: {val}/10 pt (Tekanan mental; >=8 penalti 0.85x, 10 Burnout DO)", "", "Draft", "Vitalitas tekanan"),
        ("HUD Meja Belajar", "HUD-STAT-BURDEN", "Gauge Bar Beban", "Pojok kanan atas HUD", "Beban: {val}/6 pt (Akumulasi tugas aktif; >6 membengkakkan energi)", "", "Draft", "Beban kognitif"),
        ("HUD Meja Belajar", "HUD-PIN-EMPTY", "Slot Pin Kosong", "Meja belajar slot 1-3 yang belum diisi", "+ PIN TUGAS [{slotIdx}] · PILIH DARI DOSSIER [TAB]", "", "Draft", "Slot sematan tugas"),
        ("HUD Meja Belajar", "HUD-PIN-ACTIVE-BADGE", "Badge Tugas Aktif", "Label strip emas di atas kartu pin", "TARGET AKTIF", "", "Draft", "Fokus kartu belajar"),
        ("HUD Meja Belajar", "HUD-PIN-CLUTCH-BADGE", "Badge Siap Clutch", "Label tugas skripsi >= 85%", "CLUTCH", "", "Draft", "Tanda siap kumpul darurat"),
        ("HUD Meja Belajar", "HUD-PIN-DONE-BADGE", "Badge Siap Kumpul", "Label tugas progres 100%", "SELESAI", "", "Draft", "Tanda tugas rampung"),
        ("HUD Meja Belajar", "HUD-PIN-BTN-TURNIN", "Tombol Kumpul Cepat", "Tombol hijau di kartu meja", "KUMPULKAN", "", "Draft", "CTA serahkan tugas"),
        ("HUD Meja Belajar", "HUD-PIN-REMAINING", "Countdown Batas Babak", "Pojok kanan kartu tugas meja", "⏱ {rem} babak tersisa", "", "Draft", "Peringatan tenggat"),
        ("HUD Meja Belajar", "HUD-PIN-BAR-UNDERSTANDING", "Bar Pemahaman Matkul", "Bar atas kartu meja", "Paham {course}: {val}/{req} pt ({percent}%)", "", "Draft", "Objektif pengetahuan matkul"),
        ("HUD Meja Belajar", "HUD-PIN-BAR-PROGRESS", "Bar Progres Pengerjaan", "Bar bawah kartu meja", "Progres Tugas: {val}/{target} ({percent}%)", "", "Draft", "Objektif fisik tugas"),
        ("HUD Meja Belajar", "HUD-DOSSIER-LAUNCHER", "Tombol Cepat Dossier", "Kanan slot pin meja belajar", "DOSSIER", "", "Draft", "Shortcut TAB"),
        ("HUD Meja Belajar", "HUD-INSPECTOR-HEADER", "Header Detail Kartu", "Pojok kanan bawah saat kartu dipilih", "{card.id} · {card.rarity.toUpperCase()} · Babak {card.timeRequirement}", "", "Draft", "Identitas kartu"),
        ("HUD Meja Belajar", "HUD-INSPECTOR-LOCK", "Status Kunci Kartu", "Label status di kotak detail", "TERKUNCI DI MEJA (Siap Dieksekusi)", "", "Draft", "Status terpilih"),
        ("HUD Meja Belajar", "HUD-INSPECTOR-FORMULA", "Petunjuk Rumus Progres", "Tooltip di kotak detail kartu", "Rumus: Progres Dasar × (1 + Pemahaman/100) × Pengali Stres", "", "Draft", "Kalkulasi progres tugas"),
        ("HUD Meja Belajar", "HUD-REROLL-TITLE", "Tombol Reroll Tangan", "Tombol bulat kiri bawah meja", "Reroll", "", "Draft", "Kocok ulang kartu"),
        ("HUD Meja Belajar", "HUD-REROLL-QUOTA", "Kuota Reroll Harian", "Di bawah tombol reroll", "{rerollsLeft}/2 Kuota", "", "Draft", "Reset tiap pagi"),
        ("HUD Meja Belajar", "HUD-EXEC-PENDING-TITLE", "Tombol Eksekusi (Belum Pilih)", "Status tombol tengah sebelum memilih", "PILIH AKSI DULU", "", "Draft", "Proteksi anti-skip"),
        ("HUD Meja Belajar", "HUD-EXEC-PENDING-SUB", "Subtitle Eksekusi Belum Pilih", "Di tombol tengah", "PILIH KARTU / ISTIRAHAT", "", "Draft", "Instruksi memilih aksi"),
        ("HUD Meja Belajar", "HUD-EXEC-SELECTED-TITLE", "Tombol Eksekusi (Terpilih)", "Status tombol tengah setelah memilih", "AKSI TERPILIH", "", "Draft", "Tombol siap tekan"),
        ("HUD Meja Belajar", "HUD-EXEC-SELECTED-SUB", "Subtitle Eksekusi Terpilih", "Menampilkan nama kartu/rehat", "{selectedCard.name.toUpperCase()} / ISTIRAHAT CEPAT", "", "Draft", "Konfirmasi aksi"),
        ("HUD Meja Belajar", "HUD-EXEC-EMERGENCY-TITLE", "Tombol Eksekusi (Darurat)", "Status jika energi 0 & rehat habis", "TIDAK ADA AKSI TERSEDIA", "", "Draft", "Kondisi darurat"),
        ("HUD Meja Belajar", "HUD-EXEC-EMERGENCY-SUB", "Subtitle Eksekusi Darurat", "Opsi skip darurat", "LEWATI BABAK INI", "", "Draft", "Penyelamat softlock"),
        ("HUD Meja Belajar", "HUD-BTN-REST-TITLE", "Tombol Rehat Cepat", "Tombol bulat kanan bawah meja", "Istirahat", "", "Draft", "Aksi rehat instan"),
        ("HUD Meja Belajar", "HUD-BTN-CANCEL", "Tombol Batal Pilih", "Di bawah tombol eksekusi", "Batal Pilih (Esc)", "", "Draft", "Batalkan pilihan kartu"),
        ("HUD Meja Belajar", "HUD-DOCK-DOSSIER", "Side Dock: Dossier", "Tombol panel dock kanan", "DOSSIER [TAB]", "", "Draft", "Buka transkrip"),
        ("HUD Meja Belajar", "HUD-DOCK-DECK", "Side Dock: Deck", "Tombol panel dock kanan", "DECK [D]", "", "Draft", "Buka dek"),
        ("HUD Meja Belajar", "HUD-DOCK-LOG", "Side Dock: Log", "Tombol panel dock kanan", "LOG [L]", "", "Draft", "Buka catatan"),
        ("HUD Meja Belajar", "HUD-DOCK-HELP", "Side Dock: Bantuan", "Tombol panel dock kanan", "BANTUAN [H]", "", "Draft", "Buka tur bantuan"),
        ("HUD Meja Belajar", "HUD-DOCK-PAUSE", "Side Dock: Jeda", "Tombol panel dock kanan", "JEDA [ESC]", "", "Draft", "Buka pause"),
        ("HUD Meja Belajar", "HUD-ALERT-SKS", "Banner Peringatan SKS", "Banner merah darurat di atas meja", "🚨 KARTU DARURAT AKTIF: SISTEM KEBUT SEMALAM (SKS)", "", "Draft", "Peringatan darurat TEK_24"),
    ]
    append_section_row(ws_hud, "Seluruh Copywriting Antarmuka Meja Belajar HUD (PG-03)")
    for i, row in enumerate(hud_rows, start=1):
        append_data_row(ws_hud, i, row)
    sheet_counts["10_HUD_MEJA_BELAJAR"] = len(hud_rows)

    # -------------------------------------------------------------
    # SHEET 11: 11_DOSSIER_AKADEMIK
    # -------------------------------------------------------------
    ws_dossier = wb.create_sheet("11_DOSSIER_AKADEMIK")
    format_sheet_headers(ws_dossier, "Dossier Akademik, Nilai Matkul & Manajemen Pin (PG-04)")
    dossier_rows = [
        ("Dossier Akademik", "DOS-TITLE", "Header Dossier", "Bagian atas sliding drawer", "DOSSIER AKADEMIK MAHASISWA", "", "Draft", "Judul panel PG-04"),
        ("Dossier Akademik", "DOS-CHAR-LABEL", "Sub-identitas Mahasiswa", "Di bawah header dossier", "{charInfo.name} · {charInfo.faculty} ({charInfo.major})", "", "Draft", "Profil pemilik dossier"),
        ("Dossier Akademik", "DOS-COURSES-HEADER", "Header Mata Kuliah", "Bagian atas ringkasan matkul", "MATA KULIAH ({count}) · PROGRES PEMAHAMAN", "", "Draft", "Daftar mata kuliah semester"),
        ("Dossier Akademik", "DOS-COURSES-SUB", "Label Target Nilai", "Pojok kanan header matkul", "Target Nilai Akhir", "", "Draft", "Standar nilai"),
        ("Dossier Akademik", "DOS-COURSE-STUDI-MANDIRI", "Label Matkul Mandiri", "Matkul tanpa tugas aktif", "Studi Mandiri (Interpolasi SKS)", "", "Draft", "Mekanik interpolasi SKS"),
        ("Dossier Akademik", "DOS-TASKS-HEADER", "Header Daftar Tugas", "Pemisah bagian bawah dossier", "DAFTAR TUGAS ({activeCount} Aktif)", "", "Draft", "Daftar seluruh tugas"),
        ("Dossier Akademik", "DOS-BURDEN-CHIP", "Chip Beban Mental", "Indikator beban di kanan header tugas", "Beban: {val}/6 pt {overloadText}", "", "Draft", "Beban kognitif aktif"),
        ("Dossier Akademik", "DOS-FILTER-ALL", "Filter Skala: Semua", "Pilihan filter tugas", "Semua Skala", "", "Draft", "Filter tampilan"),
        ("Dossier Akademik", "DOS-FILTER-KECIL", "Filter Skala: Kecil", "Pilihan filter tugas", "Kecil", "", "Draft", "Filter tampilan"),
        ("Dossier Akademik", "DOS-FILTER-SEDANG", "Filter Skala: Sedang", "Pilihan filter tugas", "Sedang", "", "Draft", "Filter tampilan"),
        ("Dossier Akademik", "DOS-FILTER-BESAR", "Filter Skala: Besar", "Pilihan filter tugas", "Besar", "", "Draft", "Filter tampilan"),
        ("Dossier Akademik", "DOS-FILTER-TA", "Filter Skala: Tugas Akhir", "Pilihan filter tugas", "Tugas Akhir", "", "Draft", "Filter tampilan"),
        ("Dossier Akademik", "DOS-TASK-EMPTY-TITLE", "Pesan Belum Ada Tugas", "Tampilan saat belum ada tugas turun", "Belum Ada Tugas Diterima", "", "Draft", "Placeholder daftar"),
        ("Dossier Akademik", "DOS-TASK-EMPTY-DESC", "Keterangan Tugas Kosong", "Penjelasan tugas kosong", "Tugas diberikan secara acak oleh dosen pengampu di awal cycle perkuliahan atau setelah tugas sebelumnya selesai dikumpulkan.", "", "Draft", "Alur kedatangan tugas"),
        ("Dossier Akademik", "DOS-TASK-BTN-PIN", "Tombol Sematkan Tugas", "Aksi memasang tugas ke meja", "+ PIN KE MEJA", "", "Draft", "Sematkan ke 3 slot meja"),
        ("Dossier Akademik", "DOS-TASK-BTN-UNPIN", "Tombol Copot Sematan", "Aksi melepas tugas dari meja", "LEPAS PIN", "", "Draft", "Copot dari slot meja"),
        ("Dossier Akademik", "DOS-TASK-BTN-TURNIN", "Tombol Kumpulkan Tugas", "Aksi menyerahkan tugas 100%", "KUMPULKAN TUGAS", "", "Draft", "Submit tugas tuntas"),
        ("Dossier Akademik", "DOS-TASK-BTN-CLUTCH", "Tombol 85% Clutch", "Aksi darurat skripsi >= 85%", "85% CLUTCH KUMPUL", "", "Draft", "Submit darurat skripsi"),
        ("Dossier Akademik", "DOS-FOOTER-NOTE", "Catatan Kaki Dossier", "Bagian paling bawah panel", "Klik kartu tugas untuk target babak · Gunakan [PIN KE MEJA] untuk pasang ke HUD meja belajar", "", "Draft", "Instruksi bantuan"),
        ("Modal Pin Penuh", "PIN-SWAP-HEADER", "Header Slot Penuh", "Muncul saat pin ke-4 dilakukan", "SLOT PIN MEJA NUGAS PENUH (3/3)", "", "Draft", "Batas maksimal 3 tugas"),
        ("Modal Pin Penuh", "PIN-SWAP-SUB", "Instruksi Ganti Slot", "Di bawah header slot penuh", "Pilih Slot yang Ingin Digantikan", "", "Draft", "Pemilihan slot tukar"),
        ("Modal Target Selector", "TARGET-SEL-HEADER", "Header Pemilih Target", "Muncul jika kartu dimainkan tanpa target", "TARGET MEJA NUGAS · Pilih Tugas Fokus Pengerjaan", "", "Draft", "Panduan memilih target"),
        ("Modal Target Selector", "TARGET-SEL-DESC", "Deskripsi Pemilih Target", "Di bawah header target selector", "Tentukan tugas aktif yang menjadi sasaran efek kartu teknik belajar pada babak ini.", "", "Draft", "Instruksi target kartu"),
    ]
    append_section_row(ws_dossier, "Dossier Akademik & Panel Tugas Mahasiswa (PG-04)")
    for i, row in enumerate(dossier_rows, start=1):
        append_data_row(ws_dossier, i, row)
    sheet_counts["11_DOSSIER_AKADEMIK"] = len(dossier_rows)

    # -------------------------------------------------------------
    # SHEET 12: 12_TUTORIAL_LENGKAP
    # -------------------------------------------------------------
    ws_tut = wb.create_sheet("12_TUTORIAL_LENGKAP")
    format_sheet_headers(ws_tut, "Panduan Tutorial: Pilihan, 25-Tur, 7-Praktik & Buku Pedoman")
    tut_rows = [
        # Choice Modal
        ("Pilihan Format Tutorial", "TUT-CHOICE-BADGE", "Badge Header", "Modal pilihan metode belajar", "PANDUAN AKADEMIK · Mahasiswa Baru", "", "Draft", "Header format panduan"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-TITLE", "Judul Modal", "Modal pilihan metode belajar", "PILIH FORMAT PANDUAN", "", "Draft", "Instruksi utama"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-SUB", "Subtitle Modal", "Di bawah judul modal", "Tentukan metode belajar yang paling nyaman sebelum memulai semester", "", "Draft", "Pilihan fleksibel"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-OPT-A-TITLE", "Opsi [A] Quick Guide", "Kartu manual baca", "QUICK GUIDE · Buku Pedoman & Mekanik Akademik", "", "Draft", "Format dokumen baca"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-OPT-A-DESC", "Deskripsi Opsi [A]", "Penjelasan isi manual", "Baca pedoman teks lengkap, rincian 4 bar vitalitas mahasiswa, aturan absensi kuliah, hingga hierarki 10 ending kelulusan.", "", "Draft", "Rincian isi pedoman"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-OPT-B-TITLE", "Opsi [B] Interaktif", "Kartu praktik langsung", "TUTORIAL INTERAKTIF LENGKAP · Tur Langsung 22 Elemen & Pop-up + Simulasi Praktik", "", "Draft", "Format praktik mandiri"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-OPT-B-DESC", "Deskripsi Opsi [B]", "Penjelasan tur interaktif", "Tur interaktif menyeluruh yang langsung menunjuk setiap elemen UI, membuka pop-up Karakter, Dossier & Pin Tugas, Simulasi Kuliah, membedah Kotak Detail Kartu, hingga rumus & standar lulus.", "", "Draft", "Simulasi langsung"),
        ("Pilihan Format Tutorial", "TUT-CHOICE-HINT", "Footer Batal Tutorial", "Bagian bawah modal", "💡 Kamu dapat melewati tutorial sewaktu-waktu di dalam game. Tekan [ESC] untuk batal", "", "Draft", "Kemudahan pemain"),

        # 25 Interactive Steps from GameplayHelpTour.ts
        ("25-Langkah Tur UI", "TOUR-STEP-01", "1. Identitas Karakter & Tombol Info (i)", "#tutorial-char-crest", "Menampilkan mahasiswa yang kamu perankan beserta jurusan dan Chapter aktif. Klik foto profil atau ikon (i) kapan saja untuk membuka pop-up berkas karakter lengkap!", "", "Draft", "Pengenalan karakter"),
        ("25-Langkah Tur UI", "TOUR-STEP-02", "2. Pop-up Karakter: Trait & Jadwal Skripsi", "#tutorial-char-modal-card", "Di pop-up ini kamu wajib mencermati 3 info kunci: (1) Trait Positif (keunggulan pasif karaktermu), (2) Trait Negatif (pantangan khusus), dan (3) Kemunculan Skripsi (hari turunnya Tugas Akhir agar kamu siap mencicil pemahaman lebih awal).", "", "Draft", "Pop-up karakter"),
        ("25-Langkah Tur UI", "TOUR-STEP-03", "3. Baki Kondisi Aktif (Buff & Debuff)", "#tutorial-condition-tray", "Lihat ikon 'The Zone' di baki ini! Arahkan kursor ke ikon tersebut untuk melihat rincian efeknya (+4 Progres pengerjaan tugas dan hemat 1 Energi). Status penalti seperti Sleep Debt juga muncul di sini.", "", "Draft", "Baki status"),
        ("25-Langkah Tur UI", "TOUR-STEP-04", "4. Stat Dasar 1/3: Energi (0–10)", "#tutorial-stat-energy", "Bahan bakar utama untuk memainkan Kartu Teknik belajar dan menghadiri kuliah (-3). Energi otomatis pulih +3 setiap pagi (atau pulih penuh 10 jika malamnya memakai kartu Tidur), atau dapat diisi kapan saja lewat tombol Istirahat Cepat (+3 Energi).", "", "Draft", "Vitalitas energi"),
        ("25-Langkah Tur UI", "TOUR-STEP-05", "5. Stat Dasar 2/3: Joy (0–10) & Confidence Boost", "#tutorial-stat-joy", "Mengukur semangat hidup mahasiswa. KAPAN HARUS TINGGI: Jika Joy > 7 saat kumpul tugas, aktif Confidence Boost (otomatis mengundi ulang 1x jika mendapat nilai terendah di rentang pemahamanmu). BAHAYA: Jika Joy = 0 selama 4 babak beruntun, kamu langsung Game Over (Total Apathy / DO)!", "", "Draft", "Vitalitas joy"),
        ("25-Langkah Tur UI", "TOUR-STEP-06", "6. Stat Dasar 3/3: Stres (0–10) & Pengali Progres", "#tutorial-stat-stress", "Tekanan mental yang memengaruhi RUMUS PROGRES KARTU: Saat Stres 0–7 pengali normal (1.0x). Saat Stres >= 8 (High Stress), pengali progres terpotong jadi 0.85x + risiko 25% nilai turun 1 tingkat saat kumpul tugas! Saat Stres = 10, pengali anjlok jadi 0.65x, dan jika bertahan 3 babak beruntun langsung Game Over (Burnout Total)!", "", "Draft", "Vitalitas stres"),
        ("25-Langkah Tur UI", "TOUR-STEP-07", "7. Beban Mental (Batas Aman: Maks 6)", "#tutorial-stat-burden", "Dihitung otomatis dari tugas aktif yang belum selesai: Kecil = 1, Sedang = 2, Besar = 3, Skripsi = 4 (+1 jika tugas dianggurkan 0% selama >= 4 babak). Jika Beban > 6, biaya energi kartu membengkak! Jika Beban <= 5 saat ganti hari, Stres otomatis turun -1 (sebaliknya Beban >= 8 menambah +1 Stres).", "", "Draft", "Beban kognitif"),
        ("25-Langkah Tur UI", "TOUR-STEP-08", "8. Kalender 16 Hari, 4 Babak & Siklus Deck", "#tutorial-cycle-phase", "1 Semester = 16 Hari (Cycle) yang dibagi menjadi 4 Chapter. Tiap hari berjalan 4 babak: Pagi → Siang → Sore → Malam. Tiap Hari Genap (H-2, 4, 6...) kamu memilih 1 kartu baru (Draft), dan tiap Akhir Chapter (H-4, 8, 12) kamu bisa membakar 1 kartu lemah (Deck Thinning).", "", "Draft", "Waktu & siklus"),
        ("25-Langkah Tur UI", "TOUR-STEP-09", "9. Momen Kuliah Wajib: Hadir vs Bolos", "#tutorial-lecture-card", "Pada jam kuliah karaktermu, pop-up ini akan muncul! HADIRI KELAS (-3 Energi, -2 Joy, +1 Stres) langsung memberi +15 Poin Pemahaman matkul. BOLOS KULIAH memberi +2 Joy & hemat energi saat darurat deadline, TAPI toleransi bolos hanya 1x per semester — bolos ke-2 langsung Drop Out (END_09)!", "", "Draft", "Kuliah wajib"),
        ("25-Langkah Tur UI", "TOUR-STEP-10", "10. Meja Belajar (3 Slot Pin) & Tanda Tugas Aktif", "#tutorial-pin-slots", "Klik kartu tugas di meja untuk menjadikannya TARGET AKTIF. TANDA TUGAS AKTIF: (1) Border emas tebal, (2) Strip emas di atas kartu, dan (3) Badge [TARGET AKTIF]! Semua kartu teknik belajar yang kamu mainkan akan diarahkan ke tugas aktif ini. Tiap tugas punya 2 bar: BAR ATAS = Poin Pemahaman (Shared 0–120 pt), BAR BAWAH = Progres Pengerjaan (wajib 100%).", "", "Draft", "Meja nugas"),
        ("25-Langkah Tur UI", "TOUR-STEP-11", "11. Tombol Cepat Dossier & Slot Pin Kosong", "#tutorial-dossier-launcher", "Meja belajar menampung maksimal 3 tugas sematan (Pin). Untuk mengisi slot kosong (+ PIN TUGAS) atau melihat seluruh daftar mata kuliah dan tugasmu, klik tombol DOSSIER di kanan ini (Shortcut: [TAB]). Mari kita lihat isi Dossier!", "", "Draft", "Launcher dossier"),
        ("25-Langkah Tur UI", "TOUR-STEP-12", "12. Isi Dossier (1/2): Standar Nilai & Target IPK", "#tutorial-dossier-courses", "Bagian atas menampilkan seluruh mata kuliah, bobot SKS, dan Proyeksi Nilai berdasarkan Poin Pemahaman: 0–10 pt (E), 11–25 (D/C), 26–45 (C/B), 46–70 (B-/A-), 71–90 (B+/A), dan 91–120 pt (Peluang A 80%). SYARAT LULUS: Rata-rata IPK Akhir semester wajib minimal 2.00!", "", "Draft", "Standar IPK"),
        ("25-Langkah Tur UI", "TOUR-STEP-13", "13. Isi Dossier (2/2): Cara Pin, Kapan Pin & 85% Clutch", "#tutorial-dossier-tasks", "CARA PIN: Klik [+ PIN KE MEJA] untuk memasang tugas ke meja belajar, atau [LEPAS PIN] untuk mencopotnya. KAPAN HARUS PIN: Sematkan tugas yang sisa babaknya paling mendesak atau yang mata kuliahnya sudah tinggi pemahamannya! Khusus Skripsi (Tugas Akhir), tersedia tombol [85% CLUTCH KUMPUL] saat progres mencapai >= 85% untuk lulus darurat (nilai turun 1 tingkat).", "", "Draft", "Strategi pin tugas"),
        ("25-Langkah Tur UI", "TOUR-STEP-14", "14. Tangan Kartu Teknik Belajar (3 Kartu/Babak)", "#tutorial-hand-cards", "Setiap babak kamu menarik 3 kartu teknik dari Draw Pile. Kartu yang redup berarti energimu belum cukup atau syarat jam babaknya tidak sesuai. Saat kartu disorot atau diklik, Kotak Detail di kanan akan membedah isi kartu tersebut.", "", "Draft", "Tangan kartu"),
        ("25-Langkah Tur UI", "TOUR-STEP-15", "15. Kotak Detail Kartu (1/4): ID, Rarity & Syarat Jam", "#tutorial-inspector-header", "Baris paling atas menunjukkan kode ID kartu, tingkat Rarity (Sangat Rendah s/d Tinggi), serta Syarat Jam/Babak. Kartu berlabel 'Bebas' dapat dipakai kapan saja, sedangkan label 'Babak Pagi/Siang/Sore/Malam' hanya bisa dimainkan pada babak tersebut.", "", "Draft", "Anatomi kartu 1"),
        ("25-Langkah Tur UI", "TOUR-STEP-16", "16. Kotak Detail Kartu (2/4): Biaya & Dampak Vitalitas", "#tutorial-inspector-vitals", "Tiga kotak ini menunjukkan perubahan instan pada ENERGI, JOY, dan STRES saat kartu dieksekusi. Ketika kartu diklik, angka ini juga langsung menampilkan pratinjau naik/turun pada bar vitalitas di pojok kanan atas layar!", "", "Draft", "Anatomi kartu 2"),
        ("25-Langkah Tur UI", "TOUR-STEP-17", "17. Kotak Detail Kartu (3/4): Pemahaman vs Progres & Rumus", "#tutorial-inspector-output", "PEMAHAMAN (+pt) menambah pengetahuan permanen mata kuliah dari tugas yang sedang dipilih. PROGRES (+pt) adalah nilai dasar yang akan dikalikan Rumus Multiplier: [Progres Dasar × (1 + Pemahaman/100) × Pengali Stres] untuk mengisi bar progres tugas aktifmu!", "", "Draft", "Anatomi kartu 3"),
        ("25-Langkah Tur UI", "TOUR-STEP-18", "18. Kotak Detail Kartu (4/4): Efek Khusus & Status Kunci", "#tutorial-inspector-footer", "Menjelaskan EFEK KHUSUS kartu (seperti memberi Buff, bonus di jam tertentu, atau efek Exhaust 1x pakai pada Kartu Darurat SKS +35 Progres). Label paling bawah menunjukkan apakah kartu baru sekadar PRATINJAU atau sudah TERKUNCI DI MEJA siap dieksekusi.", "", "Draft", "Anatomi kartu 4"),
        ("25-Langkah Tur UI", "TOUR-STEP-19", "19. Tombol Reroll Tangan (Kuota 2x Sehari)", "#tutorial-reroll", "Mengocok ulang ke-3 kartu di tanganmu dan menarik 3 kartu pengganti dari deck. KAPAN DIPAKAI: Gunakan saat kartu di tangan terkunci syarat babak lain, terlalu boros energi, atau saat mencari kartu progres/pemahaman tertentu. Kuota kembali penuh 2x setiap Pagi.", "", "Draft", "Tombol reroll"),
        ("25-Langkah Tur UI", "TOUR-STEP-20", "20. Tombol Istirahat Cepat (Quick Rest)", "#tutorial-rest-button", "Aksi instan tanpa kartu untuk memulihkan +3 Energi dan menurunkan -2 Stres (plus memicu event istirahat acak). KAPAN DIPAKAI: Gunakan saat Energi menipis (<2) atau ketika Stres menyentuh 8+ agar pengali progresmu kembali ke 1.0x!", "", "Draft", "Tombol rehat"),
        ("25-Langkah Tur UI", "TOUR-STEP-21", "21. Tombol Eksekusi Utama (Proteksi Anti-Skip)", "#tutorial-execute-button", "Tombol untuk menjalankan giliranmu. Dilengkapi pengaman Anti-Skip: tombol terkunci redup (PILIH AKSI DULU) saat belum ada aksi dipilih, dan baru menyala (AKSI TERPILIH) setelah kamu mengklik kartu atau Istirahat Cepat.", "", "Draft", "Tombol eksekusi"),
        ("25-Langkah Tur UI", "TOUR-STEP-22", "22. Tombol Side Dock: DOSSIER [TAB]", "#tutorial-dock-dossier", "Membuka transkrip nilai akademik lengkap, memeriksa poin pemahaman seluruh mata kuliah, serta menyematkan (Pin) atau melepas tugas di meja belajar.", "", "Draft", "Dock dossier"),
        ("25-Langkah Tur UI", "TOUR-STEP-23", "23. Tombol Side Dock: DECK [D]", "#tutorial-dock-deck", "Membuka Deck Tracker untuk memantau kartu yang tersisa di Draw Pile, Discard Pile, kartu Exhaust (terbakar), serta Katalog Referensi Teknik Belajar dunia nyata.", "", "Draft", "Dock deck"),
        ("25-Langkah Tur UI", "TOUR-STEP-24", "24. Tombol Side Dock: LOG [L]", "#tutorial-dock-log", "Membuka buku catatan riwayat aksi babak demi babak, termasuk hasil latihan, dampak istirahat, dan event kampus yang telah dilalui.", "", "Draft", "Dock log"),
        ("25-Langkah Tur UI", "TOUR-STEP-25", "25. Tombol Side Dock: BANTUAN [H] & JEDA [ESC]", "#tutorial-dock-help", "Tombol BANTUAN [H] dapat ditekan kapan saja di tengah game jika kamu lupa fungsi tombol di layar. Tombol JEDA [ESC] untuk membuka pengaturan suara & ambience atau jeda bermain.", "", "Draft", "Dock help & pause"),

        # 7 Guided Sandbox Steps from TutorialGuide.tsx
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-1", "Praktik 1/7: Sematkan Tugas ke Meja", "#tutorial-empty-pin-slot-2", "Meja belajarmu memiliki 3 slot tugas, dan slot ke-3 masih kosong! Klik slot [+ PIN TUGAS] atau buka DOSSIER [TAB] untuk memilih tugas TSK-0103. (Tips: Meja dapat menampung maksimal 3 tugas aktif sekaligus)", "", "Draft", "Praktik pin tugas"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-2", "Praktik 2/7: Aktifkan Tugas sebagai Target", "#tutorial-task-card-TSK-0101", "TANDA TUGAS AKTIF: (1) Border emas tebal, (2) Strip emas di atas kartu, dan (3) Badge [TARGET AKTIF]! Klik kartu Review Jurnal (TSK-0101) di meja untuk memastikannya terpilih sebagai target belajar.", "", "Draft", "Praktik target aktif"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-3", "Praktik 3/7: Reroll Kartu Tangan", "#tutorial-reroll", "Jika kartu di tanganmu kurang cocok atau biaya energinya berat, kamu punya kuota 2x Reroll per cycle! Klik tombol Reroll [R] sekarang. (Tips: Kuota 2x Reroll di-reset kembali setiap awal Pagi)", "", "Draft", "Praktik kocok kartu"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-4", "Praktik 4/7: Pilih Rehat Cepat", "#tutorial-rest-button", "Aksi instan tanpa kartu: memulihkan +3 Energi dan -2 Stres. Klik tombol Rehat Cepat di sebelah tombol eksekusi! (Tips: Rehat memulihkan +3 Energi dan membuang -2 Stres)", "", "Draft", "Praktik pilih rehat"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-5", "Praktik 4/7: Eksekusi Rehat Mahasiswa", "#tutorial-execute-button", "Tombol tengah kini berubah menjadi REHAT MAHASISWA! Klik untuk mengeksekusi rehat dan melihat pop-up hasil istirahatmu.", "", "Draft", "Praktik eksekusi rehat"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-6", "Praktik 5/7: Pop-up Hasil Rehat Mahasiswa", "#tutorial-rest-outcome-card", "Inilah pop-up hasil rehat! Setiap rehat memulihkan vitalitas sekaligus memicu event istirahat ringan khas mahasiswa. Klik pop-up ini (atau tekan ESC) untuk menutupnya.", "", "Draft", "Praktik pop-up rehat"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-7", "Praktik 6/7: Pilih Kartu Pomodoro", "#tutorial-card-TEK_01", "Sekarang saatnya mengerjakan tugas! Klik kartu Pomodoro Technique (TEK_01) di tanganmu (-1 Energi, +3 Progres Dasar) untuk menguncinya di meja belajar.", "", "Draft", "Praktik pilih kartu"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-8", "Praktik 6/7: Eksekusi Kartu (AKSI TERPILIH)", "#tutorial-execute-button", "Klik tombol eksekusi yang kini menyala untuk menerapkan Pomodoro ke tugas Review Jurnal Media Massa dan menuntaskan progresnya hingga 100%!", "", "Draft", "Praktik eksekusi kartu"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-9", "Praktik 7/7: Kumpulkan Tugas 100%!", "#tutorial-turnin-button", "Tugas Review Jurnal telah mencapai progres 100%! Klik tombol 'Kumpulkan Sekarang' pada pop-up notifikasi di pojok kanan atas untuk menyerahkannya ke dosen.", "", "Draft", "Praktik submit tugas"),
        ("7-Tahap Simulasi Praktik", "PRACTICE-STEP-10", "Praktik 7/7: Kunci Pemahaman & Nilai", "#tutorial-confirm-turnin", "Saat dikumpulkan, poin pemahaman mata kuliah saat ini akan dikunci untuk penentuan Nilai Huruf (A–E) dan beban mental tugas ini langsung terangkat dari pundakmu. Klik 'Kumpulkan Tugas'!", "", "Draft", "Kunci nilai huruf"),

        # Completion Modal 4 Win Standards from TutorialCompletionModal.tsx
        ("Kelulusan Tutorial", "TUT-WIN-HEADER", "Header 4 Kunci Sukses", "Puncak kelulusan tutorial", "4 KUNCI SUKSES LULUS SEMESTER", "", "Draft", "Ringkasan pedoman kelulusan"),
        ("Kelulusan Tutorial", "TUT-WIN-BOX-1", "Kunci 1: Rumus Progres Tugas", "Kotak ringkasan 1", "Rumus: Progres Kartu × Pemahaman × Pengali Stres. • Paham Matkul: Melipatgandakan progres s/d 2.0x. • Jaga Stres < 8: Agar progres tidak kena penalti (turun ke 0.85x). • Jaga Joy > 7: Bonus undi ulang jika nilai ujian terendah.", "", "Draft", "Rumus progres"),
        ("Kelulusan Tutorial", "TUT-WIN-BOX-2", "Kunci 2: Standar Nilai & IPK", "Kotak ringkasan 2", "Standar Nilai: 90+ pt (NILAI A), 46–90 pt (NILAI B), 26–45 pt (NILAI C). Syarat Minimal Kelulusan: IPK Akhir >= 2.00.", "", "Draft", "Syarat IPK"),
        ("Kelulusan Tutorial", "TUT-WIN-BOX-3", "Kunci 3: Syarat Menang (Victory)", "Kotak ringkasan 3", "Bertahan 16 Hari + Skripsi Selesai + IPK >= 2.00. • Tier S: Skripsi 100%, IPK >= 3.51, Joy >= 7, Stres <= 4. • The 85% Clutch: Boleh kumpul Skripsi darurat di progres 85%.", "", "Draft", "Kondisi menang"),
        ("Kelulusan Tutorial", "TUT-WIN-BOX-4", "Kunci 4: Pantangan Drop Out", "Kotak ringkasan 4", "⚠ Bolos Kuliah Maksimal 1x! Bolos ke-2 kali = Langsung DO. ⚠ Hindari Stres 10 (3 babak) atau Joy 0 (4 babak).", "", "Draft", "Kondisi kalah"),
        ("Kelulusan Tutorial", "TUT-WIN-BTN-MENU", "Tombol Menu Utama", "Kiri bawah modal kelulusan", "KEMBALI KE MENU UTAMA", "", "Draft", "Kembali ke menu"),
        ("Kelulusan Tutorial", "TUT-WIN-BTN-PLAY", "Tombol Mulai Semester", "Kanan bawah modal kelulusan", "MULAI SEMESTER BARU ▶", "", "Draft", "Langsung main"),
    ]
    append_section_row(ws_tut, "Seluruh Copywriting Modul Panduan & Tutorial (Lengkap)")
    for i, row in enumerate(tut_rows, start=1):
        append_data_row(ws_tut, i, row)
    sheet_counts["12_TUTORIAL_LENGKAP"] = len(tut_rows)

    # -------------------------------------------------------------
    # SHEET 13: 13_ENDING_RAPOR_MAPS15
    # -------------------------------------------------------------
    ws_end = wb.create_sheet("13_ENDING_RAPOR_MAPS15")
    format_sheet_headers(ws_end, "10 Ending Game, KHS Resmi & Cermin Regulasi MAPS-15 (PG-11)")
    ending_rows = []
    for ed in ending_json:
        eid = ed.get("id")
        etitle = ed.get("title")
        reqs = f"TA: {ed.get('finalProjectReq', '-')}, IPK: {ed.get('gpaReq', '-')}, Joy: {ed.get('joyReq', '-')}, Stres: {ed.get('stressReq', '-')}, Khusus: {ed.get('specialReq', '-')}"
        ending_rows.extend([
            ("Ending Master", f"{eid}-TITLE", f"Judul Ending ({eid})", "Header layar klimaks ending", etitle, "", "Draft", f"Kategori: {ed.get('category')}, Tier: {ed.get('tierRank')}"),
            ("Ending Master", f"{eid}-COND", f"Syarat Capaian ({eid})", "Kondisi pemicu ending", reqs, "", "Draft", "Syarat logika ending"),
            ("Ending Master", f"{eid}-EPILOGUE", f"Kilas Balik / Epilog ({eid})", "Narasi utama epilog ending", ed.get("epilogue", ""), "", "Draft", "Cerita akhir semester"),
            ("Ending Master", f"{eid}-REFLECT", f"Refleksi Semester ({eid})", "Pesan evaluasi diri mahasiswa", ed.get("reflection", ""), "", "Draft", "Refleksi capaian"),
        ])
    append_section_row(ws_end, "10 Ending Mahasiswa (END_01 s/d END_10 Master)")
    for i, row in enumerate(ending_rows, start=1):
        append_data_row(ws_end, i, row)

    stage_rows = [
        # Stage 1 Climax
        ("Ending Sinematik", "END-STG1-BANNER", "Banner Kelulusan", "Header baris atas Stage 1", "SEMESTER LULUS | EPILOG KELULUSAN AKHIR MAHASISWA (atau SEMESTER GUGUR)", "", "Draft", "Status akhir run"),
        ("Ending Sinematik", "END-STG1-BTN-REPORT", "Tombol Buka Rapor", "CTA utama Stage 1 menuju Stage 2", "BUKA RAPOR AKADEMIK & REFLEKSI ➔", "", "Draft", "Transisi ke rapor"),
        # Stage 2 Transcript
        ("Rapor KHS Resmi", "KHS-TITLE", "Header Kartu Hasil Studi", "Kolom kiri Stage 2", "KARTU HASIL STUDI (KHS) RESMI · Jadwal-In University of Arts & Tech", "", "Draft", "Identitas transkrip"),
        ("Rapor KHS Resmi", "KHS-GPA-LABEL", "Label Indeks Prestasi", "Kotak skor KHS", "INDEKS PRESTASI KUMULATIF: {finalGpa.toFixed(2)} / 4.00", "", "Draft", "Nilai IPK akhir"),
        ("Rapor KHS Resmi", "KHS-SCORE-LABEL", "Label Skor Akademik", "Kotak skor KHS", "TOTAL SKOR AKADEMIK: {finalScore} pts", "", "Draft", "Skor kumulatif"),
        ("Rapor KHS Resmi", "KHS-FOOTER-NOTE", "Catatan Kaki KHS", "Bawah kolom KHS", "*Penilaian mengacu pada rata-rata hasil tugas per mata kuliah dan interpolasi rentang performa akademik untuk mata kuliah studi mandiri.", "", "Draft", "Legalitas penilaian"),
        ("Rapor KHS Resmi", "KHS-TASK-STATUS-HEADER", "Header Status Tugas & TA", "Kolom kanan Stage 2", "STATUS KETUNTASAN TUGAS & SKRIPSI ({completedCount}/{totalCount} Tuntas)", "", "Draft", "Berkas penugasan"),
        ("Rapor KHS Resmi", "KHS-TASK-RATIO", "Ringkasan Kinerja Tugas", "Bawah kolom status tugas", "Rasio Ketuntasan: {percent}% · Status Tugas Akhir: {statusTA}", "", "Draft", "Evaluasi skripsi & tugas"),
        # Stage 2 MAPS-15 Reflection
        ("Cermin MAPS-15", "MAPS-HEADER", "Header Cermin Regulasi", "Header kolom kiri refleksi", "CERMIN REGULASI DIRI · EVALUASI PERILAKU · Refleksi Gaya Belajar & Pola Kebiasaan", "", "Draft", "Evaluasi psikologis"),
        ("Cermin MAPS-15", "MAPS-INDEX", "Indeks Regulasi Diri", "Badge skor kumulatif", "INDEKS REGULASI: {score} / 100", "", "Draft", "Skor metakognitif"),
        ("Cermin MAPS-15", "MAPS-DIM-1-TITLE", "Dimensi 1: Inisiasi Tugas", "Kartu dimensi 1", "1. Inisiasi Tugas (Anti-Penundaan) · Strategi Inisiasi & Memulai Tugas", "", "Draft", "Core procrastination"),
        ("Cermin MAPS-15", "MAPS-DIM-2-TITLE", "Dimensi 2: Manajemen Waktu", "Kartu dimensi 2", "2. Manajemen Waktu & Beban · Alokasi Waktu & Pengendalian Beban", "", "Draft", "Time management"),
        ("Cermin MAPS-15", "MAPS-DIM-3-TITLE", "Dimensi 3: Ketahanan Fokus", "Kartu dimensi 3", "3. Ketahanan Fokus & Perisai Distraksi · Konsistensi Fokus & Perisai Distraksi", "", "Draft", "Work disconnection"),
        ("Cermin MAPS-15", "MAPS-TELEMETRY-TITLE", "Header Telemetri Latensi", "Panel telemetri kecepatan keputusan", "TELEMETRI KECEPATAN KEPUTUSAN & RASIO AKSI ({tempoLabel})", "", "Draft", "Kecepatan kognitif"),
        # 4 Procrastination Archetypes
        ("Arketipe Prokrastinasi", "ARCH-STRATEGIC-TITLE", "Arketipe: Strategic", "Gaya belajar optimal", "Arsitek Akademik Strategis (Self-Regulated) · Regulasi Diri Optimal · Tempo Terencana", "", "Draft", "Arketipe mandiri"),
        ("Arketipe Prokrastinasi", "ARCH-STRATEGIC-ROOT", "Akar Psikologis Strategic", "Penyebab perilaku", "Akar: Efikasi Diri Tinggi & Pengendalian Metakognitif Mandiri", "", "Draft", "Landasan psikologis"),
        ("Arketipe Prokrastinasi", "ARCH-STRATEGIC-FACTS", "Kekuatan & Blind Spot", "Fakta perilaku", "Kekuatan: Menjaga ritme inisiasi dini & kendalikan beban. Blind Spot: Perfeksionisme berlebih saat Tugas Akhir.", "", "Draft", "Evaluasi kebiasaan"),
        ("Arketipe Prokrastinasi", "ARCH-STRATEGIC-PROMPT", "Diskusi Refleksi Strategic", "Pertanyaan panduan", "Refleksi diri: Strategi pembagian kartu dan pengaturan energi apa yang paling krusial membuat ritme belajarmu tetap seimbang semester ini?", "", "Draft", "Pemicu diskusi kelas"),

        ("Arketipe Prokrastinasi", "ARCH-HESITANT-TITLE", "Arketipe: Hesitant", "Gaya penunda awal", "Penunda Inisiasi (The Hesitant Starter) · Fokus Refleksi: Inisiasi Tugas", "", "Draft", "Kecemasan memulai"),
        ("Arketipe Prokrastinasi", "ARCH-HESITANT-ROOT", "Akar Psikologis Hesitant", "Penyebab perilaku", "Akar: Kecemasan Memulai & Keengganan Langkah Pertama", "", "Draft", "Landasan psikologis"),
        ("Arketipe Prokrastinasi", "ARCH-HESITANT-FACTS", "Kekuatan & Blind Spot", "Fakta perilaku", "Kekuatan: Mampu mengejar saat langkah pertama terlewati. Blind Spot: Tugas dibiarkan mengendap di 0% terlalu lama.", "", "Draft", "Evaluasi kebiasaan"),
        ("Arketipe Prokrastinasi", "ARCH-HESITANT-PROMPT", "Diskusi Refleksi Hesitant", "Pertanyaan panduan", "Refleksi diri: Mengapa banyak tugas baru yang dibiarkan 0% di awal? Buka [Galeri Kartu] di Menu Utama dan temukan kartu yang memberi keuntungan khusus saat progres tugas masih di bawah 10%–20%!", "", "Draft", "Pemicu diskusi kelas"),

        ("Arketipe Prokrastinasi", "ARCH-DEADLINER-TITLE", "Arketipe: Deadliner", "Gaya pejuang tenggat", "Pejuang Tenggat Panik (The Panic Deadliner) · Fokus Refleksi: Manajemen Waktu", "", "Draft", "Adrenaline rush addict"),
        ("Arketipe Prokrastinasi", "ARCH-DEADLINER-ROOT", "Akar Psikologis Deadliner", "Penyebab perilaku", "Akar: Bias Perencanaan & Tergoda Menunda ke Detik Terakhir", "", "Draft", "Landasan psikologis"),
        ("Arketipe Prokrastinasi", "ARCH-DEADLINER-FACTS", "Kekuatan & Blind Spot", "Fakta perilaku", "Kekuatan: Daya dobrak tinggi di saat genting (Adrenaline Rush). Blind Spot: Menumpuk beban mental berlebih hingga Overload malam.", "", "Draft", "Evaluasi kebiasaan"),
        ("Arketipe Prokrastinasi", "ARCH-DEADLINER-PROMPT", "Diskusi Refleksi Deadliner", "Pertanyaan panduan", "Refleksi diri: Bagaimana pola beban mentalmu saat mendekati batas tenggat waktu? Temukan teknik di katalog yang membantu memecah tugas atau menyusun prioritas sebelum malam tiba!", "", "Draft", "Pemicu diskusi kelas"),

        ("Arketipe Prokrastinasi", "ARCH-SWAPPER-TITLE", "Arketipe: Swapper", "Gaya pelompat fokus", "Pelompat Fokus Impulsif (The Distracted Swapper) · Fokus Refleksi: Konsistensi Fokus", "", "Draft", "Residu perhatian"),
        ("Arketipe Prokrastinasi", "ARCH-SWAPPER-ROOT", "Akar Psikologis Swapper", "Penyebab perilaku", "Akar: Residu Perhatian & Mudah Tergoda Pengalihan Fokus", "", "Draft", "Landasan psikologis"),
        ("Arketipe Prokrastinasi", "ARCH-SWAPPER-FACTS", "Kekuatan & Blind Spot", "Fakta perilaku", "Kekuatan: Responsif & cepat beradaptasi mencoba teknik baru. Blind Spot: Sering berpindah target sebelum tuntas & mudah tergoda jalan pintas.", "", "Draft", "Evaluasi kebiasaan"),
        ("Arketipe Prokrastinasi", "ARCH-SWAPPER-PROMPT", "Diskusi Refleksi Swapper", "Pertanyaan panduan", "Refleksi diri: Apa yang paling sering memecah konsentrasimu di tengah jalan? Cari tahu teknik komitmen dan perisai fokus di katalog untuk menahan godaan distraksi kampus!", "", "Draft", "Pemicu diskusi kelas"),

        ("Kode Telemetri", "TELEM-COPY-BTN", "Tombol Salin Kode", "Bawah kanan panel refleksi", "SALIN KODE EVALUASI (atau KODE EVALUASI TERSALIN!)", "", "Draft", "Ekspor kode rapor"),
        ("Kode Telemetri", "TELEM-LOG-BTN", "Tombol Buka Rekaman", "Bawah kanan panel refleksi", "BUKA REKAMAN 64 BABAK", "", "Draft", "Buka audit trail babak"),
    ]
    append_section_row(ws_end, "Rapor Akademik KHS & Evaluasi Regulasi Diri MAPS-15 (Stage 2)")
    start_no = len(ending_rows) + 1
    for i, row in enumerate(stage_rows, start=start_no):
        append_data_row(ws_end, i, row)
    sheet_counts["13_ENDING_RAPOR_MAPS15"] = len(ending_rows) + len(stage_rows)

    # -------------------------------------------------------------
    # SHEET 14: 14_SISTEM_MODAL_LOG
    # -------------------------------------------------------------
    ws_sys = wb.create_sheet("14_SISTEM_MODAL_LOG")
    format_sheet_headers(ws_sys, "Menu Jeda, Pengaturan Audio, Arsip Permainan & Log Aksi")
    sys_rows = [
        # Pause Menu
        ("Menu Jeda", "PAUSE-TITLE", "Judul Menu Jeda", "Layar jeda saat tekan ESC", "PERMAINAN DIJEDA · MENU JEDA", "", "Draft", "Judul pause"),
        ("Menu Jeda", "PAUSE-DESC", "Keterangan Jeda", "Di bawah judul menu jeda", "Tekan ESC atau pilih opsi di bawah untuk melanjutkan.", "", "Draft", "Panduan keyboard"),
        ("Menu Jeda", "PAUSE-BTN-RESUME", "Tombol Lanjutkan", "Opsi pertama menu jeda", "LANJUTKAN PERMAINAN", "", "Draft", "Kembali ke game"),
        ("Menu Jeda", "PAUSE-BTN-AUDIO", "Tombol Pengaturan Suara", "Opsi kedua menu jeda", "PENGATURAN SUARA", "", "Draft", "Buka audio modal"),
        ("Menu Jeda", "PAUSE-BTN-TUTORIAL", "Tombol Panduan Mekanik", "Opsi ketiga menu jeda", "PANDUAN MEKANIK", "", "Draft", "Buka manual modal"),
        ("Menu Jeda", "PAUSE-BTN-SURRENDER", "Tombol Menyerah", "Opsi keempat menu jeda", "MENYERAH & AKHIRI RUN (DO)", "", "Draft", "Pemicu Game Over paksa"),
        ("Menu Jeda", "PAUSE-BTN-QUIT", "Tombol Keluar Menu", "Opsi kelima menu jeda", "KELUAR KE MENU UTAMA", "", "Draft", "Simpan & keluar"),

        # Audio Settings
        ("Pengaturan Suara", "AUDIO-TITLE", "Header Pengaturan", "Modal audio & suasana", "PENGATURAN SUARA & SUASANA", "", "Draft", "Judul PG-09"),
        ("Pengaturan Suara", "AUDIO-VOL-MASTER", "Volume Master", "Slider volume keseluruhan", "VOLUME MASTER: {val}%", "", "Draft", "Master audio"),
        ("Pengaturan Suara", "AUDIO-VOL-BGM", "Volume Musik Latar", "Slider BGM", "MUSIK LATAR (BGM): {val}%", "", "Draft", "Musik latar"),
        ("Pengaturan Suara", "AUDIO-VOL-SFX", "Volume Efek Suara", "Slider SFX", "EFEK SUARA (SFX): {val}%", "", "Draft", "Efek kartu & tombol"),
        ("Pengaturan Suara", "AUDIO-PRESET-LABEL", "Preset Suasana Belajar", "Pilihan suasana audio latar", "SUASANA BELAJAR (AMBIENCE)", "", "Draft", "Pilihan atmosfer kos/kampus"),
        ("Pengaturan Suara", "AUDIO-PRESET-1", "Preset 1: Lo-Fi", "Pilihan preset ambience", "Lo-Fi Cozy Study", "", "Draft", "Belajar tenang"),
        ("Pengaturan Suara", "AUDIO-PRESET-2", "Preset 2: Kafe", "Pilihan preset ambience", "Kafe Kampus Ramai", "", "Draft", "Suasana kafe"),
        ("Pengaturan Suara", "AUDIO-PRESET-3", "Preset 3: Hujan", "Pilihan preset ambience", "Hujan & Perpustakaan", "", "Draft", "Suasana hujan rintik"),
        ("Pengaturan Suara", "AUDIO-PRESET-4", "Preset 4: Malam", "Pilihan preset ambience", "Hening Malam Kamar Kos", "", "Draft", "Suasana malam kosan"),
        ("Pengaturan Suara", "AUDIO-DUCKING-LABEL", "Focus Ducking", "Fitur peredam audio saat fokus", "FOCUS DUCKING: Redam BGM otomatis saat fokus berpikir mengeksekusi kartu teknik", "", "Draft", "Fitur adaptif audio"),

        # Turn In Modal
        ("Modal Kumpul Tugas", "TURNIN-TITLE-READY", "Header Kumpul Tuntas", "Muncul saat konfirmasi tugas selesai", "Konfirmasi Pengumpulan Tugas", "", "Draft", "Submit tugas 100%"),
        ("Modal Kumpul Tugas", "TURNIN-TITLE-CLUTCH", "Header Kumpul Clutch", "Muncul saat konfirmasi skripsi 85%", "Konfirmasi 85% Clutch Pengumpulan Skripsi", "", "Draft", "Submit darurat TA"),
        ("Modal Kumpul Tugas", "TURNIN-TITLE-INVALID", "Header Kumpul Dini / Belum", "Muncul jika dipaksa kumpul belum beres", "Peringatan: Kumpulkan Belum Selesai?", "", "Draft", "Peringatan gugur"),
        ("Modal Kumpul Tugas", "TURNIN-BTN-CONFIRM", "Tombol Serahkan Tugas", "Tombol konfirmasi di modal", "KUMPULKAN SEKARANG", "", "Draft", "Eksekusi submit"),

        # Task Ready Popup
        ("Notifikasi Tugas Siap", "READY-POPUP-TITLE", "Notifikasi Tugas Siap", "Popup mengambang pojok kanan atas", "TUGAS SIAP DIKUMPULKAN · {isClutch ? '★ 85% Clutch' : '✓ Target Selesai'}", "", "Draft", "Popup otomatis"),
        ("Notifikasi Tugas Siap", "READY-POPUP-BTN", "Tombol Kumpul Instan", "Tombol di popup", "KUMPULKAN SEKARANG ({secondsLeft}s)", "", "Draft", "CTA cepat"),

        # Task Arrival Modal
        ("Notifikasi Tugas Masuk", "ARRIVAL-TITLE", "Header Tugas Diberikan Dosen", "Muncul saat ada tugas baru tiba", "TUGAS BARU DIBERIKAN DOSEN · SKALA {task.scale}", "", "Draft", "Pemberitahuan tugas"),
        ("Arrival Notification", "ARRIVAL-DESC", "Keterangan Tugas Masuk", "Di bawah spesifikasi tugas", "Tugas baru otomatis dimasukkan ke dalam daftar tugas aktif semestermu.", "", "Draft", "Info alur"),
        ("Arrival Notification", "ARRIVAL-BTN", "Tombol Terima Tugas", "Tombol tutup notifikasi", "TERIMA PENUGASAN DOSEN", "", "Draft", "CTA terima"),

        # Card Draft Modal
        ("Draft Kartu Siklus", "DRAFT-TITLE", "Header Draft Kartu", "Muncul tiap hari genap (H-2, 4, 6...)", "EVALUASI SIKLUS GENAP · DRAFT KARTU · PILIH 1 TEKNIK BELAJAR BARU", "", "Draft", "Drafting kartu"),
        ("Draft Kartu Siklus", "DRAFT-DESC", "Keterangan Draft Kartu", "Di bawah judul draft", "Perkuat rotasi deck teknikmu untuk menghadapi babak-babak mendatang.", "", "Draft", "Penguatan deck"),
        ("Draft Kartu Siklus", "DRAFT-SKIP-BTN", "Tombol Lewati Draft", "Tombol bawah opsi kartu", "LEWATI (TIDAK MENGAMBIL KARTU)", "", "Draft", "Opsi skip kartu"),

        # Deck Thinning Modal
        ("Deck Thinning Modal", "THINNING-TITLE", "Header Thinning Kartu", "Muncul akhir chapter (H-4, 8, 12)", "TRANSISI CHAPTER · DECK THINNING · BUANG 1 KARTU DARI DECK (MAKSIMAL 1X PER CHAPTER)", "", "Draft", "Bakar kartu"),
        ("Deck Thinning Modal", "THINNING-DESC", "Keterangan Thinning", "Di bawah judul thinning", "Pilih 1 kartu terlemah yang ingin kamu buang permanen dari deck agar rotasi kartu teknikmu semakin tajam.", "", "Draft", "Optimalisasi deck"),
        ("Deck Thinning Modal", "THINNING-SKIP-BTN", "Tombol Lewati Thinning", "Tombol bawah pilihan", "SIMPAN SELURUH KARTU (LEWATI THINNING)", "", "Draft", "Opsi skip thinning"),

        # Action Log Templates
        ("Buku Log Aksi", "LOG-CARD-TEMPLATE", "Log Mainkan Kartu", "Catatan riwayat aksi kartu", "Mainkan: {tek.name} · Menerapkan {tek.name} pada tugas {taskName} (+{prog} Progres, +{und} Paham)", "", "Draft", "Audit trail kartu"),
        ("Buku Log Aksi", "LOG-REST-TEMPLATE", "Log Istirahat", "Catatan riwayat aksi istirahat", "Istirahat: {rest.name} · {rest.description} (+{energy} Energi, {joy} Joy, {stress} Stres)", "", "Draft", "Audit trail rehat"),
        ("Buku Log Aksi", "LOG-LECTURE-ATTEND", "Log Hadir Kuliah", "Catatan riwayat hadir kelas", "Hadir Kuliah: {course} · Hadir perkuliahan tatap muka (+15 Paham, -3 Energi, -2 Joy, +1 Stres)", "", "Draft", "Audit trail kuliah"),
        ("Buku Log Aksi", "LOG-LECTURE-SKIP", "Log Bolos Kuliah", "Catatan riwayat bolos kelas", "Bolos Kuliah: {course} · Membolos sesi kuliah ({absenceCount}/1 batas toleransi, +2 Joy)", "", "Draft", "Audit trail bolos"),
        ("Buku Log Aksi", "LOG-NIGHT-TEMPLATE", "Log Ganti Hari (Malam)", "Catatan transisi malam ke pagi", "Transisi Hari: Hari {cycle} ➔ Hari {nextCycle} · Pemulihan stamina tidur malam & evaluasi beban harian.", "", "Draft", "Audit trail malam"),
        ("Buku Log Aksi", "LOG-EVENT-TEMPLATE", "Log Event Kampus", "Catatan dilema kampus", "Event Kampus: {eventTitle} · Pilihan: '{choiceText}'", "", "Draft", "Audit trail event"),
    ]
    append_section_row(ws_sys, "Menu Jeda, Audio, Modal Sistem, Notifikasi & Format Log Aksi")
    for i, row in enumerate(sys_rows, start=1):
        append_data_row(ws_sys, i, row)
    sheet_counts["14_SISTEM_MODAL_LOG"] = len(sys_rows)

    # -------------------------------------------------------------
    # SHEET 15: 15_GLOSARIUM_MEKANIK
    # -------------------------------------------------------------
    ws_glos = wb.create_sheet("15_GLOSARIUM_MEKANIK")
    format_sheet_headers(ws_glos, "Glosarium Istilah & Definisi Konstitusi Game")
    glos_rows = [
        ("Glosarium", "GLOS-CYCLE", "Cycle (Hari)", "Satuan waktu kalender game", "1 Semester = 16 Cycle. 1 Cycle terdiri dari 4 Phase (Pagi, Siang, Sore, Malam). Reset status harian & kuota reroll.", "", "Draft", "Struktur waktu"),
        ("Glosarium", "GLOS-PHASE", "Phase (Babak)", "Unit aksi terkecil game", "4 Babak per hari: Pagi, Siang, Sore, Malam. Pemain memainkan 1 kartu teknik atau mengambil 1 aksi rehat per babak.", "", "Draft", "Unit turn"),
        ("Glosarium", "GLOS-CHAPTER", "Chapter", "Fase besar semester", "Dibagi menjadi 4 Chapter (tiap chapter = 4 Cycle / 16 Babak). Chapter 1 Prolog, Chapter 2 Midterm, Chapter 3 Penugasan Berat, Chapter 4 Skripsi.", "", "Draft", "Progres semester"),
        ("Glosarium", "GLOS-ENERGY", "Energi (0–10)", "Bahan bakar vitalitas", "Stamina aksi untuk memainkan kartu teknik dan masuk kuliah. Pulih +3 tiap pagi (atau 10 jika tidur malam) dan +3 lewat istirahat cepat.", "", "Draft", "Sumber daya utama"),
        ("Glosarium", "GLOS-JOY", "Joy (0–10)", "Semangat belajar & moral", "Semangat hidup mahasiswa. Joy > 7 memicu Confidence Boost (reroll otomatis nilai terendah). Joy = 0 selama 4 babak = Game Over (Apathy DO / END_08).", "", "Draft", "Penjaga motivasi"),
        ("Glosarium", "GLOS-STRESS", "Stres (0–10)", "Tekanan mental & pengali", "Tekanan akademik. Stres >= 8 memotong progres jadi 0.85x. Stres = 10 memotong progres jadi 0.65x dan jika bertahan 3 babak = Game Over (Burnout DO / END_07).", "", "Draft", "Pengali progres"),
        ("Glosarium", "GLOS-UNDERSTANDING", "Poin Pemahaman (0–120 pt)", "Pengetahuan permanen matkul", "Shared course pool. Bersifat permanen per mata kuliah. Melipatgandakan output progres kartu: [1 + Pemahaman/100] dan menjadi penentu Nilai Huruf A–E.", "", "Draft", "Pengali kuantitatif"),
        ("Glosarium", "GLOS-PROGRESS", "Progres Pengerjaan (0–100%)", "Kelengkapan tugas aktif", "Bar pengerjaan fisik tugas. Wajib mencapai 100% untuk dikumpulkan ke dosen (kecuali Skripsi yang memiliki The 85% Clutch Rule).", "", "Draft", "Target fisik tugas"),
        ("Glosarium", "GLOS-MENTAL-BURDEN", "Beban Mental (Maks Aman: 6)", "Beban kognitif tugas aktif", "Akumulasi tugas belum rampung: Kecil (+1), Sedang (+2), Besar (+3), Skripsi (+4). Jika > 6 pt, konsumsi energi kartu membengkak +1 pt.", "", "Draft", "Manajemen beban"),
        ("Glosarium", "GLOS-CONFIDENCE-BOOST", "Confidence Boost", "Mekanik bonus Joy tinggi", "Jika Joy > 7 saat tugas dikumpulkan, pemain otomatis mendapat 1x kesempatan mengundi ulang jika hasil nilai jatuh pada grade terendah.", "", "Draft", "Hadiah moral tinggi"),
        ("Glosarium", "GLOS-THE-85-RULE", "The 85% Clutch Rule", "Mekanik kelulusan darurat TA", "Khusus Tugas Akhir (Skripsi), pemain diizinkan menyerahkannya darurat jika progres telah mencapai minimal 85%, dengan penalti nilai turun 1 tingkat.", "", "Draft", "Penyelamat kelulusan"),
        ("Glosarium", "GLOS-ABSENCE-TOLERANCE", "Toleransi Bolos Kuliah", "Batas maksimal mangkir", "Toleransi bolos kuliah maksimal 1x per semester. Mangkir untuk kedua kalinya langsung memicu Drop Out permanen (END_09).", "", "Draft", "Disiplin akademik"),
        ("Glosarium", "GLOS-DRAFTING", "Drafting Kartu", "Pengambilan kartu baru", "Tiap Hari Genap (H-2, 4, 6, 8, 10, 12, 14, 16), pemain memilih 1 dari 3 opsi kartu teknik baru untuk memperkuat dek.", "", "Draft", "Deck expansion"),
        ("Glosarium", "GLOS-THINNING", "Deck Thinning", "Pembakaran kartu lemah", "Tiap Akhir Chapter (H-4, 8, 12), pemain dapat membakar/membuang 1 kartu terlemah dari dek agar rotasi kartu semakin efektif.", "", "Draft", "Deck trimming"),
        ("Glosarium", "GLOS-MAPS-15", "MAPS-15 Telemetry", "Instrumen psikometrika", "Multi-Attribute Procrastination Scale 15 Item: mengevaluasi Inisiasi Tugas, Manajemen Waktu, dan Ketahanan Fokus dari telemetri gaya bermain.", "", "Draft", "Psikometrika riset"),
    ]
    append_section_row(ws_glos, "Konstitusi Game: Glosarium Istilah & Hukum Desain Game")
    for i, row in enumerate(glos_rows, start=1):
        append_data_row(ws_glos, i, row)
    sheet_counts["15_GLOSARIUM_MEKANIK"] = len(glos_rows)

    # -------------------------------------------------------------
    # SHEET 0: 00_INDEX_DAN_PETUNJUK (Overview / Navigasi Master)
    # -------------------------------------------------------------
    ws_idx = wb.create_sheet("00_INDEX_DAN_PETUNJUK", 0)
    ws_idx.views.sheetView[0].showGridLines = True
    ws_idx.column_dimensions["A"].width = 6
    ws_idx.column_dimensions["B"].width = 28
    ws_idx.column_dimensions["C"].width = 38
    ws_idx.column_dimensions["D"].width = 16
    ws_idx.column_dimensions["E"].width = 50

    # Title
    ws_idx.merge_cells("A1:E1")
    tcell = ws_idx["A1"]
    tcell.value = "JADWAL-IN! — INVENTARIS MASTER SELURUH COPYWRITING IN-GAME"
    tcell.font = Font(name=FONT_FAMILY, size=15, bold=True, color="FAF6EE")
    tcell.fill = PatternFill(start_color="2A1810", end_color="2A1810", fill_type="solid")
    tcell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws_idx.row_dimensions[1].height = 42

    # Guide
    ws_idx.merge_cells("A2:E2")
    gcell = ws_idx["A2"]
    gcell.value = "Workbook ini merangkum 100% copywriting teks yang ditampilkan kepada pemain di dalam game Jadwal-In! untuk kebutuhan review, revisi bahasa, dan penyelarasan tone of voice."
    gcell.font = Font(name=FONT_FAMILY, size=10, italic=True, color="5C3D28")
    gcell.fill = PatternFill(start_color="F5EFE6", end_color="F5EFE6", fill_type="solid")
    gcell.alignment = Alignment(horizontal="left", vertical="center", indent=1)
    ws_idx.row_dimensions[2].height = 26

    # Headers for Index Table
    idx_headers = ["No", "Kode Tab Sheet", "Nama Modul & Deskripsi", "Jumlah Entri", "Cakupan Materi Copywriting"]
    ws_idx.row_dimensions[4].height = 28
    for col_i, h in enumerate(idx_headers, start=1):
        c = ws_idx.cell(row=4, column=col_i, value=h)
        c.font = header_font
        c.fill = header_fill
        c.alignment = Alignment(horizontal="center", vertical="center")
        c.border = thick_bottom

    tab_descriptions = [
        ("01_MAIN_MENU", "Main Menu & Navigasi Utama (PG-01)", sheet_counts.get("01_MAIN_MENU", 0), "Logo, tagline, tombol [01]-[05], badge KRS, stempel binder, tombol ending"),
        ("02_PILIH_KARAKTER", "Setup Pemilihan Mahasiswa (PG-02)", sheet_counts.get("02_PILIH_KARAKTER", 0), "Header setup, 6 KTM mahasiswa, biografi, trait positif/negatif, skripsi spawn, CTA"),
        ("03_KARTU_TEKNIK_35", "35 Kartu Teknik Belajar & Formula", sheet_counts.get("03_KARTU_TEKNIK_35", 0), "35 kartu TEK_01–35, nama, tipe, stat vitalitas, output pemahaman/progres, efek khusus"),
        ("04_TEKNIK_DUNIA_NYATA", "Grimoire Sains & Riset Nyata", sheet_counts.get("04_TEKNIK_DUNIA_NYATA", 0), "Teori ilmiah cara kerja otak, panduan eksekusi mahasiswa, referensi literatur & buku"),
        ("05_TUGAS_MAHASISWA", "Tugas Karakter & Standar Skala", sheet_counts.get("05_TUGAS_MAHASISWA", 0), "Daftar seluruh tugas TSK 6 karakter, target progres, target paham, batas waktu, skala tugas"),
        ("06_JADWAL_KULIAH", "Jadwal Kuliah & Dialog Kelas (PG-08)", sheet_counts.get("06_JADWAL_KULIAH", 0), "Pop-up kuliah wajib hadir vs bolos, peringatan DO (END_09), banner kuliah pasif, jadwal"),
        ("07_ISTIRAHAT_REHAT", "Aksi Istirahat & 10 Event Rehat", sheet_counts.get("07_ISTIRAHAT_REHAT", 0), "6 aksi rehat cepat, efek vitalitas, 10 event santai acak mahasiswa, notifikasi rehat"),
        ("08_EVENT_KAMPUS", "12 Dilema Event Kampus & Pilihan", sheet_counts.get("08_EVENT_KAMPUS", 0), "12 skenario event visual novel, narasi dilema, opsi pilihan A & B, konsekuensi stat"),
        ("09_KONDISI_BUFF_DEBUFF", "Status Buff, Debuff & Kondisi", sheet_counts.get("09_KONDISI_BUFF_DEBUFF", 0), "The Zone, Adrenaline Rush, Calm Noon, Sleep Debt, Task Freeze, Beban Overload, High Stress"),
        ("10_HUD_MEJA_BELAJAR", "HUD Meja Belajar & Kontrol (PG-03)", sheet_counts.get("10_HUD_MEJA_BELAJAR", 0), "Watermark babak/cycle, 4 bar vitalitas, 3 kartu pin meja, card inspector, reroll, eksekusi, dock"),
        ("11_DOSSIER_AKADEMIK", "Dossier Akademik Mahasiswa (PG-04)", sheet_counts.get("11_DOSSIER_AKADEMIK", 0), "KRS matkul, proyeksi nilai A–E, beban mental chip, filter skala tugas, pin/unpin, clutch"),
        ("12_TUTORIAL_LENGKAP", "Panduan Lengkap, Tur & Praktik", sheet_counts.get("12_TUTORIAL_LENGKAP", 0), "Pilihan panduan, 25 langkah tur UI Driver.js, 7 tahap simulasi praktik, 4 kunci sukses lulus"),
        ("13_ENDING_RAPOR_MAPS15", "10 Ending, Rapor KHS & MAPS-15", sheet_counts.get("13_ENDING_RAPOR_MAPS15", 0), "10 ending epilog & refleksi, KHS resmi, 3 dimensi MAPS-15, 4 arketipe prokrastinasi, telemetri"),
        ("14_SISTEM_MODAL_LOG", "Menu Jeda, Audio, Notifikasi & Log", sheet_counts.get("14_SISTEM_MODAL_LOG", 0), "Pause menu, audio settings modal, konfirmasi turn-in, popup siap kumpul, arrival, log template"),
        ("15_GLOSARIUM_MEKANIK", "Glosarium & Konstitusi Game", sheet_counts.get("15_GLOSARIUM_MEKANIK", 0), "Definisi konstitusi waktu, vitalitas, confidence boost, 85% clutch, formula kelulusan"),
    ]

    total_all_entries = 0
    for idx_num, (tab_code, tab_name, count, coverage) in enumerate(tab_descriptions, start=1):
        total_all_entries += count
        r_i = 4 + idx_num
        ws_idx.row_dimensions[r_i].height = 24
        ws_idx.cell(row=r_i, column=1, value=idx_num).alignment = align_center_nowrap
        ws_idx.cell(row=r_i, column=1).font = data_font
        ws_idx.cell(row=r_i, column=1).border = cell_border

        c2 = ws_idx.cell(row=r_i, column=2, value=tab_code)
        c2.font = code_font
        c2.border = cell_border

        c3 = ws_idx.cell(row=r_i, column=3, value=tab_name)
        c3.font = bold_data_font
        c3.border = cell_border

        c4 = ws_idx.cell(row=r_i, column=4, value=count)
        c4.font = bold_data_font
        c4.alignment = align_center_nowrap
        c4.border = cell_border

        c5 = ws_idx.cell(row=r_i, column=5, value=coverage)
        c5.font = data_font
        c5.border = cell_border

    # Total Row
    tot_row = 5 + len(tab_descriptions)
    ws_idx.merge_cells(start_row=tot_row, start_column=1, end_row=tot_row, end_column=3)
    c_tot_label = ws_idx.cell(row=tot_row, column=1, value="TOTAL KESELURUHAN ITEM COPYWRITING:")
    c_tot_label.font = Font(name=FONT_FAMILY, size=11, bold=True, color="3D2614")
    c_tot_label.alignment = Alignment(horizontal="right", vertical="center", indent=1)
    c_tot_label.fill = PatternFill(start_color="EADBCE", end_color="EADBCE", fill_type="solid")
    c_tot_label.border = thick_bottom

    c_tot_val = ws_idx.cell(row=tot_row, column=4, value=total_all_entries)
    c_tot_val.font = Font(name=FONT_FAMILY, size=12, bold=True, color="2D5A27")
    c_tot_val.alignment = align_center_nowrap
    c_tot_val.fill = PatternFill(start_color="E8F5E9", end_color="E8F5E9", fill_type="solid")
    c_tot_val.border = thick_bottom

    c_tot_desc = ws_idx.cell(row=tot_row, column=5, value="Seluruh elemen copywriting telah terinventarisasi 100% tanpa ada yang tertinggal.")
    c_tot_desc.font = Font(name=FONT_FAMILY, size=9.5, italic=True, color="3D2614")
    c_tot_desc.fill = PatternFill(start_color="EADBCE", end_color="EADBCE", fill_type="solid")
    c_tot_desc.border = thick_bottom
    ws_idx.row_dimensions[tot_row].height = 28

    # Panduan Penggunaan / Panduan Revisi untuk Pemain
    guide_start = tot_row + 2
    ws_idx.cell(row=guide_start, column=1, value="PETUNJUK REVISI COPYWRITING OLEH PENGEMBANG / PENULIS:").font = Font(name=FONT_FAMILY, size=11, bold=True, color="3D2614")
    ws_idx.merge_cells(start_row=guide_start, start_column=1, end_row=guide_start, end_column=5)

    instructions = [
        "1. Navigasi Antar-Sheet: Gunakan tab-tab di bawah untuk berpindah antar-modul (Main Menu, Karakter, Kartu Teknik, Event, Tutorial, Ending, dll).",
        "2. Menuliskan Usulan Revisi: Tuliskan kalimat revisi pada kolom 'Usulan Revisi Copywriter' (Kolom G) di samping teks asli.",
        "3. Memperbarui Status Revisi: Ubah kolom 'Status Revisi' (Kolom H) menjadi 'Sesuai' (jika sudah bagus), 'Perlu Revisi', atau 'Direvisi'.",
        "4. Menjaga Konsistensi Istilah: Pastikan tidak mengganti istilah kanonik (Energi, Joy, Stres, Pemahaman, Beban Mental, Cycle, Phase, Chapter).",
        "5. Gaya Bahasa & Tone of Voice: Pertahankan bahasa Indonesia santai khas mahasiswa, ringkas, padat, dan hindari kata klise generik AI.",
    ]
    for i, inst in enumerate(instructions, start=guide_start + 1):
        ws_idx.cell(row=i, column=2, value=inst).font = Font(name=FONT_FAMILY, size=9.5, color="5C3D28")
        ws_idx.merge_cells(start_row=i, start_column=2, end_row=i, end_column=5)
        ws_idx.row_dimensions[i].height = 20

    # Remove initial default sheet
    if "Sheet" in wb.sheetnames:
        wb.remove(wb["Sheet"])

    wb.save(OUTPUT_PATH)
    print(f"Master Copywriting Spreadsheet successfully created at: {OUTPUT_PATH}")
    print(f"Total sheets: {len(wb.sheetnames)}, Total entries: {total_all_entries}")

if __name__ == "__main__":
    build_workbook()
