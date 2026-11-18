# 04 — Protokol & Arsitektur Modular Warta (Developer Update Notes)

## 1. Fungsi, Prinsip & Ambang Pembaruan Warta
**Warta** (`CampusBulletinModal`) adalah saluran resmi **Catatan Pembaruan Pengembang (Developer Update Notes)** di dalam game Jadwal-In!.
- **Tujuan Utama:** Memberikan transparansi penuh kepada pemain mengenai apa yang baru, kartu apa yang ditambah atau diseimbangkan beserta alasannya, sistem & karakter yang diperbarui, serta utilitas pendamping Jadwal-In!.
- **Gaya Komunikasi:** Lugas, jujur, ramah mahasiswa/non-gamer (bebas singkatan rumus seperti `E -2` atau `+10P`), dan fokus pada dampak nyata bagi pemain.
- **Aturan Rilis Warta (Noticeable-Update-Only Rule):**
  - **Wajib Update Warta:** Setiap rilis versi baru yang membawa perubahan **masif dan terasa langsung (*noticeable*) oleh pemain** (mis. fitur baru, mode/karakter baru, kartu baru, penyeimbangan kartu besar, perombakan UI/UX mayor, atau ekspansi bahasa penuh) **WAJIB** memperbarui Warta.
  - **Kewajiban Mutlak Pembaruan Kartu (`cards`):** **Setiap kali ada perubahan terkait kartu** — termasuk mekanik, cara kerja/aturan kemunculan/cooldown, stat angka, maupun perubahan narasi/copywriting kartu — **WAJIB** langsung memperbarui entri kartu tersebut di **Warta Kartu** (`cards` pada keenam file `src/data/locales/warta_*.ts`).
  - **Tidak Perlu Rilis Warta Baru:** Perbaikan *hotfix* kecil, typo non-kartu, atau *refactor* internal yang tidak mengubah pengalaman bermain tidak perlu menaikkan edisi Warta secara terpisah.

---

## 2. Arsitektur Halaman Modular (3 Halaman Wajib + Halaman Ekspansi Topik)

Ketentuan kaku 3 halaman telah **dicabut**. Warta kini menganut struktur **Multi-Halaman Modular** agar satu topik tidak bercampur sesak dalam satu wadah yang sama:

- **3 Halaman Utama Wajib (Harus Selalu Ada):**
  1. **`latest` (Sorotan Versi Aktif):** Fokus pada hal baru utama di versi rilis saat ini (headline, ringkasan, pilar utama, dan rincian versi aktif).
  2. **`cards` (Info & Penyeimbangan Kartu):** Daftar terpadu yang dapat dicari dan difilter (`ALL`, `NEW`, `BUFF`, `ADJUST`, `REWORK`) dengan tampilan `Sebelum → Sesudah` serta alasan pengembang yang ramah awam.
  3. **`app` (App Task Manager Jadwal-In):** Membahas aplikasi pendamping nyata (`app.jadwalin.xyz`), komitmen transparansi (gratis, tanpa iklan, simpan lokal), fitur utama, dan tombol CTA kontras tinggi.
- **Halaman Ekspansi Opsional Sesuai Kebutuhan Topik:**
  - **`systems` (Karakter, Event & Sistem):** Memisahkan catatan karakter lain, Event Kampus, Kondisi, Istirahat, Sistem Nilai, dan perbaikan umum agar halaman `latest` tetap lega dan fokus.
  - Halaman topik baru lainnya dapat ditambahkan ke `BulletinTabId` apabila ada topik besar yang perlu wadah tersendiri.

---

## 3. Prinsip Desain & Keterbacaan (Mobile-Friendly & Anti-Clutter)

1. **Single Clean Notebook Sheet (Tanpa *Box-in-Box*):** Gunakan satu permukaan kertas utama (`#FAF6EE`) dengan garis pemisah buku catatan (`border-[#D4C3A3]`), tanpa papan gabus berlapis atau kotak-di-dalam-kotak yang menyita ruang baca.
2. **Bebas Polusi Pill & Dekorasi:** Hindari pita miring dekoratif, badge ganda, penomoran `HAL. 01` pada tab, pill slogan fitur, atau label berulang seperti `"Aspek:"`.
3. **Tipografi Ramah Laptop & HP (16:9 Landscape):**
   - Isi penjelasan, alasan perubahan, dan deskripsi wajib minimal **`text-base` (16px)** dengan `leading-relaxed` agar terbaca jelas saat di-scale ke laptop (~0.667x) maupun layar ponsel.
   - Dilarang memakai `text-[8px]`..`text-[11px]`.
4. **Tombol Navigasi & CTA Terlihat Jelas:**
   - Bar bawah menyediakan tombol `← Sebelumnya`, indikator halaman, `Berikutnya →`, dan `Tutup` yang jelas dan ramah sentuh.
   - Tombol CTA `app.jadwalin.xyz` wajib menggunakan warna kontras tinggi (mis. `#B45309`) agar tidak menyatu dengan bingkai gelap.

---

## 4. Aturan Multi-Bahasa & Anti-Hardcode (Wajib)

1. **Sumber Kebenaran Tunggal:** Seluruh teks UI, tab, filter, placeholder input, empty state, label, dan entri patch **WAJIB** diambil dari `getWartaContent(locale)` (`src/data/patchNotesData.ts`).
2. **Larangan Hardcode di Komponen:** `CampusBulletinModal.tsx` dan seluruh komponen di `src/components/bulletin/` **dilarang keras** menulis teks UI statis berbahasa Indonesia atau melakukan `switch (locale)` inline.
3. **Cakupan 6 Bahasa Penuh:** Setiap pembaruan wajib tersedia lengkap untuk seluruh `LocaleId` aktif: `id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`.
4. **Penamaan Kartu Kanonik:** Nama kartu teknik belajar dan kartu Logical Fallacy tetap menggunakan nama Inggris kanoniknya di semua bahasa agar konsisten dengan Kartu Fisik dan Galeri.

---

## 5. Kepatuhan Konstitusi (`GEMINI.md` & `03-game-ui.md`)

- **Hukum #13 (Bebas Kode Internal):** Dilarang menampilkan ID internal (`TEK_nn`, `FAL_nn`, `CHR-nn`, `END_nn`, `ACH_nn`, `TSK-cctt`) di teks mana pun pada Warta.
- **Estetika School Utility:** Wajib solid flat paper/coffee palette (`#FAF6EE`, `#F5EFE6`, `#3D2614`, `#D4C3A3`), tanpa gradasi, tanpa `backdrop-blur`, dan tanpa neon glow.
- **Hukum #2 (Batas Baris):** Pisahkan data per bahasa di `src/data/locales/warta_<locale>.ts` agar setiap file tetap di bawah 1.000 baris.
