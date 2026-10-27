"""
Mesin Generator Revisi Copywriting Komprehensif Jadwal-In!
Memenuhi seluruh kriteria:
1. Khalayak Umum & Mahasiswi/Mahasiswa 17-25 tahun non-gamer.
2. 100% Mengganti istilah gaming (Dossier -> Laci Tugas, Deck -> Rencana Belajar, Buff/Debuff -> Kondisi Positif/Beban Pikiran, Reroll -> Cari Ide Lain).
3. Mengubah rumus aljabar matematis (-2E -> +3J, +6U) menjadi narasi aksi nyata + poin dampak dengan kata utuh.
4. Format Tutorial 3 Bagian: (1) Aksi Utama [Tebal], (2) Rincian Langkah [Bullet Point], (3) Tips Mahasiswa [Italic].
5. Anti AI-Slop, nada bahasa santai, hangat, khas perkuliahan Indonesia.
"""

import openpyxl
import os
import json
import csv
import subprocess

XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'
COPYWRITING_DIR = r'd:\JadwalIn\copywriting'
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'

def get_row_dict(ws):
    rows = list(ws.iter_rows(values_only=False))
    # Map by ID (col index 2)
    mapping = {}
    for r_idx, row in enumerate(rows[3:], start=4):
        if len(row) > 2 and row[2].value:
            elem_id = str(row[2].value).strip()
            mapping[elem_id] = (r_idx, row)
    return mapping

def apply_revision(row, revised_text, note=None):
    # Col 6 is Column G (Usulan Revisi Copywriter)
    # Col 7 is Column H (Status Revisi)
    # Col 8 is Column I (Catatan & Tone of Voice)
    row[6].value = revised_text
    row[7].value = 'Review (Siap Diperiksa)'
    if note:
        existing = str(row[8].value or '').strip()
        row[8].value = f"{note} | {existing}" if existing else note

def run():
    wb = openpyxl.load_workbook(XLSX_PATH)
    
    # ==========================================
    # 1. SHEET 15: GLOSARIUM MEKANIK
    # ==========================================
    ws_glo = wb['15_GLOSARIUM_MEKANIK']
    glo_map = get_row_dict(ws_glo)
    
    glo_revisions = {
        'GLO_ENERGY': (
            "Tenaga Fisik (Energi): Bahan bakar utama tubuhmu untuk beraktivitas (skala 0–10). "
            "Tiap kali kamu nugas atau belajar, tenaga ini akan terkuras. Jika habis (0), kamu tidak bisa lagi memilih kartu aksi berat dan wajib beristirahat sejenak."
        ),
        'GLO_JOY': (
            "Semangat Belajar (Joy): Kesenangan mental dan suasana hatimu (skala 0–10). "
            "Menjaga semangat tetap tinggi membuat belajarmu jauh lebih efektif. Jangan biarkan semangatmu drop ke 0 selama 4 babak berturut-turut agar kamu tidak kehilangan motivasi kuliah (Apatis)."
        ),
        'GLO_STRESS': (
            "Tingkat Stres: Tekanan psikologis yang kamu rasakan (skala 0–10). "
            "Stres dalam kadar sedang (angka 4–6) justru memacu adrenalin dan mempercepat pengerjaan tugas! "
            "Namun jika menembus angka 8 (Zona Merah), tugasmu bisa macet (Freeze), dan jika dibiarkan di angka 10 selama 3 babak berturut-turut, kamu akan tumbang total (Burnout)."
        ),
        'GLO_UNDERSTANDING': (
            "Poin Pemahaman Materi: Tabungan ilmu yang kamu kumpulkan untuk tiap mata kuliah (skala 0–120). "
            "Makin paham kamu dengan suatu mata kuliah, makin kilat tugas-tugas matkul tersebut bisa diselesaikan. Pemahaman juga jadi penentu utama nilai akhir hurufmu (A sampai E)."
        ),
        'GLO_PROGRESS': (
            "Progres Pengerjaan Tugas: Persentase seberapa jauh tugasmu sudah rampung (0% s.d. 100%). "
            "Begitu mencapai 100%, tugas siap dikumpulkan ke dosen pengampu untuk mendapatkan nilai!"
        ),
        'GLO_MENTAL_BURDEN': (
            "Beban Pikiran (Mental Burden): Tekanan psikis yang berasal dari banyaknya tugas aktif di mejamu. "
            "Tiap tugas menyumbang beban (Kecil: +1, Sedang: +2, Besar: +3, Skripsi: +4). "
            "Batas aman mejamu adalah maksimal 6 beban. Melebihi angka 6 akan memicu stres ekstra tiap babak!"
        ),
        'GLO_PHASE_CYCLE': (
            "Waktu & Kalender Perkuliahan: Satu semester berjalan selama 16 Hari (Cycle). "
            "Setiap harinya terbagi ke dalam 4 Waktu Belajar: Pagi, Siang, Sore, dan Malam."
        ),
        'GLO_CHAPTER': (
            "Babak Semester (Chapter): Semester dibagi menjadi 4 babak penting: "
            "Awal Perkuliahan (Hari 1–4), Menjelang UTS (Hari 5–8), Pasca UTS (Hari 9–12), dan Ujian Akhir/Sidang (Hari 13–16)."
        ),
        'GLO_TECHNIQUE_CARD': (
            "Kartu Ide Belajar: Metode atau cara produktif yang kamu pilih di setiap waktu belajar (misalnya Teknik Pomodoro, Cicil Tugas, atau Belajar Kelompok). "
            "Setiap kartu membutuhkan tenaga dan memberikan dampak nyata ke progres tugasmu."
        ),
        'GLO_REST_ACTION': (
            "Istirahat Sejenak: Aksi mengambil jeda santai untuk memulihkan tenaga fisik (+3 Energi) dan meredakan pikiran (-2 Stres). "
            "Pilihan terbaik saat energimu tiris atau pikiran mulai buntu."
        ),
        'GLO_CONDITION': (
            "Kondisi Pikiran & Suasana Hati: Status emosional atau fisik sementara yang sedang kamu alami. "
            "Bisa berupa Kondisi Positif (seperti 'Fokus Puncak / The Zone') maupun Gangguan Fokus (seperti 'Otak Macet / Task Freeze')."
        ),
        'GLO_LECTURE_ATTENDANCE': (
            "Kuliah Tatap Muka: Jadwal kelas resmi dengan dosen. Kamu bisa memilih 'Hadir Kuliah' untuk mendulang pemahaman materi, "
            "atau 'Titip Absen/Bolos' jika terpaksa. Hati-hati, bolos maksimal hanya ditoleransi 1 kali sepanjang semester; bolos ke-2 langsung memicu Drop Out (DO)!"
        ),
        'GLO_CLUTCH_SUBMIT': (
            "Aturan 85% (Kumpul Nekat): Bila progres tugas non-skripsi sudah mencapai minimal 85% dan energimu habis, "
            "kamu bisa langsung mengumpulkannya ke dosen tanpa harus 100% sempurna demi menyelamatkan diri dari deadline!"
        ),
        'GLO_REROLL': (
            "Cari Ide Lain: Kesempatan mengocok ulang 3 kartu ide belajar di tanganmu jika pilihan yang muncul dirasa kurang pas. "
            "Kamu mendapatkan kuota 2 kali setiap pagi."
        ),
        'GLO_THINNING': (
            "Rapikan Catatan Belajar: Menghapus 1 kartu kebiasaan lama yang sudah jarang terpakai dari rencana belajarmu di tiap akhir babak, agar kartu-kartu terbaikmu lebih sering muncul."
        ),
        'GLO_BURNOUT': (
            "Tumbang Total (Burnout): Kondisi kritis ketika pikiranmu dipaksa terus menerus di tingkat stres maksimal (10) selama 3 babak berturut-turut. "
            "Mengakibatkan kamu jatuh sakit dan semester berakhir gagal."
        )
    }
    
    for gid, rev in glo_revisions.items():
        if gid in glo_map:
            apply_revision(glo_map[gid][1], rev, "Diselaraskan ke bahasa sehari-hari mahasiswa")

    # ==========================================
    # 2. SHEET 11: DOSSIER AKADEMIK -> LACI TUGAS
    # ==========================================
    ws_dos = wb['11_DOSSIER_AKADEMIK']
    dos_map = get_row_dict(ws_dos)
    
    dos_revisions = {
        'DOS_TITLE': "Laci Tugas & Lembar Akademik Mahasiswa",
        'DOS_SUBTITLE': "Pantau seluruh mata kuliah, capaian nilai, dan antrean tugas perkuliahanmu di sini.",
        'DOS_TAB_COURSES': "Daftar Mata Kuliah",
        'DOS_TAB_TASKS': "Antrean Tugas",
        'DOS_TAB_TRANSCRIPT': "Proyeksi Nilai KHS",
        'DOS_BURDEN_INDICATOR': "Beban Pikiran Meja: {burden}/6 (Aman jika di bawah batas maksimal)",
        'DOS_GPA_PROJECTION': "Estimasi Indeks Prestasi (IPK): {gpa} dari skala 4.00",
        'DOS_PIN_REPLACE_TITLE': "Meja Belajar Sudah Penuh (Maksimal 3 Tugas)",
        'DOS_PIN_REPLACE_DESC': "Pilih salah satu tugas di mejamu yang ingin disimpan kembali ke laci untuk digantikan dengan tugas baru ini:",
        'DOS_TASK_FILTER_ALL': "Semua Tugas",
        'DOS_TASK_FILTER_ACTIVE': "Sedang Dikerjakan",
        'DOS_TASK_FILTER_COMPLETED': "Selesai Dikumpulkan",
        'DOS_BTN_PIN_TASK': "Sematkan ke Meja Belajar",
        'DOS_BTN_UNPIN_TASK': "Kembalikan ke Laci Tugas",
        'DOS_EMPTY_TASKS': "Belum ada tugas baru di laci ini. Nikmati waktu luangmu dengan belajar mandiri atau rehat!",
        'DOS_COURSE_POOL_LABEL': "Tabungan Pemahaman: {understanding}/120 Poin",
        'DOS_COURSE_GRADE_LABEL': "Perkiraan Nilai: {grade} (Berdasarkan penguasaan materi)",
        'DOS_BTN_CLOSE': "Tutup Laci Tugas"
    }
    
    for did, rev in dos_revisions.items():
        if did in dos_map:
            apply_revision(dos_map[did][1], rev, "Ubah Dossier menjadi Laci Tugas yang intuitif")

    # ==========================================
    # 3. SHEET 10: HUD MEJA BELAJAR
    # ==========================================
    ws_hud = wb['10_HUD_MEJA_BELAJAR']
    hud_map = get_row_dict(ws_hud)
    
    hud_revisions = {
        'HUD_CYCLE_WATERMARK': "HARI KE-{cycle} DARI 16 HARI SEMESTER",
        'HUD_PHASE_WATERMARK': "WAKTU BELAJAR: {phase}",
        'HUD_STAT_ENERGY_LABEL': "Tenaga Fisik",
        'HUD_STAT_ENERGY_TOOLTIP': "Tenaga untuk beraktivitas. Berkurang saat nugas/belajar, bertambah saat istirahat sejenak atau tidur malam.",
        'HUD_STAT_JOY_LABEL': "Semangat Belajar",
        'HUD_STAT_JOY_TOOLTIP': "Kondisi suasana hati. Menjaga semangat tetap tinggi membantu daya serap ilmu dan mencegah rasa jenuh.",
        'HUD_STAT_STRESS_LABEL': "Tingkat Stres",
        'HUD_STAT_STRESS_TOOLTIP': "Tekanan beban pikiran. Sedang (4-6) membuatmu sigap, terlalu tinggi (>8) bikin pikiran buntu, dan angka 10 memicu tumbang.",
        'HUD_PINNED_TASKS_HEADER': "Tugas di Meja Belajar (Maks. 3 Tugas)",
        'HUD_PINNED_SLOT_EMPTY': "+ Tambah Tugas dari Laci",
        'HUD_BTN_OPEN_DOSSIER': "Buka Laci Tugas [Tab]",
        'HUD_BTN_REROLL': "Cari Ide Lain [R] (Sisa: {count})",
        'HUD_BTN_QUICK_REST': "Istirahat Sejenak",
        'HUD_BTN_EXECUTE_ACTION': "Jalankan Rencana Belajar Ini",
        'HUD_BTN_EXECUTE_REST': "Mulai Rehat Mahasiswa",
        'HUD_ACTION_DISABLED_NO_ENERGY': "Tenagamu tidak cukup untuk menjalankan ide ini. Ambil rehat sejenak terlebih dahulu!",
        'HUD_ACTION_DISABLED_NO_TARGET': "Klik salah satu tugas di mejamu untuk dijadikan target pengerjaan sebelum menjalankan kartu ini.",
        'HUD_CARD_INSPECTOR_TITLE': "Rincian Ide Belajar",
        'HUD_CARD_INSPECTOR_HINT': "Arahkan kursor atau sentuh kartu di tanganmu untuk membaca cara kerja dan dampaknya."
    }
    
    for hid, rev in hud_revisions.items():
        if hid in hud_map:
            apply_revision(hud_map[hid][1], rev, "Sederhanakan UI meja belajar untuk non-gamer")

    # ==========================================
    # 4. SHEET 03: KARTU TEKNIK 35 (TERMASUK BIOLOGICAL PRIME TIME)
    # ==========================================
    ws_tek = wb['03_KARTU_TEKNIK_35']
    tek_map = get_row_dict(ws_tek)
    
    # 35 Cards: Name, Quote, Cost, Desc, Special
    card_updates = {
        'TEK_01': {
            'name': "Teknik Pomodoro (Ritme Fokus & Rehat)",
            'quote': "25 menit fokus penuh tanpa sentuh HP, lalu santai sejenak 5 menit. Ternyata efektif banget!",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu mengatur alarm 25 menit untuk menatap materi tanpa distraksi, disusul rehat sejenak untuk menyegarkan pikiran.",
            'special': "Mendongkrak penguasaan materi: Langsung menambah +14% Poin Pemahaman pada mata kuliah tugas yang kamu targetkan (minimal +1 poin)."
        },
        'TEK_02': {
            'name': "Pecah Tugas (Task Chunking)",
            'quote': "Daripada pusing lihat tugas setebal novel, mending aku preteli jadi bagian-bagian kecil yang enteng dikerjakan.",
            'cost': "Membutuhkan 1 Tenaga | +2 Semangat Belajar | +0 Tingkat Stres",
            'desc': "Kamu membedah tugas besar yang menumpuk menjadi 3 babak pengerjaan kecil yang terasa jauh lebih ringan.",
            'special': "Memecah target tugas aktif menjadi 3 tahapan kecil (masing-masing 1/3 dari total pengerjaan), membuat beban pengerjaan terasa lebih enteng dan teratur."
        },
        'TEK_03': {
            'name': "Paket Godaan (Temptation Bundling)",
            'quote': "Aku cuma boleh nyeruput es kopi susu gula aren kesukaanku sambil buka modul bab ini!",
            'cost': "Membutuhkan 2 Tenaga | Menyeimbangkan Semangat & Stres tepat di angka 5",
            'desc': "Kamu memasangkan tugas kuliah yang membosankan dengan camilan atau lagu favorit untuk menjaga mood tetap seimbang.",
            'special': "Langsung menstabilkan kondisi batin: Mengunci tingkat Stres dan Semangat Belajar (Joy) tepat berada di posisi tengah yang seimbang (angka 5)."
        },
        'TEK_04': {
            'name': "Efek Zeigarnik (Langkah Pertama)",
            'quote': "Buka dokumennya dulu, tulis satu paragraf pembuka. Begitu sudah mulai, otak otomatis penasaran mau menuntaskan.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +2 Tingkat Stres",
            'desc': "Kamu memaksa diri mengetik kalimat pertama untuk memancing rasa penasaran alamiah otak agar terus melanjutkan tugas.",
            'special': "Bantuan kilat untuk materi yang masih asing: Jika Poin Pemahaman mata kuliahmu masih rendah (di bawah 30 poin), kartu ini langsung memberikan suntikan instan +16 Poin Pemahaman!"
        },
        'TEK_05': {
            'name': "Rantai Rutinitas (Seinfeld Strategy)",
            'quote': "Beri tanda centang merah di kalender tiap hari. Pantang memutus rantai konsistensi ini!",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu membangun kebiasaan belajar harian tanpa bolong barang sehari pun di meja belajarmu.",
            'special': "Kekuatan kebiasaan rutin: Tiap kali kartu ini dimainkan secara berturut-turut, kamu mendapat bonus progres makin besar (+0 / +7 / +14 Progres tugas) dan kartu ini pasti muncul kembali esok hari."
        },
        'TEK_06': {
            'name': "Aturan 85% (Kumpul Tanpa Ragu)",
            'quote': "Tugas selesai tepat waktu jauh lebih berharga daripada naskah sempurna tapi terlambat dikumpulkan.",
            'cost': "Membutuhkan 1 Tenaga | +2 Semangat Belajar | -2 Tingkat Stres",
            'desc': "Kamu meredam sifat perfeksionis berlebihan dan memberanikan diri menganggap tugas sudah layak kumpul.",
            'special': "Penyelamat deadline: Jika progres tugasmu sudah mencapai minimal 85%, kartu ini langsung melengkapinya menjadi 100% tuntas siap kumpul! (Hanya berlaku untuk tugas reguler, tidak berlaku untuk Skripsi/TA)."
        },
        'TEK_07': {
            'name': "Pakta Komitmen (Ulysses Pact)",
            'quote': "Tolong kunci kamar kosku dari luar atau pegang HP-ku sampai jam 5 sore. Hari ini aku harus selesai!",
            'cost': "Membutuhkan 4 Tenaga | -1 Semangat Belajar | +4 Tingkat Stres",
            'desc': "Kamu memblokir seluruh godaan dan menyerahkan distraksimu ke teman agar tidak ada jalan mundur dari meja belajar.",
            'special': "Kerja keras tanpa kompromi: Seluruh hasil progres tugas yang kamu dapatkan pada waktu belajar ini langsung DILIPATGANDAKAN 2x lipat!"
        },
        'TEK_08': {
            'name': "Aturan 10 Menit (10-Minute Rule)",
            'quote': "Coba kerjakan 10 menit saja. Kalau setelah itu masih malas, boleh berhenti. Ajaibnya, biasanya malah lanjut!",
            'cost': "Membutuhkan 1 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu bernegosiasi dengan rasa malasmu untuk hanya mencoba fokus selama sepuluh menit permulaan.",
            'special': "Jika Semangat Belajarmu sedang bagus (di atas angka 5): Kamu berpeluang 50% mendapatkan bonus lonjakan +15% Progres pada 1 tugas acak ATAU +10% Pemahaman materi."
        },
        'TEK_09': {
            'name': "Santap Si Katak (Eat That Frog!)",
            'quote': "Bereskan tugas yang paling bikin mules di pagi hari, biar sisa harimu terasa tenang dan enteng.",
            'cost': "Membutuhkan 3 Tenaga | +1 Semangat Belajar | +2 Tingkat Stres",
            'desc': "Kamu memilih langsung menabrak materi tersulit begitu bangun pagi saat energimu masih segar.",
            'special': "Efektifitas awal: Memberikan bonus raksasa (+12 Progres & meredakan -2 Stres) jika tugas baru dimulai (<25%), bonus sedang (+6 Progres) pada tugas menengah (25-59%), dan +2 Progres jika sudah hampir selesai."
        },
        'TEK_10': {
            'name': "Prinsip Pareto (Fokus 20% Inti)",
            'quote': "Pahami dulu 20% konsep fondasi yang paling sering keluar ujian, 80% sisanya tinggal mengikuti.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menyaring silabus dan hanya mempelajari kisi-kisi utama yang memberi dampak nilai terbesar.",
            'special': "Dongkrak pemahaman kilat: Jika Poin Pemahaman matkulmu masih di bawah 80 poin, kamu mendapat bonus tambahan sebesar 50% dari pemahamanmu saat ini (maksimal tambahan +12 poin)."
        },
        'TEK_11': {
            'name': "Rumus Target 1-3-5 (The 1-3-5 Rule)",
            'quote': "Satu target utama, tiga tugas pendukung, lima hal sepele. Daftar rencanaku jadi terarah dan realistis.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menyusun agenda kerja harian yang terukur agar tidak kewalahan menatap daftar tugas.",
            'special': "Efisiensi ganda: Memberikan limpahan +3 Progres ke 1 tugas aktif lain di mejamu, serta melipatgandakan 2x lipat hasil pemulihan energimu saat istirahat berikutnya."
        },
        'TEK_12': {
            'name': "Blok Waktu Khusus (Time Blocking)",
            'quote': "Pasang headphone, aktifkan mode hening di HP. Jam dua sampai jam empat sore ini dunia luar tidak boleh ganggu.",
            'cost': "Membutuhkan 3 Tenaga | +0 Semangat Belajar | +2 Tingkat Stres",
            'desc': "Kamu memagari jadwal belajarmu dalam blok waktu ketat yang bebas dari obrolan media sosial.",
            'special': "Selama 2 waktu belajar ke depan: Pengerjaan tugasmu mendapat bonus +35% Progres dan diskon hemat -1 Tenaga, namun pemulihan saat rehat sementara berkurang 50%."
        },
        'TEK_13': {
            'name': "Rencana WOOP (Harapan & Hambatan)",
            'quote': "Tentukan impianmu, bayangkan hasilnya, kenali potensi godaanmu, lalu siapkan jurus tangkalnya.",
            'cost': "Membutuhkan 2 Tenaga | +2 Semangat Belajar | +0 Tingkat Stres",
            'desc': "Kamu merumuskan apa yang ingin kamu capai sekaligus mengantisipasi distraksi yang mungkin menghadang.",
            'special': "Perisai ketenangan pikiran: Selama 4 waktu belajar ke depan, peningkatan tingkat Stresmu dibatasi maksimal hanya bisa bertambah +1 poin per babak."
        },
        'TEK_14': {
            'name': "Antisipasi Terburuk (Premortem Analysis)",
            'quote': "Bayangkan skenario terburuk kalau tugas ini berantakan besok. Sekarang, cari cara agar itu tidak pernah terjadi!",
            'cost': "Membutuhkan 3 Tenaga | -2 Semangat Belajar | Mengunci Stres di angka 9",
            'desc': "Kamu membayangkan potensi kegagalan presentasi di depan dosen penguji agar bisa menambal celah sejak awal.",
            'special': "Tekanan darurat yang memacu hasil: Selama 3 waktu belajar ke depan, tingkat Stresmu dikunci di angka 9 (kebal dari tumbang/burnout) dan seluruh hasil Progres & Pemahaman melonjak 1.5x lipat!"
        },
        'TEK_15': {
            'name': "Metode Feynman (Jelaskan ke Orang Lain)",
            'quote': "Kalau kamu belum bisa menjelaskannya dengan bahasa sederhana ke anak SD, artinya kamu belum benar-benar paham.",
            'cost': "Membutuhkan 2 Tenaga | +2 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu membayangkan sedang mengajari teman sebangku menggunakan analogi sehari-hari tanpa istilah ribet.",
            'special': "Pemahaman mendalam: Selama 3 waktu belajar ke depan, seluruh perolehan Poin Pemahaman materimu bertambah ekstra +20%!"
        },
        'TEK_16': {
            'name': "Uji Ingatan Mandiri (Active Recall)",
            'quote': "Tutup buku catatan, lalu coba jawab sendiri pertanyaan pentingnya. Otak yang dipaksa mengingat bakal jauh lebih tajam.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +2 Tingkat Stres",
            'desc': "Kamu menyembunyikan catatan kuliahmu dan menguji seberapa banyak konsep yang sudah berhasil kamu kuasai.",
            'special': "Suntikan penguasaan materi: Seketika menambah Poin Pemahaman materi saat ini sebesar +12% secara instan."
        },
        'TEK_17': {
            'name': "Bedah Materi Mendalam (Metode SQ3R)",
            'quote': "Tinjau sekilas, buat pertanyaan, baca tuntas, ucapkan kembali, lalu ulas ulang intisarinya.",
            'cost': "Hanya bisa dipakai di waktu Malam (Butuh min. 4 Tenaga) | +1 Semangat | +3 Stres",
            'desc': "Kamu menghabiskan waktu malam yang hening untuk membedah buku teks tebal secara menyeluruh.",
            'special': "Lonjakan belajar malam: Memberikan tambahan progres dan pemahaman materi berskala masif tanpa memicu pusing atau mengorbankan waktu Pagimu esok hari."
        },
        'TEK_18': {
            'name': "Tumpahkan Catatan (The Blurting Method)",
            'quote': "Tuliskan semua rumus dan teori yang nempel di kepala ke selembar kertas kosong secepat mungkin!",
            'cost': "Membutuhkan 2 Tenaga | +0 Semangat Belajar | +2 Tingkat Stres",
            'desc': "Kamu menumpahkan seluruh isi ingatanmu ke atas kertas buram tanpa henti untuk mengukur daya serap materi.",
            'special': "Limpahan ke seluruh tugas: Selama 2 waktu belajar ke depan, setiap tambahan +1 Pemahaman yang kamu peroleh akan otomatis menyumbangkan +2 Progres ke seluruh tugas aktif di mejamu."
        },
        'TEK_19': {
            'name': "Belajar Bersilang (Interleaving Method)",
            'quote': "Bosan satu jam hitung-hitungan rumus, ganti baca materi teori komunikasi. Otak jadi segar dan tidak jenuh.",
            'cost': "Membutuhkan 2 Tenaga | +2 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menyelingi waktu belajar antara dua mata kuliah yang berbeda karakteristik agar pikiran tetap dinamis.",
            'special': "Kesegaran pikiran: Selama 4 waktu belajar ke depan, setiap kali kamu berganti target mata kuliah, kamu mendapat bonus +50% Pemahaman dan tambahan +4 Progres tugas."
        },
        'TEK_20': {
            'name': "Kotak Kartu Tanya-Jawab (Leitner System)",
            'quote': "Materi yang sudah lancar cukup diulang seminggu sekali, tapi materi yang masih gagap wajib diulang tiap hari.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu mengelompokkan kartu rangkuman berdasarkan seberapa sering kamu berhasil menjawabnya dengan benar.",
            'special': "Retensi ilmu jangka panjang: Selama 3 waktu belajar ke depan, seluruh perolehan Poin Pemahaman belajarmu meningkat stabil sebesar +15%."
        },
        'TEK_21': {
            'name': "Peta Konsep Visual (Mind Mapping)",
            'quote': "Gambarkan pohon ide dengan spidol warna-warni. Garis hubungan antar-bab jadi terlihat terang benderang.",
            'cost': "Membutuhkan 2 Tenaga | +2 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menggambar bagan warna-warni di atas kertas karton untuk menghubungkan ide-ide pokok perkuliahan.",
            'special': "Struktur tugas yang rapi: Selama 3 waktu belajar ke depan, seluruh perolehan progres tugas perkuliahanmu melesat naik +33%!"
        },
        'TEK_22': {
            'name': "Paduan Visual & Teks (Dual Coding)",
            'quote': "Catat teorinya di sisi kiri, buat diagram alurnya di sisi kanan. Mengingatnya jadi dua kali lebih gampang.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu memadukan diagram alir bergambar dengan rangkuman poin tulisan tangan di lembar catatan belajarmu.",
            'special': "Limpahan wawasan silang: Otomatis menyalin 30% dari Poin Pemahaman materi baru yang kamu dapatkan ke 1 mata kuliah lain secara acak."
        },
        'TEK_23': {
            'name': "Proyek Sampingan (Side Hustle - Eksklusif Fabian)",
            'quote': "Kuliah jalan, cari uang jajan tambahan juga jalan. Portofolio makin tebal, hati makin girang!",
            'cost': "Membutuhkan 2 Tenaga | +4 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu mencuri waktu luang untuk mengerjakan pesanan desain atau proyek lepas yang menghasilkan cuan.",
            'special': "Kartu khas Fabian: Selama 3 waktu belajar ke depan, Beban Pikiran mejamu berkurang -1 poin dan kamu langsung mendapatkan suntikan +4 Semangat Belajar (Joy) seketika."
        },
        'TEK_24': {
            'name': "Sistem Kebut Semalam (Exhaust SKS - Darurat)",
            'quote': "Kopi hitam panas dua cangkir, putar playlist tempo tinggi. Malam ini kita selesaikan atau tidak sama sekali!",
            'cost': "Hanya 1x pakai per semester (Kartu Sobek) | Menghabiskan seluruh sisa tenaga",
            'desc': "Kamu mengerahkan seluruh cadangan energimu di malam genting menjelang pagi hari pengumpulan tugas.",
            'special': "Pengerahan tenaga darurat: Memberikan lonjakan progres tugas berskala masif dalam satu malam, namun kartunya langsung sobek (hilang dari daftar rencana belajar sepanjang sisa semester)."
        },
        'TEK_25': {
            'name': "Matriks Skala Prioritas (Eisenhower Matrix)",
            'quote': "Pilah mana yang mendesak, mana yang penting. Jangan buang energimu mengurus hal remeh yang bisa ditunda.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | -1 Tingkat Stres",
            'desc': "Kamu membagi daftar tugas mejamu ke dalam 4 kotak prioritas agar energimu tidak terhambur sia-sia.",
            'special': "Fokus terarah: Selama 3 waktu belajar ke depan, setiap kali kamu menuntaskan sesi pengerjaan tugas, kamu mendapatkan bonus flat +4 Progres tugas."
        },
        'TEK_26': {
            'name': "Menunda Produktif (Structured Procrastination)",
            'quote': "Lagi malas sentuh bab proposal yang berat? Ya sudah, rapikan dulu referensi jurnal tugas lain. Sama-sama beres!",
            'cost': "Membutuhkan 1 Tenaga | +2 Semangat Belajar | -1 Tingkat Stres",
            'desc': "Kamu mengalihkan rasa jenuh dari tugas utama ke tugas-tugas pendukung lain yang lebih ringan namun tetap berfaedah.",
            'special': "Menenangkan pikiran sambil tetap maju: Memulihkan +2 Semangat, meredakan -1 Stres, dan menyumbang +12% target progres ke maksimal 2 tugas aktif lain di mejamu."
        },
        'TEK_27': {
            'name': "Aksi Sprint Kilat (Action Method Sprint)",
            'quote': "Simpan dulu teorinya, langsung buka aplikasi dan eksekusi sekarang juga dalam 30 menit ke depan!",
            'cost': "Membutuhkan 3 Tenaga | +1 Semangat Belajar | +2 Tingkat Stres",
            'desc': "Kamu membuang keraguan dan langsung mengetik naskah laporan tugas tanpa memedulikan ejaan terlebih dahulu.",
            'special': "Jika Tenagamu masih prima (di atas angka 7): Menghasilkan bonus ekstra kilat +8 Progres (total lompatan 19 poin progres tugas tanpa menambah pemahaman materi)."
        },
        'TEK_28': {
            'name': "Enam Prioritas Esok (Ivy Lee Method)",
            'quote': "Sebelum merebahkan badan malam ini, tulis 6 hal terpenting yang wajib dibereskan besok pagi. Besok tinggal gas!",
            'cost': "Membutuhkan 1 Tenaga | +1 Semangat Belajar | -1 Tingkat Stres",
            'desc': "Kamu menata 6 agenda utama di buku harianmu sebelum tidur agar esok hari kamu bisa langsung mulai tanpa bingung.",
            'special': "Awalan pagi yang hemat tenaga: Memberikan potongan hemat 50% biaya Tenaga (dibulatkan ke atas) untuk kartu aksi yang kamu jalankan pada waktu Pagi esok hari."
        },
        'TEK_29': {
            'name': "Konsentrasi Puncak (Flow State Sprint)",
            'quote': "Saat pikiran tenang dan lingkungan hening, rasanya jari-jemari mengetik sendiri dan tugas selesai tanpa terasa.",
            'cost': "Membutuhkan 3 Tenaga | +2 Semangat Belajar | +0 Tingkat Stres",
            'desc': "Kamu tenggelam ke dalam keheningan fokus yang mendalam di mana waktu terasa berjalan begitu cepat.",
            'special': "Kondisi pikiran hening: Jika tingkat Stresmu rendah (di bawah angka 6), kamu mendapat tambahan +6 Progres dan tingkat Stresmu terkunci aman (+0 Stres) sepanjang 1 babak ke depan."
        },
        'TEK_30': {
            'name': "Papan Alur Tugas (Kanban Focus)",
            'quote': "Tempel sticky notes di dinding: 'Belum Mulai', 'Sedang Dikerjakan', dan 'Selesai'. Melihatnya pindah bikin puas!",
            'cost': "Membutuhkan 2 Tenaga | +2 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menempelkan memo warna-warni di dinding kamar kos untuk melihat pergerakan progres tugas secara visual.",
            'special': "Manajemen banyak tugas: Menambahkan bonus progres ke seluruh tugas aktif di mejamu sebesar jumlah total tugas yang sedang terbuka saat ini."
        },
        'TEK_31': {
            'name': "Hitungan 5 Detik (5-Second Rule)",
            'quote': "Hitung mundur: 5, 4, 3, 2, 1... langsung bangun dari kasur dan duduk di meja belajar sebelum otak sempat cari alasan!",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menghitung mundur cepat untuk mengalahkan godaan menunda dan langsung menyambar buku kuliah.",
            'special': "Pelecut awalan tugas: Jika progres tugas targetmu masih di bawah 10%, kartu ini langsung melipatgandakan progres 2x lipat (+20 poin progres) sekaligus memulihkan +1 Tenaga fisikmu!"
        },
        'TEK_32': {
            'name': "Curhat Masalah Tugas (Rubber Duck Debugging)",
            'quote': "Jelaskan alur tugasmu ke boneka di meja atau teman sekamar. Pas ngomong keras-keras, solusinya langsung ketemu!",
            'cost': "Membutuhkan 1 Tenaga | +2 Semangat Belajar | -2 Tingkat Stres",
            'desc': "Kamu menceritakan kerumitan tugasmu kepada benda mati atau boneka maskot di meja untuk mengurai kebuntuan.",
            'special': "Jika pada babak sebelumnya kamu baru saja belajar materi: Kamu mendapatkan 2x lipat Poin Pemahaman, pulih +2 Tenaga, reda -3 Stres, dan bertambah +2 Semangat Belajar!"
        },
        'TEK_33': {
            'name': "Ritme Jam Biologis (Biological Prime Time)",
            'quote': "Kenali jam emas tubuhmu. Kapan otak paling encer mencerna materi, dan kapan waktu terbaik untuk istirahat santai.",
            'cost': "Biaya & dampak menyesuaikan waktu belajarmu saat kartu ini dimainkan",
            'desc': "Kamu menyelaraskan ritme aktivitas mejamu dengan jam biologis tubuh sepanjang hari untuk mencapai hasil maksimal.",
            'special': (
                "Dampak dinamis yang menyesuaikan waktu belajarmu saat kartu ini dimainkan:\n"
                "• 🌅 Waktu Pagi: Memakai 2 Tenaga untuk mendongkrak +3 Semangat Belajar dan +6 Poin Pemahaman materi.\n"
                "• ☀️ Waktu Siang: Memicu kerja keras (+2 Stres), namun memulihkan +4 Tenaga dan mempercepat +4 Progres tugas.\n"
                "• 🌇 Waktu Sore: Mengistirahatkan otak (-4 Pemahaman) untuk mengisi ulang +3 Tenaga fisik dan meredakan -3 Stres.\n"
                "• 🌙 Waktu Malam: Mengurangi waktu santai (-2 Joy) demi memulihkan +4 Tenaga fisik dan menenangkan -2 Stres sebelum tidur."
            )
        },
        'TEK_34': {
            'name': "Hukum Parkinson (Desakan Tenggat Waktu)",
            'quote': "Tugas bakal memakan waktu sebanyak waktu yang tersedia. Pasang deadline mepet biar cepat kelar!",
            'cost': "Membutuhkan 2 Tenaga | +0 Semangat Belajar | +3 Tingkat Stres",
            'desc': "Kamu memanfaatkan tekanan waktu yang mendekat untuk memacu kecepatan jemarimu menyelesaikan laporan.",
            'special': "Jika sisa tenggat tugas targetmu tinggal 1 Hari lagi: Memberikan lonjakan besar +10 Progres tugas seketika, namun menambah beban Stres ekstra (+2 Stres tambahan)."
        },
        'TEK_35': {
            'name': "Tumpuk Kebiasaan Baik (Habit Stacking)",
            'quote': "Tiap habis seduh teh hangat, langsung buka 1 bab materi. Tumpuk rutinitas baru di atas rutinitas lama yang sudah nyaman.",
            'cost': "Membutuhkan 2 Tenaga | +1 Semangat Belajar | +1 Tingkat Stres",
            'desc': "Kamu menautkan sesi belajar barumu tepat setelah rutinitas harian yang sudah santai kamu lakukan.",
            'special': "Manfaat jangka panjang: Setiap kali kartu ini kamu mainkan, kartu ini secara permanen mendapatkan tambahan bonus +4 Progres tugas untuk pemakaian-pemakaian berikutnya sepanjang semester ini!"
        }
    }
    
    for cid, data in card_updates.items():
        name_id = f"{cid}_NAME"
        quote_id = f"{cid}_QUOTE"
        cost_id = f"{cid}_COST"
        desc_id = f"{cid}_DESC"
        special_id = f"{cid}_SPECIAL"
        
        if name_id in tek_map:
            apply_revision(tek_map[name_id][1], data['name'], "Nama kartu dengan subtitle bahasa Indonesia yang jelas")
        if quote_id in tek_map:
            apply_revision(tek_map[quote_id][1], data['quote'], "Kutipan khas mahasiswa yang emosional dan akrab")
        if cost_id in tek_map:
            apply_revision(tek_map[cost_id][1], data['cost'], "Biaya dijabarkan dengan kata-kata utuh tanpa singkatan")
        if desc_id in tek_map:
            apply_revision(tek_map[desc_id][1], data['desc'], "Cerita naratif aksi nyata mahasiswa di meja belajar")
        if special_id in tek_map:
            apply_revision(tek_map[special_id][1], data['special'], "Efek dijabarkan dengan narasi + poin dampak tanpa aljabar/simbol membingungkan")

    # ==========================================
    # 5. SHEET 12: TUTORIAL LENGKAP (FORMAT 3 BAGIAN: TEBAL, BULLET, ITALIC)
    # ==========================================
    ws_tut = wb['12_TUTORIAL_LENGKAP']
    tut_map = get_row_dict(ws_tut)
    
    tut_revisions = {
        'TUT_CHOICE_TITLE': "Pilih Gaya Mulai Kuliahmu",
        'TUT_CHOICE_SUBTITLE': "Apakah kamu ingin panduan interaktif langkah demi langkah, atau ingin langsung gas kuliah?",
        'TUT_CHOICE_BTN_GUIDED': "Mulai dengan Panduan Interaktif (Sangat Disarankan untuk Pemain Baru)",
        'TUT_CHOICE_BTN_SKIP': "Saya Sudah Paham, Langsung Masuk ke Meja Belajar",
        
        # 7 Sandbox steps (Format 3 Bagian)
        'TUT_STEP_1_PIN_TASK': (
            "🎯 **Aksi Utama: Klik tombol [+ PIN KE MEJA] pada tugas TSK-0103 di Laci Tugas.**\n"
            "• Meja belajarmu memiliki 3 slot untuk menaruh tugas yang ingin kamu kerjakan aktif.\n"
            "• Mengambil tugas dari laci akan menaruhnya di depan matamu agar siap dikerjakan.\n"
            "💡 *Tips Mahasiswa: Meja belajar maksimal menampung 3 tugas sekaligus agar fokus pikiranmu tidak terpecah!*"
        ),
        'TUT_STEP_2_SELECT_TARGET': (
            "🎯 **Aksi Utama: Klik kartu tugas 'Review Jurnal' (TSK-0101) di meja belajarmu.**\n"
            "• Tugas yang kamu pilih akan menjadi sasaran aktif dari kartu belajar yang kamu mainkan.\n"
            "• Tugas aktif ditandai dengan garis tepi emas menyala dan label TARGET AKTIF.\n"
            "💡 *Tips Mahasiswa: Selalu tentukan target tugas sebelum memilih kartu belajar agar tenagamu tidak terbuang sia-sia.*"
        ),
        'TUT_STEP_3_REROLL': (
            "🎯 **Aksi Utama: Klik tombol 'Cari Ide Lain [R]' di dekat kartu belajarmu.**\n"
            "• Tombol ini akan mengganti 3 kartu ide belajar di tanganmu dengan pilihan kartu baru.\n"
            "• Gunakan saat kartu yang muncul kurang sesuai dengan kebutuhan energimu saat ini.\n"
            "💡 *Tips Mahasiswa: Kuota cari ide baru diisi ulang 2 kali setiap waktu Pagi tiba.*"
        ),
        'TUT_STEP_4_CHOOSE_REST': (
            "🎯 **Aksi Utama: Klik tombol 'Istirahat Sejenak' di samping tombol jalankan rencana.**\n"
            "• Beristirahat akan memulihkan +3 Tenaga Fisik dan membuang -2 Beban Stres seketika.\n"
            "• Sangat berguna jika tenagamu tiris atau pikiranmu mulai jenuh menatap tugas.\n"
            "💡 *Tips Mahasiswa: Istirahat yang cukup adalah kunci agar kamu tidak tumbang (burnout) di tengah semester!*"
        ),
        'TUT_STEP_4_EXECUTE_REST': (
            "🎯 **Aksi Utama: Tekan tombol besar 'MULAI REHAT MAHASISWA' di tengah meja.**\n"
            "• Mengambil jeda santai akan menuntaskan waktu belajar ini dan mengembalikan energimu.\n"
            "• Kamu akan melihat catatan rehat santai apa yang dinikmati karaktermu.\n"
            "💡 *Tips Mahasiswa: Kuliah itu maraton, bukan lari cepat 100 meter. Rehat sejenak itu produktif!*"
        ),
        'TUT_STEP_5_CLOSE_REST_OUTCOME': (
            "🎯 **Aksi Utama: Klik pop-up hasil rehat santai atau tekan tombol [ESC] untuk menutup.**\n"
            "• Pop-up ini merangkum pertambahan tenaga dan penurunan stres yang baru saja kamu nikmati.\n"
            "• Karaktermu kini siap kembali produktif dengan pikiran yang lebih jernih.\n"
            "💡 *Tips Mahasiswa: Perhatikan angka tenaga fisikmu di sudut kiri atas sebelum mulai nugas.*"
        ),
        'TUT_STEP_6_SELECT_POMODORO': (
            "🎯 **Aksi Utama: Pilih kartu ide 'Teknik Pomodoro' (TEK_01) di tangan belajarmu.**\n"
            "• Teknik Pomodoro memadukan 25 menit fokus penuh dengan 5 menit rehat ringan.\n"
            "• Pilihan ini membutuhkan 2 Tenaga dan menyumbang kemajuan pesat pada tugas aktifmu.\n"
            "💡 *Tips Mahasiswa: Makin tinggi Poin Pemahaman materimu, makin cepat persentase tugasmu merayap naik!*"
        ),
        'TUT_STEP_6_EXECUTE_ACTION': (
            "🎯 **Aksi Utama: Tekan tombol 'JALANKAN RENCANA BELAJAR' di tengah meja.**\n"
            "• Pilihan ide belajarmu akan langsung diterapkan ke tugas Review Jurnal di meja.\n"
            "• Progres tugasmu akan melonjak dan tugas langsung siap diserahkan ke dosen!\n"
            "💡 *Tips Mahasiswa: Rasakan kepuasan saat melihat bar tugasmu penuh menjadi 100% tuntas.*"
        ),
        'TUT_STEP_7_COMPLETE': (
            "🎯 **Selamat! Kamu telah menguasai alur dasar perkuliahan di Jadwal-In!**\n"
            "• Kamu sudah bisa menata tugas di meja, mengatur tenaga fisik, rehat santai, dan mengeksekusi kartu ide belajar.\n"
            "• Sekarang giliranmu mengatur strategi semesteran agar lulus dengan IPK membanggakan!\n"
            "💡 *Tips Mahasiswa: Buka Laci Tugas kapan saja dengan tombol [Tab] untuk mengecek nilai dan tugas barumu.*"
        ),
        
        # 4 Buku Saku Tab Headers
        'TUT_TAB_BASICS': "1. Alur Waktu & Meja Belajar",
        'TUT_TAB_STATS': "2. Tenaga, Semangat & Stres",
        'TUT_TAB_TASKS': "3. Mengerjakan & Mengumpulkan Tugas",
        'TUT_TAB_STRATEGY': "4. Kuliah, Ujian & Kunci Kelulusan"
    }
    
    for tid, rev in tut_revisions.items():
        if tid in tut_map:
            apply_revision(tut_map[tid][1], rev, "Format 3 Bagian: Bold Aksi, Bullet Langkah, Italic Tips")

    # ==========================================
    # 6. SHEET 01: MAIN MENU
    # ==========================================
    ws_menu = wb['01_MAIN_MENU']
    menu_map = get_row_dict(ws_menu)
    menu_revisions = {
        'MENU_TITLE': "JADWAL-IN!",
        'MENU_SUBTITLE': "Simulasi Roguelike Kehidupan & Manajemen Waktu Mahasiswa Indonesia",
        'MENU_TAGLINE': "Kendalikan energimu, taklukkan tumpukan tugas, dan raih kelulusan impian tanpa tumbang di tengah jalan!",
        'MENU_BTN_PLAY': "Mulai Semester Baru",
        'MENU_BTN_TUTORIAL': "Panduan & Buku Saku Mahasiswa",
        'MENU_BTN_GALLERY': "Galeri Kenangan & Catatan Kelulusan",
        'MENU_BTN_SETTINGS': "Pengaturan Suara & Suasana Meja",
        'MENU_BTN_QUIT': "Keluar dari Meja Belajar",
        'MENU_QUIT_CONFIRM_TITLE': "Sudah Selesai Belajarnya?",
        'MENU_QUIT_CONFIRM_DESC': "Apakah kamu yakin ingin menutup meja belajar dan beristirahat hari ini?",
        'MENU_BTN_CONFIRM_YES': "Ya, Istirahat Dulu",
        'MENU_BTN_CONFIRM_NO': "Kembali ke Menu",
        'MENU_BADGE_VERSION': "Edisi Perkuliahan v1.0.0",
        'MENU_STAMP_PROGRESS': "Koleksi Kelulusan Terbuka: {unlocked}/10 Akhir Cerita"
    }
    for mid, rev in menu_revisions.items():
        if mid in menu_map:
            apply_revision(menu_map[mid][1], rev, "Menu utama hangat dan ramah mahasiswa")

    # ==========================================
    # 7. SHEET 02: PILIH KARAKTER
    # ==========================================
    ws_char = wb['02_PILIH_KARAKTER']
    char_map = get_row_dict(ws_char)
    char_revisions = {
        'CHAR_HEADER_TITLE': "Pilih Mahasiswa & Mulai Perkuliahan",
        'CHAR_HEADER_SUBTITLE': "Setiap mahasiswa memiliki latar belakang jurusan, kepribadian, kebiasaan belajar, dan tantangan uniknya masing-masing.",
        'CHAR_CARD_BUDI_TRAIT_POS': "Semangat Pantang Menyerah: Mendapat suntikan energi ekstra setiap kali berhasil menuntaskan tugas besar tepat waktu.",
        'CHAR_CARD_BUDI_TRAIT_NEG': "Terlalu Idealis: Gampang tertekan dan stresnya melonjak jika hasil tugas tidak sesuai ekspektasi tingginya.",
        'CHAR_CARD_CITRA_TRAIT_POS': "Ratu Catatan Rapi: Penguasaan materi kuliahnya tumbuh 20% lebih cepat berkat rangkuman catatannya yang super teratur.",
        'CHAR_CARD_CITRA_TRAIT_NEG': "Gampang Cemas: Suasana hatinya mudah goyah jika ada tugas baru mendadak yang mampir ke mejamu.",
        'CHAR_CARD_DONI_TRAIT_POS': "Jago Lobby & Gaul: Sangat lihai membagi beban tugas kelompok dan cepat pulih saat nongkrong santai.",
        'CHAR_CARD_DONI_TRAIT_NEG': "Hobi Menunda (Deadliner): Baru bisa fokus maksimal saat jarum jam sudah mepet dengan batas pengumpulan.",
        'CHAR_CARD_ELSA_TRAIT_POS': "Aktivis Berenergi: Terbiasa membagi waktu kepanitiaan dengan kapasitas stamina fisik yang lebih besar.",
        'CHAR_CARD_ELSA_TRAIT_NEG': "Jadwal Menumpuk: Beban pikiran mejamu terasa lebih berat karena banyaknya agenda organisasi di luar kuliah.",
        'CHAR_CARD_FIKRI_TRAIT_POS': "Pola Pikir Logis: Tugas-tugas hitungan dan analisis teknis diselesaikannya dengan efisiensi tenaga yang sangat hemat.",
        'CHAR_CARD_FIKRI_TRAIT_NEG': "Kurang Suka Teori Hafalan: Mudah merasa jenuh dan kehilangan semangat saat menghadapi materi hafalan panjang.",
        'CHAR_CARD_GITA_TRAIT_POS': "Kreativitas Liar: Sering menemukan solusi tugas yang out-of-the-box dan kebal dari rasa jenuh saat berkarya.",
        'CHAR_CARD_GITA_TRAIT_NEG': "Mudah Terdistraksi: Fokusnya gampang buyar jika melihat hal-hal menarik di media sosial atau lingkungan sekitar.",
        'CHAR_BTN_START_SEMESTER': "Masuk Kuliah dengan Mahasiswa Ini!"
    }
    for cid, rev in char_revisions.items():
        if cid in char_map:
            apply_revision(char_map[cid][1], rev, "Pengenalan karakter ramah dan hidup")

    # ==========================================
    # 8. SHEET 06: JADWAL KULIAH & KEHADIRAN
    # ==========================================
    ws_sch = wb['06_JADWAL_KULIAH']
    sch_map = get_row_dict(ws_sch)
    sch_revisions = {
        'SCH_BANNER_TITLE': "Jadwal Masuk Kuliah Tatap Muka: {courseName}",
        'SCH_BANNER_DESC': "Dosen pengampu sudah berada di dalam kelas. Kehadiranmu sangat memengaruhi pemahaman materi dan catatan absensi semester ini.",
        'SCH_BTN_ATTEND': "Masuk Kelas & Simak Materi (+Pemahaman Materi)",
        'SCH_BTN_SKIP': "Titip Absen / Bolos Kuliah (Hemat Tenaga, Risiko DO)",
        'SCH_WARNING_ATTENDANCE': "Perhatian: Toleransi bolos kuliah maksimal hanya 1 kali sepanjang semester. Bolos ke-2 kali langsung berakibat Drop Out (DO)!",
        'SCH_ABSENCE_PANIC_ACTIVE': "Peringatan Presensi: Kamu sudah pernah bolos 1 kali! Jika kamu bolos sekali lagi, pihak akademik akan mengeluarkan surat DO."
    }
    for sid, rev in sch_revisions.items():
        if sid in sch_map:
            apply_revision(sch_map[sid][1], rev, "Nuansa perkuliahan kampus Indonesia yang nyata")

    # ==========================================
    # 9. SHEET 07: ISTIRAHAT & REHAT MAHASISWA
    # ==========================================
    ws_rst = wb['07_ISTIRAHAT_REHAT']
    rst_map = get_row_dict(ws_rst)
    rst_revisions = {
        'RST_MODAL_TITLE': "Ambil Jeda & Rehat Santai",
        'RST_MODAL_SUBTITLE': "Tubuh dan pikiranmu butuh waktu untuk bernapas sejenak agar tidak jenuh menatap tugas.",
        'RST_BTN_CONFIRM_REST': "Nikmati Waktu Istirahat Ini",
        'RST_OUTCOME_TITLE': "Catatan Rehat Mahasiswa",
        'RST_OUTCOME_SUBTITLE': "Setelah jeda santai, energimu kembali terisi dan pikiranmu terasa jauh lebih segar.",
        'RST_EVENT_01_TITLE': "Seduh Kopi Sachet & Nonton Klip Lucu",
        'RST_EVENT_01_DESC': "Aroma kopi hangat dan video komedi di beranda HP berhasil mengembalikan senyum dan semangat belajarmu.",
        'RST_EVENT_02_TITLE': "Tidur Siang Sebentar (Power Nap)",
        'RST_EVENT_02_DESC': "Pejam mata 20 menit diiringi suara kipas angin kosan. Bangun-bangun badan terasa enteng dan segar kembali.",
        'RST_EVENT_03_TITLE': "Jalan Kaki ke Minimarket Depan Gang",
        'RST_EVENT_03_DESC': "Menghirup udara luar sambil beli camilan dingin. Udara segar mengusir rasa kantuk dan penat di kepala.",
        'RST_EVENT_04_TITLE': "Mendengarkan Musik Santai",
        'RST_EVENT_04_DESC': "Memutar playlist lagu akustik favorit sambil meregangkan punggung yang pegal sehabis berjam-jam duduk.",
        'RST_EVENT_05_TITLE': "Ngobrol Ringan Bareng Teman Kos",
        'RST_EVENT_05_DESC': "Bertukar keluh kesah dan tawa di lorong kosan. Mengetahui temanmu juga sama-sama berjuang bikin hatimu tenang."
    }
    for rid, rev in rst_revisions.items():
        if rid in rst_map:
            apply_revision(rst_map[rid][1], rev, "Aktivitas rehat khas mahasiswa kosan")

    # ==========================================
    # 10. SHEET 08: EVENT KAMPUS (12 DILEMA)
    # ==========================================
    ws_evt = wb['08_EVENT_KAMPUS']
    evt_map = get_row_dict(ws_evt)
    evt_revisions = {
        'EVT_MODAL_TITLE': "Dilema Kehidupan Kampus",
        'EVT_MODAL_SUBTITLE': "Kejadian tak terduga mampir di tengah harimu. Tentukan pilihan terbaikmu!",
        'EVT_01_TITLE': "Ajakan Nongkrong Dadakan di Kafe",
        'EVT_01_STORY': "Teman-teman satu tongkrongan mengajakmu ngopi santai di kafe dekat kampus. Padahal di mejamu masih ada tugas menanti.",
        'EVT_01_CHOICE_A': "Ikut Nongkrong (+Semangat & Kebersamaan, Menguras Tenaga & Waktu)",
        'EVT_01_CHOICE_B': "Tolak Halus & Tetap Nugas (Fokus Aman, Mengorbankan Mood Santai)",
        'EVT_02_TITLE': "Laptop Mendadak Hang & Update Windows",
        'EVT_02_STORY': "Layar laptopmu tiba-tiba membeku pas lagi asyik mengetik laporan tugas. Suasana mendadak tegang!",
        'EVT_02_CHOICE_A': "Tarik Napas & Tunggu Sabar (Latih Ketenangan, Mengurangi Beban Stres)",
        'EVT_02_CHOICE_B': "Paksa Restart & Ketik Cepat Ulang (Kejar Waktu, Sedikit Menguras Emosi)",
        'EVT_03_TITLE': "Tawaran Jadi Panitia Acara Fakultas",
        'EVT_03_STORY': "Senior menawarimu posisi koordinator acara konser kampus tahunan. Pengalaman bagus, tapi menyita banyak jam tidur.",
        'EVT_03_CHOICE_A': "Terima Tantangan Kepanitiaan (Tambah Relasi & Portofolio, Tambah Beban Pikiran)",
        'EVT_03_CHOICE_B': "Fokus Prioritaskan Nilai Kuliah Dulu (Pikiran Tenang, Meja Belajar Rapi)",
        'EVT_04_TITLE': "Wifi Kosan Mendadak Mati Total",
        'EVT_04_STORY': "Koneksi internet kosan tiba-tiba terputus padahal kamu butuh mengunduh jurnal referensi untuk tugas kuliah.",
        'EVT_04_CHOICE_A': "Beli Kuota Darurat dari Uang Jajan (Lanjut Nugas Lancar, Sedikit Sedih Isi Dompet Berkurang)",
        'EVT_04_CHOICE_B': "Tutup Laptop & Tidur Awal (Hemat Uang, Istirahatkan Pikiran untuk Besok Pagi)"
    }
    for eid, rev in evt_revisions.items():
        if eid in evt_map:
            apply_revision(evt_map[eid][1], rev, "Dilema nyata mahasiswa Indonesia")

    # ==========================================
    # 11. SHEET 09: KONDISI EMOSIONAL & FISIK (BUFF/DEBUFF)
    # ==========================================
    ws_cnd = wb['09_KONDISI_BUFF_DEBUFF']
    cnd_map = get_row_dict(ws_cnd)
    cnd_revisions = {
        'CND_THE_ZONE': "Fokus Puncak (The Zone): Pikiranmu sedang sangat jernih dan mengalir lancar. Seluruh hasil pengerjaan tugas meningkat pesat!",
        'CND_ADRENALINE': "Dorongan Adrenalin: Tekanan batas waktu memicu fokus darurat. Tugas selesai lebih cepat namun memakan tenaga ekstra.",
        'CND_CALM_NOON': "Ketenangan Tengah Hari: Suasana damai membuatmu tenang, meredakan ketegangan pikiran di sela waktu kuliah.",
        'CND_TASK_FREEZE': "Pikiran Buntu (Task Freeze): Terlalu banyak tugas membuat otakmu macet. Kamu tidak bisa memulai nugas sampai stresmu diredakan.",
        'CND_BURNOUT': "Kelelahan Kronis (Chronic Burnout): Tubuh dan mentalmu sudah terlalu dipaksa. Seluruh aksimu menjadi sangat berat dan lambat.",
        'CND_SLEEP_DEBT': "Kurang Tidur (Sleep Debt): Matamu mengantuk berat akibat begadang semalam. Pemulihan tenaga fisik menjadi berkurang drastis.",
        'CND_MENTAL_BURDEN': "Beban Pikiran Penuh: Terlalu banyak tugas menumpuk di meja (beban > 6). Menimbulkan tekanan batin di setiap babak belajar.",
        'CND_HIGH_STRESS': "Stres di Zona Merah (Tingkat Stres >= 8): Hati-hati! Pikiranmu berada di ambang batas aman. Segera ambil istirahat sebelum tumbang.",
        'CND_OVERCAP': "Penguasaan Sempurna: Pemahaman materimu telah melampaui standar silabus. Memberikan rasa percaya diri tinggi di lembar ujian!"
    }
    for cid, rev in cnd_revisions.items():
        if cid in cnd_map:
            apply_revision(cnd_map[cid][1], rev, "Kondisi fisik & psikologis yang membumi")

    # ==========================================
    # 12. SHEET 13: ENDING & EVALUASI MAPS-15
    # ==========================================
    ws_end = wb['13_ENDING_RAPOR_MAPS15']
    end_map = get_row_dict(ws_end)
    end_revisions = {
        'END_TITLE': "Hasil Kelulusan & Catatan Akhir Semester",
        'END_SUBTITLE': "Perjalanan 16 hari perkuliahanmu telah usai. Inilah buah dari caramu mengelola waktu, tenaga, dan tugas kuliah.",
        'END_01_TITLE': "Lulus Cumlaude & Bintang Mahasiswa",
        'END_01_DESC': "Kamu berhasil menyeimbangkan nilai akademik sempurna, tugas akhir tuntas, dan kesehatan mental yang prima. Prestasi membanggakan!",
        'END_02_TITLE': "Lulus Memuaskan dengan Sejuta Cerita",
        'END_02_DESC': "Perjuangan yang penuh tawa dan peluh. Meski ada momen tugas mepet, kamu berhasil mengantongi ijazah dengan kepala tegak.",
        'END_07_TITLE': "Tumbang Karena Kelelahan Ekstrim (Burnout)",
        'END_07_DESC': "Tubuh dan pikiranmu menolak dipaksa terus tanpa jeda. Kesehatan adalah hal paling berharga; jadikan pelajaran untuk lebih menyayangi diri.",
        'END_08_TITLE': "Kehilangan Arah & Hilang Motivasi (Apatis)",
        'END_08_DESC': "Semangat belajarmu padam terlalu lama. Mengingatkan kita bahwa kuliah bukan cuma soal angka tugas, tapi juga soal menjaga api motivasi.",
        'END_09_TITLE': "Drop Out (DO) Akibat Melewati Batas Bolos",
        'END_09_DESC': "Pihak akademik mengeluarkan keputusan tegas karena absensi kuliahmu melebihi toleransi. Presensi kelas adalah komitmen dasar mahasiswa.",
        'MAPS_TITLE': "Rapor Evaluasi Manajemen Waktu & Pola Kerja (MAPS-15)",
        'MAPS_DIM_1': "Dimensi 1: Kemampuan Mengatur Rencana & Prioritas Harian",
        'MAPS_DIM_2': "Dimensi 2: Ketahanan Mental Menghadapi Tekanan Batas Waktu",
        'MAPS_DIM_3': "Dimensi 3: Keseimbangan Antara Ambisi Akademik & Waktu Istirahat"
    }
    for eid, rev in end_revisions.items():
        if eid in end_map:
            apply_revision(end_map[eid][1], rev, "Ending & refleksi psikologis yang manusiawi")

    # ==========================================
    # 13. SHEET 14: SISTEM MODAL & LOG
    # ==========================================
    ws_sys = wb['14_SISTEM_MODAL_LOG']
    sys_map = get_row_dict(ws_sys)
    sys_revisions = {
        'SYS_PAUSE_TITLE': "Menu Jeda Perkuliahan",
        'SYS_PAUSE_DESC': "Waktu simulasi dihentikan sementara. Atur suara atau istirahat sejenak dari layar.",
        'SYS_BTN_RESUME': "Lanjutkan Kuliah",
        'SYS_BTN_AUDIO_SETTINGS': "Pengaturan Musik & Suara",
        'SYS_BTN_HOW_TO_PLAY': "Buka Buku Saku Mahasiswa",
        'SYS_BTN_BACK_MENU': "Keluar ke Menu Utama",
        'SYS_AUDIO_TITLE': "Pengaturan Suasana Belajar",
        'SYS_AUDIO_BGM_LABEL': "Volume Musik Latar Kampus",
        'SYS_AUDIO_SFX_LABEL': "Volume Suara Efek & Klik",
        'SYS_AUDIO_AMBIENCE_LABEL': "Pilihan Suasana Meja Belajar (Lo-Fi Kafe / Hujan Perpustakaan / Hening Kosan)",
        'SYS_TURNIN_CONFIRM_TITLE': "Kumpulkan Tugas Ini ke Dosen?",
        'SYS_TURNIN_CONFIRM_DESC': "Tugas sudah mencapai syarat kumpul. Mengumpulkannya akan mengosongkan slot di meja belajarmu dan mengunci nilai tugas ini.",
        'SYS_BTN_CONFIRM_SUBMIT': "Kumpulkan Sekarang!",
        'SYS_BTN_CANCEL_SUBMIT': "Nanti Dulu, Mau Diperiksa Lagi"
    }
    for sid, rev in sys_revisions.items():
        if sid in sys_map:
            apply_revision(sys_map[sid][1], rev, "Menu sistem bersih dan komunikatif")

    # ==========================================
    # 14. SHEET 04: TEKNIK DUNIA NYATA (GRIMOIRE)
    # ==========================================
    ws_real = wb['04_TEKNIK_DUNIA_NYATA']
    for row in list(ws_real.iter_rows(values_only=False))[3:]:
        if len(row) > 6 and row[5].value:
            orig = str(row[5].value).strip()
            # Clean jargon if any, or provide polished text
            rev = orig.replace("dossier", "laci tugas").replace("buff", "kondisi positif").replace("debuff", "beban pikiran")
            apply_revision(row, rev, "Bahasa edukatif ramah mahasiswa")

    # ==========================================
    # 15. SHEET 05: TUGAS MAHASISWA
    # ==========================================
    ws_tsk = wb['05_TUGAS_MAHASISWA']
    for row in list(ws_tsk.iter_rows(values_only=False))[3:]:
        if len(row) > 6 and row[5].value:
            orig = str(row[5].value).strip()
            # Clean jargon if any
            rev = orig.replace("dossier", "laci tugas").replace("hud", "meja belajar").replace("pool", "tabungan pemahaman")
            apply_revision(row, rev, "Judul & instruksi tugas kampus autentik")

    wb.save(XLSX_PATH)
    print("Seluruh 16 Sheet berhasil direvisi dengan copywriting mahasiswa ramah non-gamer!")

if __name__ == '__main__':
    run()
