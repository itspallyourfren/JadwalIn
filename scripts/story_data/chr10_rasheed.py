# -*- coding: utf-8 -*-
"""
Dialog Lengkap CHR-10 Rasheed Al-Haq (Fakultas Teknik / Robotika & Kecerdasan Buatan)
Total: 40 Adegan (Prologue A/B, Transisi Ch 1-3 [PROD/STABIL/KEWAL A/B], Epilog END_01..10 A/B)
Gaya: /writer (Suara Mahasiswa Alami, Anti-AI-Slop, Kehangatan Introvert, Robot Rascal, Mitra Divan)
"""

RASHEED_DIALOGUES = [
    # =========================================================================
    # PROLOGUE (Chapter 1 - Awal Semester)
    # =========================================================================
    # STR_PRO_10_A: Di lab robotika FTI bersama Divan & Rascal
    {"Story_Id": "STR_PRO_10_A", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Aroma timah solder dan suara dengung kipas prosesor memenuhi sudut laboratorium robotika FTI. Rasheed mengencangkan baut kecil di kaki mekanik anjing robotnya.",
     "Catatan_Konteks": "Rasheed fokus mengutak-atik prototipe robot Rascal."},
    {"Story_Id": "STR_PRO_10_A", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Pagi, Rasheed! Wah, Rascal udah dipasangin sensor kamera baru ya? Lucu banget ekornya gerak-gerak gitu!",
     "Catatan_Konteks": "Divan masuk membawa kotak susu hangat dan roti bakar."},
    {"Story_Id": "STR_PRO_10_A", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Pagi, Bang Divan... Iya, algoritma deteksi wajahnya baru selesai ditraining semalam. Rascal ngenalin suara Abang.",
     "Catatan_Konteks": "Rasheed berbicara pelan tapi matanya berbinar di balik kacamata kawatnya."},
    {"Story_Id": "STR_PRO_10_A", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Keren banget adik abang satu ini! Nih sarapan dulu, jangan sampai sibuk ngurusin robot tapi manusianya lupa diisi baterai.",
     "Catatan_Konteks": "Divan meletakkan roti bakar di meja bersih."},
    {"Story_Id": "STR_PRO_10_A", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 5,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Makasih banyak, Bang... Rascal, duduk dulu ya. Kita sarapan bareng Bang Divan.",
     "Catatan_Konteks": "Rasheed tersenyum malu-malu mengelus kepala logam Rascal."},

    # STR_PRO_10_B: Kenangan sunyi panti asuhan membongkar CPU tua
    {"Story_Id": "STR_PRO_10_B", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di meja kosnya yang sempit, Rasheed menatap foto usang monitor tabung panti asuhan tempat ia pertama kali belajar merangkai kode komputer belasan tahun lalu.",
     "Catatan_Konteks": "Kenangan masa kecil tanpa orang tua kandung."},
    {"Story_Id": "STR_PRO_10_B", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Dua puluh empat SKS. Visi komputer, sistem tertanam, dan kecerdasan buatan. Jadwal yang padat buat memastikan Rascal bisa berjalan otonom.",
     "Catatan_Konteks": "Rasheed memeriksa diagram skematik PCB robot."},
    {"Story_Id": "STR_PRO_10_B", "Kategori": "Prologue", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Orang-orang bisa pergi atau lupa janji, Rascal. Tapi baris kode yang logis nggak bakal pernah ninggalin kita sendirian.",
     "Catatan_Konteks": "Mendekap Rascal yang mengeluarkan dengungan servo pelan."},

    # =========================================================================
    # CHAPTER 1 TRANSITION (Hari ke-4 -> Hari ke-5)
    # =========================================================================
    # STR_CH1_10_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH1_10_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Pipeline kompilasi kernel AI selesai tanpa satu pun warning. Slot AI otonom berhasil nyicil modul tugas logika otomatis.",
     "Catatan_Konteks": "Rasheed memantau terminal Linux di laptopnya."},
    {"Story_Id": "STR_CH1_10_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Rascal juga jalan stabil di koridor lab. Langkah awal semester yang sangat efisien.",
     "Catatan_Konteks": "Menyesuaikan posisi kacamata dengan senyum puas."},

    # STR_CH1_10_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH1_10_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Rasheed, hebat banget! Laporan kinematika lu dapet nilai A plus dari dosen kepala lab!",
     "Catatan_Konteks": "Divan datang membawa kabar gembira dari ruang dosen."},
    {"Story_Id": "STR_CH1_10_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Alhamdulillah... Berkat bot AI yang bantuin simulasi hitungan matriksnya juga, Bang. Terima kasih udah support.",
     "Catatan_Konteks": "Mengangguk sopan penuh rasa syukur."},

    # STR_CH1_10_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH1_10_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Empat siklus awal berjalan normal. Sirkuit pendingin mikroprosesor bekerja stabil di suhu 45 derajat Celsius.",
     "Catatan_Konteks": "Rasheed mencatat log suhu perangkat kerasnya."},
    {"Story_Id": "STR_CH1_10_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tugas-tugas teori dasar aman. Besok mulai masuk modul perakitan motor servo yang lebih kompleks.",
     "Catatan_Konteks": "Merapikan alat solder ke dalam kotak perkakas."},

    # STR_CH1_10_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH1_10_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di bengkel mekatronika yang mulai lengang, Rasheed mematikan lampu meja kerjanya satu per satu secara teratur.",
     "Catatan_Konteks": "Rutinitas mahasiswa teknik yang tertata rapi."},
    {"Story_Id": "STR_CH1_10_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Ayo pulang ke kos, Rascal. Baterai kamu udah penuh, saatnya istirahat sejenak.",
     "Catatan_Konteks": "Menggendong Rascal ke dalam tas ransel khususnya."},

    # STR_CH1_10_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH1_10_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Kernel panic! Tiga baris kode korupsi bikin memori server hang dan kartu teknik gue terkunci...",
     "Catatan_Konteks": "Layar monitor Rasheed menampilkan layar galat biru terminal."},
    {"Story_Id": "STR_CH1_10_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Mata gue perih banget begadang tiga puluh enam jam... Tapi kalau server nggak segera direstore, progres Rascal bakal hilang.",
     "Catatan_Konteks": "Memijat pangkal hidungnya di balik kacamata."},

    # STR_CH1_10_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH1_10_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Rasheed! Bau kabel kebakar dari mana nih?! Lu jangan maksa naikin tegangan adaptor kayak gitu, bahaya!",
     "Catatan_Konteks": "Divan mencium bau hangus dari arah meja Rasheed."},
    {"Story_Id": "STR_CH1_10_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Sori, Bang... Gue panik ngejar deadline praktikum IoT sampai lupa pasang resistor pengaman... Untung Rascal nggak kenapa-napa.",
     "Catatan_Konteks": "Mencabut kabel darurat dengan tangan gemetar cemas."},

    # =========================================================================
    # CHAPTER 2 TRANSITION (Hari ke-8 -> Hari ke-9)
    # =========================================================================
    # STR_CH2_10_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH2_10_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Algoritma navigasi SLAM Lidar berhasil memetakan denah lantai FTI secara realtime. Rascal bisa jalan tanpa nabrak dinding satu kali pun.",
     "Catatan_Konteks": "Rasheed melihat grafik sensor lidar di layar monitornya."},
    {"Story_Id": "STR_CH2_10_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Pengerjaan ganda berjalan sempurna. Slot AI nuntasin hitungan, tangan gue fokus ke mekanik fisik Rascal.",
     "Catatan_Konteks": "Tersenyum bangga melihat Rascal mengibaskan ekor servo kecilnya."},

    # STR_CH2_10_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH2_10_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Rasheed! Rascal barusan nganterin berkas dokumen dari meja depan ke ruangan dosen sendiri! Semua anak lab heboh tepuk tangan!",
     "Catatan_Konteks": "Divan tertawa bangga menyaksikan kecerdasan Rascal."},
    {"Story_Id": "STR_CH2_10_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Bang Divan... Rascal udah belajar membaca tag ruangan. Saya seneng banget Rascal bisa berguna buat orang banyak.",
     "Catatan_Konteks": "Wajah Rasheed memerah hangat karena bahagia."},

    # STR_CH2_10_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH2_10_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Setengah semester perkuliahan robotika selesai. Portofolio sensor fusion masuk tahap integrasi akhir tanpa hambatan.",
     "Catatan_Konteks": "Rasheed menginspeksi jalur PCB empat lapis."},
    {"Story_Id": "STR_CH2_10_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tugas akhir prototipe fisik bakal segera dirakit. Semua modul program prasyarat sudah berhasil diuji coba.",
     "Catatan_Konteks": "Menyiapkan komponen rangka aluminium di meja kerja."},

    # STR_CH2_10_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH2_10_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di taman depan fakultas teknik saat istirahat siang, Rasheed duduk menikmati semilir angin sementara Rascal duduk tenang di dekat kakinya.",
     "Catatan_Konteks": "Momen kebersamaan damai di sela kesibukan teknik."},
    {"Story_Id": "STR_CH2_10_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Stamina masih terjaga, pemahaman materi optimal. Waktunya masuk ke laboratorium komputasi lagi.",
     "Catatan_Konteks": "Berdiri mengajak Rascal melangkah teratur."},

    # STR_CH2_10_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH2_10_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Overheat parah... Beban komputasi bot AI terlalu tinggi sampai modul driver motor Rascal terbakar...",
     "Catatan_Konteks": "Rasheed meniup asap tipis yang keluar dari punggung Rascal."},
    {"Story_Id": "STR_CH2_10_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Maafin gue, Rascal... Karena gue serakah ngejar dua tugas sekaligus, lu yang harus jadi korbannya...",
     "Catatan_Konteks": "Mendekap Rascal dengan perasaan bersalah yang mendalam."},

    # STR_CH2_10_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH2_10_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Rasheed! Lu pusing sampai mimisan gini kok masih megang solder panas?! Duduk di sofa dulu, biar abang yang cabut colokannya!",
     "Catatan_Konteks": "Divan merebut solder dari tangan Rasheed yang gemetar lelah."},
    {"Story_Id": "STR_CH2_10_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kepala saya berputar, Bang... Kode-kode di layar monitor kayak terbang semua... Saya capek banget...",
     "Catatan_Konteks": "Menyandarkan kepalanya di meja dengan lemas."},

    # =========================================================================
    # CHAPTER 3 TRANSITION (Hari ke-12 -> Hari ke-13)
    # =========================================================================
    # STR_CH3_10_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH3_10_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Rangkaian lengan mekanik dan navigasi otonom Rascal lulus kalibrasi dewan penguji FTI. Seluruh metrik akurasi di atas 95 persen.",
     "Catatan_Konteks": "Rasheed memegang lembar verifikasi kelayakan prototipe."},
    {"Story_Id": "STR_CH3_10_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Empat siklus terakhir. Demonstrasi sidang akhir di depan seluruh dosen tinggal selangkah lagi. Kita pasti bisa, Rascal.",
     "Catatan_Konteks": "Rascal melompat kecil dan menyentuh tangan Rasheed."},

    # STR_CH3_10_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH3_10_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Rasheed! Berita robot anjing AI buatan lu masuk buletin kampus edisi dies natalis! Dosen-dosen pada muji inovasi lu!",
     "Catatan_Konteks": "Divan menunjukkan koran kampus dengan wajah semringah."},
    {"Story_Id": "STR_CH3_10_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak, Bang Divan... Rascal bukan cuma robot biasa buat saya, dia keluarga yang selalu ada.",
     "Catatan_Konteks": "Mata Rasheed berkaca-kaca haru."},

    # STR_CH3_10_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH3_10_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tahap akhir pengujian daya tahan baterai Rascal. Tiga jam uji jalan tanpa penurunan voltase yang signifikan.",
     "Catatan_Konteks": "Rasheed memeriksa grafik multimeter digital."},
    {"Story_Id": "STR_CH3_10_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kondisi perangkat keras dan perangkat lunak sinkron. Tinggal menjaga fokus di sisa empat hari perkuliahan.",
     "Catatan_Konteks": "Menutup casing pelindung robot dengan obeng presisi."},

    # STR_CH3_10_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH3_10_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Malam hari di lab FTI. Suara ketukan tombol kibor Rasheed melambat saat baris-baris skrip pengujian akhir berhasil dikompilasi.",
     "Catatan_Konteks": "Ketenangan menjelang sidang prototipe akhir."},
    {"Story_Id": "STR_CH3_10_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Semua persiapan tuntas. Besok pagi kita jalani babak penentuan dengan kepala dingin.",
     "Catatan_Konteks": "Menatap Rascal yang tertidur di samping laptopnya."},

    # STR_CH3_10_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH3_10_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Catastrophic crash! Seluruh model inferensi Rascal korup pas simulasi akhir... Rascal nggak bisa gerak sama sekali!",
     "Catatan_Konteks": "Rasheed menatap layar merah error dengan napas tersengal ketakutan."},
    {"Story_Id": "STR_CH3_10_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Bangun, Rascal... Tolong jangan mati kayak gini... Lu satu-satunya teman yang gue punya di dunia ini...",
     "Catatan_Konteks": "Memeluk tubuh logam Rascal yang dingin dengan air mata tumpah."},

    # STR_CH3_10_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH3_10_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Rasheed! Tenang dulu, istighfar! Jangan dibanting obengnya! Sini, abang bantu cek jalur kabel power-nya pelan-pelan!",
     "Catatan_Konteks": "Divan menahan kedua tangan Rasheed yang gemetar histeris di meja bengkel."},
    {"Story_Id": "STR_CH3_10_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-10", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Waktunya tinggal empat hari, Bang Divan! Kalau prototipe ini gagal, impian saya hancur dan saya bakal sendirian lagi...",
     "Catatan_Konteks": "Suara Rasheed tercekat menahan keputusasaan yang membakar dadanya."},

    # =========================================================================
    # ENDING EPILOGUES (END_01 s.d. END_10)
    # =========================================================================
    # END_01: Mahakarya Paripurna (A & B)
    {"Story_Id": "STR_END_01_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Demonstrasi robotika di aula utama FTI berakhir dengan tepuk tangan meriah dari dewan juri dan profesor rekayasa. Rascal berhasil menyelesaikan seluruh simulasi penyelamatan rintangan secara mandiri.",
     "Catatan_Konteks": "Kemenangan mutlak inovasi AI Rasheed dan robot Rascal."},
    {"Story_Id": "STR_END_01_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Lulusan Terbaik Fakultas Teknik! Adik abang beneran hebat luar biasa! Liat tuh, Rascal ikut lompat-lompat seneng!",
     "Catatan_Konteks": "Divan memeluk Rasheed dengan mata berkaca-kaca bangga."},
    {"Story_Id": "STR_END_01_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Terima kasih banyak, Bang Divan... Sekarang saya tahu, saya nggak pernah sendirian lagi di dunia ini.",
     "Catatan_Konteks": "Rasheed menggendong Rascal dengan senyum paling bahagia seumur hidupnya."},

    {"Story_Id": "STR_END_01_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di panggung wisuda, Rasheed melangkah maju didampingi Rascal yang berjalan anggun di sampingnya mengenakan topi toga mini.",
     "Catatan_Konteks": "Momen bersejarah kelulusan Rasheed dan Rascal."},
    {"Story_Id": "STR_END_01_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Dari anak panti asuhan yang cuma bisa merakit sampah komputer... sampai berdiri di sini sebagai insinyur AI. Mimpi kita jadi nyata, Rascal.",
     "Catatan_Konteks": "Menatap ijazah dengan rasa syukur yang mendalam."},

    # END_02: Kemenangan yang Hampa (A & B)
    {"Story_Id": "STR_END_02_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Prototipe robot sempurna dengan nilai IPK 3.89. Semua perusahaan teknologi berebut ngasih tawaran kerja. Tapi badan gue ambruk karena tifus dan dehidrasi parah.",
     "Catatan_Konteks": "Rasheed terbaring di ranjang kosan dengan wajah pucat."},
    {"Story_Id": "STR_END_02_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Rascal duduk di samping kasur, menatap gue dengan sensor kameranya... Buat apa robot ini pintar kalau penciptanya nggak punya tenaga buat tersenyum?",
     "Catatan_Konteks": "Menatap langit-langit kamar dengan kehampaan batin."},

    {"Story_Id": "STR_END_02_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Rasheed, piala robot terbaik lu ada di lemari lab. Tapi liat mata lu... Lu kayak orang yang kehilangan arah hidup.",
     "Catatan_Konteks": "Divan menyodorkan semangkuk bubur ayam hangat."},
    {"Story_Id": "STR_END_02_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Saya terlalu memaksakan komputasi dan mengabaikan istirahat, Bang. Hasilnya sempurna, tapi batin saya terasa kosong melompong.",
     "Catatan_Konteks": "Mengaduk bubur tanpa nafsu makan."},

    # END_03: Harmoni Kehidupan (A & B)
    {"Story_Id": "STR_END_03_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nilai sidang memuaskan, robot Rascal berfungsi stabil, dan gue punya waktu buat nongkrong santai bareng Bang Divan makan sate ayam.",
     "Catatan_Konteks": "Rasheed duduk santai di warung tenda depan kampus."},
    {"Story_Id": "STR_END_03_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Ini baru hidup mahasiswa yang seimbang, Sheed! Otak pinter, badan sehat, persahabatan jalan terus!",
     "Catatan_Konteks": "Keduanya tertawa hangat menikmati kebersamaan."},

    {"Story_Id": "STR_END_03_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Belajar mengatur waktu ternyata sama kayak mengatur alokasi memori komputer: jangan biarkan satu proses memakan seluruh sumber daya.",
     "Catatan_Konteks": "Rasheed menulis refleksi akhir di buku catatan lognya."},
    {"Story_Id": "STR_END_03_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Semester ini adalah kemenangan harmoni buat gue dan Rascal.",
     "Catatan_Konteks": "Mengelus Rascal yang bersandar di pangkuannya."},

    # END_04: Pragmatis Bertahan (A & B)
    {"Story_Id": "STR_END_04_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Prototipe robot lulus uji coba dasar meski sensor kameranya masih pakai tipe standar. Ijazah sarjana teknik resmi di tangan.",
     "Catatan_Konteks": "Rasheed menerima transkrip kelulusan di ruang tata usaha."},
    {"Story_Id": "STR_END_04_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nggak perlu terlalu muluk-muluk jadi yang terhebat. Lulus tepat waktu dan bisa cari kerja buat mandiri itu udah pencapaian besar.",
     "Catatan_Konteks": "Tersenyum lega memasukkan berkas ke tasnya."},

    {"Story_Id": "STR_END_04_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Selamat ya, Rasheed! Resmi menyandang gelar sarjana teknik! Habis ini mau ngembangin Rascal ke arah mana?",
     "Catatan_Konteks": "Divan memberi selamat di halaman fakultas."},
    {"Story_Id": "STR_END_04_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Mau cari kerja di industri robotik dulu, Bang. Buat modal beli motor servo industri yang lebih presisi buat Rascal.",
     "Catatan_Konteks": "Menatap masa depan dengan rencana realistis."},

    # END_05: Penyelamat Detik Terakhir / 85% Clutch (A & B)
    {"Story_Id": "STR_END_05_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Aturan delapan puluh lima persen kumpul nekat! Modul navigasi Rascal gue patch darurat tiga menit sebelum dewan juri masuk ruangan!",
     "Catatan_Konteks": "Rasheed berkeringat dingin memegang kabel jumper darurat."},
    {"Story_Id": "STR_END_05_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Dan Rascal berhasil jalan sampai garis akhir tanpa error! Jantung gue rasanya mau copot, tapi dewan penguji ngasih nilai lulus!",
     "Catatan_Konteks": "Tertawa bahagia mendekap Rascal erat-erat."},

    {"Story_Id": "STR_END_05_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Gila menegangkan banget sidangnya, Sheed! Tadi pas Rascal sempet berhenti dua detik di tikungan, abang udah nahan napas!",
     "Catatan_Konteks": "Divan mengusap dada leganya di koridor lab."},
    {"Story_Id": "STR_END_05_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Saya juga lemes, Bang... Tapi Rascal punya sistem recovery otomatis. Keberuntungan berpihak ke kerja keras kita.",
     "Catatan_Konteks": "Tersenyum lebar dengan rasa syukur luar biasa."},

    # END_06: Lulus Tertatih (A & B)
    {"Story_Id": "STR_END_06_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kaki Rascal sempat patah pas uji coba lapangan, dua kali korslet di ruang sidang. Tapi akhirnya, nilai C plus cukup buat nyelamatin kelulusan gue.",
     "Catatan_Konteks": "Rasheed menatap prototipe robotnya yang penuh lakban perak."},
    {"Story_Id": "STR_END_06_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Penuh tambalan, tapi tetap jalan. Kayak hidup gue sendiri. Kami berhasil melewati badai ini bersama.",
     "Catatan_Konteks": "Tersenyum lembut menepuk punggung Rascal."},

    {"Story_Id": "STR_END_06_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Perjuangan yang berat ya, Rasheed. Tapi abang bangga, lu nggak pernah ninggalin Rascal sendirian sampai garis finis.",
     "Catatan_Konteks": "Divan merangkul pundak Rasheed di tangga lab."},
    {"Story_Id": "STR_END_06_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Iya, Bang. Lulus tertatih jauh lebih baik daripada berhenti di tengah jalan.",
     "Catatan_Konteks": "Menatap gedung FTI dengan kebanggaan sunyi."},

    # END_07: Tumbang di Garis Tempur / Total Burnout (A & B)
    {"Story_Id": "STR_END_07_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Rasheed tergeletak pingsan di lantai laboratorium di bawah meja kerja yang penuh tumpahan solder dan komponen IC yang terbakar. Di sampingnya, Rascal mengeluarkan bunyi beep darurat terus-menerus.",
     "Catatan_Konteks": "Kolaps fisik akibat maraton coding dan perakitan tanpa henti."},
    {"Story_Id": "STR_END_07_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Ambulans! Tolong panggil ambulans kampus sekarang! Denyut nadi Rasheed lemah banget!",
     "Catatan_Konteks": "Divan berteriak histeris meminta pertolongan di koridor lab."},
    {"Story_Id": "STR_END_07_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Rascal... lindungi... modulnya...",
     "Catatan_Konteks": "Bisikan lirih Rasheed sebelum kesadarannya hilang sepenuhnya."},

    {"Story_Id": "STR_END_07_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Tiga siklus berturut-turut stres di level sepuluh. Sistem biologis gue mengalami overheating fatal yang nggak bisa direstart dengan tidur biasa.",
     "Catatan_Konteks": "Rasheed menatap infus di ruang rawat darurat rumah sakit."},
    {"Story_Id": "STR_END_07_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Semester gue gugur di sini. Badan manusia ternyata nggak punya sistem pendingin cadangan kayak prosesor robot.",
     "Catatan_Konteks": "Memejamkan mata meratapi kelelahan tubuhnya."},

    # END_08: Jiwa yang Membeku / Apathy Drop-Out (A & B)
    {"Story_Id": "STR_END_08_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kamar kos Rasheed gelap dan senyap. Komputer utama mati total, dan Rascal teronggok di sudut ruangan dengan baterai yang habis tanpa pernah diisi ulang lagi.",
     "Catatan_Konteks": "Apatis total dan kehilangan gairah cipta teknologi."},
    {"Story_Id": "STR_END_08_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Buat apa ngerakit robot... Kalau pada akhirnya gue tetep anak panti yang sendirian di ruangan ini. Semua ini nggak ada gunanya.",
     "Catatan_Konteks": "Menatap dinding kamar kosong dalam kehampaan rasa."},

    {"Story_Id": "STR_END_08_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Rasheed, buka pintunya! Abang bawain suku cadang servo baru yang lu cari kemarin! Ayo bangun, Sheed!",
     "Catatan_Konteks": "Divan menggedor pintu kamar kos Rasheed yang terkunci rapat."},
    {"Story_Id": "STR_END_08_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Bawa pulang aja servonya, Bang Divan... Saya udah nggak mau nyentuh robotik lagi seumur hidup.",
     "Catatan_Konteks": "Suara tanpa nada dari balik pintu kamar kos."},

    # END_09: Terjegal Presensi / Attendance Trap (A & B)
    {"Story_Id": "STR_END_09_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Surat keputusan prodi Robotika FTI keluar resmi. Rasheed Al-Haq dinyatakan gugur dalam semester ini karena ketidakhadiran di kuliah wajib melebihi batas toleransi.",
     "Catatan_Konteks": "Lupa waktu saat coding di ruang server berujung drop-out presensi."},
    {"Story_Id": "STR_END_09_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Terlalu asyik ngoprek algoritma di server sampai lupa kalau kuliah wajib butuh kehadiran fisik di kelas. Kebodohan yang harus dibayar mahal.",
     "Catatan_Konteks": "Menatap surat dekanat dengan rasa penyesalan yang dalam."},

    {"Story_Id": "STR_END_09_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kenapa lu bolos kuliah etika komputasi dua kali berturut-turut, Sheed? Kan abang udah ingetin dosennya ketat banget soal absen!",
     "Catatan_Konteks": "Divan menyayangkan kegagalan presensi Rasheed di lobi FTI."},
    {"Story_Id": "STR_END_09_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Saya salah perhitungan, Bang Divan... Saya kira hasil kode yang bagus bisa menggantikan kehadiran di kelas. Ternyata aturan kampus nggak kayak logika komputer.",
     "Catatan_Konteks": "Menundukkan kepala mengakui kelalaian fatalnya."},

    # END_10: Karya yang Menggantung / Unfinished Semester (A & B)
    {"Story_Id": "STR_END_10_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Siklus ke-16 berakhir saat server pengumpulan tugas akhir FTI dikunci otomatis. Prototipe fisik Rascal masih kekurangan modul sensor penglihatan akhir untuk bisa didemokan.",
     "Catatan_Konteks": "Waktu semester habis sebelum perakitan robot selesai sempurna."},
    {"Story_Id": "STR_END_10_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Waktu kita habis, Rascal... Tinggal sepuluh persen lagi, tapi kalender kampus nggak mau nunggu.",
     "Catatan_Konteks": "Menatap robot Rascal yang baru setengah terpasang casingnya."},
    {"Story_Id": "STR_END_10_EPI_CHR10_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tapi kita nggak bakal berhenti. Semester depan, prototipe ini bakal jalan sempurna.",
     "Catatan_Konteks": "Menyimpan alat obeng dengan tekad yang tetap menyala di dadanya."},

    {"Story_Id": "STR_END_10_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Nggak apa-apa, Rasheed. Masih ada semester depan. Fondasi robot lu udah kuat banget, tinggal finalisasi perakitan aja.",
     "Catatan_Konteks": "Divan menepuk pundak Rasheed menenangkan kekecewaannya."},
    {"Story_Id": "STR_END_10_EPI_CHR10_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-10", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Iya, Bang Divan. Gagal menyelesaikan tepat waktu bukan berarti robot ini gagal berfungsi. Kami bakal kembali lebih siap.",
     "Catatan_Konteks": "Mengangguk mantap memegang tangan Divan."},
]
