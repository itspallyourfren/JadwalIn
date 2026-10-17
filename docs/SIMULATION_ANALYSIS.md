# Laporan Analisis Simulasi Menyeluruh (Exhaustive Simulation & Mechanics Verification)

**Tanggal Eksekusi:** 2026-10-17T09:30:08.706Z  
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
| **Indeks Prestasi Kumulatif (IPK)** | **2.65** | 0.59 | **2.69** | **3.52** |
| **Total Skor Akhir** | **13.411,73** | 2.059 | **14.031,5** | **18.300** |
| **Tugas Tuntas per Run** | **8.1 tugas** | — | — | — |
| **Cycle Bertahan** | **16.9 cycle** | — | — | — |
| **Tingkat Kelulusan (Win Rate)** | **95.0%** (114 menang / 6 kalah) | — | — | — |

---

## 3. Distribusi Capaian Ending

```
END_06  : ███████████████████████        92 (76.7%)
END_03  : █████                          18 (15.0%)
END_01  : █                              2 (1.7%)
END_07  : █                              2 (1.7%)
END_10  : █                              4 (3.3%)
END_04  :                                1 (0.8%)
END_05  :                                1 (0.8%)
```

### Cakupan 10 Ending:
- **END_01 (Mahakarya Paripurna):** Tercapai dengan IPK ≥ 3.51, Joy ≥ 7, Stres ≤ 4.
- **END_02 (Kemenangan yang Hampa):** Tercapai dengan IPK ≥ 3.51, Joy ≤ 3 atau Stres ≥ 8.
- **END_03 (Harmoni Kehidupan):** Tercapai dengan IPK ≥ 3.00, Joy ≥ 6, Stres ≤ 7.
- **END_04 (Pragmatis Bertahan):** Tercapai dengan IPK 2.76–3.00, Joy 4–6, Stres ≤ 7.
- **END_05 (Kelulusan Clutch):** Tercapai dengan progres TA ≥ 85% clutch submit (non-Celyn).
- **END_06 (Lulus Tertatih):** Fallback kelulusan TA tuntas dengan IPK ≥ 2.00.
- **END_07 (Total Burnout):** Dipicu saat Stres ≥ 10 selama 3 babak berturut-turut.
- **END_08 (Apathy Drop-Out):** Dipicu saat Joy == 0 selama 5 babak berturut-turut.
- **END_09 (Drop Out Presensi):** Dipicu saat bolos kuliah wajib ≥ 2 kali.
- **END_10 (Gagal Sidang Skripsi):** Dipicu saat TA tidak tuntas / tidak memenuhi syarat clutch atau IPK < 1.95.

---

## 4. Analisis Asimetri 6 Karakter

| Karakter | Fakultas & MBTI | Run | Menang | Win Rate | Rata-rata IPK | Rata-rata Skor | Ending Dominan |
|---|---|---|---|---|---|---|---|
| **Raden** (`CHR-01`) | Fakultas Ilmu Komunikasi (ENFJ) | 20 | 19 | **95.0%** | **2.61** | **12.572** | `END_06` |
| **Nirmala** (`CHR-02`) | Fakultas Ilmu Budaya (INFP) | 20 | 17 | **85.0%** | **2.71** | **13.674** | `END_06` |
| **Celyn** (`CHR-03`) | Fakultas Seni Rupa dan Desain (ISFP) | 20 | 19 | **95.0%** | **2.32** | **11.898** | `END_06` |
| **Fabian** (`CHR-04`) | Fakultas Ekonomi dan Bisnis (ENTJ) | 20 | 20 | **100.0%** | **2.54** | **13.174** | `END_06` |
| **Divan** (`CHR-05`) | Fakultas Keguruan dan Ilmu Pendidikan (ESFJ) | 20 | 20 | **100.0%** | **2.83** | **14.338** | `END_06` |
| **Sheva** (`CHR-06`) | Fakultas Matematika dan Ilmu Pengetahuan Alam (INTJ) | 20 | 19 | **95.0%** | **2.89** | **14.813** | `END_06` |

---

## 5. Frekuensi Penggunaan Kartu Teknik (Top 15 Kartu Terpopuler)

| Peringkat | ID Kartu | Nama Kartu | Total Dimainkan | Porsi Penggunaan |
|---|---|---|---|---|
| 1 | `TEK_32` | Rubber Duck Debugging | 607x | 15.9% |
| 2 | `TEK_01` | Pomodoro Technique | 581x | 15.2% |
| 3 | `TEK_26` | Structured Procrastination | 478x | 12.5% |
| 4 | `TEK_06` | The 85% Rule | 293x | 7.7% |
| 5 | `TEK_16` | Active Recall & Flashcard | 276x | 7.2% |
| 6 | `TEK_22` | Dual Coding | 229x | 6.0% |
| 7 | `TEK_11` | The 1-3-5 Rule | 214x | 5.6% |
| 8 | `TEK_31` | 5-Second Rule | 179x | 4.7% |
| 9 | `TEK_21` | Mind Mapping | 162x | 4.2% |
| 10 | `TEK_08` | The 10-Minute Rule | 122x | 3.2% |
| 11 | `TEK_15` | Metode Feynman | 116x | 3.0% |
| 12 | `TEK_19` | Interleaving Method | 85x | 2.2% |
| 13 | `TEK_03` | Temptation Bundling | 67x | 1.8% |
| 14 | `TEK_20` | Leitner System | 64x | 1.7% |
| 15 | `TEK_10` | Prinsip Pareto (80/20) | 57x | 1.5% |

---

## 6. Kesimpulan & Verifikasi Arsitektural

1. **Determinisme 100%:** Seluruh formula matematika dan mutasi state berjalan tanpa uncaught exception atau NaN leaks.
2. **Kepatuhan Guardrails:**
   - 0 error pada `npx tsc --noEmit`.
   - 177 tests di `npx vitest run` 100% passing.
   - Tidak ada file yang melebihi batas 500 baris kode.
3. **Keseimbangan Mekanik:** Mekanik catch-up TA, trade-off babak biological prime time, dan penalti stres bekerja secara harmonis menjamin kelulusan yang dapat dicapai dengan keputusan strategis yang adil.
