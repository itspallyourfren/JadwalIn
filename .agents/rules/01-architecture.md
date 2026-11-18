---
trigger: always_on
---

# 01 — Architecture Guardrails

## Struktur Folder (terkunci)
- Root `d:\JadwalIn\`: `GEMINI.md`, `.agents/rules/`, `docs/` (`PRD.md`, `SPEC_*.md`), `tasks/` (`plan.md`, `todo.md`), `sheet.xlsx`, `sheet_dump.json`, `game/`.
- `game/`: `package.json`, `vite.config.ts`, `scripts/sync-sheet.ts`, `public/assets/` (`bg/`, `char/`, `card/`, `sfx/`, `bgm/`).
- `game/src/`: `main.tsx`, `App.tsx` (stage 16:9 + switch screen), `index.css` (Tailwind + `@theme`), `data/` (`*.json`, `types.ts`, `constants.ts`), `engine/` (TS murni), `store/` (`useGameStore.ts`, `useSettingsStore.ts` + helpers), `screens/` (1 file per `PG-xx`), `components/` (UI & modal mekanik), `prototype/` (sandbox eksperimen).
- **Dilarang** membuat folder top-level baru di `game/src/` (`hooks/`, `utils/`, `services/`, `context/`, `lib/`, `features/`) tanpa izin user.

## Batas Ukuran, Modul Berizin & Kebersihan
- **Ambang Peringatan Kondisional 1.000 Baris**: Untuk file produksi (`.ts`/`.tsx`/`.css`), hindari over-splitting prematur maupun memadatkan baris demi mengakali angka. Minta konfirmasi user sebelum melewati 1.000 baris lalu catat di daftar modul berizin.
- **Pengecualian Otomatis**: `*.test.ts/tsx`, `*TestHarness.ts`, `.json`, copywriting/narasi, docs, `src/prototype/`.
- **Modul Kohesif Berizin (> 1.000 baris)**: `src/store/expertActionsHelper.ts`, `src/components/ConditionTray.tsx`, `src/engine/cardEffects.ts`, `src/components/ArchiveRunDetailModal.tsx`, `src/engine/i18nActionLog.ts`, `src/screens/GameplayScreen.tsx`, `src/store/gameTurn.ts`, `src/screens/AudioSettingsModal.tsx`, `src/store/useGameStore.ts`, `src/engine/expertMechanics.ts`, `src/data/types.ts`.
- **Pengecualian `src/prototype/card_lab/FigmaCardView.tsx`**: Dipakai langsung oleh layar produksi (`GameplayScreen`/`CardFan`), wajib patuh stabilitas produksi & Hukum #16.
- **Kebersihan**: Dilarang file sementara (`*.bak`, `*.tmp`, `*.old`) di `game/src/`. 1 komponen layar/utama per file; sub-komponen internal boleh se-file. Gunakan early return / guard clauses.
- **Skala 16:9 & Laptop (~0.667x)**: Uji semua UI di stage kanonik 1920×1080 scale-down (~0.667x) tanpa clipping/overflow, teks mikro baru, atau tabrakan komponen.

## Lapisan, State & TypeScript
- **Dependensi Searah**: `data` ← `engine` ← `store` ← `screens/components`.
  - `engine/`: murni (tanpa React/Zustand/DOM); semua outcome gameplay wajib via `src/engine/rng.ts` (`Math.random()` hanya untuk ID log `act-...`, jitter visual, seed awal, atau fallback tes).
  - `store/`: panggil engine & simpan state; tanpa formula inline.
  - `screens/components/`: baca via selector granular (`useGameStore(s => s.stats.energy)`), panggil action; tanpa kalkulasi formula.
- **Zustand (2 store saja)**: `useGameStore` (key `jadwalin-run`) dan `useSettingsStore` (key `jadwalin-settings`). Navigasi via `gameState` (tanpa React Router). Simpan **ID** (`deck: TechniqueId[]`), bukan objek utuh. Naikkan `version` + `migrate` tiap bentuk state berubah.
- **TypeScript (`strict: true`)**: `type` untuk union/domain (`Props` boleh `interface`/`type`/`React.FC`). **Tanpa `enum`** (pakai union literal + `as const`). `any` dilarang di `src/` (boleh hanya di boundary parsing JSON `scripts/`). Tanpa class, decorator, DI, generic berlapis, overload, barrel file (`index.ts`), atau default export (kecuali `App`).

## Dependency, Data & Arsip Pelatihan
- **Diizinkan**: Runtime (`react`, `react-dom`, `zustand`, `framer-motion`, `tailwindcss` + plugin Vite, `lucide-react`, `driver.js`, `uisfx`); Dev (`vite`, `typescript`, `@vitejs/plugin-react`, `vitest`, `tsx`). **Dilarang tanpa izin**: router, UI kit (shadcn, MUI, Chakra, DaisyUI), lodash, axios, react-query, immer, CSS-in-JS, i18n lib, GSAP/react-spring.
- **Proteksi Kurasi JSON V2**: Dilarang overwrite buta `src/data/*.json` (`teknik.json`, `teknik_realita.json`, `storyDialogue.json`, `storyDialogueExpert.json`, `tugas_karakter.json`) via `sync-sheet.ts` tanpa melindungi field kurasi V2 (`TEK_39`–`TEK_58`, narasi 1 kalimat). Semua balancing global ada di `src/data/constants.ts` (tanpa magic number).
- **Arsip Modul Pelatihan (Pensiun)**: `trainingCode.ts`, `researchSync.ts`, input kode `JI-01-1`, `JI-R1`, LK-01/LK-02, `MapsReflectionPanel.tsx`, `MapsCommitmentPage3.tsx` adalah arsip pasif (bukan bagian UI aktif, fitur baru, atau i18n).

## Testing, Anti-Over-Engineering, SW & Git 3-Tier
- **Testing & DoD**: Fungsi formula di `engine/` wajib punya `*.test.ts` (diizinkan juga di `store/` & `components/`). Wajib lulus `npm run build` (`tsc -b && vite build`) & `npm test -- --run` sebelum commit.
- **Anti-Over-Engineering**: Tanpa event bus, plugin system, ECS, abstract base, generic manager, config loader, feature flag, custom logger, error boundary berlapis, SSR, atau monorepo.
- **Service Worker (`public/sw.js`)**: Aktif hanya di produksi. Di `localhost` / `127.0.0.1`, selalu bypass & auto-unregister di `src/main.tsx` + bersihkan cache browser agar toggle seperti `isComingSoon: false` dan HMR instan.
- **Git 3-Tier & Atomic Staging**: Kerja harian & `npm run dev` di `prototype`; staging bersih (tanpa eksperimen WIP) di `development`; **DILARANG KERAS** commit/merge/push ke `main` tanpa perintah eksplisit user. Stage spesifik (`git add <file>`) beserta seluruh aset barunya (`.webp`/`.png`/audio) agar bebas 404.
