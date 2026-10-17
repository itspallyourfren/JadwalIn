# Spesifikasi Redesign Result & Ending Screen (PG-11)

**Arsitektur:** Two-Stage Reveal (Sinematik Ending → Rapor Akademik & Refleksi MAPS-15)  
**Tujuan:** Memperbaiki keterbacaan (readability), mempertegas hierarki visual (visual hierarchy), dan menghilangkan kesan berantakan tanpa melanggar Konstitusi Anime Game UI.

---

## 1. Masalah Utama & Solusi Desain

| Masalah yang Dialami | Akar Masalah | Solusi Terarah (Two-Stage Reveal) |
|---|---|---|
| **1. Readability Kurang** | Teks berukuran 10–11px terlalu padat, font miring (italic) rapat, kontras teks sekunder tipis di atas kaca transparan. | **Stage 1:** Epilog cerita berukuran 15–16px dengan `leading-relaxed` di atas pelat kaca solid gelap (`bg-[#061638]/90`).<br>**Stage 2:** Ukuran font label minimal 12–13px, angka metrik 24–56px tebal, kartu-kartu diberi padding dan kontras tinggi. |
| **2. Hierarki Visual Berantakan** | Terlalu banyak elemen bersaing di satu layar (Avatar, Ending Title, Tab, Status Kelulusan, Rank Hexagon, IPK, Skor, Daftar Tugas, Epilog, Quote). | **Pemisahan 2 Tahap (Two-Stage Reveal):**<br>• **Tahap 1 (Sinematik Ending):** Fokus emosional pada karakter, predikat kelulusan, Tier Rank, dan epilog cerita.<br>• **Tahap 2 (Rapor Akademik):** Fokus rasional pada nilai mata kuliah, tugas, dan refleksi MAPS-15. |

---

## 2. Struktur Dua Tahap (Two-Stage Reveal)

```mermaid
flowchart LR
    EndingTrigger[Game Selesai / Game Over] --> Stage1[Tahap 1: Sinematik Ending & Epilog Cerita]
    Stage1 -- "Buka Rapor Akademik & Refleksi →" --> Stage2[Tahap 2: Rapor Akademik & MAPS-15]
    Stage2 -- "Lihat Cerita Ending Lagi" --> Stage1
    Stage2 -- "Kembali ke Menu Utama" --> MainMenu[Main Menu Screen]
```

### Tahap 1: Sinematik Ending & Epilog Cerita (`STAGE_CLIMAX`)
- **Panggung Visual (Kiri):**
  - Ilustrasi karakter 1:1 splash art berukuran masif dengan dynamic aura halo bertema warna karakter.
  - Nama karakter, jurusan, dan fakultas dalam kartu kristal elegan di sudut bawah.
- **Konsol Cerita (Kanan):**
  - **Banner Status & Rank:** Status Kelulusan (`SEMESTER LULUS` warna emerald / `SEMESTER GUGUR` warna crimson) + Ending Title tebal + Hexagon Tier Rank raksasa (S/A/B/C/F).
  - **Kotak Epilog Naratif:** Kotak kristal berjarak luas, tipografi 15–16px, `leading-relaxed`, teks putih bersih (`#f0f6fc`).
  - **Refleksi Semester:** Callout aksen kuning/oranye untuk kutipan reflektif ending.
  - **Pratinjau Cepat Metrik:** Badge IPK (`3.85 / 4.00`) dan Skor Kelulusan (`pts`).
  - **Primary CTA:** Tombol interaktif lebar: `"Buka Rapor Akademik & Refleksi →"` dengan efek sheen dan SFX click.

### Tahap 2: Rapor Akademik & MAPS-15 (`STAGE_REPORT`)
- **Header Terpadu Ramping:**
  - Avatar mini + Identitas mahasiswa + Ending Title + IPK chip + Tier Rank chip.
  - Tab Switcher:
    - `[TAB 1] KHS & Nilai Tugas`
    - `[TAB 2] Cermin Regulasi Diri (MAPS-15)`
- **Konten Tab 1: KHS & Nilai Tugas:**
  - **Kolom Kiri (Transkrip Mata Kuliah):**
    - Ringkasan besar: IPK (font 56px), Total Skor, Total SKS.
    - Tabel transkrip mata kuliah: Nama Mata Kuliah, SKS, Poin Pemahaman (bar + angka), dan Grade Akhir (badge warna A/B/C).
  - **Kolom Kanan (Ketuntasan Tugas & Skripsi):**
    - Daftar tugas aktif & skripsi dengan ikon status (`COMPLETED` checklist hijau, `EXPIRED`/`DROPPED` silang merah).
    - Progress bar interaktif (`xx%`), skala tugas, dan grade per tugas.
- **Konten Tab 2: Cermin Regulasi Diri (MAPS-15):**
  - Komponen `MapsReflectionPanel` dengan kontras yang ditingkatkan:
    - Indeks Regulasi Diri (`xx / 100`) di header panel.
    - 3 Dimensi Regulasi Diri (Inisiasi, Manajemen Waktu, Ketahanan Fokus) dengan gauge bar, label predikat, badge perbandingan run lalu, dan fakta perilaku.
    - 3 Kartu Terbanyak Dimainkan + Bahan Diskusi Kelompok 15 Menit.
- **Footer Navigasi:**
  - Kiri: `"← Lihat Cerita Ending Lagi"` (kembali ke Tahap 1).
  - Kanan: `"Kembali ke Menu Utama"` (aksi akhir keluar dari run).

---

## 3. Desain Sistem & Kepatuhan Konstitusi
1. **Font:** Plus Jakarta Sans tunggal, tidak ada font eksternal lain.
2. **Material:** Crystal Glass Geometric (`GlassPanel`, `shape="cutBoth"` / `"shard"` / `"hexagon"` / `"chevron"`).
3. **Pewarnaan:**
   - Background: `CrystalBackdrop` dengan karakter background.
   - Text Ink: `#f0f6fc` (utama), `#a9c3ea` (sekunder), aksen amber `#f59e0b` dan sky `#38bdf8`.
   - Latar Pelat Panel: `bg-[#061638]/90` semi-opaque memastikan teks tidak terdistorsi gambar belakang.
4. **Batas Kode:** Seluruh file tetap < 500 baris.
