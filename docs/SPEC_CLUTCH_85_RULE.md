# SPEC — Re-Arsitektur Aturan 85% (Tombol Merah TA), `TEK_24` SKS Umum, & `TEK_06` *The 85% Rule*

## 1. Tujuan & Ringkasan Eksekutif
Merombak total sistem **Aturan 85%** agar mekanik pengumpulan darurat Tugas Akhir (TA), kartu **All-Nighter Cramming (`TEK_24`)**, dan kartu **The 85% Rule (`TEK_06`)** saling melengkapi tanpa tumpang tindih atau RNG frustrasi:

1. **Tombol Merah Kumpul Nekat 85% (Tugas Akhir)**:
   - Pembuatan keputusan Kumpul Nekat 85% TA dipusatkan **via tombol UI berwarna Merah** di **Meja Belajar (`PinnedTasksDocket`)** dan **Laci Tugas (`AcademicSidebar` / `TaskSidebarItem`)**, dengan **Modal Konfirmasi 3-Mode (`TurnInModal`)** yang memanggil `submitClutchFinalProject()`.
   - Syarat persentase dihitung secara eksak terhadap `targetProgress` (`progress * 100 >= targetProgress * 85`), memperbaiki bug angka mentah `progress >= 85` (mis. `127/150 = 84.7%`).
2. **Kartu SKS / All-Nighter Cramming (`TEK_24`) Menjadi Kartu Teknik Umum**:
   - Tidak lagi menjadi kartu eksklusif atau auto-spawn di Day 16; masuk ke **pool kartu teknik umum** (starter deck & draft) dengan **rarity tetap `Sangat Rendah` (`Paripurna`)**.
   - Stat biaya diperbarui: **Energi `-9`**, **Joy `-8`**, **Stres `+7`**, **Pemahaman `0`**.
   - Selalu **Exhaust** (masuk `exhaustPile`, 1x pakai per semester) setiap kali dimainkan.
   - Efek progres kontekstual berdasarkan target:
     - **Tugas Akhir `< 85%`**: memberi **+40 Progres** langsung.
     - **Tugas Akhir `>= 85%`**: memberi **0 Progres**.
     - **Tugas Non-TA**: memberi **+100 Progres** langsung.
3. **Kartu *The 85% Rule* (`TEK_06`) Direbalance Menjadi Akselerator Awal–Menengah**:
   - Rarity tetap **`Rendah` (`Epik`)**.
   - Biaya Energi naik: **Energi `-5`** (stat lain tetap: Pemahaman `+4`, Joy `-2`, Stres `+3`).
   - Efek progres kontekstual berdasarkan target:
     - **Tugas Non-TA `< 85%`**: memberi **+25 Progres**.
     - **Tugas Non-TA `>= 85%`**: efektivitas turun drastis menjadi **+1 Progres**.
     - **Tugas Akhir (berapa pun progresnya, `< 85%` maupun `>= 85%`)**: efektivitas turun drastis menjadi **+1 Progres** (agar `TEK_24` tetap menjadi opsi utama untuk mengebut Tugas Akhir).

---

## 2. Success Metrics & Non-Functional Requirements
1. **Single Source of Truth Kelayakan 85% TA**: Fungsi murni `canClutchSubmitTask(run, task)` mengontrol tampilan tombol meja, tombol laci tugas, modal konfirmasi, dan aksi store.
2. **Rasio Eksak Tanpa Bias Pembulatan**: Perbandingan integer `task.progress * 100 >= task.targetProgress * CLUTCH_SUBMIT_THRESHOLD`, ditambah tampilan persentase progres di meja tidak membulatkan `84.7%` ke atas menjadi `85%`.
3. **WYSIWYG 5-Stat Akurat**: Angka kartu `TEK_06` (`25` vs `1`) dan `TEK_24` (`40` vs `0` vs `100`) pada `FigmaCardView` (`calcEffectiveCardStats`) cocok 100% dengan hasil aktual saat dimainkan (`calculateTechniqueEffect`).
4. **Konsistensi Visual Merah Flat**: Tombol & klip Kumpul Nekat 85% menggunakan palet **Merah** solid (`bg-rose-600` / `border-rose-400`), tanpa gradasi, blur, atau neon glow (`03-game-ui.md`).
5. **Save Compatibility & 6-Locale Parity**: Persist `version` naik (`3` → `4`) untuk migrasi save lama; seluruh string UI & deskripsi kartu `TEK_06`/`TEK_24` lengkap di 6 bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).

---

## 3. Spesifikasi Detail Per Bagian

### A. Tombol Merah Kumpul Nekat 85% TA (Meja, Laci Tugas, & Modal)
1. **Engine (`game/src/engine/formula.ts`)**:
   - Tambah `canClutchSubmitTask(run: Pick<ActiveRunState, 'characterId' | 'cycle'>, task: TaskRunState): boolean`:
     - `task.scale === 'Tugas Akhir'` dan `task.status === 'ACTIVE'`
     - Karakter bukan `'CHR-03'` (Celyn) dan bukan `'CHR-08'` (Mahika)
     - Jika `'CHR-11'` (Nindya): wajib `Boolean(task.isAccApproved)`
     - `task.targetProgress > 0` dan `task.progress < task.targetProgress`
     - `task.progress * 100 >= task.targetProgress * CLUTCH_SUBMIT_THRESHOLD`
2. **Store (`game/src/store/gameActionsHelper.ts`, `expertActionsHelper.ts`, `useGameStore.ts`)**:
   - `applySubmitClutch(run)` memakai `canClutchSubmitTask(run, taTask)` (menghapus angka mentah `progress < 85`, memblokir `CHR-08` & Nindya pra-ACC secara konsisten).
   - `submitClutchFinalProject()` mengevaluasi achievement runtime (`ACH_024`) dan memicu notifikasi `pendingFloatingAlerts` (Hukum #18).
3. **Meja Belajar (`game/src/components/PinnedTasksDocket.tsx`)**:
   - Jika `isReady` ($\ge 100\%$): klip pembatas binder **Hijau** (`TARGET 100%` / `KUMPUL ➔`).
   - Jika `!isReady && canClutchSubmitTask(run, task)`: klip pembatas binder **Merah** (`bg-rose-600 hover:bg-rose-500 border-rose-400 text-white`), label `85% NEKAT` / `KUMPUL ➔`, memanggil `onTurnInClick?.(task)`.
   - Tampilan persentase bar progres tidak membulatkan ke atas melewati batas aktual (`Math.floor` atau 1 desimal jika $< 100\%$).
4. **Laci Tugas (`game/src/components/TaskSidebarItem.tsx` & `AcademicSidebar.tsx`)**:
   - `canClutch` menggunakan `canClutchSubmitTask(run, task)` (bukan `effectiveProgress >= 85`).
   - Warna tombol `ATURAN 85% (KUMPUL NEKAT)` diubah dari oranye/amber menjadi **Merah** (`bg-rose-600 hover:bg-rose-700 text-white`).
   - Klik tombol membuka `TurnInModal` dalam mode `CLUTCH`.
5. **Modal Konfirmasi (`game/src/components/TurnInModal.tsx`)**:
   - Mendukung 3 mode eksplisit:
     - **`READY`** ($\ge 100\%$): warna hijau/emerald → `turnInTask(id)`.
     - **`CLUTCH`** (`canClutchSubmitTask`): warna **Merah** (`border-rose-600`), menjelaskan konsekuensi (TA selesai & lolos syarat kelulusan, nilai TA turun 2 tingkat huruf, skor -200, mengarah ke Ending 5) → `submitClutchFinalProject()`.
     - **`UNREADY`** (non-TA $< 100\%$): peringatan tugas ditolak / Nilai E (0.0) → tombol konfirmasi drop tugas → `turnInTask(id)`.

---

### B. Re-Arsitektur Kartu SKS / *All-Nighter Cramming* (`TEK_24`)
1. **Pool & Siklus Deck (`game/src/engine/deck.ts`, `handPipeline.ts`)**:
   - Hapus `'TEK_24'` dari `EXCLUSIVE_TECHNIQUE_IDS` (sisa 4 kartu eksklusif karakter: `TEK_23`, `TEK_36`, `TEK_37`, `TEK_38`).
   - Hapus `'TEK_24'` dari `isNonCyclingCard` agar dapat masuk ke `drawPile` / `discardPile` dan ter-draw secara normal sebelum dimainkan.
   - **Pertahankan** `'TEK_24'` di `resolveCardPlayed` agar langsung masuk ke **`exhaustPile`** setelah dimainkan (1x pakai per semester).
   - Hapus mekanisme injeksi paksa `TEK_24` di Cycle 16 dan `shouldPreserveSks` reroll lock di `handPipeline.ts`.
   - Hapus banner darurat `hud.emergencyCardActive` (`run.hand.includes('TEK_24')`) di `GameplayScreen.tsx`.
   - Buka akses `TEK_24` untuk seluruh karakter termasuk Celyn (`CHR-03`) dan Mahika (`CHR-08`) karena kartu ini tidak lagi memicu mekanik Kumpul Nekat 85% (hanya menjadi kartu progres berisiko tinggi).
   - Perbarui `TechniqueCatalogView.tsx`: hapus label "Mekanik Game Darurat Babak Akhir" jika `TEK_24` sekarang termasuk Teknik Umum, atau sesuaikan posisinya sebagai kartu Teknik Umum *Paripurna* (54 Teknik Umum + 4 Eksklusif Karakter = 58 total kartu).
2. **Stat & Efek (`teknik.json`, `technique.ts`, `techniqueStats.ts`, `gameTurn.ts`)**:
   - `teknik.json`: `rarity: "Sangat Rendah"` (`Paripurna`), `energy: -9`, `joy: -8`, `stress: 7`, `understanding: 0`, `progress: 40` (base display), deskripsi & `specialEffect` baru.
   - `technique.ts` & `techniqueStats.ts`:
     - Jika target adalah `Tugas Akhir` dan `curProgress * 100 < targetProgress * 85`: **`progressGain = 40`**.
     - Jika target adalah `Tugas Akhir` dan `curProgress * 100 >= targetProgress * 85`: **`progressGain = 0`**.
     - Jika target adalah tugas **Non-TA** (`Kecil`/`Sedang`/`Besar`): **`progressGain = 100`**.
   - `gameTurn.ts`: hapus seluruh cabang khusus `TEK_24` yang memicu `isClutchSubmitted` / auto-submit TA via kartu (biarkan `progressGain` + `resolveCardPlayed -> exhaustPile` berjalan bersih melalui jalur standar, termasuk Nindya 70% cap jika pra-ACC).

---

### C. Rebalance Kartu *The 85% Rule* (`TEK_06`)
1. **Stat & Rarity (`teknik.json`)**:
   - `rarity`: tetap `"Rendah"` (`Epik`).
   - `energy`: **`-5`** (naik dari `-4`).
   - `understanding`: `4`, `joy`: `-2`, `stress`: `3`, `progress`: `25` (base untuk tugas non-TA `< 85%`).
   - Buka akses `TEK_06` di `deck.ts` untuk `CHR-03` (Celyn) dan `CHR-08` (Mahika) karena efeknya bukan lagi shortcut/skip 85%→100%.
2. **Efek & WYSIWYG (`technique.ts`, `techniqueStats.ts`)**:
   - Hapus efek lama `targetCompletedInstant = true` (`>= 85%` langsung 100%).
   - Aturan baru:
     - Jika `targetTask?.scale === 'Tugas Akhir'`: **`progressGain = 1`** (dan status WYSIWYG `'debuff'`).
     - Else jika `targetProgress > 0 && curProgress * 100 >= targetProgress * 85`: **`progressGain = 1`** (dan status WYSIWYG `'debuff'`).
     - Else (Non-TA `< 85%`): memakai base **`25` Progres** (dapat dipengaruhi buff/debuff lain seperti biasa).

---

## 4. Failure Modes & Risiko yang Dimigrasikan
1. **Perilaku `isNonCyclingCard` vs `exhaustPile`**: `TEK_24` wajib keluar dari `isNonCyclingCard` agar dapat di-draw normal dari deck, dan tetap berada di `resolveCardPlayed` -> `exhaustPile` agar langsung hangus setelah 1x main.
2. **Save Lama dengan `TEK_24` di `hand`/`discard` saat Day < 16 atau Data Kartu Berubah**: Persist `version` dinaikkan (`3` → `4`) dengan `migrate` aman.
3. **Pembulatan Persentase `84.7%` vs `85%`**: Ditutup dengan perbandingan integer exact `progress * 100 >= targetProgress * 85`.
4. **Kesesuaian Copywriting 6 Bahasa & Hukum #16**: Deskripsi kartu `TEK_06` dan `TEK_24` di `teknik.json` wajib maksimal 1 kalimat bebas rumus (rumus hanya di `specialEffect` / CardInspectorPanel), dan disinkronkan di seluruh 5 file `data_*.json` + 6 file `ui_*.ts`.
