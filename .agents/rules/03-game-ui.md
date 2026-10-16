---
trigger: always_on
---

# 03 — Game UI Guardrails (Modern Anime Game UI)

Referensi rasa: UI menu/HUD gacha & JRPG modern (Genshin, Honkai Star Rail, Blue Archive, Persona 5, Arknights) — **bukan** web app.
Pemain harus merasa sedang memainkan game, bukan mengisi formulir.

## Stage
- Satu **stage tetap 16:9** dengan resolusi desain **1920×1080**, di-scale agar muat (letterbox). **Tanpa scroll halaman**, tanpa layout responsif ala web (tanpa breakpoint `sm:`/`md:` untuk menyusun ulang layout).
- Komposisi berlapis (z-order tetap): `background art → karakter/meja → HUD → overlay/modal → toast/popup angka`.
- Konten yang panjang (deck, daftar tugas) memakai panel ber-scroll internal bergaya game, bukan halaman scroll.

## DILARANG (tolak & perbaiki jika muncul)
- **Dashboard**: sidebar nav + grid kartu statistik + header bar ala admin panel; breadcrumb; navbar.
- **Neon Oversaturation**: glow neon yang menyilaukan (`shadow-[0_0_..._glow]`), warna teks neon fosfor yang merusak kontras.
- **Badge / Pill Tag Klise**: dilarang membuat badge, pill-badge, atau tag kapsul klise (`rounded-full px-3 py-1 bg-amber-500/20 text-xs`) dalam bentuk apa pun.
- **Neobrutalism**: border hitam tebal + bayangan offset keras + warna flat mencolok.
- **Minimalist / flat web**: latar putih/abu polos, `bg-white rounded-lg shadow p-4`, kartu Tailwind default, palet `gray-*`/`slate-*` sebagai identitas.
- Elemen HTML mentah yang tampil "web": `<table>` untuk data game, `<select>`/`<input type="range">`/checkbox tanpa styling game, link biru bergaris bawah.
- Copy bergaya SaaS ("Dashboard", "Submit", "Manage your tasks"). Gunakan bahasa game Indonesia ("Mulai Semester Baru", "Kerjakan!", "Istirahat Dulu").

## WAJIB (Crystal Glass Geometric — Biru (primary) + Oranye→Kuning logo (secondary))
- **Material Crystal Glass**: panel kaca kristal tembus pandang dengan gradien tint biru + highlight putih (`glass` / `glass-strong` / `glass-accent`), `backdrop-filter: blur(...) saturate(...)`, dan stroke SVG garis tepi kristal tajam.
- **Lapisan Latar Berwarna Wajib**: setiap screen wajib memiliki `CrystalBackdrop` (art + gradien biru + blob cahaya + kristal melayang) agar efek blur kaca terlihat nyata. Dilarang kaca di atas latar hitam/polos.
- **Satu Font Tunggal**: seluruh tipografi antarmuka (judul, angka, label, body) HANYA menggunakan **Plus Jakarta Sans**. Dilarang font display kedua atau font-mono.
- **Panel bersudut/miring geometrik**: komponen `GlassPanel` dengan ragam `GlassShape` (cutTR, cutBL, cutBoth, parallelogram, chevron, hexagon, diamond, shard). Stroke tepi tajam via SVG overlay tanpa mematikan backdrop-filter.
- **Tipografi terukur & bersih**: font Plus Jakarta Sans tebal untuk judul/angka (`--color-ink` di atas panel biru, `--color-blue-abyss` di atas aksen oranye-kuning); teks sekunder `--color-ink-muted`.
- **Gauge game linear terukur** untuk Energi/Joy/Stres/Beban Mental: bar linear atau bersegmen dengan ikon, warna tematik kalem tanpa neon, animasi isi/kurang, delta angka melayang (`+3`, `-2`).
- **Kartu teknik fisik berilustrasi utuh**: menggunakan langsung gambar kartu asli dari `public/assets/cards/` tanpa frame HTML buatan, hover lift + 3D tilt responsif, redup jika tidak dapat dimainkan.
- **Feedback "juicy"**: scale/press pada tombol, shake saat penalti, flash/partikel saat tugas `COMPLETED`, banner transisi babak/cycle/chapter.
- **Transisi layar**: dengan `AnimatePresence` menggunakan animasi **Smooth Slide-Fade Horizontal** (durasi 350ms, easeOut). Opacity/animasi diterapkan pada layer latar/anak, bukan membungkus elemen kaca yang mematikan backdrop-filter.
- **Karakter (portrait/sprite/splash)**: hadir di layar utama, character select, dan dialog event — bukan sekadar avatar bulat kecil.

## Design Tokens
- Semua warna, font, radius, shadow didefinisikan **sekali** di `src/index.css` (`@theme`). **Dilarang hex/rgb mentah di komponen.**
- Warna utama Biru: `--color-blue-abyss`, `--color-blue-deep`, `--color-blue-core`, `--color-blue-sky`, `--color-blue-ice`.
- Warna aksen Oranye→Kuning: `--color-accent-orange`, `--color-accent-amber`, `--color-accent-yellow`.
- Kaca & teks: `--color-glass-tint`, `--color-glass-tint-strong`, `--color-glass-edge`, `--color-glass-edge-soft`, `--color-ink`, `--color-ink-muted`.
- Warna stat tetap konsisten di seluruh game: token `--color-energy`, `--color-joy`, `--color-stress`, `--color-understanding`, `--color-burden`.
- Frame rarity: token `--color-rarity-sangat-rendah` … `--color-rarity-tinggi` (urutan sesuai `Rarity`).

## Motion (Framer Motion)
- Preset animasi bersama didefinisikan sekali (mis. `src/components/motion.ts`) dan dipakai ulang — jangan menulis ulang angka spring di tiap komponen.
- Durasi UI 150–400 ms; sidebar slide-in 300 ms ease-out (sesuai sheet PG-04).
- Hormati `prefers-reduced-motion`: matikan shake/partikel, pertahankan perubahan state.
- Animasi tidak boleh memblokir input lebih dari 600 ms, kecuali sinematik ending (PG-11).

## Aksesibilitas Minimum
- Teks kontras WCAG AA terhadap latarnya (beri plate/gradient di belakang teks di atas art).
- Shortcut sheet: `Tab` = sidebar akademik, `Esc` = pause. Semua tombol bisa difokus & terlihat state fokusnya (bergaya game).
- Informasi tidak hanya lewat warna (tambahkan ikon/angka).

## Placeholder Aset
Selama art belum ada: gunakan bentuk/gradient bertema + label jelas `[ART: nama-aset]`. Jangan pakai foto stok atau layout web sebagai pengganti.
