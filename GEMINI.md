# Jadwal-In! — Project Constitution (Always On)

Game: Deckbuilding · Roguelike · Story · Single Player · Multiple Choice · Multiple Ending · RPG Mahasiswa.
Stack terkunci: **Vite + React + TypeScript (.tsx) + Tailwind CSS + Framer Motion + Zustand (persist)**.
Visual: **Modern Anime Game UI** — ini GAME, bukan website.

Detail aturan ada di `.agents/rules/`:
- `01-architecture.md` — struktur folder, batas file, dependency, state.
- `02-naming-glossary.md` — nama variabel, ID, tipe, konstanta (WAJIB dicek sebelum menamai apa pun).
- `03-game-ui.md` — guardrail visual anime game UI.

## 11 Hukum Tidak Bisa Ditawar

1. **Sumber kebenaran = Google Sheets** (12 sheet). Jangan mengarang angka/mekanik. Ambigu atau kontradiktif → TANYA user, jangan menebak.
2. **Batas file kode maks 500 baris (YAGNI).** Hindari over-splitting atau membuat belasan file kecil prematur. Pecah file hanya jika mendekati batas 500 baris atau memang memiliki tanggung jawab arsitektur yang berbeda.
3. **Nama = glossary.** Identifier dan ID hanya boleh dari `02-naming-glossary.md`. Nama baru → tambahkan ke glossary DULU, baru dipakai.
4. **Logika game = fungsi murni di `src/engine/`.** Komponen React tidak boleh menghitung formula game.
5. **Dilarang UI ala web**: dashboard, glassmorphism, neobrutalism, minimalist flat, tabel HTML, halaman scroll.
6. **Tidak ada dependency baru** di luar stack tanpa persetujuan eksplisit user.
7. **YAGNI (Ponytail)**: tidak ada abstraksi, wrapper, factory, barrel file, atau "persiapan masa depan" yang tidak diminta.
8. **Edit > buat baru.** Cek file/fungsi yang sudah ada sebelum membuat yang baru.
9. **Semua acak lewat `src/engine/rng.ts`** (seeded) agar run bisa di-save/load secara deterministik.
10. **Definition of Done**: `npx tsc --noEmit` bersih, tes engine terkait lulus, tidak ada file > 500 baris, tidak ada nama di luar glossary.
11. **Git Guardrail**: Jangan pernah commit/merge/push ke `main` tanpa perintah eksplisit dari user. Selalu push commit ke branch `development` sebagai backup.

## Bahasa
- Identifier kode: **English camelCase** (lihat glossary).
- Nilai data/enum dari sheet: **verbatim** (mis. `'Pagi'`, `'Tugas Akhir'`) — jangan diterjemahkan.
- Teks UI pemain: **Bahasa Indonesia** (santai, khas mahasiswa).
