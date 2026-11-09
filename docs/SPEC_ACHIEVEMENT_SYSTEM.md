# SPEC — Sistem Capaian Prestasi Mahasiswa (Achievement System) Jadwal-In!

**Versi:** 2.1.0 (Draft Ekspansi: Target Minimal 120 Capaian untuk 100% Completion)  
**Status:** ON HOLD & UNDER IMPROVEMENT (Menunggu perluasan katalog)  
**Role:** The Architect (Principal Software Architect & Technical Product Lead)  
**Prinsip Desain:** Student Notebook & School Utility Aesthetic, Ponytail YAGNI, Ramah Non-Gamer, Deterministic Engine.

> [!IMPORTANT]
> **Catatan Pengarah Desain & Roadmap**:
> Sesuai arahan, implementasi fitur ini ditahan sementara untuk ditingkatkan terlebih dahulu. Rencana saat rilis nanti **tidak hanya menyediakan 31 capaian**, melainkan **minimal 120 capaian (achievements)** yang terdistribusi ke seluruh aspek gameplay agar pemain dapat mengejar progres **100% gameplay completion**. Katalog 31 capaian di bawah ini berfungsi sebagai draft dasar fondasi pilar A–D yang akan diekspansi lebih lanjut.

---

## 1. Executive Summary & Objective

Fitur **Sistem Capaian Prestasi Mahasiswa (Achievement System)** dirancang untuk memperkuat dampak intervensi psikologis game *Jadwal-In!* dalam mengatasi prokrastinasi akademik. Melalui pemberian umpan balik positif (*positive reinforcement*), sistem ini memotivasi mahasiswa dan khalayak umum (usia 17–25 tahun, mayoritas non-gamer) untuk:
1. Mempraktikkan variasi teknik manajemen waktu dan strategi kognitif (Pomodoro, Task Chunking, Feynman, Active Recall, Timeboxing).
2. Menghindari kebiasaan Sistem Kebut Semalam (SKS) dan menyeimbangkan vitalitas (Energi, Joy, Stres).
3. Mengapresiasi keunggulan akademik nyata dengan memisahkan predikat **Tier S (Lulusan Terbaik)** dengan **IPK 4.00 Sempurna**.
4. Mengarungi kedalaman seluruh 12 karakter mahasiswa (6 Reguler, 6 Expert, dan ke-12 alumni kampus).
5. Menguasai momen-momen kritis dan keunikan mekanik studi tingkat mahir (Penyintas *Code Blue* Mahika, Pengadilan *Tarot The Court* Rendra, Debugging *Sudoku 6x6* Rasheed, Sintesis Laboratorium Pia).

---

## 2. Success Metrics & Acceptance Criteria

1. **Non-Gamer Friendly Copywriting**: Tidak ada istilah teknis gamer seperti "Achievement Unlocked", "Trophy Hunter", atau simbol kode internal (`ACH_01`). Semua disebut dengan istilah kehidupan kampus: *"Piagam Capaian Mahasiswa"*, *"Catatan Prestasi"*, *"Buku Rekor Mahasiswa"*.
2. **Deterministic & Isolated Engine Logic**: Seluruh evaluasi syarat capaian dihitung oleh fungsi murni di `src/engine/achievement.ts` tanpa side-effect, didukung pengujian Vitest unit test 100% lulus.
3. **Dual Trigger Mechanism**:
   - **Runtime Triggers**: Capaian yang tercapai langsung saat aksi tertentu dieksekusi di tengah semester (misal: masuk kondisi *The Zone*, selamat dari *Code Blue*, memecahkan *Sudoku*, atau variasi teknik belajar). Menampilkan *toast notification* non-intrusif dengan audio cue `soundManager.playCue('achievement')`.
   - **Run-End Triggers**: Capaian yang dievaluasi saat semester berakhir di KHS (misal: Lulusan Tier S, IPK 4.00 Bulat, 0 bolos presensi, seluruh matkul tuntas minimal B+, 6 Reguler, 6 Expert, 12 Karakter Lengkap).
4. **Persistent & Backward-Compatible Storage**: Tersimpan pada `archive.unlockedAchievements` di `useGameStore` (Zustand persist key `jadwalin-run`). Sistem secara otomatis melakukan rekonsiliasi (*retroactive unlock*) membaca `completedRuns` untuk capaian yang sudah sah diraih oleh pemain lama.
5. **Zero Web Dashboard UI**: Tampilan antarmuka mengikuti gaya *Student Notebook* & *Flat Paper Sheet* solid (`#FAF6EE`, `#F5EFE6`, `#3D2614`, `#D4C3A3`), tanpa glassmorphism/blur, tanpa neon glow, dan fit dalam panggung kanonik 16:9 (1920×1080) yang diskalakan ke layar laptop (~0.667x).
6. **Zero New External Dependencies**: Menggunakan tumpukan yang sudah ada (`lucide-react`, `framer-motion`, `zustand`, `uisfx`/`soundManager`).

---

## 3. Desain Taksonomi & Master Katalog 31 Capaian Mahasiswa

Total **31 Capaian Mahasiswa** dikelompokkan ke dalam 4 pilar intervensi:

### Pilar A: Regulasi Diri & Variasi Teknik Belajar (Self-Regulation & Study Mastery)
1. **`ACH_01` — Langkah Pertama Terencana**  
   *Kategori:* Regulasi Diri | *Tier:* Perunggu  
   *Deskripsi:* Menyelesaikan dan mengumpulkan tugas kuliah pertama di semester aktif.  
   *Petunjuk:* Ambil satu tugas dari laci dan tuntaskan progresnya sampai 100%.
2. **`ACH_02` — Ritme Fokus Pomodoro**  
   *Kategori:* Regulasi Diri | *Tier:* Perak  
   *Deskripsi:* Menggunakan kartu teknik Pomodoro minimal 5 kali dalam satu semester.  
   *Petunjuk:* Biasakan belajar dengan interval fokus teratur dan jeda singkat.
3. **`ACH_03` — Pemecah Beban (Task Chunking)**  
   *Kategori:* Regulasi Diri | *Tier:* Perak  
   *Deskripsi:* Memainkan kartu teknik Task Chunking minimal 3 kali untuk memecah tugas skala besar.  
   *Petunjuk:* Urai tugas raksasa menjadi potongan-potongan kecil yang mudah dikerjakan.
4. **`ACH_04` — Prinsip Pemahaman Feynman**  
   *Kategori:* Regulasi Diri | *Tier:* Perak  
   *Deskripsi:* Memainkan kartu teknik Feynman minimal 3 kali untuk memperdalam pemahaman materi.  
   *Petunjuk:* Jelaskan materi perkuliahan dengan bahasa sederhana seolah mengajarkannya pada orang lain.
5. **`ACH_05` — Uji Mandiri Active Recall**  
   *Kategori:* Regulasi Diri | *Tier:* Perak  
   *Deskripsi:* Memainkan kartu teknik Active Recall minimal 3 kali untuk menguji daya ingat aktif.  
   *Petunjuk:* Uji ingatanmu secara berkala tanpa langsung menyontek buku teks.
6. **`ACH_06` — Kendali Waktu Timeboxing**  
   *Kategori:* Regulasi Diri | *Tier:* Perak  
   *Deskripsi:* Memainkan kartu teknik Timeboxing minimal 3 kali untuk mengunci jadwal belajar.  
   *Petunjuk:* Beri batas waktu yang tegas untuk setiap sesi pengerjaan tugas.
7. **`ACH_07` — Bebas Sistem Kebut Semalam**  
   *Kategori:* Regulasi Diri | *Tier:* Emas  
   *Deskripsi:* Menyelesaikan tugas skala Besar atau Tugas Akhir sebelum Cycle 14 tanpa membiarkan progres tertunda.  
   *Petunjuk:* Cicil tugas besar sejak awal semester, jangan menumpuk di hari-hari terakhir.
8. **`ACH_08` — Keseimbangan Hidup Kampus**  
   *Kategori:* Regulasi Diri | *Tier:* Emas  
   *Deskripsi:* Menuntaskan satu semester penuh tanpa pernah mengalami Burnout Total (Stres ≥ 10) atau Apatis (Joy = 0).  
   *Petunjuk:* Jaga suasana hati dan tingkat ketegangan pikiran tetap dalam rentang sehat.
9. **`ACH_09` — Master Regulasi Diri (MAPS-15)**  
   *Kategori:* Regulasi Diri | *Tier:* Paripurna  
   *Deskripsi:* Meraih evaluasi regulasi diri kategori 'Tinggi / Mandiri' pada lembar evaluasi akhir MAPS-15.  
   *Petunjuk:* Tunjukkan keseimbangan antara penetapan target, pengelolaan waktu, dan pencarian bantuan.

---

### Pilar B: Ketahanan Mental & Momen Kritis Kampus (Mental Health & Tactics)
10. **`ACH_10` — Bangkit dari Krisis**  
    *Kategori:* Ketahanan Mental | *Tier:* Perak  
    *Deskripsi:* Berhasil menurunkan Stres dari level berbahaya (≥ 8) kembali ke zona tenang (≤ 3).  
    *Petunjuk:* Ketika beban pikiran memuncak, prioritaskan rehat dan teknik relaksasi.
11. **`ACH_11` — Zona Aliran Pikiran (The Zone)**  
    *Kategori:* Ketahanan Mental | *Tier:* Perak  
    *Deskripsi:* Mengaktifkan dan menikmati kondisi konsentrasi mendalam *The Zone* selama babak belajar.  
    *Petunjuk:* Raih sinergi energi dan ketenangan batin yang optimal saat mengeksekusi kartu.
12. **`ACH_12` — Rehat Penuh Kesadaran**  
    *Kategori:* Ketahanan Mental | *Tier:* Perunggu  
    *Deskripsi:* Memanfaatkan 4 variasi jenis istirahat yang berbeda dalam satu semester.  
    *Petunjuk:* Tubuh dan pikiran butuh variasi pemulihan: dari tidur siang, jalan santai, hingga ngobrol.
13. **`ACH_13` — Keberanian Aturan 85%**  
    *Kategori:* Ketahanan Mental | *Tier:* Perak  
    *Deskripsi:* Berhasil meluluskan Tugas Akhir menggunakan mekanisme Aturan 85% (Kumpul Nekat).  
    *Petunjuk:* Kadang 'selesai lebih baik daripada sempurna' saat deadline telah di depan mata.
14. **`ACH_14` — Tangguh Mengatasi Dilema**  
    *Kategori:* Ketahanan Mental | *Tier:* Perunggu  
    *Deskripsi:* Mengambil keputusan pada 3 Event Kampus tak terduga dan tetap mempertahankan semester stabil.  
    *Petunjuk:* Hadapi dinamika sosial dan kejutan kehidupan kampus dengan kepala dingin.
15. **`ACH_15` — Penyintas Darurat Medis (Code Blue)**  
    *Kategori:* Ketahanan Mental | *Tier:* Emas  
    *Deskripsi:* Mengalami fase darurat medis Code Blue bersama Mahika (CHR-08) dan berhasil selamat menggunakan protokol Revival.  
    *Petunjuk:* Bangkitlah dari ambang kolaps fisik dengan protokol resusitasi tepat waktu.
16. **`ACH_16` — Hakim Takdir Pengadilan (The Court)**  
    *Kategori:* Ketahanan Mental | *Tier:* Emas  
    *Deskripsi:* Menghadapi sidang kartu malam The Court bersama Rendra (CHR-09) dan berhasil memenangkan pertaruhan nasib.  
    *Petunjuk:* Taklukkan varian kartu Tarot misterius di malam hari tanpa dijatuhi hukuman peradilan.
17. **`ACH_17` — Master Perbaikan Debugging AI**  
    *Kategori:* Ketahanan Mental | *Tier:* Emas  
    *Deskripsi:* Menyelesaikan puzzle Sudoku 6x6 untuk membersihkan seluruh galat dan drift AI bersama Rasheed (CHR-10).  
    *Petunjuk:* Pulihkan performa asisten kecerdasan buatanmu lewat pemecahan kode logika.
18. **`ACH_18` — Alkemis Formula Laboratorium**  
    *Kategori:* Ketahanan Mental | *Tier:* Emas  
    *Deskripsi:* Berhasil melakukan sintesis ramuan kimia tingkat tinggi di laboratorium bersama Pia (CHR-12).  
    *Petunjuk:* Racik reagen kimia dengan presisi demi menghasilkan formula penguat konsentrasi.

---

### Pilar C: Prestasi Akademik & Keunggulan Kuliah (Academic Excellence)
19. **`ACH_19` — Presensi Paripurna (100% Hadir)**  
    *Kategori:* Prestasi Akademik | *Tier:* Perak  
    *Deskripsi:* Menghadiri seluruh sesi perkuliahan aktif tanpa pernah bolos sekalipun (0 absensi).  
    *Petunjuk:* Jangan pernah lewatkan jadwal kelas tatap muka sepanjang 16 hari semester.
20. **`ACH_20` — Pemahaman Menyeluruh**  
    *Kategori:* Prestasi Akademik | *Tier:* Perak  
    *Deskripsi:* Mencapai batas maksimal 120 Poin Pemahaman pada salah satu mata kuliah.  
    *Petunjuk:* Dalami materi kuliah melampaui standar minimal ujian.
21. **`ACH_21` — Transkrip Idaman (Serba B+)**  
    *Kategori:* Prestasi Akademik | *Tier:* Emas  
    *Deskripsi:* Meraih nilai akhir minimal B+ di seluruh mata kuliah semester tanpa ada nilai C, D, atau E.  
    *Petunjuk:* Pertahankan kualitas pengumpulan tugas dan pemahaman konsep di semua kelas.
22. **`ACH_22` — Lulusan Terbaik (Predikat Tier S)**  
    *Kategori:* Prestasi Akademik | *Tier:* Emas  
    *Deskripsi:* Menyelesaikan semester dengan meraih Gelar Kelulusan Tertinggi Tier S (Ending 1, 2, atau 3).  
    *Petunjuk:* Buktikan kapasitas kepemimpinan dan dedikasi belajar tingkat tinggi di kampus.
23. **`ACH_23` — Kesempurnaan Mutlak (IPK 4.00)**  
    *Kategori:* Prestasi Akademik | *Tier:* Paripurna  
    *Deskripsi:* Meraih Indeks Prestasi Kumulatif sempurna 4.00 bulat tanpa satupun nilai di bawah A.  
    *Petunjuk:* Standar keunggulan tanpa celah: semua tugas dan ujian dituntaskan dengan predikat A mutlak.
24. **`ACH_24` — Juara Bertahan Beban Berat**  
    *Kategori:* Prestasi Akademik | *Tier:* Emas  
    *Deskripsi:* Menyelesaikan seluruh tugas perkuliahan aktif (100% tugas terselesaikan) dalam satu semester.  
    *Petunjuk:* Jangan biarkan satu pun berkas tugas tertinggal di laci tanpa dikumpulkan.

---

### Pilar D: Eksplorasi Karakter & Sejarah Kampus (Character Mastery & Archival)
25. **`ACH_25` — Langkah Awal Sarjana**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Perunggu  
    *Deskripsi:* Menuntaskan satu semester penuh hingga pengumuman KHS dengan karakter siapa pun.  
    *Petunjuk:* Tempuh perjalanan 16 hari dari orientasi hingga babak sidang akhir.
26. **`ACH_26` — Sahabat Enam Mahasiswa (Reguler)**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Emas  
    *Deskripsi:* Menyelesaikan semester kelulusan dengan ke-6 karakter mahasiswa reguler (Raden, Nirmala, Celyn, Fabian, Divan, Sheva).  
    *Petunjuk:* Rasakan perspektif dan tantangan belajar dari berbagai jurusan kampus.
27. **`ACH_27` — Penakluk Jalur Mahir**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Perak  
    *Deskripsi:* Berhasil menyelesaikan semester kelulusan dengan salah satu karakter tingkat Mahir/Expert.  
    *Petunjuk:* Taklukkan keunikan mekanik studi khusus pada mahasiswa tingkat atas.
28. **`ACH_28` — Kolektif Mahasiswa Tingkat Atas (Expert)**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Emas  
    *Deskripsi:* Menyelesaikan semester kelulusan dengan ke-6 karakter tingkat Mahir/Expert (Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia).  
    *Petunjuk:* Buktikan ketangguhanmu menaklukkan seluruh spesialisasi akademik tingkat lanjut.
29. **`ACH_29` — Alumni Paripurna Kampus (12 Karakter)**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Paripurna  
    *Deskripsi:* Menuntaskan semester kelulusan dengan seluruh 12 mahasiswa Jadwal-In! tanpa terkecuali.  
    *Petunjuk:* Raih pengakuan tertinggi sebagai saksi seluruh perjalanan mahasiswa kampus.
30. **`ACH_30` — Penjelajah Koleksi Catatan**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Perak  
    *Deskripsi:* Pernah mencoba memainkan minimal 25 variasi kartu teknik belajar yang berbeda.  
    *Petunjuk:* Perluas wawasan teknik belajarmu di setiap sesi penyusunan catatan (drafting).
31. **`ACH_31` — Sejarawan Kelulusan (10 Ending)**  
    *Kategori:* Eksplorasi Kampus | *Tier:* Paripurna  
    *Deskripsi:* Membuka seluruh 10 kartu variasi Ending di Ensiklopedia Capaian Mahasiswa.  
    *Petunjuk:* Telusuri setiap kemungkinan akhir cerita: dari kelulusan gilang-gemilang hingga pelajaran hidup saat gagal.

---

## 4. Alur Integrasi State & Trigger Mekanik

### A. Runtime State Tracking di `ActiveRunState`
Untuk mendukung evaluasi performan yang instan dan ringan:
```ts
// Field pendukung pada ActiveRunState
techniqueUsageCount?: Record<TechniqueId, number> // Untuk variasi teknik Pomodoro, Feynman, Active Recall, Timeboxing, Chunking
usedRestIds?: RestId[]                           // Untuk Rehat Penuh Kesadaran (4 jenis berbeda)
peakStress?: number                              // Untuk Bangkit dari Krisis (>=8 ke <=3)
completedEventCount?: number                     // Untuk Tangguh Mengatasi Dilema (3 event)
survivedCodeBlue?: boolean                       // Untuk Mahika Code Blue via Revival
wonTheCourt?: boolean                            // Untuk Rendra The Court
solvedSudoku?: boolean                           // Untuk Rasheed Sudoku Debug
synthesizedPotion?: boolean                      // Untuk Pia Chemistry
```

### B. Evaluasi Run-End pada `computeRunResolution`
Saat KHS selesai dihitung:
- Pisahkan evaluasi `tierRank === 'S'` (Gelar Lulusan Terbaik) dengan `finalGpa >= 4.00` (Kesempurnaan Mutlak).
- Cek `absenceCount === 0` (Presensi Paripurna).
- Cek seluruh grade dalam `courseGrades` adalah `'A' | 'A-' | 'B+'` (Transkrip Idaman).
- Cek kelulusan 6 Reguler, 6 Expert, dan 12 Karakter dari gabungan `archive.completedRuns` + run saat ini.
- Cek 10 Ending dari `archive.unlockedEndings`.

---

## 5. Rencana Kerja Bertahap (Vertical Slices)

1. **Slice 1: Kontrak Data & Glossary**  
   - Update `02-naming-glossary.md` & `src/data/types.ts`.  
   - Buat `src/data/achievementsData.ts` memuat data master 31 capaian lengkap.
2. **Slice 2: Pure Engine Evaluator & TDD Vitest**  
   - Buat `src/engine/achievement.ts` (`evaluateRuntimeAchievements`, `evaluateRunEndAchievements`, `reconcileRetroactiveAchievements`).  
   - Buat `src/engine/achievement.test.ts` (100% pass unit tests mencakup seluruh 31 capaian).
3. **Slice 3: Zustand Store Integration & Audio Cue**  
   - Integrasikan `unlockedAchievements` ke `archive` pada `useGameStore.ts`.  
   - Kaitkan ke `applyTechnique`, `applyRest`, `completeTask`, `expertActionsHelper.ts`, dan `runResolution.ts`.  
   - Picu `soundManager.playCue('achievement')` saat capaian baru terbuka.
4. **Slice 4: UI Komponen Flat Paper Sheet**  
   - Buat `AchievementToast.tsx` (notifikasi mengambang atas panggung 16:9).  
   - Buat `AchievementModal.tsx` (Buku piagam prestasi dengan tab filter kategori, progress bar, & status gembok petunjuk non-spoiler).  
   - Pasang tombol akses di `MainMenuScreen.tsx`, tab di `ArchiveGalleryModal.tsx`, dan tautan di `PauseMenu.tsx`.
5. **Slice 5: Verification & Quality Gate**  
   - Jalankan `npx tsc --noEmit` & `npm test -- --run`.  
   - Verifikasi scaling laptop (~0.667x) bebas clipping dan tabrakan layout.
