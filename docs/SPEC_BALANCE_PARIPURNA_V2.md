# Spec: Card Balance & Paripurna Rework V2

## Objective
Memastikan seluruh kartu tier **Paripurna** (`rarity: 'Sangat Rendah'`) non-karakter mampu menjadi *game-changer* / pembalik keadaan (baik sebagai *supporting card* maupun *finisher*), serta mengkalibrasi kartu outlier di tier *Biasa* dan *Epik* agar tidak terjadi *tier inversion*.

## Scope Perubahan

### 1. Rework Kartu Paripurna Non-Karakter
- **`TEK_39` Sleep Consolidation** (`Malam`, `Sangat Rendah`, 1x/Bab):
  - Stat instan: `+5` Energi, `+3` Joy, `-5` Stres.
  - **Purify Universal**: Menghapus seluruh debuff/kondisi negatif aktif (`sleepDebt`, `highStress`, `taskFreeze`, `chronicBurnout`, `absencePanic`, `debuff_*`, `sleep_inertia`).
  - **Pikiran Jernih** (`buff_sleep_clarity`, 4 babak besok): Beban Mental dikunci `= 1` + **+25% Pemahaman & Progres**.
  - **Efek Tertunda Pagi**: `+12` Pemahaman dasar + `4` per sesi belajar hari ini (maks `24`) ke matkul yang paling sering dipelajari, **tanpa penalti stres tinggi**.
- **`TEK_33` Biological Prime Time** (`Bebas`, `Sangat Rendah`, 1x/Bab):
  - **Pagi**: `0` Energi, `+3` Joy, `+15` Pemahaman (matkul target) + `buff_prime_focus` (`+35%` Pemahaman & Progres selama 2 babak).
  - **Siang**: `+1` Energi, `+18` Progres & `+12` Pemahaman (tugas/matkul target).
  - **Sore**: `+6` Energi, `+2` Joy, `-4` Stres.
  - **Malam**: `+4` Energi, `+2` Joy, `-7` Stres, `+8` Progres (tugas target).
- **`TEK_58` Deliberate Practice** (`Bebas`, `Sangat Rendah`, 1x/Semester):
  - Syarat Pemahaman matkul target diturunkan dari `>= 60%` (72 pt) menjadi **`>= 50%`** (60 pt).
  - Stat dasar: `-7` Energi, `-3` Joy, `+3` Stres, `+10` Pemahaman, **`+38` Progres**.
  - Sinergi `Office Hours` (dalam 1 siklus terakhir): hasil x1.5 (`+15` Pemahaman, **`+57` Progres**) + `jam_terbang` (**+15% Pemahaman & Progres** sampai akhir semester).

### 2. Kalibrasi Kartu Outlier (Balancing / Naik Rarity)
- **`TEK_30` Kanban Focus** (`Rendah` / Epik): Turunkan progres dari `13 + 6×N` menjadi **`10 + 4×N`** (3 tugas = `+22` target + `12` + `12` splash = `46` total).
- **`TEK_21` Mind Mapping**: Naikkan rarity dari `Tinggi` (*Biasa*) → **`Sedang`** (*Langka*), dan tune stat dasar dari `U: 5, P: 12` → **`U: 4, P: 10`** (buff `+33%` Progres 3 babak tetap).
- **`TEK_52` Freewriting Sprint**: Naikkan rarity dari `Tinggi` (*Biasa*) → **`Sedang`** (*Langka*).

## Out of Scope
- Kartu Paripurna eksklusif karakter (`TEK_23`, `TEK_36`, `TEK_37`, `TEK_38`).
- Kartu fase penutup & Karsa.

## Verifikasi
- `cd game && npm test -- --run` (100% lulus, termasuk `v2BalanceParity.test.ts` dan `i18nAudit.test.ts`).
- `cd game && npm run build` bersih tanpa error TypeScript/Vite.
