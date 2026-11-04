# -*- coding: utf-8 -*-
"""
Dialog Lengkap CHR-02 Nirmala (FIB / S1 Sastra Indonesia)
Peran: Mahasiswi sastra kontemplatif, suka menyendiri, nocturnal muse.
Latar Keluarga: Memiliki seorang kakak yang sangat ia kagumi dan rindukan sejak tinggal mandiri.
Lingkaran Kampus: Bersahabat hangat dengan Celyn (gaul & ceria) dan Mahika (tulus & suportif).
Gaya Bicara: Sangat sopan, santun, halus, tertata, menghargai lawan bicara.
"""

NIRMALA_DIALOGUES = [
    # =========================================================================
    # PROLOGUE (Chapter 1 - Awal Semester)
    # =========================================================================
    # STR_PRO_02: Nirmala di lorong FIB menulis draf puisi tentang kakaknya, disapa Celyn
    {"Story_Id": "STR_PRO_02_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Koridor Fakultas Ilmu Budaya berhembus angin sejuk. Nirmala duduk di undakan tangga kayu sambil menggoreskan pena di buku catatannya, menyusun bait puisi reflektif.",
     "Catatan_Konteks": "Nirmala menikmati kesendirian di pagi hari menulis puisi tentang kakaknya."},
    {"Story_Id": "STR_PRO_02_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "'Langkahmu menjemput fajar mandiri, meninggalkan hangatnya atap rumah kita... Namun bayang keteguhanmu senantiasa menjadi lentera dalam setiap baris puisiku.'",
     "Catatan_Konteks": "Nirmala membaca sebaris bait puisi tentang kekagumannya pada sang kakak."},
    {"Story_Id": "STR_PRO_02_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nirmala Sayang! Astaga, pagi-pagi udah aesthetic banget sih duduk di sini! Nih gue bawain boba brown sugar kesukaan lu, biar inspirasi nulisnya makin lancar!",
     "Catatan_Konteks": "Celyn menyapa heboh dan ceria memecah kesendirian Nirmala."},
    {"Story_Id": "STR_PRO_02_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 4,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Terima kasih banyak, Celyn... Kehadiranmu selalu berhasil memberi warna cerah di duniaku yang sering sunyi. Mari duduk bersama.",
     "Catatan_Konteks": "Nirmala menjawab dengan tutur kata sangat sopan dan hangat."},

    # STR_PRO_02_A: Nirmala berdiskusi santun dengan Mahika di kantin sehat
    {"Story_Id": "STR_PRO_02_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Selamat pagi, Mahika... Senang sekali bisa bertemu denganmu sebelum perkuliahan dimulai. Kamu terlihat sangat rapi dan siap hari ini.",
     "Catatan_Konteks": "Nirmala menyapa Mahika dengan santun."},
    {"Story_Id": "STR_PRO_02_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Hangat",
     "Teks_Dialog": "Pagi, Nirmala. Terima kasih ya. Caramu bertutur kata selalu bikin hati terasa tenang... Kamu semalam begadang menulis esai lagi ya?",
     "Catatan_Konteks": "Mahika menanyakan kebiasaan nocturnal muse Nirmala."},
    {"Story_Id": "STR_PRO_02_A_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Iya, Mahika... Jika pagi kepalaku masih sedikit berkabut. Namun begitu malam tiba dan suasana kamar kos hening, jemariku seperti menemukan iramanya sendiri.",
     "Catatan_Konteks": "Nirmala menjelaskan ritme produktivitas malam harinya dengan santun."},

    # STR_PRO_02_B: Celyn dan Nirmala di perpustakaan
    {"Story_Id": "STR_PRO_02_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nir! Gue tadi sempat baca sekilas esai lu tentang 'Jejak Sang Mandiri'... Sumpah itu literally dalem banget! Lu lagi ngedeskripsiin sosok seseorang ya?",
     "Catatan_Konteks": "Celyn penasaran dengan tokoh di balik esai Nirmala."},
    {"Story_Id": "STR_PRO_02_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Celyn... Tulisan itu terinspirasi dari Kakakku. Kami sudah jarang sekali bertatap muka sejak beliau tinggal sendiri, jadi aku menuangkan rindu dan kekagumanku lewat aksara.",
     "Catatan_Konteks": "Nirmala tersenyum lembut menceritakan sosok kakaknya."},
    {"Story_Id": "STR_PRO_02_B_VAR2", "Kategori": "Prologue", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Awal", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Kakak lu pasti terharu banget kalau baca! Nanti kalau buku puisimu terbit, gue wajib bikinin ilustrasi cover-nya ya, deal?",
     "Catatan_Konteks": "Celyn menawarkan kolaborasi dengan penuh antusiasme."},

    # =========================================================================
    # CHAPTER 1 TRANSITION (Hari ke-4 -> Hari ke-5)
    # =========================================================================
    # STR_CH1_02_PROD: Malam larut yang berbuah manis
    {"Story_Id": "STR_CH1_02_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Di kamar kos Nirmala, aroma seduhan teh melati menyatu dengan tumpukan manuskrip yang tertata rapi di bawah temaram lampu meja.",
     "Catatan_Konteks": "Suasana produktif malam hari khas Nirmala."},
    {"Story_Id": "STR_CH1_02_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Syukurlah... Analisis semiotika cerpen selesai sebelum tenggat waktu. Heningnya malam selalu memberiku kejernihan berpikir yang luar biasa.",
     "Catatan_Konteks": "Nirmala bersyukur atas produktivitas malam harinya."},

    # STR_CH1_02_KEWAL: Nirmala kewalahan melawan rasa kantuk pagi hari
    {"Story_Id": "STR_CH1_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Kelopak mata Nirmala terasa begitu berat. Memaksakan diri menyelesaikan tugas di pagi hari membuatnya tersiksa oleh kabut kantuk yang pekat.",
     "Catatan_Konteks": "Nirmala kesulitan saat dipaksa produktif di pagi hari."},
    {"Story_Id": "STR_CH1_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Kepalaku pening sekali... Jika memaksakan diri di pagi hari, kata-kata yang kutulis terasa kaku dan kehilangan jiwanya...",
     "Catatan_Konteks": "Keluhan lembut Nirmala saat kelelahan."},
    {"Story_Id": "STR_CH1_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Hangat",
     "Teks_Dialog": "Nirmala, minumlah air hangat ini dulu. Istirahatlah sejenak di selasar perpustakaan, jangan memaksakan tubuhmu melampaui batas.",
     "Catatan_Konteks": "Mahika memberikan perhatian hangat."},

    # STR_CH1_02_SANTAI: Menikmati secangkir teh dan buku cerpen
    {"Story_Id": "STR_CH1_02_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Angin semilir menerpa jendela kamar kos. Nirmala larut dalam bait-bait puisi Chairil Anwar tanpa memedulikan jam dinding.",
     "Catatan_Konteks": "Nirmala menikmati santai sastra."},
    {"Story_Id": "STR_CH1_02_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Membaca memang begitu menentramkan jiwa... Namun aku harus segera merapikan draf tugas linguistik sebelum hari esok tiba.",
     "Catatan_Konteks": "Nirmala menyadari kewajiban tugasnya dengan tenang."},

    # STR_CH1_02_STABIL: Kondisi stabil dan teratur
    {"Story_Id": "STR_CH1_02_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Suasana hati Nirmala seimbang. Lembaran tugas dan catatan perkuliahan telah tersimpan rapi di map birunya.",
     "Catatan_Konteks": "Kondisi stabil Nirmala di chapter 1."},
    {"Story_Id": "STR_CH1_02_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "1", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Ritme belajarku berjalan selaras. Malam nanti aku bisa kembali menulis beberapa bait sajak dengan pikiran yang jernih.",
     "Catatan_Konteks": "Nirmala merawat ketenangannya."},

    # =========================================================================
    # CHAPTER 2 TRANSITION (Hari ke-8 -> Hari ke-9)
    # =========================================================================
    # STR_CH2_02_PROD: Esai kritik sastra diapresiasi
    {"Story_Id": "STR_CH2_02_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Dosen pengampu Kajian Prosa mengembalikan lembar telaah Nirmala dengan catatan pujian tinta merah di sampul depannya.",
     "Catatan_Konteks": "Nirmala mendapat apresiasi dosen."},
    {"Story_Id": "STR_CH2_02_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Alhamdulillah... Tulisan ini seperti cermin perasaanku. Andaikan Kakak bisa membaca esai ini, beliau pasti tersenyum bangga.",
     "Catatan_Konteks": "Nirmala teringat pada kakaknya dengan penuh syukur."},

    # STR_CH2_02_KEWAL: Tekanan tugas membaca buku babak tengah
    {"Story_Id": "STR_CH2_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Lima buku referensi tebal bertumpuk di sisi meja. Tulisan tangan Nirmala mulai tampak berantakan karena letih.",
     "Catatan_Konteks": "Nirmala tertekan beban membaca cepat."},
    {"Story_Id": "STR_CH2_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Beban analisis ini begitu pekat... Mengapa rasanya sangat sulit menyatukan ide-ide ini menjadi satu kesatuan yang utuh...",
     "Catatan_Konteks": "Nirmala merasa buntu."},

    # STR_CH2_02_SANTAI: Terlena dalam lamunan sore
    {"Story_Id": "STR_CH2_02_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Daun-daun gugur melayang pelan di taman rektorat. Nirmala menatap langit senja dengan pandangan teduh.",
     "Catatan_Konteks": "Nirmala melamun di taman kampus."},
    {"Story_Id": "STR_CH2_02_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Senja selalu memiliki keindahan tersendiri... Namun malam nanti aku harus segera kembali ke meja belajar untuk mencicil bab berikutnya.",
     "Catatan_Konteks": "Nirmala bersiap kembali produktif di malam hari."},

    # STR_CH2_02_STABIL: Progres konsisten
    {"Story_Id": "STR_CH2_02_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Tengah semester terlewati tanpa guncangan berarti. Kerangka skripsi sastra Nirmala mulai terbentuk dengan anggun.",
     "Catatan_Konteks": "Kondisi stabil Nirmala di chapter 2."},
    {"Story_Id": "STR_CH2_02_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "2", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semua berjalan sesuai rencana. Berbincang dengan Celyn dan Mahika kemarin benar-benar menyegarkan kembali sudut pandangku.",
     "Catatan_Konteks": "Nirmala menghargai kehangatan sahabat-sahabatnya."},

    # =========================================================================
    # CHAPTER 3 TRANSITION (Hari ke-12 -> Hari ke-13)
    # =========================================================================
    # STR_CH3_02_PROD: Menuju garis akhir tugas akhir
    {"Story_Id": "STR_CH3_02_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Naskah tugas akhir Nirmala telah terjilid rapi bersampul biru tua. Bab demi bab tersusun puitis dan argumentatif.",
     "Catatan_Konteks": "Karya akhir Nirmala siap dipertanggungjawabkan."},
    {"Story_Id": "STR_CH3_02_PROD_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Produktif", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Setiap bait dan argumen di dalamnya kutulis dengan sepenuh hati. Aku siap mempertanggungjawabkannya di hadapan dewan penguji.",
     "Catatan_Konteks": "Keyakinan santun Nirmala menjelang sidang."},

    # STR_CH3_02_KEWAL: Keletihan fisik dan batin di babak akhir
    {"Story_Id": "STR_CH3_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Buku-buku catatan berserakan di ranjang. Nirmala menyandarkan punggungnya yang pegal dengan tatapan sayu.",
     "Catatan_Konteks": "Kondisi sangat lelah Nirmala di babak 3."},
    {"Story_Id": "STR_CH3_02_KEWAL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Kewalahan", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Daya tubuhku seolah terkikis habis... Andaikan Kakak ada di sini, beliau pasti tahu kata-kata apa yang bisa menenangkanku...",
     "Catatan_Konteks": "Kerinduan Nirmala pada kakaknya di titik nadir."},

    # STR_CH3_02_SANTAI: Terbuai kedamaian malam
    {"Story_Id": "STR_CH3_02_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Suara jangkrik malam terdengar ritmis di luar jendela kosan Nirmala.",
     "Catatan_Konteks": "Keheningan malam babak akhir."},
    {"Story_Id": "STR_CH3_02_SANTAI_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Santai", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Waktu tersisa tinggal beberapa babak saja. Aku harus mengumpulkan segenap konsentrasi untuk babak penentuan ini.",
     "Catatan_Konteks": "Nirmala menguatkan komitmennya."},

    # STR_CH3_02_STABIL: Kesiapan menjelang sidang
    {"Story_Id": "STR_CH3_02_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Narator", "Posisi_Sprite": "None", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Dengan napas yang tenang dan jemari yang mantap, Nirmala memeriksa lampiran naskah analisis sastranya untuk terakhir kali.",
     "Catatan_Konteks": "Pemeriksaan akhir naskah."},
    {"Story_Id": "STR_CH3_02_STABIL_VAR2", "Kategori": "Chapter_Transition", "Character_Id": "CHR-02", "Chapter": "3", "Kondisi_Pemicu": "Stabil", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Semua catatan sudah rapi. Besok lusa aku akan melangkah ke ruang sidang dengan rasa hormat dan keyakinan utuh.",
     "Catatan_Konteks": "Kesiapan batin Nirmala."},

    # =========================================================================
    # ENDING EPILOGUES (Chapter 4 - Hasil Akhir)
    # =========================================================================
    # STR_END_02_EPI_CHR02: Lulus Sangat Memuaskan bersama Dosen
    {"Story_Id": "STR_END_02_EPI_CHR02_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pembimbing", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nirmala, selamat atas kelulusanmu. Analisis sosiologi sastramu dinilai sangat bernas dan penuh keanggunan rasa oleh dewan penguji.",
     "Catatan_Konteks": "Pemberian selamat dari dosen pembimbing."},
    {"Story_Id": "STR_END_02_EPI_CHR02_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak atas bimbingan Bapak yang penuh kesabaran selama ini. Ilmu dan arahan Bapak menjadi bekal yang sangat berharga bagi saya.",
     "Catatan_Konteks": "Nirmala membalas dengan rasa hormat tinggi."},
    {"Story_Id": "STR_END_02_EPI_CHR02_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Dosen Pembimbing", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Teruslah menulis dengan ketulusan hati, Nirmala. Karya yang lahir dari jiwa akan selalu menemukan pembacanya.",
     "Catatan_Konteks": "Pesan penutup dosen pembimbing."},

    # STR_EPI_K1_CHR02_A: END_01 Wisuda Cum Laude bersama Kakak & Ayah
    {"Story_Id": "STR_EPI_K1_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Kakak", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nirmala... Kakak baca lembar persembahan di skripsimu. Kakak terharu sekali. Maafkan Kakak ya yang jarang pulang sejak tinggal sendiri...",
     "Catatan_Konteks": "Kakak Nirmala datang langsung ke hari wisuda memegang buku skripsi Nirmala."},
    {"Story_Id": "STR_EPI_K1_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_01", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Tidak apa-apa, Kak... Keteguhan langkah Kakak yang mandiri selalu menjadi inspirasi terbesar bagi Nirmala. Terima kasih sudah hadir hari ini.",
     "Catatan_Konteks": "Momen pertemuan mengharukan Nirmala dan kakaknya dengan mata berkaca-kaca bahagia."},

    # STR_EPI_K1_CHR02_B: END_02 bersama Celyn dan Mahika
    {"Story_Id": "STR_EPI_K1_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nirmala Sayang! Sumpah lu cantik dan anggun banget pakai toga gini! Kita bertiga harus foto bareng sekarang juga, no excuse!",
     "Catatan_Konteks": "Celyn merangkul Nirmala mengajak foto selebrasi wisuda."},
    {"Story_Id": "STR_EPI_K1_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_02", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Tentu, Celyn... Terima kasih banyak, kamu dan Mahika selalu ada menyinari hari-hariku di kampus ini.",
     "Catatan_Konteks": "Nirmala tersenyum manis bersyukur atas persahabatan mereka."},

    # STR_EPI_K2_CHR02_A: END_04 Lulus Bersyarat bersama Dosen
    {"Story_Id": "STR_EPI_K2_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Dosen Pembimbing", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Nirmala, draf perbaikan skripsimu perlu diselaraskan dengan kaidah tata bahasa baku ya. Saya tunggu revisinya sebelum yudisium.",
     "Catatan_Konteks": "Dosen menyampaikan catatan revisi."},
    {"Story_Id": "STR_EPI_K2_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_04", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Baik, Bapak. Saya akan segera memperbaiki setiap bait dan rujukan dengan teliti. Terima kasih atas koreksinya.",
     "Catatan_Konteks": "Nirmala menanggapi dengan penuh kesantunan."},

    # STR_EPI_K2_CHR02_B: END_05 Mengulang Semester bersama Mahika
    {"Story_Id": "STR_EPI_K2_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Hangat",
     "Teks_Dialog": "Nirmala, jangan berkecil hati ya. Mengulang satu mata kuliah teori bukan berarti karyamu tidak bermakna. Aku akan selalu menemanimu belajar.",
     "Catatan_Konteks": "Mahika menguatkan Nirmala di selasar perpus."},
    {"Story_Id": "STR_EPI_K2_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_05", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Terima kasih banyak atas kebaikanmu, Mahika... Perhatianmu begitu menyejukkan hatiku. Aku akan memperbaikinya dengan sungguh-sungguh.",
     "Catatan_Konteks": "Nirmala bersyukur atas sahabat yang suportif."},

    # STR_END_08_EPI_CHR02: END_08 Mundur karena Kehilangan Minat / Apatis
    {"Story_Id": "STR_END_08_EPI_CHR02_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Panik",
     "Teks_Dialog": "Nirmala... Kenapa buku catatan puisimu kamu simpan di laci bawah? Lu beneran mau rehat panjang dari kampus sastra?",
     "Catatan_Konteks": "Celyn cemas melihat Nirmala kehilangan minat menulis."},
    {"Story_Id": "STR_END_08_EPI_CHR02_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Biasa",
     "Teks_Dialog": "Maafkan saya, Celyn... Untuk saat ini, kata-kata terasa kehilangan magisnya bagi saya. Saya butuh menyendiri untuk menemukan kembali ketenangan jiwa.",
     "Catatan_Konteks": "Nirmala menjelaskan kerapuhan batinnya dengan lembut."},
    {"Story_Id": "STR_END_08_EPI_CHR02_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 3,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Gue ngerti, Nir. Ambil waktu sebanyak yang lu butuhin ya. Kapan pun lu mau nulis lagi, gue bakal selalu ada di sini buat dengerin bait pertamamu.",
     "Catatan_Konteks": "Celyn memeluk sahabatnya memberikan rasa aman."},

    # STR_EPI_K3_CHR02_A: END_07 Putus Studi karena Burnout bersama Ayah
    {"Story_Id": "STR_EPI_K3_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Ayah", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Nirmala... Ayah tahu beban ini berat untukmu. Pulanglah ke rumah, istirahatkan badan dan pikiranmu dulu.",
     "Catatan_Konteks": "Ayah menjemput Nirmala yang kelelahan mental."},
    {"Story_Id": "STR_EPI_K3_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_07", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Maafkan Nirmala ya, Ayah... Nirmala belum bisa menyelesaikan perkuliahan ini dengan baik. Terima kasih atas pengertian Ayah.",
     "Catatan_Konteks": "Nirmala meminta maaf dengan santun dan haru."},

    # STR_EPI_K3_CHR02_B: END_09 Dikeluarkan karena Presensi bersama Mahika
    {"Story_Id": "STR_EPI_K3_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Mahika", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Cemas",
     "Teks_Dialog": "Nirmala, seandainya kamu memberitahuku kalau kamu sering sakit di pagi hari... Aku pasti akan membantumu mengurus surat izin ke bagian administrasi.",
     "Catatan_Konteks": "Mahika menyayangkan masalah presensi Nirmala."},
    {"Story_Id": "STR_EPI_K3_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_09", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Terima kasih atas kebaikan hatimu, Mahika. Ini sepenuhnya kelalaian saya yang enggan merepotkan orang lain. Saya akan menjadikannya pelajaran paling berharga.",
     "Catatan_Konteks": "Nirmala bertanggung jawab dengan lapang dada."},

    # STR_EPI_K4_CHR02_A: END_08 Monolog Penyendirian
    {"Story_Id": "STR_EPI_K4_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Lelah",
     "Teks_Dialog": "Menyendiri dalam hening bukan berarti lari... Melainkan cara jiwaku mendengarkan kembali detak nurani yang sempat terabaikan di tengah hiruk-pikuk kampus.",
     "Catatan_Konteks": "Renungan mendalam Nirmala tentang kesendirian."},
    {"Story_Id": "STR_EPI_K4_CHR02_A_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_08", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Fokus",
     "Teks_Dialog": "Kelak saat hatiku telah pulih seutuhnya, aksara ini akan kembali mengalir menemani lembaran hidupku yang baru.",
     "Catatan_Konteks": "Harapan tenang Nirmala untuk masa depan."},

    # STR_EPI_K4_CHR02_B: END_10 Semester Gantung bersama Celyn
    {"Story_Id": "STR_EPI_K4_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 1,
     "Nama_Pembicara": "Celyn", "Posisi_Sprite": "Kanan", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Nir! Walaupun skripsimu ketunda satu semester lagi, jangan sedih ya! Semester depan kita susun jadwal yang lebih seru bareng Mahika juga!",
     "Catatan_Konteks": "Celyn memberi semangat ceria."},
    {"Story_Id": "STR_EPI_K4_CHR02_B_VAR2", "Kategori": "Ending_Epilogue", "Character_Id": "CHR-02", "Chapter": "4", "Kondisi_Pemicu": "END_10", "Urutan_Dialog": 2,
     "Nama_Pembicara": "Nirmala", "Posisi_Sprite": "Kiri", "Ekspresi_Sprite": "Senang",
     "Teks_Dialog": "Iya, Celyn... Kehangatan sahabat seperti kalian berdua adalah berkah terindah bagi saya. Saya siap menuntaskannya di semester mendatang.",
     "Catatan_Konteks": "Nirmala menyambut semester baru dengan senyum lembut."},
]
