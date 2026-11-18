# SPEC_TUTORIAL_V2 — Sistem Tutorial, Bantuan Darurat In-Game, Anna Multi-Varian, & Bingkai Hazard

**Status:** Draft Final Siap Eksekusi (`/architect`)  
**Cakupan:** Driver.js Mobile Scaling, In-Game Emergency Help + Guidebook Integration, Anna Companion Bubble Variants + Contextual Onboarding, Stage Hazard/Police-Line Frame, & Panduan Karakter Mahir (`CHR-07` s.d. `CHR-15`).  
**Kepatuhan Konstitusi:** Hukum #1–#19 (`GEMINI.md`), Tanpa Dependency Baru, Tanpa Blur/Glow Berat (`03-game-ui.md`), Lokalisasi 6 Bahasa (`05-i18n-l10n-protocol.md`).

---

## 1. Tujuan & Masalah yang Diselesaikan

1. **Masalah #1 (Pemain Langsung Main Tanpa Baca Tutorial Awal):**
   - Pemain yang langsung menekan **"Mulai Semester"** tanpa membuka sandbox tutorial tetap mendapat panduan kontekstual *learn-by-playing* langsung dari **Bubble Chat Anna** (tanpa memunculkan modal pop-up baru yang mengganggu alur).
2. **Masalah #2 (Pemain Tidak Membaca Detail Efek & Kondisi Vitalitas Penyebab Kalah):**
   - Mengganti peringatan pop-up tambahan dengan **2 kanal visual terintegrasi yang langsung *noticeable* namun ringan GPU**:
     - **A. Varian Visual Bubble Chat Anna (`AnnaFloatingCompanion.tsx`)**: Bubble chat memiliki varian tampilan sesuai tingkat urgensi (`info` / `tip` / `warning` / `danger` / `expert`), dilengkapi badge alasan bahaya eksplisit (misal: `⚠️ BAHAYA BURNOUT 2/3 BABAK`, `🚨 1X LAGI BOLOS = DO`).
     - **B. Bingkai Layar Hazard / Police-Line (`GameplayScreen.tsx`)**: Menggantikan garis putus-putus tipis lama dengan **Flat Caution / Police-Line Hazard Frame** bergaya *Student Notebook / Anime UI* (strip diagonal solid kuning-hitam / merah-putih di tepi layar + tag sudut `⚠️ CAUTION / DANGER`) tanpa `backdrop-blur` atau `box-shadow` berat.
3. **Masalah #3 (Tombol `BANTUAN` In-Game Terlalu Sederhana & Tidak Ada Akses Guidebook):**
   - Tombol **`BANTUAN [H]`** di dock kanan `GameplayScreen.tsx` kini membuka **Buku Panduan (`TutorialModal.tsx`) dengan Mode Kontekstual In-Game** yang memuat:
     - **Header Bantuan Cepat**: Tombol langsung **"🎯 Mulai Tur Tunjuk Tombol (Spotlight UI)"** bagi yang ingin ditunjukkan posisi tombol di meja, berdampingan dengan seluruh 8 Bab Buku Panduan bagi yang suka membaca.
     - **Banner Diagnosa Situasi & Karakter Aktif**: Menampilkan status bahaya saat ini dan langsung membuka panduan mekanik karakter yang sedang dimainkan.
4. **Masalah #4 (Ukuran Driver.js Terlalu Besar di Layar Mobile Landscape):**
   - Menyesuaikan `.driver-popover.crystal-driver-popover` di `src/index.css` dan konfigurasi `driver()` agar responsif terhadap tinggi/lebar viewport mobile (`814×366` / `max-height: 540px`), sehingga tidak menutupi layar dan elemen target.
5. **Masalah #5 (Tidak Ada Tutorial Khusus 9 Karakter Mahir `CHR-07`–`CHR-15`):**
   - Menambahkan **Spotlight Tur Perdana Karakter Mahir** (2–3 step Driver.js ringkas yang menyorot HUD unik karakter Mahir di Hari 1 Pagi atau saat klik Tur Bantuan) serta **Panduan Taktis Lengkap 9 Karakter Mahir** (`Bhumi`, `Mahika`, `Rendra`, `Rasheed`, `Nindya`, `Pia`, `Seruni`, `Senja`, `Karsa`) di dalam Guidebook & Bubble Anna.

---

## 2. Arsitektur Solusi per Modul (Vertical Slices)

```mermaid
flowchart TD
    subgraph Slice1 ["Slice 1: Driver.js Mobile & Responsive Scaling"]
        CSS["src/index.css (.crystal-driver-popover media queries)"]
        DRV["TutorialGuide.tsx & GameplayHelpTour.ts (dynamic stagePadding/side)"]
    end

    subgraph Slice2 ["Slice 2: Bingkai Layar Hazard / Police-Line & Varian Bubble Anna"]
        BRD["GameplayScreen.tsx (Flat Hazard / Police-Line Border Frame)"]
        ANNA_DATA["annaCompanionData.ts & annaCompanion.ts (Urgency Variants + Contextual Onboarding)"]
        ANNA_UI["AnnaFloatingCompanion.tsx (4 Visual Bubble Themes: Default, Tip, Warning, Danger)"]
    end

    subgraph Slice3 ["Slice 3: In-Game Guidebook + Pusat Bantuan Darurat"]
        HELP_BTN["GameplayScreen.tsx (Tombol BANTUAN [H] -> TutorialModal In-Game Mode)"]
        MODAL["TutorialModal.tsx (Banner Diagnosa Darurat + Tombol Trigger Spotlight Tour)"]
    end

    subgraph Slice4 ["Slice 4: Tutorial & Spotlight 9 Karakter Mahir (CHR-07 s.d. CHR-15)"]
        EXP_TOUR["GameplayHelpTour.ts (Dynamic Character-Specific Spotlight Steps)"]
        EXP_GUIDE["tutorialGuideData.ts (Panduan Mekanik Mendalam 9 Karakter Mahir 6 Bahasa)"]
    end

    Slice1 --> Slice2 --> Slice3 --> Slice4
```

---

### Slice 1: Perbaikan Ukuran Driver.js di Mobile (`src/index.css`, `TutorialGuide.tsx`, `GameplayHelpTour.ts`)
- **Akar Masalah:** `.driver-popover` dipasang di `document.body` (di luar `#game-stage` yang di-scale). Pada layar mobile `814×366`, `max-width: 580px` dan `padding: 22px 26px` memakan hampir seluruh layar.
- **Spesifikasi Teknis:**
  - Di `src/index.css`:
    - Untuk `@media (max-height: 540px), (max-width: 960px)` (Mobile Landscape / layar kompak):
      - `max-width: min(340px, 46vw) !important`
      - `padding: 10px 14px !important`, `border-radius: 10px !important`
      - `.driver-popover-title`: `font-size: 13px !important`, `line-height: 1.25 !important`
      - `.driver-popover-description`: `font-size: 11.5px !important`, `line-height: 1.4 !important`, `margin-top: 5px !important`
      - `.driver-popover-footer`: `margin-top: 8px !important`
      - `.driver-popover-footer button`: `font-size: 11px !important`, `padding: 4px 10px !important`
      - `.driver-popover-progress-text`: `font-size: 10.5px !important`
  - Di `TutorialGuide.tsx` & `GameplayHelpTour.ts`:
    - Buat helper `getDriverStageConfig()` yang mendeteksi viewport kompak (`window.innerHeight < 540 || window.innerWidth < 960`) dan mengembalikan `stagePadding: 4, stageRadius: 8` (dibanding desktop `8` dan `12`).

---

### Slice 2: Varian Bubble Chat Anna & Bingkai Layar Hazard / Police-Line (Tanpa Pop-Up Baru)

#### A. 4 Varian Visual Bubble Chat Anna (`AnnaFloatingCompanion.tsx` & `annaCompanion.ts`)
Alih-alih menambah pop-up baru, seluruh peringatan syarat kalah, *early-warning* vitalitas, dan *micro-tips* belajar sambil bermain disalurkan melalui **Bubble Chat Anna** dengan 4 tema visual yang kontras:

| Varian (`tone`) | Kapan Aktif | Tampilan Visual Bubble (`AnnaFloatingCompanion.tsx`) |
|---|---|---|
| **`danger`** *(Darurat Kalah)* | Stres ≥ 9 (atau streak Stres 10), Joy = 0 streak, Bolos = 1 (rawan DO), Energi = 0, Krisis Karakter Mahir (AI Crash, Ruminasi, Code Blue) | Latar `#FEF2F2` (Merah Muda Kertas Peringatan), Border tebal `3px solid #DC2626`, Header Strip Hazard Merah-Kuning (`bg-[#DC2626] text-[#FEF08A]`), Badge status eksplisit (misal `🚨 BAHAYA KALAH · STRES KRITIS`), durasi tampil lebih lama (`12 detik`), animasi masuk *spring shake* halus. |
| **`warning`** *(Waspada)* | Stres = 8, Energi ≤ 2, Joy ≤ 2, Beban Mental > 6 (Overload), Malam hari rawan Logical Fallacy | Latar `#FFFBEB` (Kertas Amber), Border `2.5px solid #D97706`, Header Strip Oranye-Kuning (`bg-[#D97706] text-[#FFFBEB]`), Badge `⚠️ PERINGATAN VITALITAS`. |
| **`tip`** *(Onboarding / Mekanik)* | First-time *Learn-by-Playing* (pertama kali tugas 100% siap kumpul, pertama kali jadwal kuliah muncul, pertama kali main Karakter Mahir di Hari 1 Pagi) | Latar `#EFF6FF` (Kertas Catatan Biru), Border `2px solid #2563EB`, Header Strip Biru Akademik (`bg-[#1D4ED8] text-white`), Badge `💡 TIPS KAMPUS`. |
| **`normal`** *(Sapaan / Santai)* | Kondisi stabil, awal chapter normal | Latar kertas hangat `#FFFDF9` dengan border coklat `#8C6D53` (seperti sekarang). |

- **Interaksi Tambahan pada Maskot Anna**:
  - Menambahkan tombol kecil / klik pada avatar Anna atau di dalam bubble (`"📖 Buka Panduan"` pada pesan `danger`/`warning`/`tip`) jika pemain ingin langsung melompat ke bab penjelasan terkait di `TutorialModal`.

#### B. Bingkai Layar Hazard / Police-Line (`GameplayScreen.tsx` & `src/index.css`)
Menggantikan `border-4 border-dashed border-[#991B1B]` yang kurang terlihat dengan sistem **Flat Caution / Hazard Frame** tanpa efek blur/shadow berat:
- **Level 1 — Waspada (`tension.level === 'elevated'` / Stres ≥ 8 / Joy ≤ 2 / Beban Mental Overload)**:
  - Bingkai tepi solid tegas `#D97706` (`border-[6px]`) dengan siku-siku sudut (*corner brackets*) bergaya marka peringatan kuning-hitam.
- **Level 2 — Kritis / Police-Line Hazard (`isCriticalDanger`: Stres = 10, Joy = 0, Bolos = 1 saat ada Kuliah, atau Kondisi Darurat Karakter Mahir)**:
  - **Flat Hazard Stripe Frame** di sekeliling tepi layar (`8px`–`10px`) menggunakan pola garis miring solid 2 warna tanpa gradasi halus (`repeating-linear-gradient(-45deg, #DC2626 0 14px, #FACC15 14px 28px)` pada `border-image` atau 4 strip tepi tipis `h-2.5` / `w-2.5` di atas, bawah, kiri, kanan) + **Pita Peringatan Sudut Atas (`⚠️ DANGER · AMBANG BATAS KALAH`)** yang berkedip tegas secara berkala (CSS opacity step/pulse ringan, 0% GPU blur).

---

### Slice 3: Integrasi Guidebook & Pusat Bantuan Darurat pada Tombol `BANTUAN [H]` In-Game
- **Perubahan Alur Tombol `BANTUAN` (`GameplayScreen.tsx`)**:
  - Klik tombol **`BANTUAN`** di dock kanan meja belajar (atau tekan tombol keyboard `H`) kini membuka **`TutorialModal`** dalam mode **In-Game (`isInGame = true`)**.
- **Peningkatan `TutorialModal.tsx` saat `isInGame = true`**:
  1. **Baris Aksi Cepat di Header Modal**:
     - Tombol menonjol **"🎯 Tunjuk Fungsi Tombol di Layar (Tur Interaktif)"**: Jika diklik, menutup modal dan langsung menjalankan Driver.js `startGameplayHelpTour(undefined, locale, currentRun?.characterId)` untuk menunjuk elemen-elemen meja belajar satu per satu.
  2. **Kartu Diagnosa Darurat Otomatis (di atas Bab yang aktif / Tab Khusus Situasi Saat Ini)**:
     - Membaca `currentRun` secara langsung dan menampilkan maksimal 2 kartu diagnosa paling relevan saat itu:
       - Contoh jika Stres ≥ 8: *"⚠️ Stresmu saat ini tinggi (8/10). Jika menyentuh 10 selama 3 babak berturut-turut, kamu kalah (Burnout). Gunakan Kopi Istirahat (+3⚡, -2 Stres) atau kartu penurun stres."*
       - Contoh jika ada tugas 100% belum dikumpul: *"✅ Ada tugas yang sudah 100% di mejamu! Klik 'Kumpulkan Sekarang!' agar Beban Pikiran turun."*
       - Contoh jika sedang memakai Karakter Mahir: Tombol pintas **"Lihat Mekanik Khusus [Nama Karakter]"** yang langsung membuka panduan karakter tersebut.

---

### Slice 4: Panduan & Spotlight Khusus 9 Karakter Mahir (`CHR-07` s.d. `CHR-15`)
Memastikan ke-9 Karakter Mahir memiliki panduan taktis yang jelas baik secara visual (Driver.js spotlight) maupun bacaan (Guidebook & Bubble Anna):

1. **Spotlight Dinamis Karakter Mahir di `GameplayHelpTour.ts`**:
   - Ketika pemain menekan **"🎯 Tunjuk Fungsi Tombol di Layar"** saat memainkan karakter Mahir (atau otomatis ditawarkan lewat Bubble Anna di Hari 1 Pagi), tur Driver.js menyertakan langkah khusus untuk karakter yang sedang aktif:
     - **`CHR-07` Bhumi**: Menyorot bar Energi & menjelaskan *Over-cap Energy* (tabungan energi cadangan di atas 10) + bahaya *Mental Exhaustion*.
     - **`CHR-08` Mahika**: Menyorot meja tugas & menjelaskan akselerasi progres tiap tugas selesai, rantai stase klinis menuju OSCE, & risiko *Code Blue*.
     - **`CHR-09` Rendra**: Menyorot fase waktu & kartu tangan, menjelaskan efek kartu terbalik di Malam hari & mekanik persidangan *The Court*.
     - **`CHR-10` Rasheed**: Menyorot Slot 2 `[AI Co-Pilot]` di meja tugas (batas cicilan otomatis 75% progres) & risiko *Drift Crash* (teka-teki logika Sudoku 4×4).
     - **`CHR-11` Nindya**: Menyorot meja tugas & menjelaskan bonus efisiensi saat meja penuh, kunci skala tugas, serta wajib *Asistensi Dosen*.
     - **`CHR-12` Pia**: Menyorot mekanik *Laboratorium Reagen* (pencampuran 3 reagen Asam, Basa, Katalis di awal chapter) & imbal balik reaksinya.
     - **`CHR-13` Seruni**: Menyorot `#seruni-score-tray` (Partitur 7 Slot Nada & stack *Sarasvati* di kanan atas), menjelaskan cara mengumpulkan not dari kartu hingga *Ledakan 7→1* dan bahaya *Gugup Panggung* di Stres 10.
     - **`CHR-14` Senja**: Menyorot `#senja-camera-tray` (Kamera Analog 5 Roll Film, Album 3 Slot, & tombol *Nostalgia* di kanan atas), menjelaskan kapan harus memotret kondisi sehat dan konsekuensi 4 babak *Ruminasi*.
     - **`CHR-15` Karsa**: Menyorot ikon *Topeng 7 Dosa* pada kartu di tangan dan bar kecenderungan *Id / Ego / Superego* menuju *Finale Performance*.

2. **Detail Panduan Cara Bermain di `TutorialModal.tsx` (Bab Karakter)**:
   - Melengkapi kartu karakter di Bab 7 (`characters`) dengan kotak **"Cara Bermain & Tips Taktis"** yang merinci mekanik positif, pantangan negatif, dan cara menangani kondisi darurat masing-masing karakter dalam 6 bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).

---

## 3. Batasan & Guardrails (Out of Scope / Pantangan)
- **TIDAK ADA** pop-up modal baru yang memotong layar secara paksa saat vitalitas kritis (semua lewat varian Bubble Anna + Bingkai Layar Police-Line/Hazard).
- **TIDAK ADA** efek `backdrop-blur`, `box-shadow` glow neon, atau filter CSS berat yang menurunkan FPS di mobile.
- **TIDAK ADA** perubahan pada formula matematika game di `src/engine/` atau struktur save data kanonik yang merusak kompatibilitas save lama.
- **PATUH** Hukum #13 (bebas kode internal `CHR-nn`, `TEK_nn` di UI) & Hukum #19 (6 bahasa sinkron dan lulus `i18nAudit.test.ts`).

---

## 4. Kriteria Verifikasi (Definition of Done)
1. Di viewport mobile landscape (`814×366`), popover Driver.js tampil ringkas (`≤ 340px` lebar), tidak terpotong, dan tombol `Kembali / Lanjut` mudah diklik.
2. Saat Stres/Joy/Presensi masuk ambang bahaya, **Bingkai Police-Line / Caution** muncul dengan jelas di tepi layar dan **Bubble Chat Anna** berubah ke varian `warning` / `danger` lengkap dengan badge syarat kalah.
3. Klik tombol `BANTUAN` di kanan meja belajar membuka `TutorialModal` (lengkap dengan diagnosa kondisi saat ini & tombol untuk memicu Spotlight UI Tour).
4. Ke-9 Karakter Mahir (`Bhumi`, `Mahika`, `Rendra`, `Rasheed`, `Nindya`, `Pia`, `Seruni`, `Senja`, `Karsa`) memiliki langkah spotlight khusus dan panduan cara bermain di Guidebook (6 bahasa).
5. `npm run build` (`tsc -b && vite build`) bersih 0 error dan `npm test -- --run` lulus 100%.
