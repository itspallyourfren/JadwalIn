---
trigger: always_on
---

# 03 — Game UI Guardrails (School Utility & Student Notebook)

Referensi rasa: UI game bertema perlengkapan sekolah, buku catatan mahasiswa, binder akademik, dan diary kuliah — **bukan** web app atau dashboard.
Pemain harus merasa sedang memainkan game simulasi RPG mahasiswa di atas meja belajar.

## Stage
- Satu **stage tetap 16:9** dengan resolusi desain **1920×1080**, di-scale agar muat (letterbox). **Tanpa scroll halaman**, tanpa layout responsif ala web (tanpa breakpoint `sm:`/`md:` untuk menyusun ulang layout).
- Komposisi berlapis (z-order tetap): `background art → karakter/meja → HUD → overlay/modal → toast/popup angka`.
- Konten yang panjang (deck, daftar tugas, log) memakai panel ber-scroll internal bergaya memo/buku catatan, bukan halaman scroll.

## DILARANG (tolak & perbaiki jika muncul)
- **Glassmorphism / Blur**: Dilarang menggunakan efek `backdrop-blur`, blur background, atau glow transparan.
- **Neon Oversaturation & Glow**: Dilarang menggunakan bayangan neon glow (`shadow-[0_0_..._glow]`), teks fosfor neon, atau aksen cyberpunk.
- **Gradasi Warna**: Dilarang menggunakan gradasi (`bg-gradient-*`, `linear-gradient`, `radial-gradient`, `conic-gradient`). Semua komponen wajib solid filled flat colors.
- **Neobrutalism**: Border hitam tebal offset + bayangan offset keras + warna neon flat mencolok.
- **Minimalist / Flat Web Default**: Latar putih/abu polos, `bg-white rounded-lg shadow p-4`, kartu Tailwind default, palet `gray-*`/`slate-*` sebagai identitas.
- **Dashboard Web**: Sidebar nav + grid kartu statistik + header bar ala admin panel; breadcrumb; navbar.
- **Elemen HTML Mentah**: `<table>` untuk data game, `<select>`/`<input type="range">`/checkbox tanpa styling game.
- **Copy Bergaya SaaS**: Hindari istilah seperti "Dashboard", "Submit", "Manage your tasks". Gunakan bahasa game mahasiswa ("Mulai Semester Baru", "Kerjakan!", "Istirahat Dulu", "Kumpulkan").

## WAJIB (Simplistic School Utility & Student Notebook)
- **Material Lembaran Kertas & Buku Catatan (Flat Paper Sheet)**: Panel memo/binder bertema kertas tebal solid tanpa blur (`#FAF6EE`, `#F5EFE6`, `#F4EBE1`) dengan garis tepi solid (`#D4C3A3`, `#CBB59D`) dan aksen kayu/kopi (`#3D2614`, `#5C3D24`).
- **Lapisan Latar Berwarna Wajib**: Setiap screen wajib memiliki `CrystalBackdrop` (art latar kampus/kos asli + scrim hangat warna kopi transparan solid) agar teks terbaca jelas dan kontras tanpa memerlukan efek blur kaca.
- **Satu Font Tunggal**: Seluruh tipografi antarmuka (judul, angka, label, body) HANYA menggunakan **Plus Jakarta Sans**. Dilarang font display kedua atau font-mono.
- **Micro-Interactions (Clean Flat Sheet Button)**: Tombol interaktif menggunakan warna solid kontras tinggi dengan feedback scale halus, dan efek kilas cahaya flat putih ber-opacity rendah (`.flat-sheen`) saat hover tanpa glow/bayangan offset.
- **Tinta Akademik Terukur**: Gauge linear untuk Energi (`#92400E` di atas `#FEF3C7`), Joy (`#991B1B` di atas `#FEE2E2`), Stres (`#3730A3` di atas `#E0E7FF`), Pemahaman (`#075985` di atas `#E0F2FE`), dan Beban Mental (`#6B21A8` di atas `#F3E8FF`).
- **Kartu Teknik Fisik Berilustrasi Utuh**: Menggunakan langsung gambar kartu asli dari `public/assets/cards/` tanpa frame HTML buatan, hover lift + tilt responsif, redup jika tidak dapat dimainkan.
- **Penulisan Teknis Padat (To-The-Point)**: Seluruh deskripsi efek kartu, istirahat, dan kondisi diringkaskan secara padat dan langsung menyebutkan dampak angka stat.

## Design Tokens
- Semua warna, font, radius, shadow didefinisikan di `src/index.css` (`@theme`).
- Warna Kertas & Memo: `--color-paper-cream`, `--color-paper-warm`, `--color-paper-desk`, `--color-paper-line`.
- Warna Kopi & Bumi: `--color-coffee-dark`, `--color-coffee-roast`, `--color-coffee-umber`, `--color-leather-cedar`, `--color-peanut-tan`.
- Warna Teks: `--color-ink` (`#3D2614`), `--color-ink-muted` (`#7A583A`), `--color-ink-faint` (`#A38262`).
- Warna Stat: `--color-energy`, `--color-joy`, `--color-stress`, `--color-understanding`, `--color-burden`.
- Rarity: `--color-rarity-sangat-rendah` … `--color-rarity-tinggi`.

## Motion (Framer Motion)
- Preset animasi bersama didefinisikan sekali dan dipakai ulang.
- Durasi UI 150–350 ms; transisi layar halus horizontal slide-fade.
- Hormati `prefers-reduced-motion`: matikan gerakan getar, pertahankan perubahan state.

## Aksesibilitas Minimum
- Teks kontras WCAG AA terhadap latarnya.
- Shortcut: `Tab` = sidebar akademik, `Esc` = pause. Semua tombol dapat difokus.
