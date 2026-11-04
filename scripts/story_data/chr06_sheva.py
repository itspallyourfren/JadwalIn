# -*- coding: utf-8 -*-
"""
Dialog Lengkap CHR-06 Sheva (FMIPA / S1 Informatika)
Peran: Mahasiswa informatika analitikal, arsitek sistem, introvert akut, sangat irit bicara.
Hubungan:
  - Didekati Pia yang menyukainya; awalnya tak sadar & merasa aneh, tapi perlahan develop rasa peduli itu.
  - Teman SMA dengan Nindya (akrab, saling paham kartu masing-masing tanpa canggung).
  - Sesekali bersama Bhumi (berbagi keheningan tanpa perlu basa-basi).
Gaya Bicara: PENDEK-PENDEK, hemat kata, to the point ("Bisa.", "Hm.", "Lanjut.", "Tidur dulu.", "Nggak perlu.").
"""

SHEVA_DIALOGUES = [
    # =========================================================================
    # PROLOGUE (Chapter 1 - Awal Semester)
    # =========================================================================
    # STR_PRO_06: Sheva di lab komputasi, disapa Nindya (teman SMA)
    {"Story_Id": "STR_PRO_06_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Laboratorium Komputasi FMIPA bersuhu dingin dan lengang. Suara ketukan keyboard mekanik Sheva terdengar ritmis di bilik paling pojok.",
     "Catatan_Konteks": "Sheva fokus coding sendirian di lab."},
    {"Story_Id": "STR_PRO_06_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Kompilasi sukses. Tiga modul beres.",
     "Catatan_Konteks": "Gaya bicara Sheva yang sangat pendek dan to the point."},
    {"Story_Id": "STR_PRO_06_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Masih betah di bilik dingin ini, Shev? Gaya lu dari zaman SMA nggak pernah berubah ya, selalu irit omong.",
     "Catatan_Konteks": "Nindya menyapa akrab sebagai teman lama SMA."},
    {"Story_Id": "STR_PRO_06_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Biar tenang, Nin. Lu sendiri ngapain ke MIPA?",
     "Catatan_Konteks": "Sheva menanggapi santai teman SMA-nya."},

    # STR_PRO_06_A: Pia membawakan bekal kue ke meja lab Sheva
    {"Story_Id": "STR_PRO_06_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Pia", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Malu",
     "Teks_Dialog": "K-Kak Sheva... Ini tadi Pia bikin brownies kukus di kosan. Katanya Kak Sheva belum makan siang dari pagi...",
     "Catatan_Konteks": "Pia tersipu malu menyodorkan kotak bekal ke meja Sheva."},
    {"Story_Id": "STR_PRO_06_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Buat gue?... Repot amat. Tapi... makasih. Hati-hati di jalan, Pia.",
     "Catatan_Konteks": "Sheva sempat heran, tapi mulai tersentuh dan menjawab dengan perhatian subtle."},
    {"Story_Id": "STR_PRO_06_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Pia", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "I-iya, Kak! Dimakan ya Kak! Pia balik ke lab kimia dulu!",
     "Catatan_Konteks": "Pia berlari senang setelah mendengar ucapan terima kasih Sheva."},

    # STR_PRO_06_B: Sheva berjalan bersama Bhumi dalam keheningan yang nyaman
    {"Story_Id": "STR_PRO_06_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Kantin depan terlalu bising. Gue muter lewat selasar belakang.",
     "Catatan_Konteks": "Sheva menghindari keramaian sosial."},
    {"Story_Id": "STR_PRO_06_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Bhumi", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Hangat",
     "Teks_Dialog": "Sama, Shev. Jalan di sini lebih hening. Nggak perlu banyak basa-basi.",
     "Catatan_Konteks": "Bhumi memahami kenyamanan introvert Sheva."},
    {"Story_Id": "STR_PRO_06_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Baguslah. Yuk.",
     "Catatan_Konteks": "Dua karakter berjalan berdampingan dalam keheningan saling menghormati."},

    # =========================================================================
    # CHAPTER 1 TRANSITION (Hari ke-4 -> Hari ke-5)
    # =========================================================================
    # STR_CH1_06_PROD: Modul tuntas, saatnya tidur
    {"Story_Id": "STR_CH1_06_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Layar terminal kamar kos Sheva menampilkan notifikasi hijau: 'All unit tests passed. Coverage: 100%'.",
     "Catatan_Konteks": "Produktivitas The Zone Sheva di babak 1."},
    {"Story_Id": "STR_CH1_06_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Kelar. Mau tidur.",
     "Catatan_Konteks": "Ciri khas Sheva: efisien dan mengutamakan tidur nyenyak."},

    # STR_CH1_06_PROD_A: Variasi produktif dengan notifikasi dari Pia
    {"Story_Id": "STR_CH1_06_PROD_A_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Sebuah pesan masuk di layar ponsel Sheva. Ada foto kue kering dengan stiker kelinci dari Pia.",
     "Catatan_Konteks": "Pia mengirim pesan ucapan selamat atas selesainya tugas Sheva."},
    {"Story_Id": "STR_CH1_06_PROD_A_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Anak ini... Rajin banget kirim ginian. Tapi... kuenya enak.",
     "Catatan_Konteks": "Sheva tersenyum tipis mengakui rasa pedulinya yang mulai tumbuh."},

    # STR_CH1_06_KEWAL: Bug rumit dan baterai sosial habis
    {"Story_Id": "STR_CH1_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Log error merah membentang sepanjang layar. Sheva menyandarkan kepalanya ke meja lab dengan napas berat.",
     "Catatan_Konteks": "Kondisi kewalahan Sheva menghadapi bug."},
    {"Story_Id": "STR_CH1_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Stack overflow... Baterai habis total. Mau rebahan sekarang.",
     "Catatan_Konteks": "Keluhan singkat Sheva."},

    # STR_CH1_06_SANTAI: Tidur lelap tanpa gangguan
    {"Story_Id": "STR_CH1_06_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kamar kosan Sheva sejuk berkat AC yang menyala tenang. Selimut tebal membungkus tidurnya yang pulas.",
     "Catatan_Konteks": "Sheva menikmati tidur lelap kesukaannya."},
    {"Story_Id": "STR_CH1_06_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Tidur sembilan jam... Badan segar. Tinggal lanjut tugas arsitektur data.",
     "Catatan_Konteks": "Sheva memulihkan tenaga lewat tidur."},

    # STR_CH1_06_STABIL: Sistem stabil
    {"Story_Id": "STR_CH1_06_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Server lokal berjalan stabil pada port 3000. Sheva mencatat progresnya di file readme.",
     "Catatan_Konteks": "Kondisi stabil Sheva di chapter 1."},
    {"Story_Id": "STR_CH1_06_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semua stabil. Tidak ada galat memori.",
     "Catatan_Konteks": "Sheva puas atas stabilitas kodenya."},

    # =========================================================================
    # CHAPTER 2 TRANSITION (Hari ke-8 -> Hari ke-9)
    # =========================================================================
    # STR_CH2_06_PROD: Optimasi algoritma komputasi paralel berhasil
    {"Story_Id": "STR_CH2_06_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Benchmark eksekusi komputasi paralel Sheva menghasilkan latency di bawah sepuluh milidetik. Dosen pembimbing mengangguk kagum.",
     "Catatan_Konteks": "Pencapaian komputasi Sheva."},
    {"Story_Id": "STR_CH2_06_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Optimasi berhasil. Sangat memuaskan.",
     "Catatan_Konteks": "Kebahagiaan analitikal Sheva."},

    # STR_CH2_06_KEWAL: Deraan tugas kelompok dan kebisingan
    {"Story_Id": "STR_CH2_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Keramaian mahasiswa yang berdiskusi bising di ruang praktikum membuat pelipis Sheva berdenyut sakit.",
     "Catatan_Konteks": "Kelelahan sosial Sheva di chapter 2."},
    {"Story_Id": "STR_CH2_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Terlalu bising... Kepala gue mau pecah. Butuh hening.",
     "Catatan_Konteks": "Sheva butuh menyendiri."},
    {"Story_Id": "STR_CH2_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Nih earphone noise-cancelling lu yang ketinggalan di loker. Pake gih, Shev. Jangan dipaksain.",
     "Catatan_Konteks": "Nindya membawakan earphone sahabat SMA-nya."},

    # STR_CH2_06_SANTAI: Istirahat mendengarkan ambient lofi
    {"Story_Id": "STR_CH2_06_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Suara rintik hujan buatan dan dengung lofi menemani Sheva membaca dokumentasi kernel sistem.",
     "Catatan_Konteks": "Sheva bersantai tenang."},
    {"Story_Id": "STR_CH2_06_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Santai sebentar. Habis ini push commit terakhir.",
     "Catatan_Konteks": "Sheva siap melanjutkan pekerjaan."},

    # STR_CH2_06_STABIL: Pipeline CI/CD teratur
    {"Story_Id": "STR_CH2_06_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Pipeline proyek tugas akhir Sheva berjalan otomatis tanpa ada dependensi yang bentrok.",
     "Catatan_Konteks": "Stabilitas kerja Sheva di chapter 2."},
    {"Story_Id": "STR_CH2_06_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Arsitekturnya rapi. Waktu pengerjaan sesuai estimasi.",
     "Catatan_Konteks": "Evaluasi presisi Sheva."},

    # =========================================================================
    # CHAPTER 3 TRANSITION (Hari ke-12 -> Hari ke-13)
    # =========================================================================
    # STR_CH3_06_PROD: Menuju pengujian akhir skripsi komputasi
    {"Story_Id": "STR_CH3_06_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di flashdisk hitamnya, naskah skripsi komputasi paralel Sheva dan source code final sudah teruji bebas bug.",
     "Catatan_Konteks": "Kesiapan tugas akhir Sheva."},
    {"Story_Id": "STR_CH3_06_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Siap sidang. Kode ini tidak akan mengecewakan.",
     "Catatan_Konteks": "Keyakinan mantap Sheva."},

    # STR_CH3_06_KEWAL: Deraan memori leak menjelang sidang
    {"Story_Id": "STR_CH3_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Memori laptop Sheva mendadak melonjak hingga sembilan puluh sembilan persen di tengah malam babak akhir.",
     "Catatan_Konteks": "Krisis teknis Sheva di babak 3."},
    {"Story_Id": "STR_CH3_06_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Memory leak sialan... Waktu tinggal besok pagi. Harus debug sekarang.",
     "Catatan_Konteks": "Sheva berjuang menyelesaikan masalah teknis."},

    # STR_CH3_06_SANTAI: Menyiapkan kopi hitam sebelum ujian
    {"Story_Id": "STR_CH3_06_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Aroma kopi hitam tubruk menyegarkan kamar kosan Sheva di pagi hari terakhir semester.",
     "Catatan_Konteks": "Ritual santai Sheva sebelum sidang."},
    {"Story_Id": "STR_CH3_06_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Satu cangkir kopi, lalu ke ruang sidang.",
     "Catatan_Konteks": "Kesiapan tenang Sheva."},

    # STR_CH3_06_STABIL: Kesiapan sidang yang presisi
    {"Story_Id": "STR_CH3_06_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Dengan kemeja putih dan ransel hitamnya, Sheva melangkah ke gedung dekanat dengan langkah teratur.",
     "Catatan_Konteks": "Sheva siap masuk ke ruang sidang."},
    {"Story_Id": "STR_CH3_06_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-06", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semua argumen sudah siap. Kita tuntaskan hari ini.",
     "Catatan_Konteks": "Fokus penuh Sheva di garis akhir."},

    # =========================================================================
    # ENDING EPILOGUES (Chapter 4 - Hasil Akhir)
    # =========================================================================
    # STR_END_01_EPI_CHR06: END_01 Cum Laude bersama Dosen, Nindya & Pia
    {"Story_Id": "STR_END_01_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pembimbing", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Sheva, arsitektur komputasi paralel dalam skripsimu dinilai luar biasa oleh para penguji. Cum Laude ini adalah pengakuan atas kecerdasanmu.",
     "Catatan_Konteks": "Dosen mengumumkan predikat kelulusan tertinggi."},
    {"Story_Id": "STR_END_01_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih, Pak. Kuncinya fokus... dan tidur cukup.",
     "Catatan_Konteks": "Jawaban khas Sheva yang tenang dan rendah hati."},
    {"Story_Id": "STR_END_01_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Keren lu, Shev. Si anak pendiam zaman SMA sekarang jadi lulusan terbaik FMIPA.",
     "Catatan_Konteks": "Nindya menepuk pundak teman SMA-nya dengan bangga."},
    {"Story_Id": "STR_END_01_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Pia", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Malu",
     "Teks_Dialog": "Kak Sheva... S-selamat ya! Pia bawain buket bunga ini buat Kak Sheva...",
     "Catatan_Konteks": "Pia menyerahkan bunga dengan pipi memerah malu."},
    {"Story_Id": "STR_END_01_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 5,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Bunganya bagus. Makasih banyak ya, Pia... Berkat lu juga.",
     "Catatan_Konteks": "Sheva menerima bunga itu dengan senyum tulus yang jarang ia perlihatkan."},

    # STR_EPI_K1_CHR06_A: END_01 bersama Ibu
    {"Story_Id": "STR_EPI_K1_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Ibu", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Sheva sayang... Ibu tahu kamu jarang banyak bicara, tapi ketekunanmu terbukti hari ini. Ibu bangga sekali padamu.",
     "Catatan_Konteks": "Ibu memeluk putranya dengan penuh rasa syukur."},
    {"Story_Id": "STR_EPI_K1_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih, Bu. Doa Ibu yang selalu nemenin Sheva.",
     "Catatan_Konteks": "Sheva membalas dengan kehangatan anak berbakti."},

    # STR_EPI_K1_CHR06_B: END_02 Lulus Memuaskan bersama Nindya
    {"Story_Id": "STR_EPI_K1_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Selamat wisuda, Shev. Nanti pas lu kerja di tech company, jangan lupa traktiran sate langganan zaman SMA dulu.",
     "Catatan_Konteks": "Candaan akrab Nindya."},
    {"Story_Id": "STR_EPI_K1_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Gampang. Besok malam kita kumpul.",
     "Catatan_Konteks": "Kesepakatan santai dua kawan lama."},

    # STR_EPI_K2_CHR06_A: END_04 Lulus Bersyarat bersama Dosen
    {"Story_Id": "STR_EPI_K2_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pembimbing", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Sheva, perbaiki dokumentasi API-nya ya. Source code-nya bagus tapi manual book-nya terlalu singkat.",
     "Catatan_Konteks": "Dosen meminta perbaikan dokumentasi."},
    {"Story_Id": "STR_EPI_K2_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Baik, Pak. Nanti malam saya lengkapi semua endpoint-nya.",
     "Catatan_Konteks": "Sheva langsung menyanggupi."},

    # STR_EPI_K2_CHR06_B: END_05 Mengulang Semester bersama Pia
    {"Story_Id": "STR_EPI_K2_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Pia", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Hangat",
     "Teks_Dialog": "Kak Sheva... Jangan patah semangat ya. Pia siap nemenin Kak Sheva di lab kapan pun Kak Sheva butuh teman.",
     "Catatan_Konteks": "Pia menghibur Sheva dengan ketulusan hati."},
    {"Story_Id": "STR_EPI_K2_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nggak apa-apa, Pia. Cuma satu mata kuliah. Makasih ya... lu baik banget.",
     "Catatan_Konteks": "Sheva membalas dengan rasa peduli yang hangat."},

    # STR_END_07_EPI_CHR06: END_07 Putus Studi karena Burnout bersama Nindya & Pia
    {"Story_Id": "STR_END_07_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Shev... Lu bukan mesin. Lu nggak bisa terus-terusan di depan layar tanpa tidur berhari-hari kayak gini.",
     "Catatan_Konteks": "Nindya cemas mendampingi Sheva yang terkapar di kosan."},
    {"Story_Id": "STR_END_07_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Badan gue... mati rasa, Nin. Otak gue mogok total.",
     "Catatan_Konteks": "Pengakuan lelah Sheva."},
    {"Story_Id": "STR_END_07_EPI_CHR06_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Pia", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Kak Sheva! Pia bawain bubur hangat sama obat... Kak Sheva istirahat dulu ya, jangan buka laptop lagi!",
     "Catatan_Konteks": "Pia merawat Sheva dengan penuh perhatian."},

    # STR_EPI_K3_CHR06_A: END_07 bersama Ibu
    {"Story_Id": "STR_EPI_K3_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Ibu", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Sudah ya, Nak... Pulang ke rumah dulu. Kesehatanmu nomor satu bagi Ibu.",
     "Catatan_Konteks": "Ibu merawat Sheva yang kelelahan."},
    {"Story_Id": "STR_EPI_K3_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Iya, Bu. Sheva butuh tidur panjang.",
     "Catatan_Konteks": "Sheva beristirahat memulihkan diri."},

    # STR_EPI_K3_CHR06_B: END_09 Dikeluarkan karena Presensi bersama Bhumi
    {"Story_Id": "STR_EPI_K3_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Bhumi", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Terlalu asik ngoding di kosan sampai lupa presensi ya, Shev? Aturan kampus emang nggak bisa dinegosiasi soal absen.",
     "Catatan_Konteks": "Bhumi menanggapi masalah presensi Sheva."},
    {"Story_Id": "STR_EPI_K3_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Gue yang salah hitung. Pelajaran berharga. Semester depan gue perbaiki.",
     "Catatan_Konteks": "Sheva mengakui kesalahannya secara jantan."},

    # STR_EPI_K4_CHR06_A: END_08 Kehilangan Minat pada Layar
    {"Story_Id": "STR_EPI_K4_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Baris kode ini... Nggak ada rasanya lagi. Layar ini hampa.",
     "Catatan_Konteks": "Kehilangan minat Sheva terhadap dunia komputasi."},
    {"Story_Id": "STR_EPI_K4_CHR06_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Gue mau keluar jalan-jalan. Liat dunia nyata tanpa monitor sebentar.",
     "Catatan_Konteks": "Sheva memutuskan keluar dari isolasi layarnya."},

    # STR_EPI_K4_CHR06_B: END_10 Semester Gantung bersama Pia
    {"Story_Id": "STR_EPI_K4_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Pia", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Kak Sheva! Semester depan Pia bantu catat jadwal kuliah Kak Sheva ya, biar nggak ada yang kelewat lagi!",
     "Catatan_Konteks": "Pia menawarkan bantuan dengan penuh semangat."},
    {"Story_Id": "STR_EPI_K4_CHR06_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-06", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Sheva", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Boleh... Makasih banyak ya, Pia.",
     "Catatan_Konteks": "Sheva tersenyum menerima perhatian tulus Pia."},
]
