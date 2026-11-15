# Plan — Aturan 85% via Tombol Merah, `TEK_24` SKS Umum, & Rebalance `TEK_06`

Rujukan: [SPEC_CLUTCH_85_RULE.md](file:///d:/JadwalIn/docs/SPEC_CLUTCH_85_RULE.md).
DoD tiap slice: `npm run build` bersih + `npm test -- --run` lulus 100%, tidak ada file kode melewati batas baris tanpa izin, i18n lengkap 6 bahasa.

---

## Slice 1 — Pondasi Engine Aturan 85% & Store `submitClutchFinalProject`
- [x] 1.1 Tambahkan `canClutchSubmitTask` ke `.agents/rules/02-naming-glossary.md` §5.
- [x] 1.2 Implementasi `canClutchSubmitTask(run, task)` di `game/src/engine/formula.ts`:
  - `task.scale === 'Tugas Akhir'` & `task.status === 'ACTIVE'`
  - Blokir `CHR-03` (Celyn) dan `CHR-08` (Mahika)
  - Wajib `task.isAccApproved` untuk `CHR-11` (Nindya)
  - `task.targetProgress > 0` & `task.progress < task.targetProgress`
  - Exact integer ratio: `task.progress * 100 >= task.targetProgress * CLUTCH_SUBMIT_THRESHOLD`
- [x] 1.3 Perbarui `applySubmitClutch` (`game/src/store/gameActionsHelper.ts`) dan `expertCanClutchSubmit` (`game/src/store/expertActionsHelper.ts`) memakai `canClutchSubmitTask`.
- [x] 1.4 Perbarui `submitClutchFinalProject` di `game/src/store/useGameStore.ts` agar mengevaluasi achievement (`ACH_024`) dan memicu `pendingFloatingAlerts` (Hukum #18).
- [x] 1.5 Tambah unit test `canClutchSubmitTask` & `submitClutchFinalProject` (kasus batas `127/150` = 84.7% ditolak, `128/150` = 85.3% diterima, Celyn/Mahika ditolak, Nindya pra-ACC ditolak).
- **Verifikasi**: Unit test engine & store hijau.

## Slice 2 — Tombol Merah Kumpul Nekat di Meja, Laci Tugas, Modal Konfirmasi & i18n
- [x] 2.1 `game/src/data/locales/ui_*.ts` (6 bahasa: `id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`):
  - Tambah `docket.clutchTargetLabel`, `docket.clutchSubmitBtn`, `docket.clutchSubmitTooltip`.
  - Tambah `turnInModal.clutchTitle`, `turnInModal.clutchBody`, `turnInModal.confirmClutch`.
  - Perbaiki `turnInModal.confirmUnready` agar tidak lagi menyebut `"Aturan 85%"` pada drop tugas reguler.
  - Hapus `hud.emergencyCardActive`.
- [x] 2.2 `game/src/components/PinnedTasksDocket.tsx` (Tombol Meja):
  - Tampilkan klip pembatas binder berwarna **Merah** (`bg-rose-600 hover:bg-rose-500 border-rose-400 text-white`) saat `!isReady && canClutchSubmitTask(run, task)`, sejajar geometris dengan klip hijau `TARGET 100%`.
  - Pastikan label persentase tidak membulatkan `84.7%` menjadi `85%`.
- [x] 2.3 `game/src/components/TaskSidebarItem.tsx` (Laci Tugas):
  - Pakai `canClutchSubmitTask` untuk `canClutch`.
  - Ganti tombol `ATURAN 85% (KUMPUL NEKAT)` dari warna oranye ke **Merah** (`bg-rose-600 hover:bg-rose-700 text-white`).
- [x] 2.4 `game/src/components/TurnInModal.tsx`, `AcademicSidebar.tsx`, `GameplayModals.tsx`, `GameplayScreen.tsx`:
  - Implementasi mode `CLUTCH` berwarna merah dengan info penalti akurat (-2 tier nilai, -200 skor, Ending 5) dan callback `onConfirmClutch` → `submitClutchFinalProject()`.
  - Hapus banner darurat `run.hand.includes('TEK_24')` di `GameplayScreen.tsx`.
- [x] 2.5 Update `i18nAudit.test.ts` dan tambah tes render SSR UI tombol merah 85%.
- **Verifikasi**: `npm run build` & test UI/i18n hijau.

## Slice 3 — Transformasi `TEK_24` (SKS Umum Exhaust) & Rebalance `TEK_06` (*The 85% Rule*)
- [x] 3.1 Update `game/src/data/teknik.json` dan 5 file `game/src/data/locales/data_*.json`:
  - **`TEK_24`**: `rarity: "Sangat Rendah"` (`Paripurna`), `energy: -9`, `joy: -8`, `stress: 7`, `understanding: 0`, `progress: 40`; deskripsi 1 kalimat bebas rumus (Hukum #16) + `specialEffect` mencantumkan efek (+40 TA `< 85%`, +0 TA `>= 85%`, +100 Non-TA, Exhaust 1x pakai).
  - **`TEK_06`**: `rarity: "Rendah"` (`Epik`, tetap), `energy: -5`, `joy: -2`, `stress: 3`, `understanding: 4`, `progress: 25`; deskripsi 1 kalimat bebas rumus + `specialEffect` (+25 Non-TA `< 85%`, +1 Non-TA `>= 85%`, +1 pada Tugas Akhir).
- [x] 3.2 Update `game/src/engine/deck.ts` & `handPipeline.ts`:
  - Hapus `'TEK_24'` dari `EXCLUSIVE_TECHNIQUE_IDS` dan `isNonCyclingCard` (agar bisa masuk starter deck/draft & di-draw normal; tetap masuk `exhaustPile` di `resolveCardPlayed`).
  - Hapus injeksi Day 16 `TEK_24`, `shouldPreserveSks` reroll lock, dan larangan `TEK_06`/`TEK_24` untuk `CHR-03` & `CHR-08`.
- [x] 3.3 Update `game/src/engine/technique.ts`, `techniqueStats.ts`, & `store/gameTurn.ts`:
  - `TEK_24`: TA `< 85%` → `+40` progres; TA `>= 85%` → `0` progres; Non-TA → `+100` progres; hapus auto-clutch TA dari `gameTurn.ts`.
  - `TEK_06`: TA atau progres `>= 85%` → `+1` progres (status WYSIWYG `'debuff'`); Non-TA `< 85%` → `+25` progres; hapus `targetCompletedInstant`.
- [x] 3.4 Update `game/src/components/TechniqueCatalogView.tsx` (hapus kategori khusus `TEK_24` dari kelompok kartu eksklusif karakter) & `useGameStore.ts` (naikkan persist `version: 3` → `4` dengan `migrate` aman).
- [x] 3.5 Perbarui seluruh tes terkait (`deck.test.ts`, `technique.test.ts`, `technique_balancing.test.ts`, `exhaustCard.test.ts`, `catalogExpansion.test.tsx`, `campusEvent.test.ts`, `gameStore.test.ts`) agar memverifikasi skenario baru secara lengkap.
- **Verifikasi**: `npm run build` bersih & `npm test -- --run` lulus 100%.
