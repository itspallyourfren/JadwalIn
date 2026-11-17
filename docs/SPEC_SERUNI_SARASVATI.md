# Spec: Seruni Rebalance & Pasif Bawaan "Sarasvati" (`CHR-13`)

## 1. Tujuan & Masalah yang Diselesaikan
Setelah pengubahan sistem not agar bebas not kosong (~60% peluang not per kartu) dan aktivasi otomatis pada not ke-7 (`7→1`), Seruni masih terasa terlalu berat karena:
1. Angka dasar efek tiap not (`Do`, `Sol`, `Fa`, `Re`, `Mi`, `La`) terlalu kecil untuk mengejar target TA-2 (`250` Pemahaman) dan ritme tugas besar sembari menanggung Adrenalin Panggung (`-4 Energi`, `+2 Stres`) + Pasca-Konser Lelah.
2. Seruni belum memiliki pasif bawaan permanen yang mengapresiasi konsistensi bermain not dan manajemen Stres sebagaimana karakter Expert lainnya.

## 2. Rebalance Nilai Dasar Not Solmisasi (`src/data/constants.ts`)
| Not | Efek Lama | Efek Baru | Dampak Utama |
|---|---|---|---|
| `Do` | `+7` Pemahaman | **`+14` Pemahaman** | 2x = `+28`, 3.5x = `+49`, 5+ = `+98` |
| `Re` | `+1` Joy | **`+2` Joy** | Menopang pemulihan mental & combo |
| `Mi` | `-1` Stres | **`-2` Stres** | Efektif meredam Adrenalin `+2` & menjaga efektivitas Sarasvati |
| `Fa` | `15%` Ciprat | **`25%` Ciprat Progres** | Mempercepat tugas aktif lain di meja |
| `Sol` | `+8` Progres | **`+16` Progres** | 2x = `+32`, 3.5x = `+56`, 5+ = `+112` |
| `La` | `+2` Energi | **`+3` Energi** | 2x = `+6` Energi (menutup biaya Adrenalin `-4`) |
| Tangga Nada Sempurna | `+5 Joy, -3 Stres, +15 Semua` | **`+6 Joy, -4 Stres, +25 Semua Matkul`** | Hadiah besar saat menyusun 7 not unik |

## 3. Arsitektur Pasif Bawaan: **Sarasvati** (`src/engine/seruniMechanics.ts` & `src/engine/expertMechanics.ts`)
- **State (`ActiveRunState`)**: `seruniSarasvatiStacks?: number` (default `0`).
- **Akumulasi Permanen (tanpa reset antar-babak/chapter)**:
  - Setiap memainkan not yang masuk ke partitur (`1..6` maupun not ke-`7`): **`+1 Stack Sarasvati`**.
  - Setiap berhasil mengaktifkan **Ledakan Partitur**: **`+3 Bonus Stack Sarasvati`**.
  - Total 1 siklus penuh (7 not + 1 aktivasi) = **`(1 × 7) + 3 = 10 Stack`**.
- **Efektivitas Berdasarkan Stres (`calcSarasvatiEffectiveness(stress)`)**:
  - Stres `0–3` (Tenang): **`100%`** (`1.00x`)
  - Stres `4–6` (Fokus Tertekan): **`75%`** (`0.75x`)
  - Stres `7–9` (Tegang Tinggi): **`50%`** (`0.50x`)
  - Stres `10` (Gugup Panggung): **`25%`** (`0.25x`)
- **Bonus Kartu per Stack**:
  - `perCardBonus = stacks > 0 ? Math.max(1, Math.round(stacks * 1 * effectiveness)) : 0`
  - Terintegrasi ke `applyExpertTechniqueAdjustments(...)` sehingga berlaku identik untuk eksekusi kartu (`gameTurn.ts`) maupun pratinjau WYSIWYG kartu di tangan (`techniqueStats.ts` → `calcEffectiveCardStats`):
    - Jika kartu menghasilkan Pemahaman (`extraUnderstanding > 0`): **`+perCardBonus` Pemahaman**.
    - Jika kartu menghasilkan Progres (`progressGain > 0`): **`+perCardBonus` Progres**.
- **Antarmuka Pemain (UI & L10n 6 Bahasa)**:
  - Chip hidup di `SeruniScoreTray.tsx`: `🪷 Sarasvati ×<stack> (<pct>%)`.
  - Kartu kondisi interaktif di `ConditionTray.tsx` + `expertConditionLocales.ts`: menampilkan jumlah stack, efektivitas Stres aktif, serta total boost `+N Pemahaman & +N Progres`.
  - Badge notifikasi & riwayat aksi di `seruniActionsHelper.ts` + `i18nActionLog.ts`.

## 4. Kriteria Verifikasi
- `calcSeruniSarasvatiBonus` teruji pada seluruh 4 bracket Stres (`0–3`, `4–6`, `7–9`, `10`).
- Parity `calcEffectiveCardStats` == hasil nyata `executePlayCard`.
- Akumulasi 1 siklus penuh menghasilkan tepat `10` stack (`1×7 + 3`).
- `npm run build` (`tsc -b && vite build`) & `npm test -- --run` lulus 100% di semua 6 locale.

## 5. Catatan Rilis & Finalisasi Playtest (Status: Ready — Hold on `prototype`)
- **Status Branch**: Semua perubahan sudah teruji dan seimbang di branch `prototype`, **ditahan sementara (hold)** sesuai instruksi user (belum di-merge atau di-deploy ke `development`/`main`).
- **Final Tuning Ekonomi Tugas & TA**:
  - `UNDERSTANDING_CAP_SERUNI = 250` (`250` = `100%` Grade A); TA-1 `100` Und / `100` Prog, TA-2 `250` Und / `120` Prog.
  - Memulai semester dengan 1 tugas reguler aktif, seluruh tugas reguler (`non-TA`) dikurangi `10` `targetProgress`, dan jumlah tugas reguler dibatasi maksimal `6` (`capSeruniRegularTasks`, total maks `8` tugas termasuk TA-1 & TA-2).
- **Final Polish UI (`SeruniScoreTray`, `ConditionTray`, `StatGauge`)**:
  - `SeruniScoreTray.tsx`: menampilkan `Partitur Nada (n/7)`, tombol `Info Nada`, 7 slot not, dan 4 *shadow-box* kombo dengan font seragam `Plus Jakarta Sans` (tanpa pill Sarasvati/Cadangan Joy di header tray).
  - `ConditionTray.tsx`: angka stack pasif **Sarasvati** tampil langsung pada lencana kondisi di pojok badge.
  - `StatGauge.tsx` & `GameplayTopBar.tsx`: cadangan/overcharge Energi (`energyReserve`, termasuk untuk Bhumi) dan Cadangan Joy (`seruniOverchargeJoy`) ditampilkan eksplisit sebagai angka `>10/10` (mis. `20/10`) dengan segmen bar `chromatic` rainbow saat melebihi kapasitas dasar.
- **Verifikasi Terakhir**: `npm run build` bersih & `npm test -- --run` **72/72 test files, 934/934 tests** lulus.
