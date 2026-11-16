# SPEC — Kartu Teknik V2 (20 kartu baru + mekanik Pull / Discard / Exhaust variatif)

> Status: **DRAFT untuk persetujuan**. Angka efek sengaja belum diisi (Hukum #1: sumber kebenaran = Google Sheets). Yang dikunci di sini: ID, kategori, mekanik, dasar teori.
> Arsitektur: Vertical Slice di `engine/` (murni, seeded RNG) → `store/` → `components/`.

## 0. Kondisi Kode Saat Ini (hasil audit)

| Area | Fakta | Lokasi |
|---|---|---|
| Exhaust | Hanya **1 kartu** (`TEK_24`) dan **hardcoded** | `engine/deck.ts` → `resolveCardPlayed` |
| Pull | Hanya `drawHand`/`drawCards`, urut acak, filter fase | `engine/deck.ts` |
| Discard | Hanya "buang tangan saat Cari Ide Lain" | `rerollHand` |
| Pop-up khusus | Rasheed (`checkRasheedAiCrash`), Pia (`PiaReagentModal`), Rendra (`rollDevilEffect`, `CourtModal`) | `engine/expertMechanics.ts`, `components/` |
| Store | `exhaustPile: TechniqueId[]` sudah ada; **belum ada** efek tertunda / penanda kartu | `data/types.ts` |

Kesimpulan: kartu reguler hampir hanya mengubah 5 angka (`understanding, progress, energy, joy, stress`) + `specialEffect` teks. Kartu V2 harus memakai **mesin efek data-driven** supaya tidak ada `if (id === 'TEK_xx')` baru di engine.

## 1. Prinsip Desain (berbasis sains)

1. **Edukasi dulu.** Setiap kartu mengajarkan teknik belajar yang punya bukti empiris. Rarity *efek* mengikuti kekuatan bukti (Dunlosky et al., 2013: *practice testing* & *distributed practice* = utilitas tinggi; *elaborative interrogation* = sedang).
2. **Tidak ada "kartu bohong".** Kartu yang bukti ilmiahnya lemah (mis. *learning styles*, hidrasi sebagai booster nilai) **tidak dibuat**.
3. **Mekanik meniru mekanisme psikologisnya** (contoh: tidur = efek tertunda, bukan instan).
4. **Seeded RNG saja** (`createRng`) untuk semua acak gameplay (Hukum #9).
5. **Bahasa awam**: pop-up tidak menampilkan rumus; nama kartu tetap bahasa Inggris (aturan glossary §7.8).

## 2. Taksonomi Mekanik Baru (mesin efek)

Kartu mendeklarasikan `effects: CardEffect[]` di data; engine hanya menafsirkan.

### 2.1 PULL (Tarik) — 4 jenis

| Kode | Perilaku | Dasar teori |
|---|---|---|
| `pullTutor` | Cari 1 kartu dari **Laci (drawPile)** berdasarkan `category` → ke tangan | *Help-seeking* (Karabenick & Knapp, 1991): bantuan terarah |
| `pullEcho` | Ambil 1 kartu dari **discardPile** kembali ke tangan | *Spacing & re-study* (Cepeda et al., 2006) |
| `pullPeek` | Intip N kartu teratas, pilih 1 (sisanya kembali ke dasar) | *Judgments of Learning / monitoring-control* (Nelson & Narens, 1990) |
| `pullExtra` | `handSize` +1 untuk fase ini | Olahraga akut menaikkan fungsi eksekutif (Chang et al., 2012, meta-analisis) |

### 2.2 DISCARD (Buang) — 3 jenis

| Kode | Perilaku | Dasar teori |
|---|---|---|
| `discardForGain` | Buang 1 kartu tangan (pilihan pemain) → bonus Pemahaman; makin rendah pemahaman matkul target, makin besar | *Error-based learning* (Metcalfe, 2017); *desirable difficulty* (Bjork & Bjork, 2011) |
| `discardAllRedraw` | Buang seluruh tangan + tarik ulang **gratis** (tanpa kuota Cari Ide Lain) | *Attention Restoration Theory* (Kaplan, 1995; Berman et al., 2008) |
| `discardCondition` | Buang 1 `condition` Debuff | *Self-compassion* mengurangi spiral stres-prokrastinasi (Neff, 2003; Sirois, 2014; Wohl et al., 2010) |

### 2.3 EXHAUST (Hangus) — 3 jenis (menggantikan hardcode `TEK_24`)

| Kode | Perilaku | Dasar teori |
|---|---|---|
| `exhaustPermanent` | Hilang sampai akhir semester (versi umum dari `TEK_24`) | *Deliberate practice* butuh sumber daya langka (Ericsson et al., 1993) |
| `exhaustUntilChapter` | Masuk **Memori Jangka Panjang**; kembali ke discard saat `STATE_CHAPTER_TRANSITION` dengan bonus | Konsolidasi memori jangka panjang (Diekelmann & Born, 2010) |
| `exhaustReturnNextCycle` | Kembali ke discard di awal cycle berikutnya | *Distributed practice* (Cepeda et al., 2006) |

### 2.4 EFEK TERTUNDA (Delayed)

`delayedEffect { dueAtPhase | dueAtCycle, payload, multiplier }` disimpan di store sebagai `pendingEffects` (field baru → naikkan `version` persist + `migrate`).
Dasar: tidur setelah belajar meningkatkan retensi (Walker & Stickgold, 2006; Mednick et al., 2003 untuk tidur siang).

### 2.5 POP-UP (gaya Rasheed/Pia)

Satu komponen generik `TechniqueChoiceModal` (bukan 4 modal baru — YAGNI) menerima `prompt`, `options[]`, hasilnya dihitung `engine/`.

| Kode | Perilaku | Dasar teori |
|---|---|---|
| `popupCalibration` | Pemain menebak: *"Yakin"/"Ragu"* sebelum cek. Dibandingkan dengan Pemahaman nyata matkul; **tebakan akurat = bonus**, sok yakin = bonus kecil + pelajaran | Kalibrasi metakognisi; *overconfidence* (Dunning & Kruger, 1999; Koriat et al., 2004) |
| `popupIfThen` | Pilih 1 dari 3 "kalau-maka" (pemicu: bangun tidur / habis kuliah / sebelum makan) → bonus Progres terkunci di fase pemicu | *Implementation intentions* (Gollwitzer & Sheeran, 2006, d≈0,65) |
| `popupWhy` | Pilih 1 dari 3 pertanyaan "mengapa" untuk matkul target | *Elaborative interrogation* (Dunlosky et al., 2013) |
| `popupDifficulty` | Pilih tingkat soal Mudah/Sedang/Sulit → risiko/hasil berbeda (lanjut ke RNG) | *Desirable difficulties* (Bjork, 1994) |

### 2.6 RANDOMIZER (gaya Rendra, deterministik)

| Kode | Perilaku | Dasar teori |
|---|---|---|
| `rollRetrieval` | Lulus/gagal "tes mandiri": peluang naik bersama Pemahaman. **Gagal tetap dapat bonus kecil** (*hypercorrection*) | *Testing effect* (Roediger & Karpicke, 2006); *hypercorrection* (Butterfield & Metcalfe, 2001) |
| `rollInsight` | Peluang "ide muncul" lebih besar jika **aksi sebelumnya Istirahat** | *Incubation effect* (Sio & Ormerod, 2009, meta-analisis); suasana positif memperluas kognisi (Fredrickson, 2001) |

### 2.7 COMBO & SYARAT

`requires { previousAction: 'Study'|'Rest', category, differentCourse }` — memakai `checkIsPreviousActionStudy` yang sudah ada di `engine/technique.ts`.
Dasar: *protégé effect* (Fiorella & Mayer, 2013; Chase et al., 2009), *interleaving* (Rohrer & Taylor, 2007).

## 3. Daftar 20 Kartu Baru (`TEK_39`–`TEK_58`)

Kolom "Kategori" = field baru `category` di sheet (kunci filter `pullTutor`).

| ID | Nama kartu | Kategori | Mekanik | Syarat waktu | Dasar |
|---|---|---|---|---|---|
| TEK_39 | Sleep Consolidation | Tidur | `delayedEffect` + `exhaustUntilChapter` | Malam | Walker & Stickgold 2006; Diekelmann & Born 2010 |
| TEK_40 | Power Nap (NSDR) | Tidur | efek instan Energi + `delayedEffect` ringan | Siang | Mednick et al. 2003 |
| TEK_41 | Exercise Snack | Tubuh | `pullExtra` | Bebas | Chang et al. 2012 |
| TEK_42 | Nature Break | Tubuh | `discardAllRedraw` | Bebas | Berman, Jonides & Kaplan 2008 |
| TEK_43 | Peer Teaching | Sosial | combo: aksi sebelumnya Belajar | Bebas | Fiorella & Mayer 2013 |
| TEK_44 | Study Group | Belajar Bersama & Bantuan | Taruhan: +10 Progres & +6 Pemahaman + splash (+6P/+4U) atau Ngobrol Saja (25%/40%) | Bebas | Kyndt et al. 2013 (meta) |
| TEK_45 | Office Hours | Sosial | `pullTutor` | Siang | Karabenick & Knapp 1991 |
| TEK_46 | Error Log | Metakognisi | `discardForGain` | Bebas | Metcalfe 2017; Bjork & Bjork 2011 |
| TEK_47 | Practice Test | Metakognisi | `popupDifficulty` → `rollRetrieval` | Bebas | Roediger & Karpicke 2006 |
| TEK_48 | Judgment of Learning | Metakognisi | `popupCalibration` + `pullPeek` | Bebas | Nelson & Narens 1990; Koriat 2004 |
| TEK_49 | If-Then Plan | Perencanaan | `popupIfThen` + `delayedEffect` | Pagi | Gollwitzer & Sheeran 2006 |
| TEK_50 | Environment Design | Lingkungan | memasang `condition` (Buff) 3 fase | Bebas | Wood & Neal 2007 (pemicu konteks) |
| TEK_51 | Cornell Notes | Membaca/Menulis | efek seimbang + `pullEcho` ringan | Bebas | Kiewra 1985; Kobayashi 2006 (meta, *note-taking*) |
| TEK_52 | Freewriting Sprint | Membaca/Menulis | Progres tinggi, stres turun | Bebas | Boice 1990; Elbow 1973 |
| TEK_53 | Self-Compassion Break | Psikologis | `discardCondition` (Debuff), 1× per Bab | Bebas | Neff 2003; Sirois 2014; Wohl et al. 2010 |
| TEK_54 | Spaced Echo | Memori | `pullEcho` + `exhaustReturnNextCycle` | Bebas | Cepeda et al. 2006 |
| TEK_55 | Desirable Difficulty | Memori | `popupDifficulty` + risiko/imbalan | Bebas | Bjork 1994 |
| TEK_56 | Incubation Walk | Kreativitas | `rollInsight` (butuh Istirahat sebelumnya) | Sore | Sio & Ormerod 2009 |
| TEK_57 | Elaborative Interrogation | Memori | `popupWhy` | Bebas | Dunlosky et al. 2013 |
| TEK_58 | Deliberate Practice | Keahlian | `exhaustPermanent`, syarat Pemahaman ≥ ambang & ada umpan balik | Bebas | Ericsson, Krampe & Tesch-Römer 1993 |

**Distribusi rarity (usulan, dari bukti → kekuatan; muncul-nya mengikuti `rarity` sheet):**
Tinggi: 41, 42, 52 · Sedang: 40, 45, 46, 51, 57 · Rendah: 43, 44, 47, 48, 49, 50, 53, 54, 55, 56 · Sangat Rendah (Paripurna): 39, 58.
> Catatan: tidak semua Paripurna harus eksklusif karakter; `EXCLUSIVE_TECHNIQUE_IDS` tidak diubah.

## 4. Kontrak Data (usulan)

```ts
// data/types.ts — tambahan (union literal, bukan enum)
type TechniqueCategory =
  'Tidur'|'Tubuh'|'Sosial'|'Metakognisi'|'Perencanaan'|'Lingkungan'
  |'Membaca/Menulis'|'Psikologis'|'Memori'|'Kreativitas'|'Keahlian'

type CardEffect =
  | { kind: 'pullTutor'; category: TechniqueCategory }
  | { kind: 'pullEcho' } | { kind: 'pullPeek'; count: number } | { kind: 'pullExtra'; amount: number }
  | { kind: 'discardForGain' } | { kind: 'discardAllRedraw' } | { kind: 'discardCondition' }
  | { kind: 'exhaust'; mode: 'permanent' | 'untilChapter' | 'nextCycle' }
  | { kind: 'delayed'; dueIn: 'nextPhase' | 'nextCycle'; multiplier: number }
  | { kind: 'popup'; type: 'calibration'|'ifThen'|'why'|'difficulty' }
  | { kind: 'roll'; type: 'retrieval'|'insight' }

// ActiveRunState — tambahan
pendingEffects: PendingEffect[]
longTermMemoryPile: TechniqueId[]   // exhaustUntilChapter
```

`teknik.json` bertambah kolom `category` dan `effects` hasil `sync-sheet.ts` (JSON tidak diedit manual).

## 5. Batas & Risiko (pre-mortem)

| Risiko | Mitigasi |
|---|---|
| Efek bocor ke banyak `if (TEK_xx)` | `effects[]` generik; refactor `resolveCardPlayed` agar data-driven; `TEK_24` dimigrasi ke `exhaust: permanent` |
| `gameTurn.ts` / `expertActionsHelper.ts` membengkak (>1.000 baris) | Letakkan interpreter di file baru `engine/cardEffects.ts` (tanggung jawab berbeda) |
| Save lama rusak | Naikkan `version` persist + `migrate` (`pendingEffects: []`, `longTermMemoryPile: []`) |
| Run tidak deterministik | Semua roll lewat `createRng`; uji ulang seed yang sama |
| Pemain non-gamer bingung pop-up | Teks "kamu lagi ngapain secara belajar" + 1 kalimat dasar ilmiah di inspektor kartu |
| Ledakan balancing | Jalankan ulang `simulation.test.ts` dan `technique_balancing.test.ts` |
| Pemain menumpuk kartu Paripurna | `exhaust` + kuota "1× per Bab" sebagai rem |
| Tabrakan Expert (Rasheed/Rendra/Pia, exhaust-nya sendiri) | Cek `isRasheedEventImmune` & kartu eksklusif; V2 masuk ke pool reguler saja |

## 6. Di Luar Lingkup (Out of Scope)

- Mengubah kartu `TEK_01`–`TEK_38` (kecuali migrasi `TEK_24`).
- Ilustrasi kartu (aset disediakan terpisah; wajib ikut commit).
- Dependency baru.

## 7. Pertanyaan Terbuka (butuh keputusan user)

1. Kategori (`category`) baru ditampilkan ke pemain atau cuma internal?
2. `TEK_58` mensyaratkan Pemahaman ≥ ambang — berapa angkanya (dari Sheet)?
3. Mau semua 20 sekaligus atau rilis bertahap (Slice 1–4 di `tasks/plan_kartu_v2.md`)?
4. Mau pop-up "Judgment of Learning" benar-benar menampilkan angka Pemahaman, atau disamarkan supaya latihan kalibrasi nyata?

## 8. Referensi

- Bjork, R. A. (1994). Memory and metamemory considerations in the training of human beings.
- Bjork, E. L., & Bjork, R. A. (2011). Making things hard on yourself, but in a good way.
- Berman, M. G., Jonides, J., & Kaplan, S. (2008). The cognitive benefits of interacting with nature. *Psychological Science*.
- Butterfield, B., & Metcalfe, J. (2001). Errors committed with high confidence are hypercorrected. *JEP:LMC*.
- Cepeda, N. J. et al. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin*.
- Chang, Y. K. et al. (2012). The effects of acute exercise on cognitive performance: a meta-analysis. *Brain Research*.
- Diekelmann, S., & Born, J. (2010). The memory function of sleep. *Nature Reviews Neuroscience*.
- Dunlosky, J. et al. (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*.
- Dunning, D., & Kruger, J. (1999). Unskilled and unaware of it. *JPSP*.
- Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice. *Psychological Review*.
- Fiorella, L., & Mayer, R. E. (2013). The relative benefits of learning by teaching and teaching expectancy. *Contemporary Educational Psychology*.
- Fredrickson, B. L. (2001). The role of positive emotions in positive psychology. *American Psychologist*.
- Gollwitzer, P. M., & Sheeran, P. (2006). Implementation intentions and goal achievement: a meta-analysis. *Advances in Experimental Social Psychology*.
- Karabenick, S. A., & Knapp, J. R. (1991). Relationship of academic help seeking to the use of learning strategies. *JEP*.
- Koriat, A., Bjork, R. A. et al. (2004). Predicting one's own forgetting. *JEP:General*.
- Kyndt, E. et al. (2013). A meta-analysis of the effects of face-to-face cooperative learning. *Educational Research Review*.
- Mednick, S. et al. (2003). Sleep-dependent learning: a nap is as good as a night. *Nature Neuroscience*.
- Metcalfe, J. (2017). Learning from errors. *Annual Review of Psychology*.
- Neff, K. D. (2003). Self-compassion. *Self and Identity*.
- Nelson, T. O., & Narens, L. (1990). Metamemory: a theoretical framework. *Psychology of Learning and Motivation*.
- Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning. *Psychological Science*.
- Rohrer, D., & Taylor, K. (2007). The shuffling of mathematics problems improves learning. *Instructional Science*.
- Sio, U. N., & Ormerod, T. C. (2009). Does incubation enhance problem solving? A meta-analytic review. *Psychological Bulletin*.
- Sirois, F. M. (2014). Procrastination and stress: exploring the role of self-compassion. *Self and Identity*.
- Walker, M. P., & Stickgold, R. (2006). Sleep, memory, and plasticity. *Annual Review of Psychology*.
- Wohl, M. J. A., Pychyl, T. A., & Bennett, S. H. (2010). I forgive myself, now I can study. *Personality and Individual Differences*.
- Wood, W., & Neal, D. T. (2007). A new look at habits and the habit-goal interface. *Psychological Review*.
- Kobayashi, K. (2006). Combined effects of note-taking/-reviewing on learning. *Educational Psychology*.

## 9. Keputusan & Koreksi (setelah audit kategori yang sudah ada)

### 9.1 Kategori sudah ada → pakai ulang, jangan buat sistem baru
Audit: kategori kartu **sudah ada** di `game/src/data/teknik_realita.json` (field `category`), dan **sudah ditampilkan ke pemain** lewat `DeckViewerModal.tsx` dan `TechniqueCatalogView.tsx`. Jadi rancangan `TechniqueCategory` 11 nilai di §4 **dibatalkan**.

| Kategori lama | Kartu lama (33 dari 38) |
|---|---|
| Manajemen Waktu | TEK_01, 12, 25, 28, 33, 34 |
| Strategi Eksekusi & Fokus | TEK_02, 05, 07, 09, 10, 11, 14, 27, 29, 30, 32, 35 |
| Regulasi Diri & Psikologi | TEK_03, 04, 06, 08, 13, 26, 31 |
| Metode Belajar Kognitif | TEK_15–22 |
| *(tanpa kategori)* | TEK_23, 24, 36, 37, 38 = kartu eksklusif/karakter, sengaja dibiarkan |

**Kartu lama tidak perlu diubah.** Yang ditambah: 3 kategori baru, dan 20 kartu V2 dipetakan ke 7 kategori total.

| Kategori | Kartu V2 |
|---|---|
| Strategi Eksekusi & Fokus (lama) | TEK_49, 50, 52 |
| Regulasi Diri & Psikologi (lama) | TEK_53 |
| Metode Belajar Kognitif (lama) | TEK_51, 54, 55, 57, 58 |
| **Kesehatan & Pemulihan** (baru) | TEK_39, 40, 41, 42, 56 |
| **Belajar Bersama & Bantuan** (baru) | TEK_43, 44, 45 |
| **Metakognisi & Refleksi** (baru) | TEK_46, 47, 48 |

Dampak:
- Kolom `category` **tidak ditambahkan ke `teknik.json`**; tetap di `teknik_realita.json`. Kartu V2 butuh baris baru di sana, dengan field yang sudah ada (`creator`, `originYear`, `sourceBookOrPaper`, `realDefinition`, `cognitiveMechanism`, `practicalApplication`, `gameplayContext`). Daftar rujukan §8 dipakai untuk `sourceBookOrPaper`.
- `pullTutor` (Office Hours TEK_45) memakai nama kategori ini: ambil kartu dari **Metode Belajar Kognitif** atau **Metakognisi & Refleksi**.
- Nama kategori baru perlu masuk glossary dan filter UI di `DeckViewerModal`/`TechniqueCatalogView` (cek bahwa filter membaca daftar dari data, bukan hardcode).

### 9.2 Jaring Pengaman: dipakai
Setelah 2 kartu Taruhan gagal berturut-turut, acakan ke-3 dijamin berhasil (`riskFailStreak`).

### 9.3 Ambang TEK_58 (Deliberate Practice)
Syarat = Pemahaman matkul yang dituju minimal **60%** (keputusan user; diubah di Sheet bila perlu). Penjelasan sederhananya ada di balasan chat; angka final dicek lewat simulasi.

### 9.4 Aset gambar
Disiapkan user. Prompt gambar dibuat **setelah plan matang** (permintaan user).
