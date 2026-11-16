# SPEC: Standardisasi Trait V3 & Integrasi Sistem MBTI 3-Tahap — Jadwal-In!

## Metadata

| Field | Nilai Kanonik |
|---|---|
| **Versi** | 1.0.0 |
| **Tanggal** | 16 November 2026 |
| **Status** | FINAL PLAN — Menunggu Persetujuan Eksekusi |
| **Cakupan** | Standardisasi Nama Trait Bahasa Inggris (V3) + Tahap 1 (Profil & Jebakan Prokrastinasi MBTI di Briefing) + Tahap 2 (Rapor Cermin MBTI di Ending) + Tahap 3 (Sinergi Mikro MBTI di Engine) |
| **Dokumen Rujukan** | `GEMINI.md`, `docs/SPEC_KARAKTER_V3.md` (Bagian 4), `.agents/rules/04-warta-update-notes.md`, `.agents/rules/05-i18n-l10n-protocol.md` |

---

## 1. Standardisasi Nama Trait Bahasa Inggris Murni (Standar V3)

Sesuai `docs/SPEC_KARAKTER_V3.md` (Bagian 4), seluruh nama trait karakter menggunakan **nama bahasa Inggris kanonik tanpa tanda kurung atau embel-embel terjemahan** di seluruh bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`), baik pada `karakter.json`, `expertCharacters.ts`, `characterBriefingData.ts` (`laymanSkill.skillName`), maupun `src/data/locales/data_<locale>.json`.

Tidak ada penambahan "Julukan Kampus" baru karena identitas julukan karakter sudah diwakili secara tunggal oleh **Trait Resmi Standar V3** berikut:

| ID | Karakter | MBTI | Trait Lama (Tidak Seragam) | Trait Resmi Standar V3 (Kanonik) |
|---|---|---|---|---|
| `CHR-01` | Raden | `ENFJ` | Social Butterfly / Jiwa Sosial & Resonansi Komunitas | **`Social Butterfly`** |
| `CHR-02` | Nirmala | `INFP` | Nocturnal Muse / Daya Cipta Jam Larut | **`Midnight Muse`** |
| `CHR-03` | Celyn | `ISFP` | Perfectionist Touch / Sentuhan Perfeksionis | **`Tinker Touch`** |
| `CHR-04` | Fabian | `ENTJ` | Pragmatic Hustler / Perencana Taktis & Eksekusi Bisnis | **`Executive Excellent`** |
| `CHR-05` | Divan | `ESFJ` | Reflective Learner / Pembelajar Reflektif | **`Marvelous Prodigy`** |
| `CHR-06` | Sheva | `INTJ` | Deep Architect / Arsitek Fokus Mendalam | **`Peak Performance`** |
| `CHR-07` | Bhumi | `INFJ` | Adaptive Mind | **`Adaptive Mind`** |
| `CHR-08` | Mahika | `ISTP` | Clinical Triage & Code Blue | **`Critical Clinic`** |
| `CHR-09` | Rendra | `ENTP` | The Devil's Court | **`Devil in Disguise`** |
| `CHR-10` | Rasheed | `INTP` | Dual-Task Autonomous AI | **`AI Co-Pilot`** |
| `CHR-11` | Nindya | `ESTJ` | Prestressed Resilience | **`Prestressed Resilience`** |
| `CHR-12` | Pia | `ENFP` | Trifecta Reagen Kimia | **`Chemical Princess`** |

*(Karakter `CHR-13` s.d. `CHR-24` tetap menggunakan nama trait bahasa Inggris murninya: `Magical Melody`, `La Nostalgia`, `Seven Deadly Sins`, `Just a Lovely Guy`, `Pitch Dark Poet`, `Gogh?`, `Tangled Trades`, `Mr. Knows It All`, `Overengineered Systems`, `Mindfulness`, `Friendly Companion`, `Resilient Builder`).*

---

## 2. Spesifikasi Tahap 1 (Opsi 2 — Eksekusi Segera): Bedah Psikologi & Jebakan Prokrastinasi MBTI di Laman Briefing (`PG-02B`)

### 2.1 Tujuan & Batasan
- Memberikan penjelasan ramah non-gamer mengenai **bagaimana tipe MBTI karakter membentuk gaya belajar, cara mengisi energi, dan jebakan menunda tugas (prokrastinasi)** mereka di kampus.
- **Tanpa Julukan Kampus tambahan** (langsung terhubung dengan nama Trait Bahasa Inggris V3).
- **Mitigasi Batas 1.000 Baris (Hukum #2)**: Karena `CharacterBriefingScreen.tsx` sudah mencapai 854 baris, data profil MBTI ditempatkan di modul terpisah `src/data/mbtiProfileData.ts` dan dirender melalui sub-komponen ringan atau blok ringkas.

### 2.2 Kontrak Data (`src/data/mbtiProfileData.ts`)
```ts
export interface MbtiCampusInsight {
  mbti: string;
  energyAndFocus: string;      // E/I & S/N: Sumber energi & cara menyerap materi kuliah
  procrastinationTrap: string; // T/F & J/P: Pemicu khas menunda tugas / macet belajar
}
```
Tersedia lengkap untuk 6 bahasa aktif (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).

---

## 3. Spesifikasi Tahap 2 (Opsi 4): Rapor Cermin MBTI di Akhir Semester (`PlayStyleCard`)

### 3.1 Algoritma Deterministik 4 Dimensi (`evaluateRunMbtiMirror` di `src/engine/playStyle.ts`)
Menganalisis `summary.actionHistory` di akhir semester untuk memetakan **MBTI Gaya Main Aktual Pemain (`playerRunMbti`)** dan membandingkannya dengan **MBTI Karakter (`characterMbti`)**:

1. **Dimensi 1 — `E` (Sosial/Ekspresif) vs `I` (Mandiri/Reflektif)**:
   - Hitung aksi istirahat sosial (`IST_02`, `IST_04`, `IST_06`, `IST_11`) serta keberanian mengambil aksi di siang/sore ramai vs istirahat mandiri/tidur (`IST_01`, `IST_05`, `IST_07`, `IST_09`) dan belajar larut malam.
2. **Dimensi 2 — `S` (Praktis/Eksekusi Tugas) vs `N` (Konseptual/Pemahaman)**:
   - Bandingkan rasio total perolehan Progres Tugas (`totalProgChange`) terhadap total Poin Pemahaman (`totalUndChange`) serta penggunaan *reroll* ide.
   - Jika fokus eksekusi progres $\ge$ pemahaman $\rightarrow$ **`S`**, jika fokus penguasaan konsep/pemahaman lebih dominan $\rightarrow$ **`N`**.
3. **Dimensi 3 — `T` (Taktis/Tahan Tekanan) vs `F` (Harmonis/Jaga Suasana Hati)**:
   - Jika rata-rata Joy dijaga tinggi atau rajin memulihkan suasana hati (`restRatio >= 0.25`) $\rightarrow$ **`F`**, jika memacu kartu agresif meski stres tinggi / rehat minim $\rightarrow$ **`T`**.
4. **Dimensi 4 — `J` (Terjadwal/Cicil Awal) vs `P` (Spontan/Deadliner)**:
   - Jika menggunakan *Aturan 85% Kumpul Nekat* (`hasClutch`) atau rasio kartu malam tinggi (`nightRatio >= 0.32`) $\rightarrow$ **`P`**, jika tuntas terjadwal tanpa kumpul nekat $\rightarrow$ **`J`**.

### 3.2 Output & UI di `PlayStyleCard.tsx`
- Menampilkan pita perbandingan di dalam `PlayStyleCard`:
  - **Watak Karakter**: mis. `ENFJ`
  - **Gaya Mainmu**: mis. `INTP`
  - **Sinkronisasi**: `0%` / `25%` / `50%` / `75%` / `100%` (jumlah huruf yang cocok dari 4 dimensi) beserta 1 kalimat refleksi jenaka dalam 6 bahasa.

---

## 4. Spesifikasi Tahap 3 (Opsi 3): Sinergi Mikro 4-Huruf MBTI di Engine Gameplay

### 4.1 Prinsip Keseimbangan (Non-Invasive Micro-Affinity)
Agar tidak mengubah kalkulasi 58 Kartu Teknik di `FigmaCardView` dan tidak merusak hasil unit test kartu yang sudah ada, efek mikro MBTI dipasang pada **momen transisi istirahat (`executeQuickRest`)** dan **momen pengumpulan tugas (`turnInTask`)**:

1. **Afinitas Huruf Pertama (`E` vs `I`) saat Aksi Istirahat (`IST_nn`)**:
   - **Karakter `E` (`ENFJ`, `ENTJ`, `ESFJ`, `ENTP`, `ESTJ`, `ENFP`, `ESFP`, `ESTP`)**:
     - Saat mendapatkan hasil istirahat bertema **Sosial/Luar Kamar** (`IST_02`, `IST_04`, `IST_06`, `IST_11`) dan kondisi **Stres saat itu $\ge 5$**, memperoleh bonus tambahan **`-1 Stres`**.
     - Memicu *Float Badge* (Hukum #18) & baris efek istirahat: `"Afinitas Ekstrovert: -1 Stres"`.
   - **Karakter `I` (`INFP`, `ISFP`, `INTJ`, `INFJ`, `ISTP`, `INTP`, `ISFJ`)**:
     - Saat mendapatkan hasil istirahat bertema **Tenang/Mandiri** (`IST_01`, `IST_05`, `IST_07`, `IST_09`) dan kondisi **Joy saat itu $\le 5$**, memperoleh bonus tambahan **`+1 Joy`**.
     - Memicu *Float Badge* (Hukum #18) & baris efek istirahat: `"Afinitas Introvert: +1 Joy"`.
2. **Afinitas Huruf Terakhir (`J` vs `P`) saat Mengumpulkan Tugas (`turnInTask`)**:
   - **Karakter `J` (Terjadwal)**:
     - Saat mengumpulkan tugas wajib dengan progres **$\ge 100\%$** dan sisa tenggat waktu masih **$\ge 3$ babak**, memperoleh bonus **`+1 Joy`**.
     - Memicu *Float Badge*: `"Kepuasan Terjadwal: +1 Joy"`.
   - **Karakter `P` (Spontan / Kepepet)**:
     - Saat mengumpulkan tugas wajib pada sisa tenggat **$\le 1$ babak** ATAU menggunakan **Aturan 85% Kumpul Nekat**, memperoleh kelegaan **`-1 Stres`**.
     - Memicu *Float Badge*: `"Lega Setelah Kepepet: -1 Stres"`.

*(Catatan Hukum #13: Teks Float Badge dan log pemain tidak boleh menampilkan kode simbolik dalam kurung seperti `(E)` atau `(IST_01)`, melainkan langsung teks ramah awam seperti `"Afinitas Ekstrovert: -1 Stres"`).*

---

## 5. Protokol Review Mendalam 5-Axis (Mandatory Gate Sebelum Selesai)

Setiap tahap wajib melewati **5-Axis Deep Review Protocol** berikut sebelum dinyatakan tuntas:

1. **Axis 1 — Audit Konstitusi & Hukum #13 / #14 / #18**:
   - Grep seluruh file yang disentuh untuk memastikan **0 kemunculan kode internal** (`CHR-nn`, `TEK_nn`, `IST_nn`, dll.) di string UI pemain.
   - Pastikan **0 penggunaan font mikro** (`text-[8px]` s.d. `text-[11px]`) pada komponen yang ditambah/diubah; minimal `text-xs` (12px) untuk badge dan `text-sm`/`text-base` untuk isi.
   - Pastikan seluruh modifikasi stat di Tahap 3 memicu `FloatingNumbersFx` (Hukum #18).
2. **Axis 2 — Audit Multi-Bahasa 6 Locale (`05-i18n-l10n-protocol.md`)**:
   - Pastikan tidak ada ternary `locale === 'id' ? ... : ...` di dalam file komponen `.tsx`.
   - Pastikan seluruh key UI baru, data `mbtiProfileData.ts`, teks `PlayStyleCard`, `i18nActionLog.ts`, dan `warta_*.ts` tersedia penuh di `id`, `en`, `en-slang`, `zh`, `ja`, dan `es-MX`.
   - Jalankan `npx vitest run src/engine/i18nAudit.test.ts src/engine/i18n.test.ts src/data/patchNotesData.test.ts`.
3. **Axis 3 — Audit Batas Baris File Produksi (Hukum #2)**:
   - Periksa jumlah baris seluruh file yang diedit (`CharacterBriefingScreen.tsx`, `CharacterSelectScreen.tsx`, `PlayStyleCard.tsx`, `playStyle.ts`, `gameTurn.ts`) agar tidak ada file baru yang melampaui ambang peringatan 1.000 baris tanpa izin.
4. **Axis 4 — Audit Determinisme & Regresi Engine**:
   - Buat unit test dedikasi `src/engine/mbtiIntegration.test.ts` yang menguji:
     - Konsistensi nama Trait V3 bahasa Inggris di seluruh karakter.
     - Kelengkapan profil MBTI 6 bahasa untuk seluruh karakter.
     - Kalkulasi `evaluateRunMbtiMirror` (kasus `ESTJ` vs `INFP`, persentase kecocokan 0%–100%).
     - Efek mikro istirahat `E`/`I` dan pengumpulan tugas `J`/`P`.
5. **Axis 5 — Full Test Suite & Production Build Verification**:
   - Wajib lulus `npm test -- --run` (100% test suite hijau) dan `npm run build` (`tsc -b && vite build` 0 error).
