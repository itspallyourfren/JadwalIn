# Spesifikasi Teknis: Alur Konfirmasi & Halaman Orientasi Karakter (PG-02B)

**Status:** Approved by Grill-Me Interview  
**Tanggal:** 2026-11-04  
**Arsitektur:** Pre-Run Screen, Zero-Dirty Run, Student Notebook Aesthetic (16:9)  
**ID Layar:** `PG-02B` (`CharacterBriefingScreen.tsx`)  

---

## 1. Latar Belakang & Tujuan
Sebelum pemain (terutama mahasiswa/peserta umum non-gamer usia 17–25 tahun) terjun ke dalam Visual Novel Prologue dan gameplay 16 Cycle, pemain membutuhkan pemahaman menyeluruh tentang:
1. Siapa mahasiswa yang mereka pilih (nama, jurusan, beban SKS).
2. Apa karakteristik uniknya (traits mendalam) dan bagaimana mekanik skill-nya bekerja dalam bahasa kehidupan nyata tanpa aljabar rumit.
3. Kapan jadwal kuliah aktif vs pasif berlangsung.
4. Apa saja tugas yang pasti muncul, serta bagaimana alur urutan tugas bagi karakter yang memiliki sistem prasyarat berantai (mis. Mahika CHR-08 dan Rasheed CHR-10).

---

## 2. Alur Navigasi & Siklus Hidup State

```mermaid
flowchart LR
    A[PG-02: CharacterSelectScreen] -->|Klik Tombol Aksi Bawah| B[Pop-up Konfirmasi 1: Nama, Jurusan, SKS]
    B -->|Batal| A
    B -->|Buka Berkas Orientasi| C[PG-02B: CharacterBriefingScreen]
    C -->|Kembali ke Pemilihan| A
    C -->|Mulai Semester Sekarang| D[Pop-up Konfirmasi Cepat 2]
    D -->|Batal / Periksa Lagi| C
    D -->|Ya, Mulai Semester| E[initRun(charId) ➔ Prologue Visual Novel]
```

### Prinsip Utama (Zero Dirty Run)
- Layar `PG-02B` bersifat **Pre-Run**. State dikelola di level orchestrator antarmuka (`App.tsx`), sehingga pemain bebas keluar-masuk membaca profil mahasiswa mana pun tanpa meninggalkan file save state prematur di Zustand persist (`jadwalin-run`).
- `initRun(characterId)` hanya dieksekusi setelah pemain melewati konfirmasi akhir di `PG-02B`.

---

## 3. Komponen Antarmuka & Rincian Fitur

### 3.1 Pop-up Konfirmasi Pemilihan Karakter (di PG-02)
- **Pemicu:** Pemain menekan tombol aksi bawah di `CharacterSelectScreen` ("LIHAT BERKAS & ORIENTASI").
- **Konten:**
  - Avatar / Foto Mahasiswa (`splash` / `sprite`).
  - Nama Lengkap & ID Karakter.
  - Fakultas & Program Studi (Jurusan).
  - Total Beban SKS Semester (misal: 20 SKS s.d. 24 SKS).
  - Indikator Status Sesi Pelatihan (jika kode sesi pelatihan aktif).
- **Aksi:**
  - `Batal / Pilih Mahasiswa Lain`: Menutup pop-up, tetap di `CharacterSelectScreen`.
  - `Buka Berkas Orientasi Mahasiswa`: Pindah ke layar `PG-02B`.

---

### 3.2 Halaman Orientasi & Briefing Karakter (`CharacterBriefingScreen` - PG-02B)
- **Gaya Visual:** Modern Anime Game UI — Student Notebook & School Utility.
  - Latar panggung tetap 16:9 (1920×1080).
  - Latar belakang dinamis menggunakan `CrystalBackdrop` sesuai ilustrasi kampus karakter.
  - Warna lembar kertas solid flat (`#FAF6EE`, `#F5EFE6`, `#FAF0E6`) dengan garis memo solid (`#D4C3A3`) dan klip kertas (`Paperclip`).
  - Tipografi tunggal: **Plus Jakarta Sans**.
- **Model Tata Letak: Tab Map Berkas (3 Tab Modular)**:

#### Tab 1: Profil & Mekanik Skill Awam
- **Header Profil:** Nama, Fakultas, Jurusan, MBTI, SKS, dan Vitalitas Awal (Energi, Joy, Stres).
- **Paragraf Lore & Trait Mendalam:** Penjelasan latar belakang mahasiswa, kebiasaan belajar, dan bagaimana kepribadiannya memengaruhi ritme kuliahnya.
- **Penjelasan Skill Khusus Ramah Non-Gamer:**
  - Menjelaskan mekanik trait positif dan negatif menggunakan perumpamaan dunia perkuliahan nyata (bebas jargon gamer aljabar).
  - Panduan khusus untuk 6 karakter pelatihan (Raden, Nirmala, Celyn, Fabian, Divan, Sheva) dengan copywriting yang hangat dan mudah dipahami.
  - Rangkuman mekanik lugas untuk 6 karakter mahir (Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia).
- **Tips Belajar Mahasiswa:** Saran strategi praktis cara menjaga energi dan menyelesaikan tugas tanpa burnout.

#### Tab 2: Jadwal & Matkul Aktif/Pasif
- **Klasifikasi Mata Kuliah:**
  - **Mata Kuliah Utama (Aktif / Masuk Babak):** Kuliah tatap muka langsung di babak tertentu. Pemain memilih hadir (menggunakan energi/joy untuk mendapat poin pemahaman) atau bolos (risiko peringatan dosen).
  - **Mata Kuliah Teori / Pendukung (Pasif / Otomatis Hadir):** Kuliah reguler yang dihadiri otomatis di luar babak permainan (0 biaya energi, tidak memotong waktu babak).
- **Jadwal Mingguan (Timetable):**
  - Hari kuliah (Senin s.d. Sabtu).
  - Babak perkuliahan (Pagi, Siang, Sore, Malam).
  - Kemunculan Cycle (misal: Cycle 1, 5, 9, 13).

#### Tab 3: Peta Tugas & Alur Prasyarat (Hybrid)
- **Tugas Pasti Muncul:** Daftar tugas yang digaransi hadir di semester karakter ini, lengkap dengan target pemahaman, target progres, dan bobot skala tugas.
- **Visualisasi Alur & Rantai Tugas:**
  - *Karakter Reguler (tanpa rantai):* Garis waktu kronologis berdasarkan Cycle kemunculan (Tugas Awal Cycle 1–4, Tugas Pertengahan Cycle 3–7, Tugas Akhir Cycle 9–16).
  - *Karakter Berantai (Mahika CHR-08, Rasheed CHR-10, Nindya CHR-11):* Bagan panah alur bertingkat (Tugas Prasyarat ➔ Membuka Tugas Lanjutan ➔ Membuka Ujian Akhir / OSCE / Perakitan Robot / Asistensi).
- **Ketentuan Tugas Akhir:** Kapan Tugas Akhir mulai muncul dan syarat penyelesaiannya.

---

### 3.3 Bottom Action Dock & Pop-up Konfirmasi Cepat
- **Bottom Dock di PG-02B:**
  - `[← Kembali ke Pemilihan Karakter]`: Kembali ke `PG-02` tanpa mengubah seleksi.
  - `[Mulai Semester Sekarang →]`: Membuka modal konfirmasi cepat.
- **Pop-up Konfirmasi Cepat:**
  - Kalimat konfirmasi ringkas: *"Yakin ingin memulai semester sebagai [Nama Karakter]?"*
  - Tombol: `Batal / Periksa Lagi` dan `Mulai Semester`.
  - Jika dikonfirmasi: memanggil `initRun(characterId)` dan langsung memutar Prologue Visual Novel (`screenKey === 'story_scene'`).

---

## 4. Struktur Data Baru: `characterBriefingData.ts`
Untuk melindungi integritas data Google Sheets (Hukum 1) dan menghindari data tertimpa skrip `sync-sheet.ts`, data copywriting narasi mendalam disimpan di file data khusus: `game/src/data/characterBriefingData.ts`.

Format data:
```ts
export interface CharacterBriefingInfo {
  characterId: CharacterId
  extendedLore: string
  laymanSkillExplanation: {
    summary: string
    advantageTitle: string
    advantageDesc: string
    challengeTitle: string
    challengeDesc: string
    studentAdvice: string
  }
}
```

---

## 5. Batasan & Guardrail Arsitektur (Anti-Miscode)
1. **Batas File Codingan:** Semua file TypeScript/TSX maksimal 750 baris.
2. **Tanpa Dependency Baru:** Memakai React, Tailwind CSS, Framer Motion, dan Lucide-React yang sudah terpasang.
3. **Penyajian Visual:** 16:9 stage letterbox, tanpa scroll halaman penuh, flat paper texture, no glassmorphism blur, no generic html tables.
4. **Bahasa:** Bebas aljabar dan istilah teknis gamer.
