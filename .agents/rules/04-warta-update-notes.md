---
trigger: always_on
---

# 04 — Protokol & Template 3-Halaman Warta (Developer Update Notes)

## 1. Fungsi, Prinsip & Ambang Pembaruan Warta
**Warta** (`CampusBulletinModal`) adalah saluran resmi **Catatan Pembaruan Pengembang (Developer Update Notes)** di dalam game Jadwal-In!.
- **Tujuan Utama:** Memberikan transparansi penuh kepada pemain mengenai apa yang baru, kartu apa yang ditambah atau diseimbangkan beserta alasannya, serta utilitas pendamping Jadwal-In!.
- **Gaya Komunikasi:** Lugas, jujur, ramah mahasiswa/non-gamer, dan fokus pada dampak nyata bagi pemain (hindari bahasa promosi kosong atau jargon teknis mesin game).
- **Aturan Rilis Warta (Noticeable-Update-Only Rule):**
  - **Wajib Update Warta:** Setiap rilis versi baru yang membawa perubahan **masif dan terasa langsung (*noticeable*) oleh pemain** (mis. fitur baru, mode/karakter baru, kartu baru, penyeimbangan kartu besar, perombakan UI/UX mayor, atau ekspansi bahasa penuh) **WAJIB** memperbarui Warta.
  - **Kewajiban Mutlak Pembaruan Kartu (`Page 02 — Card Tuning`):** **Setiap kali ada perubahan terkait kartu** — termasuk mekanik, cara kerja/aturan kemunculan/cooldown, stat angka, maupun perubahan narasi/copywriting kartu — **WAJIB** langsung memperbarui entri kartu tersebut di **Warta Kartu** (`Page 02 / cards` pada keenam file `src/data/locales/warta_*.ts`). Tidak boleh ada perubahan kartu yang tertinggal dari catatan Warta.
  - **Tidak Perlu Rilis Warta Baru:** Perbaikan *hotfix* kecil, typo non-kartu, atau *refactor* internal yang tidak mengubah pengalaman bermain tidak perlu menaikkan edisi Warta secara terpisah.

---

## 2. Template 3-Halaman Kanonik (Struktur Terkunci)

Seluruh konten Warta terikat pada tipe `WartaLocaleContent` (`src/data/locales/wartaTypes.ts`) dan dirender melalui **3 tab tetap** (`BulletinTabId = 'latest' | 'cards' | 'app'`):

| Halaman | Tab ID | Peran Resmi | Struktur Konten Wajib |
|---|---|---|---|
| **P.01** | `latest` | **Update Terbaru Versi Aktif** | Header versi aktif + ringkasan rilis + 4 pilar sorotan utama + daftar rincian perubahan & perbaikan yang dapat difilter (`FEATURE`, `L10N`, `UX`, `FIX`). |
| **P.02** | `cards` | **Card Tuning & Info Kartu Baru** | Daftar terpadu yang dapat dicari dan difilter (`ALL`, `NEW`, `BUFF`, `ADJUST`, `REWORK`): kartu baru memakai badge `NEW` + ringkasan stat/efek, sedangkan kartu tuning menampilkan `Before → After` beserta **alasan pengembang (`reason`)**. |
| **P.03** | `app` | **App Task Manager Jadwal-In** | Selalu membahas aplikasi pendamping nyata (`app.jadwalin.xyz`), komitmen transparansi (gratis, tanpa iklan, simpan lokal), 3 fitur utama, dan ajakan penggunaan di dunia nyata. |

---

## 3. Aturan Multi-Bahasa & Anti-Hardcode (Wajib)

1. **Sumber Kebenaran Tunggal:** Seluruh teks UI, tab, masthead, filter, placeholder input, empty state, badge, footer tip, tombol tutup, dan seluruh entri patch **WAJIB** diambil dari `getWartaContent(locale)` (`src/data/patchNotesData.ts`).
2. **Larangan Hardcode di Komponen:** `CampusBulletinModal.tsx` dan seluruh komponen di `src/components/bulletin/` (`BulletinPageLatest.tsx`, `BulletinPageCards.tsx`, `BulletinPageApp.tsx`) **dilarang keras** menulis teks UI statis berbahasa Indonesia atau melakukan `switch (locale)` inline.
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
- **Hukum #2 (Batas Baris):** Pisahkan data per bahasa di `src/data/locales/warta_<locale>.ts` agar setiap file tetap di bawah 1.000 baris.

---

## 5. SOP Pengembang Saat Merilis Versi Baru yang Signifikan

Setiap kali ada pembaruan game baru yang memenuhi *Noticeable-Update-Only Rule*:
1. Naikkan `version` di `game/package.json` serta `bulletinEdition` & `bulletinSub` di keenam file `src/data/locales/ui_*.ts`.
2. Perbarui `shell` (`mastheadLine`, `activeVersionPill`), `tabs`, dan seluruh konten **Page 01 (`latest`)** di **keenam file** `src/data/locales/warta_*.ts`.
3. Jika ada kartu baru atau penyeimbangan angka kartu pada rilis tersebut, perbarui **Page 02 (`cards`)** di keenam file `warta_*.ts` (`NEW` untuk kartu baru, `BUFF`/`ADJUST`/`REWORK` untuk tuning lengkap dengan `before`, `after`, dan `reason`). **Page 03 (`app`)** tetap dipertahankan membahas App Task Manager Jadwal-In.
4. Jalankan verifikasi otomatis sebelum commit:
   ```bash
   cd game
   npm test -- --run
   npm run build
   ```
5. Pastikan `patchNotesData.test.ts`, seluruh test suite, dan `vite build` lulus bersih sebelum melakukan commit ke branch `prototype`.
