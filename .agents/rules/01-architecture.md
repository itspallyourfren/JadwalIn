---
trigger: always_on
---

# 01 — Architecture Guardrails

## Struktur Folder (terkunci)

```
d:\JadwalIn\
├─ GEMINI.md                 # konstitusi proyek
├─ .agents/rules/            # rules arsitektur ini
├─ docs/                     # PRD.md, SPEC.md, catatan desain
├─ tasks/                    # plan.md, todo.md
├─ sheet.xlsx · sheet_dump.json # basis data Google Sheets master
└─ game/                     # root aplikasi Vite (playable game)
   ├─ package.json · vite.config.ts
   ├─ scripts/sync-sheet.ts  # skrip ekstraksi data sheet -> src/data/*.json
   ├─ public/assets/         # art, audio (bg/, char/, card/, sfx/, bgm/)
   └─ src/
      ├─ main.tsx · App.tsx  # App = stage 16:9 + switch screen
      ├─ index.css           # Tailwind + @theme design tokens
      ├─ data/               # *.json hasil sync + types.ts + constants.ts
      ├─ engine/             # TS murni: formula, deck, rng, grade, ending
      ├─ store/              # useGameStore.ts, useSettingsStore.ts
      ├─ screens/            # 1 file per halaman PG-xx
      └─ components/         # UI game reusable (dipakai ≥ 2 screen)
```

Tidak boleh membuat folder top-level baru di dalam `game/src/` (mis. `hooks/`, `utils/`, `services/`, `context/`, `lib/`, `features/`) tanpa persetujuan user.

## Batas Ukuran & Prinsip YAGNI
- File kode: **maksimal 750 baris** (termasuk import). Batasan ini **hanya berlaku untuk file codingan** (TypeScript/TSX/CSS). File data non-kode (JSON), file khusus copywriting/narasi teks, dan dokumentasi dikecualikan.
- **Hindari Over-Splitting:** Tidak perlu memecah file secara artifisial menjadi puluhan file kecil jika logika masih kohesif dalam satu modul (karena kompleksitas game berkembang dan membutuhkan baris lebih). Batas 750 baris adalah *hard ceiling*, bukan target yang harus dicapai.
- Komponen: 1 komponen layar/utama per file. Sub-komponen pendukung yang hanya dipakai di file tersebut boleh tetap dalam satu file yang sama jika belum melebihi 750 baris.
- Fungsi: tulis fungsi yang ramping, langsung menyelesaikan masalah (early return / guard clauses), tanpa membungkus logika standar platform.
- **Verifikasi Skala Visual 16:9 & Laptop (~0.667x):** Seluruh komponen UI game wajib teruji pada stage kanonik 1920×1080 yang di-scale down ke layar laptop target (~0.667x). Bebas dari teks terpotong (overflow/clipping), teks mikro tak terbaca, dan tabrakan posisi antar komponen tetangga (zero collision).

## Lapisan & Arah Dependensi
`data` ← `engine` ← `store` ← `screens/components`. Tidak boleh terbalik.
- `engine/`: tanpa React, tanpa Zustand, tanpa DOM, tanpa `Math.random()`. Input → output murni.
- `store/`: memanggil engine, menyimpan state. Tidak ada formula inline di store.
- `screens/components`: membaca store via selector, memanggil action store. **Dilarang** menghitung stat/formula.

## State (Zustand)
- Hanya **2 store**: `useGameStore` (run aktif, persist key `jadwalin-run`) dan `useSettingsStore` (audio, persist key `jadwalin-settings`).
- Navigasi = field `gameState` (tipe `GameState`, lihat glossary). **Tanpa React Router.**
- Selector granular: `useGameStore(s => s.stats.energy)` — jangan ambil seluruh store.
- Simpan **ID**, bukan objek data utuh (mis. `deck: TechniqueId[]`), agar save kecil & data sheet tetap satu sumber.
- Persist menyertakan `version`; ubah bentuk state → naikkan versi + `migrate`.

## TypeScript Pragmatis
- `strict: true`. Pakai `type`, bukan `interface`. **Tanpa `enum`** → union literal + `as const`.
- `any` hanya di batas parsing JSON di `scripts/`. Di `src/` dilarang.
- Tanpa class, decorator, DI, generic berlapis, atau overload.
- Named export saja. **Tanpa barrel file (`index.ts`)** dan tanpa default export (kecuali `App`).

## Dependency yang Diizinkan
Runtime: `react`, `react-dom`, `zustand`, `framer-motion`, `tailwindcss` (+ plugin Vite resminya).
Dev: `vite`, `typescript`, `@vitejs/plugin-react`, `vitest` (khusus `engine/`), `tsx` (menjalankan `scripts/`).
**Dilarang** tanpa izin: router, UI kit (shadcn, MUI, Chakra, DaisyUI), icon pack, lodash, axios, react-query, immer, CSS-in-JS, i18n lib, animasi lain (GSAP, react-spring).

## Data Pipeline
- `scripts/sync-sheet.ts` mengubah teks sheet menjadi tipe bersih saat sync (mis. `"Plus 10"` → `10`, `"Minus 4"` → `-4`).
- `src/data/*.json` **tidak diedit manual** — selalu regenerate dari sheet.
- Semua angka balancing ada di `src/data/constants.ts`. **Tanpa magic number** di engine/komponen.

## Testing
- Setiap fungsi `engine/` yang memuat formula dari sheet wajib punya tes Vitest (`*.test.ts` di sebelahnya).
- Tidak ada tes komponen/snapshot kecuali diminta.

## Larangan Over-Engineering
Tidak ada: event bus, plugin system, ECS, abstract base, generic "manager", config loader, feature flag, logger custom, error boundary berlapis, service worker, SSR, monorepo.

## Git Branching & Remote Guardrails
- **Branch `development` (Active Working Branch)**: Seluruh proses koding, refactor, dan penambahan fitur wajib berada di branch `development`. Setiap perubahan yang di-commit **wajib langsung di-push ke remote** (`git push origin development`) sebagai cadangan/backup otomatis.
- **Branch `main` (Strictly Protected)**: **DILARANG KERAS** melakukan commit, merge, atau push ke branch `main` tanpa instruksi eksplisit dari pengguna (misal: "push ke main", "merge ke main", "deploy ke main").

