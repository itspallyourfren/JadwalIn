# Jadwal-In! — Project Constitution (Always On)

Game: Deckbuilding · Roguelike · Story · Single Player · Multiple Choice · Multiple Ending · RPG Mahasiswa.
Tujuan Proyek: Media **pelatihan / intervensi psikologis & manajemen waktu** (mengatasi prokrastinasi akademik) untuk **khalayak umum & mahasiswa usia 17–25 tahun**.
Profil Audiens: Mayoritas **non-gamer** (terutama banyak pemain perempuan non-gamer).
Stack terkunci: **Vite + React + TypeScript (.tsx) + Tailwind CSS + Framer Motion + Zustand (persist)**.
Visual: **Modern Anime Game UI (School Utility & Student Notebook)** — ini GAME, bukan website.

Detail aturan ada di `.agents/rules/`:
- `01-architecture.md` — struktur folder, batas file, dependency, state.
- `02-naming-glossary.md` — nama variabel, ID, tipe, konstanta, aturan bahasa ramah awam.
- `03-game-ui.md` — guardrail visual anime game UI & student notebook aesthetic.
- `04-warta-update-notes.md` — aturan, template 3 halaman, dan SOP multi-bahasa Warta Kampus (termasuk **wajib update Warta Kartu** tiap ada perubahan mekanik, cara kerja, stat, atau narasi kartu).
- `05-i18n-l10n-protocol.md` — protokol arsitektur i18n 6 bahasa, SOP konten baru, dan persiapan L10n.

## 19 Hukum Tidak Bisa Ditawar

1. **Sumber kebenaran = Google Sheets + Spesifikasi V2 Resmi (`docs/SPEC_*.md`)**. Jangan mengarang angka/mekanik. Untuk mekanik generasi baru (Karakter Expert, Kartu V2, Fallacy, MAPS-15, Achievement), patuhi spesifikasi resmi di `docs/` dan `src/data/`. Ambigu/kontradiktif → TANYA user.
2. **Ambang Peringatan Kondisional 1.000 Baris (YAGNI, Bukan Batas Mutlak).** Angka 1.000 baris pada file kode produksi (`.ts`/`.tsx`/`.css`) adalah **ambang peringatan (*warning range*)**, bukan larangan mutlak (*absolute hard stop*). Hindari over-splitting prematur maupun memadatkan baris demi mengakali angka. Jika sebuah file kohesif mendekati atau perlu melewati 1.000 baris, **minta konfirmasi/izin kepada user** agar terpantau file mana yang berukuran panjang; setelah diizinkan, file tersebut boleh melewati 1.000 baris dan dicatat di daftar modul berizin. **Dikecualikan otomatis**: file test (`*.test.ts/tsx`), data (`.json`), copywriting/narasi, dokumentasi, `src/prototype/`, serta modul kohesif berizin (`expertActionsHelper.ts`, `ConditionTray.tsx`, `cardEffects.ts`, `ArchiveRunDetailModal.tsx`, `i18nActionLog.ts`, `GameplayScreen.tsx`, `gameTurn.ts`, `AudioSettingsModal.tsx`, `useGameStore.ts`, `expertMechanics.ts`, `types.ts`).
3. **Nama Domain = Glossary (`02-naming-glossary.md`).** Identifier domain utama, ID entitas, union types, konstanta, dan state store wajib memakai nama di glossary. Fungsi helper lokal atau sub-komponen internal boleh mengikuti camelCase/PascalCase standar tanpa memblokir eksekusi.
4. **Logika game = fungsi murni di `src/engine/`.** Komponen React tidak boleh menghitung formula game.
5. **Dilarang UI ala web**: dashboard, glassmorphism/blur, gradasi, neobrutalism, minimalist flat, tabel HTML, halaman scroll.
6. **Tidak ada dependency baru** di luar stack tanpa persetujuan eksplisit user.
7. **YAGNI (Ponytail)**: tidak ada abstraksi, wrapper, factory, barrel file (`index.ts`), atau file sampah (`.bak`/`.tmp`) di `src/`.
8. **Edit > buat baru.** Cek file/fungsi yang sudah ada sebelum membuat yang baru.
9. **RNG Gameplay Deterministik (`src/engine/rng.ts`)**: Seluruh outcome gameplay wajib lewat seeded RNG. `Math.random()` hanya untuk ID kosmetik/log atau visual non-gameplay.
10. **Definition of Done**: `npm run build` bersih, `npm test -- --run` lulus 100%, mematuhi ambang kondisional baris (atau memiliki izin user) dan glossary.
11. **Git 3-Tier Workflow & Atomic Staging**: Kerja harian di `prototype`, staging bersih di `development`, dan **DILARANG KERAS** menyentuh `main` tanpa perintah eksplisit user. Stage hanya file relevan (`git add <spesifik>`) beserta aset barunya (detail di `01-architecture.md`).
12. **Bahasa Ramah Non-Gamer & Bebas Aljabar**: Wajib memakai istilah kehidupan kampus nyata dan dilarang menampilkan rumus/jargon teknis gamer (daftar padanan di `02-naming-glossary.md`).
13. **Larangan Mutlak Simbol Kode di Seluruh UI Pemain & Kata "Ending" di Narasi**: DILARANG KERAS menampilkan kode/ID sistem internal apa pun (`TEK_nn`, `FAL_nn`, `CHR-nn`, `END_nn`, `TSK-cctt`, `ACH_nn`, `IST_nn`, `ACT_nn`, `EVT_nn`), baik secara telanjang maupun di dalam tanda kurung seperti `(TEK_15)`, `(CHR-01)`, `(FAL_01)`, `ID: ACH_001` pada seluruh teks yang dapat dilihat pemain (judul, deskripsi kartu, piagam capaian/achievement, dialog balon, narasi cerita, pop-up, tooltip, dan footer inspektor). Gunakan nama asli kartu/karakter/fitur ramah awam secara langsung (contoh: tuliskan "Metode Feynman" bukan "Metode Feynman (TEK_15)", tuliskan "Raden" bukan "Raden (CHR-01)", tuliskan "Ad Hominem" bukan "Ad Hominem (FAL_01)"). Dilarang menyebut kata "Ending" di narasi cerita/dialog; di Galeri wajib gunakan **`Ending 1`** s.d. **`Ending 10`**.
14. **Tipografi Anti-Mikro & Freeze Layout Lama**: Dilarang memakai `text-[8px]`..`text-[11px]` pada fitur baru (patuhi matriks di `03-game-ui.md`). Jangan mengubah ukuran font komponen lama secara sepihak saat bugfix; sub-elemen baru di dalam container lama boleh menyesuaikan proporsi induknya agar tidak pecah.
15. **Driver.js & Tutorial Modal Guardrail**: Target spotlight Driver.js wajib memiliki `onClick`, `cursor-pointer`, dan `pointer-events-auto` langsung pada elemen ber-ID, serta ditangani via *capturing listener* (`window.addEventListener(..., true)`).
16. **Protokol Kartu Teknik Fisik (Maks 1 Kalimat & WYSIWYG 5-Stat)**: Deskripsi pada `FigmaCardView` wajib **maksimal 1 kalimat** bebas rumus matematika (detail teknis hanya di `CardInspectorPanel`). Angka 5-stat wajib murni WYSIWYG (`calcEffectiveCardStats`) dengan *Soft Breathing Pulse* (1.8s).
17. **Status Pensiun & Arsip Modul Pelatihan (`trainingCode.ts`, `researchSync.ts`, LK-01/LK-02, MAPS-15)**: Kegiatan pelatihan lapangan telah selesai dan proyek kini masuk ke fase **Pengembangan Game Penuh (Full Standalone Game)**. Fitur input Kode Sesi Pelatihan (`JI-01-1`), penguncian karakter kelompok, serta lembar kerja pelatihan (LK-01, LK-02, `MapsReflectionPanel`, `MapsCommitmentPage3`, `researchSync.ts`) dicabut dari alur UI aktif menjadi arsip repositori semata dan **dikecualikan dari lokalisasi multi-bahasa** maupun pengembangan fitur baru.
18. **Umpan Balik Visual Float Badge Wajib (`FloatingNumbersFx`)**: Setiap modifikasi state gameplay (kartu Kesesatan Logika/LF menyusup ke deck, hasil interaktif pop-up pilihan kartu, pencairan efek tertunda di babak baru, dan perubahan kondisi penting) WAJIB memicu notifikasi visual berupa **Float Badge** (`FloatingNumbersFx`) di stage permainan.
19. **Protokol Multi-Bahasa & L10n (`05-i18n-l10n-protocol.md`)**: Dilarang hardcode teks UI atau `locale === 'id' ? ... : ...` di komponen/layar. State internal tetap kanonik Bahasa Indonesia, sedangkan seluruh teks UI, kartu, log, efek istirahat, dan float badge wajib tersedia lengkap di 6 locale aktif (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`) serta terverifikasi lewat `i18nAudit.test.ts` dan `tsc -b`.

## Bahasa
- Identifier kode: **English camelCase** (lihat glossary).
- Nilai data/enum dari sheet: **verbatim** (mis. `'Pagi'`, `'Tugas Akhir'`) — jangan diterjemahkan.
- Teks UI pemain: **Bahasa Indonesia santai khas mahasiswa ramah non-gamer**.
