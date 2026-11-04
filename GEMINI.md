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

## 15 Hukum Tidak Bisa Ditawar

1. **Sumber kebenaran = Google Sheets** (12 sheet). Jangan mengarang angka/mekanik. Ambigu atau kontradiktif → TANYA user, jangan menebak.
2. **Batas file kode maks 750 baris (YAGNI).** Hindari over-splitting atau membuat belasan file kecil prematur. Pecah file hanya jika mendekati batas 750 baris atau memang memiliki tanggung jawab arsitektur yang berbeda. Aturan batas baris ini hanya berlaku untuk file codingan (TypeScript/TSX); file data (JSON), file khusus copywriting/teks narasi, dan dokumentasi dikecualikan.
3. **Nama = glossary.** Identifier dan ID hanya boleh dari `02-naming-glossary.md`. Nama baru → tambahkan ke glossary DULU, baru dipakai.
4. **Logika game = fungsi murni di `src/engine/`.** Komponen React tidak boleh menghitung formula game.
5. **Dilarang UI ala web**: dashboard, glassmorphism, neobrutalism, minimalist flat, tabel HTML, halaman scroll.
6. **Tidak ada dependency baru** di luar stack tanpa persetujuan eksplisit user.
7. **YAGNI (Ponytail)**: tidak ada abstraksi, wrapper, factory, barrel file, atau "persiapan masa depan" yang tidak diminta.
8. **Edit > buat baru.** Cek file/fungsi yang sudah ada sebelum membuat yang baru.
9. **Semua acak lewat `src/engine/rng.ts`** (seeded) agar run bisa di-save/load secara deterministik.
10. **Definition of Done**: `npx tsc --noEmit` bersih, tes engine terkait lulus, tidak ada file codingan > 750 baris, tidak ada nama di luar glossary.
11. **Git Guardrail**: Jangan pernah commit/merge/push ke `main` tanpa perintah eksplisit dari user. Selalu push commit ke branch `development` sebagai backup.
12. **Bahasa Ramah Non-Gamer & Bebas Aljabar**: Seluruh teks in-game, panduan, tombol, dan tooltip wajib memakai istilah kehidupan kampus nyata (`Laci Tugas`, `Istirahat Sejenak`, `Cari Ide Lain [R]`, `+ TARUH DI MEJA`, `Kembalikan ke Laci`, `Kumpulkan Sekarang!`, `Aturan 85% (Kumpul Nekat)`). Dilarang keras menampilkan formula aljabar mentah atau jargon gamer teknis (`Dossier`, `Reroll`, `Turn-In`, `Drafting`, `Thinning`).
13. **Larangan Simbol Kode & Ending Teknis**: Dilarang keras memunculkan kode teknis database/sistem (seperti `END_01`, `END_07`, `TSK-0101`, `CHR-01`) atau menyebut istilah "Ending" di dalam narasi cerita, dialog, kartu, kondisi, dan gameplay pemain. Di menu Galeri Ending, sebutan wajib ramah awam: **`Ending 1`**, **`Ending 2`**, s.d. **`Ending 10`** (bukan simbol `END_xx`).
14. **Standar Tipografi & Dimensi Anti-Kecil (Skala Laptop ~0.667x)**: Dilarang keras memakai teks mikro (`text-[8px]`, `text-[9px]`, `text-[10px]`) pada elemen gameplay, narasi, nama matkul, efek kartu, stat, atau tombol. Stage 1920×1080 di-scale down di layar laptop pemain (faktor ~0.667x). Bodi/deskripsi/efek minimal `text-base` (16px) atau `text-sm` (14px) sekunder; badge/tag minimal `text-xs font-black`; judul seksi/kartu minimal `text-lg` s.d. `text-xl`; angka vitalitas minimal `text-xl font-black`. Komponen yang di-upscale wajib menyesuaikan koordinat/offset layout sekitarnya agar bebas tabrakan (zero collision).
15. **Driver.js & Tutorial Modal Guardrail**: Semua modal atau kartu pop-up yang menjadi target spotlight Driver.js wajib memiliki `onClick`, `cursor-pointer`, dan `pointer-events-auto` langsung pada elemen ID yang ditargetkan. Event listener interaktif tutorial wajib menggunakan capturing listener (`window.addEventListener(..., true)`) agar klik tidak ditelan oleh overlay Driver.js, dan selektor ID wajib sinkron persis dengan ID elemen DOM.

## Bahasa
- Identifier kode: **English camelCase** (lihat glossary).
- Nilai data/enum dari sheet: **verbatim** (mis. `'Pagi'`, `'Tugas Akhir'`) — jangan diterjemahkan.
- Teks UI pemain: **Bahasa Indonesia santai khas mahasiswa ramah non-gamer**.
