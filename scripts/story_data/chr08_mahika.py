# -*- coding: utf-8 -*-
"""
Dialog Lengkap CHR-08 Mahika Danastri (Fakultas Kedokteran / Pendidikan Dokter)
Total: 40 Adegan (Prologue A/B, Transisi Ch 1-3 [PROD/STABIL/KEWAL A/B], Epilog END_01..10 A/B)
Gaya: /writer (Suara Mahasiswa Alami, Anti-AI-Slop, Kedalaman Klinis & Kerapuhan Fisik)
"""

MAHIKA_DIALOGUES = [
    # =========================================================================
    # PROLOGUE (Chapter 1 - Awal Semester)
    # =========================================================================
    # STR_PRO_08_A: Lorong RS Pendidikan & dispensasi bersama Raden
    {"Story_Id": "STR_PRO_08_A", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Aroma cairan karbol dan antiseptik mengambang pekat di lorong Rumah Sakit Pendidikan. Langkah Mahika melambat saat menyusuri tangga menuju bagian administrasi stase.",
     "Catatan_Konteks": "Mahika berjalan terhuyung menahan pusing di awal semester."},
    {"Story_Id": "STR_PRO_08_A", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Eh, Mahika! Lu pucat banget, jalan lu kayak mau roboh gitu. Pegangan ke gue sini!",
     "Catatan_Konteks": "Raden yang kebetulan mengurus surat izin kegiatan sigap menahan lengan Mahika."},
    {"Story_Id": "STR_PRO_08_A", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Makasih, Raden... Cuma hipotensi ringan. Habis jaga shift malam di laboratorium parasitologi.",
     "Catatan_Konteks": "Suara Mahika lirih dan terputus-putus menata napas."},
    {"Story_Id": "STR_PRO_08_A", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Semester baru baru mulai, Mahi. Jangan disiksa dulu badannya. Lu mau gue anterin ke poliklinik?",
     "Catatan_Konteks": "Raden prihatin melihat kondisi fisik Mahika."},
    {"Story_Id": "STR_PRO_08_A", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 5,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Nggak perlu, gue udah minum obat penstabil dari psikiatri kampus. Gue harus terbiasa, karena penyakit nggak bakal nunggu badan gue siap.",
     "Catatan_Konteks": "Keteguhan tekad dokter muda di balik fisik yang rentan."},

    # STR_PRO_08_B: Selasar rindang FIB bersama Nirmala
    {"Story_Id": "STR_PRO_08_B", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di bangku kayu Fakultas Ilmu Budaya yang hening, Mahika menyandarkan punggungnya yang letih. Di sampingnya, Nirmala menyodorkan cangkir keramik berisi teh melati hangat.",
     "Catatan_Konteks": "Selasar FIB menjadi tempat perlindungan Mahika dari tekanan FK."},
    {"Story_Id": "STR_PRO_08_B", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Minum dulu pelan-pelan, Mahika. Di sini nggak ada sirine ambulans atau teriakan dokter konsulen.",
     "Catatan_Konteks": "Nirmala bertutur lembut memberi rasa aman."},
    {"Story_Id": "STR_PRO_08_B", "Kategori": "Prologue", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Makasih, Nirmala... Di antara semua orang di kampus ini, cuma di depan lu gue nggak perlu pura-pura tegar.",
     "Catatan_Konteks": "Menghirup aroma teh melati dan merasakan ketenangan merayap ke dadanya."},

    # =========================================================================
    # CHAPTER 1 TRANSITION (Hari ke-4 -> Hari ke-5)
    # =========================================================================
    # STR_CH1_08_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH1_08_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Rangkuman farmakologi dasar dan siklus biokimia selesai tepat waktu. Obat penstabil bekerja stabil tanpa efek samping kantuk.",
     "Catatan_Konteks": "Mahika merapikan buku saku terapi obat di meja belajar."},
    {"Story_Id": "STR_CH1_08_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Kalau ritme klinis ini bisa dijaga, ujian keterampilan awal minggu depan bakal terlewati mulus.",
     "Catatan_Konteks": "Merasa optimis dengan daya tahan fisiknya."},

    # STR_CH1_08_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH1_08_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Wajahmu kelihatan lebih segar hari ini, Mahika. Senang rasanya melihat matamu berbinar lagi.",
     "Catatan_Konteks": "Nirmala menyapa Mahika di taman rektorat."},
    {"Story_Id": "STR_CH1_08_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Nir. Praktikum anatomi tadi pagi lancar banget. Semua preparat mikroskopis bisa gue identifikasi tanpa gemetar.",
     "Catatan_Konteks": "Tersenyum lega memegang map catatan kedokterannya."},

    # STR_CH1_08_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH1_08_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Empat hari pertama rotasi teori. Stamina masih berada di batas aman, tekanan darah seratus sepuluh per tujuh puluh.",
     "Catatan_Konteks": "Mahika mencatat tanda-tanda vital pribadinya di buku kecil."},
    {"Story_Id": "STR_CH1_08_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Jadwal minum obat jangan sampai terlewat. Kestabilan ini yang paling gue butuhkan sekarang.",
     "Catatan_Konteks": "Menata kotak obat harian dengan rapi."},

    # STR_CH1_08_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH1_08_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Suasana kamar kos Mahika sunyi. Di sudut meja, stetoskop melingkar rapi di sebelah tumpukan diktat patologi klinik.",
     "Catatan_Konteks": "Ketenangan kamar kos sebelum babak berikutnya."},
    {"Story_Id": "STR_CH1_08_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Tidur enam jam malam ini sudah cukup buat reset energi. Besok lanjut materi sistem kardiovaskular.",
     "Catatan_Konteks": "Mematikan lampu belajar dan bersiap tidur teratur."},

    # STR_CH1_08_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH1_08_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Jantung gue berdegup terlalu cepat... Seratus dua puluh kali per menit saat duduk diam di bangku kelas.",
     "Catatan_Konteks": "Mahika memegang dadanya yang bergemuruh di ruang kuliah."},
    {"Story_Id": "STR_CH1_08_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Dosis obat gue kayaknya mulai nggak mempan menahan lonjakan kecemasan ini... Kenapa fisik gue selemah ini?",
     "Catatan_Konteks": "Menundukkan kepala menahan rasa putus asa."},

    # STR_CH1_08_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH1_08_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahi! Tangan lu dingin banget kayak es batu! Lu pusing lagi?",
     "Catatan_Konteks": "Raden panik melihat bibir Mahika yang memucat di kantin FK."},
    {"Story_Id": "STR_CH1_08_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Tolong... ambilkan air hangat, Raden. Jangan panggil siapa-siapa, gue cuma butuh duduk sepuluh menit...",
     "Catatan_Konteks": "Mencengkeram ujung meja menahan serangan panik somatik."},

    # =========================================================================
    # CHAPTER 2 TRANSITION (Hari ke-8 -> Hari ke-9)
    # =========================================================================
    # STR_CH2_08_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH2_08_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Simulasi anamnesis pasien di bangsal bedah tuntas dengan nilai A. Dokter spesialis konsulen memuji ketajaman analisa diagnosis banding gue.",
     "Catatan_Konteks": "Mahika menandatangani lembar evaluasi stase bedah."},
    {"Story_Id": "STR_CH2_08_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Fisik gue ternyata bisa diajak kerja sama kalau ritme triase diterapkan dengan disiplin. Ujian OSCE nasional bukan lagi momok yang menakutkan.",
     "Catatan_Konteks": "Merapikan stetoskop di pundaknya dengan percaya diri."},

    # STR_CH2_08_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH2_08_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Laporan stase bangsalmu tebal sekali, Mahika. Tapi kamu menyelesaikannya dengan senyum, itu pencapaian yang luar biasa.",
     "Catatan_Konteks": "Nirmala tersenyum melihat berkas klinis Mahika yang rapi."},
    {"Story_Id": "STR_CH2_08_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Nir. Tubuh gue ternyata merespons baik saat gue nggak memaksakan diri begadang tanpa jeda rehat.",
     "Catatan_Konteks": "Merasa bersyukur atas progres kesehatannya."},

    # STR_CH2_08_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH2_08_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Setengah perjalanan stase klinis selesai. Tugas-tugas besar mulai masuk ke laci pengerjaan, tapi jadwal jaga masih seimbang.",
     "Catatan_Konteks": "Mahika mencocokkan jadwal dinas dan waktu istirahat."},
    {"Story_Id": "STR_CH2_08_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tugas akhir OSCE bakal segera dibuka. Gue harus jaga asupan kalori dan jangan telat makan.",
     "Catatan_Konteks": "Menyantap bekal sehat yang sudah disiapkan."},

    # STR_CH2_08_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH2_08_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Malam hari di ruang jaga stase anak. Suara monitor detak jantung berbunyi berirama, menemani Mahika yang mencatat rekam medis pasien.",
     "Catatan_Konteks": "Ketertiban tugas klinis dalam suasana damai."},
    {"Story_Id": "STR_CH2_08_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Semua pasien stabil. Waktunya ambil istirahat sejenak sebelum ronde pagi dimulai.",
     "Catatan_Konteks": "Menyandarkan kepala di meja jaga dengan tenang."},

    # STR_CH2_08_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH2_08_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Tangan gue tremor hebat... Pasang kanul intravena tadi gagal dua kali di depan residen senior. Tatapan mereka kayak bilang gue nggak pantes jadi dokter.",
     "Catatan_Konteks": "Mahika mengurung diri di ruang ganti bangsal, menatap tangannya yang gemetar."},
    {"Story_Id": "STR_CH2_08_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Kenapa obatnya nggak ngurangin rasa takut ini?! Kalau gue pingsan di bangsal, masa depan gue selesai...",
     "Catatan_Konteks": "Air mata menetes membasahi snelli putihnya."},

    # STR_CH2_08_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH2_08_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahika, tarik napas... Jangan digigit bibirnya sampai berdarah gitu. Pegang tangan Nirmala, kamu aman di sini.",
     "Catatan_Konteks": "Nirmala mendekap Mahika yang gemetar hebat di selasar FIB."},
    {"Story_Id": "STR_CH2_08_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Nir... Dada gue kayak dihimpit batu berton-ton... Rasanya gue mau lenyap aja daripada ngecewain semua orang...",
     "Catatan_Konteks": "Napas Mahika tersengal dalam serangan disosiasi klinis."},

    # =========================================================================
    # CHAPTER 3 TRANSITION (Hari ke-12 -> Hari ke-13)
    # =========================================================================
    # STR_CH3_08_PROD_A: Produktif Varian A
    {"Story_Id": "STR_CH3_08_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Seluruh logbook stase rawat inap dan keterampilan bedah minor sudah ditandatangani konsulen. Syarat OSCE komprehensif terpenuhi sempurna.",
     "Catatan_Konteks": "Mahika memeriksa map kelengkapan berkas ujian akhir."},
    {"Story_Id": "STR_CH3_08_PROD_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Empat hari terakhir menuju gelar sarjana kedokteran. Gue membuktikan kalau kelemahan biologis bukan vonis mati buat cita-cita gue.",
     "Catatan_Konteks": "Tersenyum bangga menatap jas dokternya."},

    # STR_CH3_08_PROD_B: Produktif Varian B
    {"Story_Id": "STR_CH3_08_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Dokter muda Mahika! Tadi gue denger dari anak FK, lu dapet nilai tertinggi di simulasi triase gawat darurat kemarin ya?!",
     "Catatan_Konteks": "Raden melambai heboh di depan gerbang kampus."},
    {"Story_Id": "STR_CH3_08_PROD_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Raden. Makasih selalu nanyain kabar dan ngingetin makan. Sebentar lagi ujian akhir, kita wisuda bareng ya!",
     "Catatan_Konteks": "Mata Mahika berbinar penuh harapan."},

    # STR_CH3_08_STABIL_A: Stabil Varian A
    {"Story_Id": "STR_CH3_08_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Latihan stasiun OSCE dipercepat. Manuver resusitasi jantung paru dan pemasangan kateter sudah di luar kepala.",
     "Catatan_Konteks": "Mahika merapikan alat latihan manekin di laboratorium keterampilan klinis."},
    {"Story_Id": "STR_CH3_08_STABIL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Tinggal empat siklus terakhir. Kendalikan ritme napas dan jangan biarkan rasa ragu masuk.",
     "Catatan_Konteks": "Menatap jam tangan menentukan waktu istirahat yang tepat."},

    # STR_CH3_08_STABIL_B: Stabil Varian B
    {"Story_Id": "STR_CH3_08_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di selasar gedung diagnostik, Mahika membaca ulang panduan dosis obat gawat darurat sambil menikmati angin sore.",
     "Catatan_Konteks": "Kondisi tenang menjelang badai ujian komprehensif."},
    {"Story_Id": "STR_CH3_08_STABIL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kesiapan materi aman. Sekarang tinggal menjaga stamina agar tetap tegak sampai hari ke-16.",
     "Catatan_Konteks": "Menutup buku saku dengan tenang."},

    # STR_CH3_08_KEWAL_A: Kewalahan Varian A
    {"Story_Id": "STR_CH3_08_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dokter Jaga", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahika! Pasien kamar 302 desaturasi, Code Blue! Siapkan troli resusitasi sekarang!",
     "Catatan_Konteks": "Sirine darurat bangsal berbunyi kencang di tengah malam."},
    {"Story_Id": "STR_CH3_08_KEWAL_A", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Tubuh gue... kaku... Pandangan gue gelap... Kenapa di saat genting kayak gini serangan panik gue malah kambuh?!",
     "Catatan_Konteks": "Mahika mencengkeram dadanya yang nyeri di depan pintu ruang tindakan."},

    # STR_CH3_08_KEWAL_B: Kewalahan Varian B
    {"Story_Id": "STR_CH3_08_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahi! Tolong dengarkan suara Nirmala... Pejamkan matamu, hitung satu sampai lima... Jangan paksakan diri berdiri dulu!",
     "Catatan_Konteks": "Nirmala menahan tubuh Mahika yang lunglai di lorong klinik kampus."},
    {"Story_Id": "STR_CH3_08_KEWAL_B", "Kategori": "Chapter_Transition", "Character_Id": "CHR-08", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Nirmala... Kalau fisik gue rusak kayak gini, gimana gue bisa nyelamatin nyawa orang lain...? Gue gagal...",
     "Catatan_Konteks": "Air mata Mahika tumpah di pelukan Nirmala dalam keputusasaan."},

    # =========================================================================
    # ENDING EPILOGUES (END_01 s.d. END_10)
    # =========================================================================
    # END_01: Mahakarya Paripurna (A & B)
    {"Story_Id": "STR_END_01_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Hasil kelulusan OSCE Nasional terpampang di auditorium Fakultas Kedokteran. Nama Mahika Danastri berada di peringkat teratas dengan nilai keterampilan klinis sempurna.",
     "Catatan_Konteks": "Momen kemenangan atas kerapuhan biologis masa kecil."},
    {"Story_Id": "STR_END_01_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Selamat, Dokter Muda Mahika. Kamu membuktikan bahwa hati yang penuh empati jauh lebih kuat daripada kelemahan fisik apa pun.",
     "Catatan_Konteks": "Nirmala memeluk Mahika dengan bangga."},
    {"Story_Id": "STR_END_01_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih, Nirmala... Raden... Untuk pertama kalinya, rasa sakit di tubuh gue punya arti yang membahagiakan.",
     "Catatan_Konteks": "Tersenyum cerah mengenakan snelli putih barunya."},

    {"Story_Id": "STR_END_01_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Di depan cermin ruang ganti rumah sakit, Mahika mengalungkan stetoskop pribadinya dengan tangan yang kokoh tanpa getaran.",
     "Catatan_Konteks": "Refleksi pribadi dokter muda yang telah pulih secara emosional."},
    {"Story_Id": "STR_END_01_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Penyakit masa kecil nggak berhasil ngalahin gue. Sekarang giliran gue yang bakal berdiri di samping pasien-pasien gue.",
     "Catatan_Konteks": "Melangkah mantap menuju bangsal perawatan."},

    # END_02: Kemenangan yang Hampa (A & B)
    {"Story_Id": "STR_END_02_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Nilai ujian klinis gue tertinggi di fakultas. Semua dosen konsulen berdecak kagum. Tapi di ruang istirahat, gue muntah darah karena maag kronis yang kambuh parah.",
     "Catatan_Konteks": "Mahika duduk di lantai ruang ganti dengan tubuh lemas."},
    {"Story_Id": "STR_END_02_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Gue lulus jadi calon dokter, tapi tubuh gue hancur kayak pasien yang sedang sekarat. Apa arti nilai ini kalau jiwa gue kosong?",
     "Catatan_Konteks": "Menatap sertifikat kelulusan dengan kehampaan batin."},

    {"Story_Id": "STR_END_02_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahi! Lu mimisan parah di atas panggung wisuda tadi! Lu beneran nyiksa diri lu sendiri demi predikat ini ya?!",
     "Catatan_Konteks": "Raden menyodorkan tisu dengan ekspresi terpukul."},
    {"Story_Id": "STR_END_02_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Gue cuma takut dianggap nggak mampu, Den... Dan harga yang harus gue bayar ternyata kesehatan gue sendiri.",
     "Catatan_Konteks": "Menyeka darah di hidungnya dengan senyum getir."},

    # END_03: Harmoni Kehidupan (A & B)
    {"Story_Id": "STR_END_03_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Lulus stase dengan nilai memuaskan, jadwal tidur enam jam terjaga, dan serangan panik nggak pernah kambuh lagi.",
     "Catatan_Konteks": "Mahika duduk santai di teras kafe kampus bersama Nirmala."},
    {"Story_Id": "STR_END_03_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Ini keseimbangan yang paling pantas untukmu, Mahika. Menjadi penyembuh tanpa harus melukai dirimu sendiri.",
     "Catatan_Konteks": "Keduanya bersulang cangkir teh dengan hangat."},

    {"Story_Id": "STR_END_03_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Mendengarkan alarm tubuh bukan tanda menyerah, melainkan bentuk kecerdasan klinis tertinggi seorang calon dokter.",
     "Catatan_Konteks": "Mahika merapikan tas kuliahnya dengan senyum tenang."},
    {"Story_Id": "STR_END_03_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Semester ini adalah kemenangan harmoni. Gue siap melangkah ke stase koasistensi dengan hati yang utuh.",
     "Catatan_Konteks": "Menatap masa depan dengan damai."},

    # END_04: Pragmatis Bertahan (A & B)
    {"Story_Id": "STR_END_04_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Bukan mahasiswa berprestasi utama, tapi seluruh lembar kompetensi klinis sudah tervalidasi lengkap oleh departemen.",
     "Catatan_Konteks": "Mahika menerima map transkrip di ruang administrasi FK."},
    {"Story_Id": "STR_END_04_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Bisa bertahan hidup dan lulus dari fakultas terberat dengan kondisi tubuh rentan ini sudah lebih dari cukup buat disyukuri.",
     "Catatan_Konteks": "Tersenyum ramah kepada staf administrasi."},

    {"Story_Id": "STR_END_04_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Selamat ya, Mahika! Akhirnya perjuangan lu bolak-balik minum obat dan jaga malam selesai juga!",
     "Catatan_Konteks": "Raden membawakan buket bunga sederhana."},
    {"Story_Id": "STR_END_04_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Makasih, Raden. Hidup realistis itu menyenangkan. Nggak perlu sempurna, yang penting sampai di tujuan.",
     "Catatan_Konteks": "Menerima bunga dengan senyum tulus."},

    # END_05: Penyelamat Detik Terakhir / 85% Clutch (A & B)
    {"Story_Id": "STR_END_05_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Aturan delapan puluh lima persen! Tangan gue gemetar saat menekan tombol submit berkas stase bedah di menit terakhir sebelum gerbang ditutup!",
     "Catatan_Konteks": "Mahika bersandar di dinding koridor RS dengan napas memburu."},
    {"Story_Id": "STR_END_05_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Dan nilainya dinyatakan lolos batas kelayakan! Keputusan paling nekat seumur hidup, tapi berhasil nyelamatin semester gue!",
     "Catatan_Konteks": "Tertawa haru menyeka air mata ketegangannya."},

    {"Story_Id": "STR_END_05_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dokter Jaga", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Dokter Muda Mahika, berkasmu masuk sepuluh detik sebelum sistem terkunci. Nyaris saja kamu harus mengulang stase ini.",
     "Catatan_Konteks": "Dokter konsulen menggelengkan kepala melihat riwayat submit."},
    {"Story_Id": "STR_END_05_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak atas toleransinya, Dok. Saya berjanji akan mengelola waktu lebih baik di stase berikutnya.",
     "Catatan_Konteks": "Membungkuk hormat penuh rasa syukur."},

    # END_06: Lulus Tertatih (A & B)
    {"Story_Id": "STR_END_06_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Dua kali remedial praktikum, tiga kali dirawat di ruang observasi karena anemia berat. Tapi hari ini, nama gue ada di daftar yudisium.",
     "Catatan_Konteks": "Mahika menatap papan pengumuman dengan mata berair."},
    {"Story_Id": "STR_END_06_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Lulus dengan nilai pas-pasan jauh lebih baik daripada menyerah di tengah jalan. Gue berhasil membuktikan gue bisa bertahan.",
     "Catatan_Konteks": "Tersenyum bangga pada ketabahan dirinya."},

    {"Story_Id": "STR_END_06_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Langkahmu mungkin tertatih, Mahika, tapi jejak yang kamu tinggalkan penuh keberanian yang luar biasa.",
     "Catatan_Konteks": "Nirmala menggenggam tangan Mahika yang masih pucat."},
    {"Story_Id": "STR_END_06_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_06", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Makasih selalu ada di samping gue, Nirmala. Sekarang gue mau tidur nyenyak tanpa alarm rumah sakit.",
     "Catatan_Konteks": "Menyandarkan kepalanya sejenak di bahu Nirmala."},

    # END_07: Tumbang di Garis Tempur / Total Burnout (A & B)
    {"Story_Id": "STR_END_07_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Bunyi monitor EKG berkejaran cepat di ruang ICU rumah sakit. Tubuh Mahika terbaring tak berdaya dengan masker oksigen menutupi hidung dan mulutnya.",
     "Catatan_Konteks": "Mahika kolaps total akibat memaksakan dinas bangsal dalam kondisi stres puncak."},
    {"Story_Id": "STR_END_07_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahika... Kenapa kamu memaksakan diri sampai seperti ini...? Dokter bilang jantungmu hampir gagal berfungsi karena kelelahan ekstrim...",
     "Catatan_Konteks": "Nirmala menangis tersedu di samping ranjang pasien."},
    {"Story_Id": "STR_END_07_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Nir... maafin gue... Ternyata tubuh gue beneran nggak sanggup... Semester ini selesai buat gue...",
     "Catatan_Konteks": "Suara Mahika tenggelam di balik masker oksigen dengan air mata meleleh."},

    {"Story_Id": "STR_END_07_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dokter Jaga", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Mahika, kamu harus dirawat intensif minimal dua minggu. Seluruh kegiatan stase semester ini resmi dihentikan demi keselamatan nyawamu.",
     "Catatan_Konteks": "Dokter konsulen menyampaikan keputusan medis yang tak bisa diganggu gugat."},
    {"Story_Id": "STR_END_07_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Gue mau jadi dokter yang nyelamatin nyawa... tapi gue sendiri malah jadi pasien yang nyaris kehilangan nyawa di bangsal ini.",
     "Catatan_Konteks": "Memejamkan mata meratapi kegagalan fisiknya."},

    # END_08: Jiwa yang Membeku / Apathy Drop-Out (A & B)
    {"Story_Id": "STR_END_08_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Jas dokter muda tergantung miring di balik pintu kamar kos yang pengap. Mahika duduk di tepi kasur menatap lantai tanpa kedipan.",
     "Catatan_Konteks": "Disosiasi total dan mati rasa emosional berkepanjangan."},
    {"Story_Id": "STR_END_08_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Code_Blue",
     "Teks_Dialog": "Gue nggak peduli lagi sama OSCE, nggak peduli sama stetoskop itu. Semua rasa sakit ini bikin gue mati rasa... Gue cuma mau semuanya berhenti.",
     "Catatan_Konteks": "Kehilangan seluruh motivasi hidup dan aspirasi medis."},

    {"Story_Id": "STR_END_08_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahika, tolong tatap Nirmala... Katakan sesuatu... Jangan diam membeku seperti ini...",
     "Catatan_Konteks": "Nirmala memegang kedua pundak Mahika yang kaku tak merespons."},
    {"Story_Id": "STR_END_08_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Pergi aja, Nirmala... Di dalam diri gue udah nggak ada siapa-siapa lagi yang tersisa.",
     "Catatan_Konteks": "Suara tanpa emosi menandai putusnya kontak dengan dunia luar."},

    # END_09: Terjegal Presensi / Attendance Trap (A & B)
    {"Story_Id": "STR_END_09_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Surat ketetapan dekanat Fakultas Kedokteran keluar resmi. Mahika Danastri dinyatakan gugur dalam rotasi klinik karena akumulasi absensi melebihi batas regulasi nasional.",
     "Catatan_Konteks": "Ketidakhadiran akibat sakit berkepanjangan melampaui toleransi izin."},
    {"Story_Id": "STR_END_09_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Gue terlalu takut datang karena serangan panik, dan sekarang sistem yang mengusir gue karena absen. Sungguh ironis buat seorang mahasiswa kedokteran.",
     "Catatan_Konteks": "Meremas surat peringatan dekanat dengan senyum pahit."},

    {"Story_Id": "STR_END_09_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mahi, kenapa lu nggak minta tolong gue buat urus surat dokter sebelum batas presensinya habis?! Ini kan stase penting!",
     "Catatan_Konteks": "Raden menyayangkan keterlambatan administrasi di lobi fakultas."},
    {"Story_Id": "STR_END_09_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Energi gue habis cuma buat bangun dari kasur, Raden. Buat sekadar ngetik pesan minta tolong aja gue udah nggak berdaya.",
     "Catatan_Konteks": "Menatap lantai lobi dengan kepasrahan yang mendalam."},

    # END_10: Karya yang Menggantung / Unfinished Semester (A & B)
    {"Story_Id": "STR_END_10_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Siklus ke-16 berakhir saat bel ujian penutupan berdentang di aula FK. Berkas stase komprehensif Mahika masih kekurangan dua stempel kompetensi dari dewan penguji.",
     "Catatan_Konteks": "Waktu semester habis sebelum seluruh target tercapai."},
    {"Story_Id": "STR_END_10_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Waktu berjalan terlalu cepat sementara tubuh gue berjalan terlalu lambat... Ujian OSCE ini harus gue ulang semester depan.",
     "Catatan_Konteks": "Menatap map berkas stase yang belum lengkap."},
    {"Story_Id": "STR_END_10_EPI_CHR08_A", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tapi setidaknya gue nggak menyerah. Gue bakal memulihkan fisik gue dulu sebelum kembali ke garis start.",
     "Catatan_Konteks": "Menyimpan stetoskopnya dengan tekad yang tetap terjaga."},

    {"Story_Id": "STR_END_10_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Left", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Semester ini menggantung ya, Mahika? Tidak apa-apa, kamu sudah berjuang sekuat tenagamu.",
     "Catatan_Konteks": "Nirmala merangkul pundak Mahika di halte kampus."},
    {"Story_Id": "STR_END_10_EPI_CHR08_B", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-08", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Right", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Iya, Nirmala. Kadang kita harus menerima kenyataan bahwa ritme kesembuhan kita berbeda dari jadwal kalender kampus.",
     "Catatan_Konteks": "Menatap langit sore dengan senyum damai."},
]
