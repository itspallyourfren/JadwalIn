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

## 16 Hukum Tidak Bisa Ditawar

1. **Sumber kebenaran = Google Sheets** (12 sheet). Jangan mengarang angka/mekanik. Ambigu atau kontradiktif → TANYA user, jangan menebak.
2. **Batas file kode maks 1.000 baris (YAGNI).** Hindari over-splitting atau membuat belasan file kecil prematur; pecah file hanya jika mendekati batas 1.000 baris atau memiliki tanggung jawab arsitektur berbeda. Melewati 1.000 baris wajib seizin user karena kompleksitas sistem (pengecualian resmi saat ini: `expertActionsHelper.ts`). Dilarang keras memadatkan import/kode secara paksa hanya demi mengakali angka baris. Batas ini hanya berlaku untuk file codingan (TS/TSX/CSS); file data (JSON), copywriting/narasi, dan dokumentasi dikecualikan.
3. **Nama = glossary.** Identifier dan ID hanya boleh dari `02-naming-glossary.md`. Nama baru → tambahkan ke glossary DULU, baru dipakai.
4. **Logika game = fungsi murni di `src/engine/`.** Komponen React tidak boleh menghitung formula game.
5. **Dilarang UI ala web**: dashboard, glassmorphism, neobrutalism, minimalist flat, tabel HTML, halaman scroll.
6. **Tidak ada dependency baru** di luar stack tanpa persetujuan eksplisit user.
7. **YAGNI (Ponytail)**: tidak ada abstraksi, wrapper, factory, barrel file, atau "persiapan masa depan" yang tidak diminta.
8. **Edit > buat baru.** Cek file/fungsi yang sudah ada sebelum membuat yang baru.
9. **RNG Gameplay Deterministik (`src/engine/rng.ts`)**: Seluruh mekanik dan outcome gameplay (draw, reroll, event, istirahat, grade, efek karakter) wajib lewat seeded RNG agar run deterministik. `Math.random()` hanya boleh dipakai untuk kebutuhan non-gameplay/kosmetik (ID unik log `act-...`, jitter visual kartu, atau pembangkitan seed awal).
10. **Definition of Done**: `npm run build` (`tsc -b && vite build`) bersih, `npm test -- --run` lulus 100%, tidak ada file codingan > 1.000 baris tanpa izin user, tidak ada nama di luar glossary.
11. **Git Guardrail 3-Tier Workflow & Kebersihan Commit**: Alur kerja repositori memiliki 3 tingkatan terkunci:
    - **`prototype` (Active Working & Experimentation Branch)**: Seluruh proses koding, penambahan fitur, eksperimen visual, dan testing harian dilakukan di sini. Perintah `npm run dev` dan lingkungan kerja harian wajib mengarah ke branch ini.
    - **`development` (Staging / Production Candidate)**: Salinan bersih (*exact copy*) hasil akhir dari `prototype` yang sudah teruji stabil dan siap diverifikasi sebelum rilis ke `main`. Bebas dari fitur/kode preview eksperimen yang belum final.
    - **`main` (Production - Strictly Protected)**: DILARANG KERAS melakukan commit, merge, atau push ke `main` tanpa perintah eksplisit dari user.
    Setiap commit wajib hanya men-stage file yang relevan dengan tugas aktif (`git add <file-spesifik>`, dilarang menyapu bersih WIP fitur lain), dan wajib menyertakan file aset baru (`.webp`/`.png`/audio) yang di-import agar tidak 404.
12. **Bahasa Ramah Non-Gamer & Bebas Aljabar**: Seluruh teks in-game, panduan, tombol, dan tooltip wajib memakai istilah kehidupan kampus nyata (`Laci Tugas`, `Istirahat Sejenak`, `Cari Ide Lain [R]`, `+ TARUH DI MEJA`, `Kembalikan ke Laci`, `Kumpulkan Sekarang!`, `Aturan 85% (Kumpul Nekat)`). Dilarang keras menampilkan formula aljabar mentah atau jargon gamer teknis (`Dossier`, `Reroll`, `Turn-In`, `Drafting`, `Thinning`).
13. **Larangan Simbol Kode & Ending Teknis**: Dilarang keras memunculkan kode teknis database/sistem (seperti `END_01`, `END_07`, `TSK-0101`, `CHR-01`) atau menyebut istilah "Ending" di dalam narasi cerita, dialog, kartu, kondisi, dan gameplay pemain. Di menu Galeri Ending, sebutan wajib ramah awam: **`Ending 1`**, **`Ending 2`**, s.d. **`Ending 10`** (bukan simbol `END_xx`).
14. **Standar Tipografi & Dimensi Anti-Kecil (Skala Laptop ~0.667x)**: Dilarang keras memakai teks mikro (`text-[8px]`, `text-[9px]`, `text-[10px]`, `text-[11px]`) pada komponen atau fitur baru (bodi/efek minimal `text-base` atau `text-sm` sekunder; badge minimal `text-xs font-black`; judul minimal `text-lg`–`text-xl`; vitalitas minimal `text-xl font-black`). **Aturan Transisi (Freeze Layout Lama)**: Untuk file lama yang sudah berjalan stabil, jangan mengubah ukuran font-nya secara sepihak saat bugfix agar layout tidak bergeser—hanya ubah jika diminta user. Komponen yang di-upscale wajib menyesuaikan koordinat/offset tetangganya agar bebas tabrakan (*zero collision*).
15. **Driver.js & Tutorial Modal Guardrail**: Semua modal atau kartu pop-up yang menjadi target spotlight Driver.js wajib memiliki `onClick`, `cursor-pointer`, dan `pointer-events-auto` langsung pada elemen ID yang ditargetkan. Event listener interaktif tutorial wajib menggunakan capturing listener (`window.addEventListener(..., true)`) agar klik tidak ditelan oleh overlay Driver.js, dan selektor ID wajib sinkron persis dengan ID elemen DOM.
16. **Protokol Kartu Teknik Fisik (Maksimal 1 Kalimat & Anti-Rumus WYSIWYG)**: Teks deskripsi kartu pada ilustrasi/kartu fisik (`FigmaCardView`) **wajib maksimal 1 kalimat** naratif kehidupan kampus dan **dilarang keras mencantumkan rumus aljabar, persentase hitungan, atau formula matematika**. Seluruh detail teknis dan efek khusus hanya dicantumkan di panel pendamping `CardInspectorPanel` (`specialEffect`). Angka 5-stat pada kartu fisik wajib murni WYSIWYG real-time (`calcEffectiveCardStats`) yang reaktif mengikuti tugas yang sedang dipilih di meja (`selectedTaskId`), disertai feedback visual *Soft Breathing Pulse* (1.8s) hijau (*buff*) atau merah (*debuff*).

## Bahasa
- Identifier kode: **English camelCase** (lihat glossary).
- Nilai data/enum dari sheet: **verbatim** (mis. `'Pagi'`, `'Tugas Akhir'`) — jangan diterjemahkan.
- Teks UI pemain: **Bahasa Indonesia santai khas mahasiswa ramah non-gamer**.
