# SPEC — Kartu V2 × Tangan (Hand): Timing, Karakter, dan Kondisi Terkunci

> Menggantikan semua efek "tarik/buang/ubah tangan **saat ini**" di `DESAIN_KARTU_TEKNIK_V2.md` §4 untuk TEK_41, 42, 45, 46, 48, 51, 54 (lihat §6).
> Hasil audit: `useGameStore.drawPhaseHand` (L114–305), `rerollHandAction` (L465–560), `getHandSizeForPhase` (`gameTurn.ts` L33), `expertModifyDrawnHand` (`expertActionsHelper.ts` L166), `sanitizeDeckPiles` (`deck.ts` L348).

## 1. Masalah Inti: Memainkan Kartu = Menghabiskan Babak

Alur nyata: `executePlayCard` → `applyTechniqueToRun` → `advancePhase` → `drawPhaseHand`. Di `drawPhaseHand`, **seluruh sisa tangan lama dibuang ke discard** (`handToDiscard`) lalu tangan baru ditarik.
Akibatnya, rancangan lama punya 3 cacat:

| Efek lama | Kenapa rusak |
|---|---|
| `pullExtra` "tangan fase ini +1" | Fase sudah berakhir saat kartu dimainkan; tangan lama terbuang |
| `discardAllRedraw` (Nature Break) | Tangan memang sudah dibuang otomatis; efeknya kosong |
| `pullTutor`/`pullEcho`/`pullPeek` ke tangan sekarang | Kartu yang ditarik ikut terbuang di babak yang sama |
| `discardForGain` (buang kartu dari tangan) | Sama: sisa tangan sudah pasti terbuang |

**Aturan baru (wajib):** semua efek V2 yang mengubah tangan/tumpukan bersifat **antrian untuk babak berikutnya** (`pendingHandMods`), dan hanya dieksekusi di tahap penyusunan tangan babak berikutnya.

## 2. Model Data (usulan, perlu izin glossary)

```ts
// ActiveRunState — tambahan
pendingHandMods: {
  handSizeBonus: number            // dari Exercise Snack, maks +1 per antrian
  freeRerolls: number              // dari Nature Break
  reservedCategory: TechniqueCategory[]   // Office Hours (jaminan 1 kartu kategori)
  reservedFromDiscard: number      // Spaced Echo / Cornell Notes (jaminan N kartu dari buangan)
  peekExtra: number                // Judgment of Learning (pilih dari N+ kartu)
  expiresAtPhaseIdx: number        // masa berlaku; lihat §4
}
reservedHandCards: TechniqueId[]   // kartu terjamin yang sedang di tangan (kebal Cari Ide Lain)
longTermMemoryPile: TechniqueId[]  // exhaustUntilChapter (SPEC §2.3)
```

Fungsi murni baru di `engine/handPipeline.ts`: `calcHandSize`, `getHandLock`, `resolvePhaseHand`, `isHandEffectActive`.

## 3. Pipeline Penyusunan Tangan (urutan tetap)

`resolvePhaseHand(run, rng)` menggantikan badan `drawPhaseHand` (store hanya memanggil + `set`). Urutan:

| # | Tahap | Sumber kode sekarang | Catatan |
|---|---|---|---|
| 1 | **Cek `HandLock`** | `isStudioCharrette`, `isTheCourt/courtCards`, `isCodeBlue`, `piaActiveReaction` | Jika terkunci keras → lompat ke tahap 9 |
| 2 | **Bersihkan tangan lama** → discard; kartu non-siklus → exhaust / `longTermMemoryPile` | `handToDiscard`, filter `['TEK_24','TEK_36','TEK_37']` | Ganti daftar hardcode dengan `isNonCyclingCard(id)` dari data |
| 3 | **Kembalikan kartu tertunda** ke discard: `exhaustReturnNextCycle` (awal Pagi), `longTermMemoryPile` (saat `STATE_CHAPTER_TRANSITION`) | baru | Harus **sebelum** menarik kartu |
| 4 | **Hitung ukuran tangan** | `getHandSizeForPhase` | Rumus di §5 |
| 5 | **Tarik kartu terjamin** (`pendingHandMods.reserved*`) ke slot awal | baru | Masuk hitungan `handSize`, tidak menambah |
| 6 | **Tarik sisa** dengan `drawHand` (seeded) | `drawHand` | Filter fase tetap |
| 7 | **Injeksi tradisi lama**: SKS Cycle 16, Seinfeld, Tutorial | L219–251 | Daftar "kartu yang tak boleh digantikan" ditambah `reservedHandCards` |
| 8 | **Modifier karakter**: Adapt Bhumi, filter Nindya, penyamaran Devil Rendra | `expertModifyDrawnHand` | Setelah kartu terjamin masuk (Devil bisa menyamar jadi kartu terjamin; itu disengaja) |
| 9 | **Guard invarian**: Bhumi tidak boleh > `handSize` kecuali Adapt; hasil akhir | L253–260 | |
| 10 | **Konsumsi `pendingHandMods`** hanya jika tangan benar-benar diberikan ke pemain | baru | Bukan saat `isForcedSkip` (L272–278), bukan saat terkunci |

## 4. Aturan Waktu (Timing)

| Situasi | Aturan |
|---|---|
| Kartu dimainkan di babak N | Efek tangan masuk antrian; berlaku di babak **N+1 yang benar-benar menghasilkan tangan** |
| Babak N+1 terlewat (bolos paksa `checkForcedLectureSkip`, `skipNextPhase`) | Antrian **tetap**, berlaku di babak berikutnya yang bermain |
| Babak N = Malam | Berlaku di Pagi hari berikutnya (melewati `STATE_CHAPTER_TRANSITION` bila ada) |
| Antrian dobel (2 kartu +1 tangan) | **Tidak menumpuk**: maks +1 `handSizeBonus` per babak; `freeRerolls` boleh +1 maks 2 |
| Masa berlaku | `expiresAtPhaseIdx` = 2 babak yang menghasilkan tangan; lewat itu efek hangus (log: "Efek tangan kedaluwarsa") |
| Save/load | `pendingHandMods` ikut persist; naikkan `version` + `migrate` (default kosong) |
| Cari Ide Lain (reroll) | Kartu `reservedHandCards` **tidak ikut dibuang** (pola sama dengan `TEK_36`); kartu bebas ditarik ulang. Cari Ide Lain gratis (`freeRerolls`) dipakai lebih dulu |
| Fase tangan sudah dibuang | `reservedHandCards` dikosongkan di tahap 2 |

## 5. Rumus Ukuran Tangan (menggantikan `return` berantai)

```
handSize =
  hardOverride          // Code Blue 0 | Pia Malam 0 | Court 5 Devil | Studio 5 tetap
  ?? min(capRestriction, // Drafting Fatigue 2 | Hydroxide Flocculation 2
         clamp(baseKarakter + bonusKartu + bonusPia, 1, HAND_SIZE_CAP))
```

Nilai dasar tidak berubah: normal 3, Nirmala/Pagi 2, Fabian/Pagi 4, Ziegler-Natta 4. Konstanta baru `HAND_SIZE_CAP = 5` (sama dengan tangan Studio Nindya) di `constants.ts`. `bonusKartu` maks +1.
**Prioritas:** `hardOverride` > `capRestriction` > bonus. Jadi kartu **tidak pernah** bisa membatalkan Drafting Fatigue atau Hydroxide.

## 6. Matriks Interaksi Karakter × Kondisi × Efek Tangan

Legenda: ✅ berlaku · ⏳ ditunda sampai kunci berakhir (maks 2 babak, lalu hangus) · ✖ tidak berlaku (efek tangan hilang, stat kartu tetap jalan) · ⚠ dibatasi

| Konteks (sumber) | `handSizeBonus` (TEK_41) | `freeRerolls` (TEK_42) | `reserved*` (TEK_45/51/54) | `peekExtra` (TEK_48) | Catatan & alasan |
|---|---|---|---|---|---|
| Normal | ✅ | ✅ | ✅ | ✅ | Pipeline §3 |
| **Studio Charrette** (Nindya, Cycle 4/8/12/16) | ✖ | ✖ | ✖ | ✖ | Tangan = 5 kartu unik dari `run.deck` yang **dipertahankan 4 babak**, `rerollsLeft = 0`, `discardPile = []`. Tidak ada tarikan baru Siang–Malam |
| **Studio Hangover** (Nindya, Pagi Cycle 5/9/13) | ✅ (+1 → ⚠ 5) | ✅ | ✅ | ✅ | Hanya Energi & Joy yang dikunci (`applyStudioHangoverClamps`), tangan normal |
| **The Court** (Rendra, Malam) | ✖ | ✖ | ⏳ | ✖ | Tangan = 5× `TEK_38` skrip; `rerollHandAction` memang diblok. Antrian ditunda sampai Court berakhir (Pagi) |
| **Code Blue** (Mahika) | ✖ | ✖ | ⏳ | ✖ | Tangan = `[]` atau `['TEK_37']`; Code Blue bisa 8 babak → antrian kemungkinan hangus. Kartu V2 tidak bisa dimainkan di sini |
| **Drafting Fatigue** (Nindya, Stres ≥ 8 & Beban ≥ 6) | ⚠ cap 2 | ✅ | ⚠ (jaminan ≤ 2 slot) | ⚠ | `capRestriction` menang |
| **Pia – Hydroxide Flocculation** | ⚠ cap 2 | ✅ | ⚠ | ⚠ | Sama dengan Fatigue |
| **Pia – Fractional Crystallization** (Malam, tangan 0) | ✖ Malam | ✖ Malam | ⏳ | ✖ Malam | Tidak bisa bermain Malam |
| **Pia – Ziegler-Natta** (tangan 4) | ✅ → 5 | ✅ | ✅ | ✅ | Menyatu dengan cap 5 |
| **Bhumi** (invarian `hand ≤ handSize` kecuali `TEK_36`) | ✖ | ✅ | ✅ (terjamin dihitung dalam `handSize`) | ✅ | Invarian L253–260 tidak boleh dilanggar; bonus slot dimatikan khusus Bhumi |
| **Nirmala (Pagi tangan 2)** · **Fabian (Pagi tangan 4)** | ✅ | ✅ | ✅ | ✅ | Bonus dihitung dari nilai dasar karakter |
| **Celyn · Mahika** | ✅ | ✅ | ✅ | ✅ | SKS tidak masuk pool mereka; tak ada konflik |
| **Rendra – penyamaran Devil** (hari biasa) | ✅ | ✅ | ✅ | ✅ | Tahap 8 menyamarkan setelah kartu terjamin masuk. `TEK_38` tidak boleh menjadi kartu terjamin; maks 1 Devil tetap berlaku |
| **Rasheed** | ✅ | ✅ | ✅ | ✅ | Tidak ditemukan modifier tangan di `getHandSizeForPhase`; efek kejadian dikecualikan lewat `isRasheedEventImmune` (tidak terkait tangan) |
| **Tutorial** (`isTutorialMode`) | ✖ | ✖ | ✖ | ✖ | Tangan ditempeli `TEK_01`; antrian tidak dikonsumsi |

### Aturan Fizzle (efek hilang tanpa merugikan)
1. Kartu tetap menjalankan **bagian stat** (Pemahaman/Progres/Energi/Joy/Stres) dan log mencantumkan alasan: "Efek tangan tidak berlaku karena Studio / Sidang / Code Blue".
2. **Kartu inti-tangan** (`handCore: true`: TEK_42 Nature Break, TEK_45 Office Hours) memakai `getTechniqueDisabledReason`: **redup + alasan** jika konteks *saat ini* sudah terkunci (Studio, Court, Code Blue, Pia Malam, Tutorial). Kunci yang baru muncul **setelah** kartu dimainkan (Code Blue dipicu stack stres, Court dipicu RNG malam) tidak bisa diprediksi → memakai aturan fizzle di atas.
3. Peringatan kuning di inspektor kartu: "Efek tangan tidak aktif saat Studio".

## 7. Revisi Kartu yang Menyentuh Tangan

| Kartu | Efek lama (bermasalah) | Efek baru (antrian babak berikutnya) |
|---|---|---|
| **TEK_41 Exercise Snack** | Tangan fase ini +1 | Babak berikutnya tangan **+1 kartu** (maks 5) dan aksi pertama di babak itu Progres ×1,1. Mati untuk Bhumi (teks inspektor: "Bhumi tak bisa menambah tangan") |
| **TEK_42 Nature Break** | Buang tangan, tarik ulang | Babak berikutnya dapat **1 Cari Ide Lain gratis** (tidak mengurangi kuota). Jika aksi sebelumnya Belajar: Stres −5, Joy +4 tetap berlaku. `handCore` |
| **TEK_45 Office Hours** | Cari kartu dari Laci ke tangan | Babak berikutnya tangan **menjamin 1 kartu** kategori Metakognisi / Memori / Membaca-Menulis dari Laci atau buangan. Peluang "Dosen lagi rapat" 15% menghilangkan jaminan kartu itu (stat kartu tetap jalan, Energi hanya −1). `handCore` |
| **TEK_46 Error Log** | Buang 1 kartu tangan | **Fokus Satu Kesalahan (keputusan user §11).** Babak berikutnya tangan **hanya 1 kartu** (kartu belajar, Pemahaman > 0) dan Pemahaman kartu itu **×1,5**. Cari Ide Lain tetap boleh, ukuran tangan tetap 1 dan bonus tetap menempel di babak itu |
| **TEK_48 Judgment of Learning** | Intip 3 teratas, pilih 1 | Babak berikutnya tangan ditarik **5 kartu lalu pilih 3** (modal pilih `HandPickModal`, sekali). Hanya aktif bila tidak terkunci; di Fatigue/Hydroxide: pilih 2 dari 4 |
| **TEK_51 Cornell Notes** | Ambil 1 kartu belajar dari buangan | Babak berikutnya **terjamin 1 kartu belajar (Pemahaman > 0)** dari buangan |
| **TEK_54 Spaced Echo** | Ambil dari buangan + kartu hilang sampai Cycle berikutnya | Babak berikutnya **terjamin 1 kartu dari buangan** (pilihan acak seeded). Kartu Spaced Echo sendiri masuk **jeda sampai awal Pagi Cycle berikutnya**, kembali ke buangan dengan `echoStage+1` |

Semua efek ini mematuhi §4 (tidak menumpuk, kedaluwarsa 2 babak).

## 8. Risiko Kritis yang Ditemukan di Kode (wajib ditangani di Slice 0)

| # | Temuan | Bukti | Tindakan |
|---|---|---|---|
| R1 | **`sanitizeDeckPiles` menghidupkan kartu hilang.** Tahap "Restore any missing cards from cleanDeck" (L406–412) hanya mengecualikan `exhaustPile`. Kartu di `longTermMemoryPile` akan **dikembalikan ke drawPile** di panggilan berikutnya | `deck.ts` L385, L406–412 | Tambah parameter `longTermMemoryPile` (dan `deferredReturnPile`) ke `alreadyInPlay` |
| R2 | **Fallback "refill" di `drawPhaseHand`** (L195–207) bisa menambahkan kartu dari `sanitized.deck` yang sedang di Memori Jangka Panjang | `useGameStore.ts` L195–207 | Hitung ulang `allDeck` dikurangi exhaust + LTM |
| R3 | **Daftar hardcode `['TEK_24','TEK_36','TEK_37']`** muncul ≥ 6× (drawPhaseHand L167–173, rerollHandAction L486–488). Kartu exhaust V2 (39, 54, 58) tidak terdeteksi | Grep | Ganti dengan `isNonCyclingCard(id)` dari `effects` di data (SPEC §2.3) |
| R4 | **Jalur Studio tidak melewati `expertModifyDrawnHand`** (return dini L119–147): filter Nindya `TEK_02` dan pengecualian kartu tidak berlaku, dan `uniqueDeck = run.deck` **tidak mengecualikan `exhaustPile`**, jadi kartu hangus (SKS, V2 exhaust) bisa muncul di tangan Studio | L124–134 | Filter `exhaustPile` + `longTermMemoryPile` + `isNonCyclingCard` di jalur Studio; tes khusus |
| R5 | **Konsumsi antrian saat `isForcedSkip`** (L272–278) akan menghabiskan bonus tanpa pemain melihat tangan | L272–278 | Konsumsi hanya pada tahap 10, setelah lolos cek skip |
| R6 | **`useGameStore.ts` 962 baris**; menambah logika di situ akan melewati batas 1.000 (Hukum #2) | `Get-Content` | Ekstrak badan `drawPhaseHand` dan `rerollHandAction` ke `engine/handPipeline.ts`; store hanya memanggil |
| R7 | **Seed RNG** `drawPhaseHand` memakai `run.hand.length*7 + discardPile.length`; bonus tangan mengubah panjang → run lama berbeda hasil | L150 | Aman untuk run baru; tes simulasi lama (`simulation.test.ts`) di-baseline ulang. Jangan ubah seed formula |
| R8 | **Kartu terjamin vs penyamaran Devil (Rendra)**: Devil bisa menyamar sebagai kartu terjamin, memutus niat pemain | `applyDevilDisguiseToHand` | Disengaja (tema Rendra); catat di inspektor. `TEK_38` tidak boleh dijamin |
| R9 | **Code Blue (Mahika)**: kartu V2 yang dimainkan *sebelum* Code Blue (mis. Stres naik jadi 10) membuat antrian ditunda lalu hangus | `expertTriggerCodeBlue` | Terima sebagai fizzle; log jelas |
| R10 | **Court (Rendra) dipicu RNG malam**: antrian dari Sore akan tertunda ke Pagi | `expertActionsHelper.ts` L1197–1217 | Aturan ⏳ di §6 |

## 9. Tes Wajib (tambahan di `plan_kartu_v2.md`)

| Tes | Isi |
|---|---|
| `handPipeline.test.ts` | Urutan §3; `calcHandSize` tiap sel matriks §6; prioritas `hardOverride > cap > bonus` |
| Timing | Antrian dikonsumsi di babak N+1; ditunda saat bolos paksa; hangus setelah 2 babak; tidak menumpuk |
| Studio | Tangan 5 tak berubah 4 babak; tidak ada kartu hangus muncul; antrian ditunda/fizzle |
| Court / Code Blue | Antrian ditunda; kartu V2 tak terdampak; `TEK_37`/`TEK_38` tak tergantikan |
| Bhumi | Invarian `hand ≤ handSize`; `handSizeBonus` tak berlaku |
| Pia / Fatigue | Cap 2 menang atas +1; Ziegler-Natta + bonus = 5 |
| Reroll | `reservedHandCards` bertahan; `freeRerolls` dipakai dulu |
| `sanitizeDeckPiles` | Kartu di `longTermMemoryPile` tidak dihidupkan ulang (R1/R2) |
| Persist | Save lama tanpa `pendingHandMods` termuat (`migrate`) |
| Determinisme | Seed sama + antrian sama → tangan sama |

## 10. Keputusan yang Dibutuhkan (SUDAH DIJAWAB → lihat §11)

1. **Kartu terjamin boleh disamarkan Devil di hari biasa Rendra?** Default: ya (tema).
2. **Bhumi:** `handSizeBonus` dimatikan total (default) atau diganti bonus lain (mis. +1 Pemahaman)?
3. **Masa kedaluwarsa antrian:** 2 babak (default) atau 1 siklus penuh?
4. **TEK_46 Error Log:** setuju konsep baru (tanpa membuang kartu)?
5. **TEK_48 JOL:** perlu modal `HandPickModal` baru (pilih 3 dari 5)? Alternatif lebih ringan: jadikan "dapat 1 Cari Ide Lain gratis" saja.

## 11. Keputusan Final (dijawab user)

| # | Pertanyaan | Keputusan | Dampak ke spec |
|---|---|---|---|
| 1 | Kartu terjamin boleh disamarkan Devil (Rendra)? | **A: Ya** | Tahap 8 pipeline tetap setelah tahap 5; `TEK_38` tetap tak boleh dijamin |
| 2 | Bhumi dan tambahan tangan | **A: Dimatikan** | `handSizeBonus` = ✖ untuk Bhumi; inspektor memberi teks penjelasan |
| 3 | Masa antrian | **A: 2 babak yang menghasilkan tangan** | `expiresAtPhaseIdx` = 2 babak (sudah di §4) |
| 4 | Error Log | **Ganti:** babak berikutnya hanya 1 kartu muncul, Pemahaman kartu itu ditingkatkan | Lihat §11.1 |
| 5 | Judgment of Learning | **B: 1 Cari Ide Lain gratis** | Tanpa `HandPickModal`; `peekExtra` dihapus dari data model, diganti `freeRerolls +1` (sama dengan Nature Break) |

### 11.1 Error Log = "Fokus Satu Kesalahan"

Data model `pendingHandMods` (tambahan): `focusCap?: 1`, `understandingMult?: number`, `forceStudyCard?: boolean`.

**Perilaku di babak berikutnya:**
1. `capRestriction = 1` pada rumus §5 (menang atas `bonusKartu`, setara Drafting Fatigue/Hydroxide). Jika bersamaan dengan Exercise Snack, `+1` tetap dikonsumsi tetapi tidak berefek (cap menang).
2. Tahap 5 pipeline: 1 slot dijamin kartu belajar (Pemahaman > 0) dari Laci/buangan (`forceStudyCard`). Tanpa ini pemain bisa dapat kartu istirahat-only dan bonus terbuang.
3. Pemahaman kartu yang dimainkan di babak itu ×1,5 (diterapkan di `calculateTechniqueEffect` lewat `bonusUnderstandingMult`, urutan setelah buff lain, tetap di bawah batas keras Pemahaman 22 per kartu).
4. Cari Ide Lain: ukuran tetap 1; kartu ditarik ulang; bonus ×1,5 **menempel di babak**, bukan di kartu.
5. Jika pemain memilih Istirahat atau tidak memainkan kartu belajar, bonus hangus (konsumsi di akhir babak).

**Matriks (tambahan baris):**

| Konteks | `focusCap` / ×1,5 |
|---|---|
| Normal | ✅ |
| Studio Charrette | ✖ (tangan 5 tetap) |
| Studio Hangover | ✅ |
| Court · Code Blue · Pia Malam 0 | ⏳ ditunda (maks 2 babak) lalu hangus |
| Drafting Fatigue / Hydroxide (cap 2) | ✅ cap menjadi 1 (lebih ketat) |
| Pia Ziegler-Natta (4) | ✅ cap 1 |
| Bhumi | ✅ cap 1; Adapt (`TEK_36`) tetap boleh muncul (invarian tidak dilanggar, ukuran dasar tetap 1 + Adapt) |
| Nirmala / Fabian (Pagi 2 / 4) | ✅ cap 1 |
| **Rendra (hari biasa)** | ⚠ **cap 2, bukan 1** (asumsi saya; lihat catatan) |
| Tutorial | ✖ |

> **Asumsi yang perlu dikonfirmasi:** untuk Rendra, tangan 1 kartu + penyamaran Devil (keputusan 1A) bisa memaksa pemain memainkan kartu yang ternyata Devil tanpa alternatif. Maka saya set cap 2 untuk Rendra. Kalau kamu mau semua karakter sama (cap 1), cukup bilang.

### 11.2 Efek ke Rencana

- `plan_kartu_v2.md` Slice 0 ditambah: ekstraksi `drawPhaseHand`/`rerollHandAction` ke `engine/handPipeline.ts` (R6), perbaikan R1–R5, `HAND_SIZE_CAP = 5`.
- Slice 1: TEK_46 pindah ke Slice 1 (tanpa pop-up); TEK_48 turun ke efek ringan (tanpa modal), jadi Slice 2 hanya 4 kartu pop-up (TEK_47, 49, 55, 57) + bagian kalibrasi TEK_48.
- Glosarium baru (butuh izin): `pendingHandMods`, `reservedHandCards`, `longTermMemoryPile`, `HandLockReason`, `HAND_SIZE_CAP`, `resolvePhaseHand`, `isNonCyclingCard`.
