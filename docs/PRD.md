# Product Requirement Document (PRD) — Jadwal-In

**Versi:** 2.0.0 (Master Database 100% Aligned)  
**Status:** Approved & Locked via /architect & /grill-me  
**Sumber Kebenaran:** Google Sheets 12-Sheet (*Jadwal-In! Master Database*)  
**Tech Stack:** Vite + React + TypeScript Pragmatis (.tsx) + Tailwind CSS + Framer Motion + Zustand (Persist)  
**Visual Style:** Modern Anime Game UI (Stage Tetap 16:9, Non-Web Layout)

---

## 1. Visi Produk & Pilar Desain

### 1.1 Ringkasan Eksekutif

*Jadwal-In!* adalah game **Deckbuilding Roguelike RPG Simulasi Manajemen Waktu Mahasiswa** untuk single-player. Pemain berperan sebagai mahasiswa semester akhir yang harus bertahan hidup melewati 16 hari kalender perkuliahan (*16 Cycle / 4 Chapter*), menyeimbangkan kesehatan mental (*Joy & Stres*), stamina fisik (*Energi*), penguasaan materi perkuliahan (*Shared Course Pool 0–120%*), serta menuntaskan Tugas Akhir (Skripsi) sebelum batas waktu fatal demi meraih gelar kelulusan terbaik.

### 1.2 Tiga Pilar Desain Inti

1. **Meaningful Resource Trade-Off (Zero Free Lunch):** Setiap aksi kartu memiliki harga ganda—bukan hanya konsumsi Energi (-2 s.d. -9), melainkan trade-off langsung terhadap Joy dan Stres. Menjadi mahasiswa berprestasi tanpa menjaga kewarasan akan berujung pada *Burnout Kronis* atau *Dropout*.
2. **Tactile Modern Anime Game UI:** Game dibangun dengan stage tetap 16:9 (1920×1080 letterboxed) bergaya anime modern (referensi: *Persona 5, Honkai Star Rail, Blue Archive, Genshin Impact*). Bukan sekadar formulir web; ada kartu fisik ber-rarity border, gauge bersegmen, dialog event penuh drama kampus, dan efek *juicy* di setiap aksi.
3. **Deterministic & High-Replayability Roguelike:** Setiap run diatur oleh *Seeded PRNG (Mulberry32)* sehingga run dapat disimpan secara deterministik. Karakter arketipe MBTI yang berbeda memberikan gaya bermain yang sangat variatif (Early Planner, Balanced, Deadline Fighter).

---

## 2. Target Pemain & User Stories

### 2.1 Target Audiens

- Penggemar genre deckbuilding roguelike (*Slay the Spire, Balatro, Backpack Hero*).
- Pemain casual hingga mid-core yang menyukai tema kehidupan kampus, humor mahasiswa Indonesia, dan simulasi manajemen waktu anime.

### 2.2 User Stories Utama

- *Sebagai pemain*, saya ingin memilih 1 dari 6 karakter mahasiswa dengan keunikan jadwal, total SKS, stat awal, dan trait MBTI agar setiap run terasa berbeda secara taktis.
- *Sebagai pemain*, saya ingin menyusun kombinasi kartu teknik belajar dan istirahat untuk menyelesaikan tugas-tugas kuliah sebelum masa aktifnya kedaluwarsa tanpa terkena drop out presensi atau burnout.
- *Sebagai pemain*, saya ingin memiliki opsi darurat seperti *The 85% Rule* saat situasi genting agar skripsi saya tetap bisa disubmit walau harus menanggung penalti nilai.
- *Sebagai pemain*, saya ingin melihat evaluasi transkrip KHS di akhir semester lengkap dengan rolling grade berbasis pemahaman, skor total run, dan epilog ending cerita karakter saya.

---

## 3. Core Gameplay Loop & Kalender Akademik

### 3.1 Tiga Tingkatan Hierarki Waktu

```mermaid
flowchart TD
    subgraph Macro [Macro Loop: 1 Semester / 16 Cycle]
        S1[Cycle 1 - 4: Chapter 1 Prolog] --> S2[Cycle 5 - 8: Chapter 2 Midterm]
        S2 --> S3[Cycle 9 - 12: Chapter 3 Peak]
        S3 --> S4[Cycle 13 - 16: Chapter 4 Finale]
        S4 --> S5[Cycle 16 Malam: Evaluasi IPK, Skor & Ending]
    end

    subgraph Meso [Meso Loop: 1 Cycle / 1 Hari Kalender]
        C1[Pagi: 1 Babak] --> C2[Siang: 1 Babak]
        C2 --> C3[Sore: 1 Babak]
        C3 --> C4[Malam: 1 Babak]
        C4 --> C5[Regulasi Transisi Harian Malam-ke-Pagi]
    end

    subgraph Micro [Micro Loop: 1 Phase / 1 Babak Aksi]
        P1[Draw 3 Playable Hand] --> P2{Sesi Kuliah Aktif?}
        P2 -- Ya --> P3[Kartu Khusus 'Kuliah Wajib' Hadir di Hand]
        P2 -- Tidak --> P4[3 Kartu Teknik Acak]
        P3 & P4 --> P5[Pemain Mainkan 1 Kartu ATAU Istirahat Cepat]
        P5 --> P6[Kalkulasi Multiplier & Update Stat]
        P6 --> P7[Cek Countdown Tenggat Tugas & Status Mental]
    end
```

### 3.2 Kalender Akademik 16 Cycle & Struktur Hari

| Cycle Run | Chapter | Hari Aktif (Playable) | Hari Pasif (Story-Through) | Status Kuliah Aktif | Fitur Kunci Chapter |
| --- | --- | --- | --- | --- | --- |
| **Cycle 1** | Chapter 1: Prolog | Senin (Minggu 1) | Selasa, Kamis, Sabtu | Kuliah Aktif (Pagi/Siang) | Orientasi awal, tugas Kecil/Sedang, modal awal |
| **Cycle 2** | Chapter 1: Prolog | Rabu (Minggu 1) | Selasa, Kamis, Sabtu | Kuliah Aktif (Siang/Sore) | Drafting Kartu Baru ke-1 (PG-05) |
| **Cycle 3** | Chapter 1: Prolog | Jumat (Minggu 1) | Selasa, Kamis, Sabtu | Kuliah Aktif (Pagi/Malam) | Cicilan progres tugas pertama |
| **Cycle 4** | Chapter 1: Prolog | Minggu (Minggu 1) | - (Libur Mandiri) | Bebas Kuliah | Evaluasi Chapter 1, Deck Thinning ke-1 (PG-06) |
| **Cycle 5** | Chapter 2: Midterm | Senin (Minggu 2) | Selasa, Kamis, Sabtu | Kuliah Aktif (Pagi/Siang) | Tugas Besar aktif; TA aktif (Early Planner) |
| **Cycle 6** | Chapter 2: Midterm | Rabu (Minggu 2) | Selasa, Kamis, Sabtu | Kuliah Aktif (Siang/Sore) | Drafting Kartu Baru ke-2 (PG-05) |
| **Cycle 7** | Chapter 2: Midterm | Jumat (Minggu 2) | Selasa, Kamis, Sabtu | Kuliah Aktif (Sore/Malam) | Manajemen beban mental |
| **Cycle 8** | Chapter 2: Midterm | Minggu (Minggu 2) | - (Libur Mandiri) | Bebas Kuliah | Evaluasi Midterm, Deck Thinning ke-2 (PG-06) |
| **Cycle 9** | Chapter 3: Peak | Senin (Minggu 3) | Selasa (Minggu 3) | Kuliah Aktif (Pagi/Siang) | TA aktif (Deadline Fighter & Balanced) |
| **Cycle 10** | Chapter 3: Peak | Rabu (Minggu 3) | Selasa (Minggu 3) | Kuliah Aktif (Siang/Sore) | Drafting Kartu Baru ke-3 (PG-05) |
| **Cycle 11** | Chapter 3: Peak | Kamis (Minggu 3) | Selasa (Minggu 3) | Kuliah Aktif (Sore/Malam) | Sprint tugas besar |
| **Cycle 12** | Chapter 3: Peak | Sabtu (Minggu 3) | Jumat, Minggu | Bebas Kuliah | Evaluasi Chapter 3, Deck Thinning ke-3 (PG-06) |
| **Cycle 13** | Chapter 4: Finale | Senin (Minggu 4) | Rabu (Minggu 4) | Kuliah Aktif (Pagi/Siang) | Minggu Tenang; Freeze tugas baru non-TA |
| **Cycle 14** | Chapter 4: Finale | Selasa (Minggu 4) | Rabu (Minggu 4) | Kuliah Aktif (Siang/Sore) | Drafting Kartu Baru ke-4 (PG-05) |
| **Cycle 15** | Chapter 4: Finale | Kamis (Minggu 4) | Rabu (Minggu 4) | Kuliah Terakhir | Warning POP-05: Sisa 2 cycle menuju sidang |
| **Cycle 16** | Chapter 4: Finale | Jumat (Minggu 4) | Sabtu, Minggu | Bebas Kuliah (Deadline) | Deadline Day: Submit TA 100% atau 85% Clutch |

*Catatan Sesi Story-Through:* Hari kalender off-cycle diselesaikan secara naratif otomatis. Karakter otomatis hadir kuliah tanpa interaksi babak pemain, tidak mengonsumsi resource, dan menjaga kelancaran semester.

---

## 4. Sistem Ekonomi Sumber Daya & Formula Matematika

### 4.1 Parameter Sumber Daya Pemain

| Parameter | Identifier | Rentang | Ambang Kritis / Efek Spesifik |
| --- | --- | --- | --- |
| **Energi** | `energy` | 0 – 10 | Biaya kartu teknik berkisar -2 s.d. -9. Batas bawah 0 (tidak bisa memainkan kartu jika energi kurang). |
| **Joy** | `joy` | 0 – 10 | Zona aman: 4–7. Zona bonus: > 7 (*Confidence Boost*). Batas kritis: `joy == 0` selama 4 babak berturut-turut memicu **END_08 (Apathy Drop-Out)**. |
| **Stres** | `stress` | 0 – 10 | Zona aman: 0–7. Penalti: $\ge 8$ memicu *High Stress*. Kritis: $\ge 10$ selama 3 babak berturut-turut memicu **END_07 (Total Burnout)**. |
| **Pemahaman** | `understanding` | 0 – 120 | Melekat pada **Mata Kuliah** (*Shared Course Pool*), bukan per tugas. Tidak berkurang saat nugas. Cap maksimal 120%. |
| **Beban Mental** | `mentalBurden` | Diturunkan | Akumulasi tugas aktif: Kecil = 1, Sedang = 2, Besar = 3, Tugas Akhir = 4. Jika $> 6$: penalti pasif +1 Stres/Cycle & -15% efisiensi progres/poin kelebihan beban. |

### 4.2 Formula Multiplier & Perhitungan Progres

1. **Multiplier Poin Pemahaman:**
   $$\text{Multiplier Pemahaman} = \min\left(2.0, 1 + \frac{\text{Pemahaman Matkul}}{100}\right)$$
2. **Multiplier Penalti Stres:**
   $$\text{Multiplier Stres} = \begin{cases} 0.50\times & \text{jika Stres } \ge 10 \\ 0.75\times & \text{jika Stres } \ge 8 \\ 1.00\times & \text{jika Stres } \le 7 \end{cases}$$
3. **Progres Bersih yang Diterima:**
   $$\Delta\text{Progress} = (\text{BaseProgressKartu} \times \text{Multiplier Pemahaman} \times \text{Multiplier Stres}) + \text{BonusTrait} + \text{BonusCondition}$$
4. **Persentase Ketuntasan Tugas:**
   $$\%\text{Progress} = \min\left(100.0\%, \text{round}\left(\frac{\text{Progres Terkumpul}}{\text{Target Progres Tugas}} \times 100, 1\right)\right)$$

### 4.3 Regulasi Transisi Harian (Pergantian Cycle Malam-ke-Pagi)

Terpicu otomatis di akhir Babak Malam saat kalender berganti ke Cycle berikutnya:

1. **Pemulihan Energi Otomatis:** Energi pulih $+3$ secara alami ($\text{cap } 10$). **Khusus jika aksi babak Malam pemain adalah istirahat tidur (misal IST_02 Tidur Nyenyak), energi pulih PENUH ke 10.**
2. **Pasif Joy Alami:** Joy berkurang $-1$ per hari (akumulasi kelelahan rutinitas harian).
3. **Pasif Stres Alami:**
   - Jika Beban Mental $\le 6$: Stres berkurang $-1$ (kondisi terkontrol).
   - Jika Beban Mental $> 6$: Stres bertambah $+1$ (beban mental berlebih menumpuk).
4. **Reset Kuota Reroll:** Kuota reroll tangan direset kembali menjadi 2x.

### 4.4 Formula Lengkap Skor Akhir Run (Leaderboard / Arsip)

Skor dihitung mutlak pada akhir run:
$$\text{Skor Akhir} = \max(0, [\text{Basis Akademik} + \text{Bonus Efisiensi} - \text{Penalti Krisis}] \times \text{Multiplier Status})$$

- $\text{Basis Akademik} = (\text{IPK Akhir} \times 1000) + (\text{Total Progres Tugas Selesai} \times 10)$
- $\text{Bonus Efisiensi} = (\text{Total Sisa Poin Pemahaman All Matkul} \times 5) + (\text{Sisa Joy Akhir} \times 50) + (\text{Sisa Cycle Tersisa} \times 100)$
- $\text{Penalti Krisis} = (\text{Sisa Stres Akhir} \times 30) + (\text{Jumlah Tugas Gugur} \times 250) + (\text{Jika Submit TA 85\%: } 200 \text{ else } 0)$
- $\text{Multiplier Status} = 1.25\times \text{ jika Victory Run}, 0.75\times \text{ jika Defeat Run}$.

---

## 5. Sistem 12 Kondisi Khusus (Buff / Debuff / Mekanik)

Sesuai verbatim sheet *Kondisi*:

| Nama Kondisi | Tipe | Pemicu & Durasi | Efek Permainan |
| --- | --- | --- | --- |
| **The Zone** | Buff | Joy $\ge 8$ dan Stres $\le 3$ di akhir babak. Durasi 2 babak. | Bonus Progres +1 per aksi nugas; biaya Energi berkurang 1 per aksi. |
| **Adrenaline Rush** | Buff | Masuk babak Malam jika ada tugas sisa deadline $< 1$ hari (4 babak). Bertahan babak Malam. | Kecepatan pengerjaan $2\times$ lipat (Progres bertambah ganda); kebal kantuk. Esok pagi: Stres +4, Energi drop ke 1. |
| **Calm Noon** | Buff | Istirahat di babak Sore setelah belajar di babak Siang. Bertahan selama babak Malam. | Mengurangi 2 poin Stres seketika. Bonus +1 Progres pada sesi belajar mandiri pertama di babak Malam. |
| **Task Freeze** | Debuff | Joy $\le 0$ atau $> 3$ tugas aktif mendekati tenggat ($< 1$ minggu). Bertahan sampai Joy $\ge 3$. | Aksi istirahat hanya memulihkan 50% Joy dari nilai normal (minimal pulih 1 Joy). |
| **Burnout Kronis** | Debuff | Stres $\ge 10$ selama 2 babak berturut-turut. Bertahan hingga Stres $< 6$. | Batas maksimal Energi terkunci di 5. Peluang 40% aksi nugas gagal total (0 progres) & memicu istirahat paksa 1 babak. |
| **Sleep Debt** | Debuff | Aksi selain istirahat selama 3 hari berturut-turut di babak Malam (begadang 3 malam beruntun). | Fase Pagi keesokan harinya otomatis terlewati/skip (kehilangan 1 giliran babak, alur langsung berpindah ke Siang). |
| **Beban Mental Berlebih** | Debuff | Total Beban Mental tugas aktif $> 6$. Bertahan selama beban $> 6$. | Penalti +1 Stres pasif per cycle dan penurunan efisiensi progres (-15% per poin kelebihan beban). |
| **Penalti Stres Tinggi** | Debuff | Stres mencapai $\ge 8$ hingga 9 di akhir babak. Bertahan sampai Stres $< 8$. | Multiplier progres turun menjadi $0.75\times$ (-25% efisiensi) dan mengunci bonus pemahaman over-cap (maks 100%). |
| **Panik Presensi** | Debuff | Karakter telah menggunakan 1x kuota toleransi bolos kuliah (sisa kuota 0x). Bertahan s/d akhir semester. | Peringatan bahaya: jika bolos sekali lagi ($\ge 2\times$), matkul terkait Gugur / Nilai E yang memicu evaluasi kegagalan (Loss Condition). |
| **The 85% Rule** | Mekanik Khusus | Progres Tugas Akhir $\ge 85\%$ di Chapter Finale (Cycle 13–16). | Membuka opsi submit instan menuntaskan TA seketika tanpa harus 100%, dengan penalti -1 Tier rolling grade evaluasi. |
| **Efek Prioritas** | Mekanik Khusus | Memainkan kartu bertanda EFEK PRIORITAS (misal TEK_03, TEK_14, TEK_17, TEK_24). Bertahan pada babak tersebut. | Mengesampingkan kalkulasi modifikasi stat reguler dan langsung mengunci nilai stat karakter (kebal modifikasi stat lain pada babak tersebut). |
| **Mastery Sempurna** | Buff | Poin Pemahaman matkul mencapai 101%–120% (Shared Course Pool). Bertahan sepanjang semester. | Jaminan 100% meraih predikat unggul (A- 25%, A 75%) saat evaluasi KHS, memperkuat skor Cum Laude. |

---

## 6. Sistem Karakter & Arketipe MBTI

Setiap karakter memiliki total SKS, stat awal individual, dan trait positif/negatif verbatim dari sheet *Karakter*:

### 6.1 Data Lengkap 6 Karakter Mahasiswa

1. **CHR-01: Raden (ENFJ — Social Butterfly)**
   - *Fakultas / Jurusan:* Fikom / Hubungan Masyarakat (Total 20 SKS)
   - *Stat Awal:* Energi 9, Joy 6, Stres 0
   - *Arketipe TA:* Transisi Midterm–Peak (Cycle 8–9) [Tipe C: Penyeimbang]
   - *Trait Positif:* Aksi istirahat sosial (Nongkrong/Mabar) atau babak Sore memberikan bonus +2 Joy dan +5 Pemahaman acak.
   - *Trait Negatif:* Konsumsi Energi bertambah +1 saat memainkan kartu teknik belajar soliter di babak Malam.
2. **CHR-02: Nirmala (INFP — Nocturnal Muse)**
   - *Fakultas / Jurusan:* FIB / Sastra Indonesia (Total 21 SKS)
   - *Stat Awal:* Energi 7, Joy 5, Stres 1
   - *Arketipe TA:* Chapter 3: Peak (Cycle 9–12) [Tipe B: Deadline Fighter]
   - *Trait Positif:* Seluruh perolehan Pemahaman dan Progres di babak Malam berlipat ganda $1.5\times$ (*Night Surge*).
   - *Trait Negatif:* Pada babak Pagi, opsi kartu tangan berkurang -1 (hanya 2 kartu) dan pemulihan Energi saat istirahat Pagi berkurang -50%.
3. **CHR-03: Celyn (ISFP — Perfectionist Touch)**
   - *Fakultas / Jurusan:* FSRD / DKV (Total 22 SKS)
   - *Stat Awal:* Energi 9, Joy 5, Stres 3
   - *Arketipe TA:* Chapter 2: Midterm (Cycle 5–8) [Tipe A: Perencana]
   - *Trait Positif:* Batas maksimal Progres tugas dapat melampaui 100% hingga 120%; kelebihan progres mendongkrak skor akhir dan memberi +1 Reroll ekstra.
   - *Trait Negatif:* Stres bertambah +1 jika memainkan kartu dengan Progres $< 10$, serta **DILARANG MENGGUNAKAN INSTAN-SELESAI 'THE 85% RULE'** (menolak jalan pintas demi estetika mutlak).
4. **CHR-04: Fabian (ENTJ — Pragmatic Hustler)**
   - *Fakultas / Jurusan:* FEB / Manajemen Keuangan (Total 24 SKS)
   - *Stat Awal:* Energi 10, Joy 4, Stres 1
   - *Arketipe TA:* Chapter 2: Midterm (Cycle 5–8) [Tipe A: Perencana]
   - *Trait Positif:* Memperoleh +1 slot kartu tangan (menjadi 4 kartu) di babak Pagi; memiliki kartu eksklusif 'Side Hustle' (TEK_23); akumulasi Stres deadline berkurang -50%.
   - *Trait Negatif:* Penalti -2 pemulihan Energi saat istirahat spontan; wajib menyisihkan minimal 1 babak istirahat terencana per 2 Cycle agar tidak terkena debuff Energi.
5. **CHR-05: Divan (ESFJ — Reflective Learner)**
   - *Fakultas / Jurusan:* FKIP / Pendidikan B. Inggris (Total 21 SKS)
   - *Stat Awal:* Energi 8, Joy 7, Stres 0
   - *Arketipe TA:* Transisi Midterm–Peak (Cycle 8–9) [Tipe C: Penyeimbang]
   - *Trait Positif:* Perolehan Pemahaman dari seluruh kartu aksi Istirahat mendapat bonus +25%; pemulihan Joy saat istirahat bertambah +1.
   - *Trait Negatif:* Kecepatan pengerjaan tugas (Progres dasar) pada kartu teknik murni tanpa elemen pemahaman berkurang -10%.
6. **CHR-06: Sheva (INTJ — Deep Architect)**
   - *Fakultas / Jurusan:* FMIPA / Ilmu Komputasi (Total 23 SKS)
   - *Stat Awal:* Energi 8, Joy 5, Stres 2
   - *Arketipe TA:* Chapter 3: Peak (Cycle 9–12) [Tipe B: Deadline Fighter]
   - *Trait Positif:* Pasif +10% Pemahaman pada aktivitas soliter. Saat 'The Zone' aktif, efisiensi Progres melonjak +20% dan diskon -1 biaya Energi.
   - *Trait Negatif:* Aktivitas istirahat sosial di Siang/Sore menguras Energi $2\times$ lebih cepat (*Social Battery Low*). Progres tugas non-analitikal melambat -7.5%.

### 6.2 Catch-up Balancing untuk Karakter Late-Spawn (Tipe B & C)

Karakter tipe Late-Spawn (Nirmala, Sheva) menerima modal awal **+10 Poin Pemahaman acak** di Cycle 1 dan **diskon 1 Biaya Energi untuk 3 babak pertama** setelah Tugas Akhir aktif.

---

## 7. Sistem Tugas, Durasi Tenggat & Evaluasi

### 7.1 Skala Tugas & Durasi Tenggat Waktu (Countdown Lifespan)

Sesuai sheet *Skala_Tugas*:

| Skala Tugas | Base Progres | Beban Mental | Durasi Tenggat (Lifespan) | Status Tugas |
| --- | --- | --- | --- | --- |
| **Kecil** | 30.0 Poin | 1 Poin | **3 Cycle (12 Babak)** sejak aktif | Opsional / Penunjang Nilai |
| **Sedang** | 50.0 Poin | 2 Poin | **4 Cycle (16 Babak)** sejak aktif | Penunjang Nilai Semester |
| **Besar** | 75.0 Poin | 3 Poin | **6 Cycle (24 Babak)** sejak aktif | Bobot Utama Semester |
| **Tugas Akhir** | 100.0 Poin | 4 Poin | **Hingga Cycle 16 Babak Malam** | Wajib Kelulusan Run (Non-Droppable) |

### 7.2 Konsekuensi Tenggat Waktu

- **Status "Mendekati Deadline":** Jika sisa waktu tugas $\le 1$ Cycle (4 babak), memicu peringatan visual berkedip dan mengaktifkan potensi *Adrenaline Rush* di babak Malam.
- **Tugas Gugur (Expired):** Jika tugas melewati masa aktifnya tanpa mencapai target progres (100% atau $\ge 85\%$ untuk TA), status tugas berubah menjadi **GUGUR (Nilai E / 0 SKS)** dan memotong potensi IPK akhir.
- **Drop Tugas Sukarela:** Pemain dapat membatalkan tugas reguler (Kecil, Sedang, Besar) melalui Academic Sidebar untuk memotong Beban Mental seketika. Nilai otomatis menjadi E. Khusus Tugas Akhir bersifat **NON-DROPPABLE**.

---

## 8. Sistem Deckbuilding & Katalog Aksi

### 8.1 Mekanisme Rotasi Deck

- **Starter Deck:** 7 kartu teknik awal (Fabian CHR-04 otomatis menyertakan TEK_23 'Side Hustle' + 6 kartu acak).
- **Hand:** Muncul 3 kartu playable per phase (Fabian dapat 4 kartu di Pagi, Nirmala dapat 2 kartu di Pagi).
- **Reroll Hand:** Kuota 2x reroll per Cycle (reset tiap pagi).
- **Drafting (PG-05):** Di awal Cycle genap (2, 4, 6, 8, 10, 12, 14, 16), memilih 1 dari 3 kartu teknik baru atau skip.
- **Thinning (PG-06):** Menghapus maksimal 1 kartu permanen per transisi Chapter (akhir Cycle 4, 8, 12).

### 8.2 Daftar 24 Kartu Teknik (`TEK_01` s.d. `TEK_24`)

1. `TEK_01` Pomodoro Technique (P:+10, Pr:+8, E:-4, J:-3, S:+6) — Bonus pemahaman +0.2x per pemahaman saat ini.
2. `TEK_02` Task Chunking (P:0, Pr:+10, E:-5, J:-2, S:+3) — Memecah target tugas menjadi sub-tugas 10 poin.
3. `TEK_03` Temptation Bundling (P:+5, Pr:+6, E:-5, J:0, S:0) — [EFEK PRIORITAS] Mengunci Stres dan Joy tepat di angka 5.
4. `TEK_04` The Zeigarnik Effect (P:+5, Pr:+7, E:-6, J:-1, S:+4) — Jika pemahaman < 30, beri +25 pemahaman instan.
5. `TEK_05` Seinfeld Strategy (P:+5, Pr:+5, E:-3, J:-2, S:+3) — Bonus beruntun bertingkat (+0, +5, +10).
6. `TEK_06` The 85% Rule (P:+8, Pr:+12, E:-4, J:-4, S:+2) — Tugas progres $\ge 85\%$ dapat diselesaikan instan (penalti -1 tier).
7. `TEK_07` Ulysses Pact [Malam] (P:+3, Pr:+10, E:-9, J:-1, S:+6) — Progres tugas dilipatgandakan $2\times$.
8. `TEK_08` The 10-Minute Rule (P:+10, Pr:+6, E:-4, J:-1, S:+5) — Jika Joy > 5, pilihan bonus +20% progres atau +5 pemahaman.
9. `TEK_09` Eat That Frog! [Pagi] (P:+7, Pr:+12, E:-5, J:-3, S:+5) — Jika progres < 20% dapat +10 pemahaman; jika $\ge 20\%$ dapat +5 progres.
10. `TEK_10` Prinsip Pareto (80/20) (P:+8, Pr:+10, E:-6, J:-3, S:+3) — Jika pemahaman < 80, dapat bonus +80% pemahaman yang dihasilkan.
11. `TEK_11` The 1-3-5 Rule [Pagi] (P:+5, Pr:+9, E:-3, J:-2, S:+3) — Istirahat berikutnya efek pemulihan naik $1.5\times$.
12. `TEK_12` Time Blocking [Pagi] (P:+8, Pr:+8, E:-5, J:-3, S:+3) — Tidak bisa istirahat 4 babak, tapi kebal status negatif dan progres naik +25%.
13. `TEK_13` WOOP Framework (P:+6, Pr:+5, E:-7, J:-1, S:+6) — Membatasi kenaikan Stres 4 babak ke depan maksimal +1/babak.
14. `TEK_14` Premortem Analysis (P:+6, Pr:+6, E:-6, J:-5, S:0) — [EFEK PRIORITAS] Mengunci Stres di angka 9 selama 3 babak dan kebal kenaikan stres/burnout.
15. `TEK_15` Metode Feynman (P:+14, Pr:+3, E:-5, J:-2, S:+3) — Meningkatkan perolehan pemahaman +30% selama 3 babak.
16. `TEK_16` Active Recall & Flashcard (P:+8, Pr:+2, E:-2, J:-1, S:+2) — Bonus pemahaman +5% dari total pemahaman saat ini.
17. `TEK_17` SQ3R Method [Malam] (P:+16, Pr:+5, E:-6, J:-3, S:+7) — [EFEK PRIORITAS] Melewati 1 babak berikutnya secara instan (skip babak).
18. `TEK_18` The Blurting Method (P:+11, Pr:+6, E:-6, J:-3, S:+3) — Selama 2 babak, tiap +1 pemahaman otomatis menambah +1 progres.
19. `TEK_19` Interleaving Method (P:+8, Pr:+5, E:-6, J:-2, S:+3) — Ganti matkul tiap babak selama 5 babak melipatgandakan progres $1.5\times$.
20. `TEK_20` Leitner System (P:+10, Pr:+4, E:-4, J:-4, S:+4) — Bonus perolehan pemahaman +25% selama 3 babak.
21. `TEK_21` Mind Mapping (P:+7, Pr:+12, E:-5, J:-2, S:+5) — Bonus perolehan progres +20% selama 3 babak.
22. `TEK_22` Dual Coding (P:+10, Pr:+5, E:-4, J:-4, S:+3) — Memberikan 50% pemahaman yang didapat ke matkul lain secara acak.
23. `TEK_23` Side Hustle [Eksklusif Fabian CHR-04] (P:0, Pr:+6, E:-3, J:+3, S:+1) — Mengorbankan fokus akademik demi cuan dan ketenangan.
24. `TEK_24` Exhaust SKS [Malam] (P:0, Pr:+35, E:-8, J:-4, S:+6) — [EFEK PRIORITAS & EXHAUST] Hanya 1x pakai per semester, dibuang permanen dari run. Lonjakan +35 Progres seketika pada tugas aktif.

### 8.3 Daftar 10 Aksi Istirahat (`IST_01` s.d. `IST_10`)

1. `IST_01` Power Nap (E:+5, J:+2, S:-3) — Di babak Siang: tambahan +4 Energi dan -2 Stres.
2. `IST_02` Tidur Nyenyak (E:+10, J:+4, S:-6) — Di babak Malam: efek pemulihan naik $1.5\times$.
3. `IST_03` Tidur Kebablasan (E:+8, J:-3, S:+5) — [EFEK PRIORITAS] Melewati 1 babak berikutnya secara instan (terlambat bangun).
4. `IST_04` Podcast (P:+6 materi acak, E:+3, J:+3, S:-3) — Bonus +5 pemahaman jika materi < 40.
5. `IST_05` Doomscrolling (E:-2, J:+1, S:+4) — Mengurangi efektivitas pemahaman -20% pada aksi belajar di 2 babak ke depan.
6. `IST_06` Nongkrong (E:+5, J:+6, S:-5) — Jika Joy < 5, langsung meningkatkan Joy menjadi tepat 8.
7. `IST_07` Nongkrong Kemaleman [Malam] (E:-5, J:+9, S:-2) — Joy +9 melimpah, namun aksi babak berikutnya butuh biaya Energi $2\times$ lipat.
8. `IST_08` Jalan Santai di Taman (P:+2, E:+5, J:+5, S:-6) — Di babak Pagi: buff fokus +20% progres pada aksi berikutnya.
9. `IST_09` Membaca Novel Ringan (P:+4, E:+4, J:+5, S:-4) — Meningkatkan pemahaman +10% untuk aksi belajar babak berikutnya.
10. `IST_10` Camilan Sehat & Teh Hangat (E:+3, J:+2, S:-2) — Mengurangi biaya Energi aksi di babak berikutnya sebesar 1 poin.

### 8.4 Sesi Kuliah Wajib di Meja Belajar

- Di babak Playable yang terjadwal kuliah, slot kartu tengah diisi oleh **"Kuliah Wajib: [Nama Matkul]"**.
- **Hadir Kuliah:** Konsumsi: -3 Energi, -2 Joy, +1 Stres; Perolehan: +5 s.d. +25 Pemahaman acak pada matkul tersebut.
- **Bolos Kuliah:** Pemain memainkan kartu lain / istirahat. Kuota toleransi bolos maksimal 1x. Jika bolos $\ge 2\times$, langsung memicu **END_09 (Terjegal Presensi)**.

---

## 9. Sistem 10 Event Kampus (`EVT_01` s.d. `EVT_10`)

Peluang kemunculan: Ch 1 (5%/babak), Ch 2 (7%), Ch 3 (9%), Ch 4 (11%) $\approx$ 20%–35% per cycle. Bebas fase (0 babak cost).

1. **EVT_01: Shortcut AI vs Riset Mandiri:**
   - *Opsi A (AI Generator):* E:-1, J:0, S:+1, P:-8, Pr:+14 (Cepat tapi kopong).
   - *Opsi B (Tulis Manual):* E:-4, J:-1, S:+1, P:+12, Pr:+3 (Lambat tapi paham).
2. **EVT_02: Begadang Ekstrem vs Tidur Teratur [Malam]:**
   - *Opsi A (All-Nighter):* E:-4, J:-1, S:+4, P:+5, Pr:+16.
   - *Opsi B (Tidur 8 Jam):* E:+4, J:+1, S:-3, P:0, Pr:0.
3. **EVT_03: Tugas Tambahan Pengatrol Nilai [Ch 2/3]:**
   - *Opsi A (Ambil Tugas):* E:-3, J:-2, S:+4, P:+15, Pr:0 (Beban Mental +2).
   - *Opsi B (Tolak):* E:0, J:0, S:0, P:0, Pr:+4.
4. **EVT_04: Debat Dosen vs Revisi Ulang [Siang]:**
   - *Opsi A (Adu Argumen):* E:-2, J:-3, S:+5, P:+6, Pr:+10.
   - *Opsi B (Mengalah & Rombak):* E:-3, J:-1, S:-1, P:+4, Pr:-6.
5. **EVT_05: Proyek Freelance Menggiurkan:**
   - *Opsi A (Ambil Cuan):* E:-4, J:+5, S:+2, P:0, Pr:0.
   - *Opsi B (Tolak):* E:0, J:-3, S:+2, P:+3, Pr:+5.
6. **EVT_06: Pinjamkan Tugas ke Teman [Sore]:**
   - *Opsi A (Beri Draf):* E:0, J:+3, S:+4, P:0, Pr:0.
   - *Opsi B (Tolak Tegas):* E:0, J:-4, S:-1, P:0, Pr:+3.
7. **EVT_07: Beli Buku Mahal vs Antre Perpus [Pagi]:**
   - *Opsi A (Beli Buku):* E:-1, J:-3, S:+3, P:+14, Pr:0.
   - *Opsi B (Tunggu Antrean):* E:0, J:0, S:0, P:+3, Pr:0.
8. **EVT_08: Pivot Topik TA vs Bertahan [Ch 3]:**
   - *Opsi A (Pivoting Simpel):* E:-3, J:+2, S:-3, P:0, Pr:-15 (Target TA turun ke 85).
   - *Opsi B (Bertahan Hardcore):* E:-4, J:-2, S:+4, P:+10, Pr:+8.
9. **EVT_09: Nugas Kafe Ramai vs Kos Pengap [Sore]:**
   - *Opsi A (Kumpul Kafe):* E:-3, J:+4, S:+2, P:0, Pr:+8.
   - *Opsi B (Sendirian di Kos):* E:-2, J:-3, S:-2, P:+6, Pr:+4.
10. **EVT_10: Kuis Dadakan: Nyontek vs Jujur [Pagi/Siang]:**
    - *Opsi A (Intip Jawaban):* E:-1, J:-2, S:+5, P:+8, Pr:0.
    - *Opsi B (Jujur Sebisanya):* E:-1, J:+2, S:0, P:+2, Pr:0.

---

## 10. Matriks Evaluasi KHS & 10 Ending

### 10.1 Weighted Rolling Grade Berbasis Shared Pool Pemahaman

| Rentang Pemahaman | Kategori | Distribusi Bobot Probabilitas |
| --- | --- | --- |
| **0% – 10%** | Sangat Kurang (Gagal) | E (100%) |
| **11% – 25%** | Kurang / Dasar | D (50%), C- (35%), C (15%) |
| **26% – 55%** | Cukup / Standar | C (30%), C+ (25%), B- (20%), B (15%), B+ (10%) |
| **56% – 85%** | Baik / Kompeten | B- (15%), B (25%), B+ (30%), A- (20%), A (10%) |
| **86% – 100%** | Sangat Baik / Unggul | B+ (20%), A- (45%), A (35%) |
| **101% – 120%** | Mastery Sempurna | A- (25%), A (75%) |

### 10.2 Modifikasi Kondisi Mental saat Evaluasi KHS

- **Joy > 7 (Confidence Boost):** Memberikan **1x Re-roll pada weighted roll grade terendah**.
- **Stres $\ge 8$ (Stres Penalti):** Memicu **25% peluang downgrade nilai sebesar 1 Tier**.

### 10.3 Perhitungan IPK Akhir

Bobot: $A=4.0, A-=3.7, B+=3.3, B=3.0, B-=2.7, C+=2.3, C=2.0, C-=1.7, D=1.0, E=0.0$.
$$\text{IPK Akhir} = \frac{\sum (\text{Bobot Nilai} \times \text{SKS})}{\text{Total SKS}}$$

### 10.4 Hierarki Resolusi Top-Down 10 Ending

1. **[PRIORITAS 1 - DEFEAT MUTLAK]:**
   - **END_09 (Terjegal Presensi):** Bolos kuliah $\ge 2\times$.
   - **END_07 (Tumbang di Garis Tempur):** Stres $\ge 10$ selama 3 babak berturut-turut.
   - **END_08 (Jiwa yang Membeku):** Joy = 0 selama 4 babak berturut-turut.
   - **END_10 (Karya yang Menggantung):** Cycle 16 selesai dan Progres TA $< 85\%$.
2. **[PRIORITAS 2 - KELULUSAN CLUTCH]:**
   - **END_05 (Penyelamat Detik Terakhir):** Progres TA $\ge 85\%$ tuntas via The 85% Rule (IPK $\ge 2.00$).
3. **[PRIORITAS 3 - KELULUSAN STANDAR (TA 100%)]:**
   - **END_01 (Mahakarya Paripurna - S):** IPK $\ge 3.51$ & Joy $\ge 7$ & Stres $\le 4$.
   - **END_02 (Kemenangan Hampa - A):** IPK $\ge 3.51$ & (Joy $\le 3$ ATAU Stres $\ge 8$).
   - **END_03 (Harmoni Kehidupan - A):** IPK 3.00–3.50 & Joy $\ge 6$ & Stres $\le 7$.
   - **END_04 (Pragmatis Bertahan - B):** IPK 2.76–2.99 & Joy 4–6 & Stres $\le 7$.
   - **END_06 (Lulus Tertatih - C):** IPK 2.00–2.75 & Joy $< 4$ (atau fallback kelulusan standar).

---

## 11. Arsitektur Antarmuka (Modern Anime Game UI)

### 11.1 Resolusi Stage & Komposisi Tampilan

- **Desain Stage Tetap:** 16:9 aspect ratio dengan resolusi canvas acuan **1920×1080**. Responsive di desktop, disable playable di mobile.
- **Letterbox Scaling:** Stage di-scale secara proporsional sesuai ukuran viewport browser tanpa pergeseran layout responsif web (`sm:` / `md:` grid collapse dilarang).
- **Z-Order Layering:**
  `Layer 0: Background Art & Meja Belajar` $\rightarrow$ `Layer 1: Karakter Sprite` $\rightarrow$ `Layer 2: HUD Gauges & Kalender` $\rightarrow$ `Layer 3: Playable Hand (3 Kartu)` $\rightarrow$ `Layer 4: Drawers & Modals` $\rightarrow$ `Layer 5: Floating Number & Particle VFX`.

### 11.2 Daftar 11 Layar Utama (`PG-01` s.d. `PG-11`)

- **PG-01:** Main Menu Screen (Full Screen: Judul Anime, Mulai Semester, Lanjutkan Run, Pengaturan Audio, Galeri Ending).
- **PG-02:** Character Select Screen (Full Screen: Carousel 6 MBTI, trait, jadwal & SKS).
- **PG-03:** Core Gameplay Screen (Full Screen HUD: Meja belajar, kalender babak, stat gauges, 3 kartu tangan, slot kuliah wajib).
- **PG-04:** Collapsible Academic Sidebar (Sliding Drawer 300ms: SKS summary, Shared Course Pool radial gauge, task progress bars, 85% Rule, Drop Task, Mental Burden HUD).
- **PG-05:** Card Draft Modal (Overlay cycle genap: 3 opsi kartu baru atau skip).
- **PG-06:** Deck Thinning Modal (Overlay pergantian chapter: buang 1 kartu permanen).
- **PG-07:** Campus Event Modal (Story modal: dialog naratif dilema mahasiswa, opsi A vs B).
- **PG-08:** Lecture Story-Through (Transisi singkat sesi kuliah pasif naratif).
- **PG-09:** Audio Settings Modal (Master, BGM, SFX volume, Mute, 4 Preset Suasana, Focus Ducking toggle).
- **PG-10:** Pause / Quick Menu (Esc key: Resume, Audio Settings, Bantuan Mekanik, Menyerah, Quit).
- **PG-11:** Ending Screen (Transkrip KHS, rolling grade dramatis, IPK, skor total run, epilog & refleksi).

### 11.3 Katalog Pop-Up & Layar Transisi

- **POP-01:** Quick Rest Selector (Pilih 1 dari 3 opsi istirahat acak).
- **POP-02:** Deck & Pile Inspector (Grid non-destruktif peninjau Draw/Discard/Exhaust Pile).
- **POP-03:** Condition & Trait Inspector (Tooltip hover penjelasan detail buff/debuff).
- **POP-04:** Burnout Crisis Warning (Modal darurat berbingkai merah saat Stres $\ge 8$).
- **POP-05:** Thesis Deadline Warning (Modal emas di Cycle 15 mengingatkan sisa 2 cycle).
- **POP-06:** Task Drop Confirmation (Dialog 2 langkah konfirmasi pembatalan tugas reguler).
- **POP-07:** The 85% Rule Submission (Dialog konfirmasi submit darurat TA dengan penalti -1 Tier).
- **TR-01:** Prolog & Orientasi Semester (Transisi pembuka naratif).
- **TR-02:** Transisi Chapter (Layar rekap kemajuan semester di akhir Cycle 4, 8, 12).
- **TR-03:** Rekap Harian (Transisi kamar kost di akhir babak Malam menuju Pagi berikutnya).
- **TR-04:** Klimaks Menuju Sidang Akhir (Transisi tegang di akhir Cycle 16 Malam).

---

## 12. Arsitektur Teknis, Persistensi & Audio

### 12.1 State Management (2 Zustand Stores)

1. **`useGameStore` (Key: `jadwalin-run`):**
   - `currentRun: ActiveRunState | null`: Ironman granular auto-save (tersimpan otomatis tiap aksi/babak).
   - `archive: { unlockedEndings: EndingId[], completedRuns: RunSummary[] }`: Riwayat skor & galeri ending yang kekal setelah run selesai.
2. **`useSettingsStore` (Key: `jadwalin-settings`):**
   - `masterVolume` (0.8), `bgmVolume` (0.75), `sfxVolume` (0.85), `isMuted` (false), `ambiencePreset` ('Lo-Fi Cozy Study'), `isFocusDucking` (true).

### 12.2 Audio Engine (Web Audio API Procedural Synth + File Player)

Audio engine memiliki generator sintetis ringan bawaan berbasis Web Audio API murni untuk SFX klik/chime dan background ambience (white/brown noise) jika file `.mp3` di `public/assets/` belum tersedia, sehingga seluruh fitur PG-09 dapat dites fungsionalitasnya sejak hari pertama.
