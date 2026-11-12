# 04 — Aturan & Template Warta (Developer Update Notes)

## 1. Fungsi & Prinsip Warta
**Warta** (`CampusBulletinModal`) adalah saluran resmi **Catatan Pembaruan Pengembang (Developer Update Notes)** di dalam game Jadwal-In!.
- **Tujuan Utama:** Memberikan transparansi penuh kepada pemain mengenai apa yang baru, apa yang diubah, alasan di balik penyesuaian keseimbangan, serta perbaikan sistem di setiap versi.
- **Gaya Komunikasi:** Lugas, jujur, ramah mahasiswa/non-gamer, dan fokus pada dampak nyata bagi pemain (hindari bahasa promosi kosong atau jargon teknis mesin game).

---

## 2. Template 5-Halaman Kanonik (Struktur Terkunci)

Seluruh konten Warta terikat pada tipe `WartaLocaleContent` (`src/data/locales/wartaTypes.ts`) dan dirender melalui 5 tab tetap:

| Halaman | Tab ID | Peran Resmi | Struktur Konten Wajib |
|---|---|---|---|
| **P.01** | `v22` | **Rilis Aktif (Latest Update)** | Header versi aktif + ringkasan rilis + 4 Pilar Pembaruan (kode warna kategori) + daftar sorotan entri pembaruan. |
| **P.02** | `v21` | **Ekspansi Pustaka & Mekanik** | Ringkasan ekspansi + 3 catatan perubahan mekanik inti + katalog kartu/fitur baru yang dapat dicari dan difilter (`ALL`, `RECOVERY`, `COGNITIVE`, `EXEC_SOCIAL`, `FALLACY`). |
| **P.03** | `release` | **Tonggak Sistem & Karakter** | Ringkasan tonggak utama + spotlight interaktif 6 Karakter Mode Mahir + 3 kliping catatan pengembang (dengan tautan ke P.04 jika relevan). |
| **P.04** | `cards` | **Log Keseimbangan Kartu** | Filter (`ALL`, `BUFF`, `ADJUST`, `REWORK`) + pencarian + daftar transparan `Before → After` beserta kolom **Alasan Pengembang (`reason`)**. |
| **P.05** | `app` | **Utilitas Pendamping & Transparansi** | Informasi aplikasi pendamping nyata (`app.jadwalin.xyz`), komitmen transparansi (gratis, tanpa iklan, simpan lokal), 3 fitur utama, dan ajakan masukan pemain. |

---

## 3. Aturan Multi-Bahasa & Anti-Hardcode (Wajib)

1. **Sumber Kebenaran Tunggal:** Seluruh teks UI, tab, masthead, filter, placeholder input, empty state, badge, footer tip, tombol tutup, dan seluruh entri patch **WAJIB** diambil dari `getWartaContent(locale)` (`src/data/patchNotesData.ts`).
2. **Larangan Hardcode di Komponen:** `CampusBulletinModal.tsx` dan seluruh komponen di `src/components/bulletin/` **dilarang keras** menulis teks UI statis berbahasa Indonesia atau melakukan `switch (locale)` inline.
3. **Cakupan 6 Bahasa Penuh:** Setiap pembaruan wajib tersedia lengkap untuk seluruh `LocaleId` aktif:
   - `id` (`src/data/locales/warta_id.ts`)
   - `en` (`src/data/locales/warta_en.ts`)
   - `en-slang` (`src/data/locales/warta_en_slang.ts`)
   - `zh` (`src/data/locales/warta_zh.ts`)
   - `ja` (`src/data/locales/warta_ja.ts`)
   - `es-MX` (`src/data/locales/warta_es_mx.ts`)
4. **Penamaan Kartu Kanonik:** Nama kartu teknik belajar dan kartu Logical Fallacy tetap menggunakan nama Inggris kanoniknya (`Pomodoro Technique`, `Ad Hominem`, dll.) di semua bahasa agar konsisten dengan Kartu Fisik dan Galeri.

---

## 4. Kepatuhan Konstitusi (`GEMINI.md` & `03-game-ui.md`)

- **Hukum #13 (Bebas Kode Internal):** Dilarang menampilkan ID internal (`TEK_nn`, `FAL_nn`, `CHR-nn`, `END_nn`, `ACH_nn`, `TSK-cctt`) di teks mana pun pada Warta. Di dalam narasi catatan pengembang, hindari menyebut kata "Ending" sebagai istilah teknis di luar konteks arsip/capaian `Ending 1`–`Ending 10`.
- **Hukum #14 (Tipografi Anti-Mikro):** Ukuran font minimal `text-xs` (12px) untuk badge/label dan `text-sm`/`text-base` untuk isi catatan. Dilarang `text-[8px]`..`text-[11px]`.
- **Estetika School Utility:** Wajib solid flat paper/coffee palette (`#FAF6EE`, `#F5EFE6`, `#3D2614`, `#D4C3A3`), tanpa gradasi, tanpa `backdrop-blur`, dan tanpa neon glow.
- **Hukum #2 (Batas Baris):** Pisahkan data per bahasa di `src/data/locales/warta_<locale>.ts` agar setiap file tetap ramping (< 1.000 baris).

---

## 5. SOP Pengembang Saat Merilis Update Baru

Setiap kali ada pembaruan game baru yang perlu diumumkan di Warta:
1. Perbarui `meta` (`versionBadge`, `mastheadSubtitle`, `editionTitle`, `activeVersionPill`) dan konten halaman P.01 (atau arsipkan rilis sebelumnya ke P.02/P.03 jika ada rilis mayor baru) pada **keenam file** `src/data/locales/warta_*.ts`.
2. Untuk setiap penyeimbangan kartu di P.04, wajib sertakan parameter yang diubah (`param`), nilai lama (`before`), nilai baru (`after`), dan alasan pengembang (`reason`) yang jujur dan mudah dipahami pemain.
3. Jalankan pengujian otomatis untuk memverifikasi kelengkapan 6 bahasa dan kepatuhan aturan:
   ```bash
   cd game
   npm test -- --run
   npm run build
   ```
4. Pastikan tidak ada test yang gagal dan `vite build` bersih sebelum melakukan commit ke branch `prototype`.
