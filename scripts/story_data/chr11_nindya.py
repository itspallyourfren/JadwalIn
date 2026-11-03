# -*- coding: utf-8 -*-
"""
Dialog Lengkap CHR-11 Nindya Pramesti (Fakultas Teknik Sipil dan Perencanaan / S1 Arsitektur)
Total: 40 Adegan (Prologue A/B, Transisi Ch 1-3 [PROD/STABIL/KEWAL A/B], Epilog END_01..10 A/B)
Gaya: /writer (Suara Mahasiswa Alami, Mandor Studio, Tekanan Keluarga STEM, Maket Balsa, Mitra Nirmala)
"""

NINDYA_DIALOGUES = [
    # =========================================================================
    # PROLOGUE (Chapter 1 - Awal Semester)
    # =========================================================================
    # STR_PRO_11_A: Studio arsitektur larut malam memotong balsa bersama Teman Studio
    {"Story_Id": "STR_PRO_11_A", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Aroma lem kayu dan serpihan debu balsa beterbangan di studio perancangan arsitektur. Nindya memegang penggaris segitiganya dengan presisi milimeter di atas kertas kalkir.",
     "Catatan_Konteks": "Nindya bekerja dengan konsentrasi penuh di studio arsitektur."},
    {"Story_Id": "STR_PRO_11_A", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Teman Studio", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Nin, gila lu baru hari pertama asistensi udah motong maket akrilik serapi ini. Jangan bikin standar studio ketinggian napa!",
     "Catatan_Konteks": "Teman studio mengeluh kagum melihat ketelitian Nindya."},
    {"Story_Id": "STR_PRO_11_A", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Toleransi kemiringan di studio ini nol koma lima milimeter. Kalau pondasinya meleset di awal, gedung lu bakal roboh di babak akhir.",
     "Catatan_Konteks": "Suara tegas Nindya khas mandor lapangan yang disiplin."},
    {"Story_Id": "STR_PRO_11_A", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Gue harus buktiin kalau arsitektur bukan sekadar 'gambar rumah-rumahan' kayak yang selalu diomongin keluarga gue di meja makan.",
     "Catatan_Konteks": "Genggaman tangannya pada cutter mengeras mengingat sindiran keluarganya."},

    # STR_PRO_11_B: Menerima telepon keluarga besar STEM di selasar bersama Nirmala
    {"Story_Id": "STR_PRO_11_B", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Nindya menutup panggilan telepon ponselnya dengan rahang terkatup rapat. Di sampingnya di selasar taman, Nirmala memandang dengan tatapan teduh.",
     "Catatan_Konteks": "Nindya baru saja ditelepon orang tuanya yang menuntut prestasi kuantitatif."},
    {"Story_Id": "STR_PRO_11_B", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Dari keluargamu lagi, Nindya? Tarik napas dulu... Kamu tidak harus memikul semua ekspektasi mereka sekaligus.",
     "Catatan_Konteks": "Nirmala menyentuh lengan Nindya dengan lembut."},
    {"Story_Id": "STR_PRO_11_B", "Kategori": "Prologue", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Kakak pertama doktoral di Jerman, kakak kedua insinyur nuklir... Tiap kumpul keluarga gue dianggap cuma 'tukang gambar dekorasi'. Gue bakal bikin mereka bungkam semester ini, Nir.",
     "Catatan_Konteks": "Nindya menyeka sudut matanya dengan cepat, menolak terlihat lemah."},

    # =========================================================================
    # CHAPTER 1 TRANSITION (Hari ke-4 -> Hari ke-5)
    # =========================================================================
    # STR_CH1_11_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH1_11_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Analisis tapak dan zonasi ruang komunal hunian di-ACC dosen pengampu tanpa satu pun catatan revisi merah.",
     "Catatan_Konteks": "Nindya menggulung lembar kalkir cetak biru dengan rapi."},
    {"Story_Id": "STR_CH1_11_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Ketahanan tekan struktur mental gue masih di angka optimal. Pondasi semester ini sudah berdiri kokoh.",
     "Catatan_Konteks": "Tersenyum bangga menyelipkan pensil kayu ke sanggul rambutnya."},

    # STR_CH1_11_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH1_11_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Selamat, Nindya! Dosen studio yang terkenal galak itu tadi memuji konsep pencahayaan alami di rancanganmu ya?",
     "Catatan_Konteks": "Nirmala menyambut Nindya di pintu keluar studio."},
    {"Story_Id": "STR_CH1_11_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Nir. Kerja keras semalaman motong stirofoam nggak sia-sia. Tapi perjalanan masih panjang, gue nggak boleh lengah.",
     "Catatan_Konteks": "Tersenyum puas meski tetap bersikap waspada."},

    # STR_CH1_11_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH1_11_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Empat siklus pertama selesai. Jadwal kuliah teori sains bangunan dan asistensi studio terbagi seimbang.",
     "Catatan_Konteks": "Nindya memeriksa tabung gambar di punggungnya."},
    {"Story_Id": "STR_CH1_11_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Jangan terburu-buru merakit maket besar. Selesaikan dulu detail sambungan baja di gambar kerja.",
     "Catatan_Konteks": "Melangkah mantap menuju perpustakaan teknik."},

    # STR_CH1_11_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH1_11_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Malam hari di studio FTSP. Nindya membersihkan serutan pensil di meja gambarnya sebelum merapikan alat ukur.",
     "Catatan_Konteks": "Keteraturan kerja calon arsitek profesional."},
    {"Story_Id": "STR_CH1_11_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Semua presisi sesuai rencana. Waktunya pulang ke kos dan istirahat sebelum babak kedua.",
     "Catatan_Konteks": "Menyandang tabung gambar hitamnya dengan tenang."},

    # STR_CH1_11_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH1_11_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Penggaris T gue patah... Tangan gue kapalan dan perih banget kena sayatan cutter balsa tadi malam.",
     "Catatan_Konteks": "Nindya menatap plester luka di jari-jarinya di studio."},
    {"Story_Id": "STR_CH1_11_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Dua hari lagi asistensi modul satu, tapi garis potong gue masih miring satu mili. Kenapa gue nggak bisa secerdas kakak-kakak gue?!",
     "Catatan_Konteks": "Menahan gemetar frustrasi meremas lembaran kertas kalkir."},

    # STR_CH1_11_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH1_11_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Teman Studio", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Nindya, mata lu sayu banget kayak orang nggak tidur empat hari! Muka lu pucat kena debu amplas maket!",
     "Catatan_Konteks": "Teman studio khawatir melihat kondisi fisik Nindya."},
    {"Story_Id": "STR_CH1_11_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Gue nggak butuh dikasihani. Kalau lu mau tidur, tidur aja sana. Jangan ganggu waktu asistensi gue.",
     "Catatan_Konteks": "Menjawab dingin menutupi kelelahan fisiknya yang akut."},

    # =========================================================================
    # CHAPTER 2 TRANSITION (Hari ke-8 -> Hari ke-9)
    # =========================================================================
    # STR_CH2_11_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH2_11_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pengampu", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Karya maket struktur bentang lebar kamu luar biasa, Nindya. Detail truss baja dan perhitungannya sangat matang untuk mahasiswa semester ini.",
     "Catatan_Konteks": "Dosen pengampu studio menandatangani lembar ACC penuh."},
    {"Story_Id": "STR_CH2_11_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak atas arahannya, Pak. Saya akan lanjutkan ke tahap perancangan DED gedung publik.",
     "Catatan_Konteks": "Membungkuk hormat dengan kepuasan batin yang mendalam."},

    # STR_CH2_11_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH2_11_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nindya, lihat! Maket buatanmu dipajang di etalase lobi utama FTSP! Banyak dosen yang berhenti untuk melihatnya!",
     "Catatan_Konteks": "Nirmala menarik tangan Nindya melihat pajangan lobi."},
    {"Story_Id": "STR_CH2_11_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Akhirnya... Kerja keras di studio mulai keliatan wujudnya. Kali ini, keluarga gue nggak bakal bisa ngeremehin arsitektur lagi.",
     "Catatan_Konteks": "Menatap maket buatannya dengan binar mata bangga."},

    # STR_CH2_11_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH2_11_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Tengah semester tuntas. Tugas-tugas kecil berskala sedang selesai dieksekusi, gerbang tugas akhir mulai terbuka.",
     "Catatan_Konteks": "Nindya merapikan meja studionya dari serbuk kayu."},
    {"Story_Id": "STR_CH2_11_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Maket master tugas akhir menuntut ketahanan kompresi tinggi. Karantina studio otomatis bakal segera dimulai.",
     "Catatan_Konteks": "Menghitung lembaran akrilik transparan yang dibutuhkan."},

    # STR_CH2_11_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH2_11_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Sore hari yang sejuk di koridor Fakultas Teknik Sipil dan Perencanaan. Nindya meminum kopi hangat sambil meninjau skala perbandingan tapak 1:100.",
     "Catatan_Konteks": "Kondisi tenang di tengah ritme studio yang padat."},
    {"Story_Id": "STR_CH2_11_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Skala proporsional aman. Sekarang waktunya rehat sebelum ronde malam.",
     "Catatan_Konteks": "Menghela napas santai menikmati waktu istirahatnya."},

    # STR_CH2_11_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH2_11_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pengampu", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Struktur atap ini nggak masuk akal secara beban gravitasi, Nindya. Rombak total dari denah dasar. Asistensi kamu ditolak.",
     "Catatan_Konteks": "Spidol merah dosen mencoret lembar kalkir Nindya dengan kasar."},
    {"Story_Id": "STR_CH2_11_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Dua minggu begadang... dicoret dalam dua detik. Kenapa gue selalu ngerasa nggak pernah cukup pintar di ruangan ini...",
     "Catatan_Konteks": "Menatap coretan merah dengan mata memerah menahan tangis."},

    # STR_CH2_11_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH2_11_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Nindya! Kenapa tanganmu gemetar hebat begini? Duduk dulu, minum teh melati ini pelan-pelan...",
     "Catatan_Konteks": "Nirmala mendapati Nindya duduk lemas di pojok selasar yang gelap."},
    {"Story_Id": "STR_CH2_11_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Nir... Tadi ayah gue telepon lagi, nanyain IPK gue bisa di atas tiga koma delapan atau nggak. Gue sesak napas banget tiap kali dengar suara mereka...",
     "Catatan_Konteks": "Pertahanan baja Nindya runtuh di hadapan Nirmala."},

    # =========================================================================
    # CHAPTER 3 TRANSITION (Hari ke-12 -> Hari ke-13)
    # =========================================================================
    # STR_CH3_11_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH3_11_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Maket master Tugas Akhir skala 1:100 berdiri kokoh dengan detail akrilik presisi. Lampu LED pencahayaan interior menyala sempurna.",
     "Catatan_Konteks": "Nindya menguji sistem kelistrikan maket arsitekturnya."},
    {"Story_Id": "STR_CH3_11_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Empat siklus terakhir. Sidang pleno karya di depan dewan penguji tinggal selangkah lagi. Bukti arsitektur gue sudah siap.",
     "Catatan_Konteks": "Tersenyum penuh percaya diri menatap karyanya."},

    # STR_CH3_11_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH3_11_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Indah sekali maket ini, Nindya! Setiap lekukannya seperti memiliki jiwa dan cerita yang hidup.",
     "Catatan_Konteks": "Nirmala mengagumi maket Nindya di ruang studio."},
    {"Story_Id": "STR_CH3_11_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Makasih selalu percaya sama gue, Nirmala. Tanpa ruang aman yang lu kasih, mungkin tangan gue udah patah di tengah jalan.",
     "Catatan_Konteks": "Menatap Nirmala dengan senyum penuh kehangatan."},

    # STR_CH3_11_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH3_11_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Pemasangan vegetasi maket dan penataan lembar poster presentasi A0 berjalan sesuai jadwal.",
     "Catatan_Konteks": "Nindya menyusun poster di dinding panel pameran."},
    {"Story_Id": "STR_CH3_11_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Jaga stamina di babak penentuan. Tinggal empat hari menuju sidang kelulusan.",
     "Catatan_Konteks": "Mengecek daftar periksa kelengkapan pameran."},

    # STR_CH3_11_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH3_11_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Studio arsitektur berangsur hening saat malam larut. Nindya meminum air mineral sambil mengamati bayangan maketnya di bawah lampu spotlight.",
     "Catatan_Konteks": "Kesiapan mental arsitek sebelum hari penjurian."},
    {"Story_Id": "STR_CH3_11_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Struktur sudah teruji. Sekarang giliran gue yang mempertahankan argumen di depan dewan penguji.",
     "Catatan_Konteks": "Menatap maket dengan pandangan mantap."},

    # STR_CH3_11_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH3_11_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "KRAK! Maket akrilik gue kesenggol pas mau dipindah ke meja pameran... Sudut kanopinya retak berantakan!",
     "Catatan_Konteks": "Nindya menatap serpihan akrilik yang patah di lantai studio."},
    {"Story_Id": "STR_CH3_11_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Waktunya tinggal empat hari... Kenapa di saat paling penting kayak gini semuanya harus hancur?!",
     "Catatan_Konteks": "Mencengkeram kepalanya dalam kepanikan luar biasa."},

    # STR_CH3_11_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH3_11_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Nindya, lepas cutternya! Jari kamu berdarah kena pecahan akrilik! Ayo ke poliklinik sekarang!",
     "Catatan_Konteks": "Nirmala menarik tangan Nindya yang terluka."},
    {"Story_Id": "STR_CH3_11_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-11", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Nggak mau, Nir! Gue harus lem ulang maket ini sampai pagi! Kalau gue gagal, seumur hidup keluarga gue bakal bener ngatain gue anak nggak berguna!",
     "Catatan_Konteks": "Suara Nindya pecah dalam tangisan histeris yang tertahan bertahun-tahun."},

    # =========================================================================
    # ENDING EPILOGUES (END_01 s.d. END_10)
    # =========================================================================
    # END_01: Mahakarya Paripurna (A & B)
    {"Story_Id": "STR_END_01_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Pameran karya arsitektur terbaik se-universitas dibuka dengan maket mahakarya Nindya Pramesti sebagai pusat perhatian dewan kurator nasional.",
     "Catatan_Konteks": "Kemenangan mutlak karya arsitektur Nindya."},
    {"Story_Id": "STR_END_01_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Lihat keluargamu di depan maket itu, Nindya. Mereka terdiam kagum. Hari ini kamu membuktikan bahwa arsitektur adalah sains peradaban manusia.",
     "Catatan_Konteks": "Nirmala tersenyum haru di samping Nindya."},
    {"Story_Id": "STR_END_01_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Dan yang paling penting, Nir... Gue nggak butuh pengakuan mereka lagi buat ngerasa berharga. Gue bangga sama karya gue sendiri.",
     "Catatan_Konteks": "Tersenyum lepas dengan kepala tegak penuh martabat."},

    {"Story_Id": "STR_END_01_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di podium wisuda, Nindya menerima piagam lulusan terbaik dengan toga hitam dan dua pensil kayu yang tetap terselip rapi di sanggul rambutnya.",
     "Catatan_Konteks": "Simbol jati diri arsitek tangguh di hari kelulusan."},
    {"Story_Id": "STR_END_01_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Tangan kapalan dan luka cutter ini adalah mahkota perjuangan gue. Sekarang waktunya merancang dunia nyata.",
     "Catatan_Konteks": "Menatap masa depan dengan mata berbinar tekad."},

    # END_02: Kemenangan yang Hampa (A & B)
    {"Story_Id": "STR_END_02_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Maket gue meraih skor tertinggi di dekanat. Ayah dan ibu gue tersenyum bangga di depan dosen. Tapi jari-jari tangan gue tremor dan mati rasa karena saraf kejepit.",
     "Catatan_Konteks": "Nindya duduk di bangku selasar dengan pergelangan tangan diperban."},
    {"Story_Id": "STR_END_02_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Gue dapet pujian yang gue kejar belasan tahun... tapi tubuh dan jiwa gue remuk di sepanjang perjalanan.",
     "Catatan_Konteks": "Menatap trofi kejuaraan arsitektur dengan rasa hampa."},

    {"Story_Id": "STR_END_02_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kamu menang, Nindya. Tapi tatapan matamu begitu dingin... Seolah kamu sedang menghadiri pemakaman dirimu sendiri.",
     "Catatan_Konteks": "Nirmala memandang prihatin dari seberang meja pameran."},
    {"Story_Id": "STR_END_02_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Karena yang menang hari ini cuma ego keluarga gue, Nir. Nindya yang suka menggambar udah mati di studio dua minggu lalu.",
     "Catatan_Konteks": "Suara tanpa emosi menandai kelelahan spiritualnya."},

    # END_03: Harmoni Kehidupan (A & B)
    {"Story_Id": "STR_END_03_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Maket selesai tepat waktu dengan nilai A, tangan sehat tanpa cedera, dan gue punya waktu buat minum kopi sore bareng Nirmala.",
     "Catatan_Konteks": "Nindya duduk santai di teras kantin FTSP."},
    {"Story_Id": "STR_END_03_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Gedung yang kokoh lahir dari arsitek yang bahagia. Senang melihatmu tersenyum lepas seperti ini, Nindya.",
     "Catatan_Konteks": "Keduanya tertawa hangat menikmati kebersamaan."},

    {"Story_Id": "STR_END_03_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Menyusun batas kerja di studio ternyata kunci utama ketahanan struktur mental. Nggak perlu menyiksa diri demi membuktikan nilai diri.",
     "Catatan_Konteks": "Nindya merapikan alat gambarnya dengan tenang."},
    {"Story_Id": "STR_END_03_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Semester ini mengajarkan gue arti keseimbangan sejati antara karya dan kemanusiaan.",
     "Catatan_Konteks": "Menatap gedung studio dengan rasa damai."},

    # END_04: Pragmatis Bertahan (A & B)
    {"Story_Id": "STR_END_04_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Maket fungsional lulus uji kelayakan dewan dosen dengan nilai B plus. Sertifikat kompetensi perancangan resmi disahkan prodi.",
     "Catatan_Konteks": "Nindya menerima lembar yudisium di ruang akademik."},
    {"Story_Id": "STR_END_04_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Yang penting lulus tepat waktu dan siap magang di biro arsitektur profesional. Hidup realistis itu melegakan.",
     "Catatan_Konteks": "Memasukkan berkas ke tabung gambar dengan mantap."},

    {"Story_Id": "STR_END_04_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Teman Studio", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Selamat, Nin! Akhirnya terbebas dari siksaan asistensi studio! Habis ini mau lamar ke konsultan mana?",
     "Catatan_Konteks": "Teman studio menyapa ramah di lobi kampus."},
    {"Story_Id": "STR_END_04_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Ke biro konsultan bangunan hijau tropis. Gue mau belajar eksekusi proyek nyata tanpa banyak beban gengsi.",
     "Catatan_Konteks": "Tersenyum optimis menatap peluang masa depannya."},

    # END_05: Penyelamat Detik Terakhir / 85% Clutch (A & B)
    {"Story_Id": "STR_END_05_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Aturan delapan puluh lima persen kumpul nekat! Lem akrilik maket masih basah kuyup pas gue bawa lari masuk ruang sidang!",
     "Catatan_Konteks": "Nindya berdiri ngos-ngosan di depan meja juri pameran."},
    {"Story_Id": "STR_END_05_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Dan dewan penguji memuji keberanian konsep gubahan bentuknya! Perfeksionisme gue hampir membunuh karya ini kalau gue nggak nekat kumpul!",
     "Catatan_Konteks": "Tertawa lepas mengusap peluh di keningnya."},

    {"Story_Id": "STR_END_05_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pengampu", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Nindya, lima detik lagi pintu studio ditutup. Maketmu belum sepenuhnya kering, tapi konsep strukturnya layak diluluskan.",
     "Catatan_Konteks": "Dosen pengampu menandatangani lembar berita acara di batas akhir."},
    {"Story_Id": "STR_END_05_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih atas kesempatannya, Pak! Pengalaman paling mendebarkan seumur hidup saya!",
     "Catatan_Konteks": "Membungkuk penuh rasa syukur atas keberuntungan nekatnya."},

    # END_06: Lulus Tertatih (A & B)
    {"Story_Id": "STR_END_06_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Maket sempat retak, dua kali remedial perhitungan beban atap. Tapi pada akhirnya, nilai kelulusan resmi keluar.",
     "Catatan_Konteks": "Nindya menatap maketnya yang penuh bekas sambungan lem perbaikan."},
    {"Story_Id": "STR_END_06_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Tertatih tapi berdiri tegak. Bangunan yang pernah retak dan diperbaiki justru sering kali jadi yang paling tahan gempa.",
     "Catatan_Konteks": "Tersenyum tipis menghela napas panjang."},

    {"Story_Id": "STR_END_06_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Perjuangan yang melelahkan ya, Nindya. Tapi kamu tidak pernah meletakkan penggarismu sampai akhir.",
     "Catatan_Konteks": "Nirmala membelikan roti bakar hangat untuk Nindya."},
    {"Story_Id": "STR_END_06_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Iya, Nir. Capek banget... Sekarang gue mau istirahat seminggu penuh tanpa bau lem kayu.",
     "Catatan_Konteks": "Makan roti dengan tenang menikmati kebebasannya."},

    # END_07: Tumbang di Garis Tempur / Total Burnout (A & B)
    {"Story_Id": "STR_END_07_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Nindya ditemukan pingsan di lantai studio arsitektur di tengah pecahan balsa dan tumpahan lem kayu yang mengering. Tubuhnya kaku akibat kelelahan ekstrim empat hari tanpa tidur.",
     "Catatan_Konteks": "Kondisi fisik Nindya kolaps total di ruang studio."},
    {"Story_Id": "STR_END_07_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Nindya! Bangun, Nindya! Kenapa kamu memaksakan diri sampai pingsan begini di studio?!",
     "Catatan_Konteks": "Nirmala memegangi kepala Nindya dengan air mata menetes cemas."},
    {"Story_Id": "STR_END_07_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Maketnya... Nirmala... Jangan sampai... diinjak orang...",
     "Catatan_Konteks": "Bisikan lemah Nindya sebelum tak sadarkan diri dilarikan ke ambulans."},

    {"Story_Id": "STR_END_07_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Tiga siklus berturut-turut stres di level sepuluh... Gue kira ketahanan kompresi gue sekuat beton pracetak. Ternyata mental gue punya titik retak fatal.",
     "Catatan_Konteks": "Nindya menatap langit-langit kamar rumah sakit dengan perban di tangan."},
    {"Story_Id": "STR_END_07_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Semester ini gugur di ranjang RS. Ambisi gue membuktikan diri ke keluarga malah menghancurkan tubuh gue sendiri.",
     "Catatan_Konteks": "Memejamkan mata meratapi keangkuhannya."},

    # END_08: Jiwa yang Membeku / Apathy Drop-Out (A & B)
    {"Story_Id": "STR_END_08_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Penggaris segitiga dan pensil gambar Nindya tergeletak berserakan di lantai kamar kosnya yang berdebu. Nindya duduk bersandar di lemari menatap kosong ke jendela.",
     "Catatan_Konteks": "Kehilangan seluruh motivasi berkarya dan merasa tidak berharga."},
    {"Story_Id": "STR_END_08_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Semua garis yang gue buat terasa salah. Semua maket yang gue rakit kelihatan jelek. Gue muak sama arsitektur... Gue muak sama diri gue sendiri.",
     "Catatan_Konteks": "Menatap serpihan balsa di lantai tanpa hasrat menyentuhnya lagi."},

    {"Story_Id": "STR_END_08_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Nindya! Sidang maketmu hari ini! Kenapa kamu belum siap dan malah mengurung diri di kamar?!",
     "Catatan_Konteks": "Nirmala mengetuk pintu kamar kos Nindya dengan cemas."},
    {"Story_Id": "STR_END_08_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Biarin aja, Nirmala... Biar keluarga gue puas liat gue gagal. Gue udah nggak punya tenaga lagi buat peduli.",
     "Catatan_Konteks": "Suara tanpa emosi menandai keputusasaannya yang membeku."},

    # END_09: Terjegal Presensi / Attendance Trap (A & B)
    {"Story_Id": "STR_END_09_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Papan pengumuman dekanat FTSP merilis daftar mahasiswa yang tidak memenuhi syarat kehadiran kuliah wajib studio. Nama Nindya Pramesti tercantum di urutan teratas.",
     "Catatan_Konteks": "Mengabaikan absensi kuliah teori demi mengebut maket studio."},
    {"Story_Id": "STR_END_09_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Tertekan",
     "Teks_Dialog": "Gue terlalu terobsesi motong maket di studio sampai meremehkan jam masuk kuliah teori. Sekarang maket gue nggak ada artinya karena gue didiskualifikasi.",
     "Catatan_Konteks": "Menatap papan pengumuman dengan rasa bersalah yang menusuk dada."},

    {"Story_Id": "STR_END_09_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Teman Studio", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Nin... Surat penolakan sidang lu keluar gara-gara bolos kuliah struktur dua kali berturut-turut. Padahal maket lu bagus banget...",
     "Catatan_Konteks": "Teman studio menyodorkan surat dekanat dengan sedih."},
    {"Story_Id": "STR_END_09_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kesalahan fatal gue sendiri. Gue kira arsitektur cuma soal karya fisik, ternyata kepatuhan pada aturan kampus sama pentingnya.",
     "Catatan_Konteks": "Menundukkan kepala menerima sanksi akademik."},

    # END_10: Karya yang Menggantung / Unfinished Semester (A & B)
    {"Story_Id": "STR_END_10_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Lonceng penutupan studio arsitektur berbunyi di akhir siklus ke-16. Maket terminal bandara Nindya masih kekurangan modul struktur atap cangkang dan belum siap dinilai.",
     "Catatan_Konteks": "Waktu semester berakhir sebelum maket master selesai."},
    {"Story_Id": "STR_END_10_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Desain gue terlalu rumit dan ambisius... Waktu habis sebelum tangan gue sempat menyelesaikan atap cangkangnya.",
     "Catatan_Konteks": "Menatap maket yang setengah jadi dengan tatapan layu."},
    {"Story_Id": "STR_END_10_EPI_CHR11_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semester depan gue bakal rombak manajemen waktu gue. Karya ini bakal berdiri megah, bukan berhenti di sini.",
     "Catatan_Konteks": "Menutup maket dengan kain pelindung penuh tekad pemulihan."},

    {"Story_Id": "STR_END_10_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Jangan bersedih, Nindya. Maket yang belum selesai ini bukan tanda kegagalanmu, ini bukti proses belajar yang sedang berjalan.",
     "Catatan_Konteks": "Nirmala merangkul Nindya di pintu studio yang mulai dikunci petugas."},
    {"Story_Id": "STR_END_10_EPI_CHR11_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-11", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nindya", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Iya, Nirmala. Gue belajar merendahkan hati. Desain yang baik butuh waktu buat matang, bukan cuma nafsu pembuktian.",
     "Catatan_Konteks": "Mengangguk pelan menerima kenyataan dengan lebih dewasa."},
]
