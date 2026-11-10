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
      ├─ store/              # useGameStore.ts, useSettingsStore.ts (+ helper actions)
      ├─ screens/            # 1 file per halaman PG-xx
      ├─ components/         # UI game reusable & modal mekanik
      └─ prototype/          # sandbox eksperimen (dikecualikan dari rule UI ketat & batas baris)
```

Tidak boleh membuat folder top-level baru di dalam `game/src/` (mis. `hooks/`, `utils/`, `services/`, `context/`, `lib/`, `features/`) tanpa persetujuan user.

## Batas Ukuran & Prinsip YAGNI
- File kode: **maksimal 1.000 baris** (termasuk import). Batasan ini **hanya berlaku untuk file codingan** (TypeScript/TSX/CSS). File data non-kode (JSON), file khusus copywriting/narasi teks, dokumentasi, dan folder `src/prototype/` dikecualikan.
- **Izin Kompleksitas Sistem (> 1.000 Baris):** Melewati 1.000 baris diizinkan atas persetujuan user apabila modul memang kompleks dan kohesif secara arsitektural (pengecualian resmi yang diizinkan saat ini: `src/store/expertActionsHelper.ts`).
- **Hindari Over-Splitting & Anti-Gaming Batas Baris:** Tidak perlu memecah file secara artifisial menjadi puluhan file kecil jika logika masih kohesif dalam satu modul. Sebaliknya, **dilarang keras** memadatkan import atau menumpuk banyak statement ke dalam satu baris semata-mata demi mengakali angka batas baris.
- Komponen: 1 komponen layar/utama per file. Sub-komponen pendukung yang hanya dipakai di file tersebut boleh tetap dalam satu file yang sama jika belum melebihi 1.000 baris.
- Fungsi: tulis fungsi yang ramping, langsung menyelesaikan masalah (early return / guard clauses), tanpa membungkus logika standar platform.
- **Verifikasi Skala Visual 16:9 & Laptop (~0.667x):** Seluruh komponen UI game wajib teruji pada stage kanonik 1920×1080 yang di-scale down ke layar laptop target (~0.667x). Bebas dari teks terpotong (overflow/clipping), teks mikro tak terbaca pada komponen baru, dan tabrakan posisi antar komponen tetangga (zero collision).

## Lapisan & Arah Dependensi
`data` ← `engine` ← `store` ← `screens/components`. Tidak boleh terbalik.
- `engine/`: tanpa React, tanpa Zustand, tanpa DOM. Input → output murni. Seluruh perhitungan mekanik/outcome gameplay wajib menggunakan seeded RNG (`src/engine/rng.ts`); `Math.random()` hanya diizinkan untuk kebutuhan non-gameplay/kosmetik (ID unik log `act-...`, jitter visual kartu, pembangkitan seed awal, atau fallback parameter opsional saat tes terisolasi).
- `store/`: memanggil engine, menyimpan state. Tidak ada formula inline di store.
- `screens/components`: membaca store via selector, memanggil action store. **Dilarang** menghitung stat/formula.

## State (Zustand)
- Hanya **2 store**: `useGameStore` (run aktif, persist key `jadwalin-run`) dan `useSettingsStore` (audio, persist key `jadwalin-settings`).
- Navigasi = field `gameState` (tipe `GameState`, lihat glossary). **Tanpa React Router.**
- Selector granular: `useGameStore(s => s.stats.energy)` — jangan ambil seluruh store.
- Simpan **ID**, bukan objek data utuh (mis. `deck: TechniqueId[]`), agar save kecil & data sheet tetap satu sumber.
- Persist menyertakan `version`; ubah bentuk state → naikkan versi + `migrate`.

## TypeScript Pragmatis
- `strict: true`. Union dan domain data memakai `type`; kontrak `Props` komponen React boleh memakai `interface` atau `type` (serta `React.FC`). **Tanpa `enum`** → union literal + `as const`.
- `any` hanya di batas parsing JSON di `scripts/`. Di `src/` dilarang.
- Tanpa class, decorator, DI, generic berlapis, atau overload.
- Named export saja. **Tanpa barrel file (`index.ts`)** dan tanpa default export (kecuali `App`).

## Dependency yang Diizinkan
Runtime: `react`, `react-dom`, `zustand`, `framer-motion`, `tailwindcss` (+ plugin Vite resminya), `lucide-react` (ikon UI), `driver.js` (spotlight tutorial interaktif), `uisfx` (efek suara mikro UI).
Dev: `vite`, `typescript`, `@vitejs/plugin-react`, `vitest`, `tsx` (menjalankan `scripts/`).
**Dilarang** tanpa izin: router, UI kit (shadcn, MUI, Chakra, DaisyUI), lodash, axios, react-query, immer, CSS-in-JS, i18n lib, animasi lain (GSAP, react-spring).

## Data Pipeline
- `scripts/sync-sheet.ts` mengubah teks sheet menjadi tipe bersih saat sync (mis. `"Plus 10"` → `10`, `"Minus 4"` → `-4`).
- `src/data/*.json` **tidak diedit manual** — selalu regenerate dari sheet.
- Semua angka balancing ada di `src/data/constants.ts`. **Tanpa magic number** di engine/komponen.

## Testing & Definition of Done
- Setiap fungsi `engine/` yang memuat formula dari sheet wajib punya tes Vitest (`*.test.ts` di sebelahnya).
- Pengujian Vitest juga diizinkan pada `store/` (state machine, alur kuliah/bolos, tutorial, karakter expert) dan `components/` (tes render SSR `renderToString` & ketahanan modal).
- **Definition of Done (DoD)**: Setiap perubahan wajib lulus `npm run build` (`tsc -b && vite build`) dan `npm test -- --run` tanpa error sebelum di-commit.

## Larangan Over-Engineering & Kebijakan Service Worker
- **Larangan Over-Engineering**: Tidak ada event bus, plugin system, ECS, abstract base, generic "manager", config loader, feature flag, logger custom, error boundary berlapis, SSR, monorepo.
- **Service Worker (`public/sw.js`)**: Hanya beroperasi pada mode produksi (live PWA / mobile offline asset caching). Pada lingkungan pengembangan lokal (`localhost` / `127.0.0.1`), Service Worker wajib selalu di-bypass dan otomatis di-unregister di `src/main.tsx` beserta pembersihan cache browser. Hal ini menjamin SOP pengujian developer (seperti toggle status buka/kunci karakter `isComingSoon: false` di `src/data/expertCharacters.ts` atau HMR komponen) selalu instan tanpa tersandera stale script cache browser.

## Git Branching 3-Tier Workflow & Commit Hygiene Guardrails
- **Branch `prototype` (Active Working & Experimentation Branch)**: Seluruh proses koding harian, penambahan fitur, eksperimen UI di `src/prototype/`, dan testing wajib dilakukan di branch ini. Developer dan lingkungan `npm run dev` wajib selalu mengarah dan berjalan pada branch `prototype`.
- **Branch `development` (Staging / Production Candidate)**: Wadah verifikasi akhir sebelum rilis ke `main`. Branch ini wajib merupakan salinan bersih (*exact clean copy*) dari fitur yang sudah teruji di `prototype`, tanpa memuat kode eksperimen/preview yang belum final.
- **Branch `main` (Production - Strictly Protected)**: **DILARANG KERAS** melakukan commit, merge, atau push ke branch `main` tanpa instruksi eksplisit dari pengguna (misal: "push ke main", "merge ke main", "deploy ke main").
- **Kebersihan Commit (Atomic Staging)**: Saat melakukan commit, hanya stage file yang relevan dengan tugas aktif (`git add <file-spesifik>`). Dilarang menyapu bersih perubahan WIP dari fitur lain yang belum selesai ke dalam commit yang tidak berkaitan. Sebaliknya, setiap file aset baru (`.webp`, `.png`, audio) yang direferensikan di kode **wajib** ikut di-stage dan di-commit bersama kode pemanggilnya agar repositori tidak pernah mengalami broken asset (404).

