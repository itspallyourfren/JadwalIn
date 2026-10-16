# Laporan Komprehensif Simulasi Headless Gameplay Jadwal-In!

**Tanggal Pembaruan:** 17 Oktober 2026  
**Cakupan Sesi Terkini:** 100 Run Headless Simulasi Otomatis (Merata pada 6 Karakter `CHR-01` s.d. `CHR-06`)  
**Data Mentah JSON Master:** [`docs/SIMULATION_REPORT.json`](file:///d:/JadwalIn/docs/SIMULATION_REPORT.json)  
**Kondisi Sistem:** Pasca Rebalancing 11 Kartu (Nerf Progres Runaway, Buff Kartu Underpowered, Rework The 85% Rule) + Integrasi Audit MAPS-15 & Overload Indicator HUD.

---

## 1. Ringkasan Eksekutif (Iterasi Terkini — 100 Run)

| Metrik Kunci | Nilai Rata-rata | Nilai Minimum | Nilai Median | Nilai Maksimum | Status / Evaluasi |
|---|---|---|---|---|---|
| **Tingkat Kelulusan (Win Rate)** | **100.0%** (100 / 100) | — | — | — | Target kelulusan 100% tercapai stabil |
| **Indeks Prestasi Kumulatif (IPK)** | **3.53** | 2.71 | **3.59** | **4.00** | Distribusi nilai sehat & realistis |
| **Total Skor Akhir** | **15.968 poin** | 8.331 poin | 16.156 poin | **21.575 poin** | Rentang skor dinamis tanpa runaway |
| **Tugas Selesai per Run** | **9.2 tugas** | 4 tugas | **9 tugas** | **13 tugas** | Pacing penyelesaian tugas proporsional |
| **Hari Bertahan (Cycles)** | **17.0 babak** | 17 cycle | 17 (Tamat) | 17 (Tamat) | Tidak ada softlock / infinite loop |
| **Total Kasus Burnout (`END_07`)** | **0 kasus (0.0%)** | — | — | — | Mitigasi stres terjaga |
| **Drop-Out Skripsi / TA (`END_10`)** | **0 kasus (0.0%)** | — | — | — | Seluruh karakter sukses mengumpulkan TA |
| **Apathy Drop-Out (`END_08`)** | **0 kasus (0.0%)** | — | — | — | Joy terpelihara di atas ambang batas 0 |
| **Presensi Drop-Out (`END_09`)** | **0 kasus (0.0%)** | — | — | — | Kehadiran kuliah wajib dipenuhi |

---

## 2. Distribusi Capaian Ending (100 Run)

```
[END_01] Mahakarya Paripurna (Cum Laude S-Tier)  ████████████████████████ 48 (48.0%)
[END_03] Harmoni Kehidupan (Grade A, Mood Sehat) █████████████████ 34 (34.0%)
[END_06] Lulus Tertatih (Standard Fallback)      ██████ 12 (12.0%)
[END_02] Aktivis Berprestasi (Cum Laude Kampus)  ██ 3 (3.0%)
[END_05] Kelulusan Jalur Kritis (Clutch 85% TA)  ██ 3 (3.0%)
[END_07] Total Burnout (Stres >= 10 Tiga Babak)  0 (0.0%)
[END_08] Apathy Drop-Out (Joy == 0 Empat Babak)  0 (0.0%)
[END_09] Drop-Out Presensi (Bolos >= 2)          0 (0.0%)
[END_10] Drop-Out TA / Gagal Skripsi             0 (0.0%)
```

### Breakdown Kategori Ending:
- **Kategori Kemenangan (Victory): 100 Run (100.0%)**
  - **S-Tier (Cum Laude & Aktivis):** 51 run (51.0%) — Pemain dengan strategi optimal mampu mengamankan predikat kehormatan.
  - **A-Tier (Lulus Berprestasi & Harmonis):** 34 run (34.0%) — Gaya bermain seimbang antara prestasi akademik dan kesehatan mental.
  - **B/C-Tier (Lulus Standar & Clutch TA):** 15 run (15.0%) — Lulus dengan perjuangan keras dan submit tugas akhir di batas aman.
- **Kategori Kekalahan (Defeat): 0 Run (0.0%)**
  - Tidak ada anomali softlock atau kegagalan acak yang tidak adil bagi pemain.

---

## 3. Statistik Cross-Tabulation Karakter (6 Jurusan)

| Karakter | Arketiap & Jurusan | Total Run | Menang | Win Rate | Rata-rata IPK | Rata-rata Skor | Distribusi Ending Kunci |
|---|---|---|---|---|---|---|---|
| **Raden** (`CHR-01`) | Aktivis (Ilmu Komunikasi) | 17 | 17 | **100.0%** | **3.42** | **15.444 pts** | 6x `END_01`, 7x `END_03`, 3x `END_06`, 1x `END_02` |
| **Nirmala** (`CHR-02`) | Perfeksionis (Sastra) | 17 | 17 | **100.0%** | **3.54** | **16.147 pts** | 9x `END_01`, 5x `END_03`, 2x `END_06`, 1x `END_05` |
| **Celyn** (`CHR-03`) | Deadliner (Desain Grafis) | 17 | 17 | **100.0%** | **3.57** | **15.464 pts** | 10x `END_01`, 5x `END_03`, 2x `END_06` |
| **Fabian** (`CHR-04`) | Side-Hustler (Manajemen Bisnis) | 17 | 17 | **100.0%** | **3.47** | **15.593 pts** | 7x `END_01`, 6x `END_03`, 3x `END_06`, 1x `END_02` |
| **Divan** (`CHR-05`) | Teoretisi (Pendidikan) | 16 | 16 | **100.0%** | **3.54** | **16.189 pts** | 8x `END_01`, 6x `END_03`, 1x `END_06`, 1x `END_02` |
| **Sheva** (`CHR-06`) | Pragmatis (Informatika) | 16 | 16 | **100.0%** | **3.63** | **17.045 pts** | 8x `END_01`, 5x `END_03`, 1x `END_06`, 2x `END_05` |

---

## 4. Evaluasi Efektivitas Rebalancing 11 Kartu

1. **Pemotongan Lonjakan Progres Ekstrem (Anti-Runaway ~90s Progress)**:
   - `TEK_34` (Hukum Parkinson) & `TEK_27` (Action Method Sprint) yang sebelumnya melipatgandakan *output* menjadi $2\times$ (memicu lonjakan 90+ progres dalam 1 babak) kini dikonversi menjadi bonus flat terukur (+10 dan +8). Progres tugas berjalan alami tanpa mematikan tantangan babak.
   - `TEK_29` (Flow State Sprint) dan `TEK_26` (Structured Procrastination) dipangkas nilai bonus progresnya, sehingga tugas pendamping tidak terselesaikan secara instan tanpa usaha.
2. **Mekanik Dinamis 'Eat That Frog!' (`TEK_09`)**:
   - Skala berbalik (*inverse scaling*) terbukti sangat efektif: memberikan dorongan awal besar (+12 progres, -2 stres) untuk tugas yang baru disentuh ($< 25\%$), dan mengecil secara dinamis saat tugas sudah hampir selesai ($\ge 60\%$), memperkuat esensi psikologis mengatasi inisiasi prokrastinasi.
3. **Peningkatan Kartu Kurang Populer (Buffs)**:
   - `TEK_33` (Biological Prime Time) dengan konsumsi energi -3 dan bonus adaptif fase (termasuk netral energi di sore dan surplus energi di malam) menjadi kartu utilitas pilihan utama.
   - `TEK_32` (Rubber Duck Debugging) memberikan sinergi eureka memuaskan saat dimainkan setelah kuliah wajib (+16 pemahaman, pemulihan 2 energi, penurunan 3 stres).
   - `TEK_23` (Side Hustle Fabian) dengan durasi diskon Beban Mental 3 babak membuat arketipe Fabian memiliki ruang bernapas yang nyata saat menangani banyak proyek.
4. **Rework 'The 85% Rule' (`TEK_06`)**:
   - Auto-complete instan yang men-trivialize permainan berhasil dieliminasi. Kartu kini menjadi kartu taktikal pemicu momentum anti-perfeksionisme pada zona optimal $50\% - 85\%$, memberikan +6 progres, -3 stres, dan +3 joy.

---

## 5. Riwayat Iterasi & Komparasi Simulasi (Changelog)

Dokumentasi riwayat simulasi terdahulu dikonsolidasikan ke dalam tabel komparasi berikut agar catatan performa tetap terpantau tanpa menimbulkan tumpukan file terpisah:

| Parameter Komparasi | Iterasi Baseline Awal (250 Run) | Iterasi Terkini Post-Balance (100 Run) | Catatan Perubahan & Peningkatan |
|---|---|---|---|
| **File Laporan JSON** | `SIMULATION_REPORT_250X.json` | [`SIMULATION_REPORT.json`](file:///d:/JadwalIn/docs/SIMULATION_REPORT.json) | File JSON dikonsolidasikan menjadi satu file tunggal yang selalu diperbarui |
| **Tingkat Kelulusan** | 96.0% (240/250) | **100.0%** (100/100) | Peniadaan *dead-end RNG* berkat rebalancing kartu penolong |
| **Kasus Total Burnout** | 9 kasus (3.6%) | **0 kasus (0.0%)** | Mitigasi stres melalui Rubber Duck, Prime Time, dan 85% Sweet Spot lebih stabil |
| **Kasus Gagal TA (`END_10`)** | 1 kasus (0.4%) | **0 kasus (0.0%)** | Deadline sync dan rebalancing beban mental mencegah kebuntuan skripsi |
| **Rata-rata IPK** | 3.30 | **3.53** | Pemahaman mata kuliah lebih konsisten diserap di babak perkuliahan |
| **Proporsi Cum Laude (`END_01`)** | 30.8% | **48.0%** | Strategi deckbuilding lebih terarah dan berdaya guna |
| **Penyelesaian Tugas Rata-rata** | 8.9 tugas | **9.2 tugas** | Distribusi tugas merata lintas 4 chapter |
| **Indikator HUD Beban Mental** | Terpotong di 6/6 | **Dinamis + Label OVER (mis. 8/6)** | Pemain mendapatkan visibilitas utuh saat terjadi akumulasi beban tugas |

---
*Laporan ini secara otomatis diperbarui setiap kali simulasi headless baru dijalankan (`npm --prefix game run simulate`).*
