# SPESIFIKASI ARSITEKTUR LENGKAP: 6 KARAKTER EXPERT / HARD-MODE (CHR-07 s.d. CHR-12)

**Game:** *Jadwal-In!* — RPG Mahasiswa Deckbuilding & Manajemen Waktu  
**Dokumen Pendamping Master Word:** `DOKUMEN_SPESIFIKASI_6_KARAKTER_EXPERT_CHR07_CHR12.docx`  
**Status:** 100% FINAL, TERKUNCI & TERUJI (Hasil Interview Keputusan Pengguna & Master Dossier)  
**Terakhir Diperbarui:** 31 Oktober 2026  

---

## 1. Penguncian Mode Pelatihan (Training Session Gating)

Sesuai aturan arsitektur konstitusi proyek (`01-architecture.md` & `02-naming-glossary.md`), karakter `CHR-07` s.d. `CHR-12` adalah **Karakter Expert / Hard-Mode**. Karakter-karakter ini dirancang khusus untuk mode permainan reguler dan *challenge run*.

```typescript
// src/screens/CharacterSelectScreen.tsx
const isTrainingActive = useGameStore((s) => s.trainingSessionState.isActive);

// Filter karakter yang ditampilkan di layar pemilihan karakter
const availableCharacters = isTrainingActive
  ? allCharacters.filter((c) => ['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06'].includes(c.id))
  : allCharacters;
```

> [!IMPORTANT]
> Ketika `trainingSessionState.isActive === true` (pemain sedang menjalani intervensi pelatihan psikologi dengan Kode Aktivasi), seluruh karakter `CHR-07` s.d. `CHR-12` **WAJIB DIKUNCI / DISEMBUNYIKAN**. Pemain pelatihan hanya boleh memilih 6 karakter dasar (`CHR-01` s.d. `CHR-06`).

---

## 2. Ringkasan 6 Karakter Expert

| ID | Nama | Fakultas & Jurusan | MBTI | Beban SKS | Vitalitas Awal (E / J / S) | Total Tugas | Kartu Eksklusif | Mekanik Inti Khusus |
|---|---|---|---|---|---|---|---|---|
| **CHR-07** | **Bhumi** | Fakultas Psikologi / S1 Psikologi | INFJ | 22 SKS | 8 / 5 / 3 | 21 Tugas | `TEK_36` Adapt | `Adaptive Mind` & Tabungan Energi Cadangan |
| **CHR-08** | **Mahika** | Fakultas Kedokteran / S1 Pend. Dokter | ISTP | 24 SKS | 10 / 4 / 2 | 24 Tugas | `TEK_37` Revival | `Triage`, `Critical`, & Fase Khusus `Code Blue` |
| **CHR-09** | **Rendra** | Fakultas Hukum / S1 Ilmu Hukum | ENTP | 21 SKS | 9 / 6 / 1 | 21 Tugas | `TEK_38` The Devil Himself | `The Joker` & Sidang Malam `The Court` |
| **CHR-10** | **Rasheed** | Teknik / S1 Robotika & Kecerdasan Buatan | INTP | 24 SKS | 9 / 4 / 2 | 26 Tugas | *Tanpa Kartu Eksklusif* | `Dual-Task Autonomous AI` & Sudoku 6×6 |
| **CHR-11** | **Nindya** | FTSP / S1 Arsitektur | ESTJ | 23 SKS | 8 / 5 / 3 | 16 Tugas | *Tanpa Kartu Eksklusif* | `Prestressed Resilience`, Asistensi, Studio Cycle |
| **CHR-12** | **Pia** | FMIPA / S1 Kimia Murni | ENFP | 24 SKS | 10 / 5 / 1 | 21 Tugas | *Tanpa Kartu Eksklusif* | `Trifecta Reagen Kimia` (10 Reaksi Nyata Invoker) |

---

## 3. Fondasi Teknis Bersama

1. **Vitalitas Kanonik:** Seluruh karakter tunduk pada rentang stat 0–10 untuk Energi, Joy, dan Stres.
2. **Kapasitas Pemahaman:** Standar 0–120 poin per mata kuliah (kecuali Rendra yang memiliki batas ekspansi hingga 200 poin).
3. **Beban Mental (Mental Burden):** Dihitung otomatis dari akumulasi skala tugas aktif di meja:
   $$\text{Beban Mental} = \sum \text{Bobot Skala Tugas Aktif} \quad (\text{Kecil}=1, \text{Sedang}=2, \text{Besar}=3, \text{Tugas Akhir}=4)$$
4. **Acak Deterministik:** Semua generator peluang wajib menggunakan `src/engine/rng.ts` (seeded PRNG) agar save/load deterministik.

---

## 4. CHR-07 — Bhumi (Fakultas Psikologi / S1 Psikologi)

* **Identitas:** S1 Psikologi | MBTI: INFJ | Total Beban: 22 SKS | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3
* **Persona:** Mahasiswa psikologi reflektif dengan kecerdasan emosional tinggi. Memiliki kemampuan mengelola emosi menjadi daya dorong kognitif melalui adaptasi mental.
* **Mekanik Inti:** `Adaptive Mind` & Tabungan Energi Cadangan (`energyReserve`)
* **Kartu Eksklusif:** `TEK_36` **Adapt** (Biaya 0 Energi, Muncul otomatis 1 lembar di tangan setiap babak).

### 4.1 Mekanisme Kartu Adapt (`TEK_36`)
- **Biaya:** 0 Energi. Dibatasi **maksimal dimainkan 1 kali per Cycle**.
- **Perilaku Kartu:** Begitu dimainkan, kartu Adapt **langsung lenyap/hilang dari tangan** dan tidak akan muncul lagi di sisa babak cycle tersebut.
- **Syarat Pemakaian:** Stres saat ini wajib $\ge 1$.
- **Mekanik Gacha Konversi Stres:**
  * Mengorbankan 1 s.d. 3 Stres untuk dikonversi menjadi energi/joy atau cadangan mental.
  * Tiga kemungkinan hasil:
    1. *Emotional Catharsis (50%):* Konversi 1:1 Stres menjadi Energi langsung.
    2. *Flow State (30%):* Konversi Stres menjadi Joy (+2) dan Poin Pemahaman (+10).
    3. *Overthinking (20%):* Stres gagal dikonversi, menghasilkan +1 Beban Mental sementara.
- **Tabungan Energi Cadangan (`energyReserve`):**
  * Energi yang melampaui batas maksimum 10 disimpan ke dalam pool `energyReserve` (maksimal 5 poin).
  * Energi cadangan otomatis dikonsumsi terlebih dahulu ketika energi utama habis.
  * *Risiko Overwhelmed:* Jika Beban Mental $\ge 6$, terdapat risiko $0.75\% \times \text{Beban Mental}$ per babak di mana seluruh tabungan energi cadangan hangus akibat kelelahan mental mendadak.

### 4.2 Matriks Perkuliahan Bhumi (22 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Psikologi Klinis & Konseling Dasar | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Psikometri & Alat Ukur | 4 | Rabu (Cycle 2, 6, 10) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Psikologi Kognitif & Neurosains | 4 | Jumat (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Modifikasi Perilaku & CBT | 3 | Kamis (Cycle 4, 8, 12) | Malam | Playable (In-Cycle) | -3 E, -2 J, +1 S | +10-20 Poin |
| Psikologi Sosial Eksperimen | 4 | Selasa (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Kode Etik Psikologi | 3 | Sabtu (Minggu 1, 2, 3) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 4.3 Matriks 21 Tugas Bhumi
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

* **Identitas:** S1 Pendidikan Dokter | MBTI: ISTP | Total Beban: 24 SKS | Vitalitas Awal: Energi 10 · Joy 4 · Stres 2
* **Persona:** Mahasiswi calon dokter berdaya tahan fisik luar biasa, terbiasa belajar maraton tanpa henti, namun memiliki batas biologis mutlak di mana tubuhnya mogok total jika mengalami malnutrisi istirahat.
* **Mekanik Inti:** `Triage System`, `Critical Stacks`, & Kondisi Darurat `Code Blue`
* **Kartu Eksklusif:** `TEK_37` **Revival** (Peluang muncul 50% saat fase Code Blue).

### 5.1 Mekanisme Triage & Alur Prasyarat Linier
- **Sistem Triage:** Progres pengerjaan tugas meningkat bertahap berdasarkan fase umur tugas (*lifespan*):
  * Bagian Awal (0% - 33% umur tugas): Bonus +15% Progres.
  * Bagian Tengah (34% - 66% umur tugas): Bonus +30% Progres.
  * Bagian Kritis Mendekati Deadline (67% - 100% umur tugas): Bonus +45% Progres.
- **Veni, Vidi, Vici:** Setiap kali 1 tugas berhasil diselesaikan (skala apa pun), Mahika memperoleh buff permanen yang menumpuk: **+3% Poin Pemahaman** dan **+4% Progres Pengerjaan** untuk sisa run.
- **Alur Prasyarat Linier Antar-Tugas Spesifik (`prerequisiteTaskIds`):**
  * Tugas medis bersifat bertingkat kaku. Pemain harus menyelesaikan tugas biomedis dasar (skala kecil) terlebih dahulu untuk membuka tugas lanjutan (skala sedang, besar, dan OSCE).
  * Setiap tugas lanjutan mencantumkan ID tugas prasyarat yang wajib berstatus `COMPLETED` 100% sebelum tugas tersebut bisa diambil ke meja belajar.
- **Tugas Akhir Tunggal (OSCE Kedokteran Nasional):**
  * Mahika **TIDAK memiliki variasi skripsi di pool**.
  * Tugas akhirnya murni 1 ujian raksasa tunggal: **`TSK-0824` Ujian Keterampilan Klinis (OSCE Nasional)** berbobot 120 Poin Pemahaman dan 260 Target Progres, dengan prasyarat `TSK-0812`, `TSK-0820`, dan `TSK-0822` tuntas.
- **Larangan Kumpul Nekat (Strict 100% Submission):** Mahika **DILARANG KERAS** menggunakan mekanik *Aturan 85% (Kumpul Nekat)*. Seluruh tugas wajib diselesaikan 100% sempurna sebelum dikumpulkan.

### 5.2 Critical Stacks & Kondisi Code Blue
- **Stack Critical:** Setiap babak di mana nilai Stres Mahika mencapai angka 10, ia memperoleh **+1 stack Critical**:
  * Stack 0: Pemulihan istirahat normal (+50% bonus efisiensi).
  * Stack 1–4: Efektivitas pemulihan istirahat dipotong -20% per stack.
  * Stack 5: Istirahat tidak lagi memulihkan stat (0%), dan babak berikutnya otomatis masuk ke fase **Code Blue**.
- **Fase Code Blue (Emergency Shutdown):**
  * Tangan kosong (0 kartu teknik). Tidak bisa reroll (`Cari Ide Lain [R]`).
  * Teks babak berubah menjadi **"Code Blue"**. Energi dan Joy dikunci di angka 1.
  * Stres bertambah +1 tiap babak dan diizinkan melampaui batas 10 tanpa memicu GameOver Burnout.
  * Jika kartu `TEK_37` Revival tidak muncul (50% gagal), pemain hanya bisa memilih aksi darurat *"Spaced Out"* (lewat babak tanpa pemulihan). Kuliah yang terlewat dihitung **BOLOS** (`absenceCount` bertambah).
- **Kartu Revival (`TEK_37`):**
  * Biaya 1 Energi. Efek: -6 Stres, -1 Joy, reset seluruh stack Critical, dan langsung **melompati waktu ke babak Pagi pada Cycle berikutnya**!
- **Ambang Burnout Khusus:** Mahika memiliki ambang ketahanan stres lebih longgar: GameOver Burnout baru terjadi jika Stres $\ge 10$ selama **5 babak berturut-turut** di luar Code Blue.

### 5.3 Matriks Perkuliahan Mahika (24 SKS)
*Catatan Perubahan Jadwal:* Sesuai instruksi optimasi beban hadir manual, mata kuliah *Keterampilan Klinis & Bedah Minor* dialihkan menjadi sesi naratif *Story-Through (Off-Cycle)* di bangsal rumah sakit. Mahika hanya memiliki 3 mata kuliah hadir langsung (*Playable In-Cycle*), memberikan fleksibilitas ekstra untuk menangani bank tugasnya yang masif (24 tugas).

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

* **Identitas:** S1 Ilmu Hukum | MBTI: ENTP | Total Beban: 21 SKS | Vitalitas Awal: Energi 9 · Joy 6 · Stres 1
* **Persona:** Mahasiswa hukum karismatik, ahli retorika, berjiwa penjudi akademis yang suka menantang batas regulasi kampus dengan logika hukum yang tajam.
* **Mekanik Inti:** `The Joker`, `The Devil Himself`, & Sidang Malam `The Court`
* **Kartu Eksklusif:** `TEK_38` **The Devil Himself** (Ditarik secara misterius via mekanik The Joker).

### 6.1 The Joker & Kartu Misteri
- **Batas Pemahaman Diperluas:** Pemahaman mata kuliah Rendra dapat mencapai **200 Poin** (karakter lain dibatasi 120 poin).
- **Kartu Misteri (The Joker):** Setiap kali babak dimulai, terdapat peluang 30% bahwa salah satu kartu di tangan disamarkan menjadi kartu tertutup bertanda tanya (`?`).
  * Saat kartu dimainkan, terdapat probabilitas 50:50:
    1. Kartu teknik belajar acak berkekuatan tinggi.
    2. Kartu terkutuk **`TEK_38` The Devil Himself**.

### 6.2 Kartu The Devil Himself (`TEK_38`) & Sidang The Court
- **Efek Seketika:** Biaya 0 Energi. Menambah **+1 Stack Devil**, mengacak 1 efek instan ekstrem dari 3 kategori (Positif, Netral, Negatif seimbang):
  * Positif: Lonjakan instan +40 Progres atau +25 Pemahaman.
  * Netral: Tukar posisi nilai Joy dan Energi saat ini.
  * Negatif: Potongan -3 Pemahaman untuk seluruh mata kuliah aktif (*Playable In-Cycle*), atau +3 Stres mendadak.
- **Sidang Malam "The Court":**
  * Terjadi secara probabilistik pada babak Malam berdasarkan akumulasi Stack Devil ($P = \text{Stack Devil} \times 20\%$).
  * Seketika The Court terpicu, stack Devil di-reset ke 0.
  * Babak Malam digantikan oleh sidang pengadilan nasib: Layar menampilkan 5 Kartu Tarot Keadilan (The Judge, The Advocate, The Verdict, The Appeal, The Sentence).
  * Pemain wajib memilih **tepat 1 kartu**, yang memberikan efek pengganda nasib masif ($\times 2$ s.d. $\times 4$) terhadap seluruh perubahan stat pada babak tersebut.

### 6.3 Matriks Perkuliahan Rendra (21 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Hukum Acara Pidana & Perdata | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Hukum Perikatan & Kontrak Bisnis | 4 | Rabu (Cycle 2, 6, 10) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Hukum Tata Negara & Konstitusi | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Praktik Peradilan Semu (Moot Court) | 3 | Jumat (Cycle 4, 8, 12) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +10-20 Poin |
| Filsafat Hukum & Logika Yuridis | 3 | Selasa (Minggu 1, 2, 3) | Sore | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Hukum Kekayaan Intelektual | 3 | Sabtu (Minggu 1, 2, 3) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 6.4 Matriks 21 Tugas Rendra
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

## 7. Keputusan Teknis Terkunci (Hasil Interview & Grill-Me)

Berikut adalah konsensus arsitektur final yang telah disetujui bersama pengguna:

| No | Topik Arsitektur | Keputusan Final Terkunci |
|---|---|---|
| **K1** | **Penguncian Karakter Pelatihan** | `CHR-07` s.d. `CHR-12` **wajib dikunci** saat `trainingSessionState.isActive == true`. |
| **K2** | **Larangan Kartu Eksklusif CHR-10, 11, 12** | Rasheed, Nindya, dan Pia **TIDAK MENGGUNAKAN KARTU EKSKLUSIF**. Mekanik mereka murni modifikasi meja penugasan, siklus waktu, dan modal chapter. |
| **K3** | **Total Tugas Rasheed & Mahika** | Jumlah tugas maksimal Rasheed dan Mahika **wajib > 21 tugas** (Mahika = 24 Tugas, Rasheed = 26 Tugas). |
| **K4** | **Total Tugas & Skala Nindya** | Jumlah tugas maksimal Nindya **wajib < 21 tugas** (16 Tugas), dengan rasio tugas **Besar & Tugas Akhir** mendominasi (>60%). |
| **K5** | **Imunitas Event Kampus Rasheed** | Rasheed **KEBAL** terhadap `EVT_01` (Prompt AI) dan `EVT_04` (War Perpus) karena sistem AI lokal mandirinya. |
| **K6** | **Mini-Game Sudoku Rasheed** | Memperbaiki Crash AI mengharuskan Rasheed menyelesaikan **1 papan Sudoku 6×6** (blok 3×2, angka 1–6) berfitur **3x Debugger Hint** dan **melewati 1 Cycle penuh (4 babak)**. |
| **K7** | **Studio Karantina Otomatis Nindya** | Terjadi **otomatis di Cycle terakhir setiap Chapter** (Cycle 4, 8, 12, 16). Tag babak berubah menjadi **"Studio"**. Hari tersebut 100% bebas dari perkuliahan. |
| **K8** | **Pop-up Wajib Reagen Pia** | Pia meracik reagen di **setiap awal Chapter** (Cycle 1, 5, 9, 13) via pop-up interaktif wajib. Bebas memilih formula yang sama antar-chapter. |
| **K9** | **Nomenklatur Kimia Pia** | Wajib menggunakan nama **Bahasa Inggris reaksi kimia nyata** (contoh: *Piranha Solution*, *Ziegler-Natta Polymerization*). |
| **K10** | **Pengurangan Kuliah Manual Mahika** | Mahika dialihkan memiliki 3 matkul *Playable In-Cycle* dan 3 matkul *Story-Through Off-Cycle* untuk meringankan hadir fisik. |
| **K11** | **Mahika Single TA & Prasyarat Linier** | Mahika memiliki **1 Tugas Akhir Tunggal** yaitu OSCE Komprehensif Kedokteran (`TSK-0824`), dengan sistem prasyarat linier antar-tugas (`prerequisiteTaskIds`). |
| **K12** | **Rasheed Splash Progress** | Setiap tugas kecil dasar yang selesai menyumbangkan **Splash Progress +10% s.d. +15%** ke Tugas Besar / Tugas Akhir terkait. |
| **K13** | **Nindya Scale Lock Chapter 1** | Nindya **WAJIB menyelesaikan ke-4 tugas kecil studio dasar** di babak awal sebelum tugas Sedang, Besar, dan TA terbuka di Laci Tugas. |
| **K14** | **Nindya Dynamic ACC Asistensi** | Peluang ACC Asistensi Dosen dihitung dinamis: $\text{Peluang ACC} = \min(95\%, 40\% + 0.5 \times \text{Pemahaman})$. Jika ACC, tugas diizinkan dilanjutkan hingga 100% tanpa bonus instan; jika Coret Merah, progres -20% dan Stres +2. |
| **K15** | **Bhumi Adapt Card Vanishing** | Kartu `TEK_36` Adapt dibatasi 1x pemakaian per cycle; begitu dimainkan, kartu langsung hilang dari tangan untuk sisa babak cycle tersebut. |

---

## 8. CHR-10 — Rasheed (Fakultas Teknik / S1 Rekayasa Robotika & AI)

* **Identitas:** S1 Rekayasa Robotika & AI | MBTI: INTP | Total Beban: 24 SKS | Vitalitas Awal: Energi 9 · Joy 4 · Stres 2
* **Persona:** Mahasiswa teknik jenius perintis sistem otonom. Rasheed merancang sebuah *sub-agent co-pilot bot* lokal yang dapat mengeksekusi tugas-tugas komputasi di latar belakang meja belajarnya.
* **Mekanik Inti:** `Autonomous Sub-Agent (Co-Pilot AI) & Crash Debugging Sudoku 6×6`
* **Status Kartu:** **TANPA KARTU EKSKLUSIF**.

### 8.1 Mekanisme Dual-Task & Splash Progress Linier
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

### 8.2 Degradasi Model, Halusinasi, & Catastrophic Crash
Setiap babak AI bekerja, risiko entropi bertambah:
1. **Halusinasi (Prompt Drift - 15% Peluang):** AI menghasilkan keluaran ngawur. Progres tugas mundur **-10 Progres**, dan Rasheed memperoleh **+1 Stres**.
2. **Macet / Out of Context (10% Peluang):** AI terhenti akibat kegagalan konteks token. Tidak ada progres selama 2 babak ke depan kecuali Rasheed menggunakan aksi *"Refine Prompt"* (biaya 1 Energi).
3. **Catastrophic Crash (Kerusakan Fatal - 5% Peluang Akumulatif):**
   - Server AI mati total.
   - **Protokol Pemulihan Sudoku 6×6:** Rasheed harus menyelesaikan **1 papan puzzle Sudoku 6×6** (sub-grid 3×2, angka 1 s.d. 6) yang di-generate prosedural secara acak.
   - **Fitur Debugger Hint (3 Kali):** Pemain dibekali tombol *"Minta Bantuan Debugger"* maksimal 3 kali per sesi, yang langsung membocorkan 1 kotak acak dengan angka yang benar.
   - **Sanksi Waktu Ekstrem:** Memperbaiki sistem memakan waktu seharian: **MELOMPATI 1 CYCLE PENUH (4 BABAK)**. Jika ada jadwal kuliah pada cycle tersebut, Rasheed dianggap **BOLOS** (`absenceCount` bertambah).

### 8.3 Matriks Perkuliahan Rasheed (24 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Kecerdasan Buatan & Jaringan Saraf Tiruan | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kinematika & Dinamika Robot Otonom | 4 | Selasa (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Computer Vision & Sensor Fusion | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Sistem Tertanam & IoT Cerdas | 4 | Jumat (Cycle 4, 8, 12) | Malam | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Pemrosesan Bahasa Alami (NLP) Lanjut | 4 | Rabu (Minggu 1, 2, 3, 4) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Etika Komputasi & Keamanan AI | 4 | Sabtu (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 8.4 Matriks 26 Tugas Rasheed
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
| TSK-1024 | Prototipe Lengan Robot AI Otonom 6-DOF | Tugas Akhir | 100 Poin / 180 Progres | Cycle 9 - 12 | Pool Pasti |
| TSK-1025 | Sistem Navigasi Mobil Otonom Mini SLAM Lidar | Tugas Akhir | 110 Poin / 210 Progres | Cycle 9 - 12 | Pool Sedang |
| TSK-1026 | Skripsi: Deep Reinforcement Learning Robotika | Tugas Akhir | 120 Poin / 260 Progres | Cycle 9 - 12 | Pool Kecil |

---

## 9. CHR-11 — Nindya (Fakultas Teknik Sipil dan Perencanaan / S1 Arsitektur)

* **Identitas:** S1 Arsitektur | MBTI: ESTJ | Total Beban: 23 SKS | Vitalitas Awal: Energi 8 · Joy 5 · Stres 3
* **Persona:** Mahasiswi arsitektur berdaya tahan studio legendaris. Tangguh, terstruktur, terbiasa dengan asistensi dosen yang keras dan lembaran gambar kalkir A0.
* **Mekanik Inti:** `Studio Asistensi & Prestressed Mental Resilience`
* **Status Kartu:** **TANPA KARTU EKSKLUSIF**.

### 9.1 Gerbang Wajib Selesai Tugas Kecil (Scale Lock) & Prestressed Resilience
- **Gerbang Wajib Selesai Tugas Kecil (Scale Lock Chapter 1):**
  * Nindya dibekali 4 tugas kecil studio dasar di awal (`TSK-1101` s.d. `TSK-1104`, Cycle 1–4).
  * Selama masih ada tugas kecil yang berstatus aktif, **SELURUH TUGAS SEDANG, BESAR, DAN TA DI LACI TUGAS BERSTATUS TERKUNCI (gated)**.
  * Nindya **WAJIB menyelesaikan ke-4 tugas kecil studio dasar ini terlebih dahulu** sebelum gerbang tugas studio yang lebih besar dapat dikerjakan!
- **Komposisi 16 Tugas Padat:** 4 Kecil dasar, 3 Sedang, 6 Besar, dan 3 Pool TA Maket Raksasa (Target progres maket 110–140, TA 220–290).
- **Daya Dukung Beban Mental:**
  * Beban Mental $\ge 4$: Seluruh kartu teknik belajar mendapat bonus **+25% Progres Pengerjaan**.
  * Beban Mental $\ge 6$: Biaya seluruh kartu teknik belajar mendapat diskon **-1 Energi**, dan bonus progres melonjak menjadi **+50% Progres Pengerjaan**!
  * Risiko Kelelahan Motorik: Jika Stres $\ge 8$ saat Beban Mental $\ge 6$, tangan Nindya kram menggambar: kartu di tangan dibatasi hanya **2 kartu per babak** selama 2 babak.

### 9.2 Revisi Meja Asistensi Dosen (ACC Dinamis vs Coret Merah)
- Tugas arsitektur tidak bisa langsung dikumpulkan saat progres menyentuh 100%.
- Ketika progres tugas mencapai $\ge 70\%$, opsi meja berubah menjadi *"Ajukan Asistensi Dosen"*:
  * **Peluang ACC Dinamis Berbasis Pemahaman:**
    $$\text{Peluang ACC} = \min(95\%, 40\% + 0.5 \times \text{Pemahaman Matkul})$$
    *Contoh: Pemahaman 0 = 40% ACC; Pemahaman 40 = 60% ACC; Pemahaman 100 = 90% ACC.*
  * **ACC Dosen:** Desain disetujui! Nindya tidak mendapat bonus instan, melainkan tugas **DISETUJUI UNTUK DILANJUTKAN HINGGA 100% PENUH**.
  * **Coret Merah / Revisi Mayor:** Desain ditolak dosen. Progres dipotong mundur **-20%**, dan Nindya mendapat penalti **+2 Stres**.

### 9.3 Studio Karantina Otomatis (Automatic Studio Charrette)
- **Terjadi Otomatis:** Pada **Cycle terakhir setiap Chapter** (Cycle 4, Cycle 8, Cycle 12, dan Cycle 16), Nindya otomatis memasuki mode karantina studio sepanjang hari (Pagi s.d. Malam).
- **Indikator UI:** Tag babak di layar berganti menjadi **"Studio"**.
- **Jadwal Bebas Kuliah:** Seluruh Cycle 4, 8, 12, dan 16 100% bebas dari jadwal kuliah (*zero playable lectures*).
- **Efek Studio:** Kartu belajar berbiaya 0 Energi dan memberi bonus progres +40%, namun pemain dilarang mengambil aksi istirahat seharian.
- **Studio Hangover:** Pada Pagi di cycle berikutnya, Nindya mengalami *Studio Hangover* (Energi awal dikunci di 2, Joy berkurang -2).

### 9.4 Matriks Perkuliahan Nindya (23 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Studio Perancangan Arsitektur Lanjut | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Struktur & Konstruksi Bangunan Bentang Lebar | 4 | Rabu (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Sains Bangunan & Arsitektur Hijau Tropis | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Teknologi Bahan & Detail Arsitektur | 4 | Jumat (Minggu 1, 2, 3, 4) | Malam | Story-Through (Off) | Otomatis Hadir (Studio Malam Naratif) |
| Teori & Kritik Arsitektur Kontemporer | 4 | Selasa (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Kode Etik Arsitek & Manajemen Properti | 3 | Sabtu (Minggu 1, 2, 3) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 9.5 Matriks 16 Tugas Nindya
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

## 10. CHR-12 — Pia (Fakultas MIPA / S1 Kimia Murni)

* **Identitas:** FMIPA (Satu fakultas dengan Sheva) — S1 Kimia Murni | MBTI: ENFP | Total Beban: 24 SKS | Vitalitas Awal: Energi 10 · Joy 5 · Stres 1
* **Persona:** Mahasiswi kimia murni yang ceria dan analitis. Memperlakukan manajemen waktu perkuliahannya seperti stoikiometri reaksi di tabung lab kimia.
* **Mekanik Inti:** `Trifecta Reagen Kimia Laboratorium (10 Real Chemical Reactions — Invoker System)`
* **Status Kartu:** **TANPA KARTU EKSKLUSIF**.

### 10.1 Alur Pop-up Reagen di Awal Chapter
- Di setiap awal Chapter (Cycle 1, 5, 9, 13), muncul **modal dialog wajib** sebelum babak Pagi dimulai.
- Pemain meracik formulasi dari 3 botol reagen laboratorium:
  1. `[H⁺]` (Proton Asam Kuat / Kecepatan Progres & Sprint Deadline)
  2. `[OH⁻]` (Hidroksida Penstabil / Pemulihan Energi & Reduksi Stres)
  3. `[Cat]` (Katalis Organologam / Poin Pemahaman & Joy Eksplorasi)
- Reaksi kimia yang terbentuk **langsung aktif selama 1 Chapter penuh (4 Cycle)**.
- **Bebas Memilih Kombinasi Sama:** Pemain diperbolehkan memilih formula reaksi yang sama di chapter berikutnya tanpa penalti atau restriksi.

### 10.2 Matriks 10 Reaksi Kimia Nyata dalam Bahasa Inggris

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

### 10.3 Matriks Perkuliahan Pia (24 SKS)
| Mata Kuliah | SKS | Hari & Cycle | Babak | Tipe Sesi | Dampak Sesi |
| --- | --- | --- | --- | --- | --- |
| Kimia Fisika & Termodinamika Larutan | 4 | Senin (Cycle 1, 5, 9, 13) | Pagi | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kimia Organik Sintesis & Mekanisme Reaksi | 4 | Selasa (Cycle 2, 6, 10, 14) | Siang | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kimia Analitik Spektroskopi & Kromatografi | 4 | Kamis (Cycle 3, 7, 11) | Sore | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Biokimia Struktur & Kinetika Enzim | 4 | Jumat (Cycle 4, 8, 12) | Malam | Playable (In-Cycle) | -3 E, -2 J, +1 S | +15-25 Poin |
| Kimia Anorganik & Struktur Kristal | 4 | Rabu (Minggu 1, 2, 3, 4) | Siang | Story-Through (Off) | Otomatis Hadir (0 Biaya) |
| Metodologi Riset Kimia & Keselamatan Lab B3 | 4 | Sabtu (Minggu 1, 2, 3, 4) | Pagi | Story-Through (Off) | Otomatis Hadir (0 Biaya) |

### 10.4 Matriks 21 Tugas Pia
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

*Spesifikasi ini dinyatakan 100% LENGKAP, OTORITATIF, TERKUNCI, dan SIAP DIEKSEKUSI secara bertahap ke dalam basis kode Vite React Jadwal-In!.*
