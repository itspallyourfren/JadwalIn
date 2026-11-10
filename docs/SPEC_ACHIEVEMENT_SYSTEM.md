# SPEC — Sistem Capaian Prestasi Mahasiswa (Achievement System) Jadwal-In!

**Versi:** 3.1.0 (Master Catalog 158 Capaian Mahasiswa — 138 Diskrit + 20 Bertingkat)  
**Status:** READY FOR ENGINE IMPLEMENTATION  
**Role:** The Architect (Principal Software Architect & Technical Product Lead) & The Writer (Chief Wordsmith)  
**Prinsip Desain:** Student Notebook & School Utility Aesthetic, Ponytail YAGNI, Ramah Non-Gamer, Deterministic Engine.  
**Basis Data Master:**  
- Spreadsheet Resmi: [`docs/ACHIEVEMENT_120_JADWALIN.xlsx`](file:///d:/JadwalIn/docs/ACHIEVEMENT_120_JADWALIN.xlsx) *(158 Baris Tabel Lengkap)*  
- Salinan Downloads: [`C:/Users/itspallyourfren/Downloads/ACHIEVEMENT_120_JADWALIN.xlsx`](file:///C:/Users/itspallyourfren/Downloads/ACHIEVEMENT_120_JADWALIN.xlsx)  
- Structured JSON Data: [`docs/achievements_120.json`](file:///d:/JadwalIn/docs/achievements_120.json)

---

## 1. Executive Summary & Objective

Fitur **Sistem Capaian Prestasi Mahasiswa (Achievement System)** dirancang untuk memperkuat dampak intervensi psikologis game *Jadwal-In!* dalam mengatasi prokrastinasi akademik. Melalui pemberian umpan balik positif (*positive reinforcement*), sistem ini memotivasi mahasiswa dan khalayak umum (usia 17–25 tahun, mayoritas non-gamer) untuk:
1. Mempraktikkan variasi teknik manajemen waktu dan strategi kognitif (39 Teknik Klasik + 20 Teknik Kontemporer V2 `TEK_39` s.d. `TEK_58`).
2. Mengenali dan mengatasi 5 Kesesatan Logika (*Logical Fallacy* `FAL_01` s.d. `FAL_05`: Ad Hominem, Straw Man, Survivorship Bias, Appeal to Authority, False Dilemma).
3. Menguasai pilihan interaktif pop-up (*Practice Test*, *Judgment of Learning*, *If-Then Plan*) dan pencairan efek tertunda (*Sleep Consolidation* di pagi hari).
4. Menghindari kebiasaan Sistem Kebut Semalam (SKS) dan menyeimbangkan vitalitas (Energi, Joy, Stres).
5. Mengapresiasi keunggulan akademik nyata dengan memisahkan predikat **Tier S (Lulusan Terbaik)** dengan **IPK 4.00 Sempurna**.
6. Mengarungi kedalaman seluruh 12 karakter mahasiswa (6 Reguler, 6 Expert, dan ke-12 alumni kampus).
7. Menguasai momen-momen kritis dan keunikan mekanik studi tingkat mahir (Penyintas *Code Blue* Mahika, Pengadilan *Tarot The Court* Rendra, Debugging *Sudoku 4x4* Rasheed, Sintesis Laboratorium Pia).
8. Menyediakan 20 capaian progres berkelanjutan (*continuous*) dengan kurva rasional berbasis waktu nyata dan jam terbang akademik.

---

## 2. Struktur Taksonomi 158 Capaian Mahasiswa

Katalog master memuat **158 Capaian**, yang terbagi secara presisi menjadi **138 Capaian Diskrit (Milestone)** dan **20 Capaian Bertingkat (Continuous Progression)**:

| No | Pilar Kategori Utama | Tipe Capaian | Kuota | Rentang ID | Deskripsi Fokus & Integrasi Fitur Baru |
|---|---|---|---|---|---|
| 1 | **Regulasi Diri & Strategi Belajar** | Milestone (Diskrit) | **36** | `ACH_001` – `ACH_020`<br>`ACH_129` – `ACH_134`<br>`ACH_140` – `ACH_141`<br>`ACH_143` – `ACH_153`<br>`ACH_156` – `ACH_157` | 39 teknik klasik + teknik V2 (If-Then Plan, Judgment of Learning, Practice Test, Cornell, Freewriting, Spaced Echo, Deliberate Practice), LTM slot, dan kapasitas tangan 5 kartu. |
| 2 | **Kesehatan Mental & Dinamika Kampus** | Milestone (Diskrit) | **34** | `ACH_021` – `ACH_040`<br>`ACH_121` – `ACH_127`<br>`ACH_135` – `ACH_139`<br>`ACH_147`, `ACH_154` | Manajemen stres, The Zone, 8 ragam istirahat, penakluk 5 Kesesatan Logika (Ad Hominem, Straw Man, Survivorship Bias, Appeal to Authority, False Dilemma), Sleep Consolidation, NSDR, Nature Break, Self-Compassion. |
| 3 | **Prestasi Akademik & Transkrip Nilai** | Milestone (Diskrit) | **22** | `ACH_041` – `ACH_060`<br>`ACH_142`, `ACH_158` | IPK 4.00, Tier S kelulusan, 0 absensi, pemahaman 120 cap, ketuntasan 100% tugas, panen 400 pemahaman, Office Hours, dan Wisudawan Nalar Murni. |
| 4 | **Eksplorasi 12 Karakter & Mekanik Unik** | Milestone (Diskrit) | **24** | `ACH_061` – `ACH_084` | 12 kelulusan mahasiswa (6 reguler + 6 expert) dan 12 feat mekanik unik (Raden Social, Fabian Joki, Divan Reflektif, Bhumi Konversi Stres, Mahika Revival, Rendra Carpe Diem, Rasheed Sudoku 4x4, Pia 5 Reaksi, Nindya). |
| 5 | **Koleksi, Arsip & Momen Unik Kampus** | Milestone (Diskrit) | **22** | `ACH_085` – `ACH_100`<br>`ACH_128`, `ACH_155` | 10 Ending, 58 kartu buku catatan lengkap, ensiklopedia 5 kesesatan logika, 8 ragam istirahat, perpustakaan, tanpa reroll, dan Mahasiswa Legendaris Kampus. |
| 6 | **Prestasi Bertingkat & Ketahanan Berkelanjutan** | Bertingkat (Continuous) | **20** | `ACH_101` – `ACH_120` | 5 seri continuous: Speedrun Umum, Speedrun Tier S, Jam Terbang, Streak Tier S, Streak Presensi. |
| **TOTAL** | **6 Pilar Lengkap & Teruji** | **Komprehensif** | **158** | `ACH_001` – `ACH_158` | **Target 100% Gameplay Completionist.** |

---

## 3. Rasionale Desain 20 Capaian Bertingkat (Continuous)

Pemain non-gamer dan mahasiswa memerlukan kurva progres bertingkat yang menantang namun tetap **berpijak pada akal sehat (rasional)**. Di Jadwal-In!, satu semester berlangsung selama **16 Cycle (Hari)** dengan **4 Babak per Hari (Pagi, Siang, Sore, Malam)**, sehingga terdapat total **64 Babak Aksi**.

### A. Analisis Matematika Waktu Permainan (Speedrun Feasibility)
- **15 Menit (900 detik)**: ~14.0 detik per babak. Tempo terarah dan nyaman bagi pemain yang sudah mengenal efek kartu.
- **10 Menit (600 detik)**: ~9.3 detik per babak. Tempo gesit, kartu dimainkan cepat tanpa membaca ulang deskripsi.
- **7 Menit (420 detik)**: ~6.5 detik per babak. Reflek terlatih, keputusan intuitif, transisi babak langsung dieksekusi.
- **5 Menit (300 detik)**: ~4.6 detik per babak. Batas bawah kemampuan motorik dan kognitif manusia yang rasional pada stage UI berbasis animasi. Dengan durasi transisi UI ~1.5 detik, pemain memiliki ~3 detik per babak untuk memilih dan mengeksekusi kartu.
- **Mengapa di bawah 3 menit atau 30 detik tidak masuk akal?**
  Animasi transisi pergantian hari (16 kali) dan dialog KHS membutuhkan waktu statis minimal ~90–120 detik. Angka seperti "30 detik" tidak mungkin dicapai secara sah oleh manusia tanpa merusak atau meretas alur permainan. Oleh karena itu, ambang batas tercepat dipatok pada **5 menit**.

### B. Matriks 5 Seri Capaian Bertingkat (5 Seri x 4 Tingkat = 20 Capaian)

| Seri Kontinu | Perunggu (Biasa) | Perak (Langka) | Emas (Epik) | Paripurna (Paripurna) |
|---|---|---|---|---|
| **1. Efisiensi Waktu Kelulusan** | $\le$ 15 Menit (`ACH_101`) | $\le$ 10 Menit (`ACH_102`) | $\le$ 7 Menit (`ACH_103`) | $\le$ 5 Menit (`ACH_104`) |
| **2. Cepat & Gemilang (Tier S)** | Tier S $\le$ 15 Menit (`ACH_105`) | Tier S $\le$ 10 Menit (`ACH_106`) | Tier S $\le$ 7 Menit (`ACH_107`) | Tier S $\le$ 5 Menit (`ACH_108`) |
| **3. Jam Terbang Akademik** | 5 Semester Lulus (`ACH_109`) | 15 Semester Lulus (`ACH_110`) | 30 Semester Lulus (`ACH_111`) | 50 Semester Lulus (`ACH_112`) |
| **4. Konsistensi Kelulusan Terbaik** | Streak 2 Tier S (`ACH_113`) | Streak 3 Tier S (`ACH_114`) | Streak 4 Tier S (`ACH_115`) | Streak 5 Tier S (`ACH_116`) |
| **5. Presensi Teladan Berkelanjutan** | Streak 2 Sem. 0 Absen (`ACH_117`) | Streak 3 Sem. 0 Absen (`ACH_118`) | Streak 4 Sem. 0 Absen (`ACH_119`) | Streak 5 Sem. 0 Absen (`ACH_120`) |

---

## 4. Tiga Lapisan Pemicu Evaluasi (Trigger Architecture)

Untuk memastikan performa engine tetap ringan dan bebas lag:

1. **`Runtime (In-Game)` (76 Capaian)**:
   - Dievaluasi langsung saat aksi dieksekusi di `useGameStore` (`applyTechnique`, `applyRest`, `completeTask`, `expertActionsHelper`, pilihan `TechniqueChoiceModal`, dan pembersihan *deck thinning*).
   - Menampilkan notifikasi melayang (*Achievement Toast*) di **sudut kanan bawah panggung** (`bottom-8 right-8 z-[120]`) berdurasi 3.5 detik dengan audio SFX `soundManager.playSFX('levelup')`.
2. **`Run-End (KHS)` (70 Capaian)**:
   - Dievaluasi saat semester tuntas di `runResolution.ts` saat KHS diumumkan.
   - Contoh: IPK 4.00, Tier S kelulusan, 0 bolos presensi, speedrun 15/10/7/5 menit, kelulusan per karakter, wisudawan nalar murni zero fallacy.
3. **`Arsip Global` (12 Capaian)**:
   - Dievaluasi terhadap riwayat akumulasi akun di `archive` (`useGameStore`).
   - Contoh: Membuka 10 Ending, memainkan 58 teknik belajar, mengoleksi 5 fallacy, menyelesaikan 5/15/30/50 semester, meraih gelar mahasiswa legendaris.

---

## 5. File Referensi Lengkap

- Data tabel selengkapnya untuk seluruh 158 baris dengan formula logika dan petunjuk terkunci tersedia pada file Excel:  
  **`d:\JadwalIn\docs\ACHIEVEMENT_120_JADWALIN.xlsx`** *(dan di folder Downloads)*
- File data JSON terstruktur untuk diekstrak langsung ke TypeScript:  
  **`d:\JadwalIn\docs\achievements_120.json`**
