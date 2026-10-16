# Jadwal-In! — Roguelike RPG Mahasiswa 🎓🎴

> **"Kendalikan energimu, atur jadwalmu, dan pertaruhkan kewarasanmu demi selembar ijazah!"**

**Jadwal-In!** adalah game single-player *Deckbuilding Roguelike RPG* bertema kehidupan perkuliahan mahasiswa di Indonesia. Kamu berperan sebagai mahasiswa semester akhir yang harus bertahan selama 16 siklus (hari), menyeimbangkan energi, kebahagiaan (*joy*), dan stres, sembari menyelesaikan setumpuk tugas kuliah, tugas akhir (skripsi), serta kuliah umum demi meraih kelulusan impian.

---

## 🌟 Fitur Utama

- **Deckbuilding Siklus Mahasiswa:** Bangun kombinasi kartu teknik belajar, istirahat, dan strategi adaptif untuk mengatasi beban mental tugas.
- **Sistem 3 Stat Kritis:** 
  - ⚡ **Energi (0–10):** Stamina untuk memainkan kartu teknik dan menghadiri perkuliahan.
  - ❤️ **Joy (0–10):** Kesehatan mental dan mood. Jika mencapai 0 selama 4 babak beruntun, kamu mengalami *Apathy Drop-Out*.
  - ⚠️ **Stres (0–10):** Tekanan akademis. Jika mencapai $\ge 10$ selama 3 babak beruntun, kamu akan terkena *Total Burnout*.
- **6 Karakter Mahasiswa Unik:**
  - **Raden (Ilmu Komunikasi):** Ahli diplomasi dan networking.
  - **Nirmala (Sastra Indonesia):** Ahli literasi, stabil dalam pemahaman materi.
  - **Celyn (Desain Komunikasi Visual):** Master kartu visual dengan burst pemahaman tinggi.
  - **Fabian (Manajemen Bisnis):** Ahli efisiensi beban mental dan delegasi.
  - **Divan (Pendidikan Matematika):** Konsisten dan terstruktur dalam pemecahan masalah.
  - **Sheva (Teknik Informatika):** Problem solver dengan kapabilitas pengerjaan tugas ekstrem.
- **The 85% Rule (Clutch Submission):** Mekanik penyelamat Tugas Akhir saat batas waktu semakin mendesak.
- **Multiple Endings (10 Variasi Ending):** Dari predikat tertinggi *Mahakarya Paripurna (Cum Laude S-Tier)* hingga *Aktivis Kampus*, *Lulus Tertatih*, maupun *Drop-Out*.
- **Interactive Tutorial Mode:** Panduan langkah demi langkah interaktif (*step-by-step onboarding*) bagi pemain baru dengan integrasi Driver.js.
- **Modern Anime Game UI:** Desain antarmuka *Crystal Glass Geometric* dengan rasio tetap 16:9 (1920×1080 design stage), audio imersif (BGM & SFX), serta transisi animasi halus.

---

## 🛠️ Tech Stack & Arsitektur

Game ini dibangun dengan arsitektur web modern yang dirancang menyerupai *game console/desktop HUD*:

- **Frontend Core:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (Strict mode, pure union types)
- **Bundler & Tooling:** [Vite](https://vite.dev/)
- **Styling & Design Tokens:** [Tailwind CSS v4](https://tailwindcss.com/) dengan material *Crystal Glass* tematik
- **State Management:** [Zustand](https://github.com/pmndrs/zustand) (dengan sinkronisasi `persist` lokal)
- **Animasi:** [Framer Motion](https://www.framer.com/motion/)
- **Testing:** [Vitest](https://vitest.dev/) (100% tes murni untuk game engine & formula)
- **Tutorial Onboarding:** [Driver.js](https://driverjs.com/)

---

## 📂 Struktur Proyek

```
JadwalIn/
├── docs/                 # Dokumentasi PRD, SPEC, laporan simulasi 100x & 250x
├── production/           # Standalone Production Build siap unggah (itch.io / web host)
│   ├── assets/           # Bundled JS, CSS, gambar, BGM, dan SFX
│   ├── index.html        # Entry point web game
│   └── README.md         # Panduan deployment itch.io
├── prototype/            # Source code aplikasi Vite & engine
│   ├── public/assets/    # Aset statis asli (audio, background, kartu, sprite karakter)
│   ├── scripts/          # Skrip sinkronisasi data sheet & simulasi headless
│   └── src/
│       ├── components/   # Komponen UI game reusable (GlassPanel, TopBar, Tutorial)
│       ├── data/         # Data karakter, kartu, tugas, konstanta, dan tipe TS
│       ├── engine/       # Fungsi murni engine game (deck, formula, grade, rng)
│       ├── screens/      # Halaman layar game (MainMenu, Gameplay, Ending, dll.)
│       └── store/        # Zustand state store (useGameStore, useSettingsStore)
└── sheet.xlsx            # Master Google Sheets data game
```

---

## 🚀 Memulai Pengembangan (Local Development)

### Prasyarat
- [Node.js](https://nodejs.org/) (versi 18+)
- `npm` atau package manager favoritmu

### Langkah Instalasi
1. Clone repositori ini:
   ```bash
   git clone https://github.com/itspallyourfren/JadwalIn.git
   cd JadwalIn/prototype
   ```

2. Instal dependensi:
   ```bash
   npm install
   ```

3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
   Buka peramban di `http://localhost:5173`.

4. Menjalankan Unit Test Game Engine:
   ```bash
   npm test
   ```

5. Membangun Bundel Produksi:
   ```bash
   npm run build
   ```

---

## 🎮 Kesiapan Rilis Produksi (itch.io)

Folder [`production/`](./production/) sudah disiapkan sebagai bundel produksi yang bersih dan mandiri (*standalone build*):
1. Zip seluruh isi folder `production/` menjadi file `.zip`.
2. Buka dashboard proyek di [itch.io](https://itch.io/), pilih jenis proyek **HTML**.
3. Unggah file zip dan aktifkan centang *"This file will be played in the browser"*.
4. Atur resolusi layar ke **1280×720** atau **1920×1080** (rasio 16:9).

---

## 📊 Hasil Uji Simulasi Headless (250 Run)

Untuk memastikan keseimbangan permainan (*game balancing*) yang adil dan menyenangkan, game telah melalui simulasi headless otomatis sebanyak **250 run** tanpa crash:
- **Tingkat Kelulusan (Win Rate):** **96.0%** (240 menang / 10 kalah)
- **Rata-rata IPK:** **3.30** (Rentang: 1.83 s.d. 4.00)
- **Mahakarya Paripurna (Cum Laude S-Tier):** **77 run (30.8%)**
- **Risiko Burnout:** **3.6%** (Menjaga tensi roguelike tetap menantang)

Laporan lengkap dapat dibaca pada [docs/REPORT_SIMULASI_250X.md](./docs/REPORT_SIMULASI_250X.md).

---

## 📜 Lisensi & Kredit

Hak cipta © 2026 Tim Pengembang Jadwal-In!. Dibuat dengan cinta untuk seluruh mahasiswa yang sedang berjuang menyelesaikan studinya.
