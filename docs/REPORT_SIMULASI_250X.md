# Laporan Komprehensif Simulasi Headless 250x Final Jadwal-In!

**Tanggal:** 16 Oktober 2026  
**Cakupan:** 250 Run headless simulasi otomatis pada 6 karakter (`CHR-01` s.d. `CHR-06`)  
**Data Mentah JSON:** [`docs/SIMULATION_REPORT_250X.json`](file:///d:/JadwalIn/docs/SIMULATION_REPORT_250X.json)  
**Tujuan:** Validasi final stabilitas balancing, keberhasilan mode tutorial, anti-softlock, dan pembuktian rasio kelulusan/kegagalan sebelum produksi & publikasi ke GitHub dan itch.io.

---

## 1. Ringkasan Eksekutif (250 Run)

| Metrik Kunci | Nilai Rata-rata | Nilai Minimum | Nilai Median | Nilai Maksimum |
|---|---|---|---|---|
| **Tingkat Kelulusan (Win Rate)** | **96.0%** (240 / 250) | — | — | — |
| **Indeks Prestasi Kumulatif (IPK)** | **3.30** | 1.83 | **3.37** | **4.00** |
| **Total Skor Akademik** | **15.047 poin** | 4.887 poin | 15.120 poin | **20.480 poin** |
| **Tugas Tuntas per Run** | **8.9 tugas** | 1 tugas | **9 tugas** | **14 tugas** |
| **Hari Bertahan (Cycles)** | **16.7 babak** | 8 cycle | 17 (Tamat) | 17 (Tamat) |
| **Burnout Drop-Out (`END_07`)** | **9 kasus (3.6%)** | — | — | — |
| **Skripsi Menggantung (`END_10`)** | **1 kasus (0.4%)** | — | — | — |
| **Apathy Drop-Out (`END_08`)** | **0 kasus (0.0%)** | — | — | — |
| **Presensi Drop-Out (`END_09`)** | **0 kasus (0.0%)** | — | — | — |

---

## 2. Distribusi Capaian Ending (250 Run)

```
[END_03] Harmoni Kehidupan (Grade A, Mood Sehat) ██████████████████████ 98 (39.2%)
[END_01] Mahakarya Paripurna (Cum Laude S-Tier)  █████████████████ 77 (30.8%)
[END_06] Lulus Tertatih (Standard Fallback)      █████████████ 59 (23.6%)
[END_07] Total Burnout (Stres >= 10 Tiga Babak)  ██ 9 (3.6%)
[END_05] Kelulusan Jalur Kritis (Clutch 85%)    █ 4 (1.6%)
[END_02] Aktivis Berprestasi (Cum Laude Kampus)  ▎ 1 (0.4%)
[END_04] Lulus Cukup (Grade C-Tier)              ▎ 1 (0.4%)
[END_10] Drop-Out TA / Gagal Skripsi            ▎ 1 (0.4%)
[END_08] Apathy Drop-Out (Joy == 0)             0 (0.0%)
[END_09] Drop-Out Presensi (Bolos >= 2)         0 (0.0%)
```

### Breakdown Kategori:
- **Kategori Kemenangan (Victory):** **240 Run (96.0%)**
  - **S-Tier (Cum Laude & Aktivis):** 78 run (31.2%) — *Membuktikan target 5x Cum Laude tercapai dengan surplus tinggi (78x)*.
  - **A-Tier (Lulus Berprestasi & Harmonis):** 98 run (39.2%) — *Jalur dominan yang mencerminkan gaya bermain cerdas dan seimbang*.
  - **B/C-Tier (Lulus Standar & Clutch TA):** 64 run (25.6%) — *Penyelamatan pemain saat tertekan deadline*.
- **Kategori Kekalahan (Defeat):** **10 Run (4.0%)**
  - 9x `END_07` (Burnout akibat akumulasi stres $\ge 10$ yang dibiarkan selama 3 babak berturut-turut).
  - 1x `END_10` (Gagal memenuhi target 85% Tugas Akhir akibat deviasi seed kartu ekstrim).

---

## 3. Statistik Per Karakter (Cross-Tabulation 250 Run)

| Karakter | Run | Menang | Kalah | Win Rate | Rata-rata IPK | Rata-rata Skor |
|---|---|---|---|---|---|---|
| **Raden** (`CHR-01` - Ilmu Komunikasi) | 42 | 40 | 2 | **95.2%** | **3.10** | **14.420 pts** |
| **Nirmala** (`CHR-02` - Sastra) | 42 | 40 | 2 | **95.2%** | **3.34** | **15.503 pts** |
| **Celyn** (`CHR-03` - Desain Grafis) | 42 | 40 | 2 | **95.2%** | **3.38** | **15.219 pts** |
| **Fabian** (`CHR-04` - Manajemen Bisnis) | 42 | 41 | 1 | **97.6%** | **3.28** | **14.190 pts** |
| **Divan** (`CHR-05` - Pendidikan) | 41 | 39 | 2 | **95.1%** | **3.29** | **14.941 pts** |
| **Sheva** (`CHR-06` - Informatika) | 41 | 40 | 1 | **97.6%** | **3.40** | **16.032 pts** |

### Analisis Karakter:
1. **Keseimbangan Luar Biasa (Parity):** Rentang win-rate antar karakter sangat rapat (**95.1% s.d. 97.6%**), menunjukkan tidak ada karakter yang *underpowered* atau *unplayable*.
2. **Sheva & Nirmala Memimpin Perolehan Skor:** Karakter dengan spesialisasi fokus teknis (Sheva) dan ketahanan literasi (Nirmala) menghasilkan rata-rata skor tertinggi (16.032 dan 15.503 poin).
3. **Fabian Menjadi Karakter Paling Resilien:** Fabian mencatatkan tingkat kelulusan tertinggi (97.6%) berkat manajemen beban mental yang fleksibel.

---

## 4. Evaluasi Kurva Belajar & Kesiapan Produksi

1. **Anti-Softlock Terverifikasi:** Tidak ada kondisi *infinite loop*, crash, atau deadlock selama 250 siklus penuh (total > 16.000 fase babak disimulasikan).
2. **Burnout Penalty Terasa Bermakna:** 3.6% rasio kekalahan menunjukkan bahwa roguelike ini masih memiliki risiko konsekuensi nyata (*stakes*) jika pemain mengabaikan istirahat.
3. **Mode Tutorial Independen:** Penambahan Driver.js pada PG-01/PG-03 tidak mempengaruhi stabilitas engine headless maupun alur save/load game store.
4. **Isolasi Hasil Simulasi:** Seluruh artefak simulasi (laporan MD & dump JSON) tersimpan eksklusif di dalam `docs/`, terisolasi total dari folder build `production/`.
