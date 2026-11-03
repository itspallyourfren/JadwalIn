# SPEC & ARCHITECTURE: Variasi Tingkat Kesulitan Sudoku Debugger (CHR-10 Rasheed)

## 1. Konteks & Masalah (Problem Statement)
Berdasarkan hasil *manual playtesting*, papan **Sudoku 6×6 dengan sub-grid 2×3** saat ini memiliki peluang sel kosong sebesar ~45% (sekitar 14–17 angka bolong acak). Bagi audiens umum dan mahasiswi/mahasiswa non-gamer, menyelesaikan 15+ angka bolong di tengah sesi gameplay dirasa terlalu berat, memakan waktu terlalu lama, dan berpotensi memutus ritme narasi simulasi kuliah.

User menginginkan **variasi tingkat kesulitan**:
- **Tingkat Paling Enteng / Ringan**: Hanya **2–3 angka kosong** ("cuma bolong 2–3 angka, langsung ketebak"), sangat cepat diselesaikan (5–15 detik), ramah pemula non-gamer.
- **Tingkat Sedang**: Kerusakan moderat (5–7 angka kosong), membutuhkan sedikit deduksi 1 baris/kolom.
- **Tingkat Berat / Kritis**: Kerusakan besar akibat memacu AI hingga *Drift Risk* ekstrem (10–12 angka kosong), dengan kuota 3 token bantuan debugger (*Debugger Hints*).

---

## 2. Arsitektur Komponen & Alur Data

```mermaid
flowchart TD
    A["Korsleting AI Terjadi (Catastrophic Crash)"] --> B{"Evaluasi Tingkat Kerusakan\n(Berdasarkan aiDriftRisk & Jumlah Crash)"}
    B -->|"Drift < 60% atau Crash Pertama"| C["Tingkat 1: RINGAN\n(2 - 3 Sel Kosong · Deduksi Langsung)"]
    B -->|"60% <= Drift < 90%"| D["Tingkat 2: SEDANG\n(5 - 7 Sel Kosong · Deduksi 1 Langkah)"]
    B -->|"Drift >= 90%"| E["Tingkat 3: BERAT\n(10 - 12 Sel Kosong · Kernel Panic)"]
    
    C --> F["SudokuDebugModal.tsx"]
    D --> F
    E --> F
    
    F --> G["Visual Graph Paper + Indikator Level + 3 Token Bantuan"]
    G --> H["Pemain Mengisi Angka (1-6)"]
    H --> I["Validasi Grid (validateSudoku6x6)"]
    I -->|"Valid"| J["Kompilasi Berhasil -> resolveSudokuDebug(true)"]
    I -->|"Invalid"| K["Tampilkan Pesan Bantuan Ramah Awam"]
```

---

## 3. Spesifikasi Teknis Mesin Sudoku (`src/engine/expertMechanics.ts`)

### 3.1. Definisi Tipe Kesulitan
```typescript
export type SudokuDifficulty = 'RINGAN' | 'SEDANG' | 'BERAT'

export interface SudokuConfig {
  difficulty: SudokuDifficulty
  blankCount: number
  label: string
  description: string
  badgeColor: string
}
```

### 3.2. Spesifikasi Tingkat Kesulitan
| Tingkat | Kriteria Muncul | Jumlah Angka Kosong | Estimasi Waktu Selesai | Karakteristik Pola Kosong |
| :--- | :--- | :---: | :---: | :--- |
| **`RINGAN`** *(Diagnostik Cepat)* | Crash ke-1 dalam run ATAU `aiDriftRisk < 60%` | **2 – 3 angka** | **5 – 15 detik** | Maksimal 1 angka kosong per baris & kolom. Pemain cukup melihat angka 1–6 yang belum ada di baris tersebut. |
| **`SEDANG`** *(Kalibrasi Memori)* | Crash berulang dengan `60% <= aiDriftRisk < 90%` | **5 – 7 angka** | **20 – 40 detik** | Tersebar merata, minimal 3 subgrid memiliki angka lengkap sebagai jangkar. |
| **`BERAT`** *(Rekonstruksi Kernel)* | Crash ekstrem dengan `aiDriftRisk >= 90%` | **10 – 12 angka** | **1 – 2 menit** *(atau pakai 3 hint)* | Tantangan logika deduktif, didukung penuh oleh 3 token bantuan instan. |

### 3.3. Algoritma Pembentukan Pola Kosong (Guaranteed Solvability)
Pada tingkat `RINGAN`, algoritma generator:
1. Memilih $N \in \{2, 3\}$ sel acak yang berada pada **baris dan kolom yang berbeda**.
2. Memastikan setiap sel yang dikosongkan memiliki 5 angka lain yang sudah terisi di baris atau kolomnya, sehingga pemain **hanya perlu mengisi 1 angka yang hilang** tanpa perlu menganalisis subgrid yang rumit.
3. Ini menjamin pengalaman bermain yang instan, memuaskan, dan anti-frustrasi bagi pemain non-gamer.

---

## 4. Peningkatan UI / UX (`SudokuDebugModal.tsx`)

1. **Badge Status Diagnostik Ramah Awam**:
   - `RINGAN`: `🟢 DIAGNOSTIK RINGAN · DESINKRONISASI MEMORI (2-3 KODE KOSONG)`
   - `SEDANG`: `🟡 DIAGNOSTIK MODERAT · OVERFLOW BUFFER (6 KODE KOSONG)`
   - `BERAT`: `🔴 DIAGNOSTIK KRITIS · KERUSAKAN KERNEL BOBOT AI (10 KODE KOSONG)`
2. **Highlight Baris & Kolom Aktif (Visual Guide)**:
   - Saat pemain mengklik satu sel kosong, baris dan kolom yang bersangkutan diberi highlight lembut solid (`#F5EDE0`), sehingga angka yang sudah terisi (misal: 1, 2, 4, 5, 6) langsung terlihat jelas, dan angka yang hilang (misal: 3) langsung terbaca tanpa menghitung manual.
3. **Penyempurnaan Bahasa & Copywriting**:
   - Menghilangkan frasa teknis membingungkan ("Kernel Panic", "Matrix Subgrid 2x3").
   - Menggunakan panduan ramah mahasiswa: *"Isi angka 1 sampai 6 yang belum ada di baris atau kolom ini."*
4. **Token Bantuan Debugger (3x Gratis)**:
   - Tetap tersedia 3 token bantuan yang langsung mengisi 1 angka jawaban benar saat diklik.

---

## 5. Rencana Pelaksanaan Bertahap (Atomic Tasks)

### Tahap 1: Engine Enhancement (`src/engine/expertMechanics.ts`)
- Tambahkan parameter `difficulty?: SudokuDifficulty` pada `generateSudoku6x6`.
- Implementasikan pembagian kuota angka kosong:
  - `RINGAN`: 2–3 sel (garansi baris/kolom unik).
  - `SEDANG`: 5–7 sel.
  - `BERAT`: 10–12 sel.
- Pertahankan fungsi `validateSudoku6x6` dan `getSudokuHint` (kompatibel penuh).
- Pastikan file tidak melebihi 750 baris.

### Tahap 2: Pengujian Unit Vitest (`src/engine/expertMechanics.test.ts`)
- Uji generator untuk mode `RINGAN` (memastikan jumlah sel kosong persis 2–3).
- Uji generator untuk mode `SEDANG` (5–7) dan `BERAT` (10–12).
- Uji determinisme seed acak.

### Tahap 3: Integrasi UI Modal (`src/components/SudokuDebugModal.tsx`)
- Hubungkan modal dengan tingkat `aiDriftRisk` dari `run`.
- Tambahkan badge tingkat kesulitan dan highlight baris/kolom aktif.
- Perjelas instruksi dan copywriting ramah mahasiswa.

### Tahap 4: Verifikasi & Benchmark Ulang
- Jalankan seluruh 39 test suite (595 tests).
- Uji build produksi `tsc -b && vite build`.
- Jalankan simulasi cepat headless untuk memverifikasi transisi state perbaikan.
