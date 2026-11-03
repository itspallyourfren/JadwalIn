# Spesifikasi Teknis: Pembatasan 12 Kelompok & Penguncian Karakter Sesi Pelatihan

**Versi Dokumen:** 1.0.0  
**Peran Arsitek:** The Principal Software Architect (/architect)  
**Tujuan:** Menjamin integritas eksperimental intervensi psikologis prokrastinasi akademik (UAS Praktikum) dengan membatasi jumlah kelompok maksimal 12 dan mengunci pemilihan 1 karakter per kelompok secara permanen sepanjang Run 1 dan Run 2.  
**Referensi Terkait:** `docs/BLUEPRINT_PELATIHAN_UAS.md`, `docs/PRD_TRAINING_MAPS15.md`, `.agents/rules/01-architecture.md`, `.agents/rules/02-naming-glossary.md`.

---

## 1. Latar Belakang & Analisis Masalah

### 1.1 Kondisi Saat Ini (*Current State*)
Pada implementasi sebelumnya:
1. **Validasi Kelompok Longgar (1–99):** Kode aktivasi `JI-<KEL>-<RUN>` menerima nomor kelompok hingga `99`. Hal ini berisiko jika peserta salah ketik (misal `JI-13-1` atau `JI-99-1`) dan datanya tercatat di luar 12 kelompok resmi.
2. **Penguncian Sebatas Karakter Expert (CHR-07 s.d. CHR-12):** Saat mode pelatihan aktif, sistem hanya menyembunyikan 6 karakter expert. Namun, peserta tetap bebas mengklik dan berpindah-pindah di antara 6 karakter reguler (CHR-01 s.d. CHR-06).
3. **Celah Ganti Karakter Antar-Run:** Peserta dapat memainkan Raden di Run 1, lalu mengganti ke Fabian di Run 2. Ini merusak validitas penelitian *pre-post intervention* (MAPS-15) karena perbedaan mata kuliah, starting stats, dan efek trait antar karakter.
4. **Celah Pembatalan Sesi:** Terdapat tombol `X` (Clear Session) yang dapat diklik peserta untuk keluar dari mode pelatihan dan mengakses sembarang karakter.

### 1.2 Tujuan Desain Baru (*Target State*)
1. **Hard Limit 12 Kelompok:** Hanya menerima kode dengan nomor kelompok `01` sampai `12`.
2. **One-Time Selection & Sticky Lock ("Ngunci"):** Begitu kode dimasukkan, kelompok memilih 1 karakter. Sekali dikonfirmasi, karakter tersebut **TERKUNCI SECARA PERSISTEN** untuk kelompok tersebut.
3. **Immutability di Run 2:** Saat masuk Run 2 (`JI-XX-2`), layar langsung terkunci pada karakter Run 1 tanpa opsi memilih karakter lain.
4. **Anti-Tamper & Kiosk Stability:** Mencegah peserta gonta-ganti karakter, keluar sesi, atau mengganggu jalannya pelatihan kelas 90 menit.
5. **Facilitator Emergency Override:** Menyediakan jalur darurat terproteksi bagi fasilitator jika terjadi kesalahan manusia (human-error) di lapangan.

---

## 2. Alur Pengalaman Pengguna (User Journey & State Machine)

```mermaid
stateDiagram-v2
    [*] --> InputCode: Buka Layar Karakter (PG-02)
    InputCode --> ValidasiFormat: Masukkan JI-XX-Y
    
    state ValidasiFormat {
        [*] --> CekRentang
        CekRentang --> Ditolak: Kelompok < 1 atau > 12
        CekRentang --> Diterima: Kelompok 01 s.d. 12 & Run 1/2
    }
    
    Ditolak --> InputCode: Tampilkan Pesan Error (Maks. Kelompok 12)
    Diterima --> CekKunciKelompok: Cek groupCharacterLocks[XX]
    
    state CekKunciKelompok {
        [*] --> EvaluasiStatus
        EvaluasiStatus --> StatusBelumTerkunci: Belum Ada Kunci (Run 1 Baru)
        EvaluasiStatus --> StatusTerkunci: Sudah Pernah Mengunci (Run 1 Resume / Run 2)
    }
    
    state StatusBelumTerkunci {
        PilihDariReguler: Tampilkan 6 Karakter Reguler (CHR-01..06)
        PilihDariReguler --> ModalKonfirmasiKunci: Klik 'KUNCI KARAKTER & MASUK'
        ModalKonfirmasiKunci --> SimpanKunci: Konfirmasi 'Ya, Kunci Karakter'
        ModalKonfirmasiKunci --> PilihDariReguler: Batal
    }
    
    SimpanKunci --> MulaiRun1: groupCharacterLocks[XX] = CharId
    
    state StatusTerkunci {
        AutoSelect: Otomatis Pilih Karakter Terkunci
        DisableOthers: Disable 11 Karakter Lain (Badge Gembok)
        DirectCTA: Tombol 'MULAI RUN #X (Nama Karakter)'
    }
    
    DirectCTA --> MulaiRunAktif: Langsung Masuk Gameplay
```

---

## 3. Spesifikasi Teknis per Lapisan Arsitektur

### 3.1 Layer Pure Engine (`src/engine/trainingCode.ts`)

#### A. Konstanta & Rentang Kelompok
- `TRAINING_MIN_GROUP = 1`
- `TRAINING_MAX_GROUPS = 12`

#### B. Perbaikan `parseTrainingActivationCode`
```ts
export type TrainingCodeValidationResult = 
  | { success: true; session: TrainingSessionState }
  | { success: false; reason: 'EMPTY' | 'MALFORMED' | 'GROUP_OUT_OF_RANGE' | 'INVALID_RUN' }

export const validateTrainingActivationCode = (rawInput: string): TrainingCodeValidationResult
```
- Menolak nomor kelompok di luar rentang `1..12`.
- Kode seperti `JI-13-1`, `JI-00-1`, `JI-99-1` menghasilkan alasan `GROUP_OUT_OF_RANGE`.
- Fungsi `parseTrainingActivationCode` yang ada tetap dipertahankan untuk kompatibilitas mundur (mengembalikan `TrainingSessionState | null`), namun hanya me-return objek jika `groupNum >= 1 && groupNum <= 12`.

#### C. Helper Verifikasi Kunci Karakter
```ts
export const getLockedCharacterForGroup = (
  groupCode: string,
  locks: Record<string, CharacterId>,
  archive?: Record<string, TrainingRunBackup>
): CharacterId | null
```
- Mencari `characterId` dari `locks[groupCode]` terlebih dahulu.
- Fallback mencari dari `archive[groupCode]?.characterId` jika tersedia.

---

### 3.2 Layer State Management (`src/store/useGameStore.ts`)

#### A. State Baru
```ts
export type GameStoreState = {
  // ...state yang sudah ada...
  groupCharacterLocks: Record<string, CharacterId> // Persist: groupCode ('01'..'12') -> CharacterId
}
```

#### B. Actions Baru
```ts
export type GameActions = {
  // ...action yang sudah ada...
  lockGroupCharacter: (groupCode: string, characterId: CharacterId) => void
  unlockGroupCharacterByFacilitator: (groupCode: string) => void
}
```

#### C. Integrasi Alur Run & Backup
1. **Saat Selesai Run 1 (`resolveFinalRun`)**:
   - `trainingArchive[groupCode]` menyimpan `characterId`.
   - `groupCharacterLocks[groupCode]` dipastikan bernilai `characterId`.
2. **Saat Transisi ke Menu Utama (`quitToMainMenu`)**:
   - `activeTrainingSession` otomatis disiapkan ke `JI-<groupCode>-2`.
3. **Saat Restore Backup Run 1 (`restoreRun1Backup`)**:
   - Nilai `backup.characterId` otomatis dimasukkan ke `groupCharacterLocks[backup.groupCode] = backup.characterId`.

---

### 3.3 Layer Antarmuka Pengguna (`src/screens/CharacterSelectScreen.tsx`)

#### A. State & Deteksi Kunci
- Mengambil `groupCharacterLocks = useGameStore(s => s.groupCharacterLocks ?? {})`.
- Mendeteksi apakah kelompok aktif sudah memiliki karakter terkunci:
  `const lockedCharId = activeSession ? groupCharacterLocks[activeSession.groupCode] ?? trainingArchive?.[activeSession.groupCode]?.characterId : null`.

#### B. Kondisi Terkunci (*Locked State UI*)
Jika `lockedCharId` ditemukan:
1. `selectedIdx` diarahkan langsung ke karakter yang cocok dengan `lockedCharId`.
2. Seluruh karakter lain ditampilkan dengan visual:
   - Opacity `35%`, grayscale halus.
   - Badge gembok solid: `TERKUNCI (SESI PELATIHAN KEL. XX)`.
   - Pointer events dinonaktifkan (tidak bisa diklik).
3. Tab filter `SEMUA / REGULER / MAHIR` disembunyikan.
4. Header box pelatihan menampilkan:
   - Indikator hijau solid: `KEL. XX · KARAKTER TERKUNCI: [NAMA]`.
5. Tombol `X` (Clear Session) disembunyikan untuk peserta. Tombol hanya diganti dengan ikon gembok kecil.
6. Tombol CTA Bawah:
   - Run 1: **"MULAI RUN #1 ([NAMA KARAKTER]) ▶"**
   - Run 2: **"MULAI RUN #2 ([NAMA KARAKTER]) ▶"**

#### C. Kondisi Belum Terkunci (*Unlocked State UI*)
Jika `lockedCharId === null` dan `isTrainingActive === true`:
1. Hanya 6 Karakter Reguler (`CHR-01` s.d. `CHR-06`) yang dapat dipilih.
2. Karakter Mahir (`CHR-07` s.d. `CHR-12`) disembunyikan/dikunci.
3. Tombol CTA Bawah berlabel:
   - **"KUNCI KARAKTER & MASUK SEMESTER ▶"**
4. Mengklik CTA memunculkan **Modal Konfirmasi Penguncian Karakter**:
   - Judul: *"Kunci Karakter untuk Kelompok XX"*
   - Deskripsi: *"Karakter [Nama] akan dikunci sepanjang pelatihan (Run 1 & Run 2). Demi validitas pelatihan dan kelancaran simulasi, pilihan ini tidak dapat diubah lagi."*
   - Tombol Aksi: `[ Batal & Pilih Ulang ]` dan `[ Kunci & Masuk Semester ]`.

#### D. Fasilitator Emergency Override (Safety Valve)
- Untuk mencegah kepanikan jika peserta salah klik sebelum memulai:
  - Fasilitator dapat mengklik tahan (long-press 3 detik) pada badge sesi pelatihan atau mengklik 3x judul PG-02.
  - Muncul prompt sandi darurat: masukkan `FASIL12` (atau tombol konfirmasi sederhana di lingkungan kelas).
  - Kunci terlepas (`unlockGroupCharacterByFacilitator`), memungkinkan pemilihan ulang karakter.

---

## 4. Analisis Risiko & Mitigasi (Doubt-Driven Development / Pre-Mortem)

| Potensi Masalah | Probabilitas | Dampak | Mitigasi Arsitektur |
|---|---|---|---|
| Peserta iseng mencoba kelompok di luar 12 (mis. JI-13-1) | Sedang | Rendah | Validasi ketat `1..12` di engine dengan pesan error spesifik: *"Pelatihan ini dibatasi untuk Kelompok 01 sampai 12"*. |
| Peserta menekan tombol 'X' untuk kabur ke karakter expert | Tinggi | Kritis | Sembunyikan tombol 'X' saat mode pelatihan aktif; tombol pembatalan hanya dapat diakses melalui mekanisme fasilitator. |
| Kelompok mengganti laptop di jeda antar-run (Run 2) | Sedang | Kritis | Kode backup `JI-R1` sudah menyertakan `characterId`. Begitu kode ditempel di laptop baru, `restoreRun1Backup` otomatis mengunci karakter Run 2 ke karakter yang sama. |
| Peserta salah mengunci karakter saat persiapan | Rendah | Sedang | Ada modal konfirmasi 2 langkah (dialog) sebelum penguncian efektif, serta *Facilitator Override* via long-press/master PIN. |
| Pelanggaran batas 750 baris di `CharacterSelectScreen.tsx` | Tinggi | Tinggi | Pisahkan modal konfirmasi ke sub-komponen terisolasi atau helper modal agar `CharacterSelectScreen.tsx` tetap di bawah 700 baris. |

---

## 5. Architecture Decision Records (ADR)

- **ADR-01: Batas Kelompok Terkunci 1–12**
  - *Keputusan:* Mengubah batas validasi dari 1–99 menjadi 1–12.
  - *Alasan:* Sesuai kapasitas kelas UAS Praktikum (12 kelompok). Mencegah data telemetry terdistribusi ke kelompok hantu/salah input.
- **ADR-02: Sticky Lock per Group Code**
  - *Keputusan:* Menggunakan map `groupCharacterLocks: Record<string, CharacterId>` yang tersimpan di store persist `jadwalin-run`.
  - *Alasan:* Menjamin bahwa sekali Kelompok XX memilih karakter di perangkat tersebut, pilihan tersebut terkunci untuk Run 1 dan Run 2.
- **ADR-03: Konfirmasi 2 Langkah Sebelum Kunci**
  - *Keputusan:* Tidak mengunci hanya dengan mengklik kartu, tetapi saat menekan tombol eksekusi dengan konfirmasi modal.
  - *Alasan:* Memberikan ruang 2–3 menit bagi anggota tim untuk mendiskusikan stat dan trait karakter di layar sebelum mengunci keputusan.
