# Product Requirements Document (PRD) — Jadwal-In!
## *Single Source of Truth, Arsitektur Sistem, Mekanik Permainan & Panduan Keberlanjutan*

**Versi Dokumen:** 3.0.0 (Living Document)  
**Status:** Canonical & Active  
**Platform:** Web (Vite + React + TypeScript + Tailwind CSS + Framer Motion + Zustand)  
**Rasio Tampilan:** Fixed 16:9 (1920 × 1080) Letterbox Stage  
**Target Audiens:** Mahasiswa & umum usia 17–25 tahun (mayoritas non-gamer, perempuan & laki-laki)  
**Fungsi Intervensi:** Pelatihan Manajemen Waktu & Penanganan Prokrastinasi Akademik berbasis Kerangka MAPS-15  

---

## DAFTAR ISI

1. [Visi Produk & Batasan Filosofis](#1-visi-produk--batasan-filosofis)
2. [Arsitektur Sistem & Lapisan Dependensi](#2-arsitektur-sistem--lapisan-dependensi)
3. [Sistem Waktu, Babak & Transisi Harian](#3-sistem-waktu-babak--transisi-harian)
4. [Vitalitas, Stres & Dinamika Beban Mental](#4-vitalitas-stres--dinamika-beban-mental)
5. [Sistem Deckbuilding & Katalog Kartu Teknik](#5-sistem-deckbuilding--katalog-kartu-teknik)
6. [Sistem Istirahat Otomatis & Sinergi Waktu](#6-sistem-istirahat-otomatis--sinergi-waktu)
7. [Roster 12 Karakter Mahasiswa & Trait Asimetris](#7-roster-12-karakter-mahasiswa--trait-asimetris)
8. [Perkuliahan, Presensi & Event Kampus](#8-perkuliahan-presensi--event-kampus)
9. [Sistem Penugasan, Penilaian & Evaluasi KHS](#9-sistem-penugasan-penilaian--evaluasi-khs)
10. [Hierarki 10 Capaian Ending Permainan](#10-hierarki-10-capaian-ending-permainan)
11. [Kerangka Pelatihan & Telemetri MAPS-15](#11-kerangka-pelatihan--telemetri-maps-15)
12. [Peta Layar & Navigasi Permainan](#12-peta-layar--navigasi-permainan)
13. [Protokol Pembaruan PRD (Living Maintenance Protocol)](#13-protokol-pembaruan-prd-living-maintenance-protocol)

---

## 1. Visi Produk & Batasan Filosofis

### 1.1 Premis Game
*Jadwal-In!* adalah game simulasi kehidupan mahasiswa dengan elemen *single-player deckbuilding roguelike*. Pemain mengelola waktu, stamina, suasana hati, dan tekanan mental selama 1 semester (16 hari / Cycle) untuk menuntaskan mata kuliah dan Tugas Akhir (TA) di perguruan tinggi.

### 1.2 Profil Audiens & Bahasa Ramah Awam
Mayoritas target pemain adalah mahasiswa non-gamer yang membutuhkan intervensi psikologis untuk mengatasi prokrastinasi akademik. Permainan ini tunduk pada pedoman bahasa ramah awam:
- **Bebas Simbol Teknis**: Dilarang memunculkan kode teknis sistem (`END_01`, `CHR-01`, `TSK-0101`, dll.) pada antarmuka pemain. Galeri pencapaian wajib memakai sebutan `Ending 1` s.d. `Ending 10`.
- **Bebas Istilah Gamer Asing**: Istilah teknis diganti dengan padanan kehidupan nyata:
  - `Dossier` $\rightarrow$ **Laci Tugas & Lembar Akademik**
  - `Reroll` $\rightarrow$ **Cari Ide Lain [R]**
  - `Drafting` $\rightarrow$ **Pilih Ide Belajar Baru**
  - `Deck Thinning` $\rightarrow$ **Rapikan Catatan Belajar**
  - `Turn-In` $\rightarrow$ **Kumpulkan Sekarang!**
  - `The 85% Clutch Rule` $\rightarrow$ **Aturan 85% (Kumpul Nekat)**
  - `Buff / Debuff` $\rightarrow$ **Kondisi Positif & Beban Pikiran**

### 1.3 Estetika Visual: School Utility & Student Notebook
Visual game menolak estetika web biasa (tanpa dashboard admin, navbar, glassmorphism, gradasi warna, atau neobrutalism). Tampilan permainan berwujud **perlengkapan meja belajar mahasiswa**:
- Lembaran kertas tebal solid (`#FAF6EE`, `#F5EFE6`, `#F4EBE1`) dengan garis batas solid (`#D4C3A3`) dan aksen kopi (`#3D2614`, `#5C3D24`).
- Latar panggung menggunakan `CrystalBackdrop` (art anime kampus/kos dengan scrim transparan solid warna kopi) tanpa efek blur kaca.
- Seluruh antarmuka menggunakan **satu font tunggal**: **Plus Jakarta Sans**.
- Identitas warna stat kanonikal: Energi (`#5170FF` Biru), Joy (`#F0E714` Kuning), Stres (`#FF3600` Merah), Pemahaman (`#FF976A` Oranye / `#16A34A` Tuntas), Progres (`#FF73FE` Pink Magenta / `#16A34A` Tuntas), dan Beban Mental (`#6B21A8` Ungu).

---

## 2. Arsitektur Sistem & Lapisan Dependensi

### 2.1 Aliran Dependensi Satu Arah
Sistem dibangun dengan prinsip arsitektur satu arah yang ketat:
$$\text{Data Layer (JSON / Constants)} \longrightarrow \text{Pure Engine (TypeScript murni)} \longrightarrow \text{State Store (Zustand)} \longrightarrow \text{UI Screens \& Components}$$

- **`src/data/`**: Berisi file JSON statis hasil sinkronisasi database, definisi kontrak tipe ([`types.ts`](file:///d:/JadwalIn/game/src/data/types.ts)), dan konstanta global ([`constants.ts`](file:///d:/JadwalIn/game/src/data/constants.ts)).
- **`src/engine/`**: Fungsi murni matematika tanpa React, tanpa Zustand, tanpa interaksi DOM, dan tanpa `Math.random()`. Seluruh acakan wajib melalui seeded RNG ([`rng.ts`](file:///d:/JadwalIn/game/src/engine/rng.ts)).
- **`src/store/`**: Hanya terdapat 2 store resmi: `useGameStore` (keadaan run aktif + arsip galeri, key `jadwalin-run`) dan `useSettingsStore` (audio & preferensi, key `jadwalin-settings`). Tidak boleh ada formula inline di dalam store.
- **`src/screens/` & `src/components/`**: Komponen visual murni. Membaca store via selector granular dan memanggil action. Dilarang menghitung stat atau logika game langsung di komponen.

### 2.2 Batas Ukuran Kode (YAGNI & Anti-Overengineering)
Setiap berkas kode TypeScript/TSX dibatasi **maksimal 750 baris**. Pemecahan berkas dilakukan hanya jika mendekati batas tersebut atau memiliki batas tanggung jawab arsitektural yang berbeda. Berkas data (JSON), copywriting, dan dokumen dikecualikan dari batas ini.

---

## 3. Sistem Waktu, Babak & Transisi Harian

### 3.1 Kalender Permainan
- **Total Durasi Semester**: **16 Cycle (Hari)**.
- **Struktur Chapter**: 4 Chapter masing-masing berdurasi 4 Cycle:
  - **Chapter 1 (Cycle 1–4)**: Masa Orientasi & Pondasi. Tugas skala Kecil dan Sedang.
  - **Chapter 2 (Cycle 5–8)**: Peningkatan Beban. Tugas skala Besar mulai muncul; Tugas Akhir mulai aktif untuk karakter perencana dini.
  - **Chapter 3 (Cycle 9–12)**: Krisis Semester. Tugas Akhir aktif untuk seluruh karakter; ancaman penumpukan tugas aktif.
  - **Chapter 4 (Cycle 13–16)**: Final Sprint & Ujian Akhir. Pembekuan spawn tugas baru (Cycle 14–16); penyerahan Tugas Akhir wajib tuntas di Cycle 16 babak Malam.

### 3.2 Anatomi Babak Harian
Setiap Cycle terdiri atas **4 Babak Waktu**:
1. **Pagi**: Babak inisiasi. Waktu kuliah wajib tatap muka (jika terjadwal). Kartu bertipe pagi aktif.
2. **Siang**: Babak produktif siang. Waktu kuliah wajib kedua. Sinergi istirahat Power Nap.
3. **Sore**: Babak transisi sore.
4. **Malam**: Babak penutup hari. Kartu perencana malam aktif. Istirahat tidur memulihkan energi penuh.

### 3.3 Transisi Malam ke Pagi (Kanonikal Balancing)
Saat babak Malam selesai dieksekusi, sistem menjalankan fungsi murni `calcDailyTransition`:
- **Pemulihan Energi**:
  - Pemulihan standar (tanpa istirahat tidur): `+3 Energi` (dibatasi maksimal 10).
  - Mengambil aksi tidur di babak Malam: Pemulihan penuh menjadi `10 Energi`.
- **Regulasi Joy**:
  - Nilai Joy dipertahankan stabil (`nextJoy = stats.joy`) tanpa penalti pasif malam hari. Hal ini mencegah kegagalan prematur (*Apathy Trap*).
- **Kalkulasi Stres Malam Berbasis 3 Zona Beban Mental**:
  - $\text{Beban Mental} \le 5$ (Zona Terkendali): Stres berkurang **`-1`**.
  - $\text{Beban Mental } 6–7$ (Zona Waspada): Stres bertahan netral **`0`**.
  - $\text{Beban Mental} \ge 8$ (Zona Overload): Stres bertambah **`+1`**.

---

## 4. Vitalitas, Stres & Dinamika Beban Mental

### 4.1 Tiga Stat Vitalitas (Skala 0–10)
1. **Energi (`energy`)**: Bahan bakar untuk memainkan kartu teknik dan kuliah. Jika energi habis (0), pemain hanya bisa melakukan aksi istirahat.
2. **Joy (`joy`)**: Kesejahteraan emosional mahasiswa. Jika Joy mencapai 0 selama 5 babak berturut-turut, memicu Game Over Apatis (`END_08`). Jika Joy $\ge 7$, memicu kondisi *Confidence Boost* yang menaikkan peluang perolehan nilai huruf saat ujian.
3. **Stres (`stress`)**: Tekanan psikologis. Jika Stres mencapai 10 selama 3 babak berturut-turut, memicu Game Over Total Burnout (`END_07`).

### 4.2 Multiplier Efisiensi Belajar Stres (Hukum Yerkes-Dodson)
Tingkat stres tinggi menurunkan efisiensi progres pengerjaan tugas secara bertingkat:
$$\text{Multiplier Progres} = \begin{cases} 
0.65\times & \text{jika Stres} \ge 10 \quad (0.70\times \text{ khusus Celyn / CHR-03}) \\
0.85\times & \text{jika Stres } 8–9 \\
1.00\times & \text{jika Stres} \le 7 
\end{cases}$$

### 4.3 Beban Mental (Mental Burden) Kumulatif
Beban mental diturunkan dari total bobot tugas yang berstatus aktif di meja belajar pemain:
$$\text{Beban Mental} = \sum_{\text{tugas aktif}} \text{Bobot Skala}$$
- Tugas Kecil: **1 Poin**
- Tugas Sedang: **2 Poin**
- Tugas Besar: **3 Poin**
- Tugas Akhir (TA): **4 Poin**

### 4.4 Beban Inisiasi (Unstarted Task Drag)
Jika tugas aktif dibiarkan pada progres `0%` selama $\ge 4$ babak berturut-turut sejak muncul di meja, tugas tersebut memberikan penalti **+1 Beban Mental ekstra** hingga pemain menyentuh tugas tersebut minimal 1 kali (`progress > 0`).

---

## 5. Sistem Deckbuilding & Katalog Kartu Teknik

### 5.1 Siklus Kartu di Meja Belajar
- **Starter Deck**: 7 kartu awal sesuai profil karakter.
- **Draw Pile & Hand**: Setiap babak, pemain menarik **3 kartu** ke tangan.
- **Satu Aksi per Babak**: Pemain memilih 1 kartu teknik atau 1 aksi istirahat, lalu menekan tombol eksekusi untuk mengonfirmasi aksi dan memajukan waktu babak secara otomatis.
- **Bantuan Reroll**: Kuota 2 kali per Cycle untuk mengacak ulang 3 kartu di tangan (`Cari Ide Lain [R]`).
- **Reshuffle**: Kartu dari Discard Pile dikocok ulang secara otomatis saat Draw Pile kosong.

### 5.2 Mekanik Transisi Chapter
1. **Pilih Ide Belajar Baru (Card Drafting)**: Berlangsung di akhir cycle genap (Cycle 4, 8, 12). Pemain memilih 1 dari 3 kartu teknik acak yang ditawarkan.
2. **Rapikan Catatan Belajar (Deck Thinning)**: Berlangsung di awal cycle ganjil (Cycle 5, 9, 13). Pemain dapat membuang permanen 1 kartu teknik dari deck melalui antarmuka Album Grid dengan konfirmasi dua langkah.

### 5.3 Kompendium 38 Kartu Teknik
Permainan membagi 38 kartu teknik ke dalam dua kategori tegas:
- **33 Kartu Teknik Ilmiah Nyata**:
  1. *Pomodoro Technique* (Interval fokus 25/5 menit)
  2. *Time Blocking* (Alokasi blok waktu eksklusif)
  3. *Matriks Eisenhower* (Pemilahan kuadran penting vs mendesak)
  4. *Ivy Lee Method* (Penetapan 6 prioritas harian)
  5. *Biological Prime Time* (Sinkronisasi kurva energi tubuh)
  6. *Hukum Parkinson* (Pengendalian ekspansi durasi tugas)
  7. *WOOP Framework* (Wish, Outcome, Obstacle, Plan / If-Then Planning)
  8. *Metode Feynman* (Eksplanasi konsep dengan bahasa sederhana)
  9. *Active Recall & Flashcard* (Uji ingatan aktif tanpa catatan)
  10. *SQ3R Method* (Survey, Question, Read, Recite, Review)
  11. *The Blurting Method* (Menuang seluruh rekaman ingatan di kertas kosong)
  12. *Interleaving Method* (Mencampur variasi topik belajar)
  13. *Leitner System* (Pengulangan berkala berbasis kotak pemilahan)
  14. *Mind Mapping* (Pemetaan asosiasi visual konsep)
  15. *Dual Coding Theory* (Integrasi stimulus visual dan teks)
  16. *Task Chunking* (Pemecahan tugas besar menjadi sub-komponen)
  17. *Seinfeld Strategy* (Konsistensi rantai tanda silang harian)
  18. *Ulysses Pact* (Komitmen pra-kondisi penangkal distraksi)
  19. *Eat That Frog!* (Penyelesaian tugas terberat di awal hari)
  20. *Prinsip Pareto 80/20* (Fokus pada 20% upaya kunci)
  21. *The 1-3-5 Rule* (1 tugas besar, 3 sedang, 5 kecil)
  22. *Premortem Analysis* (Antisipasi skenario kegagalan sebelum mulai)
  23. *Action Method* (Konversi catatan kuliah menjadi aksi spesifik)
  24. *Flow State* (Konsentrasi optimal pada titik temu skill dan tantangan)
  25. *Kanban Method* (Visualisasi alur Todo-Doing-Done)
  26. *Rubber Duck Debugging* (Eksplanasi masalah ke objek pasif)
  27. *Habit Stacking* (Menautkan kebiasaan baru ke kebiasaan lama)
  28. *5-Second Rule* (Hitung mundur inisiasi aksi cepat)
  29. *The 10-Minute Rule* (Komitmen kerja 10 menit pertama penurun resistensi)
  30. *The Zeigarnik Effect* (Pembukaan loop memori kognitif)
  31. *Temptation Bundling* (Memasangkan tugas sulit dengan hadiah instan)
  32. *Structured Procrastination* (Pemanfaatan tugas sekunder produktif)
  33. *The 85% Rule (Teknik)* (Optimalisasi pengerjaan di batas kapasitas)
- **5 Kartu Fiksi Game & Eksklusif Karakter**:
  - *Side Hustle* (Kartu komersial eksklusif Fabian / CHR-04)
  - *Exhaust SKS* (Kartu pendorong SKS berisiko tinggi)
  - *Sistem Kebut Semalam / Deadliner Sprint* (Pendorong progres darurat)
  - *Cari Inspirasi / Mood Booster* (Pemulihan emosional instan)
  - *Diskusi Tongkrongan* (Pertukaran pemahaman sosial)

---

## 6. Sistem Istirahat Otomatis & Sinergi Waktu

Pemain dapat memilih opsi **Istirahat Sejenak** di babak manapun. Sistem akan menggulirkan RNG berbobot dari 12 varian istirahat dengan karakteristik khusus:
- **Sinergi Siang**: *Power Nap* (`IST_02`) memberikan bonus pemulihan ekstra jika diambil di babak Siang.
- **Sinergi Malam**: *Tidur Nyenyak* (`IST_01`) memulihkan energi penuh ke angka 10 jika diambil di babak Malam.
- **Risiko Negatif**: *Kebablasan Tidur* (`IST_03`) memulihkan energi namun melewatkan 1 babak berikutnya.
- **Istirahat Relaksasi**: Melamun santai, mendengarkan musik, jalan kaki sore, atau menelepon keluarga untuk menurunkan Stres dan menaikkan Joy.

---

## 7. Roster 12 Karakter Mahasiswa & Trait Asimetris

### 7.1 Kelompok 6 Karakter Pelatihan (Dasar / MBTI)
1. **Raden (CHR-01)** — *Social Butterfly* (Humas / FIKOM / 20 SKS / ENFJ)
   - *Kelebihan*: Istirahat sosial memulihkan +2 Joy ekstra.
   - *Kekurangan*: Biaya energi kartu belajar bertambah +1 di babak Malam.
2. **Nirmala (CHR-02)** — *Nocturnal Muse* (Sastra Indonesia / FIB / 21 SKS / INFP)
   - *Kelebihan*: Belajar di babak Malam memberi bonus +4 Progres tugas.
   - *Kekurangan*: Memulai hari dengan penalti energi di babak Pagi.
3. **Celyn (CHR-03)** — *Perfectionist Touch* (DKV / FSRD / 22 SKS / ISFP)
   - *Kelebihan*: Kuliah tatap muka menghasilkan +25 Pemahaman (standar 20). Penalti stres hanya 0.70x.
   - *Kekurangan*: Dilarang menggunakan Aturan 85% (wajib menyelesaikan tugas hingga 100%).
4. **Fabian (CHR-04)** — *Pragmatic Hustler* (Manajemen Keuangan / FEB / 24 SKS / ENTJ)
   - *Kelebihan*: Memulai run dengan kartu eksklusif *Side Hustle* yang memberi fleksibilitas sumber daya.
   - *Kekurangan*: Stres meningkat lebih cepat saat memegang banyak tugas aktif.
5. **Divan (CHR-05)** — *Reflective Learner* (Pendidikan Bahasa Inggris / FKIP / 21 SKS / ESFJ)
   - *Kelebihan*: Memperoleh bonus pemulihan Joy dari kartu refleksi dan kartu pemahaman.
   - *Kekurangan*: Beban mental dari tugas skala Besar terasa lebih berat.
6. **Sheva (CHR-06)** — *Deep Architect* (Informatika / FMIPA / 24 SKS / INTJ)
   - *Kelebihan*: Kartu pemecahan tugas (*Task Chunking*, *Kanban*) memiliki efektivitas ganda.
   - *Kekurangan*: Pemulihan Joy dari istirahat sosial sangat rendah.

### 7.2 Kelompok 6 Karakter Mahir (Expert Mechanics)
7. **Bhumi (CHR-07)** — *Empathetic Overloader* (Psikologi / FPsi / 22 SKS)
   - *Mekanik Unik*: Konseling Teman Sebaya. Menerima sesi curhat mahasiswa lain yang menambah beban stres namun membuka wawasan kognitif luas.
8. **Mahika (CHR-08)** — *Clinical Precision* (Pendidikan Dokter / FK / 24 SKS)
   - *Mekanik Unik*: Jaga Malam & Protokol Code Blue. Jadwal rotasi klinis rumah sakit yang sangat ketat menuntut manajemen stamina presisi.
9. **Rendra (CHR-09)** — *Moot Court Combative* (Ilmu Hukum / FH / 23 SKS)
   - *Mekanik Unik*: Simulasi Sidang Semu (*Moot Court*). Berdebat memacu lonjakan adrenalin dan stres tinggi demi mengejar kemenangan argumentasi hukum.
10. **Rasheed (CHR-10)** — *Synthetic Optimization* (Robotika & Kecerdasan Buatan / FTI / 24 SKS)
    - *Status Roster*: Terbuka & Dapat Dimainkan (*Unlocked & Playable*) di branch `development`.
    - *Mekanik Unik*: Meja Belajar 2 Slot (Slot 1 Manual & Slot 2 Bot AI Otonom). Bot AI mencicil +8 sampai 15 Progres dan +8 sampai 20 Pemahaman per babak tanpa biaya energi. Tugas kecil yang selesai memberi cipratan progres +10% sampai 15% ke tugas induk. Setiap 25% AI Drift menambah +1 Beban Mental saat normal. Kerusakan AI memicu mini-game interaktif **Sudoku Debugger 4×4** (angka 1–4, 4–6 kotak kosong, 3 token bantuan debugger) yang mengunci antarmuka hingga selesai. Menyelesaikan Sudoku melompati 2 babak waktu belajar (berisiko bolos jika bertepatan jadwal kuliah) dan memulihkan 50%–100% drift.
11. **Nindya (CHR-11)** — *Studio Ascetic* (Arsitektur / FTSP / 23 SKS)
    - *Status Roster*: Terbuka & Dapat Dimainkan (*Unlocked & Playable*) di branch `development`.
    - *Mekanik Unik*: 
      - *Prestressed Resilience*: Diskon -1 Energi dan bonus progres +50% saat Beban Mental $\ge 6$.
      - *Scale Lock 3 Tugas Kecil Studio*: Di awal semester, Nindya wajib menyelesaikan 3 tugas kecil studio dasar (`TSK-1101`, `TSK-1102`, `TSK-1103` dengan target +20%) sebelum tugas skala Sedang, Besar, dan Tugas Akhir di Laci Tugas dapat dibuka.
      - *Asistensi Dosen 70%*: Progres tugas terkunci pada 70% dan wajib mengajukan asistensi dosen pembimbing. Peluang ACC dinamis berbasis pemahaman mata kuliah (`min(95%, 40% + 0.5 \times Pemahaman)`). Jika disetujui boleh lanjut ke 100%; jika Coret Merah terkena penalti progres -20% dan +2 Stres.
      - *Karantina Studio Abadi & Hangover*: Pada akhir chapter (Cycle 4, 8, 12, 16), Nindya masuk Karantina Studio (Energi 0⚡ abadi, Joy 1, Stres 9, 5 kartu unik di Pagi hari tanpa reroll/draw tambahan). Keesokan harinya (Cycle 5, 9, 13), Nindya mengalami Kelelahan Studio (Hangover) dengan batas maks Energi & Joy 5, serta min Stres 5 sepanjang hari.
12. **Pia (CHR-12)** — *Lab Volatility* (Kimia Murni / FMIPA / 22 SKS)
    - *Status Roster*: Terbuka & Dapat Dimainkan (*Unlocked & Playable*).
    - *Mekanik Unik*: Trifecta Reagen Kimia Laboratorium di awal setiap chapter (Cycle 1, 5, 9, 13) meracik formula `[H⁺]`, `[OH⁻]`, dan `[Cat]` yang menghasilkan 1 dari 10 Reaksi Kimia Riil dengan efek laboratoris terukur.

---

## 8. Perkuliahan, Presensi & Event Kampus

### 8.1 Sesi Kuliah Wajib (Tatap Muka)
- **Hadir Masuk Kelas**:
  - Memberikan `+20 Poin Pemahaman` pada mata kuliah terjadwal (`+25` untuk Celyn).
  - Biaya: `-3 Energi, +1 Stres` (Diskon 50% Energi jika memiliki buff Ivy Lee di babak Pagi).
  - Joy netral (`0`).
- **Titip Absen / Bolos Kuliah**:
  - Dampak Stat: Netral (`0 Energi, 0 Joy, 0 Stres`).
  - Pencatatan: `absenceCount + 1`. Toleransi maksimal 1 kali. Bolos ke-2 kali langsung memicu Drop Out Presensi (`END_09`).

### 8.2 Event Kampus Dinamis & Feedback
- Terdiri atas 20 skenario dilema kehidupan kampus (`EVT_01` s.d. `EVT_20`).
- Ditampilkan dalam bentuk **Pilihan Buta (Blind Choice)** Opsi A vs Opsi B dengan indikator kualitatif untuk mengukur kepribadian regulasi diri pemain.
- Dilengkapi sistem **Feedback Pilihan Event**: preview konsekuensi stat, lencana mengambang (*floating badges*), serta status kondisi khusus (*Flow State*, *WOOP Shield*, dll.).

---

## 9. Sistem Penugasan, Penilaian & Evaluasi KHS

### 9.1 Database Tugas Karakter & Closed Single-Draw Pool TA
- Database mencakup **126 tugas karakter** dengan probabilitas dan rentang spawn siklus tertentu.
- Sistem mengundi 1 Tugas Akhir (TA) eksklusif dari Closed Pool terbobot:
  - 65% Tugas Akhir Standar
  - 25% Tugas Akhir Berat
  - 10% Tugas Akhir Komprehensif
- Waktu kemunculan TA disesuaikan dengan arketipe karakter (Cycle 5 untuk Early Planner, Cycle 8–9 untuk arketipe lainnya).
- Seluruh spawn tugas baru dibekukan (*freeze*) pada Cycle 14–16 agar pemain dapat fokus menyelesaikan beban kerja yang tersisa.

### 9.2 Penyerahan Tugas & Aturan 85% (Kumpul Nekat)
- **Normal Submit**: Mengumpulkan tugas saat progres mencapai 100%.
- **Aturan 85% (The 85% Clutch Rule)**: Pemain dapat mengumpulkan Tugas Akhir saat progres berada di antara **85% s.d. 99%** sebagai langkah penyelamatan darurat sebelum batas akhir semester. Karakter Celyn dilarang memakai aturan ini.

### 9.3 Penilaian Tugas Parsial (`calcPartialGrade`)
Tugas yang aktif namun tidak sempat tuntas 100% saat semester berakhir dinilai secara proporsional berdasarkan progres pengerjaannya:
$$\text{Progres} < 20\% \rightarrow \text{Grade E} \quad | \quad 20\% \le \text{Progres} < 50\% \rightarrow \text{Grade D} \quad | \quad \text{Plafon Maksimal: Grade C}$$

### 9.4 Interpolasi Rentang Dinamis Mata Kuliah Kosong
Untuk mata kuliah pasif yang tidak memiliki tugas aktif pada suatu run, sistem menghitung nilainya menggunakan fungsi murni `evaluateCourseGradesAndGpa`:
1. Menentukan nilai huruf terendah (`minGrade`) dan tertinggi (`maxGrade`) dari mata kuliah yang aktif.
2. Mengundi nilai mata kuliah pasif di antara rentang `minGrade` dan `maxGrade` menggunakan seeded RNG run.
3. Seluruh mata kuliah dalam KRS dihitung secara penuh ke dalam IPK resmi berbobot SKS tanpa ada nilai non-SKS (`L`).

---

## 10. Hierarki 10 Capaian Ending Permainan

Evaluasi akhir permainan dieksekusi secara deterministik mengikuti hierarki prioritas:

```mermaid
flowchart TD
    Start["Akhir Semester / Evaluasi Run"] --> CheckDO{"Apakah Presensi Bolos >= 2?"}
    CheckDO -->|"Ya"| E9["Ending 9: Drop Out Presensi (Defeat)"]
    CheckDO -->|"Tidak"| CheckBurnout{"Apakah Stres >= 10 selama 3 Babak?"}
    CheckBurnout -->|"Ya"| E7["Ending 7: Total Burnout (Defeat)"]
    CheckBurnout -->|"Tidak"| CheckApathy{"Apakah Joy == 0 selama 5 Babak?"}
    CheckApathy -->|"Ya"| E8["Ending 8: Patah Semangat / Apathy (Defeat)"]
    CheckApathy -->|"Tidak"| CheckTA{"Apakah Tugas Akhir Tuntas / Valid 85%?"}
    CheckTA -->|"Gagal"| E10["Ending 10: Gagal Sidang Skripsi (Defeat)"]
    CheckTA -->|"Lolos"| CheckIPK{"Evaluasi IPK & Kondisi Mental"}
    
    CheckIPK -->|"IPK >= 3.51 & Joy >= 7 & Stres <= 4"| E1["Ending 1: Mahakarya Paripurna (Tier S)"]
    CheckIPK -->|"IPK >= 3.51 & (Joy <= 3 atau Stres >= 8)"| E2["Ending 2: Kemenangan yang Hampa (Tier A)"]
    CheckIPK -->|"IPK >= 3.00 & Joy >= 6 & Stres <= 7"| E3["Ending 3: Harmoni Kehidupan (Tier A)"]
    CheckIPK -->|"IPK 2.76 - 3.00 & Joy 4 - 6"| E4["Ending 4: Pragmatis Bertahan (Tier B)"]
    CheckIPK -->|"Submit TA via Aturan 85%"| E5["Ending 5: Kelulusan Clutch (Tier B)"]
    CheckIPK -->|"IPK >= 2.00 (Fallback Kelulusan)"| E6["Ending 6: Lulus Tertatih (Tier C)"]
```

---

## 11. Kerangka Pelatihan & Telemetri MAPS-15

### 11.1 Tiga Dimensi MAPS-15 (Taqiyah & Syahputra, 2025)
1. **Core Procrastination (Inisiasi Tugas)**: Mengukur kecenderungan menunda memulai tugas baru. Direfleksikan lewat *Beban Inisiasi* dan jeda babak sebelum tugas disentuh (`unstartedBabakCount`).
2. **Poor Time Management (Manajemen Prioritas & Beban)**: Mengukur kemampuan mengatur alokasi waktu dan beban kerja. Direfleksikan lewat rasio deadliner (`remainingBabak <= 4`) dan frekuensi melewati malam dalam kondisi overload.
3. **Work Disconnection (Ketekunan Fokus & Anti-Distraksi)**: Mengukur konsistensi menjaga fokus kerja terhadap godaan eksternal. Direfleksikan lewat respons terhadap Event Kampus dan rasio retensi fokus tugas tunggal.

### 11.2 Format Kode Hasil Permainan
Pada akhir permainan, sistem menghasilkan kode hasil terenkripsi satu arah untuk dimasukkan ke Google Form evaluasi:
`JADWALIN-V2|NAMA|CHR|IPK|TIER|SKOR|CP|PTM|WD|R1:...`

### 11.3 Pembatasan Sesi Pelatihan (Training Group Lock)
- Sistem menerima kode aktivasi sesi pelatihan kelompok 1 s.d. 12 (`01` s.d. `12`).
- Dalam sesi pelatihan aktif, sistem **mengunci otomatis pemilihan karakter** untuk kelompok tersebut guna menjamin validitas eksperimental dan perbandingan data antar-kelompok.

---

## 12. Peta Layar & Navigasi Permainan

```text
[PG-01] Main Menu Screen
   │
   ├── [01] CARA BERMAIN ──────────> Modal Dialog (Baca Panduan Teks vs Demo Tutorial)
   ├── [02] ATUR AUDIO ────────────> [PG-09] Audio Settings Modal
   ├── [03] MULAI SEMESTER BARU ───> [PG-02] Character Select Screen (Pilih dari 12 Karakter)
   │                                     │
   │                                     ▼
   │                                 [PG-02B] Character Briefing Screen (Orientasi 3-Tab)
   │                                     │
   │                                     ▼
   │                                 Visual Novel Prologue Cutscene
   │                                     │
   │                                     ▼
   └── [04] MEJA BELAJAR IN-GAME ──> [PG-03] Gameplay Study Desk Screen
                                         ├── Top Bar (Energi, Joy, Stres, Beban Mental Gauge)
                                         ├── Pinned Tasks Docket (Tugas di Meja Belajar)
                                         ├── 3 Kartu Playable di Tangan + Slot Kuliah Wajib
                                         ├── Bottom Controls (Reroll, Eksekusi Aksi, Istirahat)
                                         ├── Academic Sidebar Drawer (Tab Shared Pool & Semua Tugas)
                                         ├── Modals:
                                         │     ├── [PG-05] Card Draft Modal (Cycle 4, 8, 12)
                                         │     ├── [PG-06] Deck Thinning Album Modal (Cycle 5, 9, 13)
                                         │     ├── [PG-07] Campus Event Modal (Dilema Kampus)
                                         │     ├── [PG-08] Lecture Banner (Transisi Kuliah)
                                         │     └── [PG-10] Pause Menu (Tombol Esc)
                                         │
                                         ▼
                                     [PG-11] Ending Screen
                                         ├── Stage 1: Sinematik Ending & Epilog Cerita
                                         └── Stage 2: Rapor KHS Transkrip + Tab Cermin MAPS-15
```

---

## 13. Protokol Pembaruan PRD (Living Maintenance Protocol)

Dokumen ini adalah **dokumen hidup (living document)** yang merefleksikan kondisi aktual permainan *Jadwal-In!*. Setiap pengembang, perancang game, atau asisten AI yang melakukan pembaruan di masa depan wajib mematuhi aturan berikut:

1. **Aturan Sinkronisasi Wajib**: Setiap kali ada penambahan karakter baru, kartu teknik baru, perubahan angka balancing, atau penambahan layar antarmuka baru, dokumen ini **wajib diperbarui di bagian yang relevan** pada sesi pengerjaan yang sama.
2. **Larangan Membuat Berkas Spesifikasi Sementara yang Dibiarkan Berserakan**: Jika sebuah fitur baru dirancang melalui file spesifikasi terpisah (misal `SPEC_FITUR_X.md`), setelah fitur tersebut selesai diimplementasikan dan diuji, **seluruh inti aturan dan data fitur tersebut wajib diserap ke dalam `docs/PRD.md`**, lalu file spesifikasi sementara tersebut dapat diarsipkan atau dibersihkan.
3. **Penyelarasan dengan Google Sheets**: Seluruh angka probabilitas, stat karakter, dan efek kartu pada dokumen ini harus selalu selaras dengan file master spreadsheet `sheet.xlsx` atau `sheet_dump.json`.
4. **Verifikasi Sebelum Mengubah Nilai**: Jangan pernah mengubah formula inti pada Bab 3, 4, atau 9 tanpa menjalankan unit test engine (`npm test`) dan simulasi headless untuk membuktikan bahwa perubahan tidak merusak kurva kemenangan game (*win rate* kasual 45–55%).

---

## 14. Rutin Pengembang: Manajemen Roster Karakter & Kebijakan Service Worker (PWA)

### 14.1 Prosedur Buka/Kunci Karakter Roster (Developer Routine)
1. **File Sumber Kebenaran Status Roster**: `game/src/data/expertCharacters.ts`.
2. **Cara Membuka Karakter untuk Pengujian**:
   - Cukup ubah nilai field `isComingSoon: false` pada karakter yang bersangkutan (misal `CHR-10` Rasheed, `CHR-11` Nindya, `CHR-12` Pia).
   - Karakter akan langsung muncul dengan status aktif, lencana MBTI, dan tombol "Mulai Semester" di layar `CharacterSelectScreen.tsx` dan `CharacterBriefingScreen.tsx`.
3. **Cara Mengunci Karakter (Segera Hadir / Produksi)**:
   - Kembalikan `isComingSoon: true` jika karakter belum siap dirilis ke branch produksi `main`.

### 14.2 Kebijakan Isolasi Service Worker (`sw.js`) & Lingkungan Dev
1. **Tujuan Service Worker**: Cache-First precaching aset statis (gambar karakter, latar, musik latar, SFX) untuk optimasi performa offline di perangkat mobile.
2. **Aturan Isolasi Lingkungan Pengembangan (Development / Localhost)**:
   - Service Worker **DILARANG KERAS** melakukan interupsi atau caching skrip JavaScript di lingkungan `localhost` (`http://localhost:5174/`, `127.0.0.1`).
   - Pada file `game/src/main.tsx`, jika aplikasi berjalan di mode `import.meta.env.DEV`, Service Worker otomatis di-unregister dan seluruh storage cache browser (`caches.delete()`) otomatis dibersihkan.
   - Pada file `game/public/sw.js`, request dengan origin `localhost` atau `127.0.0.1` langsung di-bypass (*early return*) tanpa masuk ke cache matching.
3. **Pencegahan Stale Script Cache Trap**:
   - Isolasi ini menjamin setiap perubahan status karakter (`isComingSoon: false`), formula engine, atau komponen UI langsung terefleksi secara instan (HMR) tanpa risiko tersandera oleh cache browser versi lama.
