# SPEC & PLAN FINAL: 3 Karakter Versi Mudah / Reguler (Bhumi, Rasheed, Nindya)

## Metadata Dokumen

| Field | Nilai Kanonik |
|---|---|
| **Versi** | 1.0.0 (Final Implementation Spec & Plan) |
| **Tanggal** | 16 November 2026 |
| **Status** | READY FOR IMPLEMENTATION |
| **Cakupan Karakter** | `CHR-22` **Bhumi** (FPsi · 20 SKS), `CHR-23` **Rasheed** (FTI · 21 SKS), `CHR-24` **Nindya** (FTSP · 21 SKS) |
| **Kategori Roster** | **Reguler / Mudah** (Tampil di tab `REGULER (9)` & `SEMUA (21)` pada `CharacterSelectScreen.tsx`) |
| **Dokumen Rujukan** | `docs/SPEC_NEW_ROSTER_VARIANTS.md`, `D:\Download\Konsep_Karakter_Baru.docx`, `GEMINI.md` |

---

## 1. Tujuan & Prinsip Desain

Ketiga karakter ini (`CHR-22` Bhumi, `CHR-23` Rasheed, `CHR-24` Nindya) dirancang sebagai **versi Reguler/Mudah** dari karakter Mahir (`CHR-07`, `CHR-10`, `CHR-11`) dengan tujuan:
1. **Ramah Non-Gamer & Tanpa Mini-Game Penghambat**: Menghilangkan *Dadu Gacha Adapt & Overwhelmed Crash* (Bhumi), *Dual-Slot AI Drift & Puzzle Sudoku 4x4* (Rasheed), serta *Penolakan Asistensi Dosen & Studio Hangover* (Nindya).
2. **Beban Tugas Standar Reguler (11–14 Tugas Aktif per Run)**: Menggunakan distribusi probabilitas tugas (`Pasti`, `Sedang`, `Kecil`, dan `Pool TA`) yang setara dengan 6 karakter reguler awal (`CHR-01` s.d. `CHR-06`), tanpa rantai prasyarat (*prerequisite lock*) yang mengunci progres pemain.
3. **Nama Karakter Bersih di UI Pemain (Hukum #13)**: Di seluruh layar permainan, ketiganya tampil dengan nama asli **`Bhumi`**, **`Rasheed`**, dan **`Nindya`** (tanpa embel-embel `(Santai)` atau `(Mudah)` dan tanpa kode `CHR-22`..`CHR-24`), dibedakan melalui **Nama Trait** (`Mindfulness`, `Friendly Companion`, `Resilient Builder`), jumlah SKS, dan penempatan pada tab **REGULER**.
4. **Kepatuhan WYSIWYG 5-Stat (`FigmaCardView` — Hukum #16) & Float Badge (`FloatingNumbersFx` — Hukum #18)**: Seluruh modifikasi biaya energi, progres dasar, pemahaman, dan konversi stres wajib tercermin langsung secara *real-time* pada angka 5-stat kartu fisik di tangan serta memicu *Floating Badge* saat dieksekusi.

---

## 2. Spesifikasi Mekanik Per Karakter

### 2.1 `CHR-22`: Bhumi (Versi Reguler / Mudah)

#### A. Profil & Parameter Dasar
| Atribut | Nilai Kanonik |
|---|---|
| **ID Sistem** | `CHR-22` (Mewarisi aset visual & daftar mata kuliah `CHR-07`) |
| **Nama Tampilan UI** | `Bhumi` |
| **Fakultas / Program Studi** | FPsi — S1 Psikologi |
| **MBTI & Total SKS** | INFJ · **20 SKS** (Disederhanakan dari 22 SKS) |
| **Stat Vitalitas Awal** | **Energi: 6** \| **Joy: 4** \| **Stres: 0** |
| **Nama Trait Utama** | `Mindfulness` |
| **Kemunculan Tugas Akhir** | Hari ke-8 s.d. Hari ke-9 perkuliahan (tanpa syarat prasyarat tugas sebelumnya) |

#### B. Aturan Mekanik & Formula Engine (`Mindfulness`)
1. **Batas Kenaikan Stres Maksimal +3 & Konversi Kelebihan Stres (*Stress Overflow Conversion*)**:
   - Setiap kali Bhumi (`CHR-22`) menerima penambahan Stres ($\Delta \text{Stres} > 0$) dari sumber mana pun (Kartu Teknik, Istirahat, Event Kampus, Penalti Beban Mental Malam, atau Kedatangan Tugas Baru):
     - Jika $\Delta \text{Stres} \le 3$: Stres bertambah normal sebesar $\Delta \text{Stres}$.
     - Jika $\Delta \text{Stres} \ge 4$:
       - Stres yang diterima **dibatasi maksimal +3** ($\Delta \text{Stres}_{\text{efektif}} = 3$).
       - Kelebihan stres sebesar $\text{Overflow} = \Delta \text{Stres} - 3$ langsung **dikonversi menjadi pemulihan Energi dan Joy (prioritas Energi)**:
         $$\Delta \text{Energi}_{\text{bonus}} = \min(10 - \text{Energi}_{\text{saat\_ini}}, \text{Overflow})$$
         $$\Delta \text{Joy}_{\text{bonus}} = \min\big(10 - \text{Joy}_{\text{saat\_ini}}, \max(0, \text{Overflow} - \Delta \text{Energi}_{\text{bonus}})\big)$$
   - **Float Badge Wajib**: Saat konversi aktif, muncul *Float Badge* hijau: `"Mindfulness: Stres Tertahan (+X⚡ / +Y★)"`.
2. **Penalti Progres pada Tugas Skala Besar & Tugas Akhir (`-20%`)**:
   - Saat Bhumi memainkan kartu teknik belajar pada tugas berskala `'Besar'` atau `'Tugas Akhir'`, perolehan progres dasar kartu dikalikan **`0.80` (`-20%`)** (dibulatkan dengan `Math.round`).
   - Wajib dihitung langsung di dalam `calcEffectiveCardStats` agar angka progres di kartu fisik (`FigmaCardView`) sudah menampilkan nilai bersihnya (WYSIWYG).
3. **Sensitivitas Tugas Baru (`+1 Stres` Saat Tugas Muncul)**:
   - Setiap kali tugas baru beralih status dari `QUEUED` menjadi `ACTIVE` (termasuk kemunculan Tugas Akhir di babak Pagi, tetapi **tidak** termasuk 3 tugas awal di Hari 1 Pagi saat inisialisasi semester), Bhumi langsung menerima **`+1 Stres`** saat pop-up kedatangan tugas muncul.
   - Muncul *Float Badge*: `"Beban Tugas Baru: +1 Stres"`.
4. **Reduksi Perolehan Joy Umum (`-1 Joy`)**:
   - Setiap kali Bhumi memperoleh tambahan Joy positif ($\Delta \text{Joy} > 0$) dari Kartu Teknik, Istirahat, atau Event Kampus (**kecuali** Joy hasil konversi kelebihan stres `Mindfulness`), perolehan Joy tersebut dikurangi **`-1`** (minimal menjadi `0`, sehingga kartu/aksi yang memberi `+1 Joy` menjadi `+0 Joy`, tetapi tidak pernah mengubahnya menjadi minus).
   - Wajib ditampilkan secara WYSIWYG pada angka Joy kartu fisik di `calcEffectiveCardStats`.

---

### 2.2 `CHR-23`: Rasheed (Versi Reguler / Mudah)

#### A. Profil & Parameter Dasar
| Atribut | Nilai Kanonik |
|---|---|
| **ID Sistem** | `CHR-23` (Mewarisi aset visual & daftar mata kuliah `CHR-10`) |
| **Nama Tampilan UI** | `Rasheed` |
| **Fakultas / Program Studi** | FTI — S1 Robotika & Kecerdasan Buatan |
| **MBTI & Total SKS** | INTP · **21 SKS** (Disederhanakan dari 24 SKS) |
| **Stat Vitalitas Awal** | **Energi: 9** \| **Joy: 6** \| **Stres: 1** |
| **Nama Trait Utama** | `Friendly Companion` |
| **Kemunculan Tugas Akhir** | Hari ke-5 s.d. Hari ke-8 perkuliahan (tanpa syarat prasyarat modul kecil) |

#### B. Aturan Mekanik & Formula Engine (`Friendly Companion`)
1. **Meja Belajar Standar 3 Slot (Tanpa Pemisahan Slot AI & Tanpa Sudoku)**:
   - Berbeda dari `CHR-10`, Rasheed (`CHR-23`) menggunakan meja belajar standar **3 slot tugas aktif** (`pinnedTaskIds` maksimal 3).
   - Tidak ada *Drift Risk*, tidak ada batas cap 75% AI, tidak ada *AI Crash*, dan tidak ada pop-up Sudoku 4x4. Semua tugas dapat dikerjakan oleh kartu maupun oleh bot pendamping hingga **100%**.
2. **Bantuan Progres Otomatis dari Bot AI Pendamping (Setiap Pergantian Babak)**:
   - Pada setiap akhir aksi babak (setelah memainkan Kartu Teknik, mengambil Istirahat, atau menyelesaikan Kuliah) selama terdapat tugas `ACTIVE` di Meja Belajar (`pinnedTaskIds`):
   - Bot AI otomatis memberikan tambahan **Progres pasif** kepada tugas yang sedang dipilih di meja (`selectedTaskId`, atau tugas aktif pertama di meja jika belum ada yang dipilih):
     $$\Delta \text{Progres}_{\text{AI}} = 1 + \left\lfloor \frac{\text{Pemahaman}_{\text{matkul\_tugas}}}{25} \right\rfloor$$
     *(Rincian: Pemahaman 0–24 = **+1 Progres**; 25–49 = **+2 Progres**; 50–74 = **+3 Progres**; 75–99 = **+4 Progres**; 100–120 = **+5 Progres** setiap babak tanpa biaya energi!)*
   - Progres tugas langsung bertambah hingga maksimal `targetProgress` (100%).
   - **Float Badge Wajib**: Muncul *Float Badge* biru/hijau setiap babak: `"Friendly Companion: +X Progres [AI]"`.
3. **Penalti Perolehan Pemahaman Mandiri (`-30%`)**:
   - Seluruh perolehan Poin Pemahaman positif dari Kartu Teknik belajar maupun Istirahat edukatif dikalikan **`0.70` (`-30%`)** (dibulatkan dengan `Math.round`, minimal `1` jika nilai dasar kartu $> 0$).
   - Wajib dihitung langsung di `calcEffectiveCardStats` agar angka pemahaman di kartu fisik (`FigmaCardView`) sudah menampilkan nilai bersihnya.
4. **Sensitivitas Beban Mental Tugas (`+1 Beban Mental per Tugas Aktif di Meja`)**:
   - Di dalam fungsi `calcMentalBurden` (`src/engine/formula.ts`), khusus untuk `CHR-23`, setiap tugas berstatus `ACTIVE` yang berada di meja belajar menyumbang **`+1 Beban Mental` ekstra** di atas skala normalnya:
     - Tugas Kecil: $1 + 1 = 2$
     - Tugas Sedang: $2 + 1 = 3$
     - Tugas Besar: $3 + 1 = 4$
     - Tugas Akhir: $4 + 1 = 5$

---

### 2.3 `CHR-24`: Nindya (Versi Reguler / Mudah)

#### A. Profil & Parameter Dasar
| Atribut | Nilai Kanonik |
|---|---|
| **ID Sistem** | `CHR-24` (Mewarisi aset visual & daftar mata kuliah `CHR-11`) |
| **Nama Tampilan UI** | `Nindya` |
| **Fakultas / Program Studi** | FTSP — S1 Arsitektur |
| **MBTI & Total SKS** | ESTJ · **21 SKS** (Disederhanakan dari 23 SKS) |
| **Stat Vitalitas Awal** | **Energi: 9** \| **Joy: 6** \| **Stres: 3** |
| **Nama Trait Utama** | `Resilient Builder` |
| **Kemunculan Tugas Akhir** | Hari ke-9 s.d. Hari ke-12 perkuliahan (tanpa *Scale Lock* tugas kecil & tanpa sidang asistensi pop-up) |

#### B. Aturan Mekanik & Formula Engine (`Resilient Builder`)
1. **Pemulihan Instan Saat Kumpul Tugas (`+1 Energi`)**:
   - Setiap kali Nindya (`CHR-24`) berhasil mengumpulkan tugas apa pun (`turnInTask`), ia langsung memperoleh **`+1 Energi`** (dibatasi maksimal 10).
   - Muncul *Float Badge*: `"Resilient Builder: +1⚡ Energi (Tugas Tuntas)"`.
2. **Bonus Progres dari Total Tumpukan Tugas Belum Dikumpulkan**:
   - Hitung jumlah seluruh tugas berstatus `ACTIVE` (baik yang sedang ditaruh di Meja Belajar maupun yang sudah muncul dan tersimpan di dalam Laci Tugas, belum berstatus `COMPLETED`/`DROPPED`/`EXPIRED`):
     $$N_{\text{belum\_kumpul}} = \text{count}(\text{activeTasks where status === 'ACTIVE'})$$
   - Setiap kali Nindya memainkan kartu teknik yang menghasilkan progres dasar $> 0$, perolehan progres akhir mendapat **tambahan flat sebesar $+N_{\text{belum\_kumpul}}$ poin progres**!
   - Wajib dihitung langsung di `calcEffectiveCardStats` sehingga angka progres pada kartu fisik (`FigmaCardView`) langsung naik secara reaktif mengikuti jumlah tugas yang belum dikumpulkan.
3. **Penalti Biaya Energi Jika Meja Kurang dari 2 Tugas (`+2 Energi`)**:
   - Jika jumlah tugas `ACTIVE` yang sedang ditaruh di Meja Belajar (`pinnedTaskIds`) **kurang dari 2 tugas** ($0$ atau $1$ tugas di meja), seluruh Kartu Teknik membutuhkan biaya **`+2 Energi` lebih banyak** (`energyCost - 2`).
   - Begitu pemain menaruh minimal 2 tugas aktif di meja belajar, biaya energi kartu langsung kembali normal (tercermin real-time di `calcEffectiveCardStats` / `calcEffectiveCardEnergy`).
4. **Checkpoint Asistensi Otomatis Tanpa Pop-up & 100% Lolos (*Auto-ACC Checkpoints*)**:
   - Ketika progres sebuah tugas ditingkatkan oleh kartu teknik dan melewati ambang checkpoint asistensi berikut, progres tugas tersebut **berhenti tepat di angka persentase checkpoint tersebut** pada babak itu (kelebihan progres pada babak tersebut tidak melewati gerbang), namun **otomatis langsung berstatus lolos asistensi tanpa pop-up** dan dapat langsung dilanjutkan pada babak/kartu berikutnya:
     - **Tugas Skala `'Kecil'`**: Tanpa checkpoint (langsung bebas hingga 100%).
     - **Tugas Skala `'Sedang'` & `'Besar'`**: Berhenti di **50%** dan **75%**.
       *(Contoh: Progres awal 40%, kartu memberi +25% $\rightarrow$ progres berhenti tepat di **50%**. Pada babak berikutnya, tugas tersebut sudah melewati gerbang 50% dan bebas lanjut menuju 75%, lalu menuju 100%).*
     - **Tugas Skala `'Tugas Akhir'`**: Berhenti di **25%**, **50%**, **75%**, dan **90%**.
   - **Float Badge Wajib**: Saat progres menyentuh dan tertahan di titik checkpoint, muncul *Float Badge* kuning/info: `"Asistensi Studio Otomatis ACC (50%)"` (atau `25%` / `75%` / `90%`).
5. **Peningkatan Risiko Istirahat Negatif Saat Ada Tugas di Bawah 50%**:
   - Saat Nindya mengambil `executeQuickRest`, jika terdapat minimal 1 tugas aktif di Meja Belajar (`pinnedTaskIds`) yang progresnya masih **di bawah 50%** ($\text{progressPercent} < 50$), bobot kemunculan kartu istirahat ber-efek negatif/kurang optimal (*Overslept / Doomscrolling / Cemas Studio*) meningkat sebesar **+25%**.

---

## 3. Spesifikasi Kurikulum & Pool Tugas (`CHR-22`, `CHR-23`, `CHR-24`)

Agar ketiga karakter mudah ini memiliki **11–14 tugas aktif per run** (setara karakter reguler `CHR-01`..`CHR-06`) tanpa merusak data tugas karakter mahir (`CHR-07`, `CHR-10`, `CHR-11`), kita menambahkan entri tugas khusus di `src/data/tugas_karakter.json` (atau menurunkan pool tugas reguler dari mata kuliah karakter induknya dengan penyesuaian SKS dan penghapusan `prerequisiteTaskIds`):

| Karakter | Total SKS | Distribusi 6 Mata Kuliah | Pool Tugas di `tugas_karakter.json` | Target Rata-rata Tugas per Run |
|---|---|---|---|---|
| **`CHR-22` (Bhumi)** | **20 SKS** | 4 Matkul $\times$ 3 SKS + 2 Matkul $\times$ 4 SKS | `TSK-2201` s.d. `TSK-2218` (15 Reguler + 3 Pool TA), tanpa `prerequisiteTaskIds` | **11–13 Tugas** (termasuk 1 TA) |
| **`CHR-23` (Rasheed)** | **21 SKS** | 3 Matkul $\times$ 3 SKS + 3 Matkul $\times$ 4 SKS | `TSK-2301` s.d. `TSK-2318` (15 Reguler + 3 Pool TA), target progres standar reguler (Kecil 35–45, Sedang 60–75, Besar 85–95, TA 100–130), tanpa `prerequisiteTaskIds` | **11–14 Tugas** (termasuk 1 TA) |
| **`CHR-24` (Nindya)** | **21 SKS** | 3 Matkul $\times$ 3 SKS + 3 Matkul $\times$ 4 SKS | `TSK-2401` s.d. `TSK-2416` (13 Reguler + 3 Pool TA), target progres standar reguler (Kecil 35–45, Sedang 60–75, Besar 85–100, TA 110–140), tanpa `[Syarat Babak Awal]` lock | **11–13 Tugas** (termasuk 1 TA) |

---

## 4. Rencana Implementasi Atomik (`tasks/plan.md` — Vertical Slices)

```mermaid
flowchart TD
    P1["Paket 1: Data Master, Pool Tugas & Briefing (CHR-22..24)"] --> P2["Paket 2: Pure Engine Mechanics & Unit Tests (TDD)"]
    P2 --> P3["Paket 3: Store & Turn Resolution + Float Badges"]
    P3 --> P4["Paket 4: Lokalisasi 6 Bahasa (L10n) & Warta Kampus"]
    P4 --> P5["Paket 5: Unlock Karakter & Verifikasi DoD Penuh"]
```

### Paket 1: Data Master, Pool Tugas, & Orientasi (`src/data/`)
1. **`src/data/karakter.json` & `src/data/expertCharacters.ts`**:
   - Sinkronkan definisi `CHR-22` (Bhumi, 20 SKS, Energi 6, Joy 4, Stres 0, Trait `Mindfulness`), `CHR-23` (Rasheed, 21 SKS, Energi 9, Joy 6, Stres 1, Trait `Friendly Companion`), dan `CHR-24` (Nindya, 21 SKS, Energi 9, Joy 6, Stres 3, Trait `Resilient Builder`) dengan teks `positiveTrait`, `negativeTrait`, dan `finalProjectSpawn` ramah non-gamer (bebas simbol kode sesuai Hukum #13).
2. **`src/data/tugas_karakter.json`**:
   - Tambahkan pool tugas reguler `TSK-2201`..`TSK-2218` (`CHR-22`), `TSK-2301`..`TSK-2318` (`CHR-23`), dan `TSK-2401`..`TSK-2416` (`CHR-24`) dengan angka `targetProgress` & `targetUnderstanding` ramah pemain pemula serta tanpa kunci prasyarat.
3. **`src/data/characterBriefingData.ts`**:
   - Lengkapi `CHARACTER_BRIEFINGS['CHR-22' | 'CHR-23' | 'CHR-24']` (`extendedLore`, `laymanSkill`) agar layar `CharacterBriefingScreen.tsx` (PG-02B) menampilkan panduan strategi semester yang jelas.
4. **Narasi VN (`src/engine/story.ts`)**:
   - Petakan dialog prolog, transisi chapter, dan epilog `CHR-22` $\rightarrow$ rute cerita Bhumi (`CHR-07`), `CHR-23` $\rightarrow$ rute cerita Rasheed (`CHR-10`), dan `CHR-24` $\rightarrow$ rute cerita Nindya (`CHR-11`) sehingga alur cerita visual novel langsung berjalan utuh tanpa duplikasi aset JSON besar.

### Paket 2: Fungsi Murni Engine & TDD (`src/engine/`)
1. **Bhumi (`CHR-22`)**:
   - Buat fungsi murni `applyBhumiMindfulnessStressCap(stressDelta, currentEnergy, currentJoy)` untuk membatasi kenaikan stres maksimal `+3` dan menghitung konversi sisanya ke Energi lalu Joy.
   - Tambahkan modifier `CHR-22` di `calcEffectiveCardStats`: `-20%` progres pada tugas `Besar`/`Tugas Akhir`, dan `-1 Joy` pada perolehan Joy positif.
2. **Rasheed (`CHR-23`)**:
   - Buat fungsi murni `calcRasheedEasyBotProgress(courseUnderstanding)` yang mengembalikan $1 + \lfloor \text{understanding} / 25 \rfloor$.
   - Tambahkan modifier `CHR-23` di `calcEffectiveCardStats`: `-30%` perolehan Pemahaman.
   - Tambahkan modifier `CHR-23` di `calcMentalBurden` (`src/engine/formula.ts`): `+1` beban mental untuk setiap tugas aktif di meja.
3. **Nindya (`CHR-24`)**:
   - Tambahkan modifier `CHR-24` di `calcEffectiveCardEnergy` & `calcEffectiveCardStats`: biaya `+2 Energi` jika tugas aktif di meja $< 2$, serta bonus progres flat $+N_{\text{belum\_kumpul}}$ (total tugas `ACTIVE` di meja + laci).
   - Buat fungsi murni `clampNindyaEasyCheckpointProgress(prevProgress, rawNewProgress, targetProgress, scale)` yang menahan progres tepat di ambang `50%` & `75%` (untuk `Sedang`/`Besar`) atau `25%`, `50%`, `75%`, & `90%` (untuk `Tugas Akhir`) hanya jika `prevProgress` berada di bawah ambang tersebut.
4. **Unit Testing (`src/engine/easyVariants.test.ts`)**:
   - Tulis pengujian Vitest lengkap untuk seluruh formula di atas sebelum menyentuh store.

### Paket 3: Integrasi Store, Turn Loop, & Float Badges (`src/store/`)
1. **`src/store/gameInit.ts`**:
   - Pastikan `createInitialRunState` mengambil data karakter dari gabungan `karakterJson` dan `EXPERT_CHARACTERS` sehingga stat awal `CHR-22`, `CHR-23`, dan `CHR-24` terinisialisasi akurat.
2. **`src/store/gameTurn.ts` & `src/store/useGameStore.ts`**:
   - Integrasikan `applyBhumiMindfulnessStressCap` pada penyelesaian kartu, istirahat, event kampus, transisi malam, dan saat tugas baru muncul (`+1 Stres` untuk `CHR-22`).
   - Integrasikan tick pasif `Friendly Companion` (`CHR-23`) di akhir aksi babak beserta *Float Badge* dan log aksi.
   - Integrasikan `clampNindyaEasyCheckpointProgress` pada eksekusi kartu `CHR-24`, pemulihan `+1 Energi` saat `turnInTask` (`CHR-24`), serta bobot istirahat negatif saat ada tugas di meja dengan progres $< 50\%$.

### Paket 4: Lokalisasi 6 Bahasa (`src/data/locales/` & `src/engine/i18nActionLog.ts`)
1. Perbarui `data_en.json`, `data_en_slang.json`, `data_es_mx.json`, `data_ja.json`, dan `data_zh.json` untuk:
   - Deskripsi trait positif/negatif & panduan orientasi (`laymanSkill`) `CHR-22`, `CHR-23`, `CHR-24`.
   - Terjemahan nama tugas baru (`TSK-22xx`, `TSK-23xx`, `TSK-24xx`).
2. Tambahkan pola terjemahan *Float Badge* & *Action Log* baru (`Mindfulness`, `Friendly Companion`, `Asistensi Studio Otomatis ACC`) di `src/engine/i18nActionLog.ts` untuk ke-6 bahasa (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`).
3. Tambahkan entri di `ConditionTray.tsx` dan `conditionLocales.ts` agar status pasif ketiganya dapat dipantau dengan mudah oleh pemain di pojok kiri atas layar.

### Paket 5: Pembukaan Kunci Karakter & Verifikasi DoD
1. Ubah `isComingSoon: false` pada `CHR-22`, `CHR-23`, dan `CHR-24` ketika siap diluncurkan agar stat asli (`6/4/0`, `9/6/1`, `9/6/3`) dan tombol **PILIH & LIHAT BERKAS** terbuka.
2. Jalankan verifikasi wajib:
   - `npm test -- --run` (termasuk `easyVariants.test.ts` dan `i18nAudit.test.ts`).
   - `npm run build` (`tsc -b && vite build` bersih 0 error).
