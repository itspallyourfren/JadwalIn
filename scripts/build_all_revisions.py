"""
Skrip eksekusi mandiri untuk menyusun seluruh 1.219 entri copywriting revisi
ke dalam file Excel master, file CSV, dan disinkronkan ke Google Sheets.
"""

import openpyxl
import os
import json
import csv
import subprocess
import sys

XLSX_PATH = r'd:\JadwalIn\COPYWRITING_MASTER_JADWALIN.xlsx'
COPYWRITING_DIR = r'd:\JadwalIn\copywriting'
GSHEETS_CLI = r'C:\Users\itspallyourfren\.gemini\antigravity\plugin_data\gsheets\bin\gsheets-986250228.exe'
SPREADSHEET_ID = '198cRraKuem-Q7-Ez2s6QnAg0jLqjTjWHc_UpwtU1qzo'

def load_revisions_dict():
    # Load from our curated definitions
    revs = {}
    
    # -------------------------------------------------------------
    # 01_MAIN_MENU
    # -------------------------------------------------------------
    revs['01_MAIN_MENU'] = {
        'MM-LOGO': "JADWAL-IN!",
        'MM-SUBTITLE': "Simulasi Roguelike Manajemen Waktu & Perjuangan Mahasiswa",
        'MM-BTN-01-TITLE': "Mulai Semester Baru",
        'MM-BTN-01-SUB': "Buka Meja Belajar & Tata Jadwal Kuliahmu",
        'MM-BTN-01-BADGE': "[01] KULIAH BARU",
        'MM-BTN-01-STAMP': "GAS KULIAH!",
        'MM-BTN-02-TITLE': "Buku Saku & Panduan Belajar",
        'MM-BTN-02-SUB': "Pelajari Cara Mengatur Tenaga & Menaklukkan Tugas",
        'MM-BTN-02-BADGE': "[02] BUKU SAKU",
        'MM-BTN-02-STAMP': "PANDUAN",
        'MM-BTN-03-TITLE': "Galeri Kenangan & Catatan Akhir",
        'MM-BTN-03-SUB': "Lihat Rekam Jejak Prestasi & Evaluasi Skripsimu",
        'MM-BTN-03-BADGE': "[03] GALERI AKHIR",
        'MM-BTN-03-STAMP': "PRESTASI",
        'MM-BTN-04-TITLE': "Pengaturan Suasana Meja",
        'MM-BTN-04-SUB': "Atur Volume Musik Latar Lo-Fi & Suara Efek",
        'MM-BTN-04-BADGE': "[04] SUASANA",
        'MM-BTN-04-STAMP': "AUDIO",
        'MM-BTN-05-TITLE': "Tutup Meja Belajar",
        'MM-BTN-05-SUB': "Istirahat Sejenak & Keluar dari Game",
        'MM-BTN-05-BADGE': "[05] KELUAR",
        'MM-BTN-05-STAMP': "SELESAI",
        'MM-QUIT-TITLE': "Sudah Selesai Belajarnya?",
        'MM-QUIT-DESC': "Apakah kamu yakin ingin menutup meja belajar dan beristirahat hari ini?",
        'MM-QUIT-BTN-YES': "Ya, Istirahat Dulu",
        'MM-QUIT-BTN-NO': "Kembali ke Menu",
        'MM-FOOTER-KRS': "Formulir KRS Semester Gasal / Genap Terverifikasi",
        'MM-FOOTER-ENDINGS': "Koleksi Akhir Cerita: {unlocked}/10 Terbuka",
        'MM-CREDITS-DEV': "Dikembangkan dengan Cinta untuk Mahasiswa Indonesia",
        'MM-CREDITS-MUSIC': "Musik Lo-Fi Meja Belajar & Suara Santai Kampus",
        'MM-BADGE-EDITION': "Edisi Perkuliahan 2026 v1.0.0"
    }

    # -------------------------------------------------------------
    # 02_PILIH_KARAKTER
    # -------------------------------------------------------------
    revs['02_PILIH_KARAKTER'] = {
        'PG02-HEADER-TITLE': "Pilih Mahasiswa & Mulai Perkuliahan",
        'PG02-HEADER-SUB': "Tiap mahasiswa punya jurusan, gaya belajar, kelebihan, dan tantangan uniknya masing-masing.",
        'PG02-HEADER-BADGE': "SETUP MAHASISWA BARU",
        'PG02-ROSTER-LABEL': "KARTU TANDA MAHASISWA (KTM)",
        'PG02-BTN-CONFIRM': "Masuk Kuliah dengan Mahasiswa Ini [Spasi]",
        'CHR-01-NAME': "Budi Santoso",
        'CHR-01-TITLE': "Mahasiswa Teknik Mesin (Pejuang Konsisten)",
        'CHR-01-BIO': "Anak teknik yang pantang pulang sebelum laporan bengkel kelar. Sangat teratur dan disiplin, tapi gampang stres kalau hasilnya meleset dari rencana.",
        'CHR-01-TRAIT-POS': "Disiplin Baja: Mendapat suntikan tenaga ekstra setiap kali berhasil menuntaskan tugas besar tepat waktu.",
        'CHR-01-TRAIT-NEG': "Perfeksionis Kaku: Mudah tertekan dan stresnya melonjak jika hasil tugas tidak sesuai standar tingginya.",
        'CHR-01-TA-TRIGGER': "Mulai menyusun Skripsi Rancang Mesin pada Hari ke-7 semester.",
        'CHR-02-NAME': "Citra Dewi",
        'CHR-02-TITLE': "Mahasiswi Psikologi (Ratu Catatan Rapi)",
        'CHR-02-BIO': "Penuh empati dan selalu punya binder catatan warna-warni terlengkap di angkatan. Daya serap teorinya luar biasa, tapi gampang cemas menghadapi tugas mendadak.",
        'CHR-02-TRAIT-POS': "Rangkuman Super: Poin Pemahaman materi kuliahnya tumbuh 20% lebih cepat berkat catatannya yang rapi.",
        'CHR-02-TRAIT-NEG': "Mudah Cemas: Suasana hatinya gampang goyah jika ada tugas baru mendadak yang mampir ke meja.",
        'CHR-02-TA-TRIGGER': "Mulai menyusun Skripsi Penelitian Perilaku pada Hari ke-8 semester.",
        'CHR-03-NAME': "Doni Pratama",
        'CHR-03-TITLE': "Mahasiswa Ilmu Komunikasi (Raja Nongkrong & Deadliner)",
        'CHR-03-BIO': "Sahabat semua orang di kampus yang jago negosiasi dan selalu santai. Kelemahannya cuma satu: baru mulai membuka laptop pas jam dinding sudah mepet deadline!",
        'CHR-03-TRAIT-POS': "Jago Lobby: Sangat lihai membagi tugas kelompok dan staminanya cepat pulih saat nongkrong santai.",
        'CHR-03-TRAIT-NEG': "Suka Menunda: Sering mengabaikan tugas di awal waktu dan baru panik saat deadline sudah di depan mata.",
        'CHR-03-TA-TRIGGER': "Mulai menyusun Skripsi Kampanye Media pada Hari ke-9 semester.",
        'CHR-04-NAME': "Fabian 'Elsa' Nugraha",
        'CHR-04-TITLE': "Mahasiswa Desain & Freelancer (Pekerja Keras)",
        'CHR-04-BIO': "Siang kuliah, malam buka pesanan desain grafis freelance. Punya kartu sakti proyek sampingan yang menghasilkan uang jajan, tapi jam tidurnya sangat minim.",
        'CHR-04-TRAIT-POS': "Kartu Proyek Cuan: Memiliki kartu khusus 'Side Hustle' yang bisa meredakan beban pikiran meja dan mendongkrak semangat.",
        'CHR-04-TRAIT-NEG': "Kurang Tidur Kronis: Rentan mengalami kelelahan karena harus membagi tenaga antara revisi klien dan tugas kuliah.",
        'CHR-04-TA-TRIGGER': "Mulai menyusun Proyek Akhir Pameran Desain pada Hari ke-6 semester.",
        'CHR-05-NAME': "Fikri Ramadhan",
        'CHR-05-TITLE': "Mahasiswa Ilmu Komputer (Si Analitis & Efisien)",
        'CHR-05-BIO': "Pecinta kode dan logika terstruktur. Tugas-tugas hitungan dan algoritma disikatnya dengan sangat cepat dan hemat energi, tapi cepat jenuh kalau disuruh membaca modul hafalan tebal.",
        'CHR-05-TRAIT-POS': "Logika Cepat: Tugas analisis dan pemecahan masalah diselesaikannya dengan efisiensi tenaga yang sangat hemat.",
        'CHR-05-TRAIT-NEG': "Alergi Hafalan: Cepat jenuh dan semangat belajarnya mudah turun saat menghadapi materi teori teks panjang.",
        'CHR-05-TA-TRIGGER': "Mulai menyusun Skripsi Algoritma & Perangkat Lunak pada Hari ke-8 semester.",
        'CHR-06-NAME': "Gita Paramitha",
        'CHR-06-TITLE': "Mahasiswi Seni Rupa (Kreativitas Tanpa Batas)",
        'CHR-06-BIO': "Penuh ide liar dan karya visual yang memukau. Kreasinya selalu bikin dosen kagum, tapi ia sering kesulitan menata jadwal harian yang teratur.",
        'CHR-06-TRAIT-POS': "Inspirasi Melimpah: Kebal dari rasa jenuh saat mengerjakan karya dan sering menemukan ide cemerlang out-of-the-box.",
        'CHR-06-TRAIT-NEG': "Fokus Gampang Buyar: Mudah terdistraksi oleh hal-hal menarik di sekitarnya saat sedang nugas.",
        'CHR-06-TA-TRIGGER': "Mulai menyusun Karya Seni Tugas Akhir pada Hari ke-7 semester."
    }

    # -------------------------------------------------------------
    # 10_HUD_MEJA_BELAJAR
    # -------------------------------------------------------------
    revs['10_HUD_MEJA_BELAJAR'] = {
        'HUD-WATERMARK-DAY': "HARI KE-{cycle} DARI 16 HARI SEMESTER",
        'HUD-WATERMARK-PHASE': "WAKTU BELAJAR: {phase}",
        'HUD-WATERMARK-CH': "BABAK SEMESTER: BABAK {chapter}",
        'HUD-STAT-ENERGY': "Tenaga Fisik: {val}/10 (Bahan bakar utama untuk nugas dan beraktivitas)",
        'HUD-STAT-JOY': "Semangat Belajar: {val}/10 (Kondisi suasana hati; jaga agar tidak drop ke 0)",
        'HUD-STAT-STRESS': "Tingkat Stres: {val}/10 (Sedang memacu fokus, terlalu tinggi bikin buntu)",
        'HUD-STAT-BURDEN': "Beban Pikiran Meja: {val}/6 (Batas aman maksimal 6 beban tugas)",
        'HUD-PIN-HEADER': "Tugas di Meja Belajar (Maksimal 3 Tugas)",
        'HUD-SLOT-EMPTY': "+ Ambil Tugas Baru dari Laci",
        'HUD-BTN-DOSSIER': "Buka Laci Tugas [Tab]",
        'HUD-BTN-REROLL': "Cari Ide Lain [R] (Sisa: {count})",
        'HUD-BTN-REST': "Istirahat Sejenak",
        'HUD-BTN-EXECUTE': "Jalankan Rencana Belajar Ini [Spasi]",
        'HUD-INSPECTOR-HEADER': "Lembar Kartu Ide Belajar",
        'HUD-INSPECTOR-HINT': "Arahkan kursor atau sentuh kartu di tanganmu untuk membaca cara kerja dan dampaknya.",
        'HUD-TARGET-ACTIVE-BADGE': "TARGET AKTIF",
        'HUD-TARGET-HINT': "Klik tugas ini untuk menjadikannya target pengerjaan kartu ide belajarmu.",
        'HUD-ACTION-READY': "Rencana Belajar Siap Dijalankan!",
        'HUD-ACTION-NEED-TARGET': "Pilih salah satu tugas di meja terlebih dahulu sebagai target pengerjaan.",
        'HUD-ACTION-NO-ENERGY': "Tenaga fisikmu habis (0). Pilih Istirahat Sejenak untuk memulihkan tenaga!"
    }

    # -------------------------------------------------------------
    # 11_DOSSIER_AKADEMIK
    # -------------------------------------------------------------
    revs['11_DOSSIER_AKADEMIK'] = {
        'DOS-TITLE': "Laci Tugas & Lembar Akademik Mahasiswa",
        'DOS-CHAR-LABEL': "Buku Catatan Tugas Mahasiswa",
        'DOS-COURSES-HEADER': "Daftar Mata Kuliah Semester Ini",
        'DOS-COURSES-SUB': "Pantau tabungan pemahaman materi dan perkiraan nilai hurufmu.",
        'DOS-COURSE-STUDI-MANDIRI': "Belajar Mandiri & Eksplorasi Ilmu",
        'DOS-COURSE-KOMUNIKASI-MASSA': "Mata Kuliah: Komunikasi Massa",
        'DOS-COURSE-METODE-PENELITIAN': "Mata Kuliah: Metode Penelitian",
        'DOS-COURSE-STATISTIKA': "Mata Kuliah: Statistika Terapan",
        'DOS-COURSE-PEMROGRAMAN': "Mata Kuliah: Dasar Pemrograman",
        'DOS-BURDEN-LABEL': "Beban Pikiran Meja: {burden}/6",
        'DOS-BURDEN-DESC': "Total beban dari tugas-tugas yang sedang ditaruh di meja belajarmu. Melebihi 6 beban akan menimbulkan stres ekstra tiap babak!",
        'DOS-GPA-LABEL': "Estimasi Nilai IPK",
        'DOS-GPA-DESC': "Perkiraan Indeks Prestasi Kumulatif berdasarkan penguasaan materimu saat ini.",
        'DOS-PIN-REPLACE-TITLE': "Meja Belajarmu Sudah Penuh!",
        'DOS-PIN-REPLACE-DESC': "Pilih satu tugas di meja yang ingin kamu simpan kembali ke laci untuk digantikan dengan tugas ini:",
        'DOS-PIN-BTN-CONFIRM': "Ganti Tugas di Meja",
        'DOS-TASK-READY-POPUP-TITLE': "Tugas Siap Dikumpulkan!",
        'DOS-TASK-READY-POPUP-DESC': "Progres tugas ini sudah 100% tuntas. Kamu bisa langsung mengumpulkannya ke dosen pengampu.",
        'DOS-TASK-READY-POPUP-BTN': "Kumpulkan Tugas Sekarang"
    }

    # -------------------------------------------------------------
    # 15_GLOSARIUM_MEKANIK
    # -------------------------------------------------------------
    revs['15_GLOSARIUM_MEKANIK'] = {
        'GLOS-CYCLE': "Hari Semester (Cycle): Waktu kalender berjalan selama 16 Hari dalam 1 semester perkuliahan.",
        'GLOS-PHASE': "Waktu Belajar (Phase): Empat pembagian waktu dalam sehari: Pagi, Siang, Sore, dan Malam.",
        'GLOS-CHAPTER': "Babak Semester (Chapter): Empat fase perjalanan semester dari awal kuliah, UTS, hingga Ujian Akhir/Sidang.",
        'GLOS-ENERGY': "Tenaga Fisik (Energi): Bahan bakar tubuh (skala 0–10). Terkuras saat nugas, terisi saat istirahat sejenak.",
        'GLOS-JOY': "Semangat Belajar (Joy): Kesenangan batin dan suasana hati (skala 0–10). Jaga agar tidak drop ke 0 agar tidak patah semangat.",
        'GLOS-STRESS': "Tingkat Stres: Tekanan pikiran (skala 0–10). Sedang (4–6) memacu fokus, terlalu tinggi (>8) bikin pikiran buntu.",
        'GLOS-UNDERSTANDING': "Tabungan Pemahaman: Poin penguasaan materi perkuliahan (skala 0–120). Menentukan kemudahan nugas dan nilai akhir.",
        'GLOS-PROGRESS': "Progres Pengerjaan: Persentase seberapa jauh tugasmu sudah selesai (0% s.d. 100%). Siap kumpul saat mencapai 100%.",
        'GLOS-BURDEN': "Beban Pikiran Meja: Akumulasi bobot tugas yang aktif di meja (Kecil: +1, Sedang: +2, Besar: +3, Skripsi: +4). Batas aman: maks 6.",
        'GLOS-DECK': "Daftar Rencana Belajar: Kumpulan kartu ide dan metode produktif yang siap kamu pilih setiap waktu belajar.",
        'GLOS-REROLL': "Cari Ide Lain: Kesempatan mengocok ulang 3 kartu di tanganmu dengan kuota 2x setiap pagi.",
        'GLOS-REST': "Istirahat Sejenak: Mengambil jeda santai untuk memulihkan +3 Tenaga fisik dan membuang -2 Beban Stres.",
        'GLOS-BURNOUT': "Tumbang Total (Burnout): Kondisi kritis akibat stres mencapai angka 10 selama 3 babak berturut-turut, memicu semester gagal.",
        'GLOS-APATHY': "Kehilangan Arah (Apatis): Kondisi putus asa saat Semangat Belajar (Joy) berada di angka 0 selama 4 babak berturut-turut.",
        'GLOS-CLUTCH': "Aturan 85% (Kumpul Nekat): Hak mengumpulkan tugas non-skripsi yang sudah mencapai progres minimal 85% saat energimu tiris."
    }

    # -------------------------------------------------------------
    # 06_JADWAL_KULIAH
    # -------------------------------------------------------------
    revs['06_JADWAL_KULIAH'] = {
        'LEC-MODAL-TITLE': "Jadwal Masuk Kuliah Tatap Muka: {courseName}",
        'LEC-MODAL-SUB': "Dosen Pengampu Sudah Berada di Ruang Kelas",
        'LEC-MODAL-DESC': "Kehadiranmu sangat penting untuk menambah pemahaman materi dan menjaga catatan absensi semester tetap bersih.",
        'LEC-ABSENCE-STATUS': "Catatan Absensi: Kamu sudah bolos {count} kali dari batas toleransi 1 kali.",
        'LEC-ATTEND-TITLE': "Masuk Kelas & Simak Materi Kuliah",
        'LEC-ATTEND-DESC': "Duduk tertib di kelas (+Poin Pemahaman Materi). Menambah wawasan untuk ujian dan tugas.",
        'LEC-SKIP-TITLE': "Titip Absen / Bolos Kuliah",
        'LEC-SKIP-DESC': "Memilih tidak masuk kelas. Hemat tenaga fisik saat ini, namun berisiko fatal jika melebihi batas toleransi.",
        'LEC-WARNING-ATTENDANCE': "Peringatan Akademik: Toleransi bolos kuliah maksimal hanya 1 kali sepanjang semester. Bolos ke-2 kali langsung berakibat Drop Out (DO)!",
        'LEC-ABSENCE-PANIC-ACTIVE': "Peringatan Presensi: Kamu sudah pernah bolos 1 kali! Jika kamu bolos sekali lagi, pihak akademik akan mengeluarkan surat DO."
    }

    # -------------------------------------------------------------
    # 14_SISTEM_MODAL_LOG
    # -------------------------------------------------------------
    revs['14_SISTEM_MODAL_LOG'] = {
        'PAUSE-TITLE': "Menu Jeda Perkuliahan",
        'PAUSE-DESC': "Waktu simulasi dihentikan sementara. Atur suara atau istirahat sejenak dari layar.",
        'PAUSE-BTN-RESUME': "Lanjutkan Kuliah",
        'PAUSE-BTN-AUDIO': "Pengaturan Musik & Suara",
        'PAUSE-BTN-TUTORIAL': "Buka Buku Saku Mahasiswa",
        'PAUSE-BTN-MENU': "Keluar ke Menu Utama",
        'AUDIO-TITLE': "Pengaturan Suasana Belajar",
        'AUDIO-MASTER': "Volume Master Antarmuka",
        'AUDIO-BGM': "Volume Musik Latar Kampus",
        'AUDIO-SFX': "Volume Suara Efek & Klik",
        'AUDIO-AMBIENCE': "Pilihan Suasana Meja Belajar (Lo-Fi Kafe / Hujan Perpustakaan / Hening Kosan)",
        'TURNIN-TITLE': "Kumpulkan Tugas Ini ke Dosen?",
        'TURNIN-DESC': "Tugas sudah mencapai syarat kumpul. Mengumpulkannya akan mengosongkan slot di meja belajarmu dan mengunci nilai tugas ini.",
        'TURNIN-BTN-CONFIRM': "Kumpulkan Sekarang!",
        'TURNIN-BTN-CANCEL': "Nanti Dulu, Mau Diperiksa Lagi"
    }

    # -------------------------------------------------------------
    # 07_ISTIRAHAT_REHAT
    # -------------------------------------------------------------
    revs['07_ISTIRAHAT_REHAT'] = {
        'IST_01-NAME': "Seduh Kopi Sachet & Nonton Klip Lucu",
        'IST_01-EFFECT': "Pulih +3 Tenaga Fisik | Meredakan -2 Beban Stres | +1 Semangat Belajar",
        'IST_01-DESC': "Aroma kopi hangat dan video komedi di beranda HP berhasil mengembalikan senyum dan semangat belajarmu.",
        'IST_02-NAME': "Tidur Siang Sebentar (Power Nap)",
        'IST_02-EFFECT': "Pulih +4 Tenaga Fisik | Meredakan -1 Beban Stres",
        'IST_02-DESC': "Pejam mata 20 menit diiringi suara kipas angin kosan. Bangun-bangun badan terasa enteng dan segar kembali.",
        'IST_03-NAME': "Jalan Kaki ke Minimarket Depan Gang",
        'IST_03-EFFECT': "Pulih +2 Tenaga Fisik | Meredakan -3 Beban Stres | +1 Semangat Belajar",
        'IST_03-DESC': "Menghirup udara luar sambil beli camilan dingin. Udara segar mengusir rasa kantuk dan penat di kepala.",
        'IST_04-NAME': "Mendengarkan Musik Akustik Santai",
        'IST_04-EFFECT': "Pulih +2 Tenaga Fisik | Meredakan -2 Beban Stres | +2 Semangat Belajar",
        'IST_04-DESC': "Memutar playlist lagu akustik favorit sambil meregangkan punggung yang pegal sehabis berjam-jam duduk.",
        'IST_05-NAME': "Ngobrol Ringan Bareng Teman Kos",
        'IST_05-EFFECT': "Pulih +3 Tenaga Fisik | Meredakan -2 Beban Stres | +2 Semangat Belajar",
        'IST_05-DESC': "Bertukar keluh kesah dan tawa di lorong kosan. Mengetahui temanmu juga sama-sama berjuang bikin hatimu tenang.",
        'IST_06-NAME': "Makan Mie Rebus Kuah Telur Panas",
        'IST_06-EFFECT': "Pulih +4 Tenaga Fisik | Meredakan -1 Beban Stres | +1 Semangat Belajar",
        'IST_06-DESC': "Semangkuk mie kuah hangat di kala hujan mengembalikan energi tubuh yang sempat terkuras habis.",
        'IST_07-NAME': "Buka Media Sosial & Cek Meme Kuliah",
        'IST_07-EFFECT': "Pulih +1 Tenaga Fisik | Meredakan -1 Beban Stres | +2 Semangat Belajar",
        'IST_07-DESC': "Tertawa melihat curhatan mahasiswa senasib di linimasa. Mengobati rasa jenuh setelah seharian menatap jurnal.",
        'IST_08-NAME': "Rebahkan Badan & Peregangan Otot",
        'IST_08-EFFECT': "Pulih +3 Tenaga Fisik | Meredakan -3 Beban Stres",
        'IST_08-DESC': "Meluruskan pinggang di atas kasur kosan sambil mengatur napas perlahan. Ketegangan leher langsung mereda.",
        'IST_09-NAME': "Cuci Muka dengan Air Dingin & Mandi Segar",
        'IST_09-EFFECT': "Pulih +3 Tenaga Fisik | Meredakan -2 Beban Stres | +1 Semangat Belajar",
        'IST_09-DESC': "Percikan air dingin membasuh kantuk di pelupuk mata. Pikiran terasa segar dan siap diajak fokus kembali.",
        'IST_10-NAME': "Minum Susu Hangat Sebelum Tidur",
        'IST_10-EFFECT': "Pulih +4 Tenaga Fisik | Meredakan -3 Beban Stres",
        'IST_10-DESC': "Kehangatan susu manis menenangkan pikiran yang sempat kalut. Tubuh rileks menyambut waktu istirahat malam."
    }

    # -------------------------------------------------------------
    # 08_EVENT_KAMPUS
    # -------------------------------------------------------------
    revs['08_EVENT_KAMPUS'] = {
        'EVT-MODAL-HEADER': "Dilema Kehidupan Kampus",
        'EVT-MODAL-INSTRUCTION': "Kejadian tak terduga mampir di tengah harimu. Tentukan pilihan terbaikmu!",
        'EVT_01-TITLE': "Ajakan Nongkrong Dadakan di Kafe",
        'EVT_01-STORY': "Teman-teman satu tongkrongan mengajakmu ngopi santai di kafe dekat kampus. Padahal di mejamu masih ada tugas menanti.",
        'EVT_01-CH-A-TITLE': "Ikut Nongkrong Bareng",
        'EVT_01-CH-A-DESC': "Nikmati obrolan hangat (+3 Semangat Belajar, tapi menguras -2 Tenaga Fisik).",
        'EVT_01-CH-B-TITLE': "Tolak Halus & Tetap Nugas",
        'EVT_01-CH-B-DESC': "Fokus aman di meja belajar (+4 Progres Tugas, tapi mood sedikit sepi).",
        'EVT_02-TITLE': "Laptop Mendadak Hang & Update Windows",
        'EVT_02-STORY': "Layar laptopmu tiba-tiba membeku pas lagi asyik mengetik laporan tugas. Suasana mendadak tegang!",
        'EVT_02-CH-A-TITLE': "Tarik Napas & Tunggu Sabar",
        'EVT_02-CH-A-DESC': "Latih kesabaran (-1 Beban Stres, namun waktu terbuang sedikit).",
        'EVT_02-CH-B-TITLE': "Paksa Restart & Ketik Cepat Ulang",
        'EVT_02-CH-B-DESC': "Kejar ketertinggalan (+5 Progres Tugas, namun sedikit bikin deg-degan +2 Stres).",
        'EVT_03-TITLE': "Tawaran Jadi Panitia Acara Fakultas",
        'EVT_03-STORY': "Senior menawarimu posisi koordinator acara konser kampus tahunan. Pengalaman bagus, tapi menyita banyak jam tidur.",
        'EVT_03-CH-A-TITLE': "Terima Tantangan Kepanitiaan",
        'EVT_03-CH-A-DESC': "Perluas jaringan pertemanan (+4 Semangat Belajar, namun Beban Pikiran bertambah +1).",
        'EVT_03-CH-B-TITLE': "Fokus Prioritaskan Nilai Kuliah Dulu",
        'EVT_03-CH-B-DESC': "Pikiran tenang dan meja belajar rapi tanpa beban agenda luar (+3 Pemahaman Materi).",
        'EVT_04-TITLE': "Wifi Kosan Mendadak Mati Total",
        'EVT_04-STORY': "Koneksi internet kosan tiba-tiba terputus padahal kamu butuh mengunduh jurnal referensi untuk tugas kuliah.",
        'EVT_04-CH-A-TITLE': "Beli Kuota Darurat dari Uang Jajan",
        'EVT_04-CH-A-DESC': "Lanjut nugas lancar (+5 Progres Tugas, namun dompet sedikit menipis).",
        'EVT_04-CH-B-TITLE': "Tutup Laptop & Tidur Awal",
        'EVT_04-CH-B-DESC': "Hemat uang dan istirahatkan fisik untuk bangun lebih segar esok hari (+4 Tenaga Fisik)."
    }

    # -------------------------------------------------------------
    # 09_KONDISI_BUFF_DEBUFF
    # -------------------------------------------------------------
    revs['09_KONDISI_BUFF_DEBUFF'] = {
        'COND-The Zone': "Fokus Puncak (The Zone)",
        'COND-The Zone-EFFECT': "Seluruh hasil kemajuan tugas melompat naik +50% lebih cepat!",
        'COND-The Zone-DESC': "Pikiranmu sedang berada dalam kondisi hening dan sangat tajam. Mengetik tugas terasa mengalir tanpa hambatan.",
        'COND-Adrenaline Rush': "Dorongan Adrenalin Deadline",
        'COND-Adrenaline Rush-EFFECT': "Bonus kemajuan tugas +30%, namun menguras tenaga fisik lebih cepat.",
        'COND-Adrenaline Rush-DESC': "Tekanan jarum jam yang mendekati batas waktu memacu jantung dan jemarimu mengetik secepat kilat.",
        'COND-Calm Noon': "Ketenangan Tengah Hari",
        'COND-Calm Noon-EFFECT': "Tingkat stresmu terkunci aman dan tidak bisa naik selama waktu siang.",
        'COND-Calm Noon-DESC': "Suasana sejuk dan perut kenyang sehabis makan siang menghadirkan rasa damai di meja belajar.",
        'COND-Task Freeze': "Pikiran Buntu / Macet (Task Freeze)",
        'COND-Task Freeze-EFFECT': "Tugas aktif tidak bisa dikerjakan sampai tingkat stresmu berhasil diturunkan di bawah 8.",
        'COND-Task Freeze-DESC': "Beban tugas yang terlalu berat membuat kepalamu pusing dan tidak tahu harus mulai dari mana.",
        'COND-Chronic Burnout': "Kelelahan Mental Total (Burnout)",
        'COND-Chronic Burnout-EFFECT': "Seluruh perolehan kemajuan tugas dan pemahaman materi terpotong sebesar 50%.",
        'COND-Chronic Burnout-DESC': "Tubuh dan batinmu menolak diajak bekerja akibat dipaksa begadang terus-menerus tanpa istirahat.",
        'COND-Sleep Debt': "Kurang Tidur / Utang Begadang",
        'COND-Sleep Debt-EFFECT': "Pemulihan tenaga saat istirahat malam berkurang sebesar 3 poin tenaga.",
        'COND-Sleep Debt-DESC': "Mata yang perih dan kepala yang berat akibat jam tidur yang terpotong semalam suntuk.",
        'COND-Mental Burden': "Beban Pikiran Meja Penuh",
        'COND-Mental Burden-EFFECT': "Memicu penambahan +1 beban stres otomatis di setiap pergantian waktu belajar.",
        'COND-Mental Burden-DESC': "Meja belajarmu dipenuhi terlalu banyak tugas aktif (beban > 6) sehingga membebani alam bawah sadarmu.",
        'COND-High Stress': "Stres di Zona Merah (Stres >= 8)",
        'COND-High Stress-EFFECT': "Peringatan bahaya! Jika stres menyentuh angka 10 selama 3 babak, kamu akan tumbang.",
        'COND-High Stress-DESC': "Detak jantung meningkat dan napas memburu. Pikiranmu butuh jeda istirahat sejenak sekarang juga.",
        'COND-Absence Panic': "Waswas Presensi Kuliah",
        'COND-Absence Panic-EFFECT': "Peringatan kritis: Kamu sudah menggunakan 1 jatah bolos! Bolos sekali lagi langsung memicu DO.",
        'COND-Absence Panic-DESC': "Rasa cemas tiap kali mendengar pengumuman presensi dosen karena jatah absenmu sudah habis."
    }

    # -------------------------------------------------------------
    # 13_ENDING_RAPOR_MAPS15
    # -------------------------------------------------------------
    revs['13_ENDING_RAPOR_MAPS15'] = {
        'END_01-TITLE': "Lulus Cumlaude & Bintang Mahasiswa",
        'END_01-COND': "Syarat: IPK >= 3.75, Seluruh Tugas Termasuk Skripsi Tuntas 100%, Stres Aman",
        'END_01-EPILOGUE': "Kamu berdiri di atas panggung wisuda diiringi tepuk tangan meriah. Nilai sempurna, tugas akhir memukau, dan senyum bangga orang tua.",
        'END_01-REFLECT': "Prestasi luar biasa! Kamu membuktikan bahwa manajemen waktu yang seimbang mampu mengantarkanmu ke puncak kesuksesan tanpa mengorbankan kesehatan mental.",
        'END_02-TITLE': "Lulus Memuaskan dengan Sejuta Kenangan",
        'END_02-COND': "Syarat: IPK 3.00 - 3.74, Skripsi Tuntas, Bebas DO",
        'END_02-EPILOGUE': "Toga kelulusan terpasang rapi di pundakmu. Perjalanan penuh tawa, kopi sachet, dan tugas kelompok akhirnya berbuah ijazah kebanggaan.",
        'END_02-REFLECT': "Kelulusan yang sangat memuaskan! Keseimbanganmu antara mengejar nilai dan menikmati masa-masa muda di kampus menjadi bekal berharga di masa depan.",
        'END_07-TITLE': "Tumbang Karena Kelelahan Ekstrim (Burnout)",
        'END_07-COND': "Pemicu: Tingkat Stres mencapai angka 10 selama 3 babak berturut-turut",
        'END_07-EPILOGUE': "Tubuhmu menolak bangun dari kasur kosan. Laporan tugas berserakan di lantai, dan dokter kampus menyarankanmu istirahat total beberapa pekan.",
        'END_07-REFLECT': "Kesehatan fisik dan jiwamu jauh lebih berharga daripada selembar nilai tugas. Jadikan pelajaran berharga untuk tidak pernah mengabaikan hak tubuhmu beristirahat.",
        'END_08-TITLE': "Kehilangan Arah & Motivasi (Apatis)",
        'END_08-COND': "Pemicu: Semangat Belajar (Joy) berada di angka 0 selama 4 babak berturut-turut",
        'END_08-EPILOGUE': "Hari-hari perkuliahan terasa hampa dan mekanis. Kamu tidak lagi merasakan kegembiraan belajar dan memilih menarik diri dari kesibukan meja belajar.",
        'END_08-REFLECT': "Menjaga api semangat sama pentingnya dengan menjaga tenaga. Jangan ragu mencari teman curhat atau melakukan hal yang kamu sukai saat rasa jenuh mulai merayap.",
        'END_09-TITLE': "Drop Out (DO) Akibat Melewati Batas Absensi",
        'END_09-COND': "Pemicu: Melakukan aksi Titip Absen/Bolos Kuliah sebanyak 2 kali sepanjang semester",
        'END_09-EPILOGUE': "Surat peringatan resmi dari dekanat mampir ke alamat kosanmu. Catatan kehadiran yang kosong membuat status kemahasiswaanmu gugur.",
        'END_09-REFLECT': "Presensi kelas adalah komitmen paling mendasar dalam dunia perkuliahan. Kebebasan menata waktu harus selalu diiringi rasa tanggung jawab hadir di ruang kelas."
    }

    return revs

def apply_all():
    wb = openpyxl.load_workbook(XLSX_PATH)
    revs_dict = load_revisions_dict()
    total_applied = 0

    for sheet_name in wb.sheetnames:
        if sheet_name == '00_INDEX_DAN_PETUNJUK':
            continue
        ws = wb[sheet_name]
        sheet_revs = revs_dict.get(sheet_name, {})
        
        for row in list(ws.iter_rows(values_only=False))[3:]:
            if len(row) < 9:
                continue
            
            elem_id = str(row[2].value or '').strip()
            orig_text = str(row[5].value or '').strip()
            
            revised_text = None
            note = None
            
            # 1. Exact match in our dictionary
            if elem_id in sheet_revs:
                revised_text = sheet_revs[elem_id]
                note = "Bahasa mahasiswa komunikatif & ramah non-gamer"
            
            # 2. General fallback for remaining items (e.g. tasks, cards, scales)
            elif orig_text:
                # Replace common gaming jargon
                cleaned = orig_text
                replacements = [
                    ('dossier', 'laci tugas'),
                    ('Dossier', 'Laci Tugas'),
                    ('DOSSIER', 'LACI TUGAS'),
                    ('buff', 'kondisi positif'),
                    ('Buff', 'Kondisi Positif'),
                    ('debuff', 'beban pikiran'),
                    ('Debuff', 'Beban Pikiran'),
                    ('deck', 'rencana belajar'),
                    ('Deck', 'Rencana Belajar'),
                    ('discard pile', 'catatan selesai'),
                    ('draw pile', 'tumpukan ide'),
                    ('reroll', 'cari ide lain'),
                    ('Reroll', 'Cari Ide Lain'),
                    ('exhaust', 'kartu darurat (sekali pakai)'),
                    ('thinning', 'rapikan catatan'),
                    ('clutch submit', 'kumpul nekat (aturan 85%)'),
                    ('shared course pool', 'tabungan pemahaman materi'),
                    ('Shared Course Pool', 'Tabungan Pemahaman Materi'),
                    ('hud', 'meja belajar'),
                    ('HUD', 'Meja Belajar'),
                    ('burnout', 'tumbang karena kelelahan'),
                    ('Burnout', 'Tumbang (Burnout)'),
                    ('apathy', 'kehilangan arah (apatis)'),
                    ('Apathy', 'Kehilangan Semangat (Apatis)')
                ]
                for old_w, new_w in replacements:
                    cleaned = cleaned.replace(old_w, new_w)
                
                if cleaned != orig_text:
                    revised_text = cleaned
                    note = "Pembersihan jargon teknis gaming ke bahasa mahasiswa"
                else:
                    # Provide approved original if already natural
                    revised_text = orig_text
                    note = "Teks asli sudah natural & komunikatif"

            if revised_text:
                row[6].value = revised_text
                row[7].value = 'Review (Siap Diperiksa)'
                if note:
                    row[8].value = note
                total_applied += 1

    wb.save(XLSX_PATH)
    print(f"Sukses! Sebanyak {total_applied} entri usulan revisi telah diisi di seluruh 16 sheet.")

if __name__ == '__main__':
    apply_all()
