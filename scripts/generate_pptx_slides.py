# scripts/generate_pptx_slides.py
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

PPTX_OUT_LOCAL = "d:/JadwalIn/docs/PANDUAN_PRESENTASI_JADWALIN.pptx"
PPTX_OUT_DEST = "D:/Documents/JadwalIn Additional/PANDUAN_PRESENTASI_JADWALIN.pptx"

# School Notebook & Stationery Pastel Palette (Warm Cream, Pastel Brown/Tan, Red & Yellow Accents)
C_PAPER_CREAM = RGBColor(0xFA, 0xF6, 0xEE)
C_PAPER_WARM = RGBColor(0xF3, 0xEA, 0xDF)
C_CARD_WHITE = RGBColor(0xFF, 0xFF, 0xFF)
C_BINDER_BROWN = RGBColor(0x5C, 0x3D, 0x24)
C_INK_DARK = RGBColor(0x3D, 0x26, 0x14)
C_INK_MUTED = RGBColor(0x6D, 0x50, 0x39)
C_BORDER_TAN = RGBColor(0xD4, 0xC3, 0xA3)

# Tolerated Pastel Red & Yellow Accents + Card Stat Colors
C_ACCENT_RED = RGBColor(0xB9, 0x1C, 0x1C)
C_PASTEL_RED = RGBColor(0xFE, 0xE2, 0xE2)
C_ACCENT_YELLOW = RGBColor(0xD9, 0x77, 0x06)
C_PASTEL_YELLOW = RGBColor(0xFE, 0xF3, 0xC7)
C_STAT_BLUE = RGBColor(0x1D, 0x4E, 0xD8)
C_STAT_GREEN = RGBColor(0x15, 0x80, 0x3D)
C_STAT_PURPLE = RGBColor(0x7E, 0x22, 0xCE)

slides_data = [
    # 1. Cover
    {
        "layout": "cover",
        "kicker": "BUKU CATATAN PANDUAN PESERTA · SIMULASI RPG MAHASISWA",
        "title": "Selamat Datang di Jadwal-In!",
        "subtitle": "Simulasi Perjuangan Satu Semester Mahasiswa dari Balik Meja Belajar",
        "body": "Rasakan serunya mengatur jadwal kuliah, mencicil tugas & skripsi, memilih kartu teknik belajar, serta menjaga kewarasan mental selama 16 Hari penuh!",
        "asset_note": "[TEMPAT ASET: Masukkan Logo Jadwal-In! & Ilustrasi Meja Belajar di Sini]",
        "notes": "Slide 1: Sambut peserta dan perkenalkan Jadwal-In! sebagai game simulasi kehidupan kuliah."
    },
    # 2. Cerita & Background Game
    {
        "layout": "two_col_asset",
        "badge": "PENGENALAN GAME",
        "title": "Cerita & Dunia Game: 16 Hari di Meja Belajar",
        "subtitle": "Bagaimana rasanya menjalani satu semester penuh sebagai mahasiswa?",
        "points": [
            "• Peranmu: Kamu berperan sebagai seorang mahasiswa yang baru memulai semester baru dengan berbagai target mata kuliah.",
            "• Durasi 1 Semester = 16 Hari (Cycle): Terbagi menjadi 4 Chapter (Awal Semester, Tengah Semester/UTS, Minggu Kritis, hingga Minggu Ujian Akhir/UAS).",
            "• Panggung Meja Belajar: Seluruh aktivitasmu berlangsung dari meja belajar kosan — mulai dari membuka berkas tugas, memilih teknik belajar, berangkat kuliah, hingga memilih cara beristirahat."
        ],
        "asset_title": "📸 TEMPAT ASET / SCREENSHOT",
        "asset_desc": "[Masukkan Background Kamar Kos / Meja Belajar Mahasiswa]",
        "notes": "Slide 2: Jelaskan latar belakang cerita game tanpa membahas teori psikologi prokrastinasi."
    },
    # 3. Tujuan Utama Game
    {
        "layout": "two_col_cards",
        "badge": "MISI UTAMA MAHASISWA",
        "title": "Tujuan Utama: Apa yang Harus Kamu Capai?",
        "subtitle": "Empat misi utama agar kamu berhasil lulus wisuda di akhir semester",
        "left_title": "🎯 Target Kelulusan (Menang)",
        "left_bg": C_PASTEL_YELLOW,
        "left_body": "1. Bertahan Hidup 16 Hari:\n   Jalani semester dari Hari ke-1 hingga Hari ke-16 Malam selesai.\n\n2. Tuntaskan Tugas & Skripsi (Tugas Akhir):\n   Selesaikan tugas kuliahmu dan pastikan Tugas Akhir (Skripsi) terkumpul sebelum semester berakhir.\n\n3. Raih IPK Minimal 2.00:\n   Kumpulkan poin pemahaman mata kuliah agar mendapat Nilai Huruf terbaik (A s.d. C).",
        "right_title": "⚠️ Bahaya Drop Out (Jangan Sampai Kalah!)",
        "right_bg": C_PASTEL_RED,
        "right_body": "1. Jangan Burnout Total:\n   Jangan biarkan Stres mentok di angka 10 selama 3 babak berturut-turut.\n\n2. Jangan Kehilangan Semangat (Apatis):\n   Jangan biarkan Joy menyentuh angka 0 selama 4 babak berturut-turut.\n\n3. Jangan Bolos Kuliah >= 2 Kali:\n   Jatah bolos kuliah maksimal hanya 1x se-semester!",
        "notes": "Slide 3: Tekankan 3 syarat lulus dan 3 larangan utama agar peserta tahu tujuan bermain."
    },
    # 4. Karakter 1: Raden
    {
        "layout": "character",
        "badge": "PROFIL KARAKTER 1 / 6",
        "name": "Raden — Sang Social Butterfly",
        "meta": "Fakultas Ilmu Komunikasi (Humas) · MBTI: ENFJ · Beban: 20 SKS",
        "stats": "⚡ Energi Awal: 9/10   |   ★ Joy Awal: 6/10   |   ⚠ Stres Awal: 0/10   |   Skripsi: Hari 8–9",
        "story": "Mahasiswa humas yang supel, aktif di kampus, dan mudah bergaul. Raden paling bersemangat dan mudah menyerap wawasan baru saat berkumpul dan ngobrol santai bareng teman-temannya.",
        "plus": "(+) Kelebihan (Social Butterfly): Aksi istirahat 'Nongkrong' atau 'Nongkrong Kemaleman' memberikan bonus ekstra +2 Joy dan +7 Poin Pemahaman mata kuliah acak.",
        "minus": "(-) Kelemahan: Cepat lelah jika belajar sendirian di larut malam — memainkan kartu teknik apa pun di babak Malam memakan ekstra +1 Energi.",
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Karakter Raden (CHR-01) di Sini]",
        "notes": "Slide 4: Perkenalkan Raden, cocok untuk peserta yang suka main aman dengan Joy tinggi lewat nongkrong."
    },
    # 5. Karakter 2: Nirmala
    {
        "layout": "character",
        "badge": "PROFIL KARAKTER 2 / 6",
        "name": "Nirmala — Sang Nocturnal Muse",
        "meta": "Fakultas Ilmu Budaya (Sastra Indonesia) · MBTI: INFP · Beban: 21 SKS",
        "stats": "⚡ Energi Awal: 7/10   |   ★ Joy Awal: 5/10   |   ⚠ Stres Awal: 1/10   |   Skripsi: Hari 9–12",
        "story": "Mahasiswa sastra yang puitis dan kontemplatif. Nirmala baru menemukan fokus dan inspirasi terbaiknya saat suasana malam sudah hening, namun selalu mengantuk di pagi hari.",
        "plus": "(+) Kelebihan (Nocturnal Muse): Belajar di babak Malam melipatgandakan Pemahaman & Progres Tugas sebesar 1.75x! Punya peluang 15% memicu buff 'In A Mood' (+15% output).",
        "minus": "(-) Kelemahan: Lesu di pagi & siang — di babak Pagi kartu tangan berkurang 1 (sisa 2 kartu) & pemulihan istirahat pagi dipotong 50%. Pemahaman babak Siang -10%.",
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Karakter Nirmala (CHR-02) di Sini]",
        "notes": "Slide 5: Perkenalkan Nirmala, spesialis kebut malam hari (Night Owl)."
    },
    # 6. Karakter 3: Celyn
    {
        "layout": "character",
        "badge": "PROFIL KARAKTER 3 / 6",
        "name": "Celyn — Sang Perfectionist Touch",
        "meta": "Fakultas Seni Rupa & Desain (DKV) · MBTI: ISFP · Beban: 22 SKS",
        "stats": "⚡ Energi Awal: 9/10   |   ★ Joy Awal: 5/10   |   ⚠ Stres Awal: 3/10   |   Skripsi: Hari 5–8",
        "story": "Desainer visual perfeksionis yang menuntut estetika sempurna di setiap karyanya. Ia rela bekerja ekstra demi nilai terbaik, tapi mudah tertekan oleh ekspektasinya sendiri.",
        "plus": "(+) Kelebihan (Perfectionist Touch): Progres tugas bisa dikerjakan melampaui 100% hingga 120% (Overcap). Tugas yang mencapai 120% dijamin mendapat Nilai A mutlak!",
        "minus": "(-) Kelemahan: Mudah stres saat mengebut — Stres bertambah +1 tiap memainkan kartu berprogres dasar di atas 10, dan progres pengerjaan Skripsi berkurang 5%.",
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Karakter Celyn (CHR-03) di Sini]",
        "notes": "Slide 6: Perkenalkan Celyn, karakter pengincar nilai A mutlak lewat mekanik overcap 120%."
    },
    # 7. Karakter 4: Fabian
    {
        "layout": "character",
        "badge": "PROFIL KARAKTER 4 / 6",
        "name": "Fabian — Sang Pragmatic Hustler",
        "meta": "Fakultas Ekonomi & Bisnis (Manajemen Keuangan) · MBTI: ENTJ · Beban: 24 SKS",
        "stats": "⚡ Energi Awal: 10/10  |   ★ Joy Awal: 4/10   |   ⚠ Stres Awal: 1/10   |   Skripsi: Hari 5–8",
        "story": "Mahasiswa manajemen yang ambisius dan penuh perhitungan. Selain mengambil beban SKS tertinggi (24 SKS), ia juga menjalankan proyek sampingan yang menguntungkan.",
        "plus": "(+) Kelebihan (Pragmatic Hustler): Memulai dengan 8 kartu deck termasuk kartu eksklusif 'Side Hustle' (memberi bonus stat merata atau peluang 0.5% Joki Tugas langsung A-!).",
        "minus": "(-) Kelemahan: Tubuh bisa tumbang — jika dalam 1 hari penuh (4 babak) tidak melakukan istirahat sama sekali, Energi di pagi hari berikutnya berkurang -2 poin.",
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Karakter Fabian (CHR-04) di Sini]",
        "notes": "Slide 7: Perkenalkan Fabian, mahasiswa 24 SKS dengan kartu eksklusif Side Hustle."
    },
    # 8. Karakter 5: Divan
    {
        "layout": "character",
        "badge": "PROFIL KARAKTER 5 / 6",
        "name": "Divan — Sang Reflective Learner",
        "meta": "FKIP (Pendidikan Bahasa Inggris) · MBTI: ESFJ · Beban: 21 SKS",
        "stats": "⚡ Energi Awal: 8/10   |   ★ Joy Awal: 7/10   |   ⚠ Stres Awal: 0/10   |   Skripsi: Hari 8–9",
        "story": "Calon pendidik yang tenang dan reflektif. Divan sangat cepat menyerap ilmu baru lewat kegiatan santai yang berwawasan, namun kurang efektif jika dipaksa mengebut tugas tanpa konsep.",
        "plus": "(+) Kelebihan (Reflective Learner): Poin Pemahaman dari aksi istirahat berwawasan (Podcast / Baca Novel) naik 2.5x lipat (+150%), dan semua aksi istirahat memberi bonus +2 Energi.",
        "minus": "(-) Kelemahan: Kurang cocok kebut buta — kartu teknik yang hanya memberi progres pengerjaan tanpa poin pemahaman mengalami pengurangan progres -15%.",
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Karakter Divan (CHR-05) di Sini]",
        "notes": "Slide 8: Perkenalkan Divan, karakter seimbang yang sangat kuat saat istirahat sambil belajar."
    },
    # 9. Karakter 6: Sheva
    {
        "layout": "character",
        "badge": "PROFIL KARAKTER 6 / 6",
        "name": "Sheva — Sang Deep Architect",
        "meta": "FMIPA (Ilmu Komputasi / Informatika) · MBTI: INTJ · Beban: 23 SKS",
        "stats": "⚡ Energi Awal: 8/10   |   ★ Joy Awal: 5/10   |   ⚠ Stres Awal: 2/10   |   Skripsi: Hari 9–12",
        "story": "Mahasiswa informatika bertipe arsitek analitis. Ia tidak suka basa-basi nongkrong, namun begitu memasuki kondisi fokus mendalam (The Zone), produktivitasnya tak tertandingi.",
        "plus": "(+) Kelebihan (Deep Architect): Saat buff 'The Zone' aktif, efisiensi progres tugas melonjak +30% dan diskon biaya energi -2⚡! Semua progres tugas skala Kecil juga naik +10%.",
        "minus": "(-) Kelemahan: Introvert sejati — aksi istirahat 'Nongkrong' justru mengurangi -1 Energi, namun 'Tidur Kebablasan' malah memberinya +3 Joy.",
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Karakter Sheva (CHR-06) di Sini]",
        "notes": "Slide 9: Perkenalkan Sheva, karakter analitis yang mengandalkan kombo buff The Zone."
    },
    # 10. Bedah Kartu 1: Simbol & Warna 5 Angka di Kartu Fisik
    {
        "layout": "card_anatomy",
        "badge": "BEDAH KARTU TEKNIK (1 / 2)",
        "title": "Cara Membaca Simbol & Angka di Kartu Teknik",
        "subtitle": "Setiap kartu teknik belajar memiliki 5 angka berwarna dan kotak catatan efek di tengahnya",
        "items": [
            ("1. Lingkaran Kiri Tengah (Angka BIRU)", "Menunjukkan biaya atau perubahan ENERGI (contoh: -3 berarti membutuhkan 3 Energi).", C_STAT_BLUE),
            ("2. Lencana Tengah Penggaris (Angka KUNING)", "Menunjukkan perubahan JOY / Mood saat kartu dimainkan (contoh: +1 berarti menambah 1 Joy).", C_ACCENT_YELLOW),
            ("3. Lingkaran Kanan Tengah (Angka MERAH)", "Menunjukkan perubahan STRES (contoh: +1 berarti menambah 1 Stres, angka minus mengurangi Stres).", C_ACCENT_RED),
            ("4. Kertas Bergaris di Tengah Kartu", "Menampilkan Nama Teknik Belajar serta deskripsi Efek Khusus / kombo dari kartu tersebut.", C_INK_DARK),
            ("5. Pita Roset Kiri Bawah (Angka PINK/UNGU)", "Jumlah tambahan POIN PEMAHAMAN ke mata kuliah tugas yang dipilih (contoh: +4 pt).", C_STAT_PURPLE),
            ("6. Pita Roset Kanan Bawah (Angka HIJAU)", "Jumlah tambahan PROGRES PENGERJAAN dasar ke tugas yang dipilih (contoh: +9 pt).", C_STAT_GREEN)
        ],
        "asset_desc": "[TEMPAT ASET: Masukkan Gambar Kartu Teknik Fisik (misal: Pomodoro TEK_01) di Sini]",
        "notes": "Slide 10: Sangat penting! Tunjukkan posisi ke-5 angka warna di gambar kartu agar peserta langsung paham."
    },
    # 11. Bedah Kartu 2: Panel Inspektur & Istirahat Cepat
    {
        "layout": "two_col_asset",
        "badge": "BEDAH KARTU TEKNIK (2 / 2)",
        "title": "Panel Inspektur Kartu & Aksi Istirahat Cepat",
        "subtitle": "Memeriksa syarat waktu kartu dan memilih cara rehat saat energi menipis",
        "points": [
            "• Panel Inspektur Kartu (Muncul Saat Kartu Diklik):\n  Menampilkan informasi lengkap kartu: Tingkat Kelangkaan (Rarity), Syarat Babak Waktu (Bebas / khusus Pagi, Siang, Sore, atau Malam), dan status Exhaust (sekali pakai).",
            "• Tombol Rehat Cepat (Istirahat):\n  Jika energi habis atau stres tinggi, klik tombol Istirahat untuk memilih kegiatan rehat:",
            "• Istirahat Positif: Power Nap (+5⚡, -3 Stres, kuat di Siang), Tidur Nyenyak (+10⚡ penuh, kuat di Malam), Nongkrong (+6 Joy), Podcast (+6 Pemahaman acak).",
            "• Awas Istirahat Berisiko: Doomscrolling (-2⚡, +4 Stres, fokus turun 20%) & Tidur Kebablasan (terlewat 1 babak berikutnya!)."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Panel Inspektur Kartu & Pilihan Modal Istirahat Cepat]",
        "notes": "Slide 11: Jelaskan syarat jam kartu (tidak semua kartu bisa dipakai di sembarang waktu) dan opsi istirahat."
    },
    # 12. Tutorial 1: Menu Utama & Pilih Karakter
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (1 / 11)",
        "title": "Memulai Permainan & Memilih Karakter",
        "subtitle": "Langkah pertama saat membuka Jadwal-In! di browser",
        "points": [
            "• 1. Layar Menu Utama:\n  Klik tombol 'Mulai Semester Baru' untuk memulai permainan baru, atau 'Cara Bermain' jika ingin mengintip rangkuman panduan di dalam game.",
            "• 2. Memilih Karakter Mahasiswa:\n  Klik salah satu dari 6 foto karakter untuk membaca berkas profilnya, melihat daftar mata kuliah semester, total SKS, serta kelebihan/kelemahan karakter.",
            "• 3. Masuk ke Semester:\n  Setelah menentukan karakter pilihanmu, tekan tombol 'Mulai Kuliah' untuk masuk ke Hari ke-1 Babak Pagi!"
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Layar Menu Utama (PG-01) & Pemilihan Karakter (PG-02)]",
        "notes": "Slide 12: Pandu peserta cara memulai game dari halaman awal hingga memilih karakter."
    },
    # 13. Tutorial 2: Mengenal Meja Belajar (Layout Gameplay)
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (2 / 11)",
        "title": "Mengenal Meja Belajar (Layar Utama Game)",
        "subtitle": "Empat bagian utama di layar permainan yang perlu kamu perhatikan",
        "points": [
            "• 1. Bilah Atas (HUD Atas): Menampilkan Avatar Karakter, Buff/Debuff aktif, Kalender Hari & Babak Waktu, serta 4 Bar Kondisi (Energi, Joy, Stres, dan Beban Mental).",
            "• 2. Area Tengah (Meja Belajar): Menampilkan maksimal 3 Kartu Tugas yang sedang kamu sematkan (Pin) di meja untuk dikerjakan.",
            "• 3. Area Bawah (Kartu & Tombol Aksi): Menampilkan 3 Kartu Teknik di tanganmu, tombol Reroll, tombol Rehat Cepat, dan tombol 'Kerjakan!'.",
            "• 4. Side Dock Kanan: 5 tombol cepat untuk membuka Dossier [TAB], Deck [D], Log [L], Bantuan [H], dan Jeda [ESC]."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Full Layar Gameplay (PG-03) Meja Belajar 16:9]",
        "notes": "Slide 13: Tunjukkan letak HUD atas, tugas di tengah, kartu di bawah, dan dock di kanan."
    },
    # 14. Tutorial 3: Siklus 4 Babak & Pergantian Hari
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (3 / 11)",
        "title": "Siklus 4 Babak Waktu & Pergantian Hari",
        "subtitle": "Bagaimana waktu berjalan setiap hari dan rahasia memulihkan Energi penuh",
        "points": [
            "• 4 Babak per Hari: Setiap hari terdiri dari babak Pagi ➔ Siang ➔ Sore ➔ Malam. Setiap kamu mengeksekusi 1 kartu atau istirahat, waktu bergeser 1 babak.",
            "• Transisi Ganti Hari (Malam ke Pagi): Saat babak Malam selesai, hari berganti ke Pagi berikutnya dan Energi pulih otomatis +3 poin (Joy turun -1).",
            "• Rahasia Tidur Malam: Jika di babak Malam kamu memilih istirahat tidur ('Tidur Nyenyak' atau 'Power Nap'), Energimu keesokan paginya langsung pulih PENUH 10/10!",
            "• Kuota Reroll Harian: Kamu punya jatah 2x Reroll per hari untuk mengocok ulang 3 kartu di tanganmu."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Indikator Kalender Hari & Babak Pagi/Siang/Sore/Malam]",
        "notes": "Slide 14: Tekankan tips tidur di babak Malam supaya peserta tidak kehabisan energi di hari berikutnya."
    },
    # 15. Tutorial 4: Mengelola 3 Stat Vital & Beban Mental
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (4 / 11)",
        "title": "Mengelola 3 Stat Vital & Beban Mental",
        "subtitle": "Jaga semangatmu agar mendapat bonus nilai dan hindari kelebihan beban tugas!",
        "points": [
            "• ⚡ Energi (0–10): Bahan bakar bermain kartu & kuliah. Pulihkan dengan Rehat/Tidur.",
            "• ★ Joy (0–10): Jika Joy > 7, kamu mendapat Confidence Boost (otomatis mengulang undian jika dapat nilai buruk!). Jangan biarkan Joy = 0 selama 4 babak (DO Apatis).",
            "• ⚠ Stres (0–10): Jika Stres >= 8, kecepatan progres tugas turun ke 0.75x. Jangan biarkan Stres = 10 selama 3 babak (DO Burnout). Tips: Jika Joy >= 8 & Stres <= 3, kamu masuk mode 'The Zone' (+4 progres & hemat 1⚡)!",
            "• 🧠 Beban Mental (Maksimal Aman: 6): Dihitung dari total tugas yang masih aktif (Kecil=1, Sedang=2, Besar=3, Skripsi=4). Segera selesaikan tugas agar beban tidak lewat dari 6!"
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Bar Energi, Joy, Stres, dan Beban Mental]",
        "notes": "Slide 15: Jelaskan bonus The Zone / Confidence Boost dan bahaya Beban Mental di atas 6."
    },
    # 16. Tutorial 5: Dossier Akademik [TAB] & Pin 3 Tugas
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (5 / 11)",
        "title": "Dossier Akademik [TAB] & Pin 3 Tugas ke Meja",
        "subtitle": "Cara memilih dan menyematkan tugas prioritas ke atas meja belajarmu",
        "points": [
            "• Membuka Dossier Akademik: Klik tombol DOSSIER di kanan layar atau tekan tombol [TAB] di keyboard kapan saja.",
            "• Isi Buku Dossier: Menampilkan daftar seluruh mata kuliah, bobot SKS, tabungan Poin Pemahaman per matkul, estimasi IPK, dan daftar seluruh tugas yang masuk.",
            "• Sistem 3 Slot Pin Meja: Meja belajarmu menampung maksimal 3 tugas sekaligus. Klik tombol '+ Pin ke Meja' di dalam Dossier untuk menaruh tugas ke meja agar bisa dikerjakan!",
            "• Tips Prioritas: Pasang tugas yang sisa waktu babaknya paling mendesak atau yang mata kuliahnya sudah punya pemahaman tinggi."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Dossier Akademik (PG-04) & Tombol + Pin ke Meja]",
        "notes": "Slide 16: Jelaskan bahwa tugas baru harus di-Pin ke meja (maks 3 slot) supaya bisa dikerjakan."
    },
    # 17. Tutorial 6: Eksekusi Kartu & Poin Pemahaman Matkul
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (6 / 11)",
        "title": "Cara Mengerjakan Tugas & Fungsi Pemahaman",
        "subtitle": "3 langkah memainkan kartu dan bagaimana Poin Pemahaman menentukan Nilai Hurufmu",
        "points": [
            "• 3 Langkah Mengeksekusi Kartu:\n  (1) Klik Kartu Teknik di tangan ➔ (2) Klik Tugas sasaran di meja ➔ (3) Klik tombol 'Kerjakan!'.",
            "• Fungsi Ganda Poin Pemahaman Matkul (0–120 pt):\n  1. Mempercepat Progres Tugas: Semakin tinggi pemahaman suatu matkul, progres tugas matkul itu naik makin cepat (hingga 2.0x lipat saat pemahaman 100 pt!).\n  2. Menentukan Nilai Huruf (A s.d. E): Saat tugas selesai dan dikumpulkan, Nilai Huruf diundi berdasarkan tinggi rendahnya pemahaman matkul tersebut (91–120 pt = peluang besar Nilai A!)."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Pemilihan Kartu + Target Tugas + Tombol Kerjakan!]",
        "notes": "Slide 17: Tekankan bahwa menabung Poin Pemahaman dulu akan membuat pengerjaan tugas jauh lebih cepat dan nilainya bagus."
    },
    # 18. Tutorial 7: Mengumpulkan Tugas & The 85% Clutch Rule
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (7 / 11)",
        "title": "Mengumpulkan Tugas & Aturan 85% Clutch Skripsi",
        "subtitle": "Jangan biarkan tugas kedaluwarsa, dan gunakan opsi penyelamat di akhir semester!",
        "points": [
            "• Awas Batas Waktu (Lifespan Babak): Setiap tugas memiliki sisa babak aktif. Jika sisa babak habis sebelum tugas dikumpulkan, tugas menjadi Kedaluwarsa (Expired) dan mendapat nilai buruk!",
            "• Kumpulkan Tugas Reguler (100%): Saat progres tugas mencapai 100%, segera klik tombol 'Kumpulkan' untuk mengunci Nilai Huruf dan mengurangi Beban Mentalmu.",
            "• Aturan Darurat 'The 85% Clutch Rule' (Khusus Skripsi / Tugas Akhir): Di akhir semester (Chapter 4), jika waktu hampir habis dan progres Skripsimu sudah mencapai minimal 85%, kamu bisa menekan tombol '85% Clutch Kumpul' untuk lulus darurat (nilai Skripsi turun 1 tingkat)!"
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Pop-up Kumpulkan Tugas 100% & Tombol 85% Clutch]",
        "notes": "Slide 18: Jelaskan mekanik penyelamat 85% Clutch khusus untuk Tugas Akhir (Skripsi)."
    },
    # 19. Tutorial 8: Jadwal Kuliah Wajib vs Risiko Bolos
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (8 / 11)",
        "title": "Jadwal Kuliah Wajib: Masuk Kelas vs Bolos",
        "subtitle": "Sumber pemahaman terbesar sekaligus jebakan Drop Out paling mematikan!",
        "points": [
            "• Pengumuman Jadwal Kuliah: Muncul otomatis di babak dan hari tertentu sesuai jadwal kuliah karaktermu.",
            "• Pilihan 1 — Masuk Kuliah (Sangat Disarankan): Membayar -3 Energi, -2 Joy, dan +1 Stres, tetapi kamu langsung mendapatkan +15 Poin Pemahaman pada mata kuliah tersebut!",
            "• Pilihan 2 — Bolos Kuliah: Kamu mendapat +2 Joy dan bebas memakai babak itu untuk tidur atau mengebut tugas.",
            "• ⚠️ PERINGATAN KERAS PRESENSI: Toleransi bolos kuliah hanya MAKSIMAL 1 KALI se-semester! Jika kamu bolos untuk ke-2 kalinya, kamu langsung terkena DROP OUT (DO Presensi)!"
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Banner Jadwal Kuliah Wajib (PG-08)]",
        "notes": "Slide 19: Ingatkan peserta baik-baik bahwa bolos kuliah ke-2 kali langsung membuat Game Over."
    },
    # 20. Tutorial 9: Kejadian Kampus (Campus Event)
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (9 / 11)",
        "title": "Menghadapi Kejadian Kampus (Campus Event)",
        "subtitle": "Berbagai kejutan kehidupan mahasiswa yang menguji pengambilan keputusanmu",
        "points": [
            "• Kejutan Harian Kampus: Di sela-sela babak, akan muncul pop-up peristiwa tak terduga (seperti ajakan nongkrong teman, wifi kosan mati, acara kepanitiaan, atau laptop error).",
            "• Membaca Petunjuk Pilihan: Setiap opsi keputusan menampilkan petunjuk ikon aspek yang terpengaruh (apakah berdampak pada Stamina/Energi, Mood/Joy, atau Akademik).",
            "• Sesuaikan dengan Kondisimu: Pilih tindakan dengan bijak sesuai sisa energi dan kondisi stresmu saat itu!",
            "• Tameng Kartu Khusus: Kartu seperti WOOP Framework, Premortem Analysis, dan Flow State bisa melindungi statmu dari dampak buruk event."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Modal Kejadian Kampus / Campus Event (PG-07)]",
        "notes": "Slide 20: Jelaskan cara merespons pop-up event kampus yang muncul secara acak."
    },
    # 21. Tutorial 10: Drafting Kartu, Thinning & Side Dock
    {
        "layout": "two_col_asset",
        "badge": "TUTORIAL BERMAIN (10 / 11)",
        "title": "Upgrade Deck (Draft & Thinning) & Fitur Bantuan",
        "subtitle": "Cara memperkuat koleksi kartu teknikmu seiring berjalannya semester",
        "points": [
            "• Drafting Kartu Baru (Setiap Hari Genap H-2, 4, 6...): Kamu berhak memilih 1 kartu teknik baru dari 3 pilihan yang ditawarkan untuk dimasukkan ke dalam deckmu.",
            "• Deck Thinning / Buang Kartu (Setiap Akhir Chapter H-4, 8, 12): Kamu boleh membuang 1 kartu yang paling jarang dipakai agar kartu-kartu terbaikmu lebih sering muncul di tangan!",
            "• 5 Pintasan Side Dock Kanan:\n  - DOSSIER [TAB]: Transkrip nilai & Pin tugas\n  - DECK [D]: Cek sisa kartu di tumpukan tarik & buang\n  - LOG [L]: Catatan riwayat aksi  |  BANTUAN [H] & JEDA [ESC]: Petunjuk & atur musik."
        ],
        "asset_title": "📸 TEMPAT SCREENSHOT",
        "asset_desc": "[Masukkan Screenshot Modal Card Draft (PG-05), Thinning (PG-06) & Side Dock]",
        "notes": "Slide 21: Jelaskan cara meracik deck lewat Drafting tiap 2 hari dan Thinning tiap akhir chapter."
    },
    # 22. Penutup: Syarat Lulus Wisuda vs 4 Kondisi DO
    {
        "layout": "two_col_cards",
        "badge": "TUTORIAL BERMAIN (11 / 11) · PENUTUP",
        "title": "Ringkasan Akhir: Lulus Wisuda vs Drop Out!",
        "subtitle": "Tentukan kisah akhir semestermu dan raih predikat kelulusan terbaik!",
        "left_title": "🎓 Syarat Mutlak Lulus & 10 Variasi Ending",
        "left_bg": C_PASTEL_YELLOW,
        "left_body": "• 3 Syarat Lulus Semester:\n  1. Bertahan sampai Hari ke-16 Malam berakhir.\n  2. Tugas Akhir (Skripsi) sudah dikumpulkan (100% tuntas atau minimal >= 85% Clutch).\n  3. IPK Akhir minimal mencapai 2.00.\n\n• 10 Variasi Ending Mahasiswa (Rank S s.d. F):\n  Nasib akhir kelulusanmu berbeda-beda tergantung setinggi apa IPK-mu dan sebagus apa kamu menjaga kebahagiaan (Joy) serta ketenangan pikiran (Stres)!",
        "right_title": "🚫 4 Penyebab Gagal Kuliah (Game Over)",
        "right_bg": C_PASTEL_RED,
        "right_body": "1. Tumbang Burnout:\n   Stres mencapai 10 selama 3 babak berturut-turut.\n\n2. Drop Out Apatis:\n   Joy menyentuh 0 selama 4 babak berturut-turut.\n\n3. Terjegal Presensi:\n   Bolos kuliah wajib sebanyak 2 kali.\n\n4. Skripsi Menggantung:\n   Hari ke-16 habis tapi Skripsi masih di bawah 85%.",
        "notes": "Slide 22: Slide penutup sebelum peserta mulai bermain. Beri semangat untuk meraih Ending terbaik!"
    }
]


def add_notebook_header(slide, badge_text, title_text, subtitle_text):
    # Top binder strip
    strip = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(0.14))
    strip.fill.solid()
    strip.fill.fore_color.rgb = C_BINDER_BROWN
    strip.line.fill.background()

    # Sticky note badge
    badge = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(0.32), Inches(3.2), Inches(0.32))
    badge.fill.solid()
    badge.fill.fore_color.rgb = C_PASTEL_YELLOW
    badge.line.color.rgb = C_ACCENT_YELLOW
    badge.line.width = Pt(1)
    tf_b = badge.text_frame
    p_b = tf_b.paragraphs[0]
    p_b.alignment = PP_ALIGN.CENTER
    r_b = p_b.add_run()
    r_b.text = badge_text
    r_b.font.name = "Arial"
    r_b.font.size = Pt(9.5)
    r_b.font.bold = True
    r_b.font.color.rgb = C_INK_DARK

    # Title
    tx_t = slide.shapes.add_textbox(Inches(0.7), Inches(0.68), Inches(11.9), Inches(0.55))
    tf_t = tx_t.text_frame
    p_t = tf_t.paragraphs[0]
    r_t = p_t.add_run()
    r_t.text = title_text
    r_t.font.name = "Arial"
    r_t.font.size = Pt(22)
    r_t.font.bold = True
    r_t.font.color.rgb = C_INK_DARK

    # Subtitle
    tx_s = slide.shapes.add_textbox(Inches(0.7), Inches(1.18), Inches(11.9), Inches(0.38))
    tf_s = tx_s.text_frame
    p_s = tf_s.paragraphs[0]
    r_s = p_s.add_run()
    r_s.text = subtitle_text
    r_s.font.name = "Arial"
    r_s.font.size = Pt(12)
    r_s.font.color.rgb = C_INK_MUTED

    # Notebook rule line
    line = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.7), Inches(1.58), Inches(11.933), Inches(0.03))
    line.fill.solid()
    line.fill.fore_color.rgb = C_BORDER_TAN
    line.line.fill.background()


def create_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6]

    for s in slides_data:
        slide = prs.slides.add_slide(blank_layout)

        if "notes" in s:
            slide.notes_slide.notes_text_frame.text = s["notes"]

        # Warm cream notebook background for all slides
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = C_PAPER_CREAM
        bg.line.fill.background()

        layout = s["layout"]

        if layout == "cover":
            # Binder border card
            card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.9), Inches(0.7), Inches(11.533), Inches(6.1))
            card.fill.solid()
            card.fill.fore_color.rgb = C_CARD_WHITE
            card.line.color.rgb = C_BINDER_BROWN
            card.line.width = Pt(2.5)

            # Top sticky tabs (Yellow & Red)
            tab1 = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(1.8), Inches(0.45), Inches(1.2), Inches(0.3))
            tab1.fill.solid()
            tab1.fill.fore_color.rgb = C_PASTEL_YELLOW
            tab1.line.color.rgb = C_ACCENT_YELLOW

            tab2 = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(3.2), Inches(0.45), Inches(1.2), Inches(0.3))
            tab2.fill.solid()
            tab2.fill.fore_color.rgb = C_PASTEL_RED
            tab2.line.color.rgb = C_ACCENT_RED

            tx = slide.shapes.add_textbox(Inches(1.4), Inches(1.1), Inches(10.5), Inches(3.6))
            tf = tx.text_frame
            tf.word_wrap = True

            p0 = tf.paragraphs[0]
            p0.alignment = PP_ALIGN.CENTER
            r0 = p0.add_run()
            r0.text = s["kicker"] + "\n\n"
            r0.font.name = "Arial"
            r0.font.size = Pt(11)
            r0.font.bold = True
            r0.font.color.rgb = C_ACCENT_RED

            p1 = tf.add_paragraph()
            p1.alignment = PP_ALIGN.CENTER
            r1 = p1.add_run()
            r1.text = s["title"] + "\n"
            r1.font.name = "Arial"
            r1.font.size = Pt(34)
            r1.font.bold = True
            r1.font.color.rgb = C_INK_DARK

            p2 = tf.add_paragraph()
            p2.alignment = PP_ALIGN.CENTER
            r2 = p2.add_run()
            r2.text = s["subtitle"] + "\n\n"
            r2.font.name = "Arial"
            r2.font.size = Pt(15)
            r2.font.bold = True
            r2.font.color.rgb = C_ACCENT_YELLOW

            p3 = tf.add_paragraph()
            p3.alignment = PP_ALIGN.CENTER
            r3 = p3.add_run()
            r3.text = s["body"]
            r3.font.name = "Arial"
            r3.font.size = Pt(13)
            r3.font.color.rgb = C_INK_MUTED

            # Asset placeholder box at bottom of cover
            abox = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(2.5), Inches(4.9), Inches(8.333), Inches(1.4))
            abox.fill.solid()
            abox.fill.fore_color.rgb = C_PAPER_WARM
            abox.line.color.rgb = C_ACCENT_YELLOW
            abox.line.width = Pt(1.5)
            atf = abox.text_frame
            atf.word_wrap = True
            ap = atf.paragraphs[0]
            ap.alignment = PP_ALIGN.CENTER
            ar = ap.add_run()
            ar.text = "📸 " + s["asset_note"]
            ar.font.name = "Arial"
            ar.font.size = Pt(12)
            ar.font.bold = True
            ar.font.color.rgb = C_INK_DARK

        elif layout == "two_col_asset":
            add_notebook_header(slide, s["badge"], s["title"], s["subtitle"])

            # Left Notebook Sheet
            l_card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(1.8), Inches(6.2), Inches(5.2))
            l_card.fill.solid()
            l_card.fill.fore_color.rgb = C_CARD_WHITE
            l_card.line.color.rgb = C_BORDER_TAN
            l_card.line.width = Pt(1.5)

            l_tx = slide.shapes.add_textbox(Inches(0.95), Inches(2.0), Inches(5.7), Inches(4.8))
            l_tf = l_tx.text_frame
            l_tf.word_wrap = True
            for idx, pt_text in enumerate(s["points"]):
                p = l_tf.paragraphs[0] if idx == 0 else l_tf.add_paragraph()
                r = p.add_run()
                r.text = pt_text + ("\n\n" if idx < len(s["points"]) - 1 else "")
                r.font.name = "Arial"
                r.font.size = Pt(12)
                r.font.color.rgb = C_INK_DARK

            # Right Asset / Screenshot Frame
            r_card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(7.15), Inches(1.8), Inches(5.48), Inches(5.2))
            r_card.fill.solid()
            r_card.fill.fore_color.rgb = C_PAPER_WARM
            r_card.line.color.rgb = C_ACCENT_YELLOW
            r_card.line.width = Pt(2)

            r_tx = slide.shapes.add_textbox(Inches(7.4), Inches(3.3), Inches(5.0), Inches(2.4))
            r_tf = r_tx.text_frame
            r_tf.word_wrap = True
            p1 = r_tf.paragraphs[0]
            p1.alignment = PP_ALIGN.CENTER
            r1 = p1.add_run()
            r1.text = s["asset_title"] + "\n\n"
            r1.font.name = "Arial"
            r1.font.size = Pt(14)
            r1.font.bold = True
            r1.font.color.rgb = C_ACCENT_RED

            p2 = r_tf.add_paragraph()
            p2.alignment = PP_ALIGN.CENTER
            r2 = p2.add_run()
            r2.text = s["asset_desc"] + "\n\n(Ganti kotak ini dengan gambar/screenshot in-game)"
            r2.font.name = "Arial"
            r2.font.size = Pt(11.5)
            r2.font.bold = True
            r2.font.color.rgb = C_INK_DARK

        elif layout == "two_col_cards":
            add_notebook_header(slide, s["badge"], s["title"], s["subtitle"])

            # Left Card
            l_card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(1.8), Inches(5.8), Inches(5.2))
            l_card.fill.solid()
            l_card.fill.fore_color.rgb = s["left_bg"]
            l_card.line.color.rgb = C_ACCENT_YELLOW
            l_card.line.width = Pt(1.5)

            l_tx = slide.shapes.add_textbox(Inches(0.95), Inches(2.0), Inches(5.3), Inches(4.8))
            l_tf = l_tx.text_frame
            l_tf.word_wrap = True
            p_lt = l_tf.paragraphs[0]
            r_lt = p_lt.add_run()
            r_lt.text = s["left_title"] + "\n\n"
            r_lt.font.name = "Arial"
            r_lt.font.size = Pt(15)
            r_lt.font.bold = True
            r_lt.font.color.rgb = C_INK_DARK

            p_lb = l_tf.add_paragraph()
            r_lb = p_lb.add_run()
            r_lb.text = s["left_body"]
            r_lb.font.name = "Arial"
            r_lb.font.size = Pt(12)
            r_lb.font.color.rgb = C_INK_DARK

            # Right Card
            r_card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.8), Inches(5.8), Inches(5.2))
            r_card.fill.solid()
            r_card.fill.fore_color.rgb = s["right_bg"]
            r_card.line.color.rgb = C_ACCENT_RED
            r_card.line.width = Pt(1.5)

            r_tx = slide.shapes.add_textbox(Inches(7.05), Inches(2.0), Inches(5.3), Inches(4.8))
            r_tf = r_tx.text_frame
            r_tf.word_wrap = True
            p_rt = r_tf.paragraphs[0]
            r_rt = p_rt.add_run()
            r_rt.text = s["right_title"] + "\n\n"
            r_rt.font.name = "Arial"
            r_rt.font.size = Pt(15)
            r_rt.font.bold = True
            r_rt.font.color.rgb = C_ACCENT_RED

            p_rb = r_tf.add_paragraph()
            r_rb = p_rb.add_run()
            r_rb.text = s["right_body"]
            r_rb.font.name = "Arial"
            r_rb.font.size = Pt(12)
            r_rb.font.color.rgb = C_INK_DARK

        elif layout == "character":
            add_notebook_header(slide, s["badge"], s["name"], s["meta"])

            # Left Character Portrait Box
            p_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(1.8), Inches(4.1), Inches(5.2))
            p_box.fill.solid()
            p_box.fill.fore_color.rgb = C_PAPER_WARM
            p_box.line.color.rgb = C_ACCENT_YELLOW
            p_box.line.width = Pt(2)

            p_tx = slide.shapes.add_textbox(Inches(0.9), Inches(3.4), Inches(3.7), Inches(2.0))
            p_tf = p_tx.text_frame
            p_tf.word_wrap = True
            pp = p_tf.paragraphs[0]
            pp.alignment = PP_ALIGN.CENTER
            pr = pp.add_run()
            pr.text = "👤 FOTO / SPLASH KARAKTER\n\n" + s["asset_desc"]
            pr.font.name = "Arial"
            pr.font.size = Pt(12)
            pr.font.bold = True
            pr.font.color.rgb = C_INK_DARK

            # Right Dossier Sheet
            d_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(5.05), Inches(1.8), Inches(7.58), Inches(5.2))
            d_box.fill.solid()
            d_box.fill.fore_color.rgb = C_CARD_WHITE
            d_box.line.color.rgb = C_BORDER_TAN
            d_box.line.width = Pt(1.5)

            # Stats bar inside dossier
            s_bar = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(5.3), Inches(2.0), Inches(7.08), Inches(0.55))
            s_bar.fill.solid()
            s_bar.fill.fore_color.rgb = C_PASTEL_YELLOW
            s_bar.line.color.rgb = C_ACCENT_YELLOW
            stf = s_bar.text_frame
            sp = stf.paragraphs[0]
            sp.alignment = PP_ALIGN.CENTER
            sr = sp.add_run()
            sr.text = s["stats"]
            sr.font.name = "Arial"
            sr.font.size = Pt(10.5)
            sr.font.bold = True
            sr.font.color.rgb = C_INK_DARK

            # Story & Traits
            b_tx = slide.shapes.add_textbox(Inches(5.3), Inches(2.7), Inches(7.08), Inches(4.1))
            b_tf = b_tx.text_frame
            b_tf.word_wrap = True

            p_st = b_tf.paragraphs[0]
            r_st_lbl = p_st.add_run()
            r_st_lbl.text = "📖 Latar Belakang Mahasiswa:\n"
            r_st_lbl.font.name = "Arial"
            r_st_lbl.font.size = Pt(12)
            r_st_lbl.font.bold = True
            r_st_lbl.font.color.rgb = C_BINDER_BROWN

            r_st = p_st.add_run()
            r_st.text = s["story"] + "\n\n"
            r_st.font.name = "Arial"
            r_st.font.size = Pt(11.5)
            r_st.font.color.rgb = C_INK_DARK

            p_pl = b_tf.add_paragraph()
            r_pl = p_pl.add_run()
            r_pl.text = s["plus"] + "\n\n"
            r_pl.font.name = "Arial"
            r_pl.font.size = Pt(11.5)
            r_pl.font.bold = True
            r_pl.font.color.rgb = C_STAT_GREEN

            p_mn = b_tf.add_paragraph()
            r_mn = p_mn.add_run()
            r_mn.text = s["minus"]
            r_mn.font.name = "Arial"
            r_mn.font.size = Pt(11.5)
            r_mn.font.bold = True
            r_mn.font.color.rgb = C_ACCENT_RED

        elif layout == "card_anatomy":
            add_notebook_header(slide, s["badge"], s["title"], s["subtitle"])

            # Left: Physical Card Image Placeholder
            c_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.7), Inches(1.8), Inches(4.2), Inches(5.2))
            c_box.fill.solid()
            c_box.fill.fore_color.rgb = C_PAPER_WARM
            c_box.line.color.rgb = C_ACCENT_YELLOW
            c_box.line.width = Pt(2)

            c_tx = slide.shapes.add_textbox(Inches(0.9), Inches(3.2), Inches(3.8), Inches(2.4))
            c_tf = c_tx.text_frame
            c_tf.word_wrap = True
            cp = c_tf.paragraphs[0]
            cp.alignment = PP_ALIGN.CENTER
            cr = cp.add_run()
            cr.text = "🃏 GAMBAR KARTU FISIK\n\n" + s["asset_desc"]
            cr.font.name = "Arial"
            cr.font.size = Pt(12)
            cr.font.bold = True
            cr.font.color.rgb = C_INK_DARK

            # Right: 6 Legend Boxes explaining each symbol/color on the card
            r_box = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(5.15), Inches(1.8), Inches(7.48), Inches(5.2))
            r_box.fill.solid()
            r_box.fill.fore_color.rgb = C_CARD_WHITE
            r_box.line.color.rgb = C_BORDER_TAN
            r_box.line.width = Pt(1.5)

            r_tx = slide.shapes.add_textbox(Inches(5.4), Inches(1.95), Inches(7.0), Inches(4.9))
            r_tf = r_tx.text_frame
            r_tf.word_wrap = True

            for idx, (head_txt, desc_txt, col_rgb) in enumerate(s["items"]):
                p = r_tf.paragraphs[0] if idx == 0 else r_tf.add_paragraph()
                r_h = p.add_run()
                r_h.text = head_txt + "\n"
                r_h.font.name = "Arial"
                r_h.font.size = Pt(11.5)
                r_h.font.bold = True
                r_h.font.color.rgb = col_rgb

                r_d = p.add_run()
                r_d.text = desc_txt + ("\n\n" if idx < len(s["items"]) - 1 else "")
                r_d.font.name = "Arial"
                r_d.font.size = Pt(10.5)
                r_d.font.color.rgb = C_INK_DARK

    prs.save(PPTX_OUT_LOCAL)
    prs.save(PPTX_OUT_DEST)
    print(f"Updated 22-Slide Participant PPTX saved to:\n  - {PPTX_OUT_LOCAL}\n  - {PPTX_OUT_DEST}")

if __name__ == "__main__":
    create_presentation()
