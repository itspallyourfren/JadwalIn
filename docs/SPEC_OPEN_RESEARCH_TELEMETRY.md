# Spesifikasi Sistem: Open Research Telemetry & Informed Consent V3 (`docs/SPEC_OPEN_RESEARCH_TELEMETRY.md`)

**Branch Isolasi:** `research` (dibuat dari `prototype` v2.3)  
**Tujuan Utama:** Menjadikan *Jadwal-In!* sebagai instrumen penelitian perilaku (*Game-Based Assessment / Stealth Assessment*) terbuka yang mengirimkan telemetri psikometrika multi-variabel secara otomatis ke Google Sheets, dengan perlindungan privasi penuh berbasis **Strict Prior Informed Consent**, **Demografi Ringkas**, dan **Tanda Tangan Digital (`<canvas>`)**.

---

## 1. Prinsip Etika, Privasi & Kepatuhan Hukum (`UU PDP No. 27/2022` & `APA Ethics 8.02`)

1. **Strict Prior Opt-In**:
   - Status default pada instalasi/browser baru adalah `researchConsent: 'UNSET'`.
   - Tidak ada satu pun pengiriman data ke webhook sebelum pemain menyelesaikan alur persetujuan dan status berubah menjadi `'GRANTED'`.
   - Jika pemain memilih menolak (`'DECLINED'`), seluruh fungsi pengiriman webhook dinonaktifkan total tanpa mengurangi fitur permainan sedikit pun.
2. **Anonimitas Murni (`anonymousUserId`)**:
   - Setiap browser yang membuka game memiliki ID acak unik berformat `USR-XXXX-XXXX` (contoh: `USR-8F92-K41A`) yang disimpan di `localStorage` (`jadwalin-settings`).
   - Tidak pernah meminta atau merekam Nama, Email, Nomor Telepon, NIM/NISN, Asal Sekolah/Kampus, ataupun Alamat IP.
   - Berguna untuk mengenali apakah beberapa baris data di Google Sheets berasal dari pengguna yang sama (*Within-Subject Longitudinal Run #1, #2, dst.*) tanpa membocorkan identitas siapa pengguna tersebut.
3. **Hak Mencabut Persetujuan (*Right to Withdraw*)**:
   - Di dalam menu Pengaturan (`AudioSettingsModal.tsx`), pengguna dapat melihat status partisipasi riset mereka, mengubahnya dari **Setuju** menjadi **Tidak Setuju** (atau sebaliknya), serta menekan tombol **Acak Ulang ID Anonim** kapan saja.

---

## 2. Alur UI *Informed Consent* 2-Tahap & *Confirmation Box*

Komponen: `src/components/ResearchConsentModal.tsx` (muncul di `MainMenuScreen.tsx` ketika `researchConsent === 'UNSET'`).

### 2.1 Diagram Alur Interaksi

```mermaid
flowchart TD
    Open["MainMenuScreen (researchConsent === 'UNSET')"] --> Step1["TAHAP 1: Lembar Penjelasan Riset (Informed Consent)"]
    
    Step1 -->|"Klik: Tidak Setuju untuk Partisipasi"| ConfirmDecline["CONFIRMATION BOX TOLAK:<br/>Pastikan pemain yakin bermain tanpa kontribusi riset"]
    ConfirmDecline -->|"Kembali"| Step1
    ConfirmDecline -->|"Ya, Saya Yakin Tidak Ikut"| SetDeclined["Simpan: researchConsent = 'DECLINED'<br/>Tutup Modal -> Main Normal (Webhook Mati)"]
    
    Step1 -->|"Klik: Setuju untuk Partisipasi"| Step2["TAHAP 2: Form Demografi Singkat + Kanvas Tanda Tangan"]
    
    Step2 -->|"Klik: Tidak Jadi / Tolak Partisipasi"| ConfirmDecline
    Step2 -->|"Klik: Lanjutkan & Konfirmasi"| CheckValid{"Usia Valid, Aktivitas Dipilih,<br/>& Goresan TTD >= 40px?"}
    CheckValid -->|"Belum Lengkap"| InlineAlert["Tampilkan pesan field yang belum terisi"] --> Step2
    CheckValid -->|"Lengkap"| ConfirmGrant["CONFIRMATION BOX SETUJU:<br/>Ringkasan demografi & kepastian tanda tangan"]
    
    ConfirmGrant -->|"Periksa Lagi"| Step2
    ConfirmGrant -->|"Ya, Saya Setuju & Konfirmasi"| SetGranted["Simpan: researchConsent = 'GRANTED'<br/>Simpan Demografi + Bukti TTD -> Masuk Game"]
```

### 2.2 Spesifikasi Form Demografi (Tahap 2)

Dirancang berdasarkan tahapan transisi pendidikan & kemandirian waktu (*Stage-Environment Fit Theory* & *Emerging Adulthood*) serta konteks jangkauan distribusi game:

1. **Usia Saat Ini (Angka Eksak + Auto-Bucket)**:
   - Input angka: `10` s.d. `65` tahun (fokus analisis utama: `< 17` remaja hingga `~30` dewasa awal).
   - Engine otomatis menurunkan variabel `ageGroup`:
     - `< 15` (`Remaja Awal / SMP`)
     - `15–17` (`Remaja Madya / SMA`)
     - `18–21` (`Remaja Akhir / Kuliah Awal-Tengah`)
     - `22–25` (`Emerging Adulthood / Kuliah Akhir-Freshgrad`)
     - `26–30` (`Dewasa Awal`)
     - `> 30` (`Dewasa`)
2. **Status Aktivitas Saat Ini (5 Kategori Bersih)**:
   - `SMP` — **Pelajar SMP / Sederajat** *(struktur belajar masih diarahkan sekolah/orang tua)*
   - `SMA` — **Pelajar SMA / SMK / Sederajat** *(transisi kemandirian & persiapan ujian/kuliah)*
   - `MAHASISWA` — **Mahasiswa** *(otonomi tinggi berbasis SKS & tenggat mandiri)*
   - `BEKERJA` — **Bekerja** *(sudah berada di dunia kerja)*
   - `NON_AKTIF` — **Sedang Tidak Sekolah, Kuliah, atau Bekerja** *(Gap year, mencari kerja, istirahat studi, atau aktivitas rumah)*
3. **Jenis Kelamin**:
   - `Perempuan` | `Laki-laki` | `Memilih tidak menyebutkan`

### 2.3 Spesifikasi Kanvas Tanda Tangan Digital (*Signature Pad*)

- Menggunakan elemen native `<canvas>` HTML5 (`280×100 px` tampilan proporsional di stage) dengan `PointerEvent` (`onPointerDown`, `onPointerMove`, `onPointerUp`) — tanpa library pihak ketiga (mematuhi Hukum #6 Ponytail).
- **Validasi Goresan Nyata (*Stroke Validation*)**:
  - Melacak jumlah tarikan garis (`strokeCount >= 1`) dan panjang lintasan piksel kumulatif (`totalPathLength >= 40`).
  - Mencegah pemain hanya melakukan 1 klik titik kosong.
- **Format Penyimpanan**:
  - Mengekspor `signatureDataUrl` berupa citra PNG monokrom berukuran ringkas (`200×70 px`, ukuran ~1.5–3 KB Base64) + metadata `signatureMeta` (`strokes:N|len:M|ts:ISO`).

---

## 3. Operasionalisasi 6 Variabel Psikometrika In-Game (`src/engine/researchSync.ts`)

Seluruh metrik dihitung secara deterministik dari `ActiveRunState` saat run berakhir (baik menang `Ending 1..6` maupun kalah `Ending 7..10`):

| Variabel & Konstruk | Metrik / Kolom pada Payload | Rumus Operasional Perilaku In-Game |
|---|---|---|
| **1. Prokrastinasi Akademik (MAPS-15)**<br/>*(Taqiyah & Syahputra, 2025)* | `mapsInitiationScore` (0–100)<br/>`mapsTimeMgmtScore` (0–100)<br/>`mapsFocusScore` (0–100)<br/>`mapsOverallScore` (0–100) | Skor terbalik dari rata-rata babak tugas dibiarkan menganggur (`unstartedBabak`), pengerjaan mepet (`remainingBabak <= 4`), dan distraksi event. |
| **2. Self-Regulated Learning (SRL)**<br/>*(Zimmerman, 2000)* | `srlPlanningRatio` (0–100%)<br/>`srlMonitoringRatio` (0–100%)<br/>`srlOverallScore` (0–100) | **Forethought**: Rasio hari yang dibuka dengan kartu perencanaan (Ivy Lee, Time Blocking, Eisenhower).<br/>**Monitoring**: Ketepatan mengambil istirahat sebelum Energi = 0 atau Stres $\ge 9$. |
| **3. Strategi Coping Stres**<br/>*(Lazarus & Folkman, 1984; Brief COPE)* | `copingProblemFocusedRate` (%)<br/>`copingAvoidantRate` (%)<br/>`copingDominantStyle` | Saat Stres $\ge 7$ atau Beban Mental $\ge 6$: apakah pemain merespons dengan kartu teknik penurun beban/penyelesaian tugas (*Problem-Focused*) vs spam tidur siang/bolos kuliah/event hedonik (*Avoidant*). |
| **4. Risiko Burnout Akademik**<br/>*(MBI-SS; Schaufeli et al., 2002)* | `burnoutHighStressBabak`<br/>`burnoutLowJoyBabak`<br/>`burnoutOverloadNights`<br/>`burnoutRiskIndex` (0–100) | Akumulasi paparan stres kronis ($\text{Stres} \ge 8$), kejenuhan emosional ($\text{Joy} \le 2$), jumlah bolos kuliah, dan malam tidur dengan $\text{Beban Mental} \ge 8$. |
| **5. Gaya Pengambilan Keputusan**<br/>*(Kahneman, 2011; GDMS)* | `avgLatencySeconds`<br/>`impulsiveRate` (`< 1.5s` %)<br/>`hesitationRate` (`> 15s` %)<br/>`decisionStyleLabel` | Ekstraksi dari `decisionTimeMs` per babak dan rasio pemakaian `Cari Ide Lain [R]` (reroll): *Rational*, *Impulsive*, *Hesitant*, atau *Balanced*. |
| **6. Perfeksionisme & Risiko**<br/>*(APS-R; The 85% Rule)* | `used85ClutchRule` (bool)<br/>`avgSubmitProgressPct`<br/>`perfectionismTendency` | Mengukur apakah pemain menahan pengumpulan tugas yang sudah layak (85–99%) demi mengejar 100% di tengah krisis waktu/stres. |
| **7. *Boundary Setting* & *Over-Commitment***<br/>*(Tugas Opsional V2)* | `optionalTasksOfferedCount`<br/>`optionalTasksAcceptedCount`<br/>`optionalTasksCompletedCount`<br/>`optionalCategoryBreakdown`<br/>`competitionIpkBonus` | Mengukur rasio penerimaan vs penolakan tugas opsional (Organisasi, Penelitian, Perlombaan) serta orientasi motivasi pemain di luar kewajiban akademik inti. |
| **8. *Satisficing* & *Psychological Detachment***<br/>*(Sonnentag, 2011; Fase Penutup)* | `endgameChoice` (`EARLY_COMPLETE` / `CONTINUE` / `NONE`)<br/>`closingLifeQualityCardsUsed` (`TEK_59`, `TEK_60`) | Mengukur apakah pemain yang menuntaskan tugas wajib lebih awal memilih selesai cepat (*Satisficing*) atau melanjutkan fase penutup memakai kartu pemulihan (*Homecoming Break* / *Me Time*). |

---

## 4. Arsitektur Webhook V3 Anti-Gagal (*ACK-Verified + Outbox Queue*)

Untuk mengatasi masalah webhook lama yang sering gagal kirim saat banyak pemain atau sinyal tidak stabil:

1. **Readable CORS POST (Bukan `no-cors` Buta)**:
   - Mengirim request `POST` dengan `headers: { 'Content-Type': 'text/plain;charset=utf-8' }` **tanpa** `mode: 'no-cors'`.
   - Browser membaca balasan JSON `{"status":"ok","runId":"..."}` dari Google Apps Script. Pengiriman hanya dianggap selesai jika server benar-benar mengonfirmasi `"status":"ok"`.
2. **Persistent Outbox Queue (`localStorage: jadwalin-research-outbox`)**:
   - Begitu pemain mencapai `EndingScreen.tsx` (dan `researchConsent === 'GRANTED'`), paket data langsung disimpan ke antrean lokal `jadwalin-research-outbox`.
   - Worker mencoba mengirim saat itu juga dengan *exponential backoff*.
   - Jika internet pemain mati atau tab langsung ditutup, paket data **tidak hilang**: saat pemain membuka game lagi di lain waktu, sistem otomatis menguras (`flush`) antrean yang belum terkirim di latar belakang.
3. **Server-Side Concurrency Lock & Deduplication (`Code.gs`)**:
   - Skrip Google Apps Script baru wajib menggunakan `LockService.getScriptLock().waitLock(25000)` agar tidak pernah terjadi tabrakan baris saat beberapa pemain menyelesaikan game bersamaan.
   - Mencegah pencatatan ganda dengan memeriksa kolom `runId` sebelum `sheet.appendRow()`.
   - Menyimpan gambar tanda tangan Base64 menjadi informasi terverifikasi / formula gambar ringkas tanpa menembus batas 50.000 karakter per sel Google Sheets.

---

## 5. Strategi Isolasi Branch `research` vs `prototype`

- Seluruh file baru dan perubahan fitur riset ini hanya dikerjakan dan di-commit di branch **`research`**.
- Tidak menyentuh file data karakter, kartu, cerita, atau mekanik karakter (`karakter.json`, `teknik.json`, `cardEffects.ts`, `expertMechanics.ts`), sehingga branch `prototype` bebas berkembang ke versi 2.4+ dan dapat di-*merge* kapan saja tanpa *merge conflict*.
