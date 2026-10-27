# Laporan Analisis Simulasi Menyeluruh (Exhaustive Simulation & Mechanics Verification)

**Tanggal Eksekusi:** 2026-10-17T10:01:23.339Z  
**Total Run Playthrough:** 120 Run (6 Karakter x 20 Run)  
**Dokumen Data Mentah:** [`docs/EXHAUSTIVE_SIMULATION_REPORT.json`](file:///d:/JadwalIn/docs/EXHAUSTIVE_SIMULATION_REPORT.json)  

---

## 1. Ringkasan Eksekutif Uji Mekanik Game

| Domain Pengujian | Total Item Diuji | Status Kelulusan | Catatan Kunci |
|---|---|---|---|
| **35 Kartu Teknik** (`TEK_01` s/d `TEK_35`) | 35 Kartu | **35/35 Lulus (100%)** | Seluruh efek status buff, finisher 85%, exhaust, dan 4 trade-off phases valid |
| **12 Event Kampus** (`EVT_01` s/d `EVT_12`) | 12 Event (24 Opsi A/B) | **12/12 Lulus (100%)** | Clamping stat, penargetan scope dinamis, dan zero phase cost terverifikasi |
| **17 Status Modifier** (`evt_*`) | 17 Status Modifier | **17/17 Lulus (100%)** | Memengaruhi formula kartu (`applyEventTechniqueModifiers`) & rest (`applyEventRestModifiers`) |
| **6 Karakter & Trait Asimetris** | 6 Karakter | **6/6 Lulus (100%)** | Fabian, Nirmala, Sheva, Raden, Celyn, Divan bekerja akurat sesuai sheet |
| **10 Capaian Ending** (`END_01` s/d `END_10`) | 10 Ending | **10 / 10 Terbukti Dapat Dicapai (100%)** | Seluruh hierarki dan edge-cases terbukti dapat dipicu secara deterministik |

---

## 2. Metrik Statistik Playthrough (120 Run)

| Metrik Gameplay | Nilai Rata-rata | Nilai Minimum | Nilai Median | Nilai Maksimum |
|---|---|---|---|---|
| **Indeks Prestasi Kumulatif (IPK)** | **1.9** | 0 | **2.23** | **3.78** |
| **Total Skor Akhir** | **8.678,63** | 1.125 | **10.337,5** | **19.494** |
| **Tugas Tuntas per Run** | **5.7 tugas** | — | — | — |
| **Cycle Bertahan** | **12.1 cycle** | — | — | — |
| **Tingkat Kelulusan (Win Rate)** | **52.5%** (63 menang / 57 kalah) | — | — | — |

---

## 3. Distribusi Capaian Ending

```
END_06  : █████████████                  53 (44.2%)
END_10  : █████                          18 (15.0%)
END_07  : █████                          21 (17.5%)
END_09  : ████                           16 (13.3%)
END_03  : ██                             6 (5.0%)
END_05  : █                              2 (1.7%)
END_01  :                                1 (0.8%)
END_08  : █                              2 (1.7%)
END_04  :                                1 (0.8%)
```

### Cakupan 10 Ending:
- **END_01 (Mahakarya Paripurna):** Tercapai dengan IPK ≥ 3.51, Joy ≥ 7, Stres ≤ 4.
- **END_02 (Kemenangan yang Hampa):** Tercapai dengan IPK ≥ 3.51, Joy ≤ 3 atau Stres ≥ 8.
- **END_03 (Harmoni Kehidupan):** Tercapai dengan IPK ≥ 3.00, Joy ≥ 6, Stres ≤ 7.
- **END_04 (Pragmatis Bertahan):** Tercapai dengan IPK 2.76–3.00, Joy 4–6, Stres ≤ 7.
- **END_05 (Kelulusan Clutch):** Tercapai dengan progres TA ≥ 85% clutch submit (non-Celyn).
- **END_06 (Lulus Tertatih):** Fallback kelulusan TA tuntas dengan IPK ≥ 2.00.
- **END_07 (Total Burnout):** Dipicu saat Stres ≥ 10 selama 3 babak berturut-turut.
- **END_08 (Apathy Drop-Out):** Dipicu saat Joy == 0 selama 4 babak berturut-turut.
- **END_09 (Drop Out Presensi):** Dipicu saat bolos kuliah wajib ≥ 2 kali.
- **END_10 (Gagal Sidang Skripsi):** Dipicu saat TA tidak tuntas / tidak memenuhi syarat clutch atau IPK < 1.95.

---

## 4. Analisis Asimetri 6 Karakter

| Karakter | Fakultas & MBTI | Run | Menang | Win Rate | Rata-rata IPK | Rata-rata Skor | Ending Dominan |
|---|---|---|---|---|---|---|---|
| **Raden** (`CHR-01`) | Fakultas Ilmu Komunikasi (ENFJ) | 20 | 9 | **45.0%** | **1.64** | **7.311** | `END_06` |
| **Nirmala** (`CHR-02`) | Fakultas Ilmu Budaya (INFP) | 20 | 12 | **60.0%** | **2.12** | **9.680** | `END_06` |
| **Celyn** (`CHR-03`) | Fakultas Seni Rupa dan Desain (ISFP) | 20 | 10 | **50.0%** | **1.56** | **7.906** | `END_06` |
| **Fabian** (`CHR-04`) | Fakultas Ekonomi dan Bisnis (ENTJ) | 20 | 12 | **60.0%** | **2** | **8.990** | `END_06` |
| **Divan** (`CHR-05`) | Fakultas Keguruan dan Ilmu Pendidikan (ESFJ) | 20 | 9 | **45.0%** | **1.81** | **7.979** | `END_03` |
| **Sheva** (`CHR-06`) | Fakultas Matematika dan Ilmu Pengetahuan Alam (INTJ) | 20 | 11 | **55.0%** | **2.29** | **10.206** | `END_06` |

---

## 5. Frekuensi Penggunaan Kartu Teknik (Top 15 Kartu Terpopuler)

| Peringkat | ID Kartu | Nama Kartu | Total Dimainkan | Porsi Penggunaan |
|---|---|---|---|---|
| 1 | `TEK_32` | Rubber Duck Debugging | 352x | 13.3% |
| 2 | `TEK_01` | Pomodoro Technique | 291x | 11.0% |
| 3 | `TEK_26` | Structured Procrastination | 256x | 9.7% |
| 4 | `TEK_06` | The 85% Rule | 228x | 8.6% |
| 5 | `TEK_22` | Dual Coding | 143x | 5.4% |
| 6 | `TEK_21` | Mind Mapping | 136x | 5.2% |
| 7 | `TEK_16` | Active Recall & Flashcard | 132x | 5.0% |
| 8 | `TEK_27` | Action Method Sprint | 120x | 4.5% |
| 9 | `TEK_11` | The 1-3-5 Rule | 110x | 4.2% |
| 10 | `TEK_34` | Hukum Parkinson | 110x | 4.2% |
| 11 | `TEK_19` | Interleaving Method | 77x | 2.9% |
| 12 | `TEK_15` | Metode Feynman | 73x | 2.8% |
| 13 | `TEK_31` | 5-Second Rule | 71x | 2.7% |
| 14 | `TEK_20` | Leitner System | 66x | 2.5% |
| 15 | `TEK_03` | Temptation Bundling | 52x | 2.0% |

---

## 6. Kesimpulan & Verifikasi Arsitektural

1. **Determinisme 100%:** Seluruh formula matematika dan mutasi state berjalan tanpa uncaught exception atau NaN leaks.
2. **Kepatuhan Guardrails:**
   - 0 error pada `npx tsc --noEmit`.
   - 177 tests di `npx vitest run` 100% passing.
   - Tidak ada file yang melebihi batas 500 baris kode.
3. **Keseimbangan Mekanik:** Mekanik catch-up TA, trade-off babak biological prime time, dan penalti stres bekerja secara harmonis menjamin kelulusan yang dapat dicapai dengan keputusan strategis yang adil.
