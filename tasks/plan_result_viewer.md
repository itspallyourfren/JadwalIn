# Task Plan: Local Gameplay Result Viewer (`tasks/plan_result_viewer.md`)

Mengacu pada [SPEC_RESULT_VIEWER.md](file:///d:/JadwalIn/docs/SPEC_RESULT_VIEWER.md).

## Slice 1: Pure Engine Decoder & Round-Trip Tests
- [x] Buat `game/src/engine/replayDecoder.ts` berisi `decodeUtf8Base64` dan `parseGameplayResultCode(rawInput: string)`.
- [x] Petakan bundle `v: 3` (dan input JSON mentah) ke `RunSummary` lengkap beserta hidrasi `maps15` via `evaluateMaps15`.
- [x] Buat `game/src/engine/replayDecoder.test.ts` untuk menguji round-trip dengan `buildOpenResearchPayload`, dukungan karakter UTF-8, serta penanganan kode rusak/terpotong.
- **Verifikasi**: `npx vitest run src/engine/replayDecoder.test.ts` lulus 100%.

## Slice 2: Local Result Viewer Screen & Routing
- [x] Buat `game/src/prototype/ResultViewerScreen.tsx` dengan UI input kode `replayBundleBase64` / JSON, riwayat decode lokal (in-memory / `localStorage`), dan tombol buka detail.
- [x] Hubungkan hasil decode langsung ke `ArchiveRunDetailModal` (mode read-only lokal).
- [x] Daftarkan lazy-route `?preview=viewer` di `game/src/App.tsx` (dan tombol dev-only opsional di `MainMenuScreen` saat `import.meta.env.DEV`).
- **Verifikasi**: `npm run build` (`tsc -b && vite build`) bersih dan `?preview=viewer` bisa membuka & me-render modal inspeksi tanpa error.

## Slice 3: Full Regression Check
- [x] Jalankan `npm run build` dan `npm test -- --run` di `d:\JadwalIn\game`.
- **Verifikasi**: Seluruh test suite dan production build lulus tanpa error.
