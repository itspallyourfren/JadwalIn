# Plan — Implementasi Mode Cerita Mahasiswa (Visual Novel Campaign)
## *5 Mahasiswa Terpilih: Raden, Nirmala, Mahika, Rendra, & Pia*

**Status:** ARCHIVED & READY FOR FUTURE EXECUTION  
**Spesifikasi:** [docs/SPEC_MODE_CERITA_VISUAL_NOVEL.md](file:///d:/JadwalIn/docs/SPEC_MODE_CERITA_VISUAL_NOVEL.md)  
**Karakter Terpilih:** **Raden (`CHR-01`)**, **Nirmala (`CHR-02`)**, **Mahika (`CHR-08`)**, **Rendra (`CHR-09`)**, dan **Pia (`CHR-12`)**.  
**Prinsip Desain:** Golden Pacing (50% Cerita, 30% Pilihan Dialog, 20% Gameplay Tugas Meja), Ponytail YAGNI, 1000 Baris Limit.

---

## 1. Peta 5 Karakter & Isu Prokrastinasi Inti

1. **Raden (`CHR-01`, PR)**: *Overcommitted People Pleaser* — Takut menolak permintaan teman/panitia, tugas sendiri dikorbankan.
2. **Nirmala (`CHR-02`, Sastra)**: *Perfectionist Blank-Page Paralysis* — Menghapus draf pertama puluhan kali karena takut dikritik.
3. **Mahika (`CHR-08`, Kedokteran)**: *Exhaustion Burnout & Clinical Panic* — Tekanan rotasi klinis dan ujian blok tanpa tidur.
4. **Rendra (`CHR-09`, Hukum)**: *Argumentative Overthinker* — Menuntut logika hukum sempurna tanpa celah di peradilan semu.
5. **Pia (`CHR-12`, Kimia Murni)**: *Frustrated Experimenter* — Takut mengulang titrasi zat laboratorium yang gagal, menunda laporan riset.

---

## 2. Roadmap Vertikal (Vertical Slice Breakdown)

### Slice 1: Fondasi Arsitektur Data, Engine Metakognisi & Multi-Ending (5 Karakter)
- [ ] **Task 1.1**: Definisikan tipe data di `src/data/types.ts`:
  - `StoryCharacterId = 'CHR-01' | 'CHR-02' | 'CHR-08' | 'CHR-09' | 'CHR-12'`.
  - `TaskChallengeType` (`BELAJAR_PEMAHAMAN`, `EKSEKUSI_NUGAS`, `PEMULIHAN_REGULASI`).
  - `AcademicTaskChallenge`, `TechniqueChoiceOption`.
  - `ViaStrengthId` (16 kekuatan VIA), `StoryEndingCategory` (True, Good A/B/C, Bad A/B/C, Open).
  - `CharacterStoryProgress`.
- [ ] **Task 1.2**: Buat schema data di `src/data/storyViaStrengths.json` & `src/data/storyModeEpisodes.json`:
  - Definisi 16 VIA Academic Strengths & relasi tekniknya.
  - Skenario Episode 1–4 untuk ke-5 Karakter:
    - **Raden (`CHR-01`)**: Makalah Kasus PR (Pilihan Asertif vs Panitia).
    - **Nirmala (`CHR-02`)**: Cerpen Sastra (Pilihan Draf Kotor vs Menghafal Teori).
    - **Mahika (`CHR-08`)**: Logbook OSCE (Pilihan Rehat Power Nap vs Begadang Kritis).
    - **Rendra (`CHR-09`)**: Eksepsi Hukum (Pilihan Batas Revisi vs Overthinking Argument).
    - **Pia (`CHR-12`)**: Laporan Kimia (Pilihan Reset Mental vs Frustrasi Lab).
- [ ] **Task 1.3**: Tulis fungsi engine murni di `src/engine/storyMode.ts`:
  - `evaluateTechniqueMatch(taskType, techniqueCategory): { isMatch: boolean; feedbackKey: string }`
  - `evaluateCharacterEnding(charId, slots, accuracyRatio, finalDecisionKey): StoryEndingCategory`
  - `canUnlockEpisode(progress, epIndex): boolean`
  - `resolveStoryChoice(choiceId, optionId): StoryOutcome`
- [ ] **Task 1.4**: Unit testing Vitest di `src/engine/storyMode.test.ts` (100% pass coverage untuk ke-5 karakter).

---

### Slice 2: State Persistence & Integrasi Menu Utama
- [ ] **Task 2.1**: Update `useGameStore.ts`:
  - Tambahkan field terisolasi `storyModeProgress: Record<StoryCharacterId, CharacterStoryProgress>`.
  - Actions: `setViaSlot`, `recordTechniqueMatch`, `advanceStoryEpisode`, `recordStoryEnding`.
  - Isolasi aman: run aktif semester meja belajar tidak terpengaruh sama sekali.
- [ ] **Task 2.2**: Tambahkan tombol entri di `MainMenuScreen.tsx`:
  - Tombol *"KISAH MAHASISWA"* (Mode Cerita) dengan icon binder/buku dan deskripsi ramah non-gamer.

---

### Slice 3: Layar Pemilihan Kisah Mahasiswa (`StoryModeScreen.tsx`)
- [ ] **Task 3.1**: Bangun screen `src/screens/StoryModeScreen.tsx`:
  - Desain Rak Binder 5 Mahasiswa (Raden, Nirmala, Mahika, Rendra, Pia).
  - Status 4 Episode per mahasiswa (Gembok / Selesai / Terbuka).
  - Galeri Ending Karakter (True, Good, Bad, Open) per mahasiswa.
  - Tampilan 3 Slot VIA terkini.

---

### Slice 4: Meja Belajar Interaktif & Komponen Visual Novel (Porsi 20% Game)
- [ ] **Task 4.1**: Komponen `src/components/StoryViaTriadWidget.tsx`:
  - Widget header atas penampil 3 Slot Stempel VIA aktif dengan efek cap lilin (*wax seal*).
- [ ] **Task 4.2**: Komponen `src/components/StoryTaskDeskModal.tsx`:
  - Pop-up Meja Tugas Kuliah: Menampilkan kartu tugas nyata (Target: Belajar Konsep / Nugas Eksekusi / Pemulihan) dan 3 kartu pilihan teknik.
  - Efek visual saat teknik tepat sasaran (centang emas & pujian karakter) vs kurang pas (monolog evaluatif edukatif).
- [ ] **Task 4.3**: Komponen `src/components/StoryBreathingModal.tsx`:
  - Cincin latihan napas interaktif 4-2-4 saat karakter mendekati stres kritis / bibit Bad Ending.
- [ ] **Task 4.4**: Komponen `src/components/StoryJournalPage.tsx`:
  - Lembar catatan harian reflektif di akhir bab + stiker memorabilia.
- [ ] **Task 4.5**: Integrasi modular ke `StoryDialoguePlayer.tsx` tanpa melampaui batas 1.000 baris.

---

### Slice 5: Quality Assurance & Verifikasi
- [ ] **Task 5.1**: Verifikasi layout laptop (~0.667x) dan zero collision pada 1920×1080.
- [ ] **Task 5.2**: Pengujian audio (SFX kertas, stempel cap, klik kartu, suasana ambience).
- [ ] **Task 5.3**: Jalankan `npm run build` (`tsc -b && vite build`) & `npm test -- --run` hingga 100% lulus.
