# Plan — Kartu Teknik V2 (vertical slices, urut dependensi)

Rujukan: `docs/SPEC_KARTU_TEKNIK_V2.md`. DoD tiap slice: `npm run build` + `npm test -- --run` hijau; tak ada file kode >1.000 baris.

## Slice 0 — Pondasi mesin efek (wajib duluan)
- [ ] 0.1 Tambah ke glossary: `TechniqueCategory`, `CardEffect`, `pendingEffects`, `longTermMemoryPile`, fungsi `resolveCardEffects`. (izin user)
- [ ] 0.2 `data/types.ts`: tipe `CardEffect`, `PendingEffect`; field store baru.
- [ ] 0.3 `engine/cardEffects.ts` (murni): `resolveCardEffects(run, techniqueId, rng)`.
- [ ] 0.4 Migrasi `TEK_24` ke `exhaust: permanent`; hapus hardcode di `resolveCardPlayed`. Tes lama tetap hijau (`exhaustCard.test.ts`).
- [ ] 0.5 Persist `version` +1 + `migrate`.
- [ ] 0.6 Ekstrak `drawPhaseHand` + `rerollHandAction` dari `useGameStore.ts` (962 baris) ke `engine/handPipeline.ts` (`resolvePhaseHand`, `calcHandSize`, `getHandLock`); store hanya memanggil.
- [ ] 0.7 Perbaikan risiko `SPEC_KARTU_V2_TANGAN.md` §8: R1 `sanitizeDeckPiles` (+ `longTermMemoryPile`), R2 refill fallback, R3 ganti daftar `['TEK_24','TEK_36','TEK_37']` dengan `isNonCyclingCard`, R4 jalur Studio filter exhaust, R5 konsumsi antrian setelah cek bolos paksa.
- [ ] 0.8 Tambah `pendingHandMods`, `reservedHandCards` ke `ActiveRunState`; `HAND_SIZE_CAP = 5`; persist `version` +1.
- [ ] 0.9 Tes: matriks interaksi §6 (Studio, Court, Code Blue, Bhumi, Pia, Fatigue), timing §4, reroll, determinisme.
- Verifikasi: tes seed sama → hasil sama; save lama termuat; `useGameStore.ts` ≤ 1.000 baris.

## Slice 1 — Pull / Discard / Exhaust (tanpa pop-up) — 8 kartu
TEK_41, 42, 45, 46, 53, 54, 39, 58.
- [ ] Engine: `pullTutor/pullEcho/pullExtra`, `discardForGain/AllRedraw/Condition`, `exhaust modes`, `delayed`.
- [ ] Hook `STATE_CHAPTER_TRANSITION` untuk `longTermMemoryPile`; hook `STATE_PHASE_ADVANCE` untuk `pendingEffects`.
- [ ] Sheet → `sync-sheet.ts` (kolom `category`, `effects`).
- [ ] UI minimal: indikator "Memori Jangka Panjang" di `CardFan`/inspektor; teks awam.
- Verifikasi: tes engine per efek + tes store alur 1 Bab.

## Slice 2 — Pop-up generik — 5 kartu
TEK_48, 49, 57, 47, 55.
- [ ] `components/TechniqueChoiceModal.tsx` (1 komponen, meniru pola `PiaReagentModal`).
- [ ] `engine`: `popupCalibration/IfThen/Why/Difficulty`.
- [ ] Guardrail Driver.js: `onClick`, `cursor-pointer`, `pointer-events-auto` pada ID modal.
- Verifikasi: tes render SSR + tes ketahanan modal (Esc/klik).

## Slice 3 — Randomizer + Combo — 5 kartu
TEK_43, 44, 51, 52, 56 (+ `rollRetrieval` dipakai TEK_47).
- [ ] `rollRetrieval`, `rollInsight` lewat `createRng`.
- [ ] Syarat combo `requires` (pakai `checkIsPreviousActionStudy`).
- Verifikasi: tes distribusi 10.000 seed (peluang sesuai Sheet).

## Slice 4 — Sisa + balancing
TEK_40, 50.
- [ ] Jalankan `simulation.test.ts`, `technique_balancing.test.ts`; sesuaikan angka di Sheet (bukan kode).
- [ ] Laporan tier (`SIMULATION_ANALYSIS.md`) diperbarui.
- [ ] Aset gambar kartu 20 file di `public/assets/cards/` ikut commit (Hukum #11).

## Gerbang persetujuan
Sebelum Slice 0: user jawab 4 pertanyaan terbuka di SPEC §7 dan menyetujui penambahan nama glossary.
