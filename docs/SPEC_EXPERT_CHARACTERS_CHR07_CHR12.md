# SPESIFIKASI ARSITEKTUR LENGKAP (SINGLE SOURCE OF TRUTH): 6 KARAKTER EXPERT / HARD-MODE (CHR-07 s.d. CHR-12)

**Game:** *Jadwal-In!* — RPG Mahasiswa Deckbuilding & Manajemen Waktu  
**Dokumen Master Word Setara:** `docs/DOKUMEN_SPESIFIKASI_6_KARAKTER_EXPERT_CHR07_CHR12.docx`  
**Status:** 100% FINAL, SINGLE SOURCE OF TRUTH, TERKUNCI & TERVERIFIKASI  
**Terakhir Diperbarui:** 1 November 2026  

---

## 1. Penguncian Mode Pelatihan (Training Session Gating)

Sesuai aturan arsitektur konstitusi proyek (`01-architecture.md` & `02-naming-glossary.md`), karakter `CHR-07` s.d. `CHR-12` adalah **Karakter Expert / Hard-Mode**. Karakter-karakter ini dirancang khusus untuk mode permainan reguler dan *challenge run*.

```typescript
// src/screens/CharacterSelectScreen.tsx
const isTrainingActive = useGameStore((s) => s.trainingSessionState.isActive);

// Filter karakter yang ditampilkan / dibuka di layar pemilihan karakter
const availableCharacters = isTrainingActive
  ? allCharacters.filter((c) => ['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06'].includes(c.id))
  : allCharacters;
```

> [!IMPORTANT]
> Ketika `trainingSessionState.isActive === true` (pemain sedang menjalani intervensi pelatihan psikologi dengan Kode Aktivasi), seluruh karakter `CHR-07` s.d. `CHR-12` **WAJIB DIKUNCI (LOCKED)**. Pemain pelatihan hanya boleh memainkan 6 karakter dasar (`CHR-01` s.d. `CHR-06`).

---

## 2. Matriks Komparasi 6 Karakter Mahir (Overview)

| ID & Nama | Fakultas & Prodi | SKS | Total Tugas | Vitalitas Awal | Mekanik Inti (High-Risk High-Reward) | Status Kartu Eksklusif |
|---|---|---|---|---|---|---|
| **CHR-07 Bhumi** | Fak. Psikologi / S1 Psikologi | 22 SKS | 21 Tugas | E: 8 · J: 5 · S: 3 | **Adaptive Mind & Energize:** Konversi tiap 1 poin Stres mandiri via `Adapt` (1x/cycle, tidak lewat babak), simpan energi ekstra (`energyReserve`), buff *Conscious* / *Subconscious*. Risiko: *Overwhelmed* (1–5 Burden/Adapt, +0,75%/stack). | `TEK_36` **Adapt** (0 Energi) |
| **CHR-08 Mahika** | Fak. Kedokteran / S1 Pend. Dokter | 24 SKS | 24 Tugas (Prasyarat & OSCE) | E: 10 · J: 4 · S: 2 | **Quick Learner & Triage:** Pasif *Triage* (+15%/+30%/+45%), *Veni Vidi Vici* (+3% Paham / +4% Prog permanen per tugas selesai), +50% Energi istirahat saat 0 *Critical*, larangan Aturan 85%. Risiko: 5 stack *Critical* $\rightarrow$ *Code Blue*. | `TEK_37` **Revival** (1 Energi) |
| **CHR-09 Rendra** | Fak. Hukum / S1 Ilmu Hukum | 21 SKS | 21 Tugas | E: 9 · J: 6 · S: 1 | **The Joker & The Court:** Deck awal 5 teknik + 1 Devil. Peluang 30% kartu di tangan tampil sebagai Devil (0 Energi, 50:50 teknik asli vs 28 efek Devil). Tiap teknik biasa +1 stack Devil (+1,5% peluang *The Court* 7 Tarot). Cap pemahaman 200. | `TEK_38` **The Devil Himself** (0 Energi) |
| **CHR-10 Rasheed** | Fak. Teknik / S1 Robotika & AI | 24 SKS | 26 Tugas (Ekstra) | E: 9 · J: 4 · S: 2 | **Autonomous Sub-Agent:** Slot AI otonom (+8 s.d. +15 progres/babak) + *Splash Progress* +10%–15%. Degradasi model, crash diperbaiki lewat **1 papan Sudoku 6×6** berfitur 3x *Hint Debugger* (lewati 1 cycle). Imun `EVT_01` & `EVT_04`. | *Tanpa Kartu Eksklusif* (Vanilla Overhaul) |
| **CHR-11 Nindya** | FTSP / S1 Arsitektur | 23 SKS | 16 Tugas (Dominan Besar) | E: 8 · J: 5 · S: 3 | **Studio Asistensi & Daya Dukung:** *Scale Lock* 4 tugas kecil awal, Beban Mental kritis (-1 E & +50% progres), Asistensi Dosen dinamis ($\min(95\%, 40\% + 0.5 \times \text{Paham})$), Karantina Studio otomatis Cycle 4, 8, 12, 16. | *Tanpa Kartu Eksklusif* (Vanilla Overhaul) |
| **CHR-12 Pia** | FMIPA / S1 Kimia Murni | 24 SKS | 21 Tugas | E: 10 · J: 5 · S: 1 | **Trifecta Reagen Kimia (Invoker):** Pop-up wajib di awal Chapter meracik 3 botol `[H⁺]`, `[OH⁻]`, `[Cat]` menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris (buff/debuff 4 cycle). | *Tanpa Kartu Eksklusif* (Aktivasi Tiap Chapter) |

---

## 3. Fondasi Teknis Bersama

1. **Vitalitas Kanonik:** Seluruh karakter tunduk pada rentang stat 0–10 untuk Energi, Joy, dan Stres (dengan pengecualian spesifik: cadangan energi ekstra `energyReserve` milik Bhumi, serta *override* batas Stres > 10 milik Mahika selama fase *Code Blue*).
2. **Kapasitas Pemahaman:** Standar 0–120 poin per mata kuliah (kecuali **Rendra** yang memiliki batas ekspansi hingga **200 poin**).
3. **Beban Mental (Mental Burden):** Dihitung otomatis dari akumulasi skala tugas aktif di meja:
   $$\text{Beban Mental} = \sum \text{Bobot Skala Tugas Aktif} \quad (\text{Kecil}=1, \text{Sedang}=2, \text{Besar}=3, \text{Tugas Akhir}=4)$$
4. **Acak Deterministik:** Semua generator peluang wajib menggunakan `src/engine/rng.ts` (seeded PRNG) agar save/load deterministik.

---

## 4. CHR-07 — Bhumi (Fakultas Psikologi / S1 Psikologi)

* **Identitas:** Fakultas Psikologi — S1 Psikologi | MBTI: INFJ | Total Beban: 22 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3
* **Latar Persona & Arketipe:** Mahasiswa psikologi peka yang menunda tugas bukan karena malas, melainkan *overthinking* dan ketegangan mental eksistensial. Memiliki kemampuan menata energi psikisnya secara dinamis. Bhumi dapat beradaptasi dengan kondisi apa pun yang dihadapinya, mengatur kondisi mental dirinya sendiri, namun itu tidak sepenuhnya baik bagi dirinya.
* **Mekanik Utama:** `Adaptive Mind`, `Energize` (`energyReserve`), & `Overwhelmed`
* **Kartu Eksklusif:** `TEK_36` **Adapt** | Biaya: **0 Energi** | Narasi: *"Membumilah."*

### 4.1 Mekanisme Kartu Eksklusif `Adapt` (`TEK_36`) & Aturan Draw (3 Teknik + 1 Adapt = 4 Kartu)
1. **Selalu Di-Draw Sebagai Kartu Ekstra ke-4 Tiap Babak (Batas 1x per Cycle):**
   - Bhumi memiliki kartu eksklusif `Adapt` (`TEK_36`) berbiaya **0 Energi** yang membantunya mengonversi Stres menjadi stat-stat lain agar dapat terus bermain kartu teknik tanpa perlu istirahat khusus, atau menyelamatkan diri saat terpojok.
   - Selama kartu `Adapt` belum digunakan pada cycle tersebut, Bhumi **selalu men-draw kartu `Adapt` sebagai kartu ke-4 ekstra di setiap babak** (**3 kartu teknik reguler + 1 kartu `Adapt` = total 4 kartu di tangan**).
   - Kartu `Adapt` dibatasi **hanya dapat digunakan 1x dalam setiap cycle (hari)**. Begitu dimainkan, kartu `Adapt` langsung lenyap/hilang dari tangan (menyisakan 3 kartu teknik reguler) dan tidak akan muncul lagi di sisa babak pada cycle tersebut (di sisa babak cycle itu Bhumi men-draw 3 kartu teknik reguler seperti biasa).
2. **Tidak Melewati Babak:**
   - Penggunaan kartu `Adapt` **tidak melewati babak**: setelah mengeksekusi kartu, pemain tetap berada di babak yang sama untuk langsung menikmati hasil dari efek kartu `Adapt` dan melanjutkan memilih dari 3 kartu teknik reguler di tangannya.
3. **Syarat Penggunaan:**
   - Kartu `Adapt` **TERKUNCI** apabila Stres Bhumi saat ini = `0` (wajib memiliki minimal 1 Stres) atau selama kondisi `Overwhelmed` sedang aktif.
4. **Tabel Probabilitas Konversi Mandiri (Per 1 Poin Stres):**
   - Saat digunakan, `Adapt` mengonversi seluruh poin Stres yang dimiliki Bhumi secara acak. Perhitungan **diundi secara mandiri per masing-masing 1 poin Stres** yang dimiliki Bhumi (bukan dihitung kolektif satu paket):
     * **30% kesempatan:** Tetap menjadi Stres `1:1` (1 Stres $\rightarrow$ 1 Stres).
     * **25% kesempatan:** Diubah menjadi Energi `1:1` (1 Stres $\rightarrow$ 1 Energi).
     * **20% kesempatan:** Diubah menjadi Joy `1:1` (1 Stres $\rightarrow$ 1 Joy).
     * **10% kesempatan:** Diubah menjadi Energi `1:2` (1 Stres $\rightarrow$ 2 Energi).
     * **5% kesempatan:** Diubah menjadi Joy `2:1` (2 Stres $\rightarrow$ 1 Joy; dihitung proporsional `1 Stres = 0.5 Joy` lalu dibulatkan ke bawah pada total akhir konversi).
     * **5% kesempatan:** Memburuk menjadi Stres `1:3` (1 Stres $\rightarrow$ 3 Stres, dipotong maksimal di angka 10).
     * **5% kesempatan:** **JACKPOT!** Diubah menjadi Energi `1:6` (1 Stres $\rightarrow$ 6 Energi!).

### 4.2 Pasif `Energize`, Buff `Conscious` / `Subconscious`, & Hukuman `Overwhelmed`
1. **Efek Pasif `Energize` (Tabungan Energi Cadangan / `energyReserve`):**
   - Energi yang didapatkan dari efek `Adapt` **pasti tersimpan** oleh Bhumi. Meskipun Energi regulernya sudah mencapai 10, ia tetap menyimpan energi tambahan hasil `Adapt` melewati batas maksimum 10 tanpa batas atas (*unlimited*), dan **tidak akan kedaluwarsa (*expire*)** (baru berkurang kalau dipakai).
   - Secara sistem, energi ekstra ini disimpan di variabel cadangan terpisah (`energyReserve`, tampilan UI misal `'7 (+4)'`). Saat memainkan kartu berbiaya Energi, cadangan `energyReserve` **DIKONSUMSI LEBIH DULU** sampai habis, barulah memotong Energi reguler (0–10).
2. **Buff Pasca-Adapt (`Conscious` & `Subconscious`):**
   - **Conscious:** Apabila setelah menggunakan `Adapt` nilai Stres Bhumi **kurang dari 3** (bernilai 1 atau 2), ia mengaktifkan buff positif **Conscious**, sehingga perolehan **Pemahaman naik +15%**.
   - **Subconscious:** Apabila setelah menggunakan `Adapt` nilai Stres Bhumi mencapai **0**, daripada mengaktifkan Conscious, ia mengaktifkan buff **Subconscious** yang meningkatkan **semua efek yang didapatkannya selama sisa cycle (hari) sebesar +20%**. Ini memengaruhi semua efek pada Bhumi: baik buff positif, debuff negatif, perolehan Joy, Stres, Energi, Pemahaman, maupun Progres pengerjaan (biaya kartu tetap normal).
   - Kedua buff bertahan hingga cycle berakhir, dan Bhumi dapat mengaktifkannya lagi di cycle berikutnya apabila kembali mencapai kondisi tersebut.
3. **Akumulasi Stack `Burden` & Kondisi Prioritas Tertinggi `Overwhelmed`:**
   - Setiap 1x penggunaan kartu `Adapt` memberikan **1 s.d. 5 stack `Burden`** secara acak.
   - Setiap 1 stack `Burden` meningkatkan **+0,75% kemungkinan** Bhumi untuk mengalami **Overwhelmed**. Stack `Burden` tidak memiliki batas maksimal, dievaluasi **setiap kali memasuki babak baru**, dan langsung **di-reset menjadi 0** apabila Bhumi mengalami `Overwhelmed`.
   - Apabila Bhumi terkena **Overwhelmed**, ia mengalami efek-efek berikut selama **2 cycle ke depan (ditambah sisa babak di cycle aktif sejak efek ini terpicu)**. `Overwhelmed` adalah **efek prioritas paling tinggi** dan tidak dapat diganggu gugat oleh efek lainnya:
     1. Bhumi **tidak bisa menggunakan kartu `Adapt`** selama `Overwhelmed` aktif.
     2. Seluruh **cadangan energi ekstra (`energyReserve`) hangus total (reset ke 0)**.
     3. **Stres minimum** Bhumi dikunci di angka **6** (tidak dapat turun di bawahnya).
     4. **Energi maksimum** Bhumi dikunci di angka **4** (tidak bisa lebih dari itu).
     5. **Joy maksimum** Bhumi dikunci di angka **1** (tidak bisa lebih dari itu).
     6. Perolehan **Pemahaman** yang didapatkan Bhumi **dipotong -50%**.
     7. Perolehan **Progres pengerjaan** yang didapatkan Bhumi **dipotong -50%**.

### 4.3 Matriks Perkuliahan Bhumi (22 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Psikologi Klinis & Konseling Dasar | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Psikometri & Alat Ukur | 4 | Rabu (Cycle 2, 6, 10) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Psikologi Kognitif & Neurosains | 4 | Jumat (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Modifikasi Perilaku & CBT | 3 | Kamis (Cycle 4, 8, 12) | Malam | Playable (In-Cycle) | -3 E, -2 J, +1 S | +10-20 Poin |
| Psikologi Sosial Eksperimen | 4 | Selasa (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Kode Etik Psikologi | 3 | Sabtu (Minggu 1, 2, 3) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 4.4 Matriks 21 Tugas Bhumi
| ID | Nama Tugas | Skala | Target Pemahaman / Progres | Rentang Cycle | Peluang |
| --- | --- | --- | --- | --- | --- |
| TSK-0701 | Refleksi Wawancara Konseling Suportif | Kecil | 20 Poin / 35 Progres | Cycle 1 - 4 | Pasti |
| TSK-0702 | Analisis Kasus Gangguan Kecemasan Umum | Sedang | 35 Poin / 60 Progres | Cycle 3 - 7 | Pasti |
| TSK-0703 | Panduan Pertolongan Pertama Psikologis | Kecil | 25 Poin / 40 Progres | Cycle 2 - 5 | Sedang |
| TSK-0704 | Penyusunan Aitem Skala Regulasi Emosi | Kecil | 20 Poin / 35 Progres | Cycle 1 - 4 | Pasti |
| TSK-0705 | Uji Validitas & Reliabilitas Alpha | Sedang | 40 Poin / 65 Progres | Cycle 4 - 8 | Pasti |
| TSK-0706 | Analisis Diskriminasi Aitem Karakteristik | Sedang | 35 Poin / 55 Progres | Cycle 5 - 9 | Sedang |
| TSK-0707 | Eksperimen Persepsi Visual Stroop Effect | Kecil | 25 Poin / 40 Progres | Cycle 2 - 5 | Pasti |
| TSK-0708 | Makalah Arsitektur Memori Kerja | Sedang | 40 Poin / 60 Progres | Cycle 4 - 8 | Pasti |
| TSK-0709 | Review Jurnal Neuroplastisitas Otak | Kecil | 20 Poin / 30 Progres | Cycle 6 - 10 | Sedang |
| TSK-0710 | Lembar Pemantauan Pikiran Negatif | Kecil | 20 Poin / 35 Progres | Cycle 2 - 6 | Pasti |
| TSK-0711 | Modul Intervensi Desensitisasi Sistematis | Sedang | 45 Poin / 70 Progres | Cycle 6 - 10 | Pasti |
| TSK-0712 | Laporan Pembiasaan Operan Belajar | Besar | 60 Poin / 85 Progres | Cycle 7 - 11 | Sedang |
| TSK-0713 | Eksperimen Lapangan Konformitas | Kecil | 25 Poin / 35 Progres | Cycle 3 - 6 | Pasti |
| TSK-0714 | Laporan Bystander Effect di Kampus | Sedang | 40 Poin / 60 Progres | Cycle 5 - 9 | Pasti |
| TSK-0715 | Dilema Etika Kerahasiaan Klien | Kecil | 25 Poin / 40 Progres | Cycle 1 - 5 | Pasti |
| TSK-0716 | Komparasi Informed Consent Riset Digital | Sedang | 35 Poin / 55 Progres | Cycle 6 - 10 | Sedang |
| TSK-0717 | Komparasi Humanistik vs Eksistensial | Besar | 65 Poin / 90 Progres | Cycle 8 - 12 | Sedang |
| TSK-0718 | Standarisasi Norma Tes Bakat Minat | Besar | 70 Poin / 95 Progres | Cycle 9 - 13 | Kecil |
| TSK-0719 | Laporan Asesmen Kasus Nyata (Standar) | Tugas Akhir | 100 Poin / 100 Progres | Cycle 8 - 9 | Pool Pasti |
| TSK-0720 | Alat Ukur Skala Regulasi Akademik | Tugas Akhir | 110 Poin / 125 Progres | Cycle 8 - 9 | Pool Sedang |
| TSK-0721 | Skripsi: CBT Penurunan Burnout | Tugas Akhir | 120 Poin / 150 Progres | Cycle 8 - 9 | Pool Kecil |

---

## 5. CHR-08 — Mahika (Fakultas Kedokteran / S1 Pendidikan Dokter)

* **Identitas:** Fakultas Kedokteran — S1 Pendidikan Dokter | MBTI: ISTP | Total Beban: 24 SKS | Total Tugas: 24 Tugas | Vitalitas Awal: Energi 10 · Joy 4 · Stres 2
* **Latar Persona & Arketipe:** Mahasiswi kedokteran berdaya tahan luar biasa yang terbiasa kerja marathon, namun memiliki batas biologis mutlak di mana tubuhnya mogok total jika dipaksa tanpa henti. Menghadapi tugas-tugas berjangka panjang dengan kebutuhan target progres tinggi (24 tugas), memiliki kecerdasan tinggi dan mudah memahami pelajaran, serta jadwal kuliah aktif tatap muka lebih sedikit (3 *Playable In-Cycle* & 3 *Story-Through Off-Cycle*).
* **Mekanik Utama:** `Quick Learner, Hard Worker` (`Triage`, `Veni Vidi Vici`, `Critical`, & `Code Blue`)
* **Kartu Eksklusif:** `TEK_37` **Revival** | Biaya: **1 Energi** | Dampak: **-6 Stres, -1 Joy** | Peluang: **50% saat Code Blue** | Narasi: *"Takdir ada bersamaku."*

### 5.1 Pasif `Triage`, `Veni Vidi Vici`, & Alur 24 Tugas Medis
1. **Pasif Bawaan `Triage`:**
   - Mahika membagi durasi deadline tugas (sejak tugas muncul/spawn di Laci Tugas) menjadi **3 bagian sama rata**:
     * **Bagian ke-1 (1/3 durasi awal):** Bonus **+15% Progres pengerjaan**.
     * **Bagian ke-2 (1/3 durasi tengah):** Bonus **+30% Progres pengerjaan**.
     * **Bagian ke-3 (1/3 durasi akhir / sangat mendekati deadline):** Bonus **+45% Progres pengerjaan**!
   - *Contoh:* Jika deadline tugas adalah 28 babak, dibagi 3 menjadi sekitar 9 babak per bagian. Saat mulai mengerjakan tugas di bagian 1 (hingga tersisa 20 babak menuju deadline), Mahika mendapat bonus +15%; memasuki bagian 2 menjadi +30%; dan di bagian 3 menjadi +45%.
2. **Pasif Bawaan `Veni, Vidi, Vici`:**
   - Mahika mendapatkan **+3% bonus Pemahaman** dan **+4% bonus Progres pengerjaan** secara permanen untuk **setiap 1 tugas yang berhasil diselesaikan (100%)** dalam skala apa pun. Pasif ini tidak memiliki batas maksimal dan terus bertumpuk.
3. **Alur Prasyarat Linier Antar-Tugas, OSCE Tunggal, & Larangan Aturan 85%:**
   - Mahika memiliki kebutuhan target progres pengerjaan yang berbeda dan lebih tinggi dari karakter lainnya (total **24 tugas**).
   - **Prasyarat Linier (`prerequisiteTaskIds`):** Tugas biomedis dasar wajib diselesaikan 100% terlebih dahulu untuk membuka tugas lanjutan/besar/OSCE yang mencantumkan syarat ID tugas tersebut.
   - **Tugas Akhir Tunggal (OSCE Kedokteran Nasional):** Mahika tidak memiliki variasi opsi skripsi di pool; tugas akhirnya murni 1 ujian raksasa tunggal yaitu **`TSK-0824` Ujian Keterampilan Klinis (OSCE Nasional)** berbobot **120 Poin Pemahaman** dan **260 Target Progres** (syarat: `TSK-0812`, `TSK-0820`, `TSK-0822` tuntas).
   - **Larangan Aturan 85% (Kumpul Nekat):** Mahika **DILARANG KERAS** menggunakan mekanik *Aturan 85% (Kumpul Nekat)*; seluruh tugas wajib diselesaikan **100% penuh**.
   - **Perkuliahan Manual Lebih Sedikit:** Hanya 3 mata kuliah yang hadir aktif *Playable In-Cycle* (Anatomi, Patologi, Farmakologi; total 11 sesi). *Keterampilan Klinis & Bedah Minor* dialihkan menjadi *Story-Through Off-Cycle* stase bangsal naratif.

### 5.2 Stack `Critical`, Fase Khusus `Code Blue`, & Kartu `Revival` (`TEK_37`)
1. **Bonus Istirahat Prima & Penalti Stack `Critical`:**
   - Apabila Mahika **tidak memiliki stack Critical (0 stack)**, ia mendapatkan **bonus +50% untuk pemulihan Energi** yang didapatkan saat melakukan aksi Istirahat.
   - Mahika tidak kuat mengalami stres puncak: setiap babak di mana Mahika memiliki **10 Stres (stres penuh)**, ia mendapatkan **+1 stack `Critical`**.
   - Setiap 1 stack `Critical` mengurangi efektivitas istirahat yang dilakukan Mahika sebesar **-20% berupa pengurangan regenerasi Energi dan Joy** (tidak berpengaruh ke efek pengurangan Stres dari istirahat).
2. **Fase Khusus `Code Blue` (Saat Mencapai 5 Stack `Critical`):**
   - Ketika stack `Critical` mencapai **5**, di babak berikutnya Mahika otomatis masuk ke fase **`Code Blue`**:
     * Selama `Code Blue` terjadi, teks informasi babak di layar (yang biasanya menunjukkan Pagi, Siang, Sore, Malam) berubah menuliskan **"Code Blue"**.
     * `Code Blue` **mengunci Energi dan Joy Mahika tepat di angka 1** (tidak bisa bertambah dan tidak akan berkurang).
     * Mahika tidak akan mengeluarkan/menarik kartu apa pun (Hand Size = 0), **KECUALI 50% kemungkinan** untuk mengeluarkan kartu eksklusifnya yaitu **`Revival` (`TEK_37`)**.
     * Mahika **tidak dapat melakukan Reroll** selama `Code Blue`.
     * Setiap babak Mahika mengalami `Code Blue`, ia mendapat **+1 Stres tambahan**.
     * Apabila kartu `Revival` tidak keluar, Mahika hanya dapat melakukan Istirahat. Dengan efek `Critical` yang mencapai 5 (-100% efektivitas), istirahat yang dilakukan Mahika selama `Code Blue` **100% akan memunculkan istirahat khusus `"Spaced Out"`** yang tidak memberikan efek apa-apa.
     * Kuliah aktif (*Playable In-Cycle*) yang terlewat selama `Code Blue` atau lompatan babak `Revival` tetap dihitung **BOLOS** (`absenceCount` bertambah).
3. **Override Burnout & Relaksasi Ambang Burnout:**
   - Di babak reguler, ambang streak Burnout Mahika dilonggarkan dari 3 menjadi **5 babak berturut-turut dengan Stres $\ge 10$** (agar Mahika dapat mencapai 5 stack `Critical` menuju `Code Blue`).
   - Selama berada di dalam fase `Code Blue`, efek `Code Blue` **meng-override batas ending Burnout**: Stres akan dan dapat terus bertambah hingga **melebihi 10**, dan Mahika **tidak akan mengalami ending Burnout** selama berada di `Code Blue`.
   - **KECUALI** setelah Mahika menggunakan kartu `Revival` (yang mengurangi -6 Stres), dan ternyata nilai Stres-nya masih berada di angka $\ge 10$ (jika masih di atas 10, nilainya tetap dibiarkan di atas 10), maka hitungan streak Burnout kembali ke peraturan normal (**3 babak berturut-turut**) dan mulai berjalan dihitung sebagai babak ke-1 sejak Pagi pasca-Revival.
4. **Kartu Eksklusif `Revival` (`TEK_37`):**
   - **Biaya:** 1 Energi | **Dampak:** `-6 Stres`, `-1 Joy` | **Peluang Muncul:** 50% selama `Code Blue`.
   - **Efek Khusus:** Mengembalikan Mahika ke kondisi normal di cycle berikutnya, menghilangkan/me-reset seluruh stack `Critical` menjadi `0`, dan keluar dari `Code Blue`. Namun menggunakan kartu ini akan **men-skip sisa babak hingga Mahika langsung loncat ke babak Pagi di cycle berikutnya** (di babak apa pun kartu ini dimainkan). Karena biaya 1 Energi memotong 1 Energi yang sedang terkunci saat `Code Blue` ($1 - 1 = 0$), maka saat tiba di babak Pagi cycle berikutnya **Energi Mahika menjadi 0**.

### 5.3 Matriks Perkuliahan Mahika (24 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Anatomi & Fisiologi Lanjut | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Patologi Klinik & Parasitologi | 4 | Selasa (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Farmakologi Medis & Terapi Obat | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Keterampilan Klinis & Bedah Minor | 4 | Jumat (Minggu 1, 2, 3, 4) | Malam | Story-Through (Off) | Otomatis Hadir (Stase Bangsal Naratif) |
| Bioetika Humaniora Kedokteran | 4 | Rabu (Minggu 1, 2, 3, 4) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Kesehatan Masyarakat & Epidemiologi | 4 | Sabtu (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 5.4 Matriks 24 Tugas Mahika
| ID | Nama Tugas | Skala | Target Pemahaman / Progres | Rentang Cycle | Peluang |
| --- | --- | --- | --- | --- | --- |
| TSK-0801 | Hapalan Nervus Kranialis & Kadav | Kecil | 25 Poin / 50 Progres | Cycle 1 - 4 | Pasti |
| TSK-0802 | Laporan Diseksi Sistem Jantung | Sedang | 40 Poin / 80 Progres | Cycle 3 - 7 | Pasti |
| TSK-0803 | Jalur Neuromuskular Ekstremitas | Kecil | 20 Poin / 60 Progres | Cycle 2 - 5 | Pasti |
| TSK-0804 | Identifikasi Sediaan Darah Tepi | Kecil | 20 Poin / 55 Progres | Cycle 1 - 4 | Pasti |
| TSK-0805 | Kimia Darah & Elektrolit Pasien Syok | Sedang | 40 Poin / 80 Progres | Cycle 4 - 8 | Pasti |
| TSK-0806 | Siklus Hidup Vektor Plasmodium | Sedang | 35 Poin / 85 Progres | Cycle 5 - 9 | Pasti |
| TSK-0807 | Kalkulasi Dosis Terapi Pediatrik | Kecil | 25 Poin / 60 Progres | Cycle 2 - 6 | Pasti |
| TSK-0808 | Mekanisme Kerja Antibiotik Beta-Laktam | Sedang | 45 Poin / 85 Progres | Cycle 5 - 9 | Pasti |
| TSK-0809 | Studi Interaksi Obat Antihipertensi | Kecil | 25 Poin / 55 Progres | Cycle 6 - 10 | Pasti |
| TSK-0810 | Pemasangan Kateter & Jalur Infus | Kecil | 20 Poin / 65 Progres | Cycle 2 - 5 | Pasti |
| TSK-0811 | Jahit Luka Interrupted Suture | Sedang | 40 Poin / 85 Progres | Cycle 6 - 10 | Pasti |
| TSK-0812 | Portofolio Resusitasi Jantung Paru | Besar | 65 Poin / 100 Progres | Cycle 7 - 11 | Sedang |
| TSK-0813 | Dilema Etik Do Not Resuscitate | Kecil | 25 Poin / 55 Progres | Cycle 3 - 6 | Pasti |
| TSK-0814 | Empati Dokter-Pasien di Ruang Darurat | Sedang | 35 Poin / 75 Progres | Cycle 5 - 9 | Pasti |
| TSK-0815 | Penyelidikan KLB Demam Berdarah | Kecil | 25 Poin / 50 Progres | Cycle 1 - 5 | Pasti |
| TSK-0816 | Skrining Sindrom Metabolik Puskesmas | Sedang | 40 Poin / 70 Progres | Cycle 6 - 10 | Sedang |
| TSK-0817 | Kasus Polineuropati Degeneratif | Besar | 65 Poin / 100 Progres | Cycle 8 - 12 | Sedang |
| TSK-0818 | Panduan Terapi Onkologi Molekuler | Besar | 75 Poin / 110 Progres | Cycle 9 - 13 | Sedang |
| TSK-0819 | Audit Rekam Medis Infeksi Nosokomial ICU | Sedang | 40 Poin / 75 Progres | Cycle 5 - 9 | Sedang |
| TSK-0820 | Protokol Penanganan Syok Anafilaksis | Besar | 70 Poin / 105 Progres | Cycle 7 - 11 | Sedang |
| TSK-0821 | Manajemen Trauma Tumpul Abdomen | Besar | 75 Poin / 115 Progres | Cycle 8 - 12 | Kecil |
| TSK-0822 | Portofolio Stase Bedah & Rawat Inap [Syarat: TSK-0821] | Besar | 80 Poin / 125 Progres | Cycle 9 - 13 | Sedang |
| TSK-0823 | Audit Penyakit Tropis & Resistensi Multidrug [Syarat: TSK-0806, 0808] | Besar | 85 Poin / 130 Progres | Cycle 9 - 13 | Kecil |
| TSK-0824 | Ujian Keterampilan Klinis (OSCE Nasional) [Syarat: TSK-0812, 0820, 0822] | Tugas Akhir | 120 Poin / 260 Progres | Cycle 9 - 16 | Pasti (Tunggal) |

---

## 6. CHR-09 — Rendra (Fakultas Hukum / S1 Ilmu Hukum)

* **Identitas:** Fakultas Hukum — S1 Ilmu Hukum | MBTI: ENTP | Total Beban: 21 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 9 · Joy 6 · Stres 1
* **Latar Persona & Arketipe:** Mahasiswa hukum cerdas yang gemar mencari jalan pintas dan sensasi risiko tinggi. Percaya diri berlebih menunda tugas hingga detik akhir, dan memiliki ketergantungan taruhan malam. Batas Pemahaman per mata kuliah khusus Rendra dinaikkan menjadi **200 poin** agar selaras dengan syarat Tugas Akhirnya (140 / 140 / 190 Poin).
* **Mekanik Utama:** `The Joker` & Sidang Malam `The Court`
* **Kartu Eksklusif:** `TEK_38` **The Devil Himself** | Biaya: **0 Energi (Gratis)** | Narasi: *"The Star, The Sun, The Moon, is I, who conquer The World."*

### 6.1 Deck Awal, Penyamaran Kartu (`The Joker`), & Akumulasi Stack `Devil`
1. **Deck Awal Khusus & Batas Pemahaman 200 Poin:**
   - Saat memulai permainan, Rendra hanya memiliki **5 kartu teknik reguler** dan **1 kartu eksklusifnya (`The Devil Himself` / `TEK_38`)** di dalam deck (total 6 kartu awal).
   - Kapasitas maksimum Poin Pemahaman per mata kuliah Rendra diperluas hingga **200 Poin** (karakter lain 120 poin).
2. **Mekanik Kartu Penyamar (`The Devil Himself` / `TEK_38`) di Babak Reguler:**
   - Dalam babak reguler, Rendra memiliki **30% kesempatan** untuk memunculkan 1 kartu berwujud **`The Devil Himself`** di dalam tangannya.
   - Kartu yang tampil sebagai `The Devil Himself` tersebut memiliki **kesempatan 50:50**:
     * **50% sebenarnya adalah sebuah kartu teknik reguler** dari dalam deck milik Rendra yang disamarkan visualnya menjadi `The Devil Himself`.
     * **50% merupakan kartu `The Devil Himself` yang sebenarnya**.
   - Tidak ada perbedaan visual yang dapat dilihat langsung oleh pemain: keduanya tampil sebagai `The Devil Himself` dengan deskripsi penuh tanda tanya dan **Biaya 0 Energi (Gratis)** — sehingga ketika kartu teknik disamarkan menjadi Devil, biayanya ikut menjadi gratis (0 Energi) untuk meningkatkan suasana bertaruh!
   - Apabila kartu tersebut merupakan `The Devil Himself` yang sebenarnya, **1 efek spesifiknya sudah ditentukan sejak awal kartu di-draw** (bukan baru di-roll saat kartu dieksekusi).
3. **Akumulasi Stack `Devil` & Rumus Pemicu `The Court`:**
   - Setiap kali Rendra memainkan **kartu teknik biasa** (dan **bukan** kartu eksklusifnya `The Devil Himself`), Rendra mendapatkan **+1 stack `Devil`** (ditampilkan di HUD).
   - Setiap 1 stack `Devil` memberikan **+1,5% kesempatan** bagi Rendra untuk mendapatkan **`The Court`** di babak **Malam** berikutnya:
     $$\text{Peluang The Court di Babak Malam} = \text{Stack Devil} \times 1.5\%$$
   - **Guardrail Hari Terakhir:** `The Court` **tidak dapat terjadi** di babak Malam pada hari ke-16 (Cycle 16 / hari terakhir).
   - **Reset & Pause Stack:** Begitu `The Court` terjadi, stack `Devil` langsung di-reset menjadi `0`. Selain itu, **saat efek buff `Carpe Diem` ataupun debuff `Judgement` sedang berlangsung, stack `Devil` tidak akan bertambah dulu**, dan baru akan kembali mulai bertambah di cycle berikutnya.

### 6.2 Mekanik Babak `The Court`, 7 Varian Tarot, `Carpe Diem`, & `Judgement`
1. **Aturan Umum Babak `The Court`:**
   - Ketika terjadi `The Court` di babak Malam, Rendra menarik **5 kartu** yang semuanya memiliki penampilan kartu **`The Devil Himself`**, dan seluruh penjelasan di pop-up deskripsi penuh tanda tanya.
   - Selama `The Court` berlangsung:
     * Teks informasi babak di layar berubah menyesuaikan **nama jenis `The Court` yang sedang berlangsung** (misal: *"The Fool"*, *"The High Priestess"*, *"Death"*, dll.).
     * Rendra **tidak bisa beristirahat** dan tidak bisa Reroll.
     * Penggunaan kartu menjadi **0 Energi (gratis)**. Pemain wajib memilih dan memainkan **tepat 1 kartu**.
     * Pengali varian `The Court` ($\times 2, \times 3, \times 4$) melipatgandakan **semua angka efek kartu** yang dimainkan (termasuk penalti buruk!).
2. **Tujuh (7) Varian `The Court` (Peluang Kemunculan Seimbang 1/7):**
   - **The Fool:** 4 kartu adalah `The Devil Himself` berefek **Negatif**, dan 1 kartu adalah **Teknik** yang sebenarnya. Kartu apa pun yang Rendra mainkan, efeknya dikali **3x lipat ($\times 3$)**. Berhasil mendapatkan kartu Teknik memberikan buff **`Carpe Diem`**. Memainkan kartu The Devil memberikan debuff **`Judgement`**.
   - **The High Priestess:** 3 kartu adalah `The Devil Himself` berefek **Negatif**, 1 kartu The Devil berefek **Positif**, dan 1 kartu adalah **Teknik** yang sebenarnya. Mendapatkan kartu Devil Negatif atau kartu Teknik efeknya dikali **2x lipat ($\times 2$)**; mendapatkan kartu Devil Positif efeknya dikali **3x lipat ($\times 3$)**. Mendapatkan kartu Teknik atau kartu Devil Positif mengaktifkan buff **`Carpe Diem`**; mendapatkan kartu Devil Negatif memberikan debuff **`Judgement`**.
   - **Wheel of Fortune:** 4 kartu adalah `The Devil Himself` **Kosong** (tidak memiliki efek instan apa pun), dan 1 kartu adalah **Teknik** yang sebenarnya. Mendapatkan kartu Teknik yang benar efeknya dikali **4x lipat ($\times 4$)** dan mengaktifkan **`Carpe Diem`**; mendapatkan kartu kosong The Devil memberikan debuff **`Judgement`**.
   - **Justice:** 3 kartu adalah **Teknik** yang sebenarnya, dan 2 kartu adalah `The Devil Himself` berefek **Netral**. Memilih kartu mana pun akan secara acak melipatgandakan efeknya antara **1x sampai 4x lipat ($\times 1$ s.d. $\times 4$)**. **Tidak memberikan** buff `Carpe Diem` maupun debuff `Judgement`.
   - **The Hanged Man:** 4 kartu adalah `The Devil Himself` berefek **Netral**, dan 1 kartu adalah **Teknik** yang sebenarnya. Efek kartu dikali **2x lipat ($\times 2$)**. Mendapatkan kartu Teknik memberikan buff **`Carpe Diem`**. **Tidak ada** debuff `Judgement`.
   - **The Hermit:** 3 kartu adalah `The Devil Himself` berefek **Positif**, 1 kartu adalah **Teknik** yang sebenarnya, dan 1 kartu adalah The Devil berefek **Negatif**. Semua efek kartu dikali **2x lipat ($\times 2$)**. Mendapatkan kartu Teknik memberikan **`Carpe Diem`**. Mendapatkan kartu Devil Negatif memberikan **`Judgement`**. Mendapatkan kartu Devil Positif **tidak memberikan buff atau debuff tambahan**.
   - **Death:** Kelima (5) kartu adalah `The Devil Himself` berefek **Negatif**. Semua efek kartu dikali **2x lipat ($\times 2$)**, dan memilih yang mana pun **pasti memberikan debuff `Judgement`**.
3. **Buff `Carpe Diem` (Berlangsung 1 Cycle Penuh di Hari Berikutnya):**
   - Energi berada di angka **10 dan tidak akan berkurang** selama 1 cycle (*infinite energy*).
   - Semua efek **peningkatan Joy menjadi $2\times$ lipat**.
   - Progres apa pun yang didapatkan, **2 tugas acak lain mendapatkan *splash* +30%**.
   - Pemahaman apa pun yang didapatkan, **4 mata kuliah lain mendapatkan *splash* +50%**.
   - **Beban Mental menjadi 0** selama 1 cycle (mengabaikan poin beban dari tugas aktif yang dimiliki).
   - Stack `Devil` tidak bertambah selama `Carpe Diem` berlangsung.
4. **Debuff `Judgement` (Berlangsung 1 Cycle Penuh di Hari Berikutnya):**
   - Di babak Pagi setelah `The Court`, **Energi Rendra langsung menjadi 0**, dan semua efek **regenerasi Energi dipotong -50%**.
   - Efek **peningkatan Joy dipotong -50%**.
   - Efek **peningkatan Stres ditambah +100%** ($2\times$ lipat).
   - **Pemahaman dan Progres** apa pun yang didapatkan **dipotong -70%**.
   - Stack `Devil` tidak bertambah selama `Judgement` berlangsung.

### 6.3 Daftar Lengkap 28 Variasi Efek `The Devil Himself` (`TEK_38`)
Kartu `The Devil Himself` dibagi ke dalam **3 kategori (Positif, Netral, Negatif — masing-masing 33,3%)**. Sebagian efek berlabel **Reguler & The Court** (dapat muncul di Babak Reguler maupun di `The Court`), sedangkan sebagian lain berlabel **Khusus The Court** (hanya dapat muncul saat `The Court`). Peluang masing-masing efek di dalam kategorinya adalah seimbang dan ditentukan sejak kartu di-draw:

| Kategori (33.3%) | Scope Kemunculan | No | Rincian Efek Saat Kartu Dieksekusi (Sebelum Pengali The Court) |
| --- | --- | --- | --- |
| **POSITIF** (11 Efek) | Reguler & The Court | 1 | `-3 Stres` |
| **POSITIF** | Reguler & The Court | 2 | `+10 Pemahaman Acak` (1 mata kuliah acak) |
| **POSITIF** | Reguler & The Court | 3 | `+5 Pemahaman Acak` (1 mata kuliah acak) |
| **POSITIF** | Reguler & The Court | 4 | `+2 Joy` |
| **POSITIF** | Reguler & The Court | 5 | `+3 Energi` |
| **POSITIF** | Reguler & The Court | 6 | `+2 Energi` |
| **POSITIF** | Khusus The Court | 7 | `+15 Pemahaman Acak` (1 mata kuliah acak) |
| **POSITIF** | Khusus The Court | 8 | `+2 Kuota Reroll` di cycle berikutnya |
| **POSITIF** | Khusus The Court | 9 | `-2 Beban Mental` untuk 1 Cycle |
| **POSITIF** | Khusus The Court | 10 | `+20 Pemahaman` untuk 2 mata kuliah acak |
| **POSITIF** | Khusus The Court | 11 | `+10 Pemahaman` untuk 4 mata kuliah acak |
| **NETRAL** (9 Efek) | Reguler & The Court | 12 | `-10 Pemahaman acak` (1 mata kuliah acak), `+2 Energi` |
| **NETRAL** | Reguler & The Court | 13 | `-5 Energi`, `+6 Joy` |
| **NETRAL** | Reguler & The Court | 14 | `+5 Pemahaman acak` untuk 2 mata kuliah acak, dan `-10 Pemahaman` untuk 1 mata kuliah acak |
| **NETRAL** | Reguler & The Court | 15 | `+2 Energi`, `+2 Joy`, `+4 Stres` |
| **NETRAL** | Reguler & The Court | 16 | `+4 Stres` |
| **NETRAL** | Khusus The Court | 17 | `+5 Energi`, `-5 Pemahaman acak` (1 mata kuliah acak) |
| **NETRAL** | Khusus The Court | 18 | `+2 Stres`, `-2 Pemahaman acak` (1 mata kuliah acak), `+3 Joy` |
| **NETRAL** | Khusus The Court | 19 | `+12 Pemahaman acak` untuk 1 mata kuliah, `-4 Pemahaman acak` untuk 3 mata kuliah |
| **NETRAL** | Khusus The Court | 20 | `+20 Pemahaman acak` untuk 2 mata kuliah, `-20 Pemahaman acak` untuk 1 mata kuliah |
| **NEGATIF** (8 Efek) | Reguler & The Court | 21 | `-3 Joy` |
| **NEGATIF** | Reguler & The Court | 22 | `+4 Stres` |
| **NEGATIF** | Reguler & The Court | 23 | `-6 Energi` |
| **NEGATIF** | Reguler & The Court | 24 | `-8 Pemahaman` untuk 1 mata kuliah acak |
| **NEGATIF** | Reguler & The Court | 25 | `-10 Pemahaman` untuk seluruh mata kuliah dari tugas yang ada di *pinned*/meja (aktif ataupun tidak; jika tidak ada tugas di-pin, maka tidak ada yang terkena pengurangan) |
| **NEGATIF** | Khusus The Court | 26 | Me-reset Pemahaman dari 1 mata kuliah acak menjadi `0` |
| **NEGATIF** | Khusus The Court | 27 | `-10 Pemahaman` untuk 4 mata kuliah acak |
| **NEGATIF** | Khusus The Court | 28 | `-3 Pemahaman` untuk seluruh mata kuliah aktif (selain yang pasif / *Story-Through Off-Cycle*) |

### 6.4 Matriks Perkuliahan Rendra (21 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Hukum Acara Pidana & Perdata | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Hukum Perikatan & Kontrak Bisnis | 4 | Rabu (Cycle 2, 6, 10) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Hukum Tata Negara & Konstitusi | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Praktik Peradilan Semu (Moot Court) | 3 | Jumat (Cycle 4, 8, 12) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +10-20 Poin |
| Filsafat Hukum & Logika Yuridis | 3 | Selasa (Minggu 1, 2, 3) | Sore | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Hukum Kekayaan Intelektual | 3 | Sabtu (Minggu 1, 2, 3) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 6.5 Matriks 21 Tugas Rendra
| ID | Nama Tugas | Skala | Target Pemahaman / Progres | Rentang Cycle | Peluang |
| --- | --- | --- | --- | --- | --- |
| TSK-0901 | Resume BAP Saksi Pidana | Kecil | 30 Poin / 35 Progres | Cycle 1 - 4 | Pasti |
| TSK-0902 | Surat Dakwaan Alternatif Pidana | Sedang | 45 Poin / 60 Progres | Cycle 3 - 7 | Pasti |
| TSK-0903 | Eksepsi Kewenangan Mengadili | Kecil | 35 Poin / 40 Progres | Cycle 2 - 5 | Sedang |
| TSK-0904 | Klausul Baku Kontrak Digital | Kecil | 35 Poin / 35 Progres | Cycle 1 - 4 | Pasti |
| TSK-0905 | Audit Wanprestasi Pengadaan | Sedang | 45 Poin / 65 Progres | Cycle 4 - 8 | Pasti |
| TSK-0906 | Perjanjian Kerahasiaan (NDA) | Sedang | 45 Poin / 55 Progres | Cycle 5 - 9 | Sedang |
| TSK-0907 | Anotasi Putusan MK Uji Materi | Kecil | 40 Poin / 40 Progres | Cycle 2 - 6 | Pasti |
| TSK-0908 | Makalah Sengketa Lembaga Negara | Sedang | 40 Poin / 60 Progres | Cycle 4 - 8 | Pasti |
| TSK-0909 | Komparasi Sistem Pemilu Terbuka | Kecil | 35 Poin / 30 Progres | Cycle 6 - 10 | Sedang |
| TSK-0910 | Pledoi Pembelaan Sidang Semu | Kecil | 35 Poin / 35 Progres | Cycle 2 - 5 | Pasti |
| TSK-0911 | Simulasi Pemeriksaan Silang | Sedang | 45 Poin / 70 Progres | Cycle 6 - 10 | Pasti |
| TSK-0912 | Putusan Hakim Vonnis Lengkap | Besar | 65 Poin / 85 Progres | Cycle 7 - 11 | Sedang |
| TSK-0913 | Keadilan Distributif John Rawls | Kecil | 45 Poin / 35 Progres | Cycle 3 - 6 | Pasti |
| TSK-0914 | Kritik Positivisme Hans Kelsen | Sedang | 55 Poin / 55 Progres | Cycle 5 - 9 | Pasti |
| TSK-0915 | Pendaftaran Merek Dagang UKM | Kecil | 55 Poin / 40 Progres | Cycle 1 - 5 | Pasti |
| TSK-0916 | Hak Cipta Karya Seni Berbasis AI | Sedang | 60 Poin / 60 Progres | Cycle 6 - 10 | Sedang |
| TSK-0917 | Peninjauan Kembali Novum Baru | Besar | 85 Poin / 90 Progres | Cycle 8 - 12 | Sedang |
| TSK-0918 | Restrukturisasi Utang & Kepailitan | Besar | 90 Poin / 95 Progres | Cycle 9 - 13 | Kecil |
| TSK-0919 | Berkas Memori Banding Tipikor | Tugas Akhir | 140 Poin / 100 Progres | Cycle 5 - 8 | Pool Pasti |
| TSK-0920 | Legal Opinion Akuisisi Korporasi | Tugas Akhir | 140 Poin / 125 Progres | Cycle 5 - 8 | Pool Sedang |
| TSK-0921 | Skripsi: Regulasi Digital Assets | Tugas Akhir | 190 Poin / 150 Progres | Cycle 5 - 8 | Pool Kecil |

---

## 7. CHR-10 — Rasheed (Fakultas Teknik / S1 Rekayasa Robotika & AI)

* **Identitas:** S1 Rekayasa Robotika & AI | MBTI: INTP | Total Beban: 24 SKS | Total Tugas: 26 Tugas | Vitalitas Awal: Energi 9 · Joy 4 · Stres 2
* **Persona:** Mahasiswa teknik jenius perintis sistem otonom. Rasheed merancang sebuah *sub-agent co-pilot bot* lokal yang dapat mengeksekusi tugas-tugas komputasi di latar belakang meja belajarnya. Proyek Tugas Akhir robotika cerdasnya mulai muncul pada **Cycle 5 – 8**, namun membutuhkan penyelesaian modul program dasar terlebih dahulu.
* **Mekanik Inti:** `Autonomous Sub-Agent (Co-Pilot AI) & Crash Debugging Sudoku 6×6`
* **Status Kartu:** **TANPA KARTU EKSKLUSIF**.

### 7.1 Mekanisme Dual-Task & Splash Progress Linier
1. **Dua Slot Pengerjaan di Meja:**
   - **Slot 1 (Manual - Rasheed):** Dikerjakan manual oleh Rasheed menggunakan kartu teknik belajar standar.
   - **Slot 2 (Autonomous - AI Co-Pilot):** Ditugaskan ke bot AI untuk berjalan otomatis di latar belakang.
2. **Kompatibilitas Tugas & Splash Progress Linier:**
   - Tugas dengan label `[AI]` (pemrograman, analisis data, simulasi numerik) dapat dipasang di Slot AI.
   - Tugas dengan label `[No-AI]` (praktikum solder fisik, etika komputasi, presentasi tatap muka) wajib dikerjakan di Slot Manual oleh Rasheed sendiri.
   - **Splash Progress:** Setiap kali satu tugas kecil dasar diselesaikan, tugas tersebut menyumbangkan **Splash Progress sebesar +10% s.d. +15%** ke tugas besar atau tugas akhir yang menjadi induknya. Begitu seluruh sub-tugas kecil tuntas, tugas besar/TA terbuka dan siap dikerjakan di meja!
3. **Progres Otonom AI:**
   - Setiap kali babak berganti (Pagi ➔ Siang ➔ Sore ➔ Malam), tugas di Slot AI memperoleh **+8 s.d. +15 Progres Pengerjaan secara otomatis** tanpa memotong Energi Rasheed.
4. **Imunitas Sistem Terhadap Event Tertentu:**
   - Secara kode, Rasheed **kebal terhadap `EVT_01` (Prompt AI Tugas)** dan **`EVT_04` (War Perpus)** karena ia selalu bekerja mandiri dengan kluster komputasi lokal di kosnya.

### 7.2 Degradasi Model, Halusinasi, & Catastrophic Crash
Setiap babak AI bekerja, parameter `driftRisk` bertambah +5%:
1. **Halusinasi (Prompt Drift - 15% Peluang):** AI menghasilkan keluaran ngawur. Progres tugas mundur **-10 Progres**, dan Rasheed memperoleh **+1 Stres**.
2. **Macet / Out of Context (10% Peluang):** AI terhenti akibat kegagalan konteks token. Tidak ada progres selama 2 babak ke depan kecuali Rasheed menggunakan aksi *"Refine Prompt"* (biaya 1 Energi).
3. **Catastrophic Crash (Kerusakan Fatal - 5% Peluang Akumulatif):**
   - Server AI mati total.
   - **Protokol Pemulihan Sudoku 6×6:** Rasheed harus menyelesaikan **1 papan puzzle Sudoku 6×6** (sub-grid 3×2, angka 1 s.d. 6) yang di-generate prosedural secara acak.
   - **Fitur Debugger Hint (3 Kali):** Pemain dibekali tombol *"Minta Bantuan Debugger"* maksimal 3 kali per sesi, yang langsung membocorkan 1 kotak acak dengan angka yang benar.
   - **Sanksi Waktu Ekstrem:** Memperbaiki sistem memakan waktu seharian: **MELOMPATI 1 CYCLE PENUH (4 BABAK)**. Jika ada jadwal kuliah pada cycle tersebut, Rasheed dianggap **BOLOS** (`absenceCount` bertambah).

### 7.3 Matriks Perkuliahan Rasheed (24 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Kecerdasan Buatan & Jaringan Saraf Tiruan | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kinematika & Dinamika Robot Otonom | 4 | Selasa (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Computer Vision & Sensor Fusion | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Sistem Tertanam & IoT Cerdas | 4 | Jumat (Cycle 4, 8, 12) | Malam | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Pemrosesan Bahasa Alami (NLP) Lanjut | 4 | Rabu (Minggu 1, 2, 3, 4) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Etika Komputasi & Keamanan AI | 4 | Sabtu (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 7.4 Matriks 26 Tugas Rasheed
| ID | Nama Tugas | Skala | Target Pemahaman / Progres | Rentang Cycle | Peluang |
| --- | --- | --- | --- | --- | --- |
| TSK-1001 | Pipeline Preprocessing Dataset Citra [AI] | Kecil | 25 Poin / 45 Progres | Cycle 1 - 4 | Pasti |
| TSK-1002 | Fine-Tuning Model ResNet Transfer Learning [AI] | Sedang | 40 Poin / 75 Progres | Cycle 3 - 7 | Pasti |
| TSK-1003 | Analisis Matriks Konfusi & F1-Score [AI] | Kecil | 20 Poin / 40 Progres | Cycle 2 - 5 | Sedang |
| TSK-1004 | Simulasi Gerak Invers Kinematika Robot [AI] | Kecil | 20 Poin / 45 Progres | Cycle 1 - 4 | Pasti |
| TSK-1005 | Kalibrasi Odometri Sensor Fusion Kalman Filter [AI] | Sedang | 40 Poin / 80 Progres | Cycle 4 - 8 | Pasti |
| TSK-1006 | Implementasi Path Planning Algoritma A* [AI] | Sedang | 35 Poin / 70 Progres | Cycle 5 - 9 | Sedang |
| TSK-1007 | Segmentasi Objek Realtime YOLOv8 [AI] | Kecil | 25 Poin / 50 Progres | Cycle 2 - 6 | Pasti |
| TSK-1008 | Estimasi Kedalaman Stereo Vision [AI] | Sedang | 45 Poin / 85 Progres | Cycle 5 - 9 | Pasti |
| TSK-1009 | Optimasi Edge Inference Model Quantization [AI] | Kecil | 25 Poin / 45 Progres | Cycle 6 - 10 | Sedang |
| TSK-1010 | Firmware RTOS Komunikasi CAN Bus [No-AI] | Kecil | 20 Poin / 40 Progres | Cycle 2 - 5 | Pasti |
| TSK-1011 | Perakitan Driver Motor H-Bridge MOSFET [No-AI] | Sedang | 40 Poin / 75 Progres | Cycle 6 - 10 | Pasti |
| TSK-1012 | Rancang Bangun PCB Sensor Fusion 4 Lapis [No-AI] | Besar | 65 Poin / 110 Progres | Cycle 7 - 11 | Sedang |
| TSK-1013 | Solder Rig Sensor Lidar & Baterai LiPo [No-AI] | Kecil | 25 Poin / 40 Progres | Cycle 3 - 6 | Pasti |
| TSK-1014 | Tokenisasi & Embedding Transformer Model [AI] | Sedang | 35 Poin / 70 Progres | Cycle 5 - 9 | Pasti |
| TSK-1015 | Audit Bias Algoritmik Model AI [AI] | Kecil | 25 Poin / 45 Progres | Cycle 1 - 5 | Pasti |
| TSK-1016 | Sidang Pleno Etika AI & Hak Cipta [No-AI] | Sedang | 40 Poin / 70 Progres | Cycle 6 - 10 | Sedang |
| TSK-1017 | Pengujian Uji Tabrak Robot Otonom Lapangan [No-AI] | Besar | 65 Poin / 115 Progres | Cycle 8 - 12 | Sedang |
| TSK-1018 | Deploy Sistem Telemetri Swarm Robotics [AI] | Besar | 75 Poin / 125 Progres | Cycle 9 - 13 | Sedang |
| TSK-1019 | Eksperimen Reinforcement Learning Navigasi [AI] | Kecil | 25 Poin / 50 Progres | Cycle 4 - 7 | Sedang |
| TSK-1020 | Benchmark Latensi Model AI Tertanam [AI] | Kecil | 20 Poin / 45 Progres | Cycle 5 - 8 | Sedang |
| TSK-1021 | Debugging Kernel Driver I2C Linux Robotik [No-AI] | Sedang | 40 Poin / 80 Progres | Cycle 7 - 10 | Sedang |
| TSK-1022 | Platform Robot Patroli Gudang Otonom [No-AI] | Besar | 70 Poin / 120 Progres | Cycle 8 - 11 | Kecil |
| TSK-1023 | Arsitektur Agen Multi-Modal LLM Robotik [AI] | Besar | 80 Poin / 130 Progres | Cycle 9 - 12 | Kecil |
| TSK-1024 | Prototipe Lengan Robot AI Otonom 6-DOF | Tugas Akhir | 100 Poin / 180 Progres | Cycle 5 - 8 | Pool Pasti |
| TSK-1025 | Sistem Navigasi Mobil Otonom Mini SLAM Lidar | Tugas Akhir | 110 Poin / 210 Progres | Cycle 5 - 8 | Pool Sedang |
| TSK-1026 | Skripsi: Deep Reinforcement Learning Robotika | Tugas Akhir | 120 Poin / 260 Progres | Cycle 5 - 8 | Pool Kecil |

---

## 8. CHR-11 — Nindya (Fakultas Teknik Sipil dan Perencanaan / S1 Arsitektur)

* **Identitas:** S1 Arsitektur | MBTI: ESTJ | Total Beban: 23 SKS | Total Tugas: 16 Tugas | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3
* **Persona:** Mahasiswi arsitektur berdaya tahan studio legendaris. Tangguh, terstruktur, terbiasa dengan asistensi dosen yang keras dan lembaran gambar kalkir A0.
* **Mekanik Inti:** `Studio Asistensi & Prestressed Mental Resilience`
* **Status Kartu:** **TANPA KARTU EKSKLUSIF**.

### 8.1 Gerbang Wajib Selesai Tugas Kecil (Scale Lock) & Prestressed Resilience
- **Gerbang Wajib Selesai Tugas Kecil (Scale Lock Chapter 1):**
  * Nindya dibekali 4 tugas kecil studio dasar di awal (`TSK-1101` s.d. `TSK-1104`, Cycle 1–4).
  * Selama masih ada tugas kecil yang berstatus aktif, **SELURUH TUGAS SEDANG, BESAR, DAN TA DI LACI TUGAS BERSTATUS TERKUNCI (gated)**.
  * Nindya **WAJIB menyelesaikan ke-4 tugas kecil studio dasar ini terlebih dahulu** sebelum gerbang tugas studio yang lebih besar dapat dikerjakan!
- **Komposisi 16 Tugas Padat:** 4 Kecil dasar, 3 Sedang, 6 Besar, dan 3 Pool TA Maket Raksasa (Target progres maket 110–140, TA 220–290).
- **Daya Dukung Beban Mental:**
  * Beban Mental $\ge 4$: Seluruh kartu teknik belajar mendapat bonus **+25% Progres Pengerjaan**.
  * Beban Mental $\ge 6$: Biaya seluruh kartu teknik belajar mendapat diskon **-1 Energi**, dan bonus progres melonjak menjadi **+50% Progres Pengerjaan**!
  * Risiko Kelelahan Motorik (*Drafting Fatigue*): Jika Stres $\ge 8$ saat Beban Mental $\ge 6$, tangan Nindya kram menggambar: kartu di tangan dibatasi hanya **2 kartu per babak** selama 2 babak.

### 8.2 Revisi Meja Asistensi Dosen (ACC Dinamis vs Coret Merah)
- Tugas arsitektur tidak bisa langsung dikumpulkan saat progres menyentuh 100%.
- Ketika progres tugas mencapai $\ge 70\%$, opsi meja berubah menjadi *"Ajukan Asistensi Dosen"*:
  * **Peluang ACC Dinamis Berbasis Pemahaman:**
    $$\text{Peluang ACC} = \min(95\%, 40\% + 0.5 \times \text{Pemahaman Matkul})$$
    *Contoh: Pemahaman 0 = 40% ACC; Pemahaman 40 = 60% ACC; Pemahaman 100 = 90% ACC.*
  * **ACC Dosen:** Desain disetujui! Nindya tidak mendapat bonus instan, melainkan tugas **DISETUJUI UNTUK DILANJUTKAN HINGGA 100% PENUH**.
  * **Coret Merah / Revisi Mayor:** Desain ditolak dosen. Progres dipotong mundur **-20%**, dan Nindya mendapat penalti **+2 Stres**.

### 8.3 Studio Karantina Otomatis (Automatic Studio Charrette)
- **Terjadi Otomatis:** Pada **Cycle terakhir setiap Chapter** (Cycle 4, Cycle 8, Cycle 12, dan Cycle 16), Nindya otomatis memasuki mode karantina studio sepanjang hari (Pagi s.d. Malam).
- **Indikator UI:** Tag babak di layar berganti menjadi **"Studio"**.
- **Jadwal Bebas Kuliah:** Seluruh Cycle 4, 8, 12, dan 16 100% bebas dari jadwal kuliah (*zero playable lectures*).
- **Efek Studio:** Kartu belajar berbiaya 0 Energi dan memberi bonus progres +40%, namun pemain dilarang mengambil aksi istirahat seharian.
- **Studio Hangover:** Pada Pagi di cycle berikutnya, Nindya mengalami *Studio Hangover* (Energi awal dikunci di 2, Joy berkurang -2).

### 8.4 Matriks Perkuliahan Nindya (23 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Studio Perancangan Arsitektur Lanjut | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Struktur & Konstruksi Bangunan Bentang Lebar | 4 | Rabu (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Sains Bangunan & Arsitektur Hijau Tropis | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Teknologi Bahan & Detail Arsitektur | 4 | Jumat (Minggu 1, 2, 3, 4) | Malam | Story-Through (Off) | Otomatis Hadir (Studio Malam Naratif) |
| Teori & Kritik Arsitektur Kontemporer | 4 | Selasa (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Kode Etik Arsitek & Manajemen Properti | 3 | Sabtu (Minggu 1, 2, 3) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 8.5 Matriks 16 Tugas Nindya
| ID | Nama Tugas | Skala | Target Pemahaman / Progres | Rentang Cycle | Peluang |
| --- | --- | --- | --- | --- | --- |
| TSK-1101 | Studi Tipologi Ruang Komunal Hunian [Syarat Babak Awal] | Kecil | 25 Poin / 40 Progres | Cycle 1 - 4 | Pasti |
| TSK-1102 | Analisis Tapak & Mikroklimat Tropis [Syarat Babak Awal] | Kecil | 25 Poin / 45 Progres | Cycle 1 - 4 | Pasti |
| TSK-1103 | Detail Sambungan Baja & Fasad Kaca [Syarat Babak Awal] | Kecil | 20 Poin / 45 Progres | Cycle 1 - 4 | Pasti |
| TSK-1104 | Kajian Pencahayaan Alami & Shading Fasad [Syarat Babak Awal] | Kecil | 25 Poin / 40 Progres | Cycle 1 - 4 | Pasti |
| TSK-1105 | Transformasi Konsep Massa & Gubahan Bentuk | Sedang | 40 Poin / 75 Progres | Cycle 5 - 8 | Pasti |
| TSK-1106 | Modelling Komputasional Energi Bangunan | Sedang | 35 Poin / 70 Progres | Cycle 5 - 8 | Sedang |
| TSK-1107 | Rancangan Denah & Tata Ruang Fasilitas Publik | Sedang | 45 Poin / 80 Progres | Cycle 5 - 8 | Pasti |
| TSK-1108 | Maket Fasad & Struktur Cangkang Bentang Lebar | Besar | 65 Poin / 110 Progres | Cycle 6 - 9 | Pasti |
| TSK-1109 | Detail Engineering Design (DED) Gedung 5 Lantai | Besar | 70 Poin / 120 Progres | Cycle 7 - 10 | Pasti |
| TSK-1110 | Perancangan Kompleks Pusat Seni & Budaya Komunal | Besar | 75 Poin / 130 Progres | Cycle 8 - 11 | Sedang |
| TSK-1111 | Maket Akrilik Detail Struktur Truss Jembatan Penyeberangan | Besar | 65 Poin / 115 Progres | Cycle 7 - 10 | Sedang |
| TSK-1112 | Rencana Kawasan Mixed-Use Urban Transit Oriented Development | Besar | 80 Poin / 135 Progres | Cycle 9 - 12 | Sedang |
| TSK-1113 | Portofolio Komprehensif Studio Sayembara Arsitektur | Besar | 85 Poin / 140 Progres | Cycle 9 - 13 | Kecil |
| TSK-1114 | Perancangan Terminal Bandara Ramah Lingkungan (Standar) | Tugas Akhir | 100 Poin / 220 Progres | Cycle 9 - 16 | Pool Pasti |
| TSK-1115 | Pusat Riset Oseanografi Terapung Struktur Cangkang Beton | Tugas Akhir | 110 Poin / 250 Progres | Cycle 9 - 16 | Pool Sedang |
| TSK-1116 | Skripsi & Maket Master: Revitalisasi Waterfront Heritage 1:100 | Tugas Akhir | 120 Poin / 290 Progres | Cycle 9 - 16 | Pool Kecil |

---

## 9. CHR-12 — Pia (Fakultas MIPA / S1 Kimia Murni)

* **Identitas:** FMIPA (Satu fakultas dengan Sheva) — S1 Kimia Murni | MBTI: ENFP | Total Beban: 24 SKS | Total Tugas: 21 Tugas | Vitalitas Awal: Energi 10 · Joy 5 · Stres 1
* **Persona:** Mahasiswi kimia murni yang ceria dan analitis. Memperlakukan manajemen waktu perkuliahannya seperti stoikiometri reaksi di tabung lab kimia.
* **Mekanik Inti:** `Trifecta Reagen Kimia Laboratorium (10 Real Chemical Reactions — Invoker System)`
* **Status Kartu:** **TANPA KARTU EKSKLUSIF**.

### 9.1 Alur Pop-up Reagen di Awal Chapter
- Di setiap awal Chapter (Cycle 1, 5, 9, 13), muncul **modal dialog wajib** sebelum babak Pagi dimulai.
- Pemain meracik formulasi dari 3 botol reagen laboratorium:
  1. `[H⁺]` (Proton Asam Kuat / Kecepatan Progres & Sprint Deadline)
  2. `[OH⁻]` (Hidroksida Penstabil / Pemulihan Energi & Reduksi Stres)
  3. `[Cat]` (Katalis Organologam / Poin Pemahaman & Joy Eksplorasi)
- Reaksi kimia yang terbentuk **langsung aktif selama 1 Chapter penuh (4 Cycle)**.
- **Bebas Memilih Kombinasi Sama:** Pemain diperbolehkan memilih formula reaksi yang sama di chapter berikutnya tanpa penalti atau restriksi.

### 9.2 Matriks 10 Reaksi Kimia Nyata dalam Bahasa Inggris

| Formula | Nama Reaksi Kimia Nyata | Efek Positif (Buff Laboratorium) | Efek Negatif (Risiko Reaksi / Debuff) |
|---|---|---|---|
| **[H⁺][H⁺][H⁺]** | **Piranha Solution** | +60% Progres Pengerjaan pada seluruh kartu teknik belajar. | Korosif: +2 Stres setiap kali memainkan kartu teknik belajar. |
| **[OH⁻][OH⁻][OH⁻]** | **Phosphate-Buffered Saline** | Stres tidak bisa melebihi angka 5; pemulihan istirahat +50%. | Hiporeaktif: Tekanan deadline hilang, progres dipotong -30%. |
| **[Cat][Cat][Cat]** | **Ziegler-Natta Polymerization** | +50% Poin Pemahaman di seluruh matkul; +2 Joy. | Overload kognitif: Biaya seluruh kartu teknik bertambah +1 Energi. |
| **[H⁺][H⁺][OH⁻]** | **Acidic Titration Curve** | +35% Progres dan diskon -1 Biaya Energi pada babak Pagi & Siang. | Penurunan stamina malam: Drop kelelahan fisik -2 Joy setiap babak Malam. |
| **[H⁺][H⁺][Cat]** | **Fischer Esterification** | Jika 1 tugas tuntas, surplus progres menciprat (splash) +30% ke seluruh tugas di meja. | Kalor eksotermik: +1 Stres setiap kali splash terpicu. |
| **[OH⁻][OH⁻][H⁺]** | **Alkaline Buffer Salt** | Biaya Energi kartu teknik tidak pernah melebihi 1 Energi (cap 1 E). | Poin pemahaman maksimal tertahan dan dikunci di angka 70 per matkul. |
| **[OH⁻][OH⁻][Cat]** | **Hydroxide Flocculation** | Aksi istirahat memulihkan stat 2x lipat (+100%) dan mereduksi -3 Stres. | Viskositas kental: Opsi kartu di tangan dibatasi hanya 2 kartu saja. |
| **[Cat][Cat][H⁺]** | **Grignard Reagent Synthesis** | Setiap tugas tuntas memberi +1 Reroll permanen & +15 Pemahaman acak. | Reaktif udara: Jika ada deadline $\le 4$ babak, Joy dikunci di angka 1. |
| **[Cat][Cat][OH⁻]** | **Fractional Crystallization** | Setiap Pemahaman naik, otomatis menambah +10 Progres gratis ke tugas terkait. | Lab tutup malam: Tidak dapat memainkan kartu teknik pada babak Malam. |
| **[H⁺][OH⁻][Cat]** | **Le Chatelier's Dynamic Equilibrium** | +15% Progres, +15% Pemahaman, dan +1 Cadangan Energi tiap Pagi. | Sensitif: Jika Stres menyentuh angka 8, seluruh buff padam untuk sisa Chapter. |

### 9.3 Matriks Perkuliahan Pia (24 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Kimia Fisika & Termodinamika Larutan | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kimia Organik Sintesis & Mekanisme Reaksi | 4 | Selasa (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kimia Analitik Spektroskopi & Kromatografi | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Biokimia Struktur & Kinetika Enzim | 4 | Jumat (Cycle 4, 8, 12) | Malam | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kimia Anorganik & Struktur Kristal | 4 | Rabu (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Metodologi Riset Kimia & Keselamatan Lab B3 | 4 | Sabtu (Minggu 1, 2, 3, 4) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 9.4 Matriks 21 Tugas Pia
| ID | Nama Tugas | Skala | Target Pemahaman / Progres | Rentang Cycle | Peluang |
| --- | --- | --- | --- | --- | --- |
| TSK-1201 | Determinasi Spektrofotometri UV-Vis Logam Berat | Kecil | 25 Poin / 35 Progres | Cycle 1 - 4 | Pasti |
| TSK-1202 | Sintesis Senyawa Kompleks Koordinasi Kobalt | Sedang | 40 Poin / 60 Progres | Cycle 3 - 7 | Pasti |
| TSK-1203 | Kromatografi Lapis Tipis (TLC) Bahan Alam | Kecil | 20 Poin / 40 Progres | Cycle 2 - 5 | Sedang |
| TSK-1204 | Kinetika Reaksi Hidrolisis Ester Orde Dua | Kecil | 20 Poin / 35 Progres | Cycle 1 - 4 | Pasti |
| TSK-1205 | Isolasi & Pemurnian Senyawa Alkaloid Daun Herbal | Sedang | 40 Poin / 65 Progres | Cycle 4 - 8 | Pasti |
| TSK-1206 | Karakterisasi Struktur Molekul Spektroskopi FTIR | Sedang | 35 Poin / 55 Progres | Cycle 5 - 9 | Sedang |
| TSK-1207 | Analisis Kalorimetri Bom Entalpi Pembakaran | Kecil | 25 Poin / 40 Progres | Cycle 2 - 6 | Pasti |
| TSK-1208 | Pemodelan Komputasional Kimia Kuantum DFT | Sedang | 45 Poin / 65 Progres | Cycle 5 - 9 | Pasti |
| TSK-1209 | Uji Potensial Redoks Senyawa Kuinon Siklik Voltametri | Kecil | 25 Poin / 35 Progres | Cycle 6 - 10 | Sedang |
| TSK-1210 | Analisis Kinetika Enzim Model Michaelis-Menten | Kecil | 20 Poin / 35 Progres | Cycle 2 - 5 | Pasti |
| TSK-1211 | Elektroforesis Gel Poliakrilamida (SDS-PAGE) Protein | Sedang | 40 Poin / 65 Progres | Cycle 6 - 10 | Pasti |
| TSK-1212 | Sintesis Senyawa Turunan Kalkon Ramah Lingkungan | Besar | 65 Poin / 90 Progres | Cycle 7 - 11 | Sedang |
| TSK-1213 | Analisis Difraksi Sinar-X (XRD) Nanopartikel Seng Oksida | Kecil | 25 Poin / 35 Progres | Cycle 3 - 6 | Pasti |
| TSK-1214 | Elusidasi Struktur Molekul Organik Kompleks NMR 2D | Sedang | 35 Poin / 55 Progres | Cycle 5 - 9 | Pasti |
| TSK-1215 | Validasi Metode Kromatografi Gas Spektrometri Massa (GC-MS) | Kecil | 25 Poin / 40 Progres | Cycle 1 - 5 | Pasti |
| TSK-1216 | Sintesis Katalis Zeolit Mesopori Berbasis Silika Alam | Sedang | 40 Poin / 60 Progres | Cycle 6 - 10 | Sedang |
| TSK-1217 | Fabrikasi & Uji Efisiensi Sel Surya Tersensitisasi Pewarna (DSSC) | Besar | 65 Poin / 90 Progres | Cycle 8 - 12 | Sedang |
| TSK-1218 | Rancang Bangun Sensor Elektrokimia Deteksi Glukosa Non-Enzimatik | Besar | 75 Poin / 100 Progres | Cycle 9 - 13 | Kecil |
| TSK-1219 | Isolasi Senyawa Bioaktif Antimalaria Tumbuhan Endemik (Standar) | Tugas Akhir | 100 Poin / 100 Progres | Cycle 8 - 9 | Pool Pasti |
| TSK-1220 | Desain Katalis Nanokomposit Fotokatalitik Degradasi Polutan B3 | Tugas Akhir | 110 Poin / 125 Progres | Cycle 8 - 9 | Pool Sedang |
| TSK-1221 | Skripsi: Sintesis Total Senyawa Flavonoid Anti-Kanker & Uji Bioavailabilitas | Tugas Akhir | 120 Poin / 150 Progres | Cycle 8 - 9 | Pool Kecil |

---

## 10. Kompendium Status Kartu Eksklusif Baru (`CHR-07` s.d. `CHR-12`)

| ID | Nama Kartu | Pemilik | Biaya | Base Stat / Tipe | Efek Khusus & Implementasi Sistem |
|---|---|---|---|---|---|
| `TEK_36` | **Adapt** | Bhumi (`CHR-07`) | `0 E` | Gacha Konversi Stres Mandiri (1x/Cycle) | Mengonversi tiap 1 poin Stres mandiri (30% tetap, 25% 1E, 20% 1J, 10% 2E, 5% 0.5J, 5% 3S, 5% Jackpot 6E). Simpan ke `energyReserve`. Tambah 1–5 Burden (+0,75%/stack *Overwhelmed*). *(Membumilah).* |
| `TEK_37` | **Revival** | Mahika (`CHR-08`) | `1 E` | `-6 Stres`, `-1 Joy` (Pagi Cycle Berikutnya) | Muncul 50% saat *Code Blue*. Keluar dari *Code Blue*, reset *Critical* ke 0, loncat ke Pagi cycle berikutnya dengan Energi = 0 (1E terkunci dikurangi 1E biaya). *(Takdir ada bersamaku).* |
| `TEK_38` | **The Devil Himself** | Rendra (`CHR-09`) | `0 E` | Peluang 3 Kategori (28 Efek: Reguler & The Court) | Biaya 0 Energi (teknik yang tersamar jadi Devil ikut gratis 0 E). Efek ditentukan saat draw. Tiap teknik biasa +1 stack Devil (+1,5% *The Court* 7 Tarot). *(The Star, The Sun, The Moon, is I, who conquer The World).* |
| `-` | *Tanpa Kartu Eksklusif* | Rasheed (`CHR-10`) | `-` | Autonomous AI Co-Pilot | Memodifikasi Stage/Desk dengan Slot AI otonom (+8 s.d. +15 progres/babak). Crash diperbaiki lewat 1 papan Sudoku 6×6 berfitur 3x *Hint Debugger* (lewati 1 cycle). Imun `EVT_01` & `EVT_04`. |
| `-` | *Tanpa Kartu Eksklusif* | Nindya (`CHR-11`) | `-` | Meja Asistensi & Karantina Studio | 16 tugas dominan Besar (*Scale Lock* 4 tugas kecil awal). Beban Mental kritis diskon -1 E & +50% progres. Asistensi dinamis $\min(95\%, 40\% + 0.5 \times \text{Paham})$. Studio otomatis Cycle 4, 8, 12, 16. |
| `-` | *Tanpa Kartu Eksklusif* | Pia (`CHR-12`) | `-` | Trifecta Reagen Kimia (Pop-up Awal Chapter) | Pop-up wajib di awal Chapter meracik `[H⁺]`, `[OH⁻]`, `[Cat]` menghasilkan 1 dari 10 reaksi kimia riil bahasa Inggris selama 4 Cycle. |

---

## 11. Rencana Sinkronisasi Berkas Kode & Data Game

| Berkas Sasaran | Tindakan Arsitektur |
|---|---|
| `game/src/data/karakter.json` | Pendaftaran 6 entri karakter baru (`CHR-07` s.d. `CHR-12`) dengan atribut vitalitas, MBTI, SKS, dan deskripsi ramah awam. |
| `game/src/data/jadwal_kuliah.json` | Penambahan 36 jadwal perkuliahan (6 matkul $\times$ 6 karakter) mencakup penandaan sesi *Playable* dan *Story-Through*. |
| `game/src/data/tugas_karakter.json` | Penambahan total 129 tugas (`TSK-0701` s.d. `TSK-1221`) lengkap dengan rentang cycle, peluang, prasyarat linier (`prerequisiteTaskIds`), dan target pemahaman/progres. |
| `game/src/data/teknik.json` | Penambahan 3 kartu eksklusif: `TEK_36` Adapt, `TEK_37` Revival, dan `TEK_38` The Devil Himself. |
| `game/src/engine/` | Pembuatan fungsi murni deterministik (PRNG) untuk evaluasi adaptasi emosi, triage, code blue, the court, AI dual-task, asistensi arsitektur, dan reagen kimia. |
| `game/src/store/useGameStore.ts` | Penambahan field state khusus (misal: `energyReserve`, `criticalStacks`, `devilStacks`, `aiCopilotState`, `studioCycleActive`, `piaReagents`). |

---

*Spesifikasi ini dinyatakan 100% LENGKAP, SINGLE SOURCE OF TRUTH, TERKUNCI, dan SIAP DIEKSEKUSI ke dalam basis kode Vite React Jadwal-In!.*
