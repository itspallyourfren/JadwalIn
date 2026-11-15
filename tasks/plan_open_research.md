# Jadwal-In! — Master Execution Plan: Open Research Telemetry & Informed Consent (`tasks/plan_open_research.md`)

**Spesifikasi Acuan:** [docs/SPEC_OPEN_RESEARCH_TELEMETRY.md](file:///d:/JadwalIn/docs/SPEC_OPEN_RESEARCH_TELEMETRY.md)  
**Branch Aktif:** `research` (terisolasi dari `prototype` agar bebas konflik dengan update karakter/kartu v2.4)  
**Prinsip Arsitektur:** Pure TS Engine (`src/engine/researchSync.ts`) + Zustand Persist (`useSettingsStore.ts`) + Native HTML5 Signature Canvas (`src/components/ResearchConsentModal.tsx`)  

---

## Rincian 4 Vertical Slices (Dependency-Ordered)

### Slice 1: State Privasi, ID Anonim & Demografi di `useSettingsStore.ts`
- **Tujuan**: Menyimpan status persetujuan (`UNSET` | `GRANTED` | `DECLINED`), `anonymousUserId` (`USR-XXXX-XXXX`), profil demografi 5 kategori aktivitas, dan tanda tangan tanpa membuat store baru (mematuhi aturan 2-store `01-architecture.md`).
- **File yang Diubah**:
  - [game/src/store/useSettingsStore.ts](file:///d:/JadwalIn/game/src/store/useSettingsStore.ts):
    - Tambah tipe `ResearchConsentStatus = 'UNSET' | 'GRANTED' | 'DECLINED'`
    - Tambah tipe `ActivityStatus = 'SMP' | 'SMA' | 'MAHASISWA' | 'BEKERJA' | 'NON_AKTIF'`
    - Tambah tipe `ResearchDemographics`:
      - `age: number` (usia eksak)
      - `ageGroup: string` (diturunkan otomatis: `<15`, `15-17`, `18-21`, `22-25`, `26-30`, `>30`)
      - `activityStatus: ActivityStatus`
      - `gender: 'Perempuan' | 'Laki-laki' | 'Tidak Menyebutkan'`
      - `signatureDataUrl: string` (PNG/WebP ringkas 200×70px)
      - `signatureMeta: string` (`strokes:N|len:M|ts:ISO`)
      - `consentedAt: string`
    - Tambah action: `grantResearchConsent(demographics)`, `declineResearchConsent()`, `resetAnonymousUserId()`.
- **Verifikasi**: Unit test store memastikan default adalah `'UNSET'`, ID acak selalu terbentuk, dan pencabutan izin menghentikan flag pengiriman.

---

### Slice 2: UI `ResearchConsentModal.tsx` (2 Tahap + Signature Pad + Confirmation Box)
- **Tujuan**: Menampilkan undangan riset yang jernih, kontekstual, dan ramah pembaca saat pertama kali membuka game, lengkap dengan kanvas tanda tangan dan kotak konfirmasi dua arah.
- **File yang Dibuat / Diubah**:
  - Buat `game/src/components/ResearchConsentModal.tsx`:
    - **Tahap 1 (Penjelasan Informed Consent)**:
      - Bahasa langsung, hangat, dan transparan (menjelaskan tujuan riset, anonimitas 100%, dan jaminan fitur game tidak berkurang jika menolak).
      - Hanya 2 tombol utama: **`Tidak Setuju untuk Partisipasi`** dan **`Setuju untuk Partisipasi`**.
    - **Tahap 2 (Form Demografi + Kanvas Tanda Tangan)**:
      - Muncul hanya setelah klik **Setuju** di Tahap 1.
      - Input **Usia (Tahun)** (angka eksak, mis. 14 s.d. 40+ tahun).
      - Pilihan **Status Aktivitas Saat Ini (5 Opsi)**:
        1. `Pelajar SMP / Sederajat`
        2. `Pelajar SMA / SMK / Sederajat`
        3. `Mahasiswa`
        4. `Bekerja`
        5. `Sedang Tidak Sekolah, Kuliah, atau Bekerja`
      - Pilihan **Jenis Kelamin** (`Perempuan` / `Laki-laki` / `Memilih tidak menyebutkan`).
      - **Kanvas Tanda Tangan Digital (`<canvas>`)**: mendukung mouse & layar sentuh, tombol *Ulangi Goresan*, dan validasi minimal panjang goresan (`>= 40px`) agar tidak bisa asal titik.
      - Tombol **`Tidak Jadi / Tolak Partisipasi`** (tetap bisa menolak meskipun sudah masuk halaman demografi) dan **`Lanjutkan & Konfirmasi`**.
    - **Confirmation Box (Kotak Konfirmasi Pastikan Pilihan)**:
      - Jika menolak (baik dari Tahap 1 maupun Tahap 2):弹出 konfirmasi *"Yakin bermain tanpa berpartisipasi dalam riset?"* (`[Kembali]` / `[Ya, Main Tanpa Partisipasi]`).
      - Jika setuju (setelah isi demografi & TTD): muncul konfirmasi ringkasan data usia/aktivitas & kepastian persetujuan (`[Periksa Kembali]` / `[Ya, Saya Setuju & Mulai Bermain]`).
  - Edit tipis [game/src/screens/MainMenuScreen.tsx](file:///d:/JadwalIn/game/src/screens/MainMenuScreen.tsx): Render `<ResearchConsentModal />` saat `researchConsent === 'UNSET'` dan tambahkan tombol kecil di Pengaturan ([game/src/screens/AudioSettingsModal.tsx](file:///d:/JadwalIn/game/src/screens/AudioSettingsModal.tsx)) agar pemain bisa membuka/mengubah izin riset kapan saja.

---

### Slice 3: Mesin Psikometrika 6 Variabel & Outbox Webhook Anti-Gagal (`researchSync.ts`)
- **Tujuan**: Menghitung 6 variabel psikometrika otomatis dari perilaku in-game dan mengirimkannya tanpa resiko gagal/hilang menggunakan *Persistent Outbox Queue*.
- **File yang Diubah**:
  - [game/src/engine/researchSync.ts](file:///d:/JadwalIn/game/src/engine/researchSync.ts):
    - Perluas `ResearchSyncPayload` dengan:
      1. Identitas Anonim & Demografi (`anonymousUserId`, `runSequenceNumber`, `age`, `ageGroup`, `activityStatus`, `gender`, `signatureMeta`, `signatureDataUrl`).
      2. **Variabel 1 — MAPS-15 Procrastination**: `mapsInitiationScore`, `mapsTimeMgmtScore`, `mapsFocusScore`, `mapsOverallScore`.
      3. **Variabel 2 — Self-Regulated Learning (SRL)**: `srlPlanningRatio`, `srlMonitoringRatio`, `srlOverallScore`.
      4. **Variabel 3 — Coping Strategy**: `copingProblemFocusedRate`, `copingAvoidantRate`, `copingDominantStyle`.
      5. **Variabel 4 — Burnout Exposure**: `burnoutHighStressBabak`, `burnoutLowJoyBabak`, `burnoutOverloadNights`, `burnoutRiskIndex`.
      6. **Variabel 5 — Decision-Making Style**: `avgLatencySeconds`, `impulsiveRate`, `hesitationRate`, `decisionStyleLabel`.
      7. **Variabel 6 — Perfectionism & Clutch**: `used85ClutchRule`, `avgSubmitProgressPct`, `perfectionismTendency`.
    - Implementasi **Persistent Outbox Queue (`localStorage: jadwalin-research-outbox`)**:
      - Menyimpan payload sebelum dikirim.
      - Menggunakan `fetch` readable response (tanpa `no-cors` buta) untuk membaca JSON `{"status":"ok"}` dari server.
      - Otomatis mengirim ulang (*flush*) antrean yang tertunda saat game dibuka kembali jika sinyal pemain sempat terputus.
  - Edit tipis [game/src/screens/EndingScreen.tsx](file:///d:/JadwalIn/game/src/screens/EndingScreen.tsx): Panggil `enqueueAndSyncResearchRun()` secara otomatis 1 kali saat run selesai (jika `researchConsent === 'GRANTED'`).

---

### Slice 4: Template Google Apps Script Baru (`docs/GOOGLE_APPS_SCRIPT_WEBHOOK_V3.gs`) & Unit Testing
- **Tujuan**: Menyediakan kode backend Google Sheets yang tahan banting (anti-tabrakan baris, anti-duplikat, otomatis membuat header kolom rapi, dan merender preview tanda tangan langsung di sel Sheet dengan `=IMAGE(...)`).
- **File yang Dibuat**:
  - Buat `docs/GOOGLE_APPS_SCRIPT_WEBHOOK_V3.gs`:
    - Menggunakan `LockService.getScriptLock().waitLock(25000)` untuk mencegah error saat banyak pemain selesai bersamaan.
    - Deduplikasi berdasarkan `runId` (mencegah baris ganda jika *outbox retry* terpanggil).
    - Otomatis menyisipkan tanda tangan ke kolom Sheet sebagai gambar ringkas dan memformat header 35 kolom variabel psikometrika.
  - Update [game/src/engine/researchSync.test.ts](file:///d:/JadwalIn/game/src/engine/researchSync.test.ts): Tambahkan pengujian unit untuk ke-6 variabel psikometrika, validasi *consent gate* (`DECLINED` tidak pernah mengirim), dan mekanisme *outbox queue*.
