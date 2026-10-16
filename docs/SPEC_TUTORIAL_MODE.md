# SPEC: Arsitektur & Spesifikasi Teknis Mode Tutorial

**Dokumen**: Technical Architecture & Implementation Spec  
**Fitur**: Mode Tutorial Interaktif Driver.js + Sandbox State + Asset Pipeline  
**Arsitektur**: Vertical Slice / Pure Engine + Component Integration  
**Status**: Approved  
**Versi**: 1.0.0  

---

## 1. Peta Komponen & Aliran Data (Architecture Diagram)

```
[MainMenuScreen (PG-01)]
    │
    ├── Klik [03] "CARA BERMAIN" (Gambar: btn_tutorial.webp awal)
    │     │
    │     ▼
    │  [Modal Pilihan Panduan (Crystal Glass Dual Card)]
    │     │
    │     ├── [Kartu Quick Guide] (Gambar: btn_quick_guide.webp / btn_continue)
    │     │     └── Buka <TutorialModal> (Panduan Teks & Pedoman Mahasiswa)
    │     │
    │     └── [Kartu Tutorial Interaktif] (Gambar: btn_tutorial_interactive.webp)
    │           └── Panggil useGameStore.startTutorialRun()
    │
    ▼
[useGameStore]
    │
    ├── Simpan currentRun ke backupRun (In-Memory)
    ├── Set currentRun = createTutorialRunState()
    └── Tandai isTutorial = true (Persist LocalStorage Di-bypass)
    │
    ▼
[GameplayScreen (PG-03)]
    │
    ├── Render HUD dengan data tutorial (Raden, Cycle 1 Pagi, Preset Deck)
    ├── Pasang data-attribute tutorial (mis. id="tutorial-vitals")
    │
    └── <TutorialController>
          │
          ├── Inisialisasi driver({ ... }) dengan tema Crystal Glass CSS
          ├── Jalankan Fase 1: UI Tour (8 Langkah Sorotan)
          ├── Jalankan Fase 2: Guided Demo 1 Cycle (Pagi -> Malam)
          │
          └── Selesai / Skip
                │
                └── Buka <TutorialCompletionModal> -> restoreBackupRun() -> Main Menu
```

---

## 2. Kontrak Data & Status State Machine

### 2.1. Penambahan State pada `useGameStore`
```ts
interface GameStore {
  // Existing state...
  currentRun: RunState | null;
  archive: ArchiveData;

  // Penambahan untuk Tutorial Sandbox:
  isTutorialMode: boolean;
  backupRun: RunState | null; // Menyimpan save aktif pemain saat masuk tutorial

  // Actions:
  startTutorialRun: () => void;
  finishTutorialRun: () => void;
  quitTutorialRun: () => void;
}
```

### 2.2. Definisi Initial State Tutorial (`createTutorialRunState`)
Sesi tutorial menggunakan data awal yang deterministik:
- **Karakter**: `CHR-01` (Raden, Ambisius)
- **Cycle**: 1, **Phase**: `'Pagi'`
- **Vitals**:
  - `energy`: 8
  - `joy`: 7
  - `stress`: 2
- **Tugas Aktif**:
  - `TSK-0101` (Rangkuman Jurnal, status: `'ACTIVE'`, progress: 0, target: 4, course: `'Komunikasi Massa'`)
  - `TSK-0102` (Presentasi Kelompok, status: `'ACTIVE'`, progress: 0, target: 8, course: `'Riset Terapan'`)
- **Deck & Hand**:
  - `hand`: `['TEK_01', 'TEK_08', 'TEK_04']` (Pomodoro, 10-Minute Method, Zeigarnik Effect)
  - `drawPile`: `['TEK_02', 'TEK_09', 'TEK_15', 'TEK_28']`
  - `discardPile`: `[]`
- **Lecture Schedule**:
  - Babak Siang memiliki jadwal kuliah ringan untuk mendemonstrasikan slot perkuliahan.

---

## 3. Integrasi & Styling Driver.js

### 3.1. Konfigurasi Driver.js
Menggunakan library `driver.js` dengan opsi:
```ts
import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';

const tutorialDriver = driver({
  animate: true,
  allowClose: false,
  overlayOpacity: 0.75,
  stagePadding: 6,
  stageRadius: 10,
  popoverClass: 'crystal-driver-popover',
  nextBtnText: 'Lanjut ▶',
  prevBtnText: '◀ Kembali',
  doneBtnText: 'Mulai Praktik! ⚡',
  onPopoverRender: (popover) => {
    // Custom audio trigger saat langkah berubah
    soundManager.playSfx('ui_open');
  }
});
```

### 3.2. Styling CSS Crystal Glass untuk Driver.js
Diatur dalam file styling khusus atau `src/index.css`:
```css
/* Custom Driver.js Crystal Glass Anime UI Theme */
.driver-popover.crystal-driver-popover {
  background: linear-gradient(135deg, rgba(16, 42, 86, 0.96) 0%, rgba(6, 22, 56, 0.98) 100%) !important;
  backdrop-filter: blur(16px) saturate(180%) !important;
  border: 1.5px solid rgba(255, 255, 255, 0.25) !important;
  border-radius: 14px !important;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255, 255, 255, 0.3) !important;
  color: #f1f5f9 !important;
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  padding: 16px 20px !important;
  max-width: 380px !important;
}

.driver-popover.crystal-driver-popover .driver-popover-title {
  font-size: 15px !important;
  font-weight: 900 !important;
  letter-spacing: 0.05em !important;
  color: var(--color-accent-amber, #f59e0b) !important;
  text-transform: uppercase !important;
}

.driver-popover.crystal-driver-popover .driver-popover-description {
  font-size: 13px !important;
  font-weight: 500 !important;
  line-height: 1.5 !important;
  color: rgba(241, 245, 249, 0.9) !important;
  margin-top: 6px !important;
}

.driver-popover.crystal-driver-popover .driver-popover-footer button {
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  font-size: 12px !important;
  font-weight: 800 !important;
  border-radius: 8px !important;
  padding: 6px 14px !important;
  transition: all 0.2s ease !important;
}

.driver-popover.crystal-driver-popover .driver-popover-next-btn,
.driver-popover.crystal-driver-popover .driver-popover-done-btn {
  background: linear-gradient(to right, #f59e0b, #d97706) !important;
  color: #020617 !important;
  border: none !important;
}

.driver-popover.crystal-driver-popover .driver-popover-prev-btn {
  background: rgba(255, 255, 255, 0.1) !important;
  color: #cbd5e1 !important;
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
}
```

---

## 4. Rincian Langkah Sorotan (8 Step Tour)

1. **Step 1: Vital Stats Bar** (`#tutorial-vitals`):
   - Judul: "Indikator Vital Mahasiswa"
   - Deskripsi: "4 kondisi utama: Energi (stamina aksi), Joy (kebahagiaan), Stres (tekanan), dan Beban Mental (akumulasi tugas aktif). Jaga agar Stres tidak mencapai 10 dan Joy tidak menyentuh 0!"
2. **Step 2: Siklus & Babak Waktu** (`#tutorial-cycle-phase`):
   - Judul: "Kalender Semester & Babak Waktu"
   - Deskripsi: "Satu semester berlangsung 16 Hari (Cycle). Tiap hari terbagi menjadi 4 babak: Pagi, Siang, Sore, dan Malam."
3. **Step 3: Tugas Aktif** (`#tutorial-active-tasks`):
   - Judul: "Daftar Tugas Perkuliahan"
   - Deskripsi: "Tugas yang harus kamu kerjakan. Tiap tugas punya target progres dan mata kuliah terkait. Klik tugas untuk menjadikannya target belajar."
4. **Step 4: Tangan Kartu Teknik** (`#tutorial-hand-cards`):
   - Judul: "Kartu Teknik Belajar"
   - Deskripsi: "Setiap babak kamu menarik 3 kartu teknik dari deck. Tiap kartu memiliki efek berbeda seperti menambah progres tugas atau menurunkan stres."
5. **Step 5: Panel Inspektur Kartu** (`#tutorial-card-inspector`):
   - Judul: "Detail Efek & Syarat Kartu"
   - Deskripsi: "Saat kartu dipilih, panel ini menunjukkan rincian biaya energi, penalti stres, dan syarat waktu pengerjaan (Pagi/Siang/Sore/Malam/Bebas)."
6. **Step 6: Aksi Cepat & Reroll** (`#tutorial-quick-actions`):
   - Judul: "Istirahat Cepat & Reroll"
   - Deskripsi: "Jika kehabisan energi atau butuh relaksasi, gunakan tombol Istirahat Cepat. Jika kartu di tangan kurang cocok, gunakan tombol Reroll (maks 2x per hari)."
7. **Step 7: Tombol Eksekusi** (`#tutorial-execute-button`):
   - Judul: "Tombol 'Kerjakan!'"
   - Deskripsi: "Setelah memilih kartu dan tugas tujuan, tekan tombol ini untuk mengeksekusi teknik dan memajukan babak waktu."
8. **Step 8: Edge Dock & Tab Akademik** (`#tutorial-edge-dock`):
   - Judul: "Terminal Samping & Shortcut [Tab]"
   - Deskripsi: "Gunakan dock kanan untuk melihat Deck Tracker dan Log Aksi. Tekan [Tab] kapan saja untuk membuka Transkrip & Nilai Kuliah."

---

## 5. Alur Praktik Demo 1 Cycle (Guided Interactive Sandbox)

Setelah tour 8 langkah selesai, sistem mengaktifkan overlay petunjuk mini (*quest objective helper*) di layar:
1. **Pagi**: "Tugas Pertama: Pilih kartu Pomodoro (`TEK_01`), pilih tugas Rangkuman Jurnal, lalu klik 'Kerjakan!'."
2. **Siang**: "Perhatikan penurunan energi. Pilih Istirahat Cepat untuk mengisi ulang energimu, atau mainkan kartu penyeimbang."
3. **Sore**: "Penyelesaian Tugas: Mainkan kartu pada Rangkuman Jurnal hingga progres mencapai 4/4 (100%) dan kumpulkan tugas!"
4. **Malam**: "Evaluasi Harian: Babak malam menutup hari pertama. Ambil istirahat malam untuk menyambut hari berikutnya."
5. **Penutup**: Tampilkan `<TutorialCompletionModal>` dengan dua tombol navigasi: "Mulai Semester Baru" (menuju Character Select) atau "Kembali ke Menu Utama".

---

## 6. Verifikasi & Safety Guardrails
- **YAGNI & Kode Ramping**: Modul tutorial disatukan dalam komponen ringkas di `src/components/TutorialGuide.tsx` dan helper store, tidak melebihi 350 baris kode.
- **Save Integrity**: `useGameStore` `persist` middleware mengecualikan state saat `isTutorialMode: true`, sehingga run aktif di `localStorage` tidak akan dimodifikasi.
- **Type Checking**: Strict TypeScript, verified with `npx tsc --noEmit`.
