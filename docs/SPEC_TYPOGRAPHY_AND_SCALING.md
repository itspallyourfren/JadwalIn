# Technical Specification: In-Game Typography Uplift & Component Upscaling

**Dokumen:** `docs/SPEC_TYPOGRAPHY_AND_SCALING.md`  
**Peran:** Principal Software Architect (`/architect`) & Lead UI/UX Designer (`/designer`)  
**Status:** Architecture Proposal & Design Blueprint (Menunggu Persetujuan User)  
**Versi:** 1.0.0  
**Target Stage:** Fixed 16:9 Letterbox (1920×1080 px, scaled down to 0.67x–0.8x on standard laptops)  
**Standar Tipografi:** Single Font `Plus Jakarta Sans` (Konstitusi Proyek 03-game-ui.md)  
**Batas File:** Hard ceiling 750 baris per file TypeScript/TSX  

---

## 1. Analisis Akar Masalah (Root Cause Analysis)

### 1.1 Penyebab Utama Keluhan "Teks In-Game Sangat Kecil"
Game `Jadwal-In!` di-render pada resolusi kanonik panggung **1920×1080 px** di dalam `#game-stage`, kemudian di-scale oleh `StageContainer.tsx` menggunakan CSS `transform: scale(viewport.scale)`.
Pada layar laptop mahasiswa umumnya (layar 14"–15.6" Full HD dengan scaling Windows 125%–150%, atau resolusi 1366×768 / 1280×720):
- Faktor skala panggung berkisar antara **`0.667x` hingga `0.80x`**.
- Audit audit codebase mendeteksi **301 kemunculan teks mikro** (`text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]`) dan **491 kemunculan `text-xs` (12px)**.
- Ketika di-scale oleh `0.67x`:
  - `text-[8px]` $\rightarrow$ **5.3 px** (tidak terbaca).
  - `text-[9px]` $\rightarrow$ **6.0 px** (hampir tidak terbaca).
  - `text-[10px]` $\rightarrow$ **6.7 px** (sangat kecil & melelahkan mata).
  - `text-[11px]` $\rightarrow$ **7.3 px** (sulit dibaca).
  - `text-xs` (12px) $\rightarrow$ **8.0 px** (batas kritis terbawah).

### 1.2 Batasan Tata Letak & Tantangan Whitespace
Sebagaimana dicatat oleh user: *"komponen nya sebenarnya cukup, dan sudah sedikit whitespace, namun untuk ukuran font, teks, itu sangat kecil... komponen juga boleh di upscale kalau memang dibutuhkan"*.
Karena ruang panggung sudah terisi dengan baik, kita **tidak bisa sekadar membesarkan ukuran teks secara membabi-buta** tanpa menyesuaikan bounding box komponen, padding, flex wrap, dan truncation. Teks yang membesar tanpa rekayasa komponen akan mengakibatkan pemotongan teks (*text clipping*), tumpang tindih (*overlap*), atau tombol meluap keluar batas 1080p.

---

## 2. Arsitektur Hirarki Tipografi Baru (Standardized Typography Scale)

Kami menetapkan **5 Tingkat Hirarki Tipografi Kanonik** untuk menggantikan seluruh font mikro di game. **Batas lantai absolut (floor) di 1920×1080 ditetapkan sebesar 12px font-extrabold/black**, sehingga saat di-scale `0.67x` sekalipun, teks tetap memiliki rendering riil $\ge 8.0\text{–}9.0\text{ px}$ dengan kontras tinggi.

| Tingkat | Kelas Baru Tailwind | Ukuran Kanonik | Bobot Font | Penggunaan | Contoh Elemen |
|---|---|---|---|---|---|
| **Tier 0 (Floor)** | `text-xs` | **12px** | `font-extrabold` / `font-black` (`tracking-wider`) | Lencana mikro, chip kategori, badge deadline, tag slot, status turns | ACC, AI, [01], Sisa 4b, ACC Approved |
| **Tier 1 (Caption)** | `text-sm` | **14px** | `font-bold` / `font-semibold` | Subtitle komponen, deskripsi sekunder, metadata matkul, angka kuota, label tombol | "2/2 Kuota", "Etika Pers • 3 SKS", "Pilih aksi dulu" |
| **Tier 2 (Body)** | `text-base` | **16px** | `font-medium` / `font-bold` (`leading-relaxed`) | Teks bacaan utama, dialog Anna, deskripsi efek kartu, catatan tugas, poin refleksi | Dialog Anna, Efek Kartu Pomodoro, Narasi Event |
| **Tier 3 (Subheader)** | `text-lg` / `text-xl` | **18px / 20px** | `font-black` (`leading-tight`) | Judul tugas di meja, judul kartu, tombol aksi hero, nama modul | Judul Tugas Kuliah, "MULAI SEMESTER BARU", Nama Matkul |
| **Tier 4 (Hero/Header)** | `text-2xl` / `text-3xl` | **24px / 30px** | `font-black` (`tracking-tight`) | Nama Karakter, Header Layar, Poin Vitalitas, Angka Skor/IPK | "Raden Mas", "4.00", "LACI TUGAS & LEMBAR AKADEMIK" |

---

## 3. Matriks Rekayasa Komponen & Upscaling per Layar

### 3.1 Layar 1: HUD & Meja Belajar Gameplay (`GameplayScreen.tsx`, `GameplayTopBar.tsx`, `StatGauge.tsx`, `ConditionTray.tsx`)
- **Papan Atas (GameplayTopBar)**:
  - Avatar karakter di-upscale dari `w-13 h-13` (52px) $\rightarrow$ `w-16 h-16` (64px).
  - Nama karakter: `text-lg` (18px) $\rightarrow$ `text-xl` (20px font-black).
  - Subtitle jurusan/chapter: `text-sm` (14px) $\rightarrow$ `text-base` (16px font-bold).
  - Tinggi panel kaca kiri di-upscale dari `h-18` (72px) $\rightarrow$ `h-22` (88px).
- **Gauge Vitalitas (`StatGauge.tsx`)**:
  - Lebar per gauge di-upscale dari `w-36` (144px) $\rightarrow$ `w-42` (168px). Total cluster bertambah ~96px, namun ruang kosong tengah meja (~800px) masih sangat lapang.
  - Label stat ("Energi", "Joy", "Stres", "Beban"): `text-sm` (14px) $\rightarrow$ `text-base` (16px font-black).
  - Nilai stat: `text-lg` (18px) $\rightarrow$ `text-xl` (20px font-black).
  - Indikator bahaya (*Danger Badge*): dari `text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
  - Batang bar 10-segmen: tebal di-upscale dari `h-2.5` (10px) $\rightarrow$ `h-3.5` (14px).
- **Tray Kondisi (`ConditionTray.tsx`)**:
  - Kotak ikon kondisi di-upscale dari `w-10 h-10` (40px) $\rightarrow$ `w-12 h-12` (48px).
  - Badge angka sisa babak: dari `text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
  - Popover memo deskripsi: lebar di-upscale dari `w-96` (384px) $\rightarrow$ `w-[420px]`; judul naik ke `text-base` (16px), isi naik ke `text-sm` (14px).

### 3.2 Layar 2: Laci Papan Tugas Meja Kiri (`PinnedTasksDocket.tsx`)
- **Lebar Komponen**: Di-upscale dari `w-[304px]` $\rightarrow$ `w-[352px]` (+48px / +16%).
  *Justifikasi ruang:* Di panggung 1920px, docket 304px menyisakan hampir 1600px ruang horizontal. Perluasan 48px memberikan ruang bernapas yang cukup tanpa mengganggu kipas kartu di tengah.
- **Tinggi Slot Kartu**: Dari `h-[84px] / h-[92px]` $\rightarrow$ `h-[100px] / h-[108px]`.
- **Judul Tugas**: Dari `text-sm` (14px) $\rightarrow$ `text-base` (16px font-black).
- **Label Sticky Atas**: Dari `text-[9px]` $\rightarrow$ `text-xs` (12px font-black).
- **Badge Triase & AI**: Dari `text-[9px] / text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
- **Tenggat Waktu**: Dari `text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
- **Poin Pemahaman & Progres**: Dari `text-[11px]` $\rightarrow$ `text-xs` (12px) / `text-sm` (14px font-black).
- **Tab Kumpul Tugas (Index Bookmark Clip)**: Dari `text-[8px] / text-[10px]` $\rightarrow$ `text-xs / text-sm` (14px font-black).

### 3.3 Layar 3: Kontrol Aksi Bawah (`GameplayBottomControls.tsx`)
- **Tombol Hero Eksekusi (Tengah)**:
  - Dimensi di-upscale dari `w-96 h-18` (384×72px) $\rightarrow$ `w-[420px] h-21` (420×84px).
  - Label atas ("AKSI TERPILIH"): `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-black).
  - Teks nama aksi: `text-lg` (18px) $\rightarrow$ `text-xl` (20px font-black).
- **Tombol Bulat Kocok Ulang (Cari Ide) & Rehat (Istirahat)**:
  - Diameter di-upscale dari `w-18 h-18` (72px) $\rightarrow$ `w-21 h-21` (84px).
  - Ikon membesar dari 26px $\rightarrow$ 30px.
  - Teks label ("Cari Ide", "Istirahat"): `text-sm` (14px) $\rightarrow$ `text-base` (16px font-black).
  - Teks kuota ("2/2 Kuota"): `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-extrabold).
- **Hint Panduan Bawah**: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-bold).

### 3.4 Layar 4: Kartu Inspector Meja Belajar (`CardInspectorPanel.tsx`)
- **Lebar Panel**: Di-upscale dari `w-[540px]` $\rightarrow$ `w-[580px]`.
- **Judul Kartu**: `text-2xl` (24px) $\rightarrow$ `text-2xl` (26px font-black).
- **Badge Tingkat / Tier**: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-black).
- **Label Vital (Energi, Joy, Stres)**: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-black).
- **Angka Vital**: `text-xl` (20px) $\rightarrow$ `text-2xl` (24px font-black).
- **Poin Output (Pemahaman & Progres)**: Label naik ke `text-base` (16px), angka naik ke `text-xl` (20px).
- **Kotak Efek Khusus**: Teks efek naik dari `text-sm` (14px) $\rightarrow$ `text-base` (16px leading-relaxed).

### 3.5 Layar 5: Laci Akademik / Dossier Drawer (`AcademicSidebar.tsx`, `TaskSidebarItem.tsx`)
- **Lebar Drawer**: Di-upscale dari `w-[760px]` $\rightarrow$ `w-[820px]` (+60px ruang horizontal).
- **Header**: Judul naik dari `text-xl` $\rightarrow$ `text-2xl`, identitas mahasiswa naik dari `text-xs` $\rightarrow$ `text-sm`.
- **Kartu Mata Kuliah (Grid 2 Kolom)**:
  - Nama matkul: `text-base` (16px) $\rightarrow$ `text-lg` (18px font-black).
  - Chip SKS & kuota tugas: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-bold).
  - Cap Nilai KHS: ukuran stempel `w-10 h-10` $\rightarrow$ `w-12 h-12`, font nilai `text-base` $\rightarrow$ `text-lg` (18px font-black).
- **Item Tugas (`TaskSidebarItem.tsx`)**:
  - Nama tugas: `text-base` (16px) $\rightarrow$ `text-lg` (18px font-black).
  - Tag (Skala, AI, ACC, Deadline): dari `text-[9px] / text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
  - Progres & Pemahaman: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-extrabold).
  - Tombol aksi (Pin, Kumpul, Kumpul Nekat): `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-black).

### 3.6 Layar 6: Pemilihan Karakter (`CharacterSelectScreen.tsx`)
- **Grid Kartu Mahasiswa (Kiri)**:
  - Tinggi kartu di-upscale dari `h-[262px]` $\rightarrow$ `h-[280px]`.
  - Nama mahasiswa: `text-sm` (14px) $\rightarrow$ `text-base` (16px font-black).
  - Jurusan: `text-[11px]` $\rightarrow$ `text-xs` (12px font-bold).
  - Chip ID & Kunci Kelompok: `text-[9px]` $\rightarrow$ `text-xs` (12px font-black).
- **Panel Dossier Trait (Kanan Atas)**:
  - Lebar di-upscale dari `w-[350px]` $\rightarrow$ `w-[390px]`.
  - Judul Trait: `text-lg` $\rightarrow$ `text-xl` (20px font-black).
  - Kategori Trait (Positif, Negatif, Skripsi): `text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
  - Deskripsi Trait: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-bold leading-normal).
- **Podium Bawah**:
  - Tinggi di-upscale dari `h-[142px]` $\rightarrow$ `h-[156px]`.
  - Nama Mahasiswa: `text-2xl` $\rightarrow$ `text-3xl` (30px font-black).
  - Badge MBTI & SKS: `text-xs` $\rightarrow$ `text-sm` (14px font-black).
  - Bar Vitalitas: Label `text-xs` $\rightarrow$ `text-sm` (14px), angka `text-xs` $\rightarrow$ `text-sm` (14px), tinggi bar `h-3` $\rightarrow$ `h-4`.
  - Tombol Mulai: Judul `text-base` $\rightarrow$ `text-lg` (18px font-black), sublabel `text-[10px]` $\rightarrow$ `text-xs` (12px).

### 3.7 Layar 7: Menu Utama (`MainMenuScreen.tsx`)
- **Balon Komik Anna**:
  - Lebar di-upscale dari `w-[360px]` $\rightarrow$ `w-[420px]`.
  - Dialog utama: `text-sm` (14px) $\rightarrow$ `text-base` (16px font-black leading-snug).
  - Terjemahan: `text-xs` (12px) $\rightarrow$ `text-sm` (14px font-semibold).
- **Tombol Menu Planner Kanan**:
  - Tombol Master [01]: Tinggi `h-[104px]` $\rightarrow$ `h-[116px]`, judul `text-2xl` $\rightarrow$ `text-3xl` (28px font-black), subjudul `text-xs` $\rightarrow$ `text-sm` (14px), badge `text-[10px]` $\rightarrow$ `text-xs` (12px).
  - Tombol Submenu [02]–[06]: Tinggi `h-[102px]` $\rightarrow$ `h-[112px]`, judul `text-lg` $\rightarrow$ `text-xl` (20px font-black), subjudul `text-xs` $\rightarrow$ `text-sm` (14px), badge `text-[10px]` $\rightarrow$ `text-xs` (12px).

### 3.8 Layar 8: Modul Dialog, Evaluasi & Ending (`EndingScreen.tsx`, `AcademicTranscriptPanel.tsx`, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx`, Modals)
- **Transkrip KHS (`AcademicTranscriptPanel.tsx`)**:
  - Nomor Dokumen / Header: `text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
  - Tampilan IPK & Skor: Nilai IPK membesar ke `text-6xl` (60px font-black).
  - Baris Matkul: Nama matkul `text-sm` $\rightarrow$ `text-base` (16px), chip SKS `text-[11px]` $\rightarrow$ `text-xs` (12px), stempel nilai `text-base` $\rightarrow$ `text-lg` (18px).
- **Refleksi MAPS-15 & Lembar Komitmen (`MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx`)**:
  - Judul Dimensi Regulasi Diri: `text-sm` $\rightarrow$ `text-base` (16px font-black).
  - Subdeskripsi Dimensi: `text-xs` $\rightarrow$ `text-sm` (14px font-bold).
  - Badge Delta Perbandingan Run 1 vs Run 2: dari `text-[10px]` $\rightarrow$ `text-xs` (12px font-black).
  - Teks Pertanyaan Refleksi & Komitmen: `text-xs` $\rightarrow$ `text-sm` (14px font-medium leading-relaxed).
  - Input field & Textarea komitmen: font di-upscale dari `text-xs` $\rightarrow$ `text-sm` (14px).
- **Modal Event & Kuliah (`CampusEventModal.tsx`, `LectureSlot.tsx`, `CardDraftModal.tsx`)**:
  - Pills feedback stat: dari `text-[11px]` $\rightarrow$ `text-xs` (12px font-black).
  - Teks narasi dialog event: `text-sm` $\rightarrow$ `text-base` (16px leading-relaxed).
  - Tombol pilihan: judul `text-sm` $\rightarrow$ `text-base` (16px font-bold).

---

## 4. Architecture Decision Records (ADRs)

### ADR-01: Tidak Mengubah Resolusi Kanonik Panggung (Tetap 1920×1080)
- **Konteks:** Apakah kita harus mengubah resolusi kanonik panggung menjadi responsif ala web (`sm:`, `md:`, `lg:`)?
- **Keputusan:** **DITOLAK.** Tetap pertahankan stage 16:9 tetap 1920×1080 px dengan letterbox scaler.
- **Alasan:** Sesuai Konstitusi Game 03-game-ui.md dan aturan non-web-app. Mengubah layout menjadi web fluid akan merusak komposisi meja belajar RPG visual novel dan asset background 16:9. Solusi yang benar adalah menaikkan ukuran teks dan meng-upscale komponen secara terukur di dalam panggung 1920×1080.

### ADR-02: Batas Lantai Absolut 12px (Font-Black) untuk Semua Elemen Mikro
- **Konteks:** Sebelumnya ada ratusan elemen menggunakan `text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]`.
- **Keputusan:** Seluruh elemen mikro dinaikkan ke **`text-xs` (12px) dengan bobot `font-extrabold` atau `font-black`**.
- **Alasan:** Font 12px dengan bobot tebal tetap tajam dan terbaca jelas pada skala laptop 0.67x (merender sekitar 8.5px riil), sedangkan font tipis atau sub-12px menjadi blur atau kabur saat di-scale oleh canvas GPU.

### ADR-03: Perluasan Selektif Komponen Meja (Dock 304px $\rightarrow$ 352px, Drawer 760px $\rightarrow$ 820px)
- **Konteks:** Whitespace meja belajar saat ini padat di area docket kiri dan sidebar kanan, namun ada ~800px ruang bebas di tengah-atas antara topbar dan kipas kartu.
- **Keputusan:** Perluas lebar `PinnedTasksDocket` sebesar 48px (dari 304px ke 352px) dan `AcademicSidebar` sebesar 60px (dari 760px ke 820px).
- **Alasan:** Perluasan ini memanfaatkan ruang kosong panggung tanpa menggeser kartu di tangan atau tombol eksekusi bawah.

### ADR-04: Penjagaan Batas File Koding Hard Ceiling 750 Baris
- **Konteks:** `CharacterSelectScreen.tsx` saat ini 741 baris, `GameplayScreen.tsx` 737 baris, `ConditionTray.tsx` 732 baris.
- **Keputusan:** Penyesuaian kelas Tailwind dilakukan secara padat dan efisien tanpa menambah baris boilerplate baru. Jika ada file yang mendekati 745 baris, komponen internal statis diekstrak dengan rapi ke file terdedikasi di `components/`.

---

## 5. Rencana Pelaksanaan Bertahap (Vertical Slices)

1. **Slice 1 (Core HUD & Controls)**:
   - `StatGauge.tsx` & `ConditionTray.tsx`
   - `GameplayTopBar.tsx`
   - `GameplayBottomControls.tsx`
   - `CardInspectorPanel.tsx`
2. **Slice 2 (Academic Tasks & Sidebar)**:
   - `PinnedTasksDocket.tsx`
   - `AcademicSidebar.tsx` & `TaskSidebarItem.tsx`
3. **Slice 3 (Character Select & Main Menu)**:
   - `CharacterSelectScreen.tsx`
   - `MainMenuScreen.tsx`
4. **Slice 4 (Evaluation, Transcripts & Modals)**:
   - `AcademicTranscriptPanel.tsx`
   - `MapsReflectionPanel.tsx` & `MapsCommitmentPage3.tsx`
   - `LectureSlot.tsx`, `CampusEventModal.tsx`, `CardDraftModal.tsx`, `DeckThinningModal.tsx`
5. **Slice 5 (Verification & QA)**:
   - `npx tsc --noEmit` zero error
   - File length audit (< 750 baris per file TSX)
   - Uji visual pada rasio laptop 0.67x (1280×720) dan 0.8x (1536×864) untuk memastikan zero text overlap dan zero text clipping.
