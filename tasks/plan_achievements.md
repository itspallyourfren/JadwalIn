# Task Plan: Sistem Capaian Prestasi Mahasiswa (Achievement System)

**Dokumen Spesifikasi:** `docs/SPEC_ACHIEVEMENT_SYSTEM.md`  
**Master Dataset:** `docs/ACHIEVEMENT_120_JADWALIN.xlsx` & `docs/achievements_120.json`  
**Status Rencana:** SIAP IMPLEMENTASI ENGINE (Katalog 158 Capaian Telah Selesai Dirancang & Disetujui)  
**Target Rilis:** **158 Capaian Prestasi Mahasiswa** (138 Diskrit + 20 Bertingkat) untuk **100% Gameplay Completion**  
**Prinsip Desain:** Vertical Slices, TDD Red-Green (Engine First), Zero Web UI, Ponytail YAGNI.  
**Batas File:** Maksimal 1.000 baris per file codingan.  

> [!IMPORTANT]
> **Catatan Pengarah Desain**:
> Katalog master 158 capaian telah selesai dirancang secara penuh dalam file Excel [`docs/ACHIEVEMENT_120_JADWALIN.xlsx`](file:///d:/JadwalIn/docs/ACHIEVEMENT_120_JADWALIN.xlsx) dan file JSON [`docs/achievements_120.json`](file:///d:/JadwalIn/docs/achievements_120.json). Katalog ini memuat 138 capaian diskrit (mencakup 5 Fallacy, 20 kartu V2, pilihan interaktif, delayed payouts) dan 20 capaian bertingkat rasional (15m, 10m, 7m, 5m).

---

## Dependency Graph & Urutan Eksekusi

```mermaid
flowchart TD
    subgraph Slice1 [Slice 1: Data Contracts & Glossary]
        T1[1.1 Update 02-naming-glossary.md & types.ts] --> T2[1.2 Master Data 120 Capaian achievementsData.ts]
    end

    subgraph Slice2 [Slice 2: Pure Engine & TDD Vitest]
        T2 --> T3[2.1 Engine Evaluator achievement.ts]
        T3 --> T4[2.2 Vitest Suite achievement.test.ts 120 Kasus Uji]
    end

    subgraph Slice3 [Slice 3: Zustand Store Integration & Audio]
        T4 --> T5[3.1 Extensi archive di useGameStore.ts & runResolution.ts]
        T5 --> T6[3.2 Action unlock & Event Hooks di expertActionsHelper & gameActionsHelper]
        T6 --> T7[3.3 Integrasi Audio Cue soundManager achievement]
    end

    subgraph Slice4 [Slice 4: Visual Components & Polish]
        T7 --> T8[4.1 Komponen In-Game Toast AchievementToast.tsx]
        T8 --> T9[4.2 Modal Buku Piagam Mahasiswa AchievementModal.tsx]
        T9 --> T10[4.3 Entry Point di MainMenuScreen, ArchiveGalleryModal & PauseMenu]
    end

    subgraph Slice5 [Slice 5: Verifikasi Menyeluruh & Gatekeeper]
        T10 --> T11[5.1 TypeScript Compilation & Vitest Full Suite Pass]
        T11 --> T12[5.2 UI Collision & Laptop Scaling Verification 0.667x]
    end
```

---

## Rincian Irisan Vertikal (Vertical Slices)

### Slice 1: Kontrak Data & Definisi Naming (`data`)
- **Task 1.1: Pembaruan Glossary & Tipe TypeScript**
  - File target: `.agents/rules/02-naming-glossary.md`, `game/src/data/types.ts`.
  - Daftarkan `AchievementId` (`ACH_01` s.d. `ACH_31`), `AchievementCategory`, `AchievementTier`, `AchievementData`.
  - Daftarkan field pendukung `ActiveRunState` (`techniqueUsageCount`, `usedRestIds`, `peakStress`, `completedEventCount`, `survivedCodeBlue`, dll.).
  - Daftarkan fungsi kanonik engine di glossary: `evaluateRuntimeAchievements`, `evaluateRunEndAchievements`, `reconcileRetroactiveAchievements`.
  - *Kriteria Verifikasi:* `npx tsc --noEmit` bebas dari type error.

- **Task 1.2: Pembuatan Data Master 158 Capaian Mahasiswa**
  - File target: `game/src/data/achievementsData.ts`.
  - Daftarkan 158 entri capaian lengkap (138 diskrit + 20 continuous) dengan judul ramah awam, kategori, tier (Perunggu, Perak, Emas, Paripurna), deskripsi dampak nyata, petunjuk saat terkunci (*"Petunjuk: ..."*), dan nama ikon Lucide.
  - Sumber: `docs/achievements_120.json` & `docs/ACHIEVEMENT_120_JADWALIN.xlsx`.
  - *Kriteria Verifikasi:* Export bersih `ACHIEVEMENTS_DATA: AchievementData[]`.

---

### Slice 2: Logika Engine Murni & TDD Vitest (`engine`)
- **Task 2.1: Implementasi Evaluator Capaian Murni**
  - File target: `game/src/engine/achievement.ts`.
  - Evaluasi runtime:
    - Variasi teknik belajar: Pomodoro (≥5), Task Chunking (≥3), Feynman (≥3), Active Recall (≥3), Timeboxing (≥3).
    - Momen krisis: Penurunan stres (≥8 ke ≤3), The Zone aktif, 4 variasi istirahat berbeda.
    - Expert feats: Mahika selamat dari Code Blue, Rendra menang sidang The Court, Rasheed tuntaskan Sudoku, Pia sintesis ramuan.
  - Evaluasi run-end (KHS):
    - IPK 4.00 bulat terpisah dari predikat Tier S (Ending S).
    - Presensi paripurna (0 bolos).
    - Transkrip idaman (seluruh matkul minimal B+).
    - Kelulusan karakter: 1 run siapa pun, 6 karakter reguler lengkap, 1 karakter expert, 6 karakter expert lengkap, seluruh 12 karakter lengkap.
    - Sejarawan 10 Ending.
  - Evaluasi rekonsiliasi riwayat masa lalu (`reconcileRetroactiveAchievements`).
  - *Kriteria Verifikasi:* Fungsi murni tanpa efek samping, bebas dependensi React/DOM/Zustand.

- **Task 2.2: Pengujian Unit Lengkap (Vitest)**
  - File target: `game/src/engine/achievement.test.ts`.
  - Skenario pengujian untuk seluruh 31 capaian dan verifikasi deterministik.
  - *Kriteria Verifikasi:* `npm test -- src/engine/achievement.test.ts` lulus 100%.

---

### Slice 3: Integrasi State Machine Zustand (`store`)
- **Task 3.1: Ekstensi Properti `archive` pada `useGameStore.ts`**
  - Tambahkan `unlockedAchievements: AchievementId[]` dan `achievementUnlockDates?: Record<AchievementId, string>` pada `archive`.
  - Tambahkan state notifikasi sesaat: `activeAchievementToast: AchievementData | null` dan handler dismiss.
  - Setup auto-reconciliation saat store pertama kali dihidupkan (membaca `completedRuns`).
  - *Kriteria Verifikasi:* Tidak merusak struktur save persist sebelumnya (fallback `[]`).

- **Task 3.2: Integrasi Action & Event Hooks**
  - Di `useGameStore.ts`: Kaitkan runtime check pada `applyTechnique`, `applyRest`, `completeTask`, `advancePhase`.
  - Di `expertActionsHelper.ts`: Pasang flag saat Mahika Revival keluar Code Blue, Rendra Court tuntas, Rasheed Sudoku tuntas, Pia sintetis tuntas.
  - Di `runResolution.ts`: Evaluasi run-end saat semester berakhir dan gabungkan capaian baru ke arsip run.
  - Picu `soundManager.playCue('achievement')` saat ada capaian baru yang terbuka.
  - *Kriteria Verifikasi:* Capaian tersimpan permanen dan suara apresiasi berbunyi.

---

### Slice 4: Antarmuka Game Student Notebook (`components` & `screens`)
- **Task 4.1: Komponen In-Game Toast Notifikasi (`AchievementToast.tsx`)**
  - Tampilan pita binder kertas flat (`#FAF6EE`, border emas `#B45309`, piala hangat).
  - Mengambang dari sisi atas layar, durasi 4 detik atau dismiss klik.
  - Ramah sentuhan dan bebas collision dengan HUD atas.
  - *Kriteria Verifikasi:* Animasi halus Framer Motion, teks terbaca jelas di resolusi laptop.

- **Task 4.2: Modal Buku Piagam Mahasiswa (`AchievementModal.tsx`)**
  - Modal lembaran piagam kertas ukuran 1280×880 di stage kanonik 16:9.
  - Header: Counter capaian terbuka (misal *"14 / 31 Terbuka • 45%"*), progress bar tinta kayu, filter 4 kategori pilar.
  - Grid kartu piagam:
    - Terbuka: Stempel piagam warna solid, ikon Lucide, judul tebal, deskripsi dampak nyata.
    - Terkunci: Warna redup kertas antik, siluet gembok, teks petunjuk motivasi non-spoiler.
  - *Kriteria Verifikasi:* Zero glassmorphism/blur, single font Plus Jakarta Sans.

- **Task 4.3: Entry Point Navigasi**
  - Di `MainMenuScreen.tsx`: Tombol shortcut piala di pojok kanan bawah ("Capaian Terbuka: X/31").
  - Di `ArchiveGalleryModal.tsx`: Tab navigasi terpadu "BUKU PIAGAM CAPAIAN".
  - Di `PauseMenu.tsx`: Tombol akses cepat saat jeda semester.
  - *Kriteria Verifikasi:* Navigasi lancar bolak-balik tanpa mengganggu jalannya permainan.

---

### Slice 5: Verifikasi Akhir & Audit Kualitas (`Definition of Done`)
- **Task 5.1: Build Gate & Test Suite Pass**
  - `npx tsc --noEmit` zero error.
  - `npm test -- --run` lulus 100%.
- **Task 5.2: Audit Skala Laptop & Zero Collision**
  - Verifikasi tampilan pada skala viewport laptop ~0.667x bebas overlap dan bebas teks mikro (`< 12px`).
- **Task 5.3: Git Staging & Push Hygiene**
  - Stage file spesifik ke branch `development` dan push ke remote.
