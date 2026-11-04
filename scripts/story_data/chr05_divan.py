# -*- coding: utf-8 -*-
"""
Dialog Lengkap CHR-05 Divan (FKIP / S1 Pendidikan Bahasa Inggris)
Peran: Calon pendidik reflektif, bersuara pelan, penuh pertimbangan, pemalu di balik ketenangan.
Hobi & Karakter: Menyukai mecha dan mainan rakitan robot sejak kecil, gemar teh, kopi, dan membaca buku filsafat.
Hubungan: Figur kakak ("Bang Divan") bagi Rasheed; sahabat diskusi dekat bagi Raden.
Gaya Bicara: Pelan, hati-hati, santun, pemalu, kerap menyisipkan kata mutiara filsafat Latin (Amor fati, Festina lente, dll).
"""

DIVAN_DIALOGUES = [
    # =========================================================================
    # PROLOGUE (Chapter 1 - Awal Semester)
    # =========================================================================
    # STR_PRO_05: Divan di gazebo FKIP menikmati teh hangat, merapikan miniatur mecha, disapa Rasheed
    {"Story_Id": "STR_PRO_05_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Gazebo di depan FKIP berhembus semilir angin teduh. Divan duduk menikmati secangkir teh earl grey hangat sambil merapikan engsel miniatur mecha kecil di atas mejanya.",
     "Catatan_Konteks": "Divan bersantai menikmati hobi mecha masa kecilnya."},
    {"Story_Id": "STR_PRO_05_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Presisi roda gigi ini selalu membuat hatiku tenang... Otium cum dignitate, waktu luang yang bermartabat selalu memberi ruang bagi pikiran untuk bertumbuh.",
     "Catatan_Konteks": "Divan bergumam pelan menyisipkan kutipan Latin tentang ketenangan."},
    {"Story_Id": "STR_PRO_05_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Cemas",
     "Teks_Dialog": "Bang Divan! Maaf mengganggu... Rangkaian servo lengan Rascal mendadak korslet lagi. Rasheed bingung harus mulai solder dari jalur mana...",
     "Catatan_Konteks": "Rasheed menghampiri Divan dengan cemas mencari bimbingan kakak."},
    {"Story_Id": "STR_PRO_05_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Tarik napas pelan-pelan, Rasheed... Festina lente, bergeraklah perlahan tapi pasti. Duduk di sini, minum teh hangat ini dulu, nanti kita periksa jalurnya bersama.",
     "Catatan_Konteks": "Divan menenangkan Rasheed dengan tutur kata pelan dan kehangatan mengayomi."},

    # STR_PRO_05_A: Divan berbincang tenang dengan Raden di perpustakaan
    {"Story_Id": "STR_PRO_05_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Van, gue kadang iri liat pembawaan lu yang tenang begini. Gue di Humas rasanya kayak dikejar bayang-bayang ekspektasi keluarga setiap detik.",
     "Catatan_Konteks": "Raden curhat kecemasan sulungnya kepada Divan."},
    {"Story_Id": "STR_PRO_05_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Sebenarnya aku juga pemalu dan cemas, Den... Hanya saja, aku belajar menerima apa yang berada di luar kendali kita. Amor fati—cintailah takdir yang berjalan.",
     "Catatan_Konteks": "Divan berbagi filosofi penerimaan dengan jujur dan rendah hati."},
    {"Story_Id": "STR_PRO_05_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Amor fati... Keren banget istilah lu, Van. Beneran langsung nurunin detak jantung gue yang overthinking.",
     "Catatan_Konteks": "Raden tersenyum merasakan kelegaan."},

    # STR_PRO_05_B: Divan membaca buku linguistik di bawah pohon rindang
    {"Story_Id": "STR_PRO_05_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Budi (Teman)", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Bisa-bisanya lu malah asyik me-time baca novel klasik, Van! Besok lusa kelompok kita giliran microteaching loh!",
     "Catatan_Konteks": "Teman sekelas panik melihat ketenangan Divan."},
    {"Story_Id": "STR_PRO_05_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Tenang saja, Budi... Memahami psikologi siswa justru berawal dari menyelami karakter manusia di dalam literatur. Rencana pembelajarannya sudah tersusun rapi.",
     "Catatan_Konteks": "Divan menjelaskan perspektif mendalam pembelajar reflektif."},

    # =========================================================================
    # CHAPTER 1 TRANSITION (Hari ke-4 -> Hari ke-5)
    # =========================================================================
    # STR_CH1_05_PROD: Penyerapan teori mengalir sempurna
    {"Story_Id": "STR_CH1_05_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di meja belajarnya, catatan sintaksis dan pedagogi bahasa Divan tertulis rapi dengan skema mind-map yang komprehensif.",
     "Catatan_Konteks": "Evaluasi produktif Divan di chapter 1."},
    {"Story_Id": "STR_CH1_05_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Belajar konsep secara mendalam ternyata sangat memuaskan. Rasheed tadi juga mengabarkan bahwa servonya sudah berfungsi normal.",
     "Catatan_Konteks": "Divan bersyukur atas ilmu dan kemajuan Rasheed."},

    # STR_CH1_05_KEWAL: Divan canggung saat dipaksa hafalan mekanis
    {"Story_Id": "STR_CH1_05_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Divan menatap tumpukan lembar kerja drill tata bahasa dengan dahi berkerut cemas. Sistem hafalan cepat sangat menguras staminanya.",
     "Catatan_Konteks": "Hambatan Divan saat dipaksa hafalan tanpa pemaknaan."},
    {"Story_Id": "STR_CH1_05_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Jika belajar hanya demi menghafal rumus tanpa memahami maknanya, kepalaku terasa begitu sesak... Per aspera ad astra, semoga ada jalan terang di depan.",
     "Catatan_Konteks": "Divan berusaha menguatkan diri dengan kutipan Latin."},

    # STR_CH1_05_SANTAI: Terlena dalam bacaan fiksi ilmiah
    {"Story_Id": "STR_CH1_05_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Cangkir kopi hitam Divan sudah dingin. Ia masih asyik menelusuri bab pertempuran mecha dalam novel fiksi ilmiah favoritnya.",
     "Catatan_Konteks": "Divan larut dalam hobi membaca dan mecha."},
    {"Story_Id": "STR_CH1_05_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Waktu berlalu begitu cepat saat membaca... Namun aku harus segera merapikan silabus microteaching sebelum tenggat waktu tiba.",
     "Catatan_Konteks": "Divan mengingatkan diri sendiri dengan lembut."},

    # STR_CH1_05_STABIL: Ketenangan batin yang terjaga
    {"Story_Id": "STR_CH1_05_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Suasana sore di kamar kos Divan tenang dan tertata. Buku-buku filsafat dan modul pengajaran tersusun rapi.",
     "Catatan_Konteks": "Kondisi stabil Divan di chapter 1."},
    {"Story_Id": "STR_CH1_05_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Keseimbangan antara istirahat dan belajar ini terasa sangat ideal. Mens sana in corpore sano, pikiran yang sehat di dalam tubuh yang bugar.",
     "Catatan_Konteks": "Refleksi stabil Divan."},

    # =========================================================================
    # CHAPTER 2 TRANSITION (Hari ke-8 -> Hari ke-9)
    # =========================================================================
    # STR_CH2_05_PROD: Praktik mengajar mendapat pujian dosen
    {"Story_Id": "STR_CH2_05_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di laboratorium microteaching, pendekatan humanis dan analogi robotika yang dipakai Divan membuat seluruh mahasiswa antusias memahami materi.",
     "Catatan_Konteks": "Praktik mengajar Divan sangat sukses."},
    {"Story_Id": "STR_CH2_05_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Melihat binar pemahaman di mata para siswa adalah kebahagiaan terbesar seorang calon pendidik. Docendo discimus, dengan mengajar kita belajar.",
     "Catatan_Konteks": "Divan tersenyum haru atas keberhasilan mengajarnya."},

    # STR_CH2_05_KEWAL: Tekanan beban kuis berturut-turut
    {"Story_Id": "STR_CH2_05_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Divan memegang keningnya yang hangat. Memaksakan diri menghafal glosarium linguistik membuat konsentrasinya buyar.",
     "Catatan_Konteks": "Kondisi lelah mental Divan di chapter 2."},
    {"Story_Id": "STR_CH2_05_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Napas rasanya sesak saat materi dipaksa masuk tanpa sempat dicerna... Aku butuh secangkir teh hangat dan keheningan untuk memulihkan diri.",
     "Catatan_Konteks": "Divan membutuhkan jeda refleksi."},

    # STR_CH2_05_SANTAI: Merakit komponen miniatur di teras
    {"Story_Id": "STR_CH2_05_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Potongan part model kit robotik tertata di atas alas potong hijau Divan. Suasana sore terasa begitu hening.",
     "Catatan_Konteks": "Divan merakit miniatur mecha."},
    {"Story_Id": "STR_CH2_05_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Merakit part ini melatih kesabaran jiwa... Tapi draf modul ajar bab tiga tidak boleh tertunda lebih lama. Mari kita selesaikan.",
     "Catatan_Konteks": "Divan kembali fokus dengan tenang."},

    # STR_CH2_05_STABIL: Ritme perkuliahan tertata rapi
    {"Story_Id": "STR_CH2_05_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Paruh kedua semester terlewati tanpa hambatan berarti. Pemahaman konsep Divan semakin matang dan mendalam.",
     "Catatan_Konteks": "Kondisi stabil Divan di chapter 2."},
    {"Story_Id": "STR_CH2_05_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semua berjalan teratur. Menemani Rasheed menyelesaikan robotnya juga memberiku banyak wawasan praktis yang berharga.",
     "Catatan_Konteks": "Divan bersyukur atas proses belajarnya."},

    # =========================================================================
    # CHAPTER 3 TRANSITION (Hari ke-12 -> Hari ke-13)
    # =========================================================================
    # STR_CH3_05_PROD: Menuju ujian sidang skripsi pedagogi
    {"Story_Id": "STR_CH3_05_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Naskah penelitian tindakan kelas Divan tentang inovasi media belajar interaktif siap untuk dipertahankan di hadapan senat penguji.",
     "Catatan_Konteks": "Skripsi Divan tuntas siap diuji."},
    {"Story_Id": "STR_CH3_05_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Ars longa, vita brevis—seni mendidik itu abadi, meski waktu kita terbatas. Aku siap menyampaikan gagasan ini dengan penuh integritas.",
     "Catatan_Konteks": "Dedikasi tulus Divan sebagai calon pendidik."},

    # STR_CH3_05_KEWAL: Keletihan di babak penentuan
    {"Story_Id": "STR_CH3_05_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Divan memijat pelipisnya di perpustakaan sepi. Tumpukan data statistik uji coba pengajaran membuatnya pusing.",
     "Catatan_Konteks": "Divan kelelahan di babak 3."},
    {"Story_Id": "STR_CH3_05_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Mengapa angka-angka ini terasa begitu rumit... Aku tidak boleh panik. Tarik napas, tenangkan pikiran.",
     "Catatan_Konteks": "Divan menenangkan dirinya sendiri."},

    # STR_CH3_05_SANTAI: Menikmati secangkir seduhan teh terakhir
    {"Story_Id": "STR_CH3_05_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Aroma daun teh chamomile menenangkan ruangan kos Divan menjelang hari-hari terakhir semester.",
     "Catatan_Konteks": "Momen santai Divan sebelum ujian."},
    {"Story_Id": "STR_CH3_05_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Saatnya mengumpulkan fokus terbaik. Tinggal beberapa babak lagi menuju garis akhir pengabdian akademik ini.",
     "Catatan_Konteks": "Kesiapan Divan menuju akhir."},

    # STR_CH3_05_STABIL: Kesiapan sidang dengan kepala dingin
    {"Story_Id": "STR_CH3_05_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Dengan map merah bersampul rapi, Divan melangkah pelan menuju gedung dekanat dengan tatapan mata teduh dan mantap.",
     "Catatan_Konteks": "Kesiapan stabil Divan di chapter 3."},
    {"Story_Id": "STR_CH3_05_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-05", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semua persiapan telah tuntas. Aku akan melangkah dengan kejernihan nurani dan kerendahan hati.",
     "Catatan_Konteks": "Ketenangan jiwa Divan menyongsong sidang."},

    # =========================================================================
    # ENDING EPILOGUES (Chapter 4 - Hasil Akhir)
    # =========================================================================
    # STR_END_03_EPI_CHR05: END_03 Lulus & Diterima Mengajar bersama Rasheed
    {"Story_Id": "STR_END_03_EPI_CHR05_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Bangga",
     "Teks_Dialog": "Bang Divan! Lihat, robot Rascal bawa buket bunga buat Bang Divan! Selamat atas kelulusannya, Bang! Rasheed bangga banget punya mentor kayak Abang!",
     "Catatan_Konteks": "Rasheed membawa robot Rascal memberi selamat wisuda kepada Divan."},
    {"Story_Id": "STR_END_03_EPI_CHR05_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak, Rasheed... Dan terima kasih juga, Rascal kecil. Melihat kalian tumbuh cerdas adalah kebahagiaan terbesar bagiku.",
     "Catatan_Konteks": "Divan tersenyum haru mengusap pundak Rasheed dan kepala robot Rascal."},
    {"Story_Id": "STR_END_03_EPI_CHR05_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_03", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Kepala Sekolah", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Pak Divan, selamat bergabung di sekolah kami. Sikap reflektif dan dedikasi Anda adalah teladan yang sangat dibutuhkan oleh para siswa.",
     "Catatan_Konteks": "Apresiasi kepala sekolah menyambut Divan sebagai guru baru."},

    # STR_EPI_K1_CHR05_A: END_01 Cum Laude bersama Ibu
    {"Story_Id": "STR_EPI_K1_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Ibu", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Divan sayang... Ibu terharu sekali melihatmu berdiri di podium kehormatan itu. Kamu selalu menjadi anak yang santun dan berbakti.",
     "Catatan_Konteks": "Ibu memeluk Divan di aula wisuda."},
    {"Story_Id": "STR_EPI_K1_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih atas segala doa dan kasih sayang Ibu. Gelar kehormatan ini sepenuhnya milik Ibu.",
     "Catatan_Konteks": "Divan mempersembahkan keberhasilannya kepada Ibunda tercinta."},

    # STR_EPI_K1_CHR05_B: END_02 Lulus Memuaskan bersama Raden
    {"Story_Id": "STR_EPI_K1_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Selamat, Divan! Obrolan tenang bareng lu di taman selalu jadi obat mujarab buat overthinking gue. Sekarang lu beneran jadi pendidik hebat!",
     "Catatan_Konteks": "Raden memberi selamat dengan pelukan hangat sahabat."},
    {"Story_Id": "STR_EPI_K1_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak, Raden. Semangatmu sebagai anak sulung yang mengayomi selalu menjadi inspirasi kepemimpinan yang berharga bagiku.",
     "Catatan_Konteks": "Divan membalas dengan respek tulus."},

    # STR_EPI_K2_CHR05_A: END_04 Lulus Bersyarat bersama Dosen
    {"Story_Id": "STR_EPI_K2_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pembimbing", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Divan, perbaiki beberapa lampiran instrumen evaluasi pembelajarannya ya. Setelah itu transkrip ijazahmu dapat segera diproses.",
     "Catatan_Konteks": "Dosen memberikan arahan revisi."},
    {"Story_Id": "STR_EPI_K2_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Baik, Bapak. Saya akan segera menyempurnakan setiap rujukan instrumen tersebut dengan teliti.",
     "Catatan_Konteks": "Divan menyanggupi dengan santun."},

    # STR_EPI_K2_CHR05_B: END_05 Mengulang Semester bersama Rasheed
    {"Story_Id": "STR_EPI_K2_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Hangat",
     "Teks_Dialog": "Bang Divan, jangan sedih ya... Abang yang selalu ajarin Rasheed kalau kegagalan kecil adalah langkah awal menuju algoritma yang sempurna.",
     "Catatan_Konteks": "Rasheed menghibur Divan."},
    {"Story_Id": "STR_EPI_K2_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Kamu benar, Rasheed... Festina lente. Kita akan kembali belajar bersama semester depan dengan pemahaman yang lebih kaya.",
     "Catatan_Konteks": "Divan tersenyum bijak menerima proses."},

    # STR_END_09_EPI_CHR05: END_09 Dikeluarkan karena Presensi bersama Budi
    {"Story_Id": "STR_END_09_EPI_CHR05_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Budi (Teman)", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Lu terlalu sering asyik baca buku dan ngerakit robot di kosan sampai lupa jadwal absensi kelas wajib, Van...",
     "Catatan_Konteks": "Teman sekelas menyayangkan masalah presensi Divan."},
    {"Story_Id": "STR_END_09_EPI_CHR05_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Amor fati... Aku menerima konsekuensi kelalaianku dengan lapang dada. Aku terlalu asyik menyerap wawasan sampai mengabaikan disiplin waktu.",
     "Catatan_Konteks": "Divan bertanggung jawab dengan penuh kedewasaan batin."},
    {"Story_Id": "STR_END_09_EPI_CHR05_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Budi (Teman)", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Pintu perbaikan selalu terbuka di semester baru, Van. Jangan patah semangat ya.",
     "Catatan_Konteks": "Penghiburan teman sekelas."},

    # STR_EPI_K3_CHR05_A: END_07 Burnout bersama Ibu
    {"Story_Id": "STR_EPI_K3_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Ibu", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Divan, pulanglah dulu ke rumah... Tubuhmu butuh istirahat panjang. Ibu akan buatkan sup hangat kesukaanmu.",
     "Catatan_Konteks": "Kasih sayang Ibu menjemput Divan."},
    {"Story_Id": "STR_EPI_K3_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Terima kasih, Ibu... Saya butuh waktu untuk menenangkan pikiran yang sempat terlalu lelah.",
     "Catatan_Konteks": "Divan beristirahat memulihkan diri."},

    # STR_EPI_K3_CHR05_B: END_09 Dikeluarkan karena Presensi variasi B
    {"Story_Id": "STR_EPI_K3_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Pengalaman ini mengajarkanku bahwa seorang pendidik tidak hanya harus bijak dalam ilmu, namun juga tertib dalam keteladanan presensi.",
     "Catatan_Konteks": "Refleksi mendalam Divan atas kesalahan presensi."},
    {"Story_Id": "STR_EPI_K3_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Raden", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Gue yakin lu bakal comeback jauh lebih solid, Van. Kita atur jadwal bareng lagi nanti!",
     "Catatan_Konteks": "Raden memberi semangat hangat."},

    # STR_EPI_K4_CHR05_A: END_08 Kehilangan Minat Belajar
    {"Story_Id": "STR_EPI_K4_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Buku-buku ini kehilangan kehangatannya saat tujuanku mengabur... Hati ini terasa begitu kosong.",
     "Catatan_Konteks": "Monolog krisis eksistensial Divan."},
    {"Story_Id": "STR_EPI_K4_CHR05_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Namun waktu selalu menyembuhkan luka. Aku akan membiarkan hatiku beristirahat hingga panggilan mengajar itu kembali berbisik.",
     "Catatan_Konteks": "Divan percaya pada proses penyembuhan batin."},

    # STR_EPI_K4_CHR05_B: END_10 Semester Gantung bersama Rasheed
    {"Story_Id": "STR_EPI_K4_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Rasheed", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Bang Divan, semester depan Rasheed siap bantu ketik data penelitian Abang sampai beres! Kita lulus bareng ya, Bang!",
     "Catatan_Konteks": "Rasheed memberi semangat penuh kesetiaan."},
    {"Story_Id": "STR_EPI_K4_CHR05_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-05", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Divan", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak, Rasheed... Memiliki sahabat sepertimu adalah hadiah terindah. Mari kita selesaikan semester depan bersama.",
     "Catatan_Konteks": "Divan tersenyum hangat membalas kebaikan Rasheed."},
]
