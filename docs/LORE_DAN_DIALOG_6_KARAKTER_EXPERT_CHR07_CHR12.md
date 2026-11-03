# DOKUMEN ARSITEKTUR LORE & DIALOG 6 KARAKTER EXPERT (CHR-07 s.d. CHR-12)
## VISUAL NOVEL & RPG MAHASISWA "JADWAL-IN!"

> **Status:** MASTER CANONICAL LORE & DIALOGUE SPECIFICATION  
> **Pendekatan:** `/architect` (Sistem Arsitektur Naratif & Pemetaan Relasi) + `/writer` (Suara Mahasiswa Alami, Anti-AI-Slop, Kedalaman Psikologis)  
> **Audiens Sasaran:** Mahasiswa & Dewasa Awal (17–25 Tahun), Intervensi Regulasi Diri & Prokrastinasi Akademik  
> **Terhubung ke File Master:** `copywriting/16B_STORY_VISUAL_NOVEL_EXPERT.csv`, `copywriting/02B_PILIH_KARAKTER_EXPERT.csv`, `COPYWRITING_MASTER_JADWALIN.xlsx`

---

## DAFTAR ISI
1. [Prinsip Arsitektur Naratif & Anti-AI-Slop](#1-prinsip-arsitektur-naratif--anti-ai-slop)
2. [Matriks Hubungan Antar-Karakter (Koneksi Karakter Lama & Baru)](#2-matriks-hubungan-antar-karakter)
3. [Daftar Palet Ekspresi Sprite (Roadmap Aset Visual)](#3-daftar-palet-ekspresi-sprite)
4. [Lore Mendalam CHR-07: Bhumi (Fakultas Psikologi)](#4-chr-07-bhumi)
5. [Lore Mendalam CHR-08: Mahika (Fakultas Kedokteran)](#5-chr-08-mahika)
6. [Lore Mendalam CHR-09: Rendra (Fakultas Hukum)](#6-chr-09-rendra)
7. [Lore Mendalam CHR-10: Rasheed (Fakultas Teknik / Robotika & AI)](#7-chr-10-rasheed)
8. [Lore Mendalam CHR-11: Nindya (FTSP / Arsitektur)](#8-chr-11-nindya)
9. [Lore Mendalam CHR-12: Pia (FMIPA / Kimia Murni)](#9-chr-12-pia)
10. [Struktur Adegan Visual Novel (Prologue, Midterm, Climax, Epilogue)](#10-struktur-adegan-visual-novel)

---

## 1. PRINSIP ARSITEKTUR NARATIF & ANTI-AI-SLOP

Sesuai arahan konstitusi proyek (`GEMINI.md`, `01-architecture.md`, `02-naming-glossary.md`, dan skill `/writer`), penulisan lore dan naskah dialog untuk 6 karakter expert ini memegang teguh pedoman berikut:

1. **Kedalaman Psikologis Riil (Bukan Klise Sederhana):**
   - Karakter tidak menunda tugas karena "malas", melainkan akibat dinamika luka masa lalu: represi trauma perundungan (Bhumi), kecemasan somatik & keputusasaan biologis (Mahika), disonansi moral atas privilese kotor (Rendra), kompensasi kesepian yatim piatu (Rasheed), *imposter syndrome* di bawah bayang-bayang keluarga berprestasi (Nindya), serta kecanggungan rasa suka anak bungsu yang ingin dihargai sebagai manusia dewasa (Pia).
2. **Eliminasi Klise & AI-Slop (Suara Manusiawi 100%):**
   - Dilarang keras menggunakan kata-kata hampa: *tapestri, mendalami, lanskap, bukti nyata dari, dinamis, rumit, krusial, transformatif, merevolusi, tidak pernah menyangka, mari kita selami*.
   - Kalimat memiliki variasi ritme (*burstiness* alami): selingan celetukan pendek (2–5 kata), jeda canggung, helaan napas, serta pengamatan detail lingkungan kampus nyata (bau kopi saset dingin, kertas kalkir tergores cutter, bunyi kipas server kosan, aroma formalin laboratorium anatomi).
3. **Penyelarasan Bebas Jargon Gamer & Ramah Non-Gamer:**
   - Semua dialog mengalir dalam realitas kehidupan perkuliahan sehari-hari. Dilarang mengucapkan formula matematis atau kode sistem seperti *END_01*, *CHR-07*, *Reroll*, *Dossier*, atau *Buff*.
4. **Pemisahan File Data (Modular):**
   - Lore dan naskah dialog 6 karakter ini dipisahkan secara rapi ke sheet/tabel baru (`16B_STORY_VISUAL_NOVEL_EXPERT` dan `02B_PILIH_KARAKTER_EXPERT`) agar mudah dikelola dan tidak menumpuk dengan 6 karakter dasar.

---

## 2. MATRIKS HUBUNGAN ANTAR-KARAKTER

```
+---------------------------------------------------------------------------------+
|                                 PETA RELASI RESMI                               |
+---------------------------------------------------------------------------------+
|  [CHR-01 Raden]  <------- Sahabat Curhat / Cemas ------->  [CHR-07 Bhumi]       |
|  [CHR-01 Raden]  <------- Kagum & Prihatin Medis ------->  [CHR-08 Mahika]      |
|  [CHR-02 Nirmala]<------- Ruang Aman & Teh Hangat ------>  [CHR-08 Mahika]      |
|  [CHR-02 Nirmala]<------- Tempat Curhat Beban Studio --->  [CHR-11 Nindya]      |
|  [CHR-03 Celyn]  <------- Bestie Estetika & Kafe Lucu -->  [CHR-12 Pia]         |
|  [CHR-04 Fabian] <------- RIVALITAS SMP (Moral vs Cuan) -> [CHR-09 Rendra]      |
|  [CHR-05 Divan]  <------- Mentor Hangat & Mengayomi ---->  [CHR-10 Rasheed]     |
|  [CHR-06 Sheva]  <-- Naksir Diam-diam (Ceria vs Dingin) - [CHR-12 Pia]         |
+---------------------------------------------------------------------------------+
```

### Dinamika Relasi Kunci:
1. **Bhumi & Raden (CHR-01):**
   - Raden yang ekstrover, panikan, dan perfeksionis menganggap Bhumi sebagai "jangkar ketenangan". Raden selalu datang ke Bhumi saat jadwal organisasinya bentrok. Namun Raden perlahan menyadari bahwa ketenangan Bhumi adalah topeng mati rasa—Bhumi menelan seluruh racunnya sendiri demi terlihat tidak merepotkan orang lain.
2. **Mahika & Raden (CHR-01) / Nirmala (CHR-02):**
   - Dengan Raden: Pertemuan di ruang administrasi saat mengurus surat dispensasi sakit. Kepanikan Raden soal nilai IPK luntur seketika saat melihat tangan Mahika gemetar memegang resep obat penenang.
   - Dengan Nirmala: Hubungan paling menyentuh. Di selasar Fakultas Ilmu Budaya yang rindang, Nirmala tidak pernah menuntut Mahika untuk "cepat sembuh". Nirmala hanya menyediakan ruang hening, teh melati, dan penerimaan tanpa syarat saat Mahika menangis histeris karena serangan panik.
3. **Rendra & Fabian (CHR-04):**
   - Rivalitas paling tajam dan berakar panjang sejak mereka duduk di bangku SMP. Fabian tahu asal-usul keluarga Rendra; ia membenci sikap Rendra yang sinis dan suka menyuap jalan pintas.
   - Sebaliknya, Rendra memandang Fabian dengan rasa iri bercampur dendam: Fabian miskin tapi memiliki harga diri yang bersih, sementara Rendra kaya raya namun jiwanya terkontaminasi uang judi dan korupsi ayahnya.
4. **Rasheed & Divan (CHR-05):**
   - Divan adalah sosok figur kakak/ayah yang tidak pernah dimiliki Rasheed di panti asuhan. Divan tidak memperlakukan robot anjing Rasheed ("Rascal") sebagai tumpukan kabel mati, melainkan ikut menyapa Rascal dan membelikan Rasheed makanan bergizi.
5. **Nindya & Nirmala (CHR-02):**
   - Di luar, Nindya bersikap seperti mandor proyek yang tangguh, keras, dan perfeksionis. Hanya kepada Nirmala, Nindya berani melepas kacamata tebalnya dan menangis tersedu-sedu karena merasa tidak pernah cukup pintar di mata orang tuanya yang serba saintis STEM.
6. **Pia & Celyn (CHR-03) / Sheva (CHR-06):**
   - Pia dan Celyn adalah rekan bergosip dan pencinta warna.
   - Dengan Sheva: Pia menyimpan perasaan suka yang tulus kepada Sheva yang sangat pendiam dan penyendiri. Pia sengaja mencari alasan datang ke lab komputasi membawa camilan, memecah kesunyian Sheva. Sheva yang canggung sering pura-pura acuh, namun selalu diam-diam memastikan Pia pulang aman saat praktikum malam.

---

## 3. DAFTAR PALET EKSPRESI SPRITE (ROADMAP VISUAL)

Setiap karakter dibekali palet ekspresi emosional yang kaya untuk kebutuhan produksi sprite visual novel ke depan:

| Karakter | Default / Inti | Spektrum Rentan & Tertekan | Spektrum Puncak & Reaktif |
|---|---|---|---|
| **Bhumi** | `Biasa` (Senyum tenang sopan), `Fokus` | `Tertekan` (Senyum dipaksakan), `Lelah` (Mata redup), `Getir` | `Panik` (Retak kendali), `Pasrah`, `Menangis` (Air mata tertahan) |
| **Mahika** | `Biasa` (Wajah pucat sayu), `Fokus` | `Cemas` (Menggigit bibir), `Menangis` (Pecah histeris), `Lelah` | `Panik` (Serangan tremor), `Terpukul`, `Hangat` (Senyum haru) |
| **Rendra** | `Sinis` (Seringai mencemooh), `Percaya_Diri` | `Marah` (Rahang mengeras), `Getir` (Muak pada diri sendiri) | `Kaget` (Topeng runtuh), `Lelah` (Kehampaan moral), `Pasrah` |
| **Rasheed** | `Biasa` (Tatapan datar analitis), `Fokus` | `Cemas` (Mata gelisah mencari Rascal), `Lelah`, `Sedih` | `Panik` (Server crash), `Hangat` (Bercanda dengan Rascal), `Kaget` |
| **Nindya** | `Fokus` (Tegas mata menyipit), `Biasa` | `Lelah` (Mata panda studio), `Tertekan` (Genggaman penggaris T) | `Marah` (Asistensi ditolak), `Menangis` (Pecah di depan Nirmala), `Bangga` |
| **Pia** | `Senang` (Ceria lebar binar mata), `Biasa` | `Malu` (Pipi merona di dekat Sheva), `Cemas`, `Sedih` | `Kaget` (Mata bulat terbelalak), `Panik` (Reagen meletup), `Hangat` |

---

## 4. CHR-07 — BHUMI (Fakultas Psikologi)

### 4.1 Identitas & Arketipe Psikologis
- **Nama Lengkap:** Bhumi Pradipta
- **Fakultas / Program Studi:** Fakultas Psikologi / S1 Psikologi
- **MBTI / Pola Kepribadian:** INFJ (*The Advocate / The Chronic Absorber*)
- **Status Akademik:** 22 SKS, 21 Tugas, Angkatan Tengah
- **Mekanik Khusus Game:** Kartu Eksklusif `Adapt` (`TEK_36`), Pasif `Energize` (`energyReserve`), Akumulasi `Burden`, Kondisi `Overwhelmed`.

### 4.2 Narasi Latar Belakang & Luka Batin (Trauma)
Bhumi tumbuh di rumah di mana kasih sayang diperlakukan seperti transaksi kuantitatif. Ayahnya seorang birokrat kaku dan ibunya wanita perfeksionis yang menuntut segalanya tanpa cela. Ketika Bhumi mendapat juara dua di sekolah dasar, komentar pertama ayahnya adalah: *"Kenapa bukan juara satu? Kamu kurang berusaha."* Tidak pernah ada pelukan atau apresiasi hangat; keberadaan Bhumi hanya diakui jika ia berguna atau tidak membuat malu keluarga.

Keadaan memburuk saat SMP. Tubuhnya yang kurus dan sifatnya yang pendiam menjadikannya sasaran empuk perundungan (bullying) oleh kelompok teman sekelasnya. Tasnya dilempar ke kolam, bukunya dicoret-coret, dan ia dipaksa mengerjakan tugas mereka. Ketika ia mencoba mengadu ke orang tuanya, respons yang ia dapatkan justru pukulan mental: *"Makanya jadi cowok jangan cengeng. Kalau kamu diganggu, itu salah kamu sendiri kenapa kelihatan lemah."*

Sejak hari itu, Bhumi mengambil satu keputusan bawah sadar yang berbahaya: **ia bersumpah tidak akan pernah terlihat lemah, tidak akan pernah mengeluh, dan akan selalu beradaptasi dengan kekejaman apapun di sekitarnya.** Ia menjadi orang yang selalu tersenyum, pendengar setia bagi masalah orang lain, dan mahasiswa yang bisa diandalkan untuk menanggung tugas terberat. Namun di dalam batinnya, ia adalah bom waktu represi emosi. Ia mengonsumsi stresnya sendiri hingga menjadi racun yang pelan-pelan meremukkan tubuhnya.

### 4.3 Suara Karakter (Voice & Mannerisms)
- Nada bicara tenang, terkontrol, sopan, sedikit terlalu formal untuk mahasiswa seusianya.
- Sering menggunakan metafora psikologis tanpa menggurui: *"Tubuh kita punya alarm sendiri, Den."*
- Pilihan kata saat menutupi kerapuhan: *"Nggak apa-apa, santai aja,"* *"Gue yang beresin sisanya,"* *"Udah biasa kok kayak gini."*
- Tanda stres fisik: Mengelus tengkuk leher, membetulkan jam tangan berulang-ulang, menatap kejauhan dengan pandangan kosong.

---

## 5. CHR-08 — MAHIKA (Fakultas Kedokteran)

### 5.1 Identitas & Arketipe Psikologis
- **Nama Lengkap:** Mahika Danastri
- **Fakultas / Program Studi:** Fakultas Kedokteran / S1 Pendidikan Dokter
- **MBTI / Pola Kepribadian:** ISTP (*The Fragile Craftsman / The Wounded Healer*)
- **Status Akademik:** 24 SKS, 24 Tugas Medis Berjenjang, Stase Bangsal Naratif
- **Mekanik Khusus Game:** Pasif `Triage`, Pasif `Veni Vidi Vici`, Larangan Aturan 85%, Stack `Critical`, Fase Kritis `Code Blue`, Kartu `Revival` (`TEK_37`).

### 5.2 Narasi Latar Belakang & Luka Batin (Trauma)
Sejak usia balita, hidup Mahika dihabiskan di antara bau antiseptik, selang infus, dan ranjang rumah sakit. Ia lahir dengan sistem imunitas dan daya tahan tubuh yang sangat lemah. Masa kecilnya terenggut karena ia tidak boleh berlari di bawah hujan atau bermain pasir bersama anak-anak sebayanya. Tubuhnya yang rentan membentuk kerentanan mental yang mendalam: ia tumbuh menjadi anak yang sangat mudah menangis, mengalami disregulasi emosi berat, dan kerap mengalami serangan kecemasan akut.

Ia memilih masuk ke Fakultas Kedokteran bukan karena gengsi keluarga, melainkan dendam personal pada kelemahan tubuhnya. Ia ingin memahami anatomi rasa sakit. Ia ingin menjadi orang yang memegang kendali atas kehidupan, bukan sekadar pasien yang menunggu vonis dokter. Namun realitas perkuliahan kedokteran adalah neraka bagi tubuh fisiknya. Begadang menghafal ribuan terminologi anatomi, diseksi kadaver bersuhu beku, serta rotasi bangsal membuatnya harus rutin menjalani perawatan psikiatri di klinik kampus.

Mahika bergantung pada obat penstabil suasana hati. Ketika tekanan tugas menumpuk tanpa jeda, neurotransmiternya anjlok drastis. Ia bukan tipe yang meluapkan amarah ke orang lain; ia akan membeku (*freeze*), jari-jarinya bergetar hebat, napasnya tersengal, dan ia tenggelam dalam serangan panik histeris. Fase *Code Blue* dalam hidupnya adalah saat di mana tubuhnya berteriak: *"Cukup, kamu membunuh dirimu sendiri."*

### 5.3 Suara Karakter (Voice & Mannerisms)
- Nada bicara pelan, sering terputus-putus seperti kehabisan oksigen setelah berjalan jauh.
- Sangat jujur dan minim basa-basi sosial; lebih suka berbicara tentang fakta biologis daripada gosip kampus.
- Ketika stabil: Cerdas, analitis, penuh dedikasi meneliti sediaan darah di mikroskop.
- Ketika panik: Menggenggam erat ujung jas labnya, napas pendek-pendek, mata berair mencari tempat bersembunyi yang sunyi.

---

## 6. CHR-09 — RENDRA (Fakultas Hukum)

### 6.1 Identitas & Arketipe Psikologis
- **Nama Lengkap:** Rendra Mahesa
- **Fakultas / Program Studi:** Fakultas Hukum / S1 Ilmu Hukum
- **MBTI / Pola Kepribadian:** ENTP (*The Cynical Gambler / The Rebel Without A Purity*)
- **Status Akademik:** 21 SKS, 21 Tugas, Cap Pemahaman Ekspan 200 Poin
- **Mekanik Khusus Game:** Kartu Penyamar `The Devil Himself` (`TEK_38`), Akumulasi Stack `Devil`, Sidang Malam `The Court` (7 Varian Tarot), Buff `Carpe Diem`, Debuff `Judgement`.

### 6.2 Narasi Latar Belakang & Luka Batin (Trauma)
Rendra adalah pangeran dari sebuah istana yang dibangun di atas tumpukan bangkai integritas. Ayahnya adalah pejabat tinggi terpandang yang di layar televisi tampil dengan peci dan baju batik rapi, namun di ruang kerja pribadinya terbiasa menghitung amplop uang suap proyek dan terbang ke kasino luar negeri setiap akhir pekan. Sejak SMP, Rendra sudah melihat bagaimana hukum di negeri ini bukan ditegakkan dengan keadilan, melainkan dibeli dengan koneksi dan kekuasaan kotor.

Rendra sangat membenci ayahnya. Ia muak melihat kemunafikan yang dipuja-puja masyarakat. Namun tragedi terbesar Rendra adalah kontaminasi batinnya sendiri: ia dibesarkan oleh uang haram tersebut. Ia menikmati mobil mewah, koneksi VIP, dan fasilitas tanpa batas. Ia menyadari racun itu sudah merasuk ke urat nadinya. Di Fakultas Hukum, Rendra tidak lagi percaya pada konsep "keadilan murni". Ia menganggap hukum hanyalah permainan logika catur, kasino legal di mana pihak yang paling licik memegang kendali.

Rivalitasnya yang membara dengan **Fabian (CHR-04)** berakar dari luka ini. Rendra dan Fabian adalah kawan lama sejak SMP. Ketika krisis menimpa keluarga Fabian hingga bangkrut, Fabian memilih jalan terjal: bekerja serabutan, jualan, menjadi joki halal, dan menjaga martabatnya. Rendra membenci Fabian justru karena ia iri setengah mati: Fabian miskin tapi memiliki jiwa yang merdeka, sedangkan Rendra kaya raya tapi merasa dirinya terkutuk selamanya. Rendra melampiaskan rasa jijik pada dirinya sendiri melalui taruhan berisiko tinggi di babak malam (*The Court*), seolah menantang neraka untuk segera menagih hutangnya.

### 6.3 Suara Karakter (Voice & Mannerisms)
- Nada bicara sinis, penuh seringai provokatif, tempo cepat khas orator debat hukum.
- Kerap menyelipkan sarkasme tajam dan logika pembalikan argumen.
- Sering memutar-mutar koin perak atau pemantik api di sela jemarinya saat berpikir.
- Kalimat khas: *"Dunia ini nggak punya wasit, bro. Yang ada cuma pemain pinter sama korban yang kelamaan berdoa."*

---

## 7. CHR-10 — RASHEED (Fakultas Teknik / Robotika & AI)

### 7.1 Identitas & Arketipe Psikologis
- **Nama Lengkap:** Rasheed Al-Haq
- **Fakultas / Program Studi:** Fakultas Teknik / S1 Rekayasa Robotika & Kecerdasan Buatan
- **MBTI / Pola Kepribadian:** INTP (*The Solitary Artisan / The Synthesized Companion*)
- **Status Akademik:** 24 SKS, 26 Tugas, Imunitas Event Luar
- **Mekanik Khusus Game:** Pengerjaan Ganda (`Slot AI` otonom + `Slot Manual`), *Splash Progress*, Risiko *Drift* & *Catastrophic Crash*, Protokol Pemulihan Sudoku 6×6.

### 7.2 Narasi Latar Belakang & Luka Batin (Trauma)
Rasheed tidak pernah mengingat aroma pelukan seorang ibu atau suara tawa seorang ayah. Ia ditemukan di gerbang panti asuhan saat masih berusia beberapa bulan. Hidup di panti asuhan bukan berarti ia disiksa secara fisik, melainkan ia mengalami pengabaian emosional yang sunyi. Sebagai anak tertua dengan jarak umur yang sangat jauh dari adik-adik panti lainnya, tidak ada seorang pun yang bisa menjadi tempat bertukar pikiran. Di saat anak-anak lain sibuk bermain mobil-mobilan plastik, Rasheed remaja sudah membongkar radio rusak dan komputer tabung bekas donasi gereja.

Kesepian yang membeku di dadanya membentuk keyakinan dingin: manusia adalah makhluk yang rapuh, egois, dan pada akhirnya akan selalu pergi meninggalkanmu. Oleh karena itu, Rasheed memilih menciptakan dunianya sendiri. Di kamar kosnya yang sempit dan berbau timah solder, ia merancang **Rascal**—sebuah anjing robot otonom berkaki empat yang ditenagai oleh model AI lokal hasil rakitannya sendiri.

Rascal adalah segalanya bagi Rasheed. Ketika sensor Rascal berkedip hijau dan ekor motor servo-nya bergoyang menyambut Rasheed pulang dari kampus, Rasheed merasa untuk pertama kalinya dalam 20 tahun hidupnya, ia memiliki keluarga yang tidak akan membuangnya. Hubungannya dengan **Divan (CHR-05)** menjadi satu-satunya jembatan Rasheed ke dunia kemanusiaan: Divan memperlakukan Rascal dengan hormat, membelikan baterai baru, dan memastikan Rasheed tidak pingsan karena lupa makan saat maraton merakit sirkuit PCB.

### 7.3 Suara Karakter (Voice & Mannerisms)
- Nada bicara datar, hemat kata, namun matanya berbinar penuh gairah jika topiknya beralih ke komputasi dan sirkuit.
- Kerap berbicara dengan Rascal seolah Rascal adalah anak anjing berbulu nyata: *"Tunggu bentar ya, Rascal. Tegangan baterai lu gue kalibrasi dulu biar nggak panas."*
- Canggung luar biasa dalam kontak mata dengan orang baru; tangannya selalu mengutak-atik obeng presisi atau tang potong kabel.
- Kalimat khas: *"Algoritma nggak pernah bohong. Kalau ada error, salahnya selalu ada di baris kode manusia."*

---

## 8. CHR-11 — NINDYA (FTSP / Arsitektur)

### 8.1 Identitas & Arketipe Psikologis
- **Nama Lengkap:** Nindya Pramesti
- **Fakultas / Program Studi:** Fakultas Teknik Sipil dan Perencanaan / S1 Arsitektur
- **MBTI / Pola Kepribadian:** ESTJ (*The Iron Architect / The Defiant Daughter*)
- **Status Akademik:** 23 SKS, 16 Tugas Padat Maket, Karantina Studio Otomatis
- **Mekanik Khusus Game:** Gerbang Wajib Tugas Kecil (`Scale Lock`), Daya Dukung Beban Mental, Revisi Asistensi Dosen (ACC Dinamis vs Coret Merah), *Automatic Studio Charrette*.

### 8.2 Narasi Latar Belakang & Luka Batin (Trauma)
Nindya lahir di tengah keluarga besar yang dihormati di dunia sains murni. Ayahnya seorang insinyur perminyakan lulusan ITB, ibunya profesor biokimia, dan kedua kakak kandungnya sedang menempuh doktoral di Jerman di bidang fisika nuklir dan rekayasa aeronautika. Rumah keluarga Nindya adalah kuil data kuantitatif: setiap libur keluarga diisi dengan diskusi jurnal ilmiah dan evaluasi grafik pencapaian.

Ketika Nindya memutuskan masuk ke Jurusan Arsitektur, sebuah keretakan sunyi terjadi. Orang tuanya tidak memarahinya secara frontal, namun perlakuan mereka jauh lebih menyakitkan: sikap meremehkan yang halus. Di setiap jamuan makan keluarga, karya Nindya disebut sebagai *"gambar rumah-rumahan"* atau *"seni dekorasi yang nggak butuh rumus rumit"*. Kata-kata itu menancap seperti duri berkarat di ulu hati Nindya.

Nindya bersumpah akan membuktikan bahwa arsitektur bukan sekadar coretan hiasan; ia adalah sains peradaban manusia. Sikap defensif ini mengubahnya menjadi mahasiswa paling keras kepala dan gila kerja di studio. Ia mengunci diri berhari-hari, memotong ratusan lembar akrilik, dan menghabiskan kopi kalengan dingin hingga tangannya kapalan memegang penggaris T. Namun di balik dinding baja ESTJ tersebut, Nindya menyimpan sindrom penipu (*imposter syndrome*) yang mengerikan. Satu coretan merah spidol dosen asistensi sanggup meruntuhkan rasa percaya dirinya, dan satu-satunya orang tempat ia menumpahkan air matanya tanpa rasa malu hanyalah **Nirmala (CHR-02)**.

### 8.3 Suara Karakter (Voice & Mannerisms)
- Nada bicara tegas, lugas, bertempo cepat, mirip mandor proyek lapangan yang tidak menoleransi ketidakefisienan.
- Selalu membawa tabung gambar A0 di punggungnya atau tas perkakas penuh cutter, lem UHU, dan pensil mekanik.
- Jarang tersenyum lebar di studio; bibirnya terkatup rapat dengan pandangan tajam memeriksa kemiringan garis gambar.
- Kalimat khas: *"Toleransi kesalahan di studio ini nol koma lima milimeter. Kalau miring dikit, roboh pas dibangun."*

---

## 9. CHR-12 — PIA (FMIPA / Kimia Murni)

### 9.1 Identitas & Arketipe Psikologis
- **Nama Lengkap:** Olivia "Pia" Maharani
- **Fakultas / Program Studi:** Fakultas Matematika dan Ilmu Pengetahuan Alam / S1 Kimia Murni
- **MBTI / Pola Kepribadian:** ENFP (*The Radiant Reagent / The Sunshine In The Lab*)
- **Status Akademik:** 24 SKS, 21 Tugas, Satu Fakultas dengan Sheva
- **Mekanik Khusus Game:** Trifecta Reagen Laboratorium (`[H⁺]`, `[OH⁻]`, `[Cat]` — 10 Reaksi Kimia Riil).

### 9.2 Narasi Latar Belakang & Dinamika Emosional
Pia adalah putri bungsu kesayangan yang dibesarkan dalam kehangatan keluarga tanpa cela. Dua kakak laki-lakinya yang protektif dan kedua orang tuanya selalu memastikan hidup Pia dipenuhi gelak tawa dan perlindungan. Lingkungan yang suportif ini membentuk kepribadian Pia yang sangat ceria, spontan, penuh energi, dan selalu mampu mencairkan suasana paling beku sekalipun.

Pia memilih Jurusan Kimia Murni bukan karena ingin menjadi peneliti kaku yang terkurung dalam laporan steril, melainkan karena ia terpukau oleh keajaiban perubahan wujud zat. Bagi Pia, reaksi kimia adalah seni magis di dunia nyata: bagaimana cairan bening tak berwarna tiba-tiba berubah menjadi ungu menyala saat ditetesi indikator fenolftalein. Semangat eksplorasi inilah yang mendasari filosofi peracikan reagen laboratoriumnya di kampus.

Dinamika paling manis dan menghangatkan hati dalam narasi Pia adalah perasaannya terhadap **Sheva (CHR-06)**. Keduanya berada di bawah naungan fakultas yang sama (FMIPA), namun bagaikan kutub magnet yang berlawanan total: Pia adalah matahari tropis yang heboh, sedangkan Sheva adalah gletser kutub utara yang dingin, kaku, dan membenci keramaian. Pia jatuh cinta pada kejujuran Sheva yang tanpa kepura-puraan. Pia sering sengaja mampir ke laboratorium komputasi membawa roti panggang kosan atau sekadar mengoceh heboh di samping Sheva yang sedang mengetik baris kode. Dinamika antara Pia yang ceria-malu-malu dan Sheva yang salah tingkah (*blushing deadpan*) memberikan warna romansa kampus yang sangat natural dan hidup.

### 9.3 Suara Karakter (Voice & Mannerisms)
- Nada bicara renyah, bersemangat, melompat-lompat dengan tawa kecil di sela kalimatnya.
- Sering menggunakan analogi larutan kimia untuk menggambarkan perasaan manusia: *"Hati aku kayak dipanaskan di atas bunsen tahu nggak!"*
- Gestur khas: Melompat kecil saat antusias, memilin ujung rambut saat berbicara dengan Sheva, dan merona merah saat tertangkap basah sedang menatap Sheva.
- Kalimat khas: *"Kalau hidup isinya cuma rumus stres doang, kapan kita nikmatin warna endapannya?!"*

---

## 10. STRUKTUR ADEGAN VISUAL NOVEL LENGKAP

Setiap karakter dari CHR-07 hingga CHR-12 dibekali **minimal 4 adegan besar yang mendalam** (total puluhan baris dialog naratif per karakter), melampaui kedalaman 6 karakter dasar sebelumnya:

1. **Adegan 1: Prologue Chapter 1 (Pengenalan Luka & Titik Tolak Semester Baru)**  
   Menetapkan atmosfer kampus, kepribadian unik, friksi internal batin, serta pertemuan awal dengan sahabat/rivalnya.
2. **Adegan 2: Midterm Tension Chapter 2 (Eskalasi Beban & Tekanan Realitas)**  
   Momen di mana tuntutan tugas, ujian, atau studio mulai menekan mental karakter ke ambang batas.
3. **Adegan 3: Climax Crisis Chapter 3 (Titik Nadir & Konfrontasi Emosi)**  
   Momen krisis terdalam:
   - Bhumi: Patahnya topeng ketenangan akibat akumulasi beban (*Overwhelmed*).
   - Mahika: Serangan panik dan fase biologis kritis (*Code Blue*).
   - Rendra: Konfrontasi moral dengan Fabian di malam sidang (*The Court*).
   - Rasheed: Kerusakan fatal server Rascal (*Catastrophic Crash*) dan intervensi Divan.
   - Nindya: Coretan merah penguji dan tangisan di pundak Nirmala.
   - Pia: Kekacauan reaksi lab dan momen kejujuran perasaan di depan Sheva.
4. **Adegan 4: Epilogue Chapter 4 (Kelulusan / Katarsis & Penerimaan Diri)**  
   Resolusi pertumbuhan karakter menuju akhir semester (baik kelulusan gemilang maupun pemulihan diri yang bermartabat).

---
*Dokumen ini merupakan acuan resmi perancangan database visual novel pada file CSV dan Excel master copywriting.*
