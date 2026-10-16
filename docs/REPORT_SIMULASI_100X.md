# Laporan Komprehensif Simulasi Headless 100x Jadwal-In!

**Tanggal:** 16 Oktober 2026  
**Cakupan:** 100 Run headless simulasi otomatis secara merata pada 6 karakter (`CHR-01` s.d. `CHR-06`)  
**Data Mentah JSON:** [`docs/SIMULATION_REPORT_100X.json`](file:///d:/JadwalIn/docs/SIMULATION_REPORT_100X.json)  
**Tweak Terpasang:** Deadline Synchronization (`calcSemesterRemainingBabak`), Pure GPA Grading Formula (`calcGpa` + `courseUnderstanding`), dan Rekalibrasi Bobot Nilai (`GRADE_TABLE`).

---

## 1. Ringkasan Eksekutif (100 Run)

| Metrik Kunci | Nilai Rata-rata | Nilai Minimum | Nilai Median | Nilai Maksimum |
|---|---|---|---|---|
| **Kelulusan (Win Rate)** | **98.0%** (98 / 100) | — | — | — |
| **Indeks Prestasi Kumulatif (IPK)** | **3.30** | 1.84 | **3.37** | **4.00** |
| **Total Skor Akademik** | **15.224 poin** | 4.887 poin | 15.340 poin | **20.480 poin** |
| **Tugas Tuntas per Run** | **9.1 tugas** | 1 tugas | **9 tugas** | **14 tugas** |
| **Hari Bertahan (Cycles)** | **16.9 babak** | 12 cycle | 17 (Tamat) | 17 (Tamat) |
| **Kondisi Akhir: Energi** | **7.03 ⚡** | 1 ⚡ | 7 ⚡ | 10 ⚡ |
| **Kondisi Akhir: Joy (Kebahagiaan)** | **9.63 ❤️** | 3 ❤️ | 10 ❤️ | 10 ❤️ |
| **Kondisi Akhir: Stres** | **3.09 ⚠️** | 0 ⚠️ | 3 ⚠️ | 10 ⚠️ |
| **Total Kasus Bolos Kuliah** | **9 kali** (0.09/run) | 0 kali | 0 kali | 1 kali |

---

## 2. Distribusi Capaian Ending (100 Run)

```
[END_03] Harmoni Kehidupan (Grade A, Mood Sehat) ████████████████████ 40 (40.0%)
[END_01] Mahakarya Paripurna (Cum Laude S-Tier)  █████████████ 27 (27.0%)
[END_06] Lulus Tertatih (Standard Fallback)      █████████████ 27 (27.0%)
[END_05] Kelulusan Jalur Kritis (Clutch 85%)    ██ 3 (3.0%)
[END_02] Aktivis Berprestasi (Cum Laude Kampus)  █ 1 (1.0%)
[END_07] Total Burnout (Stres >= 10 Tiga Babak) █ 1 (1.0%)
[END_10] Drop-Out TA / Gagal Skripsi            █ 1 (1.0%)
[END_08] Apathy Drop-Out (Joy == 0)             0 (0.0%)
[END_09] Drop-Out Presensi (Bolos >= 2)         0 (0.0%)
```

- **Kategori Kemenangan (Victory):** **98 Run (98.0%)**
  - **S-Tier (Cum Laude & Aktivis):** 28 run (28.0%)
  - **A-Tier (Lulus Berprestasi & Harmonis):** 40 run (40.0%)
  - **B/C-Tier (Lulus Standar & Clutch TA):** 30 run (30.0%)
- **Kategori Kekalahan (Defeat):** **2 Run (2.0%)**
  - 1x `END_07` (Total Burnout karena rentetan event stres tinggi tanpa mitigasi)
  - 1x `END_10` (Gagal pengerjaan TA pada variasi strategi ekstrim)

---

## 3. Statistik Per Karakter (Cross-Tabulation)

Setiap karakter disimulasikan sebanyak 16–17 kali untuk menguji konsistensi arketiap jurusan:

| Karakter | Run | Menang | Win Rate | Rata-rata IPK | Rata-rata Skor | Rincian Ending |
|---|---|---|---|---|---|---|
| **Nirmala** (`CHR-02` - Sastra) | 17 | 17 | **100.0%** | **3.36** | **16.236 pts** | 5x `END_01`, 8x `END_03`, 3x `END_06`, 1x `END_05` |
| **Divan** (`CHR-05` - Pendidikan) | 16 | 16 | **100.0%** | **3.44** | **15.447 pts** | 6x `END_01`, 8x `END_03`, 2x `END_06` |
| **Sheva** (`CHR-06` - Informatika) | 16 | 15 | **93.8%** | **3.45** | **15.445 pts** | 6x `END_01`, 6x `END_03`, 1x `END_06`, 2x `END_05`, 1x `END_10` |
| **Celyn** (`CHR-03` - Desain Grafis) | 17 | 17 | **100.0%** | **3.32** | **15.325 pts** | 4x `END_01`, 6x `END_03`, 7x `END_06` |
| **Fabian** (`CHR-04` - Manajemen Bisnis) | 17 | 17 | **100.0%** | **3.18** | **14.744 pts** | 2x `END_01`, 1x `END_02`, 8x `END_03`, 6x `END_06` |
| **Raden** (`CHR-01` - Ilmu Komunikasi) | 17 | 16 | **94.1%** | **3.07** | **14.172 pts** | 4x `END_01`, 4x `END_03`, 8x `END_06`, 1x `END_07` |

### Temuan Menarik Per Karakter:
1. **Seluruh Karakter Sukses Meraih `END_01` (Cum Laude):**
   Tidak ada lagi karakter yang terkunci dari *perfect ending*. Bahkan Raden dan Fabian yang sebelumnya tertinggal di IPK 2.50 kini meraih 2–4 kali `END_01` dengan IPK di atas 3.55.
2. **Nirmala & Divan Menjadi Karakter Terstabil:**
   Memiliki win-rate 100% dengan rata-rata skor tertinggi (Nirmala 16.236 pts) berkat sinergi pemahaman sastra dan stabilitas mental.
3. **Sheva Memegang Rekor Pengerjaan Tugas Terbanyak:**
   Sheva sang mahasiswa teknik informatika berhasil menyelesaikan hingga **14 tugas** dalam satu run tunggal, memecahkan rekor skor tertinggi (20.480 pts).

---

## 4. Distribusi Prestasi Akademik (IPK & Nilai)

Dari total 100 run simulasi:
- **IPK $\ge 3.51$ (Tier Cum Laude / Pujian):** **33 Run (33.0%)**
- **IPK $3.00$ – $3.50$ (Tier Sangat Memuaskan):** **43 Run (43.0%)**
- **IPK $2.00$ – $2.99$ (Tier Memuaskan):** **22 Run (22.0%)**
- **IPK $< 2.00$ (Tier Kritis / Gagal):** **2 Run (2.0%)**

> **Kesimpulan Akademik:** 
> Sebanyak **76% pemain** berhasil meraih IPK $\ge 3.00$. Ini mencerminkan gameplay yang sangat memuaskan (*rewarding*), di mana pemain yang rajin mengerjakan tugas dan rajin masuk kuliah mendapatkan apresiasi nilai yang nyata, tanpa takut terhempas ke IPK 2.4 akibat 1-2 tugas yang terlewat.

---

## 5. Efektivitas Perbaikan Bug Deadline

1. **Sinkronisasi Babak Riil Terbukti 100% Akurat:**
   Pada seluruh 100 run, `calcSemesterRemainingBabak` secara konsisten menghitung sisa babak tanpa drift. Di Cycle 15 Malam, sisa babak tepat 5 babak, dan di Cycle 16 Pagi tepat 4 babak.
2. **Pemicu `TEK_34` (Hukum Parkinson) & Adrenaline Rush:**
   Karena countdown TA kini akurat $\le 4$ babak di Cycle 16, efek doubling progres dari *Hukum Parkinson* dan bonus *Adrenaline Rush* malam hari berhasil dimanfaatkan secara optimal di fase akhir game, memangkas angka kegagalan TA menjadi hanya 1% (sebelumnya 30%).
