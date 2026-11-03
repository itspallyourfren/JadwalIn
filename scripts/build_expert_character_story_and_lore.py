# scripts/build_expert_character_story_and_lore.py
import csv
import os
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side

BASE_DIR = r"d:\JadwalIn"
COPYWRITING_DIR = os.path.join(BASE_DIR, "copywriting")
MASTER_XLSX = os.path.join(BASE_DIR, "COPYWRITING_MASTER_JADWALIN.xlsx")

# 1. DATA FOR 16B_STORY_VISUAL_NOVEL_EXPERT.csv
story_rows = [
    [
        "Story_Id", "Kategori", "Character_Id", "Chapter", "Kondisi_Pemicu",
        "Urutan_Dialog", "Nama_Pembicara", "Posisi_Sprite", "Ekspresi_Sprite",
        "Teks_Dialog", "Catatan_Konteks"
    ],
    # =========================================================================
    # CHR-07 BHUMI (Fakultas Psikologi, INFJ, Over-Adaptation)
    # =========================================================================
    # --- PROLOGUE: BHUMI (Chapter 1) ---
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Selasar Fakultas Psikologi terasa teduh di bawah naungan pohon beringin tua. Di bangku semen yang dingin, Bhumi duduk merapikan map rekam praktikum konseling.",
        "Menetapkan atmosfer teduh kampus psikologi dan kebiasaan Bhumi yang selalu rapi terkontrol."
    ],
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 2,
        "Raden", "Kanan", "Panik",
        "Bhum! Untung lu belum masuk kelas! Sumpah ya, baru hari pertama gue udah pusing liat jadwal matkul bentrok sama open recruitment BEM. Gimana kalau proker gue berantakan?!",
        "Kontras karakter: Raden panikan & overthinking jadwal, langsung mencari jangkar ketenangan pada Bhumi."
    ],
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 3,
        "Bhumi", "Kiri", "Biasa",
        "Tarik napas dulu, Den. Duduk sini. Panik itu cuma sinyal kalau sistem saraf kaget nerima stimulasi baru, bukan tanda lu bakal gagal.",
        "Respons khas Bhumi: tenang, sopan, menggunakan analogi psikologis untuk menenangkan orang lain."
    ],
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 4,
        "Raden", "Kanan", "Lelah",
        "Lu selalu bisa ngomong santai gitu ya... Heran gue. Dari zaman maba muka lu lempeng banget, kayak nggak punya beban hidup sama sekali.",
        "Pengamatan Raden yang melihat Bhumi seperti sosok tanpa celah."
    ],
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 5,
        "Bhumi", "Kiri", "Getir",
        "Bukan nggak punya beban, Den... Cuma, dari kecil gue udah belajar kalau panik nggak bakal bikin orang tua gue bangga, dan nangis nggak bakal bikin anak-anak yang nge-bully gue dulu berhenti mukul. Jadi ya... adaptasi aja. Telan sendiri.",
        "Pengungkapan luka masa lalu Bhumi: represi emosi akibat bullying masa kecil dan tuntutan orang tua."
    ],
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 6,
        "Raden", "Kanan", "Cemas",
        "...Bhum. Kadang cara lu ngomong bikin gue ngeri sendiri tahu nggak. Lu manusia, bukan spons yang kudu nyerep semua kotoran.",
        "Kepekaan emosional Raden yang merasakan ada bahaya di balik sikap pasrah Bhumi."
    ],
    [
        "STR_PRO_07", "Prologue", "CHR-07", "1", "Awal", 7,
        "Bhumi", "Kiri", "Fokus",
        "Santai, gue kuat kok. Yuk masuk, dosen Psikologi Klinis nggak suka mahasiswa yang telat satu detik pun.",
        "Bhumi segera menutup kerapuhannya dan kembali ke mode adaptif fungsional."
    ],

    # --- MIDTERM: BHUMI (Chapter 2) ---
    [
        "STR_CH2_07", "Chapter_Transition", "CHR-07", "2", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Lantai dua perpustakaan pusat larut malam. Tumpukan jurnal neurosains dan lembar asesmen berserakan di depan Bhumi. Jarum jam menunjukkan pukul 21.45.",
        "Atmosfer kelelahan akademik malam hari di perpustakaan."
    ],
    [
        "STR_CH2_07", "Chapter_Transition", "CHR-07", "2", "Produktif", 2,
        "Bhumi", "Kiri", "Fokus",
        "Tinggal dua jurnal lagi... Analisis tes validitas harus beres malam ini sebelum Raden minta tolong review draf proposalnya besok pagi.",
        "Kecenderungan Bhumi mendahulukan tanggung jawab dan kebutuhan orang lain."
    ],
    [
        "STR_CH2_07", "Chapter_Transition", "CHR-07", "2", "Tertekan", 3,
        "Bhumi", "Kiri", "Tertekan",
        "Sial... Kepala gue berdenyut kencang banget. Pandangan mulai buram... Tangan gue tremor lagi.",
        "Gejala somatik stres yang mulai bocor ke fisik Bhumi."
    ],
    [
        "STR_CH2_07", "Chapter_Transition", "CHR-07", "2", "Getir", 4,
        "Bhumi", "Kiri", "Getir",
        "Nggak boleh berhenti sekarang. Ingat kata papa... 'Anak laki-laki nggak boleh manja'. Kalau gue nyerah cuma gara-gara pusing dikit, gue emang nggak berguna.",
        "Internalisasi suara kritik orang tua dalam batin Bhumi."
    ],
    [
        "STR_CH2_07", "Chapter_Transition", "CHR-07", "2", "Pasrah", 5,
        "Bhumi", "Kiri", "Pasrah",
        "Bisa... Gue pasti bisa adaptasi. Tubuh gue cuma perlu dibiasain nahan tekanan.",
        "Mekanisme koping maladaptif yang semakin menumpuk beban batin."
    ],

    # --- CRISIS: BHUMI OVERWHELMED (Chapter 3) ---
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 1,
        "Narator", "None", "Biasa",
        "Hujan deras mengguyur atap gedung psikologi. Di sudut tangga darurat yang temaram, Bhumi duduk bersandar di dinding semen, menundukkan kepala dalam-dalam. Seluruh badannya dingin membeku.",
        "Puncak keruntuhan mental Bhumi ketika daya adaptasinya habis total."
    ],
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 2,
        "Raden", "Kanan", "Panik",
        "Bhum! Astaga, lu ngapain duduk di lantai basah begini?! Dari tadi gue telepon nggak aktif, anak-anak lab juga nyariin lu!",
        "Kepanikan Raden menemukan sahabatnya dalam kondisi tak berdaya."
    ],
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 3,
        "Bhumi", "Kiri", "Lelah",
        "...Den? Ah... sori. Gue cuma... mau rehat lima menit. Bentar lagi gue berdiri kok, tugas kelompok kita udah gue cicil...",
        "Suara serak Bhumi yang masih berusaha memikirkan tugas orang lain dalam kondisi sekarat."
    ],
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 4,
        "Raden", "Kanan", "Marah",
        "Bisa-bisanya lu masih mikirin tugas kelompok?! Muka lu pucat kayak mayat, badan lu menggigil demam tinggi! Kenapa lu selalu nahan semuanya sendirian, hah?!",
        "Kemarahan tulus Raden merobek topeng palsu Bhumi."
    ],
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 5,
        "Bhumi", "Kiri", "Menangis",
        "Karena kalau bukan gue... siapa lagi, Den?! Dari kecil nggak ada yang peduli gue sakit atau nggak! Kalau gue nggak berguna, orang tua gue bener... gue cuma anak gagal!",
        "Letupan emosi pertama Bhumi, air mata yang tertahan belasan tahun akhirnya pecah."
    ],
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 6,
        "Raden", "Kanan", "Hangat",
        "Dengerin gue, Bhumi Pradipta. Lu berharga bukan karena lu bisa nanggung beban semua orang. Lu sahabat gue! Lu berhak capek! Berhenti pura-pura kuat di depan gue!",
        "Raden memeluk pundak Bhumi, memberikan validasi emosional tanpa syarat."
    ],
    [
        "STR_CH3_07", "Chapter_Transition", "CHR-07", "3", "Overwhelmed", 7,
        "Bhumi", "Kiri", "Menangis",
        "...Gue capek banget, Den... Sumpah, gue capek pura-pura baik-baik aja tiap hari...",
        "Momen katarsis di mana Bhumi akhirnya mengakui keterbatasan dirinya."
    ],

    # --- EPILOGUE: BHUMI (Chapter 4) ---
    [
        "STR_END_01_EPI_CHR07", "Ending_Epilogue", "CHR-07", "4", "END_01", 1,
        "Raden", "Kanan", "Senang",
        "Bhum! Selamat! Skripsi CBT penanganan burnout lu dapet nilai A bulat! Gila, penguji lu sampe tepuk tangan berdiri tadi di ruang sidang!",
        "Apresiasi kelulusan dan keberhasilan ilmiah skripsi Bhumi."
    ],
    [
        "STR_END_01_EPI_CHR07", "Ending_Epilogue", "CHR-07", "4", "END_01", 2,
        "Bhumi", "Kiri", "Hangat",
        "Makasih banyak, Den. Tapi yang paling penting... kemarin gue akhirnya berani telepon papa dan bilang kalau gue bangga sama jalan yang gue pilih sendiri.",
        "Resolusi rekonsiliasi internal Bhumi terhadap trauma keluarganya."
    ],
    [
        "STR_END_01_EPI_CHR07", "Ending_Epilogue", "CHR-07", "4", "END_01", 3,
        "Raden", "Kanan", "Bangga",
        "Nah! Itu baru sahabat gue. Mulai sekarang, kalau lu capek, lu wajib ngomong ke gue. Nggak ada lagi acara nahan beban sendirian di tangga darurat!",
        "Pengukuhan persahabatan yang saling menopang."
    ],
    [
        "STR_END_01_EPI_CHR07", "Ending_Epilogue", "CHR-07", "4", "END_01", 4,
        "Bhumi", "Kiri", "Senang",
        "Siap, Bos Raden. Janji.",
        "Senyuman tulus seorang Bhumi yang telah berdamai dengan kerapuhannya."
    ],

    # =========================================================================
    # CHR-08 MAHIKA (Fakultas Kedokteran, ISTP, The Fragile Healer)
    # =========================================================================
    # --- PROLOGUE: MAHIKA (Chapter 1) ---
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Udara dingin menyengat beraroma formalin di Laboratorium Anatomi Fakultas Kedokteran. Mahika berdiri mengenakan jas lab putih, menatap preparat nervus kranialis dengan napas sedikit berat.",
        "Pengenalan setting laboratorium kedokteran dan kondisi fisik Mahika."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 2,
        "Mahika", "Kiri", "Fokus",
        "Dua belas pasang saraf... Cabang optikus, okulomotor, trigeminus... Jangan sampai keliru hafalan origo sama insersionya sebelum pre-test dimulai.",
        "Dedikasi dan ketajaman intelektual Mahika dalam mempelajari anatomi tubuh manusia."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 3,
        "Raden", "Kanan", "Cemas",
        "Permisi... Mahika ya? Lu nggak apa-apa? Muka lu pucat banget dari tadi pegangan meja terus.",
        "Raden yang sedang mengantar berkas ormawa tak sengaja melihat kerentanan Mahika."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 4,
        "Mahika", "Kiri", "Biasa",
        "Cuma kurang tidur. Udah biasa. Asal nggak pingsan di depan kadaver, semua aman.",
        "Jawaban datar khas ISTP Mahika yang terbiasa hidup berdampingan dengan rasa sakit fisik."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 5,
        "Raden", "Kanan", "Hangat",
        "Tapi tangan lu gemetar loh itu. Nih, kebetulan gue ada permen jahe sama air mineral hangat, lu ambil aja ya.",
        "Tindakan suportif Raden yang penuh kepedulian."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 6,
        "Mahika", "Kiri", "Malu",
        "Makasih... Raden, kan? Anak Humas. Sori kalau bikin repot. Tubuh saya emang agak rewel sejak kecil.",
        "Mahika merasa canggung menerima kebaikan orang asing."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 7,
        "Raden", "Kanan", "Senang",
        "Santai aja! Mahasiswa kedokteran kan calon penyelamat nyawa, tapi diri sendiri juga kudu dijaga dong. Gue duluan ya!",
        "Pesan hangat Raden sebelum pamit meninggalkan lab."
    ],
    [
        "STR_PRO_08", "Prologue", "CHR-08", "1", "Awal", 8,
        "Mahika", "Kiri", "Getir",
        "Penyelamat nyawa ya... Lucu juga. Badan sendiri aja rapuh begini tiap hari.",
        "Refleksi batin Mahika atas ironi cita-citanya."
    ],

    # --- MIDTERM: MAHIKA & NIRMALA (Chapter 2) ---
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Siang hari di bawah rindang pohon kersen selasar Fakultas Ilmu Budaya. Mahika duduk memeluk lutut di bangku kayu, menyeka air mata yang menetes tanpa henti akibat disregulasi emosi pasca stase.",
        "Momen kerentanan emosional Mahika di lingkungan kampus yang teduh."
    ],
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Produktif", 2,
        "Nirmala", "Kanan", "Hangat",
        "Minum dulu... Pelan-pelan aja ya.",
        "Nirmala hadir dengan secangkir teh chamomile hangat dan saputangan lavender."
    ],
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Menangis", 3,
        "Mahika", "Kiri", "Menangis",
        "Kak Nirmala... Maaf, aku... aku nggak bisa nahan tangis. Tadi di stase bangsal tiba-tiba panik pas dengar bunyi monitor pasien. Rasanya sesak banget.",
        "Mahika menceritakan serangan panik somatik yang dialaminya."
    ],
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Hangat", 4,
        "Nirmala", "Kanan", "Hangat",
        "Nggak usah minta maaf karena menangis, Mahika. Hati itu bukan mesin yang harus selalu berfungsi normal tanpa cela.",
        "Penerimaan tanpa syarat dari Nirmala yang menenangkan."
    ],
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Cemas", 5,
        "Mahika", "Kiri", "Cemas",
        "Aku udah rutin minum obat dari psikiater klinik, Kak... Tapi kadang rasanya kayak mau meledak sendiri. Aku takut relapse pas ujian OSCE nanti.",
        "Ketakutan Mahika akan kekambuhan depresi klinis di tengah ujian berat."
    ],
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Senang", 6,
        "Nirmala", "Kanan", "Senang",
        "Kalau takut, peluk rasa takutnya. Mahika nggak sendirian. Sastra mungkin nggak bisa ngobatin penyakit fisik, tapi kalau Mahika butuh tempat buat hening, bangku ini selalu ada.",
        "Dukungan emosional yang menguatkan tekad Mahika."
    ],
    [
        "STR_CH2_08", "Chapter_Transition", "CHR-08", "2", "Senang", 7,
        "Mahika", "Kiri", "Senang",
        "Terima kasih banyak, Kak Nirmala... Napas aku rasanya jauh lebih lega sekarang.",
        "Perlahan stabilitas fisiologis Mahika pulih."
    ],

    # --- CRISIS: MAHIKA CODE BLUE (Chapter 3) ---
    [
        "STR_CH3_08", "Chapter_Transition", "CHR-08", "3", "Code_Blue", 1,
        "Narator", "None", "Biasa",
        "Pukul 02.15 dini hari di ruang jaga stase rumah sakit pendidikan. Terdengar dengungan frekuensi tinggi di telinga Mahika. Pandangan matanya memudar menjadi bintik-bintik putih.",
        "Awal mula fase darurat Code Blue akibat kelelahan ekstrem dan stres puncak."
    ],
    [
        "STR_CH3_08", "Chapter_Transition", "CHR-08", "3", "Code_Blue", 2,
        "Mahika", "Kiri", "Panik",
        "Napas... kenapa sesak banget... Jantung gue kayak dipukul palu godam... Tolong...",
        "Gejala fisik takikardia dan serangan panik akut."
    ],
    [
        "STR_CH3_08", "Chapter_Transition", "CHR-08", "3", "Code_Blue", 3,
        "Dokter Jaga", "Kanan", "Panik",
        "Mahika?! Mahika Danastri, dengar suara saya?! Ambil tabung oksigen sama tensimeter sekarang! Tekanan darahnya anjlok!",
        "Respons darurat staf medis rumah sakit."
    ],
    [
        "STR_CH3_08", "Chapter_Transition", "CHR-08", "3", "Code_Blue", 4,
        "Mahika", "Kiri", "Pasrah",
        "Gelap banget... Apakah batas gue cuma sampai di sini? Semua hafalan anatomi... sia-sia? Tubuh gue emang nggak pantas jadi dokter...",
        "Monolog batin di ambang keputusasaan saat energi dan joy terkunci di angka 1."
    ],
    [
        "STR_CH3_08", "Chapter_Transition", "CHR-08", "3", "Code_Blue", 5,
        "Mahika", "Kiri", "Fokus",
        "Nggak... Belum! Secangkir teh dari Nirmala... permen jahe dari Raden... senyum pasien anak yang kemarin gue perban... Gue belum boleh nyerah di sini! Bangun, Mahika!",
        "Momen aktivasi kartu eksklusif Revival: tekad hidup mengalahkan batas biologis."
    ],
    [
        "STR_CH3_08", "Chapter_Transition", "CHR-08", "3", "Code_Blue", 6,
        "Mahika", "Kiri", "Lelah",
        "Saya... saya masih sadar, Dok... Tolong kasih saya waktu napas sebentar... Saya masih sanggup ikut stase...",
        "Kesadaran pulih, mengakhiri fase Code Blue dengan sisa tenaga."
    ],

    # --- EPILOGUE: MAHIKA (Chapter 4) ---
    [
        "STR_END_01_EPI_CHR08", "Ending_Epilogue", "CHR-08", "4", "END_01", 1,
        "Nirmala", "Kanan", "Senang",
        "Mahika! Selamat atas kelulusan Ujian Keterampilan Klinis OSCE Nasionalnya... Kamu beneran membuktikannya.",
        "Nirmala menyambut kelulusan Mahika dengan haru."
    ],
    [
        "STR_END_01_EPI_CHR08", "Ending_Epilogue", "CHR-08", "4", "END_01", 2,
        "Mahika", "Kiri", "Hangat",
        "Kak Nirmala... Raden... Kalau bukan karena kalian yang nemenin di masa-masa kritis kemarin, mungkin aku udah drop out dari stase.",
        "Pengakuan Mahika atas arti kehadiran para sahabat."
    ],
    [
        "STR_END_01_EPI_CHR08", "Ending_Epilogue", "CHR-08", "4", "END_01", 3,
        "Raden", "Kanan", "Bangga",
        "Kan gue udah bilang tempo hari, dokter hebat itu dokter yang pernah ngerasain sendiri sakitnya jadi pasien. Pasien lu pasti beruntung banget punya dokter seberempati lu, Mahika.",
        "Penegasan makna perjuangan Mahika oleh Raden."
    ],
    [
        "STR_END_01_EPI_CHR08", "Ending_Epilogue", "CHR-08", "4", "END_01", 4,
        "Mahika", "Kiri", "Senang",
        "Mulai hari ini, aku bakal rawat pasienku sebaik mungkin... sambil tetap minum obat teratur dan tidur cukup. Janji dokter untuk dirinya sendiri.",
        "Komitmen Mahika menjaga keseimbangan kesehatan fisik dan mentalnya."
    ],

    # =========================================================================
    # CHR-09 RENDRA (Fakultas Hukum, ENTP, The Cynical Gambler)
    # =========================================================================
    # --- PROLOGUE: RENDRA & FABIAN (Chapter 1) ---
    [
        "STR_PRO_09", "Prologue", "CHR-09", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Kantin Fakultas Hukum yang riuh oleh perdebatan pasal. Rendra duduk bersandar santai memutar-mutar koin perak di jemarinya. Fabian lewat menenteng laptop tua dan map berkas laporan klien.",
        "Menetapkan rivalitas panjang Rendra dan Fabian sejak SMP."
    ],
    [
        "STR_PRO_09", "Prologue", "CHR-09", "1", "Awal", 2,
        "Rendra", "Kiri", "Sinis",
        "Yo, Fabian! Masih sibuk jadi kuli ketik laporan klien freelance? Badan lu kurusan amat sejak lulus SMP, bro. Nggak ada kemajuan.",
        "Provokasi khas Rendra untuk memancing emosi Fabian."
    ],
    [
        "STR_PRO_09", "Prologue", "CHR-09", "1", "Awal", 3,
        "Fabian", "Kanan", "Marah",
        "Gue kerja halal banting tulang pake keringat sendiri, Rendra. Daripada lu, nongkrong santai sok jagoan tapi uang jajannya hasil amplop haram bapak lu.",
        "Fabian membalas telak menusuk luka terdalam Rendra."
    ],
    [
        "STR_PRO_09", "Prologue", "CHR-09", "1", "Awal", 4,
        "Rendra", "Kiri", "Percaya_Diri",
        "Hahaha! Masih idealis naif kayak dulu ya, Fab? Dunia nyata itu kotor. Hukum itu dibuat penguasa buat nginjek orang-orang polos kayak lu. Kalau lu nggak pinter nyari celah, lu yang bakal digilas.",
        "Filosofi hukum sinis Rendra sebagai benteng pertahanan psikologis."
    ],
    [
        "STR_PRO_09", "Prologue", "CHR-09", "1", "Awal", 5,
        "Fabian", "Kanan", "Fokus",
        "Bukan pinter nyari celah, lu cuma pengecut yang takut hidup tanpa privilese bapak lu. Lu benci bapak lu main judi sama sogokan, tapi lu nikmatin semua kemewahannya. Lu munafik, Ren.",
        "Fabian membongkar disonansi moral Rendra."
    ],
    [
        "STR_PRO_09", "Prologue", "CHR-09", "1", "Awal", 6,
        "Rendra", "Kiri", "Getir",
        "Munafik ya... Memang. Tapi setidaknya gue nggak bohong kalau gue ini bajingan.",
        "Kejujuran pahit Rendra setelah ditinggal sendirian di meja kantin."
    ],

    # --- MIDTERM: RENDRA (Chapter 2) ---
    [
        "STR_CH2_09", "Chapter_Transition", "CHR-09", "2", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Ruang sidang semu Fakultas Hukum yang sunyi setelah jam perkuliahan selesai. Rendra duduk di kursi majelis hakim, menatap layar ponselnya yang bergetar menampilkan panggilan telepon dari ayahnya.",
        "Friksi keluarga pejabat korup vs integritas pribadi Rendra."
    ],
    [
        "STR_CH2_09", "Chapter_Transition", "CHR-09", "2", "Produktif", 2,
        "Rendra", "Kiri", "Marah",
        "Halo, Pa. Rendra udah bilang berkali-kali, nggak usah telepon dekanat atau dewan juri moot court! Rendra bisa susun memori banding sendiri!",
        "Penolakan keras Rendra terhadap intervensi kotor keluarganya."
    ],
    [
        "STR_CH2_09", "Chapter_Transition", "CHR-09", "2", "Tertekan", 3,
        "Rendra", "Kiri", "Tertekan",
        "Apa?! 'Jangan sok bersih'?! Semua mobil dan fasilitas ini emang uang papa, tapi otak yang gue pake di kampus ini punya gue sendiri!",
        "Kemarahan Rendra mendengar cemoohan ayahnya sendiri."
    ],
    [
        "STR_CH2_09", "Chapter_Transition", "CHR-09", "2", "Getir", 4,
        "Rendra", "Kiri", "Getir",
        "Brengsek... Selalu kayak gini. Sampai kapanpun gue nggak bakal pernah bisa lepas dari bayang-bayang kotor bapak gue...",
        "Rasa putus asa Rendra yang mendorongnya mencari pelarian lewat taruhan malam The Court."
    ],

    # --- CRISIS: THE COURT & FABIAN'S CALL (Chapter 3) ---
    [
        "STR_CH3_09", "Chapter_Transition", "CHR-09", "3", "The_Court", 1,
        "Narator", "None", "Biasa",
        "Malam larut di kamar apartemen Rendra. Di atas meja kaca terhampar berkas perkara korupsi pengadaan yang menyeret nama rekan dekat ayahnya. Rendra memegang lima kartu tarot misterius dengan tangan gemetar.",
        "Suasana sidang malam batin The Court."
    ],
    [
        "STR_CH3_09", "Chapter_Transition", "CHR-09", "3", "The_Court", 2,
        "Rendra", "Kiri", "Cemas",
        "Semua bukti tindak pidana ada di tangan gue... Kalau memori banding ini gue bongkar secara objektif, posisi bapak gue bakal terancam. Tapi kalau gue manipulasi celahnya... gue resmi jadi penerus kebusukan dia.",
        "Dilema moral eksistensial terbesar Rendra."
    ],
    [
        "STR_CH3_09", "Chapter_Transition", "CHR-09", "3", "The_Court", 3,
        "Fabian", "Kanan", "Fokus",
        "Ren. Gue denger dari anak-anak peradilan semu, lu megang berkas perkara pengadaan fiktif itu buat sidang besok.",
        "Panggilan telepon tak terduga dari rival lamanya."
    ],
    [
        "STR_CH3_09", "Chapter_Transition", "CHR-09", "3", "The_Court", 4,
        "Rendra", "Kiri", "Sinis",
        "Mau ceramah apa lagi lu, Fab?! Mau bilang gue bakal jual perkara ini kayak tuduhan lu kemarin?! Lu pikir gampang jadi gue?!",
        "Rendra meledak dalam keputusasaannya."
    ],
    [
        "STR_CH3_09", "Chapter_Transition", "CHR-09", "3", "The_Court", 5,
        "Fabian", "Kanan", "Hangat",
        "Nggak. Gue telepon karena gue kenal lu dari SMP, Ren. Lu emang bajingan bermulut pedas, tapi lu bukan kriminal. Jangan biarin rasa benci lu ke bapak lu ngehancurin nurani lu sendiri.",
        "Fabian menjadi cermin nurani yang menyelamatkan jiwa Rendra."
    ],
    [
        "STR_CH3_09", "Chapter_Transition", "CHR-09", "3", "The_Court", 6,
        "Rendra", "Kiri", "Menangis",
        "...Lu selalu bikin gue serba salah, Fab. Kenapa lu nggak biarin gue jadi bajingan seutuhnya aja sih...?",
        "Runtuhnya arogansi Rendra di hadapan kejujuran sahabat lamanya."
    ],

    # --- EPILOGUE: RENDRA (Chapter 4) ---
    [
        "STR_END_01_EPI_CHR09", "Ending_Epilogue", "CHR-09", "4", "END_01", 1,
        "Fabian", "Kanan", "Senang",
        "Gila lu ya, Ren. Berkas memori banding lu kemarin beneran lu bongkar tanpa celah suap. Berani juga lu bikin gerah lingkaran bapak lu.",
        "Apresiasi tulus dari Fabian atas keberanian moral Rendra."
    ],
    [
        "STR_END_01_EPI_CHR09", "Ending_Epilogue", "CHR-09", "4", "END_01", 2,
        "Rendra", "Kiri", "Percaya_Diri",
        "Gue udah balikin kunci mobil sama kartu kredit papa gue, Fab. Mulai hari ini gue resmi ngekos murah dan daftar jadi relawan bantuan hukum gratis buat rakyat kecil.",
        "Penebusan dosa nyata dan pelepasan privilese beracun."
    ],
    [
        "STR_END_01_EPI_CHR09", "Ending_Epilogue", "CHR-09", "4", "END_01", 3,
        "Fabian", "Kanan", "Senang",
        "Hahaha! Mantap, euy! Selamat datang di kehidupan mahasiswa proletar, Tuan Rendra Mahesa. Nanti sore gue traktir mie instan double di warkop depan!",
        "Fabian menyambut kembalinya Rendra dengan tawa hangat."
    ],
    [
        "STR_END_01_EPI_CHR09", "Ending_Epilogue", "CHR-09", "4", "END_01", 4,
        "Rendra", "Kiri", "Senang",
        "Boleh juga. Asal lu yang bayar, gue nggak nolak sama sekali.",
        "Rivalitas lama berubah menjadi persahabatan sejati berlandaskan integritas."
    ],

    # =========================================================================
    # CHR-10 RASHEED (Fakultas Teknik / Robotika & AI, INTP, The Solitary Artisan)
    # =========================================================================
    # --- PROLOGUE: RASHEED & DIVAN (Chapter 1) ---
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Laboratorium Robotika dan Sistem Cerdas. Di atas meja kerja penuh komponen elektronika, seekor anjing robotik berkaki empat melangkah patah-patah menyambut Rasheed. Lampu LED matanya menyala biru terang.",
        "Pengenalan Rasheed, kecintaannya pada teknologi, dan robot anjingnya 'Rascal'."
    ],
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 2,
        "Rasheed", "Kiri", "Hangat",
        "Pintar, Rascal. Algoritma odometri sensor fusion-nya stabil. Lu nggak oleng lagi pas belok di permukaan licin.",
        "Kelembutan langka Rasheed saat berbicara dengan robot pendampingnya."
    ],
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 3,
        "Divan", "Kanan", "Senang",
        "Assalamu'alaikum, Sheed! Bener kan tebakan gue, jam segini lu pasti masih asyik pacaran sama kabel dan obeng.",
        "Divan masuk membawa kotak nasi padang hangat dan senyuman ramah."
    ],
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 4,
        "Rasheed", "Kiri", "Fokus",
        "Wa'alaikumsalam, Kak Divan. Ini namanya Rascal, bukan cuma kabel. Dia agen otonom yang bisa mengenali pola wajah gue.",
        "Rasheed menjelaskan Rascal dengan penuh kebanggaan teknis."
    ],
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 5,
        "Divan", "Kanan", "Hangat",
        "Iya, iya, halo Rascal ganteng! Nih, gue bawain rendang. Komputer lu boleh diisi listrik, tapi perut manusianya kudu diisi nasi, Sheed.",
        "Sifat kebapakan dan mengayomi Divan terhadap Rasheed."
    ],
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 6,
        "Rasheed", "Kiri", "Sedih",
        "Makasih, Kak. Di panti dulu nggak ada yang suka nanya gue udah makan apa belum... Soalnya gue anak paling tua, harus selalu ngurus adik-adik sendiri.",
        "Latar belakang anak panti asuhan yang menyimpan kerinduan kasih sayang keluarga."
    ],
    [
        "STR_PRO_10", "Prologue", "CHR-10", "1", "Awal", 7,
        "Divan", "Kanan", "Hangat",
        "Sekarang ada gue, Sheed. Kampus ini luas, lu nggak sendirian lagi di dunia ini.",
        "Komitmen persahabatan hangat Divan."
    ],

    # --- MIDTERM: RASHEED (Chapter 2) ---
    [
        "STR_CH2_10", "Chapter_Transition", "CHR-10", "2", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Larut malam di kamar kos Rasheed. Layar monitor menampilkan grafik loss fungsi transformer yang berfluktuasi liar. Suara kipas pendingin GPU menderu kencang.",
        "Tekanan beban komputasi dan optimasi model kecerdasan buatan."
    ],
    [
        "STR_CH2_10", "Chapter_Transition", "CHR-10", "2", "Cemas", 2,
        "Rasheed", "Kiri", "Cemas",
        "Kenapa parameter drift risk-nya naik sampai 40%? Prompt embeddings-nya mulai halusinasi... Rascal, jangan jalan dulu, sensor lu bisa nabrak dinding!",
        "Mekanik in-game drift risk dan risiko halusinasi model AI."
    ],
    [
        "STR_CH2_10", "Chapter_Transition", "CHR-10", "2", "Panik", 3,
        "Rasheed", "Kiri", "Panik",
        "Hampir aja driver motor MOSFET-nya korsleting terbakar. Sial... Gue kurang teliti di bagian kalkulasi filter Kalman.",
        "Kepanikan Rasheed melindungi robot buatannya dari kerusakan fatal."
    ],
    [
        "STR_CH2_10", "Chapter_Transition", "CHR-10", "2", "Lelah", 4,
        "Rasheed", "Kiri", "Lelah",
        "Tidur dua jam dulu nggak mungkin... Deadline tugas robotika otonom lusa pagi. Kalau modul ini gagal, Rascal nggak bakal diakui sebagai karya ilmiah yang valid.",
        "Beban pembuktian Rasheed yang menuntut hasil sempurna."
    ],

    # --- CRISIS: CATASTROPHIC CRASH & SUDOKU DEBUGGING (Chapter 3) ---
    [
        "STR_CH3_10", "Chapter_Transition", "CHR-10", "3", "Catastrophic_Crash", 1,
        "Narator", "None", "Biasa",
        "Pukul 03.30 pagi. Asap tipis berbau timah hangus keluar dari motherboard Rascal. Lampu LED matanya mati total. Layar terminal menampilkan tulisan merah berkedip: 'FATAL SYSTEM PANIC - CORE CORRUPTED'.",
        "Kejadian fatal crash yang melumpuhkan sistem robotik Rascal."
    ],
    [
        "STR_CH3_10", "Chapter_Transition", "CHR-10", "3", "Catastrophic_Crash", 2,
        "Rasheed", "Kiri", "Panik",
        "Nggak... Jangan mati! Rascal! Tolong, jangan tinggalin gue...! Tolong...",
        "Trauma kehilangan masa kecil Rasheed terpicu kembali."
    ],
    [
        "STR_CH3_10", "Chapter_Transition", "CHR-10", "3", "Catastrophic_Crash", 3,
        "Rasheed", "Kiri", "Menangis",
        "Gue nggak punya siapa-siapa lagi selain lu... Kenapa semuanya selalu rusak dan ninggalin gue sendirian?!",
        "Keputusasaan mendalam seorang anak yatim piatu."
    ],
    [
        "STR_CH3_10", "Chapter_Transition", "CHR-10", "3", "Catastrophic_Crash", 4,
        "Divan", "Kanan", "Panik",
        "Rasheed! Tenang, tarik napas! Lepas kabel power-nya dulu, jangan dipaksa!",
        "Divan yang mendengar kegaduhan segera datang menolong."
    ],
    [
        "STR_CH3_10", "Chapter_Transition", "CHR-10", "3", "Catastrophic_Crash", 5,
        "Divan", "Kanan", "Hangat",
        "Sistemnya nggak mati, Sheed! Ini proteksi kernel failsafe! Lihat layarnya, matriks Sudoku 6x6 buat re-enkripsi tabel partisi! Gue temenin lu hitung logikanya satu per satu sampai nyala lagi!",
        "Mekanik pemulihan Sudoku 6x6 diintegrasikan secara naratif menyentuh."
    ],
    [
        "STR_CH3_10", "Chapter_Transition", "CHR-10", "3", "Catastrophic_Crash", 6,
        "Rasheed", "Kiri", "Fokus",
        "Baris satu... angka 4 dan 6. Kak Divan, tolong tahan jumper tegangannya... Kita hidupin Rascal lagi bareng-bareng.",
        "Kerja sama yang memulihkan harapan Rasheed."
    ],

    # --- EPILOGUE: RASHEED (Chapter 4) ---
    [
        "STR_END_01_EPI_CHR10", "Ending_Epilogue", "CHR-10", "4", "END_01", 1,
        "Narator", "None", "Biasa",
        "Panggung utama pameran teknologi nasional. Rascal melangkah dengan presisi luar biasa di lintasan rintangan, melakukan manuver otonom tanpa cela di hadapan dewan juri.",
        "Momen pembuktian ilmiah inovasi Rasheed dan Rascal."
    ],
    [
        "STR_END_01_EPI_CHR10", "Ending_Epilogue", "CHR-10", "4", "END_01", 2,
        "Divan", "Kanan", "Senang",
        "Woy, itu adik asuh gue! Rasheed! Keren banget lu, Sheed! Liat tuh para profesor pada geleng-geleng takjub!",
        "Kebanggaan luar biasa seorang mentor dan kakak asuh."
    ],
    [
        "STR_END_01_EPI_CHR10", "Ending_Epilogue", "CHR-10", "4", "END_01", 3,
        "Rasheed", "Kiri", "Hangat",
        "Makasih banyak, Kak Divan... Kalau malam itu Kak Divan nggak ada di kamar kos gue, Rascal mungkin udah jadi rongsokan dan gue udah putus kuliah.",
        "Rasa syukur Rasheed atas kehadiran sahabat sejatinya."
    ],
    [
        "STR_END_01_EPI_CHR10", "Ending_Epilogue", "CHR-10", "4", "END_01", 4,
        "Rasheed", "Kiri", "Bangga",
        "Sekarang gue tahu... robot emang bisa jadi teman, tapi punya keluarga manusia kayak Kak Divan rasanya jauh lebih hidup.",
        "Pertumbuhan emosional Rasheed yang membuka hatinya pada dunia."
    ],

    # =========================================================================
    # CHR-11 NINDYA (FTSP / Arsitektur, ESTJ, The Iron Architect)
    # =========================================================================
    # --- PROLOGUE: NINDYA (Chapter 1) ---
    [
        "STR_PRO_11", "Prologue", "CHR-11", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Ruang studio arsitektur lantai empat yang dipenuhi meja gambar A0 dan serbuk kayu balsa. Nindya berdiri tegak menggoreskan rapido di atas kertas kalkir dengan presisi milimeter.",
        "Pengenalan Nindya yang berdisiplin baja dan lingkungan studio arsitektur."
    ],
    [
        "STR_PRO_11", "Prologue", "CHR-11", "1", "Awal", 2,
        "Nindya", "Kiri", "Fokus",
        "Kemiringan atap 30 derajat... Bukaan ventilasi silang harus sejajar arah angin muson barat. Sedikit aja meleset, beban termal bangunannya gagal.",
        "Keahlian analitis dan ketelitian Nindya terhadap sains bangunan."
    ],
    [
        "STR_PRO_11", "Prologue", "CHR-11", "1", "Awal", 3,
        "Teman Studio", "Kanan", "Biasa",
        "Nin, gila lu rapi banget! Dari subuh udah nongkrong di studio aja, nggak sarapan dulu ke kantin?",
        "Kekaguman teman sekelas terhadap etos kerja insan studio Nindya."
    ],
    [
        "STR_PRO_11", "Prologue", "CHR-11", "1", "Awal", 4,
        "Nindya", "Kiri", "Biasa",
        "Sarapan bisa nanti pas jam istirahat. Format asistensi dosen nggak ada toleransi buat gambar kasar. Gue nggak mau dibilang anak manja yang cuma numpang nama keluarga.",
        "Motivasi defensif Nindya untuk membuktikan kapasitas dirinya."
    ],
    [
        "STR_PRO_11", "Prologue", "CHR-11", "1", "Awal", 5,
        "Teman Studio", "Kanan", "Senang",
        "Wah iya sih, denger-denger sekeluarga lu ilmuwan STEM hebat semua ya? Enak banget pasti dapet bimbingan tiap hari di rumah.",
        "Asumsi luar yang tidak memahami tekanan batin Nindya."
    ],
    [
        "STR_PRO_11", "Prologue", "CHR-11", "1", "Awal", 6,
        "Nindya", "Kiri", "Marah",
        "Nggak ada yang enak. Bagi keluarga gue, arsitektur cuma seni gambar dekorasi main-main. Dan gue bakal buktiin kalau pandangan mereka salah besar.",
        "Tekad membara Nindya mematahkan stigma keluarganya."
    ],

    # --- MIDTERM: NINDYA & ASISTENSI DOSEN (Chapter 2) ---
    [
        "STR_CH2_11", "Chapter_Transition", "CHR-11", "2", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Suasana tegang di meja asistensi dosen pengampu studio. Dosen menatap lembaran kalkir denah dan potongan bentang lebar yang diajukan Nindya dengan spidol merah di tangannya.",
        "Mekanik meja asistensi dosen (ACC dinamis vs coret merah)."
    ],
    [
        "STR_CH2_11", "Chapter_Transition", "CHR-11", "2", "Produktif", 2,
        "Dosen Pengampu", "Kanan", "Fokus",
        "Nindya. Konsep fasad kamu menarik. Tapi lihat struktur transfer truss di lantai tiga ini. Perhitungan momen lenturnya terlalu optimis. Kalau ada gempa, sambungan ini patah.",
        "Kritik teknis dosen terhadap kelemahan struktural."
    ],
    [
        "STR_CH2_11", "Chapter_Transition", "CHR-11", "2", "Cemas", 3,
        "Nindya", "Kiri", "Cemas",
        "Tapi Pak, saya sudah menggunakan modul baja ganda dengan pengaku bracing diagonal sesuai literatur terbaru—",
        "Nindya mencoba mempertahankan argumen desainnya."
    ],
    [
        "STR_CH2_11", "Chapter_Transition", "CHR-11", "2", "Tertekan", 4,
        "Dosen Pengampu", "Kanan", "Biasa",
        "Teori di atas kertas jangan didebat kalau pemahaman beban materialnya masih belum matang. Gambar ulang potongan A-A dan hitung ulang sambungannya sebelum asistensi lusa.",
        "Goresan coret merah spidol dosen yang memangkas progres pengerjaan."
    ],
    [
        "STR_CH2_11", "Chapter_Transition", "CHR-11", "2", "Pasrah", 5,
        "Nindya", "Kiri", "Pasrah",
        "Baik, Pak... Terima kasih atas masukannya. Saya revisi total.",
        "Rasa terpukul mendalam Nindya yang harus menahan egonya."
    ],

    # --- CRISIS: TANGISAN DI DEPAN NIRMALA (Chapter 3) ---
    [
        "STR_CH3_11", "Chapter_Transition", "CHR-11", "3", "Studio_Crisis", 1,
        "Narator", "None", "Biasa",
        "Tengah malam di selasar Fakultas Ilmu Budaya yang hening. Nindya duduk di lantai tegel beralaskan tabung gambar kalkir yang penyok, mengubur wajahnya di antara kedua tangannya. Pundaknya terguncang hebat.",
        "Titik nadir kerapuhan Nindya di luar studio."
    ],
    [
        "STR_CH3_11", "Chapter_Transition", "CHR-11", "3", "Studio_Crisis", 2,
        "Nirmala", "Kanan", "Cemas",
        "Nindya...? Kenapa duduk di lantai dingin begini malam-malam?",
        "Nirmala yang baru pulang dari ruang baca sastra menemukan Nindya."
    ],
    [
        "STR_CH3_11", "Chapter_Transition", "CHR-11", "3", "Studio_Crisis", 3,
        "Nindya", "Kiri", "Menangis",
        "Nir... Nirmala... Gambar gue dicoret merah semua sama dosen... Tadi sore mama telepon dari Jerman nanya kapan gue lulus biar bisa lanjut S2 fisika kayak kakak gue...",
        "Pengakuan runtuhnya pertahanan diri Nindya."
    ],
    [
        "STR_CH3_11", "Chapter_Transition", "CHR-11", "3", "Studio_Crisis", 4,
        "Nindya", "Kiri", "Terpukul",
        "Gue benci, Nir! Mereka nggak pernah peduli sama mimpi gue! Gue capek harus selalu kelihatan hebat dan sempurna di depan semua orang!",
        "Luka batin terdalam akibat ekspektasi keluarga yang mencekik."
    ],
    [
        "STR_CH3_11", "Chapter_Transition", "CHR-11", "3", "Studio_Crisis", 5,
        "Nirmala", "Kanan", "Hangat",
        "Rumah yang kamu gambar itu indah banget, Nindya. Aku pernah liat sketsanya. Itu bukan sekadar hitungan beton, tapi tempat orang merasa aman dan pulang. Jangan biarkan ekspektasi orang lain merobohkan fondasi hati kamu.",
        "Kata-kata puitis Nirmala yang menyentuh esensi sejati arsitektur."
    ],
    [
        "STR_CH3_11", "Chapter_Transition", "CHR-11", "3", "Studio_Crisis", 6,
        "Nindya", "Kiri", "Sedih",
        "...Makasih, Nir. Cuma lu yang bisa bikin gue ngerasa kalau pilihan gue ini ada artinya.",
        "Kehangatan persahabatan yang memulihkan semangat Nindya."
    ],

    # --- EPILOGUE: NINDYA (Chapter 4) ---
    [
        "STR_END_01_EPI_CHR11", "Ending_Epilogue", "CHR-11", "4", "END_01", 1,
        "Narator", "None", "Biasa",
        "Galeri utama pameran karya arsitektur. Maket raksasa skala 1:100 karya Nindya—Revitalisasi Kawasan Heritage Waterfront—menjadi pusat decak kagum para praktisi dan dosen penguji.",
        "Puncak apresiasi akademik atas mahakarya Nindya."
    ],
    [
        "STR_END_01_EPI_CHR11", "Ending_Epilogue", "CHR-11", "4", "END_01", 2,
        "Nirmala", "Kanan", "Senang",
        "Liat kan, Nindya? Karya kamu punya jiwa yang menyentuh semua orang yang memandangnya. Selamat atas gelar sarjana arsitekturnya!",
        "Ucapan bangga sahabat terdekat."
    ],
    [
        "STR_END_01_EPI_CHR11", "Ending_Epilogue", "CHR-11", "4", "END_01", 3,
        "Nindya", "Kiri", "Bangga",
        "Iya, Nir... Dan tadi papa sama mama kirim karangan bunga besar. Papa bilang di telepon, beliau bangga melihat arsitek tangguh di keluarga kami.",
        "Pengakuan yang akhirnya didapatkan dari keluarga tercinta."
    ],
    [
        "STR_END_01_EPI_CHR11", "Ending_Epilogue", "CHR-11", "4", "END_01", 4,
        "Nindya", "Kiri", "Hangat",
        "Mulai sekarang, gue bakal bangun ruang-ruang yang ramah buat jiwa manusia, bukan cuma sekadar angka kekuatan beton.",
        "Kedewasaan visi profesional Nindya."
    ],

    # =========================================================================
    # CHR-12 PIA (FMIPA / Kimia Murni, ENFP, The Radiant Sunshine)
    # =========================================================================
    # --- PROLOGUE: PIA & SHEVA (Chapter 1) ---
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 1,
        "Narator", "None", "Biasa",
        "Pagi yang cerah di depan pelataran gedung FMIPA. Pia melangkah riang menenteng tas jinjing berisi tabung reaksi kaca dan kotak bekal beruang lucu. Celyn berjalan di sampingnya.",
        "Pengenalan karakter Pia yang memancarkan keceriaan."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 2,
        "Pia", "Kiri", "Senang",
        "Cel, liat deh! Hari ini aku bikin resep reagen baru buat praktikum kimia organik, warnanya bisa berubah dari kuning ke ungu lavender kayak palet warna poster lu!",
        "Antusiasme Pia menghubungkan kimia dan seni visual Celyn."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 3,
        "Celyn", "Kanan", "Senang",
        "Hahaha! Lucu banget, Pia! Tapi hati-hati ya, jangan sampai meledak lagi kayak waktu di lab kimia dasar semester kemarin.",
        "Celyn menggoda kebiasaan heboh Pia di lab."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 4,
        "Sheva", "Kanan", "Biasa",
        "...Permisi, mau lewat.",
        "Sheva keluar dari gedung laboratorium komputasi dengan gaya khas dingin introvert."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 5,
        "Pia", "Kiri", "Malu",
        "Eh! Sheva! Kebetulan banget ketemu di sini! Nih, aku bawain roti bakar cokelat keju spesial buat kamu!",
        "Pia yang langsung salah tingkah dan merona merah begitu melihat Sheva."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 6,
        "Sheva", "Kanan", "Biasa",
        "Buat gue? Kenapa? Gue nggak pesen apa-apa.",
        "Kepolosan kaku dan hemat bicara khas Sheva."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 7,
        "Pia", "Kiri", "Senang",
        "Ya ampun, Sheva, kan kita satu fakultas! Lagian semalem aku liat lampu lab komputasi nyala terus, kamu pasti belum sarapan kan? Ambil ya, pleaseee!",
        "Kebaikan tulus Pia yang tak pantang menyerah."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 8,
        "Sheva", "Kanan", "Malu",
        "...Makasih. Gue makan di lab.",
        "Sheva menerima dengan canggung dan sedikit salah tingkah."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 9,
        "Celyn", "Kanan", "Senang",
        "Ciyeee Pia! Tatapannya nggak bisa lepas ya dari cowok kulkas sepuluh pintu itu!",
        "Godaan sahabat yang melihat bibit asmara kampus."
    ],
    [
        "STR_PRO_12", "Prologue", "CHR-12", "1", "Awal", 10,
        "Pia", "Kiri", "Malu",
        "Ihh, Celyn apaan sih! Dia itu nggak dingin tahu, cuma... hemat energi bicara aja! Lucu banget kan!",
        "Pembelaan manis Pia terhadap sosok Sheva."
    ],

    # --- MIDTERM: PIA (Chapter 2) ---
    [
        "STR_CH2_12", "Chapter_Transition", "CHR-12", "2", "Produktif", 1,
        "Narator", "None", "Biasa",
        "Sore hari di ruang laboratorium kimia analitik. Pia sedang memanaskan larutan di atas bunsen sambil mencatat perubahan warna endapan di jurnal praktikumnya.",
        "Suasana praktikum laboratorium kimia Pia."
    ],
    [
        "STR_CH2_12", "Chapter_Transition", "CHR-12", "2", "Cemas", 2,
        "Pia", "Kiri", "Cemas",
        "Tambah tetesan asam kuat dua mililiter... terus stabilkan pakai basa penstabil... Kok warnanya malah jadi keruh pekat ya?",
        "Eksperimen stoikiometri yang mulai tidak stabil."
    ],
    [
        "STR_CH2_12", "Chapter_Transition", "CHR-12", "2", "Kaget", 3,
        "Pia", "Kiri", "Kaget",
        "WAAAH! Asapnya keluar banyak banget! Tolong kran gasnya ditutup!",
        "Kehebohan khas Pia saat tabung reaksi meletupkan uap jingga."
    ],
    [
        "STR_CH2_12", "Chapter_Transition", "CHR-12", "2", "Sedih", 4,
        "Pia", "Kiri", "Sedih",
        "Huwaaa... Ceroboh banget sih aku. Untung nggak pecah labunya. Nanti kalau Sheva liat muka cemong kena jelaga gini bisa diketawain abis-abisan...",
        "Kekhawatiran lucu Pia memikirkan citranya di mata Sheva."
    ],

    # --- CRISIS: OBROLAN JUJUR DI HUJAN BERSAMA SHEVA (Chapter 3) ---
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 1,
        "Narator", "None", "Biasa",
        "Pukul 20.30 malam. Hujan rintik-rintik membasahi lobi gedung FMIPA yang sudah sepi. Pia duduk di anak tangga sendirian menatap layar laptopnya yang penuh coretan revisi laporan stoikiometri.",
        "Momen sunyi dan reflektif Pia di pelataran kampus malam."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 2,
        "Sheva", "Kanan", "Biasa",
        "Belum pulang?",
        "Sheva muncul membawa payung hitam, berhenti tepat di depan Pia."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 3,
        "Pia", "Kiri", "Kaget",
        "Sheva...? Kok belum balik kosan?",
        "Pia terkejut melihat Sheva yang biasanya langsung pulang."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 4,
        "Sheva", "Kanan", "Biasa",
        "Server komputasi baru selesai compiling. Lu ngapain bengong di tangga basah? Nanti masuk angin.",
        "Perhatian terselubung khas Sheva."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 5,
        "Pia", "Kiri", "Sedih",
        "Laporan praktikum aku disuruh rombak total sama dosen... Terus tadi larutan reagen aku gagal bereaksi. Kayaknya aku emang nggak sepinter kamu atau kakak-kakak aku ya, Shev...",
        "Pengungkapan rasa minder dan kerentanan Pia."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 6,
        "Sheva", "Kanan", "Fokus",
        "Kakak lu bukan lu. Di lab, gue sering denger anak-anak ngomongin lu.",
        "Sheva melipat payung dan duduk di anak tangga bawah Pia."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 7,
        "Pia", "Kiri", "Getir",
        "Pasti ngomongin aku yang berisik sama ceroboh ya...?",
        "Tebakan pesimis Pia."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 8,
        "Sheva", "Kanan", "Hangat",
        "Nggak. Mereka bilang... kalau ada Pia di lab, suasana praktikum yang bikin stres jadi kerasa ringan dan seru. Lu punya energi yang orang lain nggak punya.",
        "Pengakuan jujur dari Sheva yang sangat menghangatkan hati."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 9,
        "Pia", "Kiri", "Malu",
        "Sheva... Kamu beneran mikir kayak gitu tentang aku...?",
        "Jantung Pia berdebar kencang mendengar ucapan Sheva."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 10,
        "Sheva", "Kanan", "Malu",
        "Fakta empiris. Nggak usah drama. Nih, payungnya pake berdua, gue anterin sampai gerbang depan kosan.",
        "Sikap protektif manis Sheva yang menenangkan kecemasan Pia."
    ],
    [
        "STR_CH3_12", "Chapter_Transition", "CHR-12", "3", "Lab_Crisis", 11,
        "Pia", "Kiri", "Senang",
        "Hehehe... Siap, Kapten Sheva! Makasih banyak ya!",
        "Keceriaan Pia kembali mekar sepenuhnya."
    ],

    # --- EPILOGUE: PIA (Chapter 4) ---
    [
        "STR_END_01_EPI_CHR12", "Ending_Epilogue", "CHR-12", "4", "END_01", 1,
        "Narator", "None", "Biasa",
        "Sinar matahari sore menyinari lobi FMIPA dengan pendar keemasan. Pia memegang buket bunga mawar kuning dan map kelulusan sarjana kimianya dengan senyum lebar penuh sukacita.",
        "Suasana wisuda dan perayaan kelulusan Pia."
    ],
    [
        "STR_END_01_EPI_CHR12", "Ending_Epilogue", "CHR-12", "4", "END_01", 2,
        "Celyn", "Kanan", "Senang",
        "Selamat Sarjana Kimia, Pia kesayangan kita semua! Nih kado spesial buket bunga estetik dari gue!",
        "Ucapan selamat dari sahabat tersayang."
    ],
    [
        "STR_END_01_EPI_CHR12", "Ending_Epilogue", "CHR-12", "4", "END_01", 3,
        "Sheva", "Kanan", "Malu",
        "...Nih. Hadiah kelulusan. Katanya lu suka molekul yang stabil.",
        "Sheva menyerahkan miniatur akrilik gantungan kunci cetakan 3D lab."
    ],
    [
        "STR_END_01_EPI_CHR12", "Ending_Epilogue", "CHR-12", "4", "END_01", 4,
        "Pia", "Kiri", "Senang",
        "Aaaaak! Sheva! Ini lucu banget! Kamu bikin sendiri molekul kafein ini buat aku?!",
        "Ekspresi bahagia Pia yang meluap-luap."
    ],
    [
        "STR_END_01_EPI_CHR12", "Ending_Epilogue", "CHR-12", "4", "END_01", 5,
        "Pia", "Kiri", "Senang",
        "Pokoknya mulai hari ini, molekul kita udah resmi terikat ikatan kovalen permanen ya, Sheva! Nggak boleh lepas!",
        "Pernyataan perasaan ceria khas Pia."
    ],
    [
        "STR_END_01_EPI_CHR12", "Ending_Epilogue", "CHR-12", "4", "END_01", 6,
        "Sheva", "Kanan", "Hangat",
        "...Terserah lu dah, Pia. Asal lu bahagia.",
        "Senyum tulus Sheva yang mengonfirmasi rasa sayangnya."
    ]
]

# 2. DATA FOR 02B_PILIH_KARAKTER_EXPERT.csv
pilih_rows = [
    [
        "No", "Modul / Layar", "ID / Kode Elemen", "Nama Elemen / Lokasi Tampilan",
        "Konteks & Kapan Ditampilkan", "Teks In-Game Asli (Saat Ini)",
        "Usulan Revisi Copywriter", "Status Revisi", "Catatan & Tone of Voice"
    ],
    # --- HEADER MODUL ---
    [
        "1.0", "Pilih Karakter Expert", "PG02B-HEADER-TITLE", "Header Layar Expert",
        "Bagian atas layar setup expert", "PILIH KARAKTER TANTANGAN (MODE EXPERT)",
        "", "Tetap (Sesuai Asli)", "Bahasa mahasiswa komunikatif & ramah non-gamer"
    ],
    [
        "2.0", "Pilih Karakter Expert", "PG02B-HEADER-SUB", "Subtitle Header Expert",
        "Di bawah judul halaman", "Tingkat Kesulitan Tinggi · Narasi Mendalam & Mekanik Unik",
        "", "Tetap (Sesuai Asli)", "Penjelas mode bermain mendalam"
    ],
    # --- CHR-07 BHUMI ---
    [
        "3.0", "Profil Karakter", "CHR-07-NAME", "Nama Karakter (CHR-07)",
        "Kartu KTM & Berkas Dossier", "Bhumi", "", "Tetap (Sesuai Asli)", "Nama karakter resmi"
    ],
    [
        "4.0", "Profil Karakter", "CHR-07-MBTI", "Tipe MBTI (CHR-07)",
        "Badge kepribadian", "INFJ", "", "Tetap (Sesuai Asli)", "Tipe kepribadian psikologis"
    ],
    [
        "5.0", "Profil Karakter", "CHR-07-FACULTY", "Fakultas (CHR-07)",
        "Identitas fakultas", "Fakultas Psikologi", "", "Tetap (Sesuai Asli)", "Identitas akademik resmi"
    ],
    [
        "6.0", "Profil Karakter", "CHR-07-MAJOR", "Jurusan (CHR-07)",
        "Identitas program studi", "Psikologi", "", "Tetap (Sesuai Asli)", "Identitas prodi"
    ],
    [
        "7.0", "Profil Karakter", "CHR-07-SKS", "Beban SKS (CHR-07)",
        "Total beban perkuliahan", "22 SKS", "", "Tetap (Sesuai Asli)", "Beban SKS total"
    ],
    [
        "8.0", "Profil Karakter", "CHR-07-DESC", "Biografi Karakter (CHR-07)",
        "Dossier deskripsi latar belakang",
        "Mahasiswa psikologi peka yang menelan luka masa lalunya sendiri demi selalu terlihat tenang. Memaksa dirinya terus beradaptasi dalam tekanan apa pun lewat kartu eksklusif 'Membumilah', namun rentan mengalami krisis mental (Overwhelmed) jika terus mematikan emosinya sendiri. Sahabat karib Raden.",
        "", "Tetap (Sesuai Asli)", "Biografi mendalam & ramah non-gamer"
    ],
    [
        "9.0", "Profil Karakter", "CHR-07-TRAIT-NAME", "Nama Trait Unik (CHR-07)",
        "Judul trait mahasiswa", "Adaptive Mind & Energize", "", "Tetap (Sesuai Asli)", "Trait resmi"
    ],
    [
        "10.0", "Profil Karakter", "CHR-07-TRAIT-POS", "Trait Positif (CHR-07)",
        "Keunggulan pasif karakter",
        "Kartu eksklusif 'Membumilah' (0⚡) selalu ditarik sebagai kartu ekstra ke-4 tiap babak (1x pakai per hari) untuk mengubah Stres menjadi Energi atau Joy. Energi ekstra disimpan permanen tanpa batas di Tabungan Energi Cadangan.",
        "", "Tetap (Sesuai Asli)", "Efek mekanik positif"
    ],
    [
        "11.0", "Profil Karakter", "CHR-07-TRAIT-NEG", "Trait Negatif (CHR-07)",
        "Hambatan / pantangan karakter",
        "Setiap pemakaian 'Membumilah' memberi 1-5 tumpukan Beban Batin (+0.75% peluang pemicu krisis). Jika terpicu, Bhumi mengalami kondisi Overwhelmed selama 2 hari: stres terkunci minimal 6, energi terkunci maksimal 4, serta progres dan pemahaman dipotong -50%.",
        "", "Tetap (Sesuai Asli)", "Efek penalti risiko tinggi"
    ],
    [
        "12.0", "Profil Karakter", "CHR-07-TA-SPAWN", "Jadwal Skripsi (CHR-07)",
        "Waktu turunnya Tugas Akhir", "Transisi Midterm - Peak (Cycle 8 - 9)", "", "Tetap (Sesuai Asli)", "Jadwal spawn TA"
    ],
    [
        "13.0", "Profil Karakter", "CHR-07-VITALS", "Vitalitas Awal (CHR-07)",
        "Stat awal semester", "Energi: 8/10, Joy: 5/10, Stres: 3/10", "", "Tetap (Sesuai Asli)", "Vitalitas awal"
    ],

    # --- CHR-08 MAHIKA ---
    [
        "14.0", "Profil Karakter", "CHR-08-NAME", "Nama Karakter (CHR-08)",
        "Kartu KTM & Berkas Dossier", "Mahika", "", "Tetap (Sesuai Asli)", "Nama karakter resmi"
    ],
    [
        "15.0", "Profil Karakter", "CHR-08-MBTI", "Tipe MBTI (CHR-08)",
        "Badge kepribadian", "ISTP", "", "Tetap (Sesuai Asli)", "Tipe kepribadian psikologis"
    ],
    [
        "16.0", "Profil Karakter", "CHR-08-FACULTY", "Fakultas (CHR-08)",
        "Identitas fakultas", "Fakultas Kedokteran", "", "Tetap (Sesuai Asli)", "Identitas akademik resmi"
    ],
    [
        "17.0", "Profil Karakter", "CHR-08-MAJOR", "Jurusan (CHR-08)",
        "Identitas program studi", "Pendidikan Dokter", "", "Tetap (Sesuai Asli)", "Identitas prodi"
    ],
    [
        "18.0", "Profil Karakter", "CHR-08-SKS", "Beban SKS (CHR-08)",
        "Total beban perkuliahan", "24 SKS", "", "Tetap (Sesuai Asli)", "Beban SKS total"
    ],
    [
        "19.0", "Profil Karakter", "CHR-08-DESC", "Biografi Karakter (CHR-08)",
        "Dossier deskripsi latar belakang",
        "Mahasiswi kedokteran berdaya tahan baja yang bertekad menyembuhkan sesama meski tubuh fisiknya lemah dan mentalnya rentan sejak kecil. Sangat cepat belajar dan tangguh melibas tugas-tugas medis berjenjang, namun memiliki batas biologis mutlak yang dapat memicu serangan panik kritis (Code Blue). Sahabat dekat Nirmala dan Raden.",
        "", "Tetap (Sesuai Asli)", "Biografi mendalam & ramah non-gamer"
    ],
    [
        "20.0", "Profil Karakter", "CHR-08-TRAIT-NAME", "Nama Trait Unik (CHR-08)",
        "Judul trait mahasiswa", "Quick Learner & Triage", "", "Tetap (Sesuai Asli)", "Trait resmi"
    ],
    [
        "21.0", "Profil Karakter", "CHR-08-TRAIT-POS", "Trait Positif (CHR-08)",
        "Keunggulan pasif karakter",
        "Bonus Progres pengerjaan melonjak semakin mendekati tenggat waktu (Triage: +15%, +30%, +45%). Tiap 1 tugas tuntas memberi bonus permanen +3% Pemahaman dan +4% Progres. Pemulihan Energi istirahat naik +50% saat tidak memiliki tumpukan Kritis.",
        "", "Tetap (Sesuai Asli)", "Efek mekanik positif"
    ],
    [
        "22.0", "Profil Karakter", "CHR-08-TRAIT-NEG", "Trait Negatif (CHR-08)",
        "Hambatan / pantangan karakter",
        "Dilarang keras memakai Aturan 85% (Kumpul Nekat). Tiap babak dengan Stres 10 memberi 1 tumpukan Kritis. Saat mencapai 5 tumpukan, otomatis memicu fase darurat Code Blue (hanya bisa dipulihkan lewat peluang 50% kartu eksklusif 'Revival').",
        "", "Tetap (Sesuai Asli)", "Efek penalti risiko tinggi"
    ],
    [
        "23.0", "Profil Karakter", "CHR-08-TA-SPAWN", "Jadwal Skripsi (CHR-08)",
        "Waktu turunnya Tugas Akhir", "Chapter 3: Peak (Cycle 9 - 16) [Ujian Keterampilan Klinis OSCE Nasional Tunggal]", "", "Tetap (Sesuai Asli)", "Jadwal spawn TA"
    ],
    [
        "24.0", "Profil Karakter", "CHR-08-VITALS", "Vitalitas Awal (CHR-08)",
        "Stat awal semester", "Energi: 10/10, Joy: 4/10, Stres: 2/10", "", "Tetap (Sesuai Asli)", "Vitalitas awal"
    ],

    # --- CHR-09 RENDRA ---
    [
        "25.0", "Profil Karakter", "CHR-09-NAME", "Nama Karakter (CHR-09)",
        "Kartu KTM & Berkas Dossier", "Rendra", "", "Tetap (Sesuai Asli)", "Nama karakter resmi"
    ],
    [
        "26.0", "Profil Karakter", "CHR-09-MBTI", "Tipe MBTI (CHR-09)",
        "Badge kepribadian", "ENTP", "", "Tetap (Sesuai Asli)", "Tipe kepribadian psikologis"
    ],
    [
        "27.0", "Profil Karakter", "CHR-09-FACULTY", "Fakultas (CHR-09)",
        "Identitas fakultas", "Fakultas Hukum", "", "Tetap (Sesuai Asli)", "Identitas akademik resmi"
    ],
    [
        "28.0", "Profil Karakter", "CHR-09-MAJOR", "Jurusan (CHR-09)",
        "Identitas program studi", "Ilmu Hukum", "", "Tetap (Sesuai Asli)", "Identitas prodi"
    ],
    [
        "29.0", "Profil Karakter", "CHR-09-SKS", "Beban SKS (CHR-09)",
        "Total beban perkuliahan", "21 SKS", "", "Tetap (Sesuai Asli)", "Beban SKS total"
    ],
    [
        "30.0", "Profil Karakter", "CHR-09-DESC", "Biografi Karakter (CHR-09)",
        "Dossier deskripsi latar belakang",
        "Mahasiswa hukum berotak encer yang muak melihat kebusukan ayahnya sebagai pejabat korup, namun kesulitan melepaskan diri dari privilese kotor tersebut. Menyalurkan kegelisahan batinnya lewat taruhan berisiko tinggi di babak malam. Rival bebuyutan Fabian sejak bangku SMP.",
        "", "Tetap (Sesuai Asli)", "Biografi mendalam & ramah non-gamer"
    ],
    [
        "31.0", "Profil Karakter", "CHR-09-TRAIT-NAME", "Nama Trait Unik (CHR-09)",
        "Judul trait mahasiswa", "The Joker & The Court", "", "Tetap (Sesuai Asli)", "Trait resmi"
    ],
    [
        "32.0", "Profil Karakter", "CHR-09-TRAIT-POS", "Trait Positif (CHR-09)",
        "Keunggulan pasif karakter",
        "Kapasitas Poin Pemahaman meluas hingga 200 poin per mata kuliah. Memulai dengan kartu penyamar 'The Devil Himself' (0⚡). Tiap kartu teknik reguler menambah peluang memicu babak sidang malam 'The Court' (7 varian tarot) yang berhadiah buff dahsyat Carpe Diem (energi tak terbatas 1 hari penuh).",
        "", "Tetap (Sesuai Asli)", "Efek mekanik positif"
    ],
    [
        "33.0", "Profil Karakter", "CHR-09-TRAIT-NEG", "Trait Negatif (CHR-09)",
        "Hambatan / pantangan karakter",
        "Gagal dalam taruhan kartu The Devil atau sidang malam The Court memberikan hukuman debuff berat Judgement: energi langsung drop ke 0 di pagi hari, regenerasi dipotong -50%, dan kenaikan stres berlipat ganda 2x sepanjang hari berikutnya.",
        "", "Tetap (Sesuai Asli)", "Efek penalti risiko tinggi"
    ],
    [
        "34.0", "Profil Karakter", "CHR-09-TA-SPAWN", "Jadwal Skripsi (CHR-09)",
        "Waktu turunnya Tugas Akhir", "Chapter 2: Midterm (Cycle 5 - 8)", "", "Tetap (Sesuai Asli)", "Jadwal spawn TA"
    ],
    [
        "35.0", "Profil Karakter", "CHR-09-VITALS", "Vitalitas Awal (CHR-09)",
        "Stat awal semester", "Energi: 9/10, Joy: 6/10, Stres: 1/10", "", "Tetap (Sesuai Asli)", "Vitalitas awal"
    ],

    # --- CHR-10 RASHEED ---
    [
        "36.0", "Profil Karakter", "CHR-10-NAME", "Nama Karakter (CHR-10)",
        "Kartu KTM & Berkas Dossier", "Rasheed", "", "Tetap (Sesuai Asli)", "Nama karakter resmi"
    ],
    [
        "37.0", "Profil Karakter", "CHR-10-MBTI", "Tipe MBTI (CHR-10)",
        "Badge kepribadian", "INTP", "", "Tetap (Sesuai Asli)", "Tipe kepribadian psikologis"
    ],
    [
        "38.0", "Profil Karakter", "CHR-10-FACULTY", "Fakultas (CHR-10)",
        "Identitas fakultas", "Fakultas Teknik", "", "Tetap (Sesuai Asli)", "Identitas akademik resmi"
    ],
    [
        "39.0", "Profil Karakter", "CHR-10-MAJOR", "Jurusan (CHR-10)",
        "Identitas program studi", "Rekayasa Robotika & Kecerdasan Buatan", "", "Tetap (Sesuai Asli)", "Identitas prodi"
    ],
    [
        "40.0", "Profil Karakter", "CHR-10-SKS", "Beban SKS (CHR-10)",
        "Total beban perkuliahan", "24 SKS", "", "Tetap (Sesuai Asli)", "Beban SKS total"
    ],
    [
        "41.0", "Profil Karakter", "CHR-10-DESC", "Biografi Karakter (CHR-10)",
        "Dossier deskripsi latar belakang",
        "Mahasiswa robotika yatim piatu yang menyalurkan rasa kesepiannya dengan merakit anjing robot cerdas pendamping bernama 'Rascal'. Mengandalkan slot pengerjaan ganda (manual dan bantuan agen AI otonom) di meja belajarnya. Sahabat dekat Divan yang selalu mengayominya.",
        "", "Tetap (Sesuai Asli)", "Biografi mendalam & ramah non-gamer"
    ],
    [
        "42.0", "Profil Karakter", "CHR-10-TRAIT-NAME", "Nama Trait Unik (CHR-10)",
        "Judul trait mahasiswa", "Autonomous Sub-Agent & Crash Debugging", "", "Tetap (Sesuai Asli)", "Trait resmi"
    ],
    [
        "43.0", "Profil Karakter", "CHR-10-TRAIT-POS", "Trait Positif (CHR-10)",
        "Keunggulan pasif karakter",
        "Slot pengerjaan ganda di meja: tugas berbasis komputasi [AI] dikerjakan otomatis oleh agen bot di latar belakang (+8 s.d. +15 Progres tiap babak tanpa memotong energi). Kebal terhadap gangguan event luar kampus berkat kluster server lokal di kosnya.",
        "", "Tetap (Sesuai Asli)", "Efek mekanik positif"
    ],
    [
        "44.0", "Profil Karakter", "CHR-10-TRAIT-NEG", "Trait Negatif (CHR-10)",
        "Hambatan / pantangan karakter",
        "Setiap babak bot AI bekerja meningkatkan risiko halusinasi dan kerusakan fatal (Catastrophic Crash). Memperbaiki crash sistem mewajibkan penyelesaian 1 papan puzzle Sudoku 6x6 dan mengorbankan 1 hari penuh (otomatis bolos kuliah aktif).",
        "", "Tetap (Sesuai Asli)", "Efek penalti risiko tinggi"
    ],
    [
        "45.0", "Profil Karakter", "CHR-10-TA-SPAWN", "Jadwal Skripsi (CHR-10)",
        "Waktu turunnya Tugas Akhir", "Chapter 2: Midterm (Cycle 5 - 8)", "", "Tetap (Sesuai Asli)", "Jadwal spawn TA"
    ],
    [
        "46.0", "Profil Karakter", "CHR-10-VITALS", "Vitalitas Awal (CHR-10)",
        "Stat awal semester", "Energi: 9/10, Joy: 4/10, Stres: 2/10", "", "Tetap (Sesuai Asli)", "Vitalitas awal"
    ],

    # --- CHR-11 NINDYA ---
    [
        "47.0", "Profil Karakter", "CHR-11-NAME", "Nama Karakter (CHR-11)",
        "Kartu KTM & Berkas Dossier", "Nindya", "", "Tetap (Sesuai Asli)", "Nama karakter resmi"
    ],
    [
        "48.0", "Profil Karakter", "CHR-11-MBTI", "Tipe MBTI (CHR-11)",
        "Badge kepribadian", "ESTJ", "", "Tetap (Sesuai Asli)", "Tipe kepribadian psikologis"
    ],
    [
        "49.0", "Profil Karakter", "CHR-11-FACULTY", "Fakultas (CHR-11)",
        "Identitas fakultas", "Fakultas Teknik Sipil dan Perencanaan", "", "Tetap (Sesuai Asli)", "Identitas akademik resmi"
    ],
    [
        "50.0", "Profil Karakter", "CHR-11-MAJOR", "Jurusan (CHR-11)",
        "Identitas program studi", "Arsitektur", "", "Tetap (Sesuai Asli)", "Identitas prodi"
    ],
    [
        "51.0", "Profil Karakter", "CHR-11-SKS", "Beban SKS (CHR-11)",
        "Total beban perkuliahan", "23 SKS", "", "Tetap (Sesuai Asli)", "Beban SKS total"
    ],
    [
        "52.0", "Profil Karakter", "CHR-11-DESC", "Biografi Karakter (CHR-11)",
        "Dossier deskripsi latar belakang",
        "Mahasiswi arsitektur berdaya tahan studio legendaris yang berjuang membuktikan kemampuannya di hadapan keluarga besarnya yang serba saintis STEM murni. Sosok mandor tangguh di studio gambar, namun menyimpan kerapuhan yang hanya diungkapkan ke Nirmala saat tengah malam.",
        "", "Tetap (Sesuai Asli)", "Biografi mendalam & ramah non-gamer"
    ],
    [
        "53.0", "Profil Karakter", "CHR-11-TRAIT-NAME", "Nama Trait Unik (CHR-11)",
        "Judul trait mahasiswa", "Studio Asistensi & Prestressed Resilience", "", "Tetap (Sesuai Asli)", "Trait resmi"
    ],
    [
        "54.0", "Profil Karakter", "CHR-11-TRAIT-POS", "Trait Positif (CHR-11)",
        "Keunggulan pasif karakter",
        "Semakin tinggi Beban Mental di meja, semakin melonjak efisiensi pengerjaannya (+25% hingga +50% Progres, diskon -1⚡). Karantina Studio otomatis seharian penuh di akhir tiap chapter (Cycle 4, 8, 12, 16) bebas biaya energi kartu dengan bonus progres +40%.",
        "", "Tetap (Sesuai Asli)", "Efek mekanik positif"
    ],
    [
        "55.0", "Profil Karakter", "CHR-11-TRAIT-NEG", "Trait Negatif (CHR-11)",
        "Hambatan / pantangan karakter",
        "Wajib menuntaskan 4 tugas studio dasar di awal sebelum tugas sedang/besar terbuka (Scale Lock). Tugas bernilai di atas 70% wajib diajukan ke meja asistensi dosen yang berisiko coret merah dan pengurangan progres -20% jika pemahaman rendah.",
        "", "Tetap (Sesuai Asli)", "Efek penalti risiko tinggi"
    ],
    [
        "56.0", "Profil Karakter", "CHR-11-TA-SPAWN", "Jadwal Skripsi (CHR-11)",
        "Waktu turunnya Tugas Akhir", "Chapter 3: Peak (Cycle 9 - 16) [Maket Master 1:100]", "", "Tetap (Sesuai Asli)", "Jadwal spawn TA"
    ],
    [
        "57.0", "Profil Karakter", "CHR-11-VITALS", "Vitalitas Awal (CHR-11)",
        "Stat awal semester", "Energi: 8/10, Joy: 5/10, Stres: 3/10", "", "Tetap (Sesuai Asli)", "Vitalitas awal"
    ],

    # --- CHR-12 PIA ---
    [
        "58.0", "Profil Karakter", "CHR-12-NAME", "Nama Karakter (CHR-12)",
        "Kartu KTM & Berkas Dossier", "Pia", "", "Tetap (Sesuai Asli)", "Nama karakter resmi"
    ],
    [
        "59.0", "Profil Karakter", "CHR-12-MBTI", "Tipe MBTI (CHR-12)",
        "Badge kepribadian", "ENFP", "", "Tetap (Sesuai Asli)", "Tipe kepribadian psikologis"
    ],
    [
        "60.0", "Profil Karakter", "CHR-12-FACULTY", "Fakultas (CHR-12)",
        "Identitas fakultas", "Fakultas Matematika dan Ilmu Pengetahuan Alam", "", "Tetap (Sesuai Asli)", "Identitas akademik resmi"
    ],
    [
        "61.0", "Profil Karakter", "CHR-12-MAJOR", "Jurusan (CHR-12)",
        "Identitas program studi", "Kimia Murni", "", "Tetap (Sesuai Asli)", "Identitas prodi"
    ],
    [
        "62.0", "Profil Karakter", "CHR-12-SKS", "Beban SKS (CHR-12)",
        "Total beban perkuliahan", "24 SKS", "", "Tetap (Sesuai Asli)", "Beban SKS total"
    ],
    [
        "63.0", "Profil Karakter", "CHR-12-DESC", "Biografi Karakter (CHR-12)",
        "Dossier deskripsi latar belakang",
        "Putri bungsu kesayangan yang dibesarkan dalam kehangatan keluarga tanpa cela. Sangat ceria, spontan, dan memancarkan energi matahari. Menikmati keajaiban perubahan wujud zat kimia seperti seni sulap di laboratorium. Sahabat Celyn dan diam-diam memendam perasaan suka yang tulus kepada Sheva.",
        "", "Tetap (Sesuai Asli)", "Biografi mendalam & ramah non-gamer"
    ],
    [
        "64.0", "Profil Karakter", "CHR-12-TRAIT-NAME", "Nama Trait Unik (CHR-12)",
        "Judul trait mahasiswa", "Trifecta Reagen Laboratorium", "", "Tetap (Sesuai Asli)", "Trait resmi"
    ],
    [
        "65.0", "Profil Karakter", "CHR-12-TRAIT-POS", "Trait Positif (CHR-12)",
        "Keunggulan pasif karakter",
        "Meracik kombinasi 3 botol reagen laboratorium ([H+], [OH-], [Cat]) di awal tiap chapter menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris yang memberikan lonjakan efisiensi progres, pemulihan vitalitas, atau lonjakan pemahaman aktif selama 4 hari penuh.",
        "", "Tetap (Sesuai Asli)", "Efek mekanik positif"
    ],
    [
        "66.0", "Profil Karakter", "CHR-12-TRAIT-NEG", "Trait Negatif (CHR-12)",
        "Hambatan / pantangan karakter",
        "Sifatnya yang terlalu antusias dan mudah terdistraksi suasana santai membuat Pia rentan kehilangan fokus belajar terstruktur jika meja belajarnya tidak dipantau secara disiplin.",
        "", "Tetap (Sesuai Asli)", "Efek penalti risiko tinggi"
    ],
    [
        "67.0", "Profil Karakter", "CHR-12-TA-SPAWN", "Jadwal Skripsi (CHR-12)",
        "Waktu turunnya Tugas Akhir", "Chapter 2: Midterm (Cycle 5 - 8)", "", "Tetap (Sesuai Asli)", "Jadwal spawn TA"
    ],
    [
        "68.0", "Profil Karakter", "CHR-12-VITALS", "Vitalitas Awal (CHR-12)",
        "Stat awal semester", "Energi: 10/10, Joy: 5/10, Stres: 1/10", "", "Tetap (Sesuai Asli)", "Vitalitas awal"
    ]
]

# Write CSV files
csv_16b = os.path.join(COPYWRITING_DIR, "16B_STORY_VISUAL_NOVEL_EXPERT.csv")
with open(csv_16b, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(story_rows)
print(f"Created {csv_16b} ({len(story_rows) - 1} dialog rows)")

csv_02b = os.path.join(COPYWRITING_DIR, "02B_PILIH_KARAKTER_EXPERT.csv")
with open(csv_02b, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(pilih_rows)
print(f"Created {csv_02b} ({len(pilih_rows) - 1} profile rows)")

# Update 00_INDEX_DAN_PETUNJUK.csv
index_csv = os.path.join(COPYWRITING_DIR, "00_INDEX_DAN_PETUNJUK.csv")
index_rows = []
with open(index_csv, "r", encoding="utf-8") as f:
    reader = csv.reader(f)
    for r in reader:
        index_rows.append(r)

# Check if 16B and 02B are already in index
existing_codes = [r[1] for r in index_rows if len(r) > 1]
if "16B_STORY_VN_EXPERT" not in existing_codes:
    # Insert before TOTAL
    total_idx = -1
    for idx, r in enumerate(index_rows):
        if len(r) > 0 and "TOTAL KESELURUHAN ITEM" in r[0]:
            total_idx = idx
            break
    
    new_entries = [
        ["19.0", "02B_PILIH_KARAKTER_EXPERT", "Setup Dossier 6 Karakter Mahir (CHR-07–12)", f"{len(pilih_rows)-1}.0", "KTM mahasiswa mahir, biografi mendalam, trauma, trait positif/negatif, skripsi spawn"],
        ["20.0", "16B_STORY_VN_EXPERT", "Dialog Naratif Visual Novel 6 Karakter Mahir", f"{len(story_rows)-1}.0", "Prolog mendalam, krisis midterm/klimaks (Overwhelmed, Code Blue, The Court, Crash), epilog kelulusan"]
    ]
    if total_idx != -1:
        for offset, entry in enumerate(new_entries):
            index_rows.insert(total_idx + offset, entry)
    else:
        index_rows.extend(new_entries)

with open(index_csv, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerows(index_rows)
print("Updated 00_INDEX_DAN_PETUNJUK.csv with new expert modules")

# Update Excel workbook COPYWRITING_MASTER_JADWALIN.xlsx
wb = openpyxl.load_workbook(MASTER_XLSX)

def apply_sheet_data(sheet, data_rows, header_fill_color="3D2614"):
    # Clear existing
    sheet.delete_rows(1, sheet.max_row + 1)
    
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    header_fill = PatternFill(start_color=header_fill_color, end_color=header_fill_color, fill_type="solid")
    regular_font = Font(name="Calibri", size=10)
    border_thin = Border(
        left=Side(style='thin', color='D4C3A3'),
        right=Side(style='thin', color='D4C3A3'),
        top=Side(style='thin', color='D4C3A3'),
        bottom=Side(style='thin', color='D4C3A3')
    )
    
    for row_idx, row in enumerate(data_rows, 1):
        for col_idx, val in enumerate(row, 1):
            cell = sheet.cell(row=row_idx, column=col_idx, value=val)
            cell.border = border_thin
            if row_idx == 1:
                cell.font = header_font
                cell.fill = header_fill
                cell.alignment = Alignment(horizontal="center", vertical="center", wrap_text=True)
            else:
                cell.font = regular_font
                cell.alignment = Alignment(vertical="center", wrap_text=True)
                
    # Auto-adjust column widths
    for col in sheet.columns:
        max_len = 0
        col_letter = openpyxl.utils.get_column_letter(col[0].column)
        for cell in col:
            val_str = str(cell.value or "")
            if len(val_str) > max_len:
                max_len = len(val_str)
        sheet.column_dimensions[col_letter].width = min(max(max_len + 3, 12), 65)

# Sheet 1: 16B_STORY_VN_EXPERT
if "16B_STORY_VN_EXPERT" in wb.sheetnames:
    ws_story = wb["16B_STORY_VN_EXPERT"]
else:
    ws_story = wb.create_sheet(title="16B_STORY_VN_EXPERT")
apply_sheet_data(ws_story, story_rows, "4A2E1B")

# Sheet 2: 02B_PILIH_KARAKTER_EXPERT
if "02B_PILIH_KARAKTER_EXPERT" in wb.sheetnames:
    ws_pilih = wb["02B_PILIH_KARAKTER_EXPERT"]
else:
    ws_pilih = wb.create_sheet(title="02B_PILIH_KARAKTER_EXPERT")
apply_sheet_data(ws_pilih, pilih_rows, "2B3A4A")

# Update 00_INDEX_DAN_PETUNJUK sheet in Excel
if "00_INDEX_DAN_PETUNJUK" in wb.sheetnames:
    ws_idx = wb["00_INDEX_DAN_PETUNJUK"]
    apply_sheet_data(ws_idx, index_rows, "3D2614")

wb.save(MASTER_XLSX)
print(f"Successfully updated {MASTER_XLSX} with sheets '16B_STORY_VN_EXPERT' and '02B_PILIH_KARAKTER_EXPERT'!")
