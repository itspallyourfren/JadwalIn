# Task Plan: Halaman Orientasi & Briefing Karakter (PG-02B)

**Referensi Dokumen:** `docs/SPEC_CHARACTER_BRIEFING_AND_ORIENTATION.md`  
**Prinsip Desain:** Ponytail YAGNI, Non-Gamer Friendly, Pure 16:9 Anime Game UI  
**Target File Limit:** Maksimal 750 baris per file codingan  

---

## Rincian Irisan Vertikal (Vertical Slices)

```mermaid
flowchart TD
    T1[1. Data: characterBriefingData.ts] --> T2[2. UI: Pop-up Konfirmasi di CharacterSelectScreen]
    T1 --> T3[3. Layar: CharacterBriefingScreen.tsx]
    T2 --> T4[4. Integrasi: App.tsx Screen Flow]
    T3 --> T4
    T4 --> T5[5. Verifikasi & Build Gate: tsc + vitest]
```

---

### Task 1: Enrichment Data Narasi & Panduan Awam (`characterBriefingData.ts`)
- **Tujuan:** Menyediakan teks copywriting mendalam tentang profil karakter, penjelasan traits, dan panduan skill dalam bahasa ramah mahasiswa awam untuk seluruh 12 karakter.
- **Rincian:**
  - Buat `game/src/data/characterBriefingData.ts`.
  - 6 Karakter Pelatihan (Raden, Nirmala, Celyn, Fabian, Divan, Sheva):
    - Paragraf latar belakang kehidupan kampus.
    - Penjelasan skill tanpa aljabar teknis (keunggulan, tantangan/kelemahan, dan tips sukses belajar).
  - 6 Karakter Mahir (Bhumi, Mahika, Rendra, Rasheed, Nindya, Pia):
    - Penjelasan karakter dan mekanik unik masing-masing secara lugas.
- **Kriteria Verifikasi:**
  - Seluruh 12 karakter memiliki data lengkap (`CHR-01` s.d. `CHR-12`).
  - Tidak ada magic strings, terhubung dengan tipe `CharacterId`.

---

### Task 2: Pop-up Konfirmasi Pertama di `CharacterSelectScreen.tsx`
- **Tujuan:** Memberikan dialog konfirmasi pemilihan karakter saat pemain menekan tombol aksi bawah sebelum berpindah ke layar orientasi.
- **Rincian:**
  - Tambahkan state `showInitialConfirmModal` di `CharacterSelectScreen.tsx`.
  - Desain pop-up binder memo dengan info:
    - Nama Karakter & Ilustrasi Mini (`sprite` / `splash`).
    - Program Studi & Fakultas.
    - Beban Total SKS.
    - Indikator Sesi Pelatihan (jika sedang aktif).
  - Tombol aksi:
    - `Batal / Pilih Mahasiswa Lain` (menutup modal).
    - `Buka Berkas Orientasi Mahasiswa` (memanggil prop callback `onProceedToBriefing(charId)`).
- **Kriteria Verifikasi:**
  - Pop-up muncul dengan mulus (`AnimatePresence`).
  - File `CharacterSelectScreen.tsx` tetap di bawah batas 750 baris.

---

### Task 3: Pembuatan Layar Orientasi & Briefing (`CharacterBriefingScreen.tsx`)
- **Tujuan:** Membuat layar panggung 16:9 mandiri (`PG-02B`) bergaya student notebook binder dengan 3 tab navigasi.
- **Rincian:**
  - Header: Tombol kembali, badge `PG-02B`, nama mahasiswa & program studi, SKS.
  - Latar panggung: `CrystalBackdrop` sesuai ilustrasi kampus karakter.
  - 3 Tab Navigasi Horizontal:
    1. **Tab 1: Profil & Mekanik Skill Awam** (Lore mendalam, traits positif & negatif, panduan skill ramah awam, tips praktis mahasiswa).
    2. **Tab 2: Jadwal & Matkul Aktif/Pasif** (Mata kuliah aktif vs pasif, jadwal perkuliahan per babak & cycle).
    3. **Tab 3: Peta Tugas & Alur Prasyarat** (Tugas pasti muncul, timeline tugas reguler, bagan prasyarat alur berantai untuk Mahika CHR-08 & Rasheed CHR-10, syarat tugas akhir).
  - Bottom Action Dock:
    - Tombol `[← Kembali ke Pemilihan Karakter]`.
    - Tombol `[Mulai Semester Sekarang →]`.
  - Pop-up Konfirmasi Cepat:
    - Quick alert sheet dialog: *"Yakin ingin memulai semester sebagai [Nama Karakter]?"*
    - Tombol `Batal / Periksa Lagi` dan `Mulai Semester`.
    - Saat dikonfirmasi: memanggil `onConfirmStart(characterId)`.
- **Kriteria Verifikasi:**
  - Bebas dari web layout scrollable; semua tab terstruktur rapi di stage 1920×1080 dengan scroll internal memo.
  - File tetap di bawah 750 baris.

---

### Task 4: Integrasi Alur Navigasi di `App.tsx`
- **Tujuan:** Menghubungkan transisi layar Pre-Run antara `CharacterSelectScreen` dan `CharacterBriefingScreen`.
- **Rincian:**
  - Tambahkan state lokal di `App.tsx`:
    - `isCharBriefing: boolean`
    - `briefingCharId: CharacterId | null`
  - Perbarui fungsi `getScreenKey()` di `App.tsx` untuk mengenali `screenKey === 'char_briefing'`.
  - Pasang callback:
    - Dari `CharacterSelectScreen`: `onProceedToBriefing={(charId) => { setBriefingCharId(charId); setIsCharBriefing(true); setIsCharSelect(false); }}`.
    - Dari `CharacterBriefingScreen`:
      - `onBack={() => { setIsCharBriefing(false); setIsCharSelect(true); }}`.
      - `onConfirmStart={(charId) => { setIsCharBriefing(false); initRun(charId); }}`.
- **Kriteria Verifikasi:**
  - Alur pergantian layar berjalan mulus dengan animasi transisi `screenTransitionVariants`.
  - Navigasi kembali mempertahankan seleksi karakter terakhir.

---

### Task 5: Audit Kualitas, TypeScript & Vitest
- **Tujuan:** Memastikan tidak ada regresi dan seluruh aturan konstitusi terpenuhi.
- **Rincian:**
  - Jalankan `npx tsc --noEmit`.
  - Jalankan `npx vitest run`.
  - Pastikan tidak ada file codingan melebihi 750 baris.
  - Pastikan tidak ada istilah gamer teknis atau aljabar di teks awam UI.
