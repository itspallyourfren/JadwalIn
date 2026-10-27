# PANDUAN LENGKAP & BUKU PETUNJUK UTAMA GAME JADWAL-IN!
## *Buku Manual Resmi Mahasiswa, Panduan Mekanik Akademik, Tutorial Interaktif, dan Bedah Strategi A to Z*

**Versi Permainan:** 2.1.0 (Master Database & Training Framework Aligned)  
**Pengembang:** Tim Jadwal-In!  
**Genre:** Roguelike Deckbuilding · Simulasi Kehidupan Akademik · RPG Mahasiswa · Multi-Ending  
**Platform Desain:** Web Browser (Vite + React + TypeScript + Tailwind CSS + Framer Motion + Zustand)  
**Rasio Tampilan:** Fixed 16:9 (1920 × 1080) — Modern Anime Student Desk UI

---

## DAFTAR ISI

1. **BAB 1: PENGENALAN DAN KONSEP DASAR GAME**
   - 1.1 Latar Belakang & Premis Cerita
   - 1.2 Tujuan Utama Permainan (Objective & Win Condition)
   - 1.3 Filosofi Visual: School Utility & Student Notebook
   - 1.4 Integrasi Psikologi: Kerangka Regulasi Diri MAPS-15

2. **BAB 2: STRUKTUR WAKTU, KALENDER, DAN DINAMIKA SIKLUS**
   - 2.1 Struktur Semester: 16 Cycle (Hari) & 4 Chapter
   - 2.2 Anatomi 4 Babak Waktu (Pagi, Siang, Sore, Malam)
   - 2.3 Mekanisme Transisi Pergantian Hari (Night-to-Morning)
   - 2.4 Pergeseran Dinamika Stres Berdasarkan 3 Zona Beban Mental

3. **BAB 3: ENSIKLOPEDIA 6 KARAKTER MAHASISWA & TRAIT KHUSUS**
   - 3.1 Raden (CHR-01) — *Social Butterfly* (Humas / ENFJ)
   - 3.2 Nirmala (CHR-02) — *Nocturnal Muse* (Sastra / INFP)
   - 3.3 Celyn (CHR-03) — *Perfectionist Touch* (DKV / ISFP)
   - 3.4 Fabian (CHR-04) — *Pragmatic Hustler* (Manajemen / ENTJ)
   - 3.5 Divan (CHR-05) — *Reflective Learner* (Pendidikan Bahasa Inggris / ESFJ)
   - 3.6 Sheva (CHR-06) — *Deep Architect* (Ilmu Komputasi / INTJ)
   - 3.7 Tabel Komparasi Statistik Awal Karakter

4. **BAB 4: SISTEM VITALS, STRES, DAN BEBAN MENTAL**
   - 4.1 Tiga Pilar Vital: Energi, Joy, dan Stres (Skala 0–10)
   - 4.2 Ambang Batas Kritis & Mekanik Khusus Vitals (Confidence Boost & High Stress)
   - 4.3 Beban Mental (Mental Burden) Kumulatif & Ambang Batas Toleransi
   - 4.4 Beban Inisiasi (Unstarted Task Drag): Hukuman Menunda Memulai

5. **BAB 5: SISTEM DECKBUILDING DAN MEKANIKA KARTU TEKNIK**
   - 5.1 Siklus Kartu: Draw Pile, Tangan (Hand), Discard Pile, dan Exhaust Pile
   - 5.2 Kuota Reroll Harian & Reshuffle Otomatis
   - 5.3 Transisi Chapter: Card Drafting (Pemilihan Kartu Baru)
   - 5.4 Transisi Chapter: Deck Thinning (Pemangkasan Kartu)
   - 5.5 Anatomi Kartu: Biaya, Efek Progres, Pemahaman, Syarat Waktu, dan Efek Prioritas
   - 5.6 Katalog Kartu Istirahat Cepat (Quick Rest) & Resiko Negatifnya

6. **BAB 6: SISTEM TUGAS KULIAH, MATKUL, DAN EVALUASI IPK**
   - 6.1 Skala Tugas (Kecil, Sedang, Besar, Tugas Akhir) & Lifespan Babak
   - 6.2 Shared Course Pool (Akumulasi Pemahaman per Mata Kuliah)
   - 6.3 Formula Progres Pengerjaan Tugas & Multiplier Pemahaman
   - 6.4 Penyerahan Tugas: Normal Submit vs The 85% Rule (Clutch Submit)
   - 6.5 Konversi Nilai Huruf (A s.d. E) dan Perhitungan IPK Akhir Berbobot SKS

7. **BAB 7: PERKULIAHAN, PRESENSI, DAN EVENT KAMPUS**
   - 7.1 Menghadiri Kuliah vs Risiko Bolos (Attendance Trap)
   - 7.2 Event Kampus Dinamis & Mekanisme Pilihan Buta (Blind Choice)
   - 7.3 Perisai Regulasi Diri: WOOP Framework, Premortem, dan Flow State

8. **BAB 8: PANDUAN SELURUH LAYAR ANTARMUKA (END-TO-END SCREEN GUIDE)**
   - 8.1 Layar Menu Utama (PG-01: Main Menu Screen)
   - 8.2 Layar Pemilihan Karakter (PG-02: Character Select Screen)
   - 8.3 Layar Utama Permainan (PG-03: Gameplay Screen & Stage Layout)
   - 8.4 Sidebar Akademik & Transkrip KHS (PG-04: Academic Sidebar Drawer)
   - 8.5 Modal Drafting Kartu (PG-05: Card Draft Modal)
   - 8.6 Modal Pemangkasan Kartu (PG-06: Deck Thinning Modal)
   - 8.7 Modal Kejadian Kampus (PG-07: Campus Event Modal)
   - 8.8 Banner Perkuliahan (PG-08: Lecture Banner)
   - 8.9 Pengaturan Audio & Ambience (PG-09: Audio Settings Modal)
   - 8.10 Menu Jeda Permainan (PG-10: Pause Menu)
   - 8.11 Layar Hasil Akhir Semester (PG-11: Ending Screen)

9. **BAB 9: TUTORIAL INTERAKTIF LANGKAH DEMI LANGKAH**
   - 9.1 Tur Antarmuka Terpandu (8 Langkah Sorotan Utama)
   - 9.2 Simulasi Siklus Hari Pertama (Guided Demo Cycle 1: Pagi hingga Malam)
   - 9.3 Transisi dari Tutorial ke Permainan Sesungguhnya

10. **BAB 10: BEDAH LENGKAP 10 ENDING (HIERARKI, PERSYARATAN, DAN EPILOG)**
    - 10.1 Hierarki Evaluasi Status Akhir
    - 10.2 Enam Ending Kemenangan (Victory: END_01 s.d. END_06)
    - 10.3 Empat Ending Kekalahan (Defeat: END_07 s.d. END_10)

11. **BAB 11: FITUR PENDUKUNG (SIDE FEATURES & QUALITY OF LIFE)**
    - 11.1 Audio Engine Prosedural Web Audio & 4 Preset Ambience Belajar
    - 11.2 Fitur Focus Ducking
    - 11.3 Action Log (Buku Catatan Log Kronologis)
    - 11.4 Deck Viewer (Pelacak Tumpukan Kartu Lengkap)
    - 11.5 Galeri Ending & Arsip Riwayat Semester (Archive Gallery)
    - 11.6 Tombol Pintasan (Hotkeys & Keyboard Navigation)

12. **BAB 12: PANDUAN STRATEGI & ANALISIS REGULASI DIRI MAHASISWA**
    - 12.1 Strategi Berdasarkan Chapter (Early, Mid, Late, Finale)
    - 12.2 Manajemen Kartu Teknik Berdasarkan 4 Arketipe Prokrastinasi
    - 12.3 Rangkuman Golden Rules Mahasiswa Berprestasi

---

# BAB 1: PENGENALAN DAN KONSEP DASAR GAME

### 1.1 Latar Belakang & Premis Cerita
**Jadwal-In!** adalah game simulasi RPG kehidupan mahasiswa berbasis *deckbuilding* strategi yang menempatkan pemain dalam posisi seorang mahasiswa yang harus menjalani satu semester penuh penuh tantangan akademik, tugas menumpuk, dinamika pertemanan, dan proyek Tugas Akhir (skripsi/karya akhir).

Sebagai mahasiswa, pemain tidak hanya dituntut untuk mengejar Indeks Prestasi Kumulatif (IPK) yang tinggi, melainkan juga harus mempertahankan keseimbangan mental: mengelola stamina belajar (Energi), menjaga kebahagiaan batin (Joy), meredam kecemasan (Stres), serta mengontrol tumpukan tugas aktif agar tidak memicu kelebihan Beban Mental (*Mental Burden*).

### 1.2 Tujuan Utama Permainan (Objective & Win Condition)
Pemain dianggap memenangkan permainan (*Victory*) jika berhasil:
1. Menyelesaikan dan menyerahkan **Tugas Akhir** sebelum batas waktu semester berakhir (minimal mencapai progres 85% via *The 85% Rule* atau 100% tuntas).
2. Mempertahankan **IPK akhir minimal 2.00**.
3. Menghindari kondisi kegagalan fatal: tidak mengalami *Burnout Total* (Stres mencapai 10 selama 3 babak berturut-turut), tidak mengalami *Apathy Drop-Out* (Joy menyentuh 0 selama 4 babak berturut-turut), dan tidak terkena *Attendance Trap* (bolos kuliah 2 kali atau lebih).

### 1.3 Filosofi Visual: School Utility & Student Notebook
Visual antarmuka Jadwal-In! dirancang secara khusus untuk memancarkan atmosfer ruang belajar mahasiswa di kamar kos atau perpustakaan kampus. Mengusung konsep **Simplistic School Utility & Student Notebook**, seluruh antarmuka menghindari tampilan dashboard korporat modern atau efek neon futuristik. 
- **Bahan Kertas Lembaran Padat (Flat Paper Sheet):** Seluruh kartu, memo, panel, dan binder menggunakan warna kertas gading hangat (`#FAF6EE`, `#F5EFE6`) dengan border tegas bernuansa kulit buku (`#D4C3A3`) dan aksen kopi/kayu (`#3D2614`).
- **Tinta Akademik Terukur:** Bar pengukur stat disajikan seperti cairan tinta pena kalkir (Energi cokelat madu, Joy merah marun hangat, Stres ungu tua, Pemahaman biru laut).
- **Tipografi Tunggal:** Seluruh judul, teks narasi, dan angka menggunakan font terstruktur **Plus Jakarta Sans** demi keterbacaan tinggi.
- **Rasio Tetap 16:9:** Game dikunci dalam rasio tetap layar lebar 1920 × 1080 (letterbox), menciptakan pengalaman bermain seperti membuka papan meja belajar interaktif tanpa gangguan halaman web bergulir (*no page scrolling*).

### 1.4 Integrasi Psikologi: Kerangka Regulasi Diri MAPS-15
Jadwal-In! dirancang berlandaskan riset ilmiah psikologi pendidikan mengenai **Self-Regulated Learning (SRL)** dan prokrastinasi akademik. Permainan ini mengadaptasi instrumen **Multidimensional Academic Procrastination Scale (MAPS-15)** yang mengukur tiga dimensi utama:
1. **Core Procrastination (LO 1 — Inisiasi Tugas):** Kemampuan memulai pengerjaan tugas tanpa menunda-nunda sejak tugas tersebut diberikan.
2. **Poor Time Management (LO 2 — Manajemen Waktu & Prioritas):** Kemampuan mengalokasikan jam belajar, memecah tugas besar menjadi bagian terukur, serta menghindari sistem kebut semalam (*deadliner*).
3. **Work Disconnection (LO 3 — Ketekunan Fokus & Anti-Distraksi):** Daya tahan menghadapi godaan distraksi sosial, mengendalikan stres saat muncul kejutan kampus, serta konsistensi menuntaskan tugas yang telah dimulai.

Seluruh perilaku bermain direkam secara diam-diam (*Covert/Stealth Assessment*) oleh mesin game dan disajikan sebagai laporan evaluasi refleksi diri di akhir permainan (*Cermin Perilaku Mahasiswa*).

---

# BAB 2: STRUKTUR WAKTU, KALENDER, DAN DINAMIKA SIKLUS

### 2.1 Struktur Semester: 16 Cycle (Hari) & 4 Chapter
Satu semester akademik dalam Jadwal-In! berlangsung selama **16 Cycle (Hari)**. Struktur 16 hari ini dikelompokkan ke dalam **4 Chapter Akademik**:

| Chapter | Rentang Hari (Cycle) | Nama Fase Semester | Fokus Utama & Tantangan |
| :--- | :--- | :--- | :--- |
| **Chapter 1** | Cycle 1 s.d. 4 | Orientasi & Pondasi | Pembagian tugas awal skala Kecil/Sedang, kuliah perdana, membangun tumpukan pemahaman matkul. |
| **Chapter 2** | Cycle 5 s.d. 8 | Midterm / Ujian Tengah Semester | Beban tugas mulai bertambah, tugas skala Besar bermunculan, transisi drafting kartu baru pertama. |
| **Chapter 3** | Cycle 9 s.d. 12 | Peak / Masa Kritis Semester | Munculnya Tugas Akhir (skripsi/karya), jadwal kuliah padat, akumulasi stres mulai mengancam. |
| **Chapter 4** | Cycle 13 s.d. 16 | Finale / Ujian Akhir & Deadline Skripsi | Klimaks pengerjaan Tugas Akhir, penyerahan tugas final, evaluasi KHS, penentuan Ending kelulusan. |

### 2.2 Anatomi 4 Babak Waktu (Pagi, Siang, Sore, Malam)
Setiap 1 Cycle terbagi secara teratur menjadi **4 Babak Waktu**:
1. **Babak Pagi (07.00 – 11.00):** Waktu awal beraktivitas. Pikiran masih segar, sangat ideal untuk mengeksekusi kartu teknik inisiasi atau menghadiri kuliah pagi.
2. **Babak Siang (11.00 – 15.00):** Jam puncak kampus. Sering terdapat jadwal kuliah utama atau ujian kecil. Konsumsi energi mulai terasa berat.
3. **Babak Sore (15.00 – 18.00):** Waktu transisi. Sangat efektif untuk istirahat sejenak (*Power Nap*) guna memicu buff *Calm Noon*, atau mengerjakan tugas kelompok.
4. **Babak Malam (18.00 – 22.00 / Larut Malam):** Babak penutup hari. Pemain dihadapkan pada pilihan: memanfaatkan kartu malam (*Night Surge*), mengebut tugas darurat, atau memilih istirahat tidur berkualitas (*Tidur Nyenyak*).

Dengan demikian, 1 kali tamat permainan terdiri dari **16 Cycle × 4 Babak = 64 Babak Keputusan**.

### 2.3 Mekanisme Transisi Pergantian Hari (Night-to-Morning)
Saat babak Malam selesai dan pemain melangkah ke babak Pagi hari berikutnya, mesin permainan mengeksekusi kalkulasi transisi malam:
- **Regenerasi Stamina:** Karakter mendapatkan pemulihan dasar **+3 Energi**. Namun, jika di babak Malam pemain mengambil aksi tidur (*Tidur Nyenyak* atau *Power Nap*), Energi otomatis terisi penuh hingga **10/10**.
- **Pengurangan Joy Pasif:** Nilai Joy secara alami berkurang **-1 poin** sebagai representasi kelelahan rutinitas harian.
- **Pembersihan Kuota Reroll:** Kuota kocok ulang kartu tangan direset kembali menjadi **2 kali**.

### 2.4 Pergeseran Dinamika Stres Berdasarkan 3 Zona Beban Mental
Stres malam hari tidak bersifat acak, melainkan ditentukan secara presisi oleh jumlah akumulasi Beban Mental (*Mental Burden*) dari seluruh tugas yang sedang aktif di tangan pemain:
- **Zona 1: Terkendali (Beban Mental ≤ 5):**  
  Pemain mengelola tugas dengan rapi. Karakter merasa tenang sebelum tidur, menghasilkan **Stres Berkurang -1 poin**.
- **Zona 2: Waspada (Beban Mental 6 s.d. 7):**  
  Tugas mulai menumpuk namun masih berada di batas toleransi wajar. Stres berada dalam kondisi **Netral (Perubahan Stres = 0)**.
- **Zona 3: Overload / Kelebihan Beban (Beban Mental ≥ 8):**  
  Pemain menimbun terlalu banyak tugas aktif tanpa diselesaikan. Karakter merasa tertekan bahkan saat tidur, menghasilkan **Stres Bertambah +1 poin secara pasif**.

---

# BAB 3: ENSIKLOPEDIA 6 KARAKTER MAHASISWA & TRAIT KHUSUS

Pemain dapat memilih salah satu dari 6 karakter mahasiswa dengan latar belakang program studi, tipe kepribadian, gaya belajar, dan trait psikologis yang sangat berbeda:

### 3.1 Raden (CHR-01) — *Social Butterfly*
- **Fakultas / Program Studi:** Fakultas Ilmu Komunikasi / Hubungan Masyarakat (Humas)
- **MBTI / Total Beban SKS:** ENFJ / 20 SKS
- **Statistik Awal:** Energi: 9 | Joy: 6 | Stres: 0
- **Nama Trait:** *Social Butterfly*
- **Jadwal Muncul Tugas Akhir:** Transisi Midterm ke Peak (Cycle 8–9) [Tipe C: Penyeimbang]
- **Trait Positif:** Aksi istirahat berupa "Nongkrong" atau "Nongkrong Kemaleman" memberikan bonus **+2 Joy** tambahan dan **+7 Poin Pemahaman** acak ke salah satu mata kuliah.
- **Trait Negatif:** Konsumsi Energi bertambah **+1 ekstra** saat memainkan kartu teknik apapun di babak Malam (cepat lelah jika belajar larut malam sendirian).
- **Gaya Bermain:** Sangat cocok bagi pemain yang gemar menjaga kestabilan moral dan bersosialisasi; hindari belajar larut malam dan selesaikan tugas di babak pagi atau siang.

### 3.2 Nirmala (CHR-02) — *Nocturnal Muse*
- **Fakultas / Program Studi:** Fakultas Ilmu Budaya / Sastra Indonesia
- **MBTI / Total Beban SKS:** INFP / 21 SKS
- **Statistik Awal:** Energi: 7 | Joy: 5 | Stres: 1
- **Nama Trait:** *Nocturnal Muse*
- **Jadwal Muncul Tugas Akhir:** Chapter 3: Peak (Cycle 9–12) [Tipe B: Deadline Fighter]
- **Trait Positif:** Babak Malam melipatgandakan Pemahaman dan Progres tugas sebesar **1.75x (*Night Surge*)**. Memiliki peluang 15% memicu buff unik *"In A Mood"* (+15% Progres & Pemahaman ekstra sepanjang hari).
- **Trait Negatif:** Pada babak Pagi, kartu di tangan berkurang 1 (hanya memiliki 2 kartu tangan) dan pemulihan energi dari istirahat pagi dipotong 50%. Efektivitas pemahaman di babak Siang berkurang 10%.
- **Gaya Bermain:** Karakter spesialis malam hari (*night owl*). Simpan energi dan kartu besar untuk diledakkan di babak Malam; jangan memaksakan tugas berat di babak Pagi.

### 3.3 Celyn (CHR-03) — *Perfectionist Touch*
- **Fakultas / Program Studi:** Fakultas Seni Rupa dan Desain / Desain Komunikasi Visual (DKV)
- **MBTI / Total Beban SKS:** ISFP / 22 SKS
- **Statistik Awal:** Energi: 9 | Joy: 5 | Stres: 3
- **Nama Trait:** *Perfectionist Touch*
- **Jadwal Muncul Tugas Akhir:** Chapter 2: Midterm (Cycle 5–8) [Tipe A: Perencana Cepat]
- **Trait Positif:** Batas progres pengerjaan tugas dapat melampaui 100% hingga **120% (*Over-Cap Mastery*)**. Setiap tugas yang berhasil dikumpulkan pada progres 120% dijamin mendapatkan **Nilai A Mutlak**.
- **Trait Negatif:** Stres bertambah **+1 poin** setiap kali memainkan kartu teknik dengan progres dasar tinggi (11 poin ke atas). Efisiensi progres pengerjaan Tugas Akhir berkurang 5%.
- **Gaya Bermain:** Karakter pencetak nilai sempurna (*Grade Hunter*), namun sangat rentan terhadap lonjakan stres akibat perfeksionismenya. Wajib diimbangi dengan kartu penurun stres teratur.

### 3.4 Fabian (CHR-04) — *Pragmatic Hustler*
- **Fakultas / Program Studi:** Fakultas Ekonomi dan Bisnis / Manajemen Keuangan
- **MBTI / Total Beban SKS:** ENTJ / 24 SKS
- **Statistik Awal:** Energi: 10 | Joy: 4 | Stres: 1
- **Nama Trait:** *Pragmatic Hustler*
- **Jadwal Muncul Tugas Akhir:** Chapter 2: Midterm (Cycle 5–8) [Tipe A: Perencana Cepat]
- **Trait Positif:** Memulai permainan dengan kapasitas deck 8 kartu (memiliki kartu starter eksklusif *"Side Hustle"*). Tiap memainkan *Side Hustle*, memicu roll acak (peluang 0.5% joki tugas instan nilai A-, atau mendapatkan +3⚡ / +3 Joy / -3 Stres / +6 Pemahaman / +10 Progres).
- **Trait Negatif:** Tubuh tidak bisa dibohongi: jika pemain tidak melakukan aksi istirahat sama sekali dalam 1 cycle penuh (4 babak nugas terus), Energi berkurang **-2 poin** di pagi hari berikutnya.
- **Gaya Bermain:** Karakter dengan tempo permainan cepat, serba bisa, dan berorientasi hasil; pastikan menyisihkan 1 babak istirahat harian agar stamina tidak anjlok.

### 3.5 Divan (CHR-05) — *Reflective Learner*
- **Fakultas / Program Studi:** Fakultas Keguruan dan Ilmu Pendidikan / Pendidikan Bahasa Inggris
- **MBTI / Total Beban SKS:** ESFJ / 21 SKS
- **Statistik Awal:** Energi: 8 | Joy: 7 | Stres: 0
- **Nama Trait:** *Reflective Learner*
- **Jadwal Muncul Tugas Akhir:** Transisi Midterm ke Peak (Cycle 8–9) [Tipe C: Penyeimbang]
- **Trait Positif:** Poin Pemahaman dari seluruh aksi istirahat berwawasan (*Podcast*, *Membaca Novel*) meningkat **+150% (2.5x lipat)**. Seluruh aksi istirahat jenis apapun memberikan bonus ekstra **+2 Energi**.
- **Trait Negatif:** Kartu teknik belajar yang hanya memberikan progres tugas murni tanpa poin pemahaman mengalami penalti efisiensi progres sebesar **-15%**.
- **Gaya Bermain:** Gaya bermain seimbang antara relaksasi dan konseptualisasi materi. Sangat kuat dalam mengumpulkan pemahaman mata kuliah lewat waktu luang.

### 3.6 Sheva (CHR-06) — *Deep Architect*
- **Fakultas / Program Studi:** Fakultas Matematika dan Ilmu Pengetahuan Alam / Ilmu Komputasi (Informatika)
- **MBTI / Total Beban SKS:** INTJ / 23 SKS
- **Statistik Awal:** Energi: 8 | Joy: 5 | Stres: 2
- **Nama Trait:** *Deep Architect*
- **Jadwal Muncul Tugas Akhir:** Chapter 3: Peak (Cycle 9–12) [Tipe B: Deadline Fighter]
- **Trait Positif:** Saat kondisi buff *"The Zone"* menyala, efisiensi pengerjaan tugas melonjak drastis **+30%** dan diskon konsumsi Energi bertambah menjadi **-2⚡ per aksi**. Mengerjakan tugas skala Kecil mendapat bonus progres +10%.
- **Trait Negatif:** Benci basa-basi sosial: aksi istirahat "Nongkrong" justru mengurangi -1 Energi (bukan memulihkan). Namun menikmati istirahat pasif ("Tidur Kebablasan" memberi +3 Joy).
- **Gaya Bermain:** Karakter tipe penyendiri dengan fokus analitis mendalam (*hyperfocus*). Rancang kondisi agar selalu memicu *The Zone* (Joy ≥ 8, Stres ≤ 3) untuk melipatgandakan produktivitas.

### 3.7 Tabel Komparasi Statistik Awal Karakter

| ID | Nama Karakter | Jurusan | SKS | Energi Awal | Joy Awal | Stres Awal | Fokus Keunggulan |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **CHR-01** | Raden | Humas (FIKOM) | 20 | 9 / 10 | 6 / 10 | 0 / 10 | Pemulihan Joy & Pemahaman dari Nongkrong |
| **CHR-02** | Nirmala | Sastra (FIB) | 21 | 7 / 10 | 5 / 10 | 1 / 10 | Pengganda Progres & Pemahaman 1.75x di Malam |
| **CHR-03** | Celyn | DKV (FSRD) | 22 | 9 / 10 | 5 / 10 | 3 / 10 | Batas Progres 120% Jaminan Nilai A |
| **CHR-04** | Fabian | Manajemen (FEB) | 24 | 10 / 10 | 4 / 10 | 1 / 10 | Kartu Side Hustle & Starter Deck 8 Kartu |
| **CHR-05** | Divan | PBI (FKIP) | 21 | 8 / 10 | 7 / 10 | 0 / 10 | Pemahaman Istirahat 2.5x & Bonus +2⚡ |
| **CHR-06** | Sheva | Informatika (FMIPA) | 23 | 8 / 10 | 5 / 10 | 2 / 10 | Efisiensi Ekstrem Saat The Zone Aktif |

---

# BAB 4: SISTEM VITALS, STRES, DAN BEBAN MENTAL

### 4.1 Tiga Pilar Vital: Energi, Joy, dan Stres (Skala 0–10)
Setiap keputusan aksi yang diambil pemain akan langsung berinteraksi dengan tiga indikator vital utama karakter:
1. **Energi (0 s.d. 10):** Representasi stamina fisik dan konsentrasi. Setiap kartu teknik membutuhkan 2 hingga 5 poin Energi. Jika Energi tidak mencukupi, kartu tersebut tidak dapat dimainkan.
2. **Joy (0 s.d. 10):** Representasi suasana hati (*mood*), motivasi intrinsik, dan kebahagiaan. Mempertahankan Joy tinggi memberikan perlindungan moral dan bonus performa.
3. **Stres (0 s.d. 10):** Representasi tekanan mental, kecemasan deadline, dan kepenatan. Stres tinggi merusak kejernihan berpikir dan menurunkan produktivitas belajar.

### 4.2 Ambang Batas Kritis & Mekanik Khusus Vitals
- **Confidence Boost (Pemberat Kepercayaan Diri):**  
  Jika nilai **Joy berada di angka 8 ke atas (Joy ≥ 8)** saat tugas dievaluasi, pemain mendapatkan hak istimewa *Confidence Boost*. Dalam penentuan nilai huruf (*rollGrade*), sistem akan mengocok ulang (*reroll*) jika hasil nilai yang keluar berada di tier terendah.
- **High Stress Penalty (Penalti Stres Tinggi):**  
  Jika nilai **Stres mencapai angka 8 atau 9 (Stres ≥ 8)**, karakter mengalami kepanikan kognitif. Seluruh progres tugas yang dihasilkan kartu dipotong menjadi **0.85x (-15% efisiensi)**. Pada **Stres = 10**, efisiensi anjlok menjadi **0.65x (-35% efisiensi, atau 0.70x untuk Celyn)**.
- **Ambang Batas Kematian Mental (Game Over Triggers):**
  - **Burnout Kronis (END_07):** Jika nilai Stres menyentuh angka maksimal **10/10 selama 3 babak berturut-turut**, karakter ambruk secara medis dan permainan berakhir seketika (*Total Burnout*).
  - **Apathy Drop-Out (END_08):** Jika nilai Joy menyentuh angka minimal **0/10 selama 4 babak berturut-turut**, karakter kehilangan seluruh motivasi hidup dan memutuskan berhenti kuliah (*Apathy Drop-Out*).

### 4.3 Beban Mental (Mental Burden) Kumulatif & Regulasi 3 Zona
Beban Mental adalah representasi psikologis dari banyaknya tanggung jawab yang sedang dipikul di memori kerja karakter. Setiap tugas aktif menyumbang poin beban sesuai skala kesulitannya:
- Tugas Skala **Kecil:** menyumbang **1 poin** beban.
- Tugas Skala **Sedang:** menyumbang **2 poin** beban.
- Tugas Skala **Besar:** menyumbang **3 poin** beban.
- Tugas **Tugas Akhir:** menyumbang **4 poin** beban.

**Regulasi Transisi Harian 3 Zona:**  
- **Zona Terkendali (Beban ≤ 5):** Karakter merasa tenang; Stres berkurang **-1 poin** otomatis di pagi hari.
- **Zona Waspada (Beban 6–7):** Karakter sibuk namun adaptif; Stres bertahan **stabil / netral (0 delta)** di pagi hari.
- **Zona Overload (Beban ≥ 8):** Karakter kewalahan memikul terlalu banyak tugas; memicu penalti **+1 Stres pasif** setiap pagi hari. Mitigasi via penuntasan tugas atau *Drop* tugas reguler.

### 4.4 Beban Inisiasi (Unstarted Task Drag): Hukuman Menunda Memulai
Untuk menyimulasikan dampak nyata penundaan akademik (*procrastination drag*), mesin permainan menerapkan aturan **Beban Inisiasi**:
- Setiap tugas aktif yang masih berada pada progres **0%** memiliki penghitung waktu diam (*unstartedBabakCount*).
- Jika sebuah tugas dibiarkan menganggur pada progres **0% selama 4 babak berturut-turut (1 hari penuh)** sejak pertama kali muncul, tugas tersebut dianggap membebani pikiran bawah sadar dan **menambah +1 Beban Mental ekstra**.
- Beban ekstra ini hanya akan hilang jika pemain menyentuh tugas tersebut minimal satu kali hingga progresnya bertambah (**progres > 0%**).

---

# BAB 5: SISTEM DECKBUILDING DAN MEKANIKA KARTU TEKNIK

### 5.1 Siklus Kartu: Draw Pile, Hand, Discard, dan Exhaust
Mekanika inti permainan mengadopsi struktur *deckbuilding* roguelike:
- Pemain memulai dengan **Starter Deck berisi 7 kartu teknik** (8 kartu untuk Fabian).
- Di setiap awal babak, sistem menarik **3 kartu** ke tangan (*Hand*) dari *Draw Pile*.
- Kartu yang telah dieksekusi akan masuk ke *Discard Pile*.
- Jika *Draw Pile* kosong saat penarikan kartu dibutuhkan, seluruh kartu di *Discard Pile* akan dikocok ulang secara deterministik menggunakan *seeded RNG Mulberry32*.
- Kartu dengan label efek sekali pakai (*exhaust*) akan dipindahkan ke *Exhaust Pile* dan tidak dapat ditarik kembali hingga akhir run.

### 5.2 Kuota Reroll Harian & Reshuffle Otomatis
Jika 3 kartu di tangan pemain tidak sesuai dengan kebutuhan babak tersebut, pemain dapat menekan tombol **Reroll Hand**.
- Setiap pemain dibekali **2 kali kuota Reroll per Cycle**.
- Melakukan Reroll akan mengembalikan 3 kartu tangan ke tumpukan dan menarik 3 kartu pengganti baru.
- Kuota reroll yang tidak terpakai tidak dapat diakumulasikan ke hari berikutnya (akan direset menjadi 2 setiap pagi).

### 5.3 Transisi Chapter: Card Drafting (Pemilihan Kartu Baru)
Pada setiap akhir Chapter (setelah Cycle 4, Cycle 8, dan Cycle 12), pemain memasuki fase **Card Drafting (PG-05)**:
- Sistem menampilkan **3 pilihan kartu teknik baru** yang diambil secara acak dari database kartu berdasarkan tingkat kelangkaan (*Rarity*).
- Pemain memilih 1 kartu untuk dimasukkan secara permanen ke dalam deck guna memperkuat strategi belajar di babak-babak berikutnya.

### 5.4 Transisi Chapter: Deck Thinning (Pemangkasan Kartu)
Bersamaan dengan fase drafting di akhir Chapter, pemain juga mendapatkan akses ke **Deck Thinning Modal (PG-06)**:
- Pemain dapat memilih **1 kartu yang dianggap membebani atau kurang efektif** untuk dihapus secara permanen dari deck.
- Membuang kartu berbiaya tinggi atau berefek samping buruk akan meningkatkan probabilitas keluarnya kartu-kartu andalan di tangan.
- Kuota pemangkasan kartu dibatasi maksimal **1 kartu per transisi Chapter**.

### 5.5 Anatomi Visual Kartu Teknik Belajar (5 Angka Warna & Panel Inspektor)
Pada tampilan fisik kartu di dalam game (`public/assets/cards/`), terdapat **5 angka berwarna** tanpa label teks langsung agar ilustrasi kartu tetap bersih. Berikut adalah panduan posisi dan warna tanda angka pada kartu fisik (contoh: *Pomodoro Technique*):

1. **Lingkaran Kiri-Tengah di Garis Penggaris (Angka BIRU, mis. `-3`):**  
   Menunjukkan **Biaya Energi (`⚡`)** yang dikurangi saat kartu dimainkan (-2 s.d. -5 Energi). Jika Energi karakter kurang dari angka ini, kartu akan meredup dan terkunci.
2. **Lencana Gerigi Tengah di Garis Penggaris (Angka KUNING, mis. `+1`):**  
   Menunjukkan dampak perubahan **Joy / Mood (`☺`)** saat kartu dieksekusi.
3. **Lingkaran Kanan-Tengah di Garis Penggaris (Angka MERAH, mis. `+1`):**  
   Menunjukkan dampak perubahan **Stres (`!`)** saat kartu dieksekusi.
4. **Kertas Bergaris Tengah (Judul & Kotak Deskripsi):**  
   Menampilkan nama kartu teknik serta teks **Efek Khusus** atau **Priority Effect** (misal: *"Menambah +14% Pemahaman saat ini"*).
5. **Pita Roset Kiri-Bawah (Angka UNGU / PINK, mis. `+4`):**  
   Menunjukkan tambahan **Poin Pemahaman (`📘`)** yang langsung disalurkan ke mata kuliah dari tugas yang sedang dikerjakan.
6. **Pita Roset Kanan-Bawah (Angka HIJAU, mis. `+9`):**  
   Menunjukkan tambahan **Progres Pengerjaan (`⚒`)** yang langsung menambah bar penyelesaian tugas target di meja belajar.
7. **Panel Inspektor Kartu (Muncul saat Hover / Klik Kartu):**  
   Menampilkan informasi pelengkap: tingkat kelangkaan (*Rarity*), **Syarat Jam / Waktu** (`Bebas`, `Pagi`, `Siang`, `Sore`, atau `Malam`), serta penanda kartu **Sekali Pakai (Exhaust)**.

#### Contoh Kartu Teknik Unggulan:
- **TEK_01 (Pomodoro Technique):** Syarat: Bebas | Biaya: -3⚡ | Progres: +9 | Pemahaman: +4 | Joy: +1 | Stres: +1. Efek: Menambah +14% Pemahaman saat ini.
- **TEK_02 (Task Chunking):** Syarat: Bebas | Biaya: -4⚡ | Progres: +12 | Pemahaman: +0 | Joy: -1 | Stres: +2. Efek: Memecah target tugas besar menjadi 3 sub-tugas kecil yang mudah diselesaikan.
- **TEK_03 (Temptation Bundling):** Syarat: Bebas | Biaya: -3⚡ | Progres: +8 | Pemahaman: +3 | Joy: 0 | Stres: 0. Efek: *Priority Effect* — langsung mengunci nilai Stres dan Joy karakter tepat di angka 5 (kebal terhadap penalti stat lain di babak tersebut).
- **TEK_08 (The 10-Minute Rule):** Syarat: Bebas | Biaya: -2⚡ | Progres: +7 | Pemahaman: +2 | Joy: +2 | Stres: -1. Efek: Diskon -1 Energi jika dimainkan pada tugas yang masih 0% progres (kartu inisiasi unggulan).
- **TEK_09 (Eat That Frog!):** Syarat: Pagi | Biaya: -4⚡ | Progres: +14 | Pemahaman: +3 | Joy: +1 | Stres: +2. Efek: Hanya bisa dimainkan di babak Pagi; memberikan lonjakan progres besar pada tugas berbeban mental tertinggi.
- **TEK_13 (WOOP Framework):** Syarat: Bebas | Biaya: -2⚡ | Progres: +6 | Pemahaman: +5 | Joy: +2 | Stres: -2. Efek: Mengaktifkan perisai niat implementasi (*If-Then Planning*) yang menahan lonjakan stres dari kejadian kampus tak terduga maksimal menjadi +1.

### 5.6 Katalog Kartu Istirahat Cepat (Quick Rest)
Jika pemain kehabisan energi atau tidak ingin memainkan kartu teknik belajar, pemain dapat memilih opsi **Istirahat Cepat** yang ditarik dari database istirahat (`IST_01` s.d. `IST_08`):
- **IST_01 (Power Nap):** Rarity Tinggi | +5 Energi, +2 Joy, -3 Stres. Bonus: Jika babak Siang, bonus ekstra +4 Energi dan -2 Stres.
- **IST_02 (Tidur Nyenyak):** Rarity Sedang | +10 Energi (Penuh), +4 Joy, -6 Stres. Jika dimainkan di babak Malam, efek pemulihannya berlipat ganda 1.5x.
- **IST_03 (Tidur Kebablasan):** Rarity Rendah | +8 Energi, -3 Joy, +5 Stres. Resiko bangun panik: babak berikutnya otomatis terlewatkan (*skip*).
- **IST_04 (Podcast Berwawasan):** Rarity Sedang | +3 Energi, +3 Joy, -3 Stres, +6 Pemahaman ke 1 matkul acak.
- **IST_05 (Doomscrolling Medsos):** Rarity Tinggi | -2 Energi, +1 Joy, +4 Stres. Jebakan penundaan: efektivitas belajar selama 2 babak ke depan berkurang 20%.
- **IST_06 (Nongkrong Bareng Teman):** Rarity Sedang | +5 Energi, +6 Joy, -5 Stres. Jika Joy < 5, nilai Joy langsung diangkat ke tepat angka 8.
- **IST_07 (Nongkrong Kemaleman):** Rarity Rendah | -5 Energi, +9 Joy, -2 Stres. Hanya bisa di babak Malam; konsumsi energi di babak berikutnya menjadi 2x lipat.
- **IST_08 (Membaca Novel Ringan):** Rarity Sedang | +4 Energi, +5 Joy, -4 Stres, +4 Pemahaman matkul acak.

---

# BAB 6: SISTEM TUGAS KULIAH, MATKUL, DAN EVALUASI IPK

### 6.1 Skala Tugas & Masa Aktif (Lifespan Babak)
Tugas-tugas kuliah terikat secara spesifik pada program studi karakter yang dipilih. Tugas diklasifikasikan ke dalam 4 skala:

| Skala Tugas | Poin Beban Mental | Target Progres Dasar | Masa Aktif (*Lifespan*) | Karakteristik Tugas |
| :--- | :--- | :--- | :--- | :--- |
| **Kecil** | 1 Poin | 30 Poin | 20 Babak (5 Hari) | Tugas kuis mingguan, rangkuman jurnal, lembar kerja praktikum. |
| **Sedang** | 2 Poin | 50 Poin | 28 Babak (7 Hari) | Esai analitis, laporan survei lapangan, presentasi kelompok. |
| **Besar** | 3 Poin | 75 Poin | 40 Babak (10 Hari) | Makalah komprehensif, desain portofolio, proposal penelitian. |
| **Tugas Akhir (TA)** | 4 Poin | 100 Poin | 64 Babak (Hingga Cycle 16) | Skripsi / Proyek Akhir Kelulusan Mahasiswa. |

Jika sisa babak (*remainingBabak*) sebuah tugas menyentuh angka 0 sebelum tugas tersebut diserahkan, tugas akan berstatus **EXPIRED (Gugur)**, yang mengakibatkan nilai mata kuliah tersebut anjlok drastis ke huruf **E (0.0)**.

### 6.2 Shared Course Pool (Akumulasi Pemahaman per Mata Kuliah)
Dalam Jadwal-In!, poin pemahaman materi tidak dihitung per lembar tugas, melainkan dikumpulkan ke dalam wadah bersama per mata kuliah (**Shared Course Pool**):
- Skala pemahaman bergerak dari **0 hingga 120 poin**.
- Pemahaman materi diperoleh dari: menghadiri jadwal kuliah rutin, memainkan kartu teknik yang memuat atribut pemahaman, atau aksi istirahat edukatif.
- Semakin tinggi pemahaman mata kuliah, semakin tinggi persentase keberhasilan meraih nilai A saat tugas dikumpulkan.
- **Over-Cap Mastery (101 s.d. 120 Poin):** Jika pemahaman melampaui 100 poin, pemain mendapatkan status *Over-Cap Mastery* yang memberikan jaminan 100% meraih predikat unggul (A/A-).

### 6.3 Formula Progres Pengerjaan Tugas & Multiplier Pemahaman
Saat pemain mengeksekusi kartu teknik belajar, poin progres yang masuk ke tugas target dipengaruhi oleh rumus:

$$\text{Progres Masuk} = \text{Progres Dasar Kartu} \times \text{Multiplier Pemahaman} \times \text{Multiplier Stres}$$

1. **Multiplier Pemahaman:**
   - Pemahaman 0 s.d. 30: Multiplier bernilai **1.0x**.
   - Pemahaman 31 s.d. 70: Multiplier meningkat proporsional hingga **1.35x**.
   - Pemahaman 71 s.d. 100: Multiplier meningkat hingga **1.70x**.
   - Pemahaman 101 s.d. 120: Multiplier mencapai performa puncak **2.0x**.
2. **Multiplier Stres:**
   - Stres 0 s.d. 7: Normal (**1.0x**).
   - Stres 8 s.d. 9 (High Stress): Terkena penalti fokus (**0.85x**).
   - Stres 10 (Burnout): Efisiensi anjlok (**0.65x**, atau **0.70x** untuk Celyn CHR-03).

### 6.4 Penyerahan Tugas: Normal Submit vs The 85% Rule (Clutch Submit)
Saat progres tugas telah memenuhi syarat, tombol **"Kumpulkan!"** akan menyala:
1. **Normal Submit (Progres 100%):**  
   Tugas diserahkan dalam kondisi paripurna. Nilai huruf diundi murni berdasarkan akumulasi poin pemahaman mata kuliah terkait di *Shared Course Pool*.
2. **The 85% Rule / Clutch Submit (Khusus Tugas Akhir):**  
   Pada Chapter 4 (Cycle 13 s.d. 16), jika deadline sudah sangat sempit dan progres Tugas Akhir telah mencapai minimal **85%**, sistem membuka opsi darurat *The 85% Rule*. Pemain dapat langsung mengumpulkan Tugas Akhir seketika demi menyelamatkan kelulusan, dengan kompromi nilai hasil evaluasi diturunkan **1 tier lebih rendah** (misal hasil undian A turun menjadi B+, atau B turun menjadi C+).

### 6.5 Konversi Nilai Huruf dan Perhitungan IPK Akhir Berbobot SKS
Setiap mata kuliah memiliki bobot SKS (2 hingga 4 SKS). Nilai huruf dikonversi menjadi bobot angka baku perguruan tinggi:

| Nilai Huruf | Bobot Angka (Grade Point) | Predikat Akademik |
| :---: | :---: | :--- |
| **A** | 4.00 | Sangat Istimewa (Cum Laude Qualifier) |
| **A-** | 3.70 | Istimewa |
| **B+** | 3.30 | Sangat Baik |
| **B** | 3.00 | Baik |
| **B-** | 2.70 | Cukup Baik |
| **C+** | 2.30 | Cukup |
| **C** | 2.00 | Batas Minimal Kelulusan Standar |
| **C-** | 1.70 | Kurang (Tidak Memenuhi Syarat Lulus Matkul Wajib) |
| **D** | 1.00 | Sangat Kurang |
| **E** | 0.00 | Gagal Mutlak / Gugur (0 SKS Diakui) |

Perhitungan Indeks Prestasi Kumulatif (IPK) dihitung secara formal:

$$\text{IPK Akhir} = \frac{\sum (\text{Bobot Angka Matkul} \times \text{SKS Matkul})}{\sum \text{Total SKS Semester}}$$

---

# BAB 7: PERKULIAHAN, PRESENSI, DAN EVENT KAMPUS

### 7.1 Menghadiri Kuliah vs Risiko Bolos (Attendance Trap)
Di beberapa babak tertentu (ditandai dengan munculnya *Lecture Banner* kuning keemasan di atas layar), jadwal perkuliahan tatap muka sedang berlangsung:
- **Menghadiri Kuliah:** Mengonsumsi 3 Energi dan +1 Stres (0 Joy), tetapi memberikan **+20 Poin Pemahaman (+25 untuk Celyn CHR-03)** seketika ke mata kuliah terjadwal.
- **Memutuskan Bolos Kuliah:** Pilihan netral tanpa perubahan stat (0 Energi, 0 Joy, 0 Stres). Kuota toleransi bolos berkurang 1x.
- **Toleransi Bolos Sangat Ketat:** Kampus hanya memberikan toleransi bolos maksimal **1 KALI**. Begitu pemain bolos untuk kedua kalinya (**Bolos ≥ 2 kali**), dosen wali akan mencoret presensi mahasiswa dan permainan langsung berakhir seketika dengan kekalahan **END_09 (Terjegal Presensi)**.

### 7.2 Event Kampus Dinamis & Mekanisme Pilihan Buta (Blind Choice)
Secara berkala di awal babak Siang atau Sore, sistem akan memicu kejadian kampus tak terduga (*Campus Event Modal - PG-07*).
- Menghadirkan dilema nyata mahasiswa: ajakan nongkrong kawan lama, wifi kosan mati mendadak, tawaran kepanitiaan BEM, laptop mendadak lambat, atau godaan promo belanja tanggal kembar.
- **Sistem Pilihan Buta (*Covert Blind Choice*):** Angka pasti stat (+/- Energi, Joy, Stres) sengaja disembunyikan. Pilihan hanya menampilkan arahan nilai kualitatif (misal: `⚡ Stamina`, `📚 Akademik`, `😊 Mood`). Hal ini bertujuan agar keputusan pemain murni mencerminkan sikap dan prioritas regulasi diri mereka.

### 7.3 Perisai Regulasi Diri: WOOP Framework, Premortem, dan Flow State
Untuk menghadapi dampak negatif event kampus, pemain dapat memanfaatkan efek kartu teknik mental:
- **WOOP Framework (TEK_13):** Memasang niat implementasi mental (*Wish, Outcome, Obstacle, Plan*). Jika event tak terduga memberikan penalti stres berat (+3 atau +4), perisai WOOP akan menahan lonjakan stres tersebut hingga maksimal hanya bertambah **+1 poin**.
- **Premortem Analysis (TEK_14):** Menyiapkan mitigasi kegagalan sebelum memulai hari, membatalkan penalti kehilangan energi dari event tak terduga.
- **Flow State (TEK_29):** Melindungi karakter dari distraksi sosial; ajakan teman tidak akan mengurangi fokus belajar.

---

# BAB 8: PANDUAN SELURUH LAYAR ANTARMUKA (END-TO-END SCREEN GUIDE)

*(Catatan Presenter: Di setiap sub-bab berikut telah disediakan placeholder catatan tangkapan layar `[TANGKAPAN LAYAR: ...]`. Anda dapat mengganti teks catatan ini langsung dengan screenshot tampilan game yang sebenarnya).*

### 8.1 Layar Menu Utama (PG-01: Main Menu Screen)
`[TANGKAPAN LAYAR: Tampilan Halaman Depan Main Menu PG-01 dengan Meja Belajar Mahasiswa dan Tombol Pilihan Menu]`
- **Fungsi:** Titik masuk utama saat aplikasi dibuka pertama kali.
- **Elemen Antarmuka:**
  1. **Judul Game "Jadwal-In!":** Tipografi hangat Plus Jakarta Sans dengan nuansa stempel binder akademik.
  2. **Tombol "Mulai Semester Baru":** Tombol utama warna aksen kayu tua (`#3D2614`) untuk menuju ke pemilihan karakter.
  3. **Tombol "Lanjut Semester":** Hanya aktif jika terdapat data permainan tersimpan (*persisted run*) di memori lokal.
  4. **Tombol "Cara Bermain / Panduan":** Membuka pilihan membaca panduan teks cepat atau meluncurkan Mode Tutorial Interaktif.
  5. **Tombol "Galeri Ending & Arsip":** Membuka rekam jejak kelulusan dan daftar ending yang berhasil dikoleksi.
  6. **Tombol "Pengaturan Audio":** Membuka pengaturan volume dan preset suara latar.

### 8.2 Layar Pemilihan Karakter (PG-02: Character Select Screen)
`[TANGKAPAN LAYAR: Layar Pemilihan Karakter PG-02 yang menampilkan 6 Kartu Profil Mahasiswa, Trait, dan Rincian SKS]`
- **Fungsi:** Tempat pemain memilih identitas mahasiswa yang akan dimainkan.
- **Elemen Antarmuka:**
  1. **Katalog 6 Mahasiswa:** Kartu profil Raden, Nirmala, Celyn, Fabian, Divan, dan Sheva.
  2. **Panel Lembar Biodata (Dossier Mahasiswa):** Menampilkan rincian MBTI, program studi, total beban SKS (20 s.d. 24 SKS), serta distribusi stat awal (Energi, Joy, Stres).
  3. **Kotak Trait Khusus:** Penjelasan mendalam mengenai kekuatan unik (*positive trait*) dan kelemahan karakter (*negative trait*).
  4. **Daftar Mata Kuliah Semester:** Tabel rincian matkul yang wajib ditempuh beserta bobot SKS masing-masing.
  5. **Tombol "Pilih Karakter & Masuk Semester":** Mengonfirmasi pilihan dan menginisialisasi mesin permainan.

### 8.3 Layar Utama Permainan (PG-03: Gameplay Screen & Stage Layout)
`[TANGKAPAN LAYAR: Panggung Utama Permainan PG-03 dengan Tata Letak 16:9, HUD Atas, Kartu Tangan di Bawah, dan Tray Tugas di Tengah]`
- **Fungsi:** Panggung utama tempat 90% aktivitas dan keputusan permainan berlangsung.
- **Tata Letak & Z-Order (Komposisi Berlapis):**
  1. **Latar Belakang Meja Belajar (`CrystalBackdrop`):** Ilustrasi hangat meja belajar mahasiswa dengan buku, cangkir kopi, dan laptop.
  2. **HUD Bilah Atas (`GameplayTopBar`):**
     - Indikator Kalender: Menampilkan Cycle saat ini (1–16) dan badge Babak waktu (`Pagi`, `Siang`, `Sore`, `Malam`).
     - Tiga Gauge Vitals: Bar terisi cairan untuk Energi (emas), Joy (merah marun), dan Stres (ungu gelap).
     - Indikator Beban Mental: Gauge bertingkat (maksimal 6) yang menunjukkan total akumulasi beban tugas aktif.
     - Tombol Bantuan `[?]` dan Tombol Jeda `[Esc]`.
  3. **Area Tengah Layar:**
     - **Daftar Tugas Aktif (`TaskSidebarItem`):** Menampilkan kartu-kartu tugas yang sedang berjalan lengkap dengan bar progres, indikator deadline, dan tombol penyerahan (*Turn In*).
     - **Baki Kondisi Aktif (`ConditionTray`):** Badge buff dan debuff yang sedang mempengaruhi karakter (mis. *The Zone*, *High Stress*, *Task Freeze*).
  4. **Area Bawah Layar (`GameplayBottomControls` & `CardFan`):**
     - **Kipas Kartu Tangan (Card Fan):** 3 kartu teknik yang ditarik untuk babak tersebut.
     - **Panel Inspektur Kartu (`CardInspectorPanel`):** Rincian penjelasan kartu yang sedang dipilih/disorot kursor.
     - **Tombol Aksi Cepat:** Tombol "Istirahat Cepat" dan tombol "Reroll Kartu" (menampilkan sisa kuota reroll).
     - **Tombol Eksekusi "Kerjakan!":** Tombol emas besar untuk menjalankan kartu yang dipilih ke tugas sasaran.
  5. **Dock Samping Kanan (`CrystalEdgeDock`):**
     - Tab cepat untuk membuka **Action Log**, **Deck Tracker**, dan shortcut tombol **[Tab]** untuk membuka **Transkrip Akademik**.

### 8.4 Sidebar Akademik & Transkrip KHS (PG-04: Academic Sidebar Drawer)
`[TANGKAPAN LAYAR: Sliding Drawer PG-04 Menampilkan Buku Transkrip Nilai Akademik, Nilai Sementara, dan Capaian SKS]`
- **Fungsi:** Buku nilai digital mahasiswa yang dapat dibuka kapan saja dengan menekan tombol `[Tab]` pada keyboard atau mengklik tab dock kanan.
- **Elemen Antarmuka:**
  1. **Ringkasan IPK Sementara:** Estimasi capaian indeks prestasi kumulatif berdasarkan tugas yang telah selesai.
  2. **Tabel Mata Kuliah:** Rincian seluruh matkul semester ini, bobot SKS, tingkat pemahaman materi yang sudah terkumpul (0–120 pt), dan nilai huruf sementara.
  3. **Status Kelulusan Tugas Akhir:** Bar pelacak progres skripsi/Tugas Akhir menuju ambang minimal 85% atau 100%.

### 8.5 Modal Drafting Kartu (PG-05: Card Draft Modal)
`[TANGKAPAN LAYAR: Tampilan Modal Card Drafting PG-05 dengan 3 Pilihan Kartu Teknik Baru saat Transisi Chapter]`
- **Fungsi:** Muncul pada akhir Chapter 1, 2, dan 3 untuk menambahkan variasi strategi ke dalam deck pemain.
- **Elemen Antarmuka:** 3 kartu teknik baru berukuran besar. Pemain dapat membaca detail efek, kebutuhan energi, dan bonusnya sebelum mengklik salah satu kartu untuk ditambahkan ke deck.

### 8.6 Modal Pemangkasan Kartu (PG-06: Deck Thinning Modal)
`[TANGKAPAN LAYAR: Tampilan Modal Deck Thinning PG-06 untuk Memilih 1 Kartu yang Ingin Dihapus Permanen]`
- **Fungsi:** Muncul setelah fase drafting kartu di pergantian chapter.
- **Elemen Antarmuka:** Menampilkan seluruh kartu yang saat ini ada di dalam deck pemain. Pemain dapat memilih 1 kartu yang dinilai membebani atau tidak cocok dengan strategi karakter untuk dibuang secara permanen.

### 8.7 Modal Kejadian Kampus (PG-07: Campus Event Modal)
`[TANGKAPAN LAYAR: Pop-up Event Kampus PG-07 dengan Narasi Kejadian Dinamis dan Tombol Pilihan Buta Kualitatif]`
- **Fungsi:** Menampilkan dinamika sosial dan peristiwa tak terduga di lingkungan universitas.
- **Elemen Antarmuka:** Narasi cerita ilustratif, 2 hingga 3 pilihan sikap mahasiswa dengan indikator arah konsekuensi kualitatif (`Stamina`, `Mood`, `Akademik`), serta tombol konfirmasi pilihan.

### 8.8 Banner Perkuliahan (PG-08: Lecture Banner)
`[TANGKAPAN LAYAR: Spanduk Emas Banner Perkuliahan PG-08 yang Muncul Memberitahukan Jadwal Kuliah]`
- **Fungsi:** Spanduk animasi elegan yang muncul di bagian atas layar saat babak tersebut memiliki jadwal kelas tatap muka, memberikan opsi menghadiri kelas atau mengambil risiko bolos kuliah.

### 8.9 Pengaturan Audio & Ambience (PG-09: Audio Settings Modal)
`[TANGKAPAN LAYAR: Modal Audio Settings PG-09 dengan Slider Volume dan 4 Pilihan Preset Suara Ambience]`
- **Fungsi:** Mengatur pengalaman audio imersif selama belajar.
- **Elemen Antarmuka:** Slider volume Master, BGM, dan SFX; tombol Mute; toggle *Focus Ducking*; serta tombol pilihan 4 Preset Ambience Belajar.

### 8.10 Menu Jeda Permainan (PG-10: Pause Menu)
`[TANGKAPAN LAYAR: Tampilan Menu Jeda PG-10 Berlatar Scrim Hangat Solid dengan Pilihan Menu]`
- **Fungsi:** Diakses melalui tombol `[Esc]` untuk menghentikan sementara jalannya simulasi.
- **Elemen Antarmuka:** Tombol Lanjut Belajar, Panduan Bantuan Cepat, Restart Semester, dan Simpan & Keluar ke Menu Utama.

### 8.11 Layar Hasil Akhir Semester (PG-11: Ending Screen)
`[TANGKAPAN LAYAR: Layar Ending PG-11 Menampilkan Piagam Kelulusan/Surat DO, Transkrip KHS Final, dan Cermin MAPS-15]`
- **Fungsi:** Klimaks akhir permainan yang menampilkan evaluasi komprehensif perjalanan 16 hari mahasiswa.
- **Elemen Antarmuka:**
  1. **Kartu Gelar Ending:** Menampilkan nomor ending (`END_01` s.d. `END_10`), judul epilog puitis, tier kelulusan (S/A/B/C/F), dan kutipan refleksi diri.
  2. **Transkrip KHS Final:** Tabel resmi nilai huruf akhir per mata kuliah, total SKS yang lulus, dan angka mutlak IPK akhir.
  3. **Tab Cermin Perilaku MAPS-15:** Skor evaluasi 3 dimensi regulasi diri (Inisiasi Tugas, Manajemen Waktu, Ketekunan Fokus) lengkap dengan bukti perilaku bermain konkret.
  4. **Kode Telemetri Mahasiswa:** Kode unik ringkas yang dapat disalin untuk pelaporan evaluasi pelatihan atau riset psikologi.
  5. **Tombol Navigasi:** Tombol "Mulai Semester Baru" dan "Kembali ke Menu Utama".

---

# BAB 9: TUTORIAL INTERAKTIF LANGKAH DEMI LANGKAH

Jadwal-In! dilengkapi dengan modul **Mode Tutorial Interaktif** terintegrasi yang memanfaatkan *sandbox state engine* dan pustaka *Driver.js* dengan tema khusus lembaran kertas akademik.

### 9.1 Tur Antarmuka Terpandu (8 Langkah Sorotan Utama)
Saat pemain memilih "Tutorial Interaktif" dari menu utama, sistem akan mengunci layar ke kondisi simulasi terpandu menggunakan karakter Raden di Cycle 1 Pagi:

1. **Langkah 1: Sorotan Bar Vitals (`#tutorial-vitals`)**  
   *Judul:* "Indikator Vital Mahasiswa"  
   *Penjelasan:* Mengarahkan perhatian pemain ke 3 bar stat utama (Energi, Joy, Stres) dan Beban Mental. Pemain diajarkan aturan emas: jangan biarkan Stres menyentuh 10 dan jangan biarkan Joy menyentuh 0.
2. **Langkah 2: Sorotan Kalender & Babak (`#tutorial-cycle-phase`)**  
   *Judul:* "Kalender Semester & Waktu"  
   *Penjelasan:* Menjelaskan struktur 16 Hari (Cycle) dan pembagian 4 babak harian (Pagi, Siang, Sore, Malam).
3. **Langkah 3: Sorotan Daftar Tugas Aktif (`#tutorial-active-tasks`)**  
   *Judul:* "Daftar Tugas Perkuliahan"  
   *Penjelasan:* Menunjukkan tugas yang sedang berjalan (contoh: Rangkuman Jurnal). Pemain diajarkan cara mengklik kartu tugas untuk menjadikannya sasaran belajar.
4. **Langkah 4: Sorotan Tangan Kartu Teknik (`#tutorial-hand-cards`)**  
   *Judul:* "Kartu Teknik Belajar"  
   *Penjelasan:* Mengenalkan 3 kartu teknik di tangan yang ditarik dari deck pemain di awal babak.
5. **Langkah 5: Sorotan Panel Inspektur Kartu (`#tutorial-card-inspector`)**  
   *Judul:* "Detail Efek & Biaya Kartu"  
   *Penjelasan:* Menunjukkan bagaimana membaca konsumsi energi, penambahan progres, poin pemahaman, serta syarat waktu pada kartu yang dipilih.
6. **Langkah 6: Sorotan Aksi Cepat & Reroll (`#tutorial-quick-actions`)**  
   *Judul:* "Istirahat Cepat & Kocok Ulang"  
   *Penjelasan:* Menjelaskan fungsi tombol "Istirahat Cepat" saat kehabisan energi dan tombol "Reroll" jika kartu tangan tidak sesuai rencana.
7. **Langkah 7: Sorotan Tombol Eksekusi (`#tutorial-execute-button`)**  
   *Judul:* "Tombol 'Kerjakan!'"  
   *Penjelasan:* Menunjukkan tombol emas untuk mengeksekusi kartu ke tugas yang dipilih dan memajukan waktu ke babak berikutnya.
8. **Langkah 8: Sorotan Edge Dock & Shortcut [Tab] (`#tutorial-edge-dock`)**  
   *Judul:* "Terminal Samping & Transkrip [Tab]"  
   *Penjelasan:* Mengajarkan pemain cara membuka pelacak kartu (*Deck Tracker*), riwayat aksi (*Action Log*), dan tombol keyboard `[Tab]` untuk membuka Transkrip Nilai Akademik.

### 9.2 Simulasi Siklus Hari Pertama (Guided Demo Cycle 1: Pagi hingga Malam)
Setelah tur 8 langkah selesai, sistem mengaktifkan petunjuk misi interaktif (*Quest Helper*) di layar yang memandu pemain memainkan 1 siklus penuh hari pertama:
- **Babak Pagi:** "Tugas Pertama: Klik kartu *Pomodoro Technique* di tangan, klik tugas *Rangkuman Jurnal* di daftar tugas, lalu tekan tombol 'Kerjakan!'."
- **Babak Siang:** "Manajemen Energi: Perhatikan penurunan energimu. Manfaatkan tombol *Istirahat Cepat* untuk mengambil *Power Nap* memulihkan stamina, atau mainkan kartu penyeimbang stres."
- **Babak Sore:** "Penuntasan Tugas: Mainkan kartu teknik belajar sekali lagi pada *Rangkuman Jurnal* hingga bar progres mencapai 100%, lalu klik tombol 'Kumpulkan!' untuk menyerahkan tugas."
- **Babak Malam:** "Evaluasi Harian: Babak malam menutup hari pertamamu. Ambil aksi istirahat malam (*Tidur Nyenyak*) untuk menyongsong transisi hari kedua dengan energi penuh 10/10."

### 9.3 Transisi dari Tutorial ke Permainan Sesungguhnya
Begitu siklus malam selesai, muncul modal **Tutorial Completion Modal**:
- Memberikan ucapan selamat atas keberhasilan memahami dasar-dasar regulasi akademik.
- Dua opsi navigasi: **"Mulai Semester Baru"** (langsung menuju layar pemilihan 6 karakter) atau **"Kembali ke Menu Utama"**.
- Data permainan asli pemain yang tersimpan di memori lokal tetap aman 100% karena mode tutorial beroperasi di dalam ruang terisolasi (*sandbox*).

---

# BAB 10: BEDAH LENGKAP 10 ENDING (HIERARKI, PERSYARATAN, DAN EPILOG)

Permainan memiliki **10 varian Ending** yang dievaluasi secara sekuensial hierarkis oleh mesin game (`ending.ts`) saat semester berakhir:

```
                  [SEMESTER BERAKHIR (Cycle 16 Selesai)]
                                   │
                ┌──────────────────┴──────────────────┐
                ▼                                     ▼
        [KONDISI DEFEAT?]                     [KONDISI VICTORY?]
   (Stres 10x3? Joy 0x4? Bolos ≥2? TA <85%?)  (TA ≥85% & IPK ≥2.00)
                │                                     │
   ┌────────────┼────────────┐           ┌────────────┼────────────┐
   ▼            ▼            ▼           ▼            ▼            ▼
END_07        END_08       END_09      END_01       END_02       END_03
Total        Apathy      Attendance   Golden        Hollow      Balanced
Burnout     Drop-Out        Trap     Graduate      Achiever      Journey
 (F)          (F)           (F)        (S)           (A)           (A)
                             │                        │
                           END_10                   END_04 / 05 / 06
                         Unfinished                 Pragmatic / Clutch /
                          Semester                    Barely Made It
                            (F)                          (B / B / C)
```

### 10.1 Enam Ending Kemenangan (Victory)

#### 1. END_01: Mahakarya Paripurna (The Golden Graduate) — Tier S
- **Syarat Mutlak:** Tugas Akhir Tuntas (100%) | IPK Akhir ≥ 3.51 (Cum Laude) | Joy Akhir ≥ 7 | Stres Akhir ≤ 4.
- **Epilog:** Di hari wisuda, namamu dipanggil dengan predikat Cum Laude diiringi riuh tepuk tangan auditorium. Kamu melangkah ke panggung tidak hanya dengan transkrip nilai berkilau, tetapi juga senyum lepas, tubuh bugar, dan sahabat-sahabat yang bangga di tribun.
- **Refleksi Psikologis:** *"Kamu membuktikan bahwa mengejar prestasi tertinggi tidak harus mengorbankan kewarasan jiwa."*

#### 2. END_02: Kemenangan yang Hampa (The Hollow Achiever) — Tier A
- **Syarat Mutlak:** Tugas Akhir Tuntas (100%) | IPK Akhir ≥ 3.51 | Mengalami krisis batin: Joy Akhir ≤ 3 ATAU Stres Akhir ≥ 8.
- **Epilog:** Piagam kehormatan ada di genggamanmu, tetapi tatapan matamu kosong menatap lantai auditorium. Tubuhmu gemetar menahan sisa kelelahan berbulan-bulan, kepalamu masih berdenyut memikirkan tugas, dan kamu menyadari kamu telah lama lupa bagaimana rasanya tertawa tulus.
- **Refleksi Psikologis:** *"Kamu menaklukkan puncak akademik, namun membayar harganya dengan separuh jiwamu."*

#### 3. END_03: Harmoni Kehidupan (The Balanced Journey) — Tier A
- **Syarat Mutlak:** Tugas Akhir Tuntas (100%) | IPK Akhir 3.00 s.d. 3.50 | Joy Akhir ≥ 6 | Stres Akhir ≤ 7.
- **Epilog:** Nilaimu sangat memuaskan, meski bukan yang tertinggi di angkatan. Malam setelah sidang, kamu merayakannya dengan makan mi instan bersama teman-teman kostan hingga larut, mengenang betapa serunya kalian saling menguatkan di tengah terpaan tugas.
- **Refleksi Psikologis:** *"Bukan tentang menjadi yang paling sempurna, melainkan tentang bertahan dengan hati yang utuh."*

#### 4. END_04: Pragmatis Bertahan (The Pragmatic Survivor) — Tier B
- **Syarat Mutlak:** Tugas Akhir Tuntas (100%) | IPK Akhir 2.76 s.d. 2.99 | Joy Akhir 4 s.d. 6 | Stres Akhir ≤ 7.
- **Epilog:** Ijazah tetaplah ijazah. Kamu tidak pernah mengejar pujian dosen atau ambisi yang muluk-muluk; bagimu, yang terpenting adalah menuntaskan tanggung jawab tepat waktu tanpa membuat hidupmu sengsara. Langkah kakimu santai keluar dari gerbang kampus.
- **Refleksi Psikologis:** *"Dunia nyata tidak hanya menanyakan angka di kertas, tapi ketangguhanmu berdiri setelah badai."*

#### 5. END_05: Penyelamat Detik Terakhir (The 85% Clutch) — Tier B
- **Syarat Mutlak:** Menyerahkan Tugas Akhir melalui *The 85% Rule* (Progres TA ≥ 85% di Chapter 4) | IPK Akhir ≥ 2.00 | Joy & Stres Bebas.
- **Epilog:** Jam dinding menunjukkan pukul 23.59 saat tombol submit kamu tekan dengan napas terengah-engah. Tugas Akhirmu jauh dari kata sempurna dan ada bab yang belum sempat dirapikan, namun keputusanmu untuk berkompromi justru menyelamatkan masa depanmu.
- **Refleksi Psikologis:** *"Perfeksionisme membunuh waktu, tetapi keberanian mengambil jalan pintas menyelamatkan hidupmu."*

#### 6. END_06: Lulus Tertatih (Barely Made It) — Tier C
- **Syarat Mutlak:** Tugas Akhir Tuntas (100%) | IPK Akhir 2.00 s.d. 2.75 | Joy Akhir < 4 atau Stres Akhir ≤ 9.
- **Epilog:** Nilai kelulusanmu berada tepat di batas bibir jurang regulasi kampus. Kamu tahu perjalanan semester ini penuh luka, penyesalan, dan malam-malam tanpa tidur, tetapi satu hal yang pasti: kamu tidak menyerah sampai baris terakhir tertulis.
- **Refleksi Psikologis:** *"Lulus bersyarat tetaplah sebuah kelulusan. Mulailah lembaran baru dengan ritme yang lebih bijak."*

---

### 10.2 Empat Ending Kekalahan (Defeat)

#### 7. END_07: Tumbang di Garis Tempur (The Total Burnout) — Tier F
- **Pemicu Utama:** Nilai Stres mencapai angka maksimal **10/10 selama 3 babak berturut-turut**.
- **Epilog:** Di suatu malam di kamar kost yang temaram, tanganmu berhenti mengetik. Dada terasa sesak, pandangan mengabur, dan alarm tubuhmu mematikan paksa seluruh fungsi kesadaranmu. Kamu harus dibawa ke klinik dan dokter menyarankan istirahat medis total tanpa kompromi.
- **Refleksi Psikologis:** *"Tubuh dan pikiran memiliki batas toleransi mutlak. Saat kamu menolak berhenti, tubuhmu yang akan memaksamu."*

#### 8. END_08: Jiwa yang Membeku (The Apathy Drop-Out) — Tier F
- **Pemicu Utama:** Nilai Joy berada di angka minimal **0/10 selama 4 babak berturut-turut**.
- **Epilog:** Layar laptop menyala menampilkan dokumen tugas yang masih kosong, tetapi kamu hanya menatapnya tanpa emosi. Rasa cemas telah berganti dengan kekosongan total (mati rasa). Kamu menutup laptop, menarik selimut, dan membiarkan batas waktu semester terlewat begitu saja.
- **Refleksi Psikologis:** *"Kehilangan motivasi dan kebahagiaan jauh lebih berbahaya bagi seorang pembelajar daripada nilai ujian yang buruk."*

#### 9. END_09: Terjegal Presensi (The Attendance Trap) — Tier F
- **Pemicu Utama:** Mengambil keputusan bolos kuliah tatap muka sebanyak **2 kali atau lebih (Bolos ≥ 2)**.
- **Epilog:** Kamu membuka portal akademik kampus dan mendapati namamu telah dicoret dari daftar ujian mata kuliah utama dengan huruf 'E' merah tebal. Alasanmu mengejar tugas mungkin logis bagimu, namun birokrasi kampus tidak pernah memiliki toleransi untuk ketidakhadiran berulang.
- **Refleksi Psikologis:** *"Kehadiran fisik adalah bentuk komitmen paling mendasar yang tidak bisa digantikan oleh kecerdasan semata."*

#### 10. END_10: Karya yang Menggantung (The Unfinished Semester) — Tier F
- **Pemicu Utama:** Semester resmi berakhir (Cycle 16 Malam selesai), namun progres pengerjaan Tugas Akhir masih berada **di bawah 85% (TA < 85%)**.
- **Epilog:** Semester resmi ditutup hari ini, sementara Tugas Akhirmu masih teronggok dalam bentuk draft setengah jadi. Dosen pembimbing menggelengkan kepala saat kamu meminta perpanjangan waktu. Kamu harus mengulang semester depan bersama adik tingkat.
- **Refleksi Psikologis:** *"Menunda bukan berarti menyelesaikan; waktu di kalender kampus tidak akan pernah menunggu kesiapanmu."*

---

# BAB 11: FITUR PENDUKUNG (SIDE FEATURES & QUALITY OF LIFE)

### 11.1 Audio Engine Web Audio & 4 Preset Ambience Belajar
Jadwal-In! menggunakan mesin audio prosedural berbasis *Web Audio API* sintetis tanpa ketergantungan file eksternal yang berat. Pemain dapat memilih **4 Preset Ambience Belajar** di menu pengaturan audio (`AudioSettingsModal`):
1. **Lo-Fi Cozy Study (Default):** Paduan akor piano elektrik hangat bertempo santai dengan tekstur derau vinyl lembut, menciptakan suasana kamar kos yang tenang.
2. **Kafe Kampus Ramai:** Paduan suara denting cangkir kopi, gumam obrolan lembut di kejauhan, dan ritme musik akustik santai khas kedai kopi dekat fakultas.
3. **Hujan & Perpustakaan:** Suara rintik hujan lembut di balik jendela kaca berpadu dengan gesekan lembaran kertas buku perpustakaan.
4. **Hening Malam Kamar Kos:** Nada drone ambient statis rendah bernuansa malam larut dengan detak jam dinding mekanik yang lambat.

### 11.2 Fitur Focus Ducking
Sistem dilengkapi dengan fitur cerdas **Focus Ducking**. Saat pemain sedang membuka panel inspektur kartu untuk membaca rincian teknik atau sedang mempertimbangkan pilihan event kampus, volume latar musik (*BGM Ambience*) akan otomatis mengecil sebesar 35% agar pemain dapat berkonsentrasi membaca tanpa kebisingan.

### 11.3 Action Log (Buku Catatan Log Kronologis)
Terletak pada dock samping kanan layar, modal ini mencatat seluruh rekam jejak keputusan secara kronologis per babak:
- Kartu teknik apa yang dimainkan dan berapa poin progres/pemahaman yang dihasilkan.
- Kapan aksi istirahat diambil dan perubahan stat yang terjadi.
- Pilihan event kampus apa yang diambil beserta dampaknya.
- Notifikasi munculnya tugas baru atau perubahan kondisi mental karakter.

### 11.4 Deck Viewer (Pelacak Tumpukan Kartu Lengkap)
Pemain dapat membuka **Deck Viewer Modal** kapan saja untuk memeriksa status seluruh kartu yang dimilikinya:
- **Tumpukan Tarik (Draw Pile):** Kartu-kartu yang masih mengantre untuk ditarik di babak-babak selanjutnya.
- **Tumpukan Buang (Discard Pile):** Kartu-kartu yang sudah dimainkan dan akan dikocok kembali saat tumpukan tarik habis.
- **Tumpukan Hangus (Exhaust Pile):** Kartu-kartu sekali pakai yang telah keluar dari putaran permainan semester ini.

### 11.5 Galeri Ending & Arsip Riwayat Semester (Archive Gallery)
Diakses melalui Menu Utama atau Layar Ending:
- **Galeri 10 Ending:** Kartu koleksi visual untuk 10 ending. Ending yang belum pernah diraih pemain akan terkunci dengan siluet gembok misterius.
- **Arsip Run Selesai:** Rekap riwayat semester yang pernah diselesaikan pemain di masa lalu, memuat tanggal main, karakter yang digunakan, perolehan IPK akhir, skor akhir, dan profil evaluasi MAPS-15.
- **Tombol Reset Arsip (Fasilitator):** Fitur khusus fasilitator pelatihan untuk membersihkan data sesi saat berganti kelompok peserta pelatihan.

### 11.6 Tombol Pintasan Keyboard (Hotkeys & Accessibility)
Untuk mempercepat navigasi dan kenyamanan bermain layaknya software produktivitas:
- **Tombol `[Tab]`:** Membuka atau menutup *Academic Sidebar & Transkrip KHS* secara instan.
- **Tombol `[Esc]`:** Membuka atau menutup *Pause Menu* (Menu Jeda).
- **Tombol `[Space]` / `[Enter]`:** Menjalankan tombol aksi utama (*Kerjakan!*) saat kartu dan tugas telah dipilih.

---

# BAB 12: PANDUAN STRATEGI & ANALISIS REGULASI DIRI MAHASISWA

### 12.1 Strategi Berdasarkan Chapter

#### 1. Chapter 1: Orientasi (Cycle 1 s.d. 4) — *Pondasi Pemahaman & Anti-Drag*
- **Hindari Unstarted Task Drag:** Jangan biarkan tugas baru berdiam diri di progres 0% lebih dari 3 babak. Begitu tugas muncul, segera sentuh minimal satu kali menggunakan kartu berbiaya ringan (*Pomodoro* atau *The 10-Minute Rule*) agar tidak memicu penalti Beban Inisiasi.
- **Hadiri Kuliah Tatap Muka:** Di chapter awal, menghadiri kuliah adalah sumber poin pemahaman termurah. Bangun *Shared Course Pool* hingga mencapai minimal 30–40 poin di setiap mata kuliah.

#### 2. Chapter 2: Midterm (Cycle 5 s.d. 8) — *Manajemen Beban & Draft Pertama*
- **Kendalikan Beban Mental:** Di chapter ini, tugas skala Sedang dan Besar mulai berdatangan. Jaga agar total beban tugas aktif tidak melampaui angka 6. Segera kumpulkan tugas-tugas kecil yang sudah selesai untuk mengosongkan ruang beban mental.
- **Pilih Kartu Perencanaan saat Drafting:** Di akhir Cycle 4, prioritaskan memilih kartu yang memiliki efek pemecah beban atau mitigasi stres (misal: *Task Chunking*, *WOOP Framework*, atau *Matriks Eisenhower*).

#### 3. Chapter 3: Peak (Cycle 9 s.d. 12) — *Pemicuan The Zone & Cicil Skripsi*
- **Nyalakan The Zone:** Upayakan menjaga Joy ≥ 8 dan Stres ≤ 3 di sore hari. Saat *The Zone* aktif di malam hari, kamu akan mendapatkan bonus progres +4 dan diskon energi -1⚡ per kartu.
- **Mulai Cicil Tugas Akhir:** Tugas Akhir memiliki target 100 poin progres. Mulailah mencicil minimal 10–15 poin per hari agar tidak menumpuk di chapter akhir.

#### 4. Chapter 4: Finale (Cycle 13 s.d. 16) — *Kalkulasi Kelulusan & Clutch Submit*
- **Evaluasi Ambang 85%:** Jika di Cycle 15 progres Tugas Akhirmu baru mencapai 85% dan sisa energimu menipis, jangan memaksakan mengejar 100% jika itu berisiko memicu *Burnout* (Stres 10). Gunakan *The 85% Rule (Clutch Submit)* untuk mengunci kelulusan.
- **Amankan Mata Kuliah Bernilai Rendah:** Periksa KHS via tombol `[Tab]`. Jika ada mata kuliah yang nilai sementaranya masih C- atau D, segera mainkan kartu pemahaman di mata kuliah tersebut untuk mendongkrak IPK di atas 2.00.

---

### 12.2 Manajemen Kartu Teknik Berdasarkan 4 Arketipe Prokrastinasi

Berdasarkan data riset psikologi MAPS-15, mahasiswa cenderung tergolong ke dalam 4 arketipe prokrastinasi. Berikut rekomendasi kartu penawarnya di dalam game:

1. **Arketipe "The Hesitant" (Ragu Memulai / Overthinking):**  
   - *Ciri:* Selalu menunda menyentuh tugas baru karena merasa materi terlalu sulit atau takut salah.  
   - *Kartu Kunci:* **TEK_08 (The 10-Minute Rule)**, **TEK_31 (5-Second Rule)**, dan **TEK_09 (Eat That Frog!)**.  
   - *Taktik:* Paksa diri memulai tugas di babak Pagi dengan komitmen durasi singkat tanpa memikirkan hasil akhir sempurna.
2. **Arketipe "The Deadliner" (Pencari Sensasi Deadline):**  
   - *Ciri:* Baru mulai bekerja saat sisa babak tinggal 1 hari, mengandalkan begadang dan lonjakan adrenalin malam.  
   - *Kartu Kunci:* **TEK_02 (Task Chunking)**, **TEK_12 (Time Blocking)**, dan **TEK_28 (Ivy Lee Method)**.  
   - *Taktik:* Pecah target tugas besar menjadi 3 bagian kecil sejak hari pertama tugas diterima.
3. **Arketipe "The Swapper" (Suka Mengalihkan Tugas):**  
   - *Ciri:* Sibuk mengerjakan hal-hal remeh (membersihkan meja, membaca novel, merapikan file) untuk menghindari tugas utama yang berbobot besar.  
   - *Kartu Kunci:* **TEK_25 (Matriks Eisenhower)**, **TEK_10 (Prinsip Pareto 80/20)**, dan **TEK_11 (The 1-3-5 Rule)**.  
   - *Taktik:* Kunci prioritas harian pada tugas berbobot SKS tertinggi sebelum menyentuh tugas lainnya.
4. **Arketipe "The Strategic" (Regulator Diri Unggul):**  
   - *Ciri:* Mampu menyeimbangkan istirahat, belajar, dan mengontrol stres secara konsisten.  
   - *Kartu Kunci:* **TEK_13 (WOOP Framework)**, **TEK_01 (Pomodoro Technique)**, dan **TEK_29 (Flow State Sprint)**.  
   - *Taktik:* Pertahankan ritme *The Zone* dan bidik pencapaian *Ending 01 (Mahakarya Paripurna - Cum Laude)*.

---

### 12.3 Rangkuman Golden Rules Mahasiswa Berprestasi
1. **Aturan Presensi:** Jangan pernah bolos kuliah lebih dari 1 kali.
2. **Aturan Beban Mental:** Jaga total beban mental aktif selalu di bawah 6 poin agar tidur malammu mengurangi stres.
3. **Aturan Tidur Malam:** Ambil aksi istirahat tidur di babak Malam untuk mendapatkan reset Energi penuh 10/10 di pagi hari.
4. **Aturan Skripsi (TA):** Selesai lebih baik daripada sempurna (*Done is better than perfect*). Manfaatkan *The 85% Rule* jika waktu sudah mendesak.
5. **Aturan Keseimbangan Jiwa:** IPK 4.00 tidak ada artinya jika berakhir di ranjang rumah sakit akibat *Burnout*. Jaga Joy tetap menyala!

---
*Panduan ini disusun secara komprehensif sebagai buku pegangan resmi pemain, instruktur pelatihan, dan referensi akademik simulasi Jadwal-In!.*
