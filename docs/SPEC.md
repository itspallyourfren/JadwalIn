# SPEC — Optimisasi Mobile, Tablet & Fullscreen Experience Jadwal-In!

## 1. Executive Summary & Objective
Mengoptimalkan pengalaman bermain **Jadwal-In!** agar dapat dimainkan secara mulus, nyaman, dan ramah sentuhan (*touch-friendly*) di perangkat **Tablet (iPad 4:3, Android 16:10)** dan **Smartphone Landscape (19.5:9, 20:9)**, termasuk penambahan fitur **Tombol Fullscreen (Layar Penuh)** di Menu Utama, Pause Menu, dan Pengaturan, serta mekanisme **Tap-to-Inspect Kartu** untuk mencegah salah klik pada layar sentuh.

---

## 2. Success Metrics & Non-Functional Requirements
1. **Zero UI Clipping / Collision**: Tidak ada tombol, teks, atau kartu yang terpotong notch, dynamic island, atau browser chrome pada rasio aspek 4:3 hingga 21:9.
2. **Touch Safety**: Kartu di tangan tidak langsung tereksekusi tanpa konfirmasi; pemain di perangkat sentuh dapat membaca detail efek kartu terlebih dahulu sebelum meletakkannya di meja.
3. **Immersive Fullscreen**: Fitur fullscreen satu ketukan menyembunyikan browser navigation bar pada browser yang mendukung (Android Chrome, iPadOS 17+), disertai panduan untuk iOS Safari di iPhone.
4. **Seamless Audio Unlock**: Audio efek (SFX) dan ambience otomatis aktif pada ketukan pertama di mana saja tanpa error autoplay policy browser.
5. **Performance & Memory**: 60 FPS pada mobile viewport, tanpa layout shift atau elastic bounce scroll pada panggung game.
6. **Strict Codebase Constitution**: Mematuhi batas 1.000 baris per file, zero web dashboard look, zero dependencies baru, dan 100% Vitest pass.

---

## 3. Scope of Changes (Keseluruhan Game)

### A. Stage Shell & Viewport Engine
- `src/engine/viewport.ts`: Pembaruan dan pengujian murni untuk penyesuaian panggung fleksibel (4:3 s.d. 21:9).
- `src/components/StageContainer.tsx`: 
  - Penambahan tombol aksi "Buka Layar Penuh & Putar" di overlay orientasi Portrait.
  - Listener penangkap audio unlock pada sentuhan pertama (`soundManager.unlock()`).
  - Penanganan safe area insets (`env(safe-area-inset-*)`).
- `index.html` & `src/index.css`:
  - `viewport-fit=cover`, `maximum-scale=1.0, user-scalable=no`.
  - CSS rule `touch-action: manipulation`, `overscroll-behavior: none`, `-webkit-touch-callout: none`.

### B. Fullscreen Management Module
- `src/engine/fullscreen.ts`: Utility murni untuk deteksi status fullscreen, cross-browser request/exit fullscreen, dan penguncian orientasi landscape.
- `src/screens/MainMenuScreen.tsx` (PG-01): Tombol Fullscreen di pojok kiri bawah.
- `src/screens/PauseMenu.tsx` (PG-10): Tombol Fullscreen di dalam jajaran menu jeda.
- `src/screens/AudioSettingsModal.tsx` (PG-09): Seksi "Tampilan & Layar Penuh" dengan toggle aktif/nonaktif dan catatan instruksi platform.

### C. Touch Card Interaction (Tap-to-Inspect)
- `src/components/CardDetailTouchModal.tsx`: Modal pop-up sentuh detail kartu berukuran proporsional yang memuat ilustrasi fisik, biaya, nama, deskripsi to-the-point, serta tombol "+ TARUH DI MEJA" dan "TUTUP".
- `src/components/CardFan.tsx`: Integrasi deteksi perangkat sentuh / mobile untuk memicu pop-up inspeksi saat kartu tangan diketuk pertama kali (alih-alih langsung ditaruh di meja tanpa terbaca).
- Desktop mouse hover tetap berjalan normal tanpa gangguan.

### D. Layout Audit & Modal Adaptability Across PG-01 to PG-11
- PG-01 Menu Utama: Posisi anchor kiri (Anna/Teaser) dan kanan (Planner/Tombol) dengan safe margin.
- PG-02 & PG-02B Pemilihan Karakter: Padding scrollable roster dan tombol konfirmasi mudah dijangkau jempol.
- PG-03 Gameplay HUD: Keseimbangan TopBar, Docket, dan BottomControls di panggung vertikal lega (4:3) maupun panggung horizontal lebar (20:9).
- PG-04 Laci Akademik: Touch scrolling mulus dan tombol silang/kembali besar.
- PG-05 s.d. PG-08 Modals: Memastikan `max-h-[90vh]` dan flex overflow internal agar tidak ada tombol tertelan di HP landscape berlayar pendek (~360px).
- PG-11 Ending Screen: Tata letak transkrip dan tombol kembali ke menu fit dalam satu tampilan panggung.

---

## 4. Explicit Out-of-Scope Boundaries
- Tidak mengubah aturan/formula matematika game (balancing, probabilitas, skoring IPK).
- Tidak mengubah mode Portrait menjadi mode gameplay vertikal native (gameplay tetap terkunci pada format landscape meja belajar 16:9/adaptif).
- Tidak menambahkan dependensi eksternal baru (YAGNI).
