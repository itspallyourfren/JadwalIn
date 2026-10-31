# Technical Specification & Character Architectural Dossier (CHR-07, CHR-08, CHR-09)
**Proyek:** Jadwal-In! — RPG Simulasi Manajemen Waktu & Intervensi Prokrastinasi Akademik  
**Dokumen:** Spesifikasi Arsitektur Karakter Baru & Inovasi Mekanik  
**Status:** Architecture Contract Ready (`/architect`)  
**Penulis:** Principal System Architect & Technical Lead  
**Target Audiens Game:** Mahasiswa 17–25 tahun, mayoritas non-gamer, intervensi psikologis prokrastinasi.

---

## 1. Ringkasan Eksekutif & Matriks Perbandingan Karakter

| Atribut Sistem | CHR-07 (Tara) | CHR-08 (Bagas) | CHR-09 (Reza) |
|---|---|---|---|
| **Nama Lengkap** | Batari "Tara" Larasati | Bagas Daniswara | Reza Mahendra |
| **Fakultas / Prodi** | Psikologi / S1 Psikologi | Kedokteran / S1 Pendidikan Dokter | Hukum / S1 Ilmu Hukum |
| **MBTI & Persona** | INFJ — The Empathetic Alchemist | ISTP — The High-Stakes Clinician | ENTP — The Loophole Gambler |
| **Total SKS** | 22 SKS (6 Mata Kuliah) | 24 SKS (6 Mata Kuliah) | 21 SKS (6 Mata Kuliah) |
| **Vitalitas Awal** | Energi 8 · Joy 5 · Stres 2 | Energi 10 · Joy 4 · Stres 2 | Energi 9 · Joy 6 · Stres 1 |
| **Inovasi Mekanik Inti** | **Emotional Transfusion** (Menukar Energi, Joy, dan Stres secara dinamis) | **Somatic Shutdown** (Dipaksa Istirahat, Zero-Card Hand $\rightarrow$ Hyper-Recharge) | **Compulsive Vice & Wildcard Joker** (Hobi Negatif Wajib + Kartu Joker Risiko 50:50) |
| **Kartu Eksklusif** | `TEK_36` — Cognitive Reframing | `TEK_37` — Clinical Triage | `TEK_38` — The Devil's Advocate |
| **Arketipe Prokrastinasi** | *Overthinking & Emotional Avoidance* | *Crisis Maker & Somatic Fatigue* | *Novelty Seeking & Overconfidence Gamble* |
| **Spawn Tugas Akhir** | Cycle 8–9 (Tipe C: Penyeimbang) | Cycle 9–12 (Tipe B: Deadline Fighter) | Cycle 5–8 (Tipe A: Perencana Licik) |

---

## 2. KARAKTER 1: CHR-07 — Tara (Fakultas Psikologi)

### 2.1. Profil & Karakteristik
- **ID:** `CHR-07`
- **Nama:** Tara
- **Fakultas:** Fakultas Psikologi
- **Program Studi:** S1 Psikologi
- **MBTI:** INFJ
- **Total SKS:** 22 SKS
- **Stat Awal:** Energi: 8, Joy: 5, Stres: 2
- **Nama Trait:** `Emotional Transfusion`
- **Deskripsi Karakter:**  
  Mahasiswi psikologi yang peka terhadap kondisi mental diri dan sesama. Memiliki kemampuan menata dan menukar energi psikisnya (mengubah ketegangan menjadi fokus atau melepaskan kepenatan demi stabilitas batin), namun berisiko mengalami *Ego Depletion* jika terlalu sering memanipulasi emosinya tanpa jeda istirahat alami.

### 2.2. Trait & Aturan Mekanik (Emotional Transfusion)
1. **Mekanisme Transfusi Stat (Active Psychological Shift):**
   Pada setiap giliran sebelum memainkan kartu teknik, Tara dapat mengaktifkan **1 mode Transfusi Emosional** per babak:
   - **Mode A (Eustress Harnessing):** Tukar **2 Stres $\rightarrow$ +2 Energi**. (Mengubah kepanikan tugas menjadi lonjakan fokus produktif).
   - **Mode B (Cathartic Journaling):** Tukar **2 Joy $\rightarrow$ -3 Stres**. (Meluapkan beban pikiran melalui refleksi emosi terkontrol).
   - **Mode C (Mindful Respite):** Tukar **2 Energi $\rightarrow$ +2 Joy**. (Menikmati apresiasi kesadaran penuh saat jenuh).
2. **Efek Positif (Positive Trait):**
   Setiap kali nilai Stres berhasil diturunkan hingga $\le 2$ melalui teknik regulasi diri, Tara mendapatkan bonus **+15% Poin Pemahaman** pada seluruh mata kuliah untuk 1 Cycle penuh (Kondisi *Clear Mind*).
3. **Efek Negatif & Risiko (Negative Trait — Ego Depletion):**
   Jika Tara melakukan Transfusi sebanyak 2 kali dalam siklus yang sama, kapasitas regulasi dirinya kolaps:
   - Tara terkena debuff **Ego Depletion**: Biaya Energi seluruh kartu teknik bertambah **+1 Energi** pada babak berikutnya, dan fitur Transfusi terkunci selama 1 Cycle penuh.
   - Selain itu, Tara tidak dapat melakukan aktivitas istirahat yang bersifat 'Mabar / Game Kompetitif' karena kebisingan sosial menaikkan stresnya.

### 2.3. Guardrails (Do / Don't / Allow / Not Allow)
- **ALLOW:** Pemain dapat menggunakan Transfusi untuk mencegah kekalahan stres (stres 10) secara clutch di babak kritis.
- **NOT ALLOW:** Transfusi tidak boleh dilakukan jika stat yang dikorbankan kurang dari biaya (misal: jika Stres hanya 1, Mode A tidak bisa diaktifkan).
- **DO:** Selalu tampilkan animasi pertukaran partikel halus antar-gauge stat (misal dari Merah ke Biru) saat Transfusi aktif.
- **DON'T:** Jangan gunakan istilah teknis psikiatri berat yang menakut-nakuti pemain non-gamer; gunakan istilah ramah seperti "Ubah Cemas Jadi Fokus" atau "Tenangkan Hati".

### 2.4. Kartu Eksklusif Tara
- **ID:** `TEK_36`
- **Nama:** Cognitive Reframing
- **Biaya Energi:** 2
- **Efek:** +20 Progres Pengerjaan pada tugas yang dipilih. Jika nilai Stres Tara saat ini $\ge 5$, konversi langsung seluruh Stres di atas 4 menjadi **+10 Poin Pemahaman** tambahan pada mata kuliah terkait.
- **Deskripsi:** Mengubah sudut pandang dari ancaman deadline menjadi tantangan pembuktian diri, meredam kecemasan seketika menjadi wawasan belajar mendalam.

### 2.5. Jadwal Perkuliahan Tara (22 SKS)
1. **Psikologi Klinis & Konseling Dasar** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Senin (Cycle 1, 5, 9, 13) | Babak: Pagi
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
2. **Psikometri & Konstruksi Alat Ukur** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Rabu (Cycle 2, 6, 10) | Babak: Siang
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
3. **Psikologi Kognitif & Neurosains** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Jumat (Cycle 3, 7, 11) | Babak: Sore
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
4. **Modifikasi Perilaku & CBT** (3 SKS) — *Playable (In-Cycle)*
   - Jadwal: Kamis (Cycle 4, 8, 12) | Babak: Malam (Kelas Praktikum Studio Konseling)
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +10-20 Poin Pemahaman
5. **Psikologi Sosial Eksperimental** (4 SKS) — *Story-Through (Off-Cycle)*
   - Jadwal: Selasa (Minggu 1, 2, 3, 4) | Babak: Siang | Otomatis Hadir
6. **Kode Etik Psikologi Indonesia** (3 SKS) — *Story-Through (Off-Cycle)*
   - Jadwal: Sabtu (Minggu 1, 2, 3) | Babak: Pagi | Otomatis Hadir

### 2.6. Daftar 21 Tugas Tara (`TSK-0701` s/d `TSK-0721`)
1. `TSK-0701` | *Psikologi Klinis & Konseling Dasar* | **Refleksi Wawancara Konseling Suportif** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 1–4 | Peluang: Pasti
2. `TSK-0702` | *Psikologi Klinis & Konseling Dasar* | **Analisis Kasus Gangguan Kecemasan Umum** | Skala: Sedang | Target: 35 Pemahaman, 60 Progres | Cycle: 3–7 | Peluang: Pasti
3. `TSK-0703` | *Psikologi Klinis & Konseling Dasar* | **Rancangan Panduan Pertolongan Pertama Psikologis** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 2–5 | Peluang: Sedang
4. `TSK-0704` | *Psikometri & Konstruksi Alat Ukur* | **Penyusunan Aitem Kuesioner Regulasi Emosi** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 1–4 | Peluang: Pasti
5. `TSK-0705` | *Psikometri & Konstruksi Alat Ukur* | **Uji Validitas Isi & Reliabilitas Cronbach's Alpha** | Skala: Sedang | Target: 40 Pemahaman, 65 Progres | Cycle: 4–8 | Peluang: Pasti
6. `TSK-0706` | *Psikometri & Konstruksi Alat Ukur* | **Analisis Diskriminasi Aitem Kurva Karakteristik** | Skala: Sedang | Target: 35 Pemahaman, 55 Progres | Cycle: 5–9 | Peluang: Sedang
7. `TSK-0707` | *Psikologi Kognitif & Neurosains* | **Eksperimen Persepsi Visual & Stroop Effect** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 2–5 | Peluang: Pasti
8. `TSK-0708` | *Psikologi Kognitif & Neurosains* | **Makalah Arsitektur Memori Kerja & Overload Kognitif** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 4–8 | Peluang: Pasti
9. `TSK-0709` | *Psikologi Kognitif & Neurosains* | **Review Jurnal Neuroplastisitas Otak Dewasa Muda** | Skala: Kecil | Target: 20 Pemahaman, 30 Progres | Cycle: 6–10 | Peluang: Sedang
10. `TSK-0710` | *Modifikasi Perilaku & CBT* | **Desain Lembar Pemantauan Pikiran Otomatis Negatif** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 2–6 | Peluang: Pasti
11. `TSK-0711` | *Modifikasi Perilaku & CBT* | **Modul Program Intervensi Desensitisasi Sistematis** | Skala: Sedang | Target: 45 Pemahaman, 70 Progres | Cycle: 6–10 | Peluang: Pasti
12. `TSK-0712` | *Modifikasi Perilaku & CBT* | **Laporan Terapi Pembiasaan Operan pada Kebiasaan Belajar** | Skala: Besar | Target: 60 Pemahaman, 85 Progres | Cycle: 7–11 | Peluang: Sedang
13. `TSK-0713` | *Psikologi Sosial Eksperimental* | **Rancangan Eksperimen Lapangan Konformitas Kelompok** | Skala: Kecil | Target: 25 Pemahaman, 35 Progres | Cycle: 3–6 | Peluang: Pasti
14. `TSK-0714` | *Psikologi Sosial Eksperimental* | **Laporan Dinamika Bystander Effect di Lingkungan Kampus** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 5–9 | Peluang: Pasti
15. `TSK-0715` | *Kode Etik Psikologi Indonesia* | **Analisis Dilema Etika Kerahasiaan Rekam Medis Klien** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 1–5 | Peluang: Pasti
16. `TSK-0716` | *Kode Etik Psikologi Indonesia* | **Kajian Komparasi Informed Consent Riset Digital** | Skala: Sedang | Target: 35 Pemahaman, 55 Progres | Cycle: 6–10 | Peluang: Sedang
17. `TSK-0717` | *Psikologi Klinis & Konseling Dasar* | **Studi Komparasi Terapi Humanistik vs Eksistensial** | Skala: Besar | Target: 65 Pemahaman, 90 Progres | Cycle: 8–12 | Peluang: Sedang
18. `TSK-0718` | *Psikometri & Konstruksi Alat Ukur* | **Standarisasi Norma Alat Tes Bakat Minat Mahasiswa** | Skala: Besar | Target: 70 Pemahaman, 95 Progres | Cycle: 9–13 | Peluang: Kecil
19. `TSK-0719` | *Psikologi Klinis & Konseling Dasar* | **Laporan Asesmen & Desain Intervensi Kasus Nyata (Standar)** | Skala: Tugas Akhir | Target: 100 Pemahaman, 100 Progres | Cycle: 8–9 | Peluang: Pool TA (Pasti)
20. `TSK-0720` | *Psikologi Klinis & Konseling Dasar* | **Pengembangan Alat Ukur Skala Regulasi Diri Akademik Tervalidasi** | Skala: Tugas Akhir | Target: 110 Pemahaman, 125 Progres | Cycle: 8–9 | Peluang: Pool TA (Sedang)
21. `TSK-0721` | *Psikologi Klinis & Konseling Dasar* | **Skripsi Komprehensif: Eksperimen CBT Terhadap Penurunan Burnout Akademis** | Skala: Tugas Akhir | Target: 120 Pemahaman, 150 Progres | Cycle: 8–9 | Peluang: Pool TA (Kecil)

---

## 3. KARAKTER 2: CHR-08 — Bagas (Fakultas Kedokteran)

### 3.1. Profil & Karakteristik
- **ID:** `CHR-08`
- **Nama:** Bagas
- **Fakultas:** Fakultas Kedokteran
- **Program Studi:** S1 Pendidikan Dokter (Kedokteran Umum)
- **MBTI:** ISTP
- **Total SKS:** 24 SKS
- **Stat Awal:** Energi: 10, Joy: 4, Stres: 2
- **Nama Trait:** `Somatic Shutdown`
- **Deskripsi Karakter:**  
  Mahasiswa kedokteran tangguh dengan jam terbang belajar dan praktikum laboratorium yang luar biasa panjang. Mampu memforsir tubuh hingga batas maksimal, namun memiliki titik patah biologis di mana sistem sarafnya mogok total (*Somatic Shutdown*), memaksanya berhenti tanpa bisa memainkan kartu belajar sama sekali.

### 3.2. Trait & Aturan Mekanik (Somatic Shutdown & Hyper-Recharge)
1. **Mekanisme Pemicu Somatic Shutdown (Drop Biologis):**
   Bagas memiliki parameter internal `workStreak` (jumlah babak berturut-turut tanpa istirahat):
   - Jika Bagas memainkan kartu teknik belajar selama **3 babak berturut-turut**, maka pada babak berikutnya ia otomatis masuk ke kondisi **Somatic Shutdown**.
   - Selain itu, jika nilai Stres Bagas mencapai $\ge 8$ pada awal babak, tubuhnya seketika menolak bekerja dan memicu Somatic Shutdown darurat.
2. **Kondisi Somatic Shutdown (Forced Rest / Zero-Card Hand):**
   - **TIDAK ADA KARTU TEKNIK YANG DAPAT DIMAINKAN.**
   - Di slot tangan pemain, seluruh kartu teknik terkunci/hilang (*Hand Size = 0*).
   - Pemain **HANYA BISA MEMILIH MENU ISTIRAHAT** (`IST_01` s/d `IST_12` atau *Istirahat Sejenak*). Tombol kartu belajar non-aktif dengan keterangan: *"Tubuhmu menolak bergerak. Waktunya tidur atau pingsan."*
3. **Efek Positif (Hyper-Recharge Buff):**
   - Saat berada dalam kondisi Somatic Shutdown, pemulihan dari aksi istirahat yang dipilih menjadi **2x lipat (+100% pemulihan Energi dan -100% reduksi Stres ekstra)**.
   - Setelah babak istirahat paksa tersebut selesai, Bagas mendapatkan buff **"Awakened Stamina"** untuk 2 babak ke depan: seluruh kartu teknik belajar mendapatkan **+35% Progres Pengerjaan** dan diskon **-1 Biaya Energi**.
4. **Efek Negatif (Negative Trait):**
   - Kehilangan fleksibilitas babak: pemain tidak bisa mengebut tugas di saat-saat darurat jika Somatic Shutdown aktif tepat di depan deadline.
   - Mengambil istirahat santai saat `workStreak` masih 0 hanya memulihkan 50% Energi (karena ritme tubuh Bagas terbiasa lelah berat sebelum bisa tidur lelap).

### 3.3. Guardrails (Do / Don't / Allow / Not Allow)
- **ALLOW:** Pemain yang pintar manajemen tempo dapat sengaja memicu Somatic Shutdown untuk mendapatkan pemulihan raksasa dan buff +35% progres pengerjaan di babak genting.
- **NOT ALLOW:** Dilarang mengizinkan pemain merestart babak atau menggunakan tombol Reroll saat Somatic Shutdown aktif (Reroll terkunci karena tidak ada kartu tangan).
- **DO:** Tampilkan layar gelap redup atau vignette kelopak mata menutup perlahan di background UI saat Somatic Shutdown terpicu untuk memberi umpan balik visual imersif.
- **DON'T:** Jangan menganggap Somatic Shutdown sebagai kekalahan game over; ini adalah mekanik ritme tidur alami mahasiswa kedokteran.

### 3.4. Kartu Eksklusif Bagas
- **ID:** `TEK_37`
- **Nama:** Clinical Triage
- **Biaya Energi:** 1
- **Efek:** Tentukan 1 tugas aktif di meja belajar. Seketika selesaikan **+35% dari sisa progres tugas tersebut**, namun naikkan nilai Stres sebesar **+2 Stres** dan langsung tambahkan **+2 poin ke indikator kelelahan** (*workStreak*).
- **Deskripsi:** Menilai situasi gawat darurat dengan memotong semua prosedur yang tidak esensial, menuntaskan inti tugas dalam kecepatan kilat dengan mengorbankan stamina mental.

### 3.5. Jadwal Perkuliahan Bagas (24 SKS)
1. **Anatomi & Fisiologi Manusia Lanjut** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Senin (Cycle 1, 5, 9, 13) | Babak: Pagi
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
2. **Patologi Klinik & Parasitologi** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Selasa (Cycle 2, 6, 10, 14) | Babak: Siang
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
3. **Farmakologi Medis & Terapi Obat** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Kamis (Cycle 3, 7, 11) | Babak: Sore
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
4. **Keterampilan Klinis Dasar & Bedah Minor** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Jumat (Cycle 4, 8, 12) | Babak: Malam (Jaga Stase Laboratorium Keterampilan Medik)
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
5. **Bioetika Humaniora Kedokteran** (4 SKS) — *Story-Through (Off-Cycle)*
   - Jadwal: Rabu (Minggu 1, 2, 3, 4) | Babak: Pagi | Otomatis Hadir
6. **Ilmu Kesehatan Masyarakat & Epidemiologi** (4 SKS) — *Story-Through (Off-Cycle)*
   - Jadwal: Sabtu (Minggu 1, 2, 3, 4) | Babak: Siang | Otomatis Hadir

### 3.6. Daftar 21 Tugas Bagas (`TSK-0801` s/d `TSK-0821`)
1. `TSK-0801` | *Anatomi & Fisiologi Manusia Lanjut* | **Hapalan Topografi Nervus Kranialis & Kadav** | Skala: Kecil | Target: 25 Pemahaman, 35 Progres | Cycle: 1–4 | Peluang: Pasti
2. `TSK-0802` | *Anatomi & Fisiologi Manusia Lanjut* | **Laporan Diseksi Sistem Vaskular Jantung** | Skala: Sedang | Target: 40 Pemahaman, 65 Progres | Cycle: 3–7 | Peluang: Pasti
3. `TSK-0803` | *Anatomi & Fisiologi Manusia Lanjut* | **Sketsa Jalur Konduksi Neuromuskular Ekstremitas** | Skala: Kecil | Target: 20 Pemahaman, 40 Progres | Cycle: 2–5 | Peluang: Sedang
4. `TSK-0804` | *Patologi Klinik & Parasitologi* | **Identifikasi Mikroskopis Sediaan Apus Darah Tepi** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 1–4 | Peluang: Pasti
5. `TSK-0805` | *Patologi Klinik & Parasitologi* | **Analisis Profil Kimia Darah & Elektrolit Pasien Syok** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 4–8 | Peluang: Pasti
6. `TSK-0806` | *Patologi Klinik & Parasitologi* | **Laporan Siklus Hidup & Vektor Plasmodium Falciparum** | Skala: Sedang | Target: 35 Pemahaman, 55 Progres | Cycle: 5–9 | Peluang: Sedang
7. `TSK-0807` | *Farmakologi Medis & Terapi Obat* | **Kalkulasi Dosis Terapeutik Pediatrik & Geriatrik** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 2–6 | Peluang: Pasti
8. `TSK-0808` | *Farmakologi Medis & Terapi Obat* | **Peta Mekanisme Kerja Antibiotik Golongan Beta-Laktam** | Skala: Sedang | Target: 45 Pemahaman, 65 Progres | Cycle: 5–9 | Peluang: Pasti
9. `TSK-0809` | *Farmakologi Medis & Terapi Obat* | **Studi Interaksi Obat Antihipertensi Polifarmasi** | Skala: Kecil | Target: 25 Pemahaman, 35 Progres | Cycle: 6–10 | Peluang: Sedang
10. `TSK-0810` | *Keterampilan Klinis Dasar & Bedah Minor* | **Ujian Simulasi Pemasangan Kateter & Jalur Infus** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 2–5 | Peluang: Pasti
11. `TSK-0811` | *Keterampilan Klinis Dasar & Bedah Minor* | **Dokumentasi Teknik Jahit Luka Interrupted Suture** | Skala: Sedang | Target: 40 Pemahaman, 65 Progres | Cycle: 6–10 | Peluang: Pasti
12. `TSK-0812` | *Keterampilan Klinis Dasar & Bedah Minor* | **Portofolio Resusitasi Jantung Paru (BCLS) Terstandar** | Skala: Besar | Target: 65 Pemahaman, 90 Progres | Cycle: 7–11 | Peluang: Sedang
13. `TSK-0813` | *Bioetika Humaniora Kedokteran* | **Analisis Dilema Etik Tindakan Do Not Resuscitate (DNR)** | Skala: Kecil | Target: 25 Pemahaman, 35 Progres | Cycle: 3–6 | Peluang: Pasti
14. `TSK-0814` | *Bioetika Humaniora Kedokteran* | **Esai Hubungan Empati Dokter-Pasien di Ruang Darurat** | Skala: Sedang | Target: 35 Pemahaman, 55 Progres | Cycle: 5–9 | Peluang: Pasti
15. `TSK-0815` | *Ilmu Kesehatan Masyarakat & Epidemiologi* | **Penyelidikan Epidemiologi Kejadian Luar Biasa DBD** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 1–5 | Peluang: Pasti
16. `TSK-0816` | *Ilmu Kesehatan Masyarakat & Epidemiologi* | **Rancangan Program Skrining Sindrom Metabolik Puskesmas** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 6–10 | Peluang: Sedang
17. `TSK-0817` | *Anatomi & Fisiologi Manusia Lanjut* | **Rekonstruksi Kasus Polineuropati Degeneratif** | Skala: Besar | Target: 65 Pemahaman, 90 Progres | Cycle: 8–12 | Peluang: Sedang
18. `TSK-0818` | *Farmakologi Medis & Terapi Obat* | **Desain Panduan Terapi Terarah Onkologi Molekuler** | Skala: Besar | Target: 75 Pemahaman, 100 Progres | Cycle: 9–13 | Peluang: Kecil
19. `TSK-0819` | *Keterampilan Klinis Dasar & Bedah Minor* | **Laporan Kasus Klinis Komprehensif Stase Bedah (Standar)** | Skala: Tugas Akhir | Target: 100 Pemahaman, 100 Progres | Cycle: 9–12 | Peluang: Pool TA (Pasti)
20. `TSK-0820` | *Keterampilan Klinis Dasar & Bedah Minor* | **Kajian Meta-Analisis Uji Klinis Terapi Kardiovaskular** | Skala: Tugas Akhir | Target: 110 Pemahaman, 125 Progres | Cycle: 9–12 | Peluang: Pool TA (Sedang)
21. `TSK-0821` | *Keterampilan Klinis Dasar & Bedah Minor* | **Skripsi Eksperimental: Uji In-Vitro Fitofarmaka Terhadap Sel Kanker** | Skala: Tugas Akhir | Target: 120 Pemahaman, 150 Progres | Cycle: 9–12 | Peluang: Pool TA (Kecil)

---

## 4. KARAKTER 3: CHR-09 — Reza (Fakultas Hukum)

### 4.1. Profil & Karakteristik
- **ID:** `CHR-09`
- **Nama:** Reza
- **Fakultas:** Fakultas Hukum
- **Program Studi:** S1 Ilmu Hukum (Konsentrasi Praktik Peradilan & Hukum Bisnis)
- **MBTI:** ENTP
- **Total SKS:** 21 SKS
- **Stat Awal:** Energi: 9, Joy: 6, Stres: 1
- **Nama Trait:** `Loophole Gambler & Compulsive Vice`
- **Deskripsi Karakter:**  
  Mahasiswa hukum yang berotak encer, cerdik mencari celah aturan, dan berjiwa penjudi. Selalu mencari jalan pintas tercepat untuk menyelesaikan tugas, namun memiliki hobi negatif yang kompulsif (sunmori motor balap dan spekulasi trading digital) yang dapat mengacaukan jadwal kuliahnya jika diabaikan atau dilakukan berlebihan.

### 4.2. Trait & Aturan Mekanik (Hobi Negatif & Kartu Joker)
1. **Mekanisme Hobi Negatif Wajib (The Compulsive Vice):**
   - Setiap interval **3 Cycle sekali (Cycle 3, 6, 9, 12, 15)** pada babak **Malam**, sebuah kartu khusus bernama **"Pelarian Hobi Liar"** menyusup langsung ke tangan Reza (mengunci 1 slot kartu).
   - **Jika Dimainkan:**
     - Efek: Reza meluapkan hasratnya di jalanan/komputer. Joy seketika melonjak **+4 Joy** dan Stres turun **-2 Stres**.
     - Konsekuensi Buruk: Mengonsumsi **-3 Energi**, dan salah satu tugas aktif di meja belajarnya mengalami penundaan (deadline maju atau progres berkurang **-10 Progres** karena terlena waktu).
   - **Jika Diabaikan / Dibuang (Discard):**
     - Reza menderita debuff **"Restless Itch (Gelisah Kompulsif)"**: Pada 2 Cycle berikutnya, setiap awal babak Joy berkurang **-1 Joy** karena tidak mampu menyalurkan rasa jenuhnya.
2. **Kartu Eksklusif Joker Pembelok Nasib (`TEK_38`):**
   - Kartu Joker **The Devil's Advocate** yang dapat membalikkan kondisi papan permainan secara dramatis.
   - Menggunakan mekanisme **Peluang Celah (Loophole Probability)**:
     - **Peluang Dasar:** 50% Sukses / 50% Gagal.
     - **Bonus Kondisi Joy Tinggi:** Jika Joy Reza saat ini $\ge 7$, rasa percaya dirinya meningkatkan peluang sukses menjadi **75%**.
     - **Hasil Sukses (Menemukan Celah Hukum):** +55 Progres Pengerjaan pada tugas yang dipilih, -3 Stres, dan +1 Kuota Reroll ekstra.
     - **Hasil Gagal (Blunder Fatal / Teguran Dosen):** -20 Progres Pengerjaan tugas (revisi fatal), +4 Stres, dan -2 Joy.

### 4.3. Guardrails (Do / Don't / Allow / Not Allow)
- **ALLOW:** Pemain dapat menggunakan kartu Joker saat mendekati deadline akhir semester sebagai pertaruhan nekat terakhir (*all-or-nothing*).
- **NOT ALLOW:** Dilarang membuat hasil gagal langsung mengakibatkan Game Over otomatis. Kegagalan hanya memberikan penalti stat dan progres tugas agar tetap mendidik dan bisa diperbaiki (*recovery loop*).
- **DO:** Tampilkan efek visual koin emas berputar atau kartu tarot/joker yang membalik sebelum memunculkan teks hasil (*Objection!* atau *Case Dismissed!*).
- **DON'T:** Jangan mengabaikan pesan edukasi psikologis: karakter Reza menunjukkan bahaya adiksi stimulasi instan dan penundaan berbasis percaya diri berlebihan (*overconfidence bias*).

### 4.4. Kartu Eksklusif Reza
- **ID:** `TEK_38`
- **Nama:** The Devil's Advocate
- **Biaya Energi:** 2
- **Efek:** Melakukan kalkulasi risiko yuridis (50% Sukses / 50% Gagal, atau 75% Sukses jika Joy $\ge 7$). Sukses: **+55 Progres**, **-3 Stres**. Gagal: **-20 Progres**, **+4 Stres**.
- **Deskripsi:** Membangun konstruksi argumen hukum yang sangat berani dan kontroversial. Jika diterima dosen, tugas langsung dianggap tuntas; jika ditolak, seluruh draf wajib dirombak total dari nol.

### 4.5. Jadwal Perkuliahan Reza (21 SKS)
1. **Hukum Acara Pidana & Perdata** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Senin (Cycle 1, 5, 9, 13) | Babak: Pagi
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
2. **Hukum Perikatan & Kontrak Bisnis** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Rabu (Cycle 2, 6, 10) | Babak: Siang
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
3. **Hukum Tata Negara & Konstitusi** (4 SKS) — *Playable (In-Cycle)*
   - Jadwal: Kamis (Cycle 3, 7, 11) | Babak: Sore
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +15-25 Poin Pemahaman
4. **Praktik Peradilan Semu (Moot Court)** (3 SKS) — *Playable (In-Cycle)*
   - Jadwal: Jumat (Cycle 4, 8, 12) | Babak: Siang (Sidang Simulasi Pengadilan)
   - Dampak: -3 Energi, -2 Joy, +1 Stres | +10-20 Poin Pemahaman
5. **Filsafat Hukum & Logika Yuridis** (3 SKS) — *Story-Through (Off-Cycle)*
   - Jadwal: Selasa (Minggu 1, 2, 3) | Babak: Sore | Otomatis Hadir
6. **Hukum Kekayaan Intelektual** (3 SKS) — *Story-Through (Off-Cycle)*
   - Jadwal: Sabtu (Minggu 1, 2, 3) | Babak: Pagi | Otomatis Hadir

### 4.6. Daftar 21 Tugas Reza (`TSK-0901` s/d `TSK-0921`)
1. `TSK-0901` | *Hukum Acara Pidana & Perdata* | **Resume Berita Acara Pemeriksaan (BAP) Saksi** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 1–4 | Peluang: Pasti
2. `TSK-0902` | *Hukum Acara Pidana & Perdata* | **Penyusunan Surat Dakwaan Alternatif Tindak Pidana** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 3–7 | Peluang: Pasti
3. `TSK-0903` | *Hukum Acara Pidana & Perdata* | **Kajian Yuridis Eksepsi Kewenangan Mengadili** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 2–5 | Peluang: Sedang
4. `TSK-0904` | *Hukum Perikatan & Kontrak Bisnis* | **Analisis Klausul Baku Kontrak Waralaba Digital** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 1–4 | Peluang: Pasti
5. `TSK-0905` | *Hukum Perikatan & Kontrak Bisnis* | **Legal Audit Dokumen Wanprestasi Pengadaan Barang** | Skala: Sedang | Target: 40 Pemahaman, 65 Progres | Cycle: 4–8 | Peluang: Pasti
6. `TSK-0906` | *Hukum Perikatan & Kontrak Bisnis* | **Rancangan Perjanjian Kerahasiaan (NDA) Startup** | Skala: Sedang | Target: 35 Pemahaman, 55 Progres | Cycle: 5–9 | Peluang: Sedang
7. `TSK-0907` | *Hukum Tata Negara & Konstitusi* | **Anotasi Putusan Mahkamah Konstitusi Uji Materi UU** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 2–6 | Peluang: Pasti
8. `TSK-0908` | *Hukum Tata Negara & Konstitusi* | **Makalah Sengketa Kewenangan Lembaga Negara (SKLN)** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 4–8 | Peluang: Pasti
9. `TSK-0909` | *Hukum Tata Negara & Konstitusi* | **Kajian Komparasi Sistem Pemilu Proporsional Terbuka** | Skala: Kecil | Target: 20 Pemahaman, 30 Progres | Cycle: 6–10 | Peluang: Sedang
10. `TSK-0910` | *Praktik Peradilan Semu (Moot Court)* | **Penyusunan Berkas Pembelaan (Pledoi) Perkara Pidana** | Skala: Kecil | Target: 20 Pemahaman, 35 Progres | Cycle: 2–5 | Peluang: Pasti
11. `TSK-0911` | *Praktik Peradilan Semu (Moot Court)* | **Simulasi Pemeriksaan Silang (Cross-Examination)** | Skala: Sedang | Target: 45 Pemahaman, 70 Progres | Cycle: 6–10 | Peluang: Pasti
12. `TSK-0912` | *Praktik Peradilan Semu (Moot Court)* | **Penyusunan Putusan Hakim (Vonnis) Perdata Lengkap** | Skala: Besar | Target: 65 Pemahaman, 85 Progres | Cycle: 7–11 | Peluang: Sedang
13. `TSK-0913` | *Filsafat Hukum & Logika Yuridis* | **Esai Analisis Teori Keadilan Distributif John Rawls** | Skala: Kecil | Target: 25 Pemahaman, 35 Progres | Cycle: 3–6 | Peluang: Pasti
14. `TSK-0914` | *Filsafat Hukum & Logika Yuridis* | **Kritik Positivisme Hukum Hans Kelsen di Era Modern** | Skala: Sedang | Target: 35 Pemahaman, 55 Progres | Cycle: 5–9 | Peluang: Pasti
15. `TSK-0915` | *Hukum Kekayaan Intelektual* | **Penyusunan Dokumen Pendaftaran Merek Dagang UKM** | Skala: Kecil | Target: 25 Pemahaman, 40 Progres | Cycle: 1–5 | Peluang: Pasti
16. `TSK-0916` | *Hukum Kekayaan Intelektual* | **Kajian Pelanggaran Hak Cipta Karya Seni Berbasis AI** | Skala: Sedang | Target: 40 Pemahaman, 60 Progres | Cycle: 6–10 | Peluang: Sedang
17. `TSK-0917` | *Hukum Acara Pidana & Perdata* | **Berkas Uji Peninjauan Kembali (PK) Bukti Baru Novum** | Skala: Besar | Target: 65 Pemahaman, 90 Progres | Cycle: 8–12 | Peluang: Sedang
18. `TSK-0918` | *Hukum Perikatan & Kontrak Bisnis* | **Restrukturisasi Utang Korporasi & Kepailitan (PKPU)** | Skala: Besar | Target: 70 Pemahaman, 95 Progres | Cycle: 9–13 | Peluang: Kecil
19. `TSK-0919` | *Praktik Peradilan Semu (Moot Court)* | **Berkas Memori Banding & Simulasi Sidang Tipikor (Standar)** | Skala: Tugas Akhir | Target: 100 Pemahaman, 100 Progres | Cycle: 5–8 | Peluang: Pool TA (Pasti)
20. `TSK-0920` | *Praktik Peradilan Semu (Moot Court)* | **Drafting Legal Opinion Sengketa Akuisisi Korporasi Global** | Skala: Tugas Akhir | Target: 110 Pemahaman, 125 Progres | Cycle: 5–8 | Peluang: Pool TA (Sedang)
21. `TSK-0921` | *Praktik Peradilan Semu (Moot Court)* | **Skripsi Komparatif: Celah Regulasi Digital Assets & Perlindungan Konsumen** | Skala: Tugas Akhir | Target: 120 Pemahaman, 150 Progres | Cycle: 5–8 | Peluang: Pool TA (Kecil)

---

## 5. Integrasi Database Engine & Struktur JSON

Untuk memudahkan implementasi langsung ke dalam file JSON data proyek (`karakter.json`, `jadwal_kuliah.json`, `tugas_karakter.json`, dan `teknik.json`), data ketiga karakter telah diformat mengikuti struktur skema master yang ada.

### 5.1. Cuplikan Objek `karakter.json` (CHR-07, CHR-08, CHR-09)
```json
[
  {
    "id": "CHR-07",
    "name": "Tara",
    "faculty": "Fakultas Psikologi",
    "major": "Psikologi",
    "mbti": "INFJ",
    "totalSks": 22,
    "initialEnergy": 8,
    "initialJoy": 5,
    "initialStress": 2,
    "traitName": "Emotional Transfusion",
    "finalProjectSpawn": "Transisi Midterm - Peak (Cycle 8 - 9) [Tipe C: Penyeimbang]",
    "positiveTrait": "Dapat menukar 2 Stres menjadi +2 Energi, 2 Joy menjadi -3 Stres, atau 2 Energi menjadi +2 Joy. Jika Stres <= 2, perolehan Poin Pemahaman bertambah +15%.",
    "negativeTrait": "Melakukan Transfusi 2x dalam siklus yang sama memicu kondisi Ego Depletion (+1 Biaya Energi kartu pada babak berikutnya & Transfusi terkunci 1 Cycle).",
    "description": "Mahasiswi psikologi yang memahami regulasi emosi diri. Mampu menukar-nukar energi psikisnya untuk menjaga keseimbangan batin, namun berisiko mengalami kelelahan mental jika terlalu sering memanipulasi emosinya."
  },
  {
    "id": "CHR-08",
    "name": "Bagas",
    "faculty": "Fakultas Kedokteran",
    "major": "Pendidikan Dokter",
    "mbti": "ISTP",
    "totalSks": 24,
    "initialEnergy": 10,
    "initialJoy": 4,
    "initialStress": 2,
    "traitName": "Somatic Shutdown",
    "finalProjectSpawn": "Chapter 3: Peak (Cycle 9 - 12) [Tipe B: Deadline Fighter]",
    "positiveTrait": "Saat Somatic Shutdown aktif, pemulihan aksi istirahat berlipat ganda 2x lipat dan babak berikutnya mendapatkan buff Awakened Stamina (+35% Progres & -1 Biaya Energi).",
    "negativeTrait": "Bekerja 3 babak berturut-turut memicu Somatic Shutdown: kartu tangan terkunci (0 kartu teknik), pemain dipaksa hanya bisa memilih aksi istirahat.",
    "description": "Mahasiswa kedokteran berdaya tahan fisik tinggi yang terbiasa kerja marathon. Mampu memulihkan diri dengan cepat saat tertidur pulas, namun tubuhnya bisa mogok total tanpa bisa membuka buku jika dipaksa tanpa henti."
  },
  {
    "id": "CHR-09",
    "name": "Reza",
    "faculty": "Fakultas Hukum",
    "major": "Ilmu Hukum",
    "mbti": "ENTP",
    "totalSks": 21,
    "initialEnergy": 9,
    "initialJoy": 6,
    "initialStress": 1,
    "traitName": "Loophole Gambler",
    "finalProjectSpawn": "Chapter 2: Midterm (Cycle 5 - 8) [Tipe A: Perencana]",
    "positiveTrait": "Memiliki kartu eksklusif The Devil's Advocate (Joker 50:50 dengan lonjakan +55 Progres jika sukses). Peluang sukses naik menjadi 75% saat Joy >= 7.",
    "negativeTrait": "Setiap 3 Cycle disusupi kartu Hobi Negatif malam hari yang jika diabaikan menyebabkan Joy berkurang -1 setiap babak karena gelisah tertahan.",
    "description": "Mahasiswa hukum cerdas yang gemar mencari jalan pintas dan sensasi risiko tinggi. Progres tugasnya bisa melesat kilat saat taruhannya berhasil, namun rentan terdistraksi hobi malam yang menguras waktu."
  }
]
```

### 5.2. Penambahan Kartu Eksklusif di `teknik.json`
```json
[
  {
    "id": "TEK_36",
    "name": "Cognitive Reframing (Kartu Eksklusif Tara)",
    "scaleApplicability": "Semua Skala",
    "energyCost": 2,
    "baseProgress": 20,
    "baseUnderstanding": 5,
    "stressImpact": 0,
    "joyImpact": 1,
    "specialEffect": "Jika Stres >= 5, konversi seluruh Stres di atas 4 menjadi +10 Poin Pemahaman ekstra.",
    "flavorText": "Mengubah ancaman menjadi tantangan bermakna. Cemas luruh, pemahaman tumbuh."
  },
  {
    "id": "TEK_37",
    "name": "Clinical Triage (Kartu Eksklusif Bagas)",
    "scaleApplicability": "Semua Skala",
    "energyCost": 1,
    "baseProgress": 35,
    "baseUnderstanding": 0,
    "stressImpact": 2,
    "joyImpact": -1,
    "specialEffect": "Langsung menuntaskan 35% sisa target progres tugas di meja, namun menaikkan indikator lelah +2.",
    "flavorText": "Dalam kondisi kritis, hanya ada satu prioritas: selamatkan tugas sebelum pasien kolaps."
  },
  {
    "id": "TEK_38",
    "name": "The Devil's Advocate (Kartu Eksklusif Reza)",
    "scaleApplicability": "Semua Skala",
    "energyCost": 2,
    "baseProgress": 0,
    "baseUnderstanding": 0,
    "stressImpact": 0,
    "joyImpact": 0,
    "specialEffect": "Taruhan Yuridis 50:50 (atau 75% jika Joy >= 7). Menang: +55 Progres, -3 Stres. Kalah: -20 Progres, +4 Stres.",
    "flavorText": "Di hadapan pengadilan dosen pembimbing, argumen radikal ini bisa jadi mahakarya atau malapetaka."
  }
]
```

---

## 6. Verifikasi & Kepatuhan Konstitusi Proyek Jadwal-In!

1. **Hukum 1 (Format Konsisten):** ID entitas verbatim `CHR-07` s/d `CHR-09`, `TSK-0701` s/d `TSK-0921`, `TEK_36` s/d `TEK_38`.
2. **Hukum 3 (Glossary Aligned):** Tidak ada istilah asing yang melanggar konvensi (menggunakan `energy`, `joy`, `stress`, `understanding`, `progress`, dll.).
3. **Hukum 4 (Pure Engine Compatibility):** Seluruh mekanisme Transfusi, Somatic Shutdown, dan Joker Coin Toss dapat diimplementasikan sebagai fungsi murni `engine/characterTrait.ts` tanpa efek samping DOM/React.
4. **Hukum 12 (Bahasa Ramah Non-Gamer):** Teks in-game menghindari jargon kaku seperti "Transmutation/Dossier" dan menggunakan istilah mahasiswa seperti "Tukar Cemas Jadi Fokus", "Tubuh Mogok (Drop Fisik)", "Taruhan Argumen Berani", dan "Laci Tugas".
5. **Hukum 13 (Tanpa Kode Teknis di UI):** Pemain hanya melihat nama "Tara (Psikologi)", "Bagas (Kedokteran)", dan "Reza (Hukum)" tanpa tampilan kode database `CHR-07`.

---
*Dokumen spesifikasi arsitektur ini selesai disusun secara komprehensif dan siap diajukan ke implementasi.*
