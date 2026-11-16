# SPEC: Balance Tweak V1 (FINAL)

Status: **FINAL, siap dieksekusi**. Semua keputusan pengguna sudah masuk; tidak ada pertanyaan terbuka.
Basis: laporan `balance-check` (2026-11-16) atas `constants.ts`, `teknik.json`, `istirahat.json`, `event_kampus.json`, `kondisi.json`, `karakter.json`, `expertMechanics.ts`, `grade.ts`, `ending.ts`.
Branch kerja: `prototype`. Dilarang menyentuh `main`.

## 0. Keputusan Pengguna (mengikat)

| # | Keputusan |
|---|---|
| D1 | Semua tweak kartu (§2) disetujui |
| D2 | Multiplier **tidak dibatasi** (tanpa cap, tanpa aturan "tidak berstack", tanpa multiplier aditif) |
| D3 | Rasheed, Nindya, Mahika, Bhumi **tidak diubah** (Pia diubah, lihat D6) |
| D4 | **Tidak ada kartu baru**. Stat kartu 0/0/0/0/0 **tetap** (tanpa "stat potensi") |
| D5 | Fallacy **tidak diubah** (Rapikan Catatan/thinning sudah mengakomodasi) |
| D6 | **Pia: ke-10 reaksi harus berperingkat A yang setara** (§6) |
| D7 | Fabian, Nirmala, Divan: tweak disetujui. Celyn dan Sheva: **hanya buff** (§5) |
| D8 | Raden: Nongkrong lebih mudah muncul. Rendra: diatur lewat sistem nilai (§5, §7) |
| D9 | Kondisi, istirahat, event (perbaikan + 8 event baru) disetujui |
| D10 | Tanda kunci kartu di stat bar, 1 kartu 1 tanda, angka durasi, hilang saat bisa muncul (§3) |

**Asumsi yang saya ambil dari kalimat singkat (ubah bila keliru, sebelum T4):**
- A1. "fabian nirmala divan celyn aku setujui, cukup buff celyn sheva juga" dibaca: Fabian/Nirmala/Divan memakai tweak yang saya usulkan; Celyn dan Sheva **hanya menerima buff**, negatif mereka tidak disentuh.
- A2. Angka kartu di Google Sheets: JSON diubah lebih dulu; T13 menghasilkan tabel selisih untuk update sheet manual (hukum #1).

## 1. Sasaran & Kriteria Sukses

- Tidak ada kartu/pilihan **strictly better** atau **never-pick** (kecuali kartu jebakan istirahat yang memang disengaja).
- Ke-10 reaksi Pia: skor bersih dalam ±10% dari median paket, diverifikasi simulasi (§6).
- Tidak ada loop gratis (Ivy Lee dan Prime Time tidak lagi berbiaya 0 tanpa batas).
- Tidak ada kenaikan kesulitan untuk karakter yang dikecualikan (D3).
- `npm test -- --run` 100% lulus dan `npm run build` bersih.

## 2. Kartu (D1)

| Kartu | Sebelum | Sesudah |
|---|---|---|
| Ivy Lee (TEK_28) | E0 J+2 S−2; esok −50% Energi; +10P semua tugas | **E−2 J+1 S−1**; esok **−1 Energi**; **+6P ke 1 tugas pilihan** |
| Biological Prime Time (TEK_33) | Biaya 0, tanpa batas pakai | **1× per Chapter** (`untilChapter`), rarity **Sangat Rendah**; Siang +10P +12U; Malam −6S −3J +4E; Pagi dan Sore ikut diskalakan proporsional |
| All-Nighter (TEK_24) | Biasa +100P; TA +40 | Biasa **+70P**; TA **+30** (1×/semester, tetap) |
| Ulysses Pact (TEK_07) | ×2.5 | **×2.0** (stack bebas, D2) |
| SQ3R (TEK_17) | Sedang, P18 | Rarity **Rendah**, P**15** |
| The 85% Rule (TEK_06) | P25 S3 | P**22** S**4**; ganti nama jadi **Rule of 85** |
| Study Group (TEK_44) | U7 P12; ngobrol 20%/35% | U**6** P**10**; ngobrol **25%/40%** |
| Rubber Duck (TEK_32) | E−4 S0 | E**−5** S**+1** |
| Seinfeld (TEK_05) | E−3 J−2 S+2 | E**−2** J**0** S**+1**; main ≥2× berturut → +2P |
| Feynman (TEK_15) | E−6 | E**−5**; +2U jika Stres ≤3 |
| Zeigarnik (TEK_04) | P10 S4 | P**12** S**3** |
| Task Chunking (TEK_02) | J−2 | J**−1** |
| Leitner (TEK_20) | U8 | U**9** |
| Blurting (TEK_18) | S4 | S**3** |
| Premortem (TEK_14) | J−4 | J**−3** |
| Side Hustle (TEK_23) | Semua roll positif; 0.5% Joki A- | +1 hasil negatif ringan (−1 Joy); **hapus Joki A-**; kartu **1× per Chapter** |

Catatan lintas-file: Ivy Lee ada di starter tutorial (`gameTutorial.ts`) dan test `buff_ivy_lee`; string "Diskon Ivy Lee −50%" di `i18nActionLog.ts` harus diubah. Test "Prime Time biaya 0" di `deck.test.ts` harus diperbarui. Rename Rule of 85 menyentuh JSON, 5 overlay, Warta, Galeri, tutorial.

## 3. Fitur: Tanda Kunci Kartu (D10)

- Satuan angka = **Cycle (hari)** sampai kartu bisa muncul lagi. 1 kartu = 1 chip, terpisah dari ikon Kondisi.
- Chip **hilang** saat kartu bisa muncul. Kartu hangus permanen (All-Nighter, Deliberate Practice) tampil **✕ tanpa angka** (tidak pernah kembali).
- Cakupan: Rule of 85, Self-Compassion Break, Biological Prime Time, Side Hustle (semua `untilChapter`); Spaced Echo (tertunda, hitung dari `deferredReturnCards`); kartu `nextCycle`; All-Nighter dan Deliberate Practice (permanen).
- Contoh: dipakai di Cycle 6, Chapter berikutnya mulai Cycle 9 → chip "**3**"; di Cycle 9 chip hilang.
- Engine: `getCardLockBadges(run): CardLockBadge[]`, `CardLockBadge = { techniqueId; kind: 'chapter' | 'cycle' | 'deferred' | 'permanent'; cyclesLeft: number | null }`. Fungsi murni; angka dihitung dari `cycle` dan `exhaustPile`. Bila mode per kartu belum tersimpan: `cardLockMode: Record<TechniqueId, CardExhaustMode>` di store (naikkan versi persist + `migrate`).
- UI: komponen `CardLockBadges.tsx` di bar yang sama dengan `ConditionTray`; teks ≥ `text-xs`; tanpa ID kode (hukum #13); uji skala 0.667×; wajib tidak bertabrakan dengan ConditionTray.
- Glossary (`02-naming-glossary.md`): tambahkan `CardLockBadge` dan `getCardLockBadges` **sebelum** kode.
- i18n: key baru di 6 `ui_*.ts` ("Kartu kembali dalam N hari", "Sudah dipakai, tidak akan kembali").
- Cooldown kondisi (Calm Noon, §8) tampil di ConditionTray (bukan chip kartu).

## 4. Fallacy & Stat Kartu

Tidak ada perubahan (D4, D5).

## 5. Karakter

| Karakter | Perubahan |
|---|---|
| **Fabian** | Ketahanan stres deadline −50% → **−30%**; penalti tanpa istirahat −2 Energi → **−3 Energi** |
| **Nirmala** | Malam ×1.75 → **×1.5** (Pagi 2 kartu dan −50% pemulihan istirahat tetap) |
| **Divan** | Negatif kartu praktis murni −15% → **−20%** |
| **Celyn** (buff saja) | Kartu progres ≥10P memberi **+10% Pemahaman**; Tugas Akhir tuntas ≥100% memberi **+0.05 GPA**; kuota Cari Ide Lain +1 tetap. Negatif tidak diubah |
| **Sheva** (buff saja) | The Zone aktif lebih lama: **3 babak** (bukan 2) untuk Sheva; ikut manfaat syarat Zone baru (§8) |
| **Raden** | Bobot kemunculan istirahat **Nongkrong (IST_06)** dan **Nongkrong Kemaleman (IST_07)** ×**2** (`RADEN_NONGKRONG_WEIGHT_MULT = 2`). Negatif lama tidak diubah |
| **Rendra** | Tidak diubah. Diatur lewat nilai (§7) |
| Rasheed, Nindya, Mahika, Bhumi | **Tidak diubah** |

Setiap perubahan: `karakter.json`, 5 overlay `data_*.json`, `constants.ts`, tes, dan Warta P.01.

## 6. Pia: Penyeimbangan 10 Reaksi (D6)

**Metode.** Skor bersih = nilai manfaat − nilai biaya, dalam "% output Chapter", dengan asumsi bakukerja: 1 Energi penghematan ≈ 25% efisiensi per kartu terdampak; progres ≈ 65% dari output kartu, pemahaman ≈ 35%; Stres +1/kartu ≈ −5; Hand +1 ≈ +8; istirahat ×2 ≈ +12; +1 Energi cadangan/hari ≈ +6. **Jangkar = Acidic Titration Curve (skor ≈ 18)**. Target setiap reaksi: **17–19** (A setara).

| Reaksi (kombinasi) | Sebelum (net, peringkat) | **Sesudah (Final Pasca-Simulasi T9b)** | Net / Dev% |
|---|---|---|---|
| **Piranha Solution** (H H H) | +60% Progres; +2 Stres/kartu (B+) | **+50% Progres; +1 Stres/kartu belajar** | -2.0% |
| **Phosphate-Buffered Saline** (OH OH OH) | Stres maks 5; istirahat +50%; Progres −30% (C) | Stres maks 5; istirahat +50%; **+35% Pemahaman; Progres −5%** | +0.6% |
| **Ziegler-Natta** (Cat Cat Cat) | Tangan 4; +50% U; +2 Joy; semua kartu +1 E (S) | Tangan 4; **+20% Progres & +35% Pemahaman; +1 Joy setiap Pagi; +1 Energi hanya pada kartu Malam** | -0.6% |
| **Acidic Titration Curve** (H H OH) | +35% Progres; −1 E Pagi/Siang; −2 Joy Malam (A) | **+35% Progres, +15% Pemahaman & −1 E Pagi/Siang; −1 Joy Malam** | -1.0% |
| **Fischer Esterification** (Cat H H) | Splash 30%; +1 Stres/splash (B) | **Splash +15% ke seluruh tugas di meja; +1 Stres per splash (maks 1×/babak)** | +7.0% |
| **Alkaline Buffer Salt** (H OH OH) | Biaya kartu maks 1 E; Pemahaman maks 70 (B) | **Biaya kartu maks 1 E; Pemahaman maks 70 selama Chapter aktif** | +4.5% |
| **Hydroxide Flocculation** (Cat OH OH) | Istirahat ×2; −3 Stres; tangan 2 (B+) | Istirahat ×2; −3 Stres; **tangan 2 hanya di Pagi** | +5.0% |
| **Grignard Reagent Synthesis** (Cat Cat H) | +1 Reroll; +15U/tugas tuntas; Joy dikunci 1 saat tenggat ≤4 (B−) | +1 Reroll; **+20U/tugas tuntas; +15% Progres & +15% Pemahaman; Joy dibatasi maks 4** saat tenggat ≤4 | +3.8% |
| **Fractional Crystallization** (Cat Cat OH) | +10P gratis per kenaikan U; kartu Malam dilarang (S+) | **+7P gratis per kenaikan U; kartu Malam tetap dikunci (kosong)** | -3.1% |
| **Le Chatelier's Equilibrium** (Cat H OH) | +15% P/U; +1 cadangan Energi/Pagi; padam sepanjang Chapter bila Stres ≥8 (A−) | +15% P/U; +1 cadangan Energi/Pagi; **padam hanya selama Stres ≥8, pulih otomatis saat <8** | -0.6% |

**Gerbang validasi (terverifikasi, T9b):** `npx tsx scripts/sim-pia.ts` (`SIM_RUNS=1000` per reaksi via `createRng`, sesudah sinkronisasi WYSIWYG `applyExpertTechniqueAdjustments`). Seluruh 10 reaksi berada dalam rentang deviasi `-3.1%` s.d. `+7.0%` terhadap median (`±10%` terpenuhi) dan tingkat kegagalan berada di rentang `-6.9pp` s.d. `+2.7pp` terhadap median (`< +15pp`). Angka di atas telah disinkronkan dengan hasil simulasi final.

Data: `expertMechanics.ts` (`REACTION_DEFINITIONS` dan angka efek), `PiaReagentModal`, teks reaksi di 5 overlay, `kondisi.json` ("Reagen Kimia Aktif").

## 7. Nilai & Over-Cap (D8)

- Tabel nilai membaca `min(Pemahaman, 120)` untuk **semua** karakter. Poin >100 menjadi **bonus Skor Akhir**: `OVERCAP_SCORE_PER_10 = 50` per 10 poin. Cap Rendra (200), Rasheed (160), dan efek Emperor tidak diubah.
- Pecah band (hapus "cliff"):

| Band | Bobot | Rata-rata GPA |
|---|---|---|
| 26–35 | C .35, C+ .40, B− .20, B .05 | 2.31 |
| 36–45 | C .15, C+ .30, B− .35, B .20 | 2.54 |
| 46–58 | B− .20, B .40, B+ .30, A− .10 | 3.10 |
| 59–70 | B− .05, B .20, B+ .45, A− .30 | 3.33 |
| 71–80 | B+ .30, A− .50, A .20 | 3.64 |
| 81–90 | B+ .10, A− .40, A .50 | 3.81 |

Band lain tidak berubah. Syarat Ending 1 (GPA ≥3.51) tetap tercapai di 71+.

## 8. Kondisi & Istirahat (D9)

| Item | Perubahan |
|---|---|
| Calm Noon | Stres −5 → **−3**; +6P → **+4P**; **cooldown 1 cycle** |
| The Zone | Syarat **Joy ≥7 & Stres ≤4**; bonus +4 → **+5P** |
| Task Freeze | Istirahat 50% → **75%** Joy (min 2); keluar saat Joy ≥**2** |
| Mental Burden | −15%/poin → **−10%/poin**, maks **−40%** |
| IST_05 Doomscrolling, IST_11 Food Coma | Rarity Tinggi → **Sedang**; Food Coma −15% → **−10%**; Doomscrolling dapat peluang +1 Joy |
| IST_01 Power Nap | Siang: bonus E+4 → **+3** |
| IST_02 Tidur Nyenyak | Malam: **+1 Joy** |

## 9. Event (D9)

**9a. Perbaikan**

| Event | Perubahan |
|---|---|
| EVT_04 War Perpus | B: Energi 0 → **−1**; Joy +1 → **0** |
| EVT_09 Lambung | B: Stres +4 → **+2**, Joy −3 → **−1**, Progres +6 → **+8** |
| EVT_12 MSIB | B: Energi +2 → **−2**, Progres +12 → **+8**, Stres −2 → **+1** |

**9b. Event baru** (urutan Energi, Joy, Stres, Pemahaman, Progres)

| ID | Judul · Pemicu | Pilihan A | Pilihan B |
|---|---|---|---|
| EVT_13 | Teman Sakit Minta Catatan · Siang/Sore, Sedang, Ch 1–3 | −2 +3 −1 −2 0 | −1 −1 +1 +3 +3 |
| EVT_14 | Wifi Mati Total · Bebas, Sedang, Ch 1–4 | −3 +1 +1 +2 +6 | −1 0 0 +5 +1 |
| EVT_15 | Pengumuman Beasiswa · Pagi/Siang, Sangat Rendah, Ch 2–4 | −3 +2 +2 +4 −2 + status Beasiswa Terdaftar (Stres −1/cycle, 2 cycle) | +1 +1 −1 0 +2 |
| EVT_16 | Kerja Kelompok Kacau · Siang/Sore, Sedang, Ch 1–4 | −2 −2 +2 +2 +8 + status Disegani (+1 U per aksi, 2 babak) | −3 +1 +1 +4 +4 |
| EVT_17 | Kuis Kejutan · Pagi/Siang, Sedang, Ch 2–4 | −2 −1 +2 +8 0; bila Pemahaman matkul ≥50% → +3U +1 Joy | +1 +1 −1 +2 0 |
| EVT_18 | Dosen Beri Perpanjangan · Siang, Rendah, Ch 2–4 | 0 +2 −3 −2 −3; tenggat tugas terpilih **+4 babak** | −3 0 +1 +3 +8 |
| EVT_19 | Webinar Karier Gratis · Sore, Sedang, Ch 3–4 | −2 +2 −1 +4 −2 | −1 −1 +1 +2 +4 |
| EVT_20 | Dosen Pembimbing Ganti · Bebas, Rendah, Ch 3–4 | "Adaptasi cepat" 50/50 (`createRng`): sukses +8U +6P −2E; gagal −3U −4P +3S | −2 0 +1 +2 +4 (aman) |

Teks Indonesia santai, tanpa ID kode, tanpa kata "Ending", 6 locale (`event_kampus.json`, `eventConditionTranslations.ts`, overlay). Engine baru di handler event yang ada: status Beasiswa/Disegani, perpanjangan tenggat, cabang acak seeded, syarat Pemahaman matkul.

## 10. Kepatuhan Proyek

- **Hukum #1:** angka final ada di spec ini, sheet menyusul via T13.
- **#9:** semua RNG baru lewat `createRng`.
- **#13:** tanpa ID kode di teks pemain, nama kartu tetap Inggris kanonik (Rule of 85).
- **#14:** font baru ≥ `text-xs`.
- **#18:** perubahan state gameplay baru (status event, reaksi Pia) memicu Float Badge.
- **#19 dan `05-i18n`:** 6 locale lengkap, `i18nAudit.test.ts` hijau.
- **`04-warta`:** naikkan versi di `package.json` dan 6 `ui_*.ts` (`bulletinEdition`, `bulletinSub`); Warta P.01 dan **P.02** (BUFF/ADJUST dengan before/after/alasan) di 6 `warta_*.ts`.
- Modul berizin >1.000 baris (`useGameStore.ts`, `cardEffects.ts`, `gameTurn.ts`, `GameplayScreen.tsx`): perubahan minimal.

## 11. Risiko

1. Angka §6 heuristik. Gerbang simulasi T9 bersifat wajib sebelum merge.
2. Ulysses ×2.0 tanpa cap tetap bisa menghasilkan malam ekstrem. Disengaja (D2).
3. Efek TEK_01–38 tidak ditemukan lewat pencarian id literal di `cardEffects.ts`; T0 harus memetakan lokasinya, jika tidak T1 berisiko mengubah teks tanpa mengubah perilaku.
