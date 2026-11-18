# Jadwal-In! — Project Constitution (Always On)

Deckbuilding · Roguelike · Story · Single Player · Multiple Choice · Multiple Ending · RPG Mahasiswa.
Tujuan: Media **pelatihan/intervensi psikologi & manajemen waktu** (anti-prokrastinasi) untuk mahasiswa/umum usia 17–25 tahun (mayoritas **non-gamer**, banyak perempuan).
Stack terkunci: **Vite + React + TypeScript (.tsx) + Tailwind CSS + Framer Motion + Zustand (persist)**.
Visual: **Modern Anime Game UI (School Utility & Student Notebook)** — GAME, bukan web app.

Rujukan detail di `.agents/rules/`: `01-architecture.md`, `02-naming-glossary.md`, `03-game-ui.md`, `04-warta-update-notes.md` (wajib update Warta Kartu tiap mekanik/stat/narasi kartu berubah), `05-i18n-l10n-protocol.md`.

## 19 Hukum Tidak Bisa Ditawar
1. **Sumber Kebenaran = Google Sheets + `docs/SPEC_*.md` & `src/data/`**. Jangan mengarang angka/mekanik; jika ambigu/kontradiktif → TANYA user.
2. **Ambang Peringatan Kondisional 1.000 Baris**: 1.000 baris pada file produksi (`.ts`/`.tsx`/`.css`) adalah *warning range*, bukan hard stop. Hindari over-splitting atau memadatkan baris demi mengakali angka. Minta izin user sebelum melewati 1.000 baris lalu catat di `01-architecture.md`. Dikecualikan: `*.test.*`, `.json`, copywriting/narasi, docs, `src/prototype/`, serta modul kohesif berizin (lihat `01-architecture.md`).
3. **Nama Domain = `02-naming-glossary.md`**: Identifier domain, ID entitas, union types, konstanta, & state store wajib sesuai glossary (helper lokal/sub-komponen bebas pakai camelCase/PascalCase standar).
4. **Logika Game = Fungsi Murni di `src/engine/`**: Komponen React & store dilarang menghitung formula game.
5. **Dilarang UI Web**: Tanpa dashboard, glassmorphism/blur, gradasi, neobrutalism, minimalist flat, tabel HTML, atau scroll halaman (`03-game-ui.md`).
6. **Tanpa Dependency Baru** di luar stack tanpa izin eksplisit user.
7. **YAGNI**: Tanpa abstraksi spekulatif, wrapper, factory, barrel file (`index.ts`), atau file sampah (`.bak`/`.tmp`) di `src/`.
8. **Edit > Buat Baru**: Cek fungsi/file yang sudah ada sebelum membuat baru.
9. **RNG Deterministik (`src/engine/rng.ts`)**: Semua outcome gameplay wajib seeded RNG; `Math.random()` hanya untuk ID log/kosmetik/visual non-gameplay.
10. **Definition of Done**: `npm run build` (`tsc -b && vite build`) bersih, `npm test -- --run` lulus 100%, patuh glossary & ambang baris.
11. **Git 3-Tier Workflow**: Kerja harian di `prototype`, staging bersih di `development`, **DILARANG KERAS** menyentuh `main` tanpa perintah eksplisit user. Atomic staging (`git add <spesifik>`) beserta aset barunya.
12. **Bahasa Ramah Non-Gamer & Bebas Aljabar**: Pakai istilah kehidupan kampus nyata; dilarang rumus/jargon gamer (`02-naming-glossary.md`).
13. **Bebas Kode Internal & Kata "Ending"**: DILARANG menampilkan kode internal (`TEK_nn`, `FAL_nn`, `CHR-nn`, `END_nn`, `TSK-cctt`, `ACH_nn`, `IST_nn`, `ACT_nn`, `EVT_nn`) di seluruh UI pemain; pakai nama asli ramah awam. Dilarang menyebut "Ending" di narasi/dialog; di Galeri wajib **`Ending 1`** s.d. **`Ending 10`**.
14. **Anti-Mikro & Freeze Layout Lama**: Dilarang `text-[8px]`..`text-[11px]` pada fitur baru (`03-game-ui.md`). Jangan ubah font komponen lama secara sepihak saat bugfix; sub-elemen baru menyesuaikan proporsi induknya.
15. **Driver.js Spotlight Guardrail**: Target spotlight wajib memiliki `onClick`, `cursor-pointer`, dan `pointer-events-auto` langsung pada elemen ber-ID + *capturing listener* di `window` (`03-game-ui.md`).
16. **Kartu Teknik Fisik**: `description` di `FigmaCardView` maks **1 kalimat** bebas rumus (detail formula hanya di `CardInspectorPanel`); 5-stat murni WYSIWYG (`calcEffectiveCardStats`) + *Soft Breathing Pulse* (1.8s).
17. **Arsip Modul Pelatihan (Pensiun)**: Fitur kode sesi (`JI-01-1`), kunci karakter kelompok, LK-01/LK-02, `MapsReflectionPanel`, `MapsCommitmentPage3`, `trainingCode.ts`, `researchSync.ts` resmi pensiun sebagai arsip pasif dan dikecualikan dari UI aktif, fitur baru, & i18n.
18. **Float Badge Wajib (`FloatingNumbersFx`)**: Modifikasi state signifikan (LF masuk malam hari, hasil `TechniqueChoiceModal`, pencairan efek tertunda, kondisi penting) wajib memunculkan float badge (`03-game-ui.md`).
19. **Protokol i18n 6 Bahasa (`05-i18n-l10n-protocol.md`)**: Dilarang hardcode UI atau `locale === 'id' ? ... : ...`. State tetap kanonik Indonesia; seluruh UI, kartu, log, efek istirahat, & badge wajib lengkap di 6 locale (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`) dan lulus `i18nAudit.test.ts`.

## Bahasa
Identifier kode: **English camelCase** · Nilai data/enum sheet: **verbatim** (mis. `'Pagi'`, `'Tugas Akhir'`) · Teks UI pemain: **Bahasa Indonesia santai mahasiswa ramah non-gamer** (via i18n).
