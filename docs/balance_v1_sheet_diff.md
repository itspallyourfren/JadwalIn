# Balance Tweak V1 — Google Sheets Diff (`sheet.xlsx`)

Dokumen ini mencatat seluruh selisih angka, efek, kondisi, karakter, nilai, istirahat, reaksi lab Pia, dan event yang diubah pada rilis **V2.5** untuk sinkronisasi manual ke Google Sheets (`sheet.xlsx`). File `sheet.xlsx` sengaja belum diubah otomatis sesuai instruksi pengguna.

---

## 1. Sheet `Teknik` (Kartu Belajar)

| ID | Nama Kartu | Kolom / Field | Sebelum | Sesudah |
|---|---|---|---|---|
| `TEK_02` | Task Chunking | `joy` | `-2` | `-1` |
| `TEK_04` | Zeigarnik Effect | `progress` · `stress` | `10` · `4` | `12` · `3` |
| `TEK_05` | Seinfeld Strategy | `energy` · `joy` · `stress` · `specialEffect` | `-3` · `-2` · `2` | `-2` · `0` · `1` · main ≥2× beruntun tambah +2P |
| `TEK_06` | Rule of 85 *(dulu The 85% Rule)* | `name` · `progress` · `stress` · `exhaustMode` | `The 85% Rule` · `25` · `3` | `Rule of 85` · `22` · `4` · `untilChapter` (1×/Chapter) |
| `TEK_07` | Ulysses Pact | `specialEffect` | Malam ×2.5 | Malam ×2.0 (pengali tetap tanpa cap) |
| `TEK_14` | Premortem | `joy` | `-4` | `-3` |
| `TEK_15` | Metode Feynman | `energy` · `specialEffect` | `-6` | `-5` · +2 Pemahaman instan bila Stres ≤ 3 |
| `TEK_17` | SQ3R Method | `rarity` · `progress` | `Sedang` · `18` | `Rendah` · `15` |
| `TEK_18` | Blurting | `stress` | `4` | `3` |
| `TEK_20` | Leitner System | `understanding` | `8` (Kotak 1/2/3: +8/+13/+18) | `9` (Kotak 1/2/3: +11/+16/+21) |
| `TEK_23` | Side Hustle | `exhaustMode` · `specialEffect` | Berulang tanpa batas; ada 0.5% Joki A- | `untilChapter` (1×/Chapter); tambah roll ringan `-1 Joy`; hapus Joki A- |
| `TEK_24` | All-Nighter Cramming | `specialEffect` | Biasa `+100P`, TA (<85%) `+40P` | Biasa `+70P`, TA (<85%) `+30P` (tetap `permanent`) |
| `TEK_28` | Ivy Lee Method | `energy` · `joy` · `stress` · `specialEffect` | `0` · `+2` · `-2` · esok `-50%` Energi · `+10P` semua | `-2` · `+1` · `-1` · esok `-1` Energi · `+6P` ke 1 tugas pilihan |
| `TEK_32` | Rubber Duck Debugging | `energy` · `stress` | `-4` · `0` | `-5` · `1` |
| `TEK_33` | Biological Prime Time | `rarity` · `exhaustMode` · `specialEffect` | `Rendah` · tidak hangus | `Sangat Rendah` · `untilChapter` (1×/Chapter); Pagi +3J/+10U, Siang +10P/+12U, Sore +4E/-3S, Malam -6S/-3J/+4E |
| `TEK_44` | Study Group | `understanding` · `progress` · `specialEffect` | `7` · `12` · ngobrol 20%/35% | `6` · `10` · ngobrol 25%/40% |
| `TEK_54` | Spaced Echo | *Mekanik* | Kadang tidak kembali jika Pagi terlewati | Dijamin kembali tepat setelah 2 hari penuh meski Pagi terlewati |

---

## 2. Sheet `Karakter`

| ID | Nama | Kolom / Field | Sebelum | Sesudah |
|---|---|---|---|---|
| `CHR-01` | Raden | `positiveTrait` | — | Tambah bobot kemunculan `IST_06` & `IST_07` ×2 (`RADEN_NONGKRONG_WEIGHT_MULT = 2`) |
| `CHR-02` | Nirmala | `positiveTrait` | Malam ×1.75 | Malam ×1.5 |
| `CHR-03` | Celyn | `positiveTrait` | Kuota Cari Ide Lain +1 | Tambah +10% Pemahaman kartu ≥10P; +0.05 IPK jika Skripsi ≥100% (buff saja) |
| `CHR-04` | Fabian | `positiveTrait` · `negativeTrait` | Tahan stres deadline -50%; penalti tanpa rest -2E | Tahan stres deadline -30%; penalti tanpa rest -3E |
| `CHR-05` | Divan | `negativeTrait` | Penalti teknik tanpa pemahaman -15% | Penalti teknik tanpa pemahaman -20% |
| `CHR-06` | Sheva | `positiveTrait` | Durasi The Zone standar (2 babak) | Durasi The Zone 3 babak (buff saja) |
| `CHR-09` | Rendra | *Kompensasi nilai* | Tanpa over-cap bonus skor | `OVERCAP_SCORE_PER_10 = 50` per +10 Pemahaman >100 |
| `CHR-12` | Pia | *10 Reaksi Lab* | Lihat tabel §3 | Diseimbangkan seluruh 10 reaksi via simulasi 1.000 run |

*(Rasheed, Nindya, Mahika, dan Bhumi tidak diubah. Nindya kebal penalti Beban Mental > 6 karena mekanik Prestressed Resilience.)*

---

## 3. Reaksi Kimia Pia (`CHR-12`)

Hasil validasi simulasi (`npx tsx scripts/sim-pia.ts`, **1.000 run per reaksi**; median Skor Akhir = `8071.1`, median tingkat gagal = `59.5%`):

| Kombinasi | Reaksi | Sebelum | Sesudah (Final) | Mean Score (Dev%) |
|---|---|---|---|---|
| `H+,H+,H+` | Piranha Solution | +60% P; +2 Stres/kartu | **+50% P; +1 Stres/kartu** | 7906.1 (-2.0%) |
| `OH-,OH-,OH-` | Phosphate-Buffered Saline | Stres ≤5; Rest +50%; -30% P | **Stres ≤5; Rest +50%; +35% U; -5% P** | 8118.0 (+0.6%) |
| `Cat,Cat,Cat` | Ziegler-Natta Polymerization | Tangan 4; +50% U; +2J/kartu; +1E semua | **Tangan 4; +20% P & +35% U; +1J/Pagi; +1E hanya Malam** | 8021.1 (-0.6%) |
| `H+,H+,OH-` | Acidic Titration Curve | +35% P & -1E Pagi/Siang; -2J Malam | **+35% P, +15% U & -1E Pagi/Siang; -1J Malam** | 7993.5 (-1.0%) |
| `Cat,H+,H+` | Fischer Esterification | Splash 30% semua tugas; +1S | **Splash 15% tugas meja; +1S (maks 1×/babak)** | 8635.4 (+7.0%) |
| `H+,OH-,OH-` | Alkaline Buffer Salt | Biaya maks 1E; U maks 70 | **Biaya maks 1E; U maks 70 selama Chapter aktif** | 8433.7 (+4.5%) |
| `Cat,OH-,OH-` | Hydroxide Flocculation | Rest ×2; -3S; tangan 2 semua babak | **Rest ×2; -3S; tangan 2 hanya di Pagi** | 8471.7 (+5.0%) |
| `Cat,Cat,H+` | Grignard Reagent Synthesis | +1 Reroll; +15U/tuntas; Joy=1 saat ≤4 | **+1 Reroll; +20U/tuntas; +15% P & +15% U; Joy maks 4 saat ≤4** | 8374.0 (+3.8%) |
| `Cat,Cat,OH-` | Fractional Crystallization | +10P/kenaikan U; Malam terkunci | **+7P/kenaikan U; Malam tetap terkunci (kosong)** | 7822.7 (-3.1%) |
| `Cat,H+,OH-` | Le Chatelier's Equilibrium | +15% P/U; +1E Pagi; padam sisa Chapter | **+15% P/U; +1E Pagi; padam saat Stres ≥8 & pulih otomatis saat <8** | 8024.3 (-0.6%) |

---

## 4. Sistem Nilai (`Mekanik_Game` / `GRADE_TABLE`)

- Evaluasi nilai membaca `min(Pemahaman, 120)` untuk semua karakter; setiap `+10` di atas `100` bernilai `+50` Skor Akhir (`OVERCAP_SCORE_PER_10 = 50`).
- Band nilai 26–90 dipecah menjadi:
  - `26–35`: `C 0.35`, `C+ 0.40`, `B- 0.20`, `B 0.05`
  - `36–45`: `C 0.15`, `C+ 0.30`, `B- 0.35`, `B 0.20`
  - `46–58`: `B- 0.20`, `B 0.40`, `B+ 0.30`, `A- 0.10`
  - `59–70`: `B- 0.05`, `B 0.20`, `B+ 0.45`, `A- 0.30`
  - `71–80`: `B+ 0.30`, `A- 0.50`, `A 0.20`
  - `81–90`: `B+ 0.10`, `A- 0.40`, `A 0.50`

---

## 5. Sheet `Kondisi` & `Istirahat`

| Item | Sebelum | Sesudah |
|---|---|---|
| Calm Noon | Stres -5 · +6P Malam · tanpa jeda | Stres **-3** · **+4P** Malam · **jeda 1 hari penuh** (`calm_noon_cooldown`) |
| The Zone | Joy ≥ 9 · +4P · -1E | Joy ≥ **7** & Stres ≤ **4** · **+5P** · -1E (2 babak standar / **3 babak Sheva**) |
| Task Freeze | Joy Rest 50% (min +1) · pulih Joy ≥ 3 | Joy Rest **75%** (min **+2**) · pulih Joy ≥ **2** |
| Mental Burden | Tidak memotong progres | > 6 memangkas **-10%/poin** (maks **-40%**, Nindya kebal) |
| `IST_01` Power Nap | Siang +4E | Siang **+3E** |
| `IST_02` Tidur Nyenyak | Malam tanpa bonus Joy | Malam **+1 Joy** |
| `IST_05` Doomscrolling | Rarity Tinggi | Rarity **Sedang** · peluang **40% +1 Joy** |
| `IST_11` Food Coma | Rarity Tinggi · Progres -15% | Rarity **Sedang** · Progres **-10%** |

---

## 6. Sheet `Event_Kampus`

### Perbaikan Event Lama
| ID | Judul | Pilihan B Sebelum | Pilihan B Sesudah |
|---|---|---|---|
| `EVT_04` | War Perpus vs Jebol Dompet | E `0`, J `+1` | E **`-1`**, J **`0`** |
| `EVT_09` | Alarm Darurat Lambung! | S `+4`, J `-3`, P `+6` | S **`+2`**, J **`-1`**, P **`+8`** |
| `EVT_12` | Magang Idaman MSIB | E `+2`, P `+12`, S `-2` | E **`-2`**, P **`+8`**, S **`+1`** |

### Event Baru (`EVT_13`–`EVT_20`)
| ID | Judul | Pemicu | Pilihan A | Pilihan B |
|---|---|---|---|---|
| `EVT_13` | Teman Sakit Minta Catatan | Siang/Sore · Sedang · Ch 1–3 | `-2E +3J -1S -2U 0P` | `-1E -1J +1S +3U +3P` |
| `EVT_14` | Wifi Mati Total di Kos | Bebas · Sedang · Ch 1–4 | `-3E +1J +1S +2U +6P` | `-1E 0J 0S +5U +1P` |
| `EVT_15` | Pengumuman Seleksi Beasiswa | Pagi/Siang · Sangat Rendah · Ch 2–4 | `-3E +2J +2S +4U -2P` + *Beasiswa Terdaftar* (-1S/hari, 2 hari) | `+1E +1J -1S 0U +2P` |
| `EVT_16` | Rapat Kerja Kelompok Kacau | Siang/Sore · Sedang · Ch 1–4 | `-2E -2J +2S +2U +8P` + *Disegani* (+1U/aksi, 2 babak) | `-3E +1J +1S +4U +4P` |
| `EVT_17` | Kuis Kejutan di Awal Kelas | Pagi/Siang · Sedang · Ch 2–4 | `-2E -1J +2S +8U 0P` (+3U +1J bila Pemahaman ≥ 50%) | `+1E +1J -1S +2U 0P` |
| `EVT_18` | Dosen Beri Perpanjangan Tenggat | Siang · Rendah · Ch 2–4 | `0E +2J -3S -2U -3P` + tenggat **+4 babak** | `-3E 0J +1S +3U +8P` |
| `EVT_19` | Webinar Karier & Tips Skripsi Gratis | Sore · Sedang · Ch 3–4 | `-2E +2J -1S +4U -2P` | `-1E -1J +1S +2U +4P` |
| `EVT_20` | Dosen Pembimbing Mendadak Diganti | Bebas · Rendah · Ch 3–4 | 50/50 (`createRng`): sukses `+8U +6P -2E`; gagal `-3U -4P +3S` | `-2E 0J +1S +2U +4P` |
