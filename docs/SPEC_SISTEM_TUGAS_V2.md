# SPEC: Sistem Tugas & Mata Kuliah V2 — Jadwal-In!

## Metadata

| Field | Value |
|---|---|
| Versi | 2.1.0 (Final Locked) |
| Tanggal | 2026-11-16 |
| Status | FINAL SPEC — Disetujui & Terkunci (Single Source of Truth) |
| Scope | Semua karakter, Sistem Tugas Wajib & Opsional Universal, serta Fase Penutup Pasca-Tugas |
| Berlaku Sejak | Implementasi engine V2 |
| Dokumen Terkait | `SPEC_KARAKTER_*.md`, `02-naming-glossary.md`, `01-architecture.md`, `05-i18n-l10n-protocol.md` |

---

## Latar Belakang & Motivasi Perubahan

Sistem tugas V1 memiliki beberapa kelemahan desain yang menghambat pengalaman bermain dan kedalaman strategi:

1. **Tugas wajib mengantre slot meja**: Pemain bisa "meblokir" kemunculan tugas penting hanya dengan tidak menyelesaikan tugas kecil. Ini menciptakan frustasi, bukan keputusan strategis.
2. **Tugas opsional karakter terlalu pasif**: Tugas opsional lama tidak memberikan insentif yang cukup bermakna dan tidak membedakan pilihan pemain secara signifikan.
3. **Mata kuliah "pasif" ambigu**: Tidak ada aturan tegas kapan sebuah mata kuliah memiliki perkuliahan vs tidak, mengakibatkan inkonsistensi data antar karakter.
4. **Tidak ada fase transisi akhir game**: Pemain yang menyelesaikan tugas wajib lebih awal tidak memiliki hal berarti untuk dilakukan — game terasa "kosong" menjelang akhir.

V2 memperbaiki semua hal ini dengan sistem yang lebih jelas, lebih bermakna secara psikologis (tema intervensi prokrastinasi), dan lebih adil bagi pemain dengan gaya bermain berbeda.

---

## Scope

Perubahan ini memengaruhi:
- **Engine**: `src/engine/tasks.ts` (baru), `src/engine/gameTurn.ts`, `src/engine/cardEffects.ts`, fungsi grade/IPK
- **Store**: `src/store/useGameStore.ts` — field `ActiveRunState`, `TaskState`
- **Data**: `src/data/tugas_karakter.json`, `src/data/types.ts`
- **Components**: UI pop-up tugas opsional baru, notifikasi Fase Penutup
- **Semua 15 karakter**: data tugas wajib perlu diaudit ulang sesuai aturan baru mata kuliah ↔ perkuliahan

**Tidak memengaruhi**: Stack teknologi, sistem kartu teknik inti (kecuali modifier Fase Penutup), sistem ending, sistem kondisi/buff/debuff yang sudah ada.

---

## 1. Sistem Tugas Wajib — Perubahan

### 1.1 Aturan Mata Kuliah ↔ Tugas

Aturan ini berlaku untuk **semua 15 karakter** dan menggantikan aturan lama yang ambigu:

| Kondisi Mata Kuliah | Perkuliahan? | Tugas Wajib? |
|---|---|---|
| Matkul aktif dengan tugas | ✅ Ada | ✅ Ada (minimal 1) |
| Matkul pasif (nilai derivatif) | ❌ Tidak ada | ❌ Tidak ada |

**Definisi Matkul Pasif**: Mata kuliah yang nilainya (grade) dihitung sebagai rata-rata dari nilai mata kuliah lain yang aktif pada karakter tersebut. Matkul pasif tidak memiliki sesi perkuliahan dan tidak memiliki tugas wajib. Contoh: "Seminar Proposal" bisa menjadi matkul pasif yang nilainya mencerminkan performa akademik keseluruhan.

**Aturan minimal**: Setiap karakter WAJIB memiliki minimal 1 mata kuliah aktif (ada perkuliahan + ada tugas wajib).

**Dampak ke data**: File `src/data/tugas_karakter.json` perlu diaudit — setiap entri tugas wajib harus memiliki field `courseId` yang menunjuk ke mata kuliah aktif. Mata kuliah yang tidak ada di daftar tugas wajib karakter tersebut dianggap matkul pasif.

**Kalkulasi nilai matkul pasif**:
```ts
// Di engine/grade.ts atau fungsi evaluateCourseGradesAndGpa yang ada
// Nilai matkul pasif = rata-rata grade poin dari matkul aktif karakter
function calcPassiveCourseGrade(activeGrades: Record<CourseName, Grade>): Grade {
  // Hitung rata-rata grade poin dari semua matkul aktif
  // Kemudian konversi kembali ke grade huruf terdekat
}
```

---

### 1.2 Sistem Window Kemunculan Tugas Wajib

**Perubahan utama**: Tugas wajib tidak lagi mengantre slot meja kosong. Mereka memiliki **window kemunculan** yang didefinisikan dalam siklus + fase, dan di-roll setiap babak dalam window tersebut.

#### Struktur Window Kemunculan

```ts
type TaskAppearanceWindow = {
  /** Siklus pertama tugas bisa muncul (inklusif) */
  startCycle: number          // misal: 2
  /** Siklus terakhir tugas DIJAMIN muncul jika belum muncul (inklusif) */
  endCycle: number            // misal: 4
  /** Fase pada siklus endCycle di mana tugas PASTI muncul jika belum */
  endPhase: Phase             // misal: 'Malam'
  /** Peluang muncul per babak saat dalam window (0.0–1.0) */
  appearChance: number        // misal: 0.35
}
```

#### Algoritma Roll Kemunculan

Setiap babak di dalam window, engine melakukan roll:

```ts
function rollMandatoryTaskAppearance(
  task: MandatoryTaskData,
  currentCycle: number,
  currentPhase: Phase,
  rng: SeededRng
): boolean {
  const { startCycle, endCycle, endPhase, appearChance } = task.appearanceWindow

  // Belum dalam window
  if (currentCycle < startCycle) return false

  // Sudah melewati ujung window (seharusnya sudah muncul)
  if (currentCycle > endCycle) return false

  // Cek apakah ini babak jaminan (ujung window)
  const isGuaranteedBeat =
    currentCycle === endCycle &&
    PHASES.indexOf(currentPhase) >= PHASES.indexOf(endPhase)

  if (isGuaranteedBeat) return true

  // Roll normal dalam window
  return rng.next() < appearChance
}
```

**Perilaku saat tugas muncul paksa (guaranteed)**:
- Tugas langsung ditambahkan ke `activeTasks` meskipun meja sudah penuh
- Meja tidak memiliki batas slot keras di V2 — tugas bisa menumpuk
- UI menampilkan tugas yang menumpuk dalam daftar scrollable di `PinnedTasksDocket`
- Notifikasi float badge muncul: `⚠️ [Nama Tugas] harus segera dikerjakan!`

**Tugas yang menumpuk**: Semua tugas wajib yang belum dikerjakan tetap aktif secara bersamaan. `mentalBurden` dihitung dari total semua tugas aktif (`calcMentalBurden` sudah menangani array — pastikan memperhitungkan semua entri aktif).

---

### 1.3 Penghapusan Tugas Opsional Karakter Lama

Sistem tugas opsional karakter lama (yang sebelumnya terikat per karakter dan mengantre di slot meja) **dihapus sepenuhnya** di V2.

**Data yang perlu dihapus/dimigrasi**:
- Field `optionalTasks` di `tugas_karakter.json` → hapus
- Referensi ke optional task lama di engine → hapus atau redirect ke sistem tugas opsional baru (Bagian 2)
- State `optionalTaskIds` di store jika ada → migrasi ke `optionalTasks` baru (lihat Bagian 2.5)

**Catatan**: Tugas opsional baru (Organisasi, Penelitian, Perlombaan) bersifat universal — tidak terikat per karakter. Mereka muncul secara global berdasarkan siklus dan kondisi run, bukan dari pool data karakter.

---

### 1.4 State Fields yang Berubah

Perubahan pada `ActiveRunState` di `useGameStore.ts`:

```ts
// LAMA (dihapus):
// optionalTaskIds?: TaskId[]  // tugas opsional karakter — dihapus

// BARU / DIUBAH pada setiap entri TaskState:
type TaskState = {
  taskId: TaskId
  status: TaskStatus           // 'ACTIVE' | 'COMPLETED' | 'DROPPED'
  progress: number
  understanding: number        // sudah ada, tetap dipakai
  courseId: CourseName         // BARU: mata kuliah yang terkait tugas ini

  // BARU: tracking window kemunculan
  hasAppeared: boolean         // apakah tugas sudah muncul di meja pemain
  appearedAtCycle?: number     // siklus saat tugas pertama muncul
  appearedAtPhase?: Phase      // fase saat tugas pertama muncul
}
```

Tambahan di root `ActiveRunState`:

```ts
type ActiveRunState = {
  // ... field yang sudah ada ...

  // BARU: array tugas wajib yang sudah muncul dan aktif
  activeMandatoryTasks: TaskState[]

  // BARU: tugas wajib yang belum memasuki window kemunculan
  pendingMandatoryTasks: TaskId[]

  // BARU: flag apakah semua tugas wajib sudah selesai
  allMandatoryTasksCompleted: boolean

  // BARU: tracking tugas opsional aktif (lihat Bagian 2.5)
  activeOptionalTasks: OptionalTaskState[]

  // BARU: status Fase Penutup (lihat Bagian 3.4)
  endgamePhase: EndgamePhaseState | null
}
```

---

### 1.5 Engine Functions yang Perlu Dibuat/Diubah

**Fungsi baru di `src/engine/tasks.ts`** (file baru, pisahkan dari `gameTurn.ts`):

```ts
// Roll apakah tugas wajib muncul di babak ini
rollMandatoryTaskAppearance(task, currentCycle, currentPhase, rng): boolean

// Proses semua pending tasks untuk babak ini — returns tasks yang baru muncul
processMandatoryTaskRolls(
  pendingTasks: TaskId[],
  allTaskData: MandatoryTaskData[],
  currentCycle: number,
  currentPhase: Phase,
  rng: SeededRng
): { newlyAppeared: TaskId[]; stillPending: TaskId[] }

// Cek apakah semua tugas wajib karakter sudah selesai
checkAllMandatoryTasksCompleted(activeTasks: TaskState[]): boolean

// Hitung nilai matkul pasif dari rata-rata matkul aktif
calcPassiveCourseGrade(activeGrades: Record<CourseName, Grade>): Grade

// Hitung beban mental — pastikan memperhitungkan SEMUA tugas aktif yang menumpuk
calcMentalBurden(activeTasks: TaskState[]): number  // sudah ada, verifikasi looping semua entri
```

**Fungsi yang diubah**:
- `getNextEligibleArrivalTask` → **dihapus atau direname** menjadi `getGuaranteedArrivalTasks` yang hanya menangani kasus ujung window
- `evaluateCourseGradesAndGpa` → tambahkan logika kalkulasi matkul pasif

---

## 2. Sistem Tugas Opsional Baru

Tugas opsional baru bersifat **universal** (tidak terikat karakter tertentu), muncul kapan saja selama run, dan pemain bisa **menolaknya**. Fokusnya adalah mendorong skor result dan IPK secara minor.

**Perbedaan fundamental dari tugas wajib**:
- Tidak memiliki window kemunculan deterministik — muncul berdasarkan trigger kondisi/siklus
- Pemain dapat menolak tanpa penalti IPK
- Gagal setelah diterima: hanya efek minor (tidak game over, tidak penalti IPK)
- Reward selesai lebih "mewah" tapi tidak kritis

---

### 2.1 Kategori Organisasi

**Deskripsi**: Tugas seputar kegiatan kemahasiswaan — membuat proposal, hadir rapat, menjadi panitia.

**Mekanik**:
- Hanya membutuhkan **Progres** (tidak ada target Pemahaman)
- Tidak berbagi progress dengan tugas lain

**Reward Selesai** (langsung diterima saat dikumpulkan):
```
Joy +2
Stres -2
```

> [!IMPORTANT]
> Reward ini bersifat **langsung dan tetap** — tidak bisa dilipatgandakan oleh efek kartu (multiplicative), tidak bisa dikurangi oleh kondisi debuff, dan tidak diproses melalui `applyTechnique`. Reward diaplikasikan langsung di fungsi `resolveOptionalTaskCompletion` tanpa melewati pipeline efek kartu normal.

**Contoh tugas**: "Buat Proposal Kegiatan", "Hadir Rapat BEM", "Jadi Panitia Seminar"

---

### 2.2 Kategori Penelitian

**Deskripsi**: Tugas seputar kegiatan riset ringan — survei, pengambilan data, observasi lapangan.

**Mekanik**:
- Hanya membutuhkan **Progres** (tidak ada target Pemahaman)
- Tidak berbagi progress dengan tugas lain

**Reward Selesai** (Splash Distribution):
```
Pemahaman +20  → dibagi ACAK dan TIDAK MERATA ke tugas wajib yang masih ACTIVE
Progres +15    → dibagi ACAK dan TIDAK MERATA ke tugas wajib yang masih ACTIVE
```

**Algoritma Splash**:
```ts
function splashResearchReward(
  activeMandatoryTasks: TaskState[],
  totalUnderstanding: number,  // 20
  totalProgress: number,        // 15
  rng: SeededRng
): Record<TaskId, { understanding: number; progress: number }> {
  // Filter hanya tugas ACTIVE
  // Buat weight acak per tugas (tidak merata)
  // Distribusikan total sesuai weight, floor/ceil agar total tepat
  // Return map TaskId → delta yang akan diterapkan
}
```

> [!NOTE]
> Jika tidak ada tugas wajib yang masih ACTIVE saat reward diterima, splash tidak terjadi. Reward "hangus". Ini adalah trade-off yang disengaja — pemain yang sudah menyelesaikan semua tugas wajib tidak mendapat manfaat dari tugas Penelitian.

---

### 2.3 Kategori Perlombaan

**Deskripsi**: Tugas kompetisi akademik yang berjenjang. Pemain mulai dari tingkat universitas dan bisa naik tingkat hingga internasional.

**Mekanik**:
- Membutuhkan **Pemahaman** (pool Pemahaman eksklusif untuk lomba ini — tidak berbagi dengan matkul lain) DAN **Progres**
- Jenjang: Universitas → Kota → Provinsi → Nasional → Internasional
- Setelah selesai satu tingkat, pemain **bisa memilih** melanjutkan ke tingkat berikutnya atau berhenti
- Setiap tingkat memiliki target Pemahaman dan Progres yang lebih tinggi dari tingkat sebelumnya

**Reward Selesai per Tingkat** (saran — bukan nilai final):

| Tingkat | IPK Modifier (Additive) |
|---|---|
| Universitas | +0.03 |
| Kota | +0.05 |
| Provinsi | +0.07 |
| Nasional | +0.10 |
| Internasional | +0.15 |

> [!NOTE]
> **Formula IPK Boost — SARAN**: Gunakan modifier additive yang diterapkan **setelah** kalkulasi grade IPK normal (`calcGpa`). Modifier dijumlahkan dari semua tingkat yang diselesaikan, kemudian di-clamp ke batas IPK maksimum (4.00). Contoh: pemain menyelesaikan Universitas + Kota = +0.08 total modifier. IPK dihitung normal = 3.45, hasil akhir = min(3.45 + 0.08, 4.00) = 3.53.
>
> Nilai modifier di atas adalah **saran awal** dan perlu diuji playtest untuk balance. Simpan di `constants.ts` sebagai `COMPETITION_IPK_MODIFIERS` agar mudah dituning.

**Gagal Lomba**:
```
Stres +1 selama 2 babak ke depan (kondisi sementara, bukan debuff permanen)
```

Implementasi sebagai kondisi berdurasi:
```ts
type TemporaryStressCondition = {
  amount: number          // 1
  remainingPhases: number // 8 (2 babak × 4 fase)
}
```

**Pilihan lanjut tingkat**: Setelah selesai satu tingkat, pop-up muncul dengan pilihan:
- "Lanjut ke [Tingkat Berikutnya]" → buat `OptionalTaskState` baru untuk tingkat berikutnya
- "Berhenti di Sini" → tugas perlombaan dianggap selesai, reward sudah diterima

---

### 2.4 UI: Pop-up Tugas Opsional

Pop-up tugas opsional **berbeda** dari `TaskArrivalModal` tugas wajib:

**Perbedaan visual**:
- Background warna berbeda (saran: aksen warna buku catatan biru/hijau, bukan merah darurat)
- Tombol **"Terima"** dan **"Tolak"** keduanya menonjol (bukan hanya satu tombol)
- Label kategori (Organisasi / Penelitian / Perlombaan) terlihat jelas
- Preview reward yang akan didapat jika selesai

**Komponen baru**: `OptionalTaskArrivalModal.tsx` (pisah dari `TaskArrivalModal.tsx`)

**Saat ditolak**: tidak ada animasi penalti, hanya modal tertutup. Tidak ada float badge negatif.

**Saat diterima**: tugas masuk ke `activeOptionalTasks` di store. Float badge muncul: `📋 Tugas [Nama] diterima!`

---

### 2.5 State Fields Baru

```ts
type OptionalTaskCategory = 'Organisasi' | 'Penelitian' | 'Perlombaan'

type CompetitionTier = 'Universitas' | 'Kota' | 'Provinsi' | 'Nasional' | 'Internasional'

type OptionalTaskState = {
  id: string                        // generated UUID (kosmetik, boleh Math.random())
  category: OptionalTaskCategory
  name: string                      // nama display ramah pemain
  status: TaskStatus                // 'ACTIVE' | 'COMPLETED' | 'DROPPED'
  progress: number
  targetProgress: number

  // Hanya untuk Penelitian & Perlombaan
  understanding?: number
  targetUnderstanding?: number

  // Hanya untuk Perlombaan
  currentTier?: CompetitionTier
  completedTiers?: CompetitionTier[]
  ipaBoostAccumulated?: number      // total modifier IPK yang sudah terkumpul dari lomba ini

  // Hanya untuk kondisi stres gagal lomba
  failStressCondition?: TemporaryStressCondition | null
}

// Tambahan di ActiveRunState:
activeOptionalTasks: OptionalTaskState[]
pendingOptionalTaskPool: OptionalTaskDefinition[]  // pool tugas opsional yang belum muncul
```

---

## 3. Fase Penutup (End-Game System)

**Istilah internal**: "Fase Penutup" — tidak perlu ditampilkan di UI game. Di UI, cukup gunakan teks kontekstual seperti "Semua kewajiban selesai! Mau apa sekarang?".

---

### 3.1 Trigger & Notifikasi

**Trigger**: `allMandatoryTasksCompleted === true` DAN siklus belum mencapai 16 malam.

> [!IMPORTANT]
> Jika `allMandatoryTasksCompleted` menjadi `true` tepat di siklus 16 malam (babak terakhir), Fase Penutup tidak dipicu — game langsung menuju evaluasi akhir normal.

**Notifikasi**: Modal khusus muncul (bukan `GameplayModals` biasa):
- Judul: "Semua tugas wajib selesai! 🎓"
- Body: ringkasan tugas yang sudah diselesaikan, sisa siklus yang ada
- Pilihan: **[Selesaikan Sekarang]** atau **[Lanjutkan Bermain]**

Komponen: `EndgameChoiceModal.tsx`

---

### 3.2 Pilihan 1: Selesaikan Sekarang

Pemain memilih untuk mengakhiri run segera.

**Mekanik**:
```
Sisa babak dihitung: (siklus 16 malam) − (babak saat ini)
Bonus poin: sisa_babak × 850
Pemahaman bonus: sisa_babak × 2 poin Pemahaman → dibagikan ke matkul aktif ACAK (satu matkul per sisa babak)
Stres & Joy saat ini dianggap final untuk kalkulasi ending
```

**Implementasi**:
```ts
function resolveEarlyCompletion(
  currentState: ActiveRunState,
  currentCycle: number,
  currentPhase: Phase,
  rng: SeededRng
): EarlyCompletionResult {
  const remainingPhases = calcRemainingPhases(currentCycle, currentPhase)
  const bonusPoints = remainingPhases * 850
  const bonusUnderstanding = remainingPhases * 2
  // distribusikan bonusUnderstanding secara acak ke matkul aktif
  // panggil resolveEnding dengan state final
}
```

**Setelah resolusi**: langsung menuju `STATE_EVALUATION_IPK` → `STATE_RUN_COMPLETE` seperti biasa.

---

### 3.3 Pilihan 2: Fase Penutup

Pemain memilih untuk melanjutkan bermain hingga siklus 16 malam.

**Tugas yang muncul otomatis**: Untuk setiap mata kuliah aktif (yang memiliki perkuliahan), muncul tugas bernama:
```
"Lanjut Mempelajari [Nama Matkul]"
```

Tugas ini:
- Hanya membutuhkan **Poin Pemahaman** (tidak ada target Progres)
- Berdiri sendiri per matkul aktif
- Tidak memberikan **beban mental** (tidak masuk ke `calcMentalBurden`)
- Bisa diselesaikan sepanjang Fase Penutup
- Jika tidak diselesaikan saat game berakhir: tidak ada penalti

**Modifier Mekanik Fase Penutup** (diterapkan via `endgamePhase.isActive === true`):

| Mekanik | Modifier |
|---|---|
| Poin Progres untuk tugas "Lanjut Mempelajari" | Dihapus (0) |
| Poin Progres untuk tugas opsional aktif (misal Perlombaan) | Tetap normal |
| Poin Pemahaman yang diterima | Dipotong 30% (× 0.7) |
| Penggunaan Energi | Dipotong 50% (× 0.5) |
| Istirahat negatif | Tidak akan muncul |

> [!NOTE]
> Pemotongan Pemahaman 30% diterapkan setelah semua efek kartu dihitung — modifier ini adalah post-processing di `resolvePhaseHand` atau `applyTechnique`. Flag `endgamePhase.isActive` perlu dicek di sana.

**Pemotongan Energi**: Kartu yang mengonsumsi Energi hanya mengonsumsi 50% dari nilai normalnya (floor). Ini membuat Fase Penutup terasa lebih "santai" secara gameplay.

**Istirahat Negatif**: Saat `endgamePhase.isActive === true`, fungsi `applyRest` tidak boleh menghasilkan outcome negatif (Stres +, Joy −). Jika RNG menghasilkan outcome negatif, re-roll atau pilih outcome netral/positif terdekat.

**Akhir Fase Penutup**: Saat siklus 16 malam selesai, game melanjutkan ke evaluasi normal. Tugas "Lanjut Mempelajari" yang belum selesai tidak masuk ke IPK — nilainya tidak dihitung.

---

### 3.4 Dua Kartu Khusus *Life Quality* Fase Penutup (`TEK_59` & `TEK_60`)

Ketika pemain memilih **[Lanjutkan Bermain]** (masuk ke Fase Penutup), deck yang sudah dirakit pemain tetap dipertahankan dan langsung disuntikkan **2 kartu spesial *Life Quality*** (`CLOSING_PHASE_LIFE_QUALITY_CARDS = ['TEK_59', 'TEK_60'] as const`). Kedua kartu ini **hanya masuk ke deck jika pemain memilih Lanjut Main** dan bersifat **1x Pakai (*Exhaust* permanen)**.

| ID | Nama Kartu Kanonik | Waktu | Energi | Joy | Stres | Pemahaman | Progres | Mekanik & Efek Khusus (`specialEffect`) |
|---|---|---|---|---|---|---|---|---|
| `TEK_59` | **`Homecoming Break`** *(Pulang Kampung)* | `Bebas` | `+8` | `+5` | `-6` | `0` | `0` | **Lompatan Siklus Mudik (Skip Siklus)**:<br>• Langsung melompati (**skip**) **2 Siklus penuh (8 Babak)** ke depan (atau berhenti tepat di Siklus 16 Malam jika sisa semester $< 2$ siklus).<br>• **Bebas Penalti Absen**: Selama siklus mudik yang dilewati, pemain tidak terkena penalti bolos kuliah (`absenceCount` tidak bertambah).<br>• Memulihkan `+8 Energi`, `+5 Joy`, menurunkan `-6 Stres`, dan menghapus kondisi Beban Pikiran sementara (*Sleep Debt* / *Stres Tinggi* / *Task Freeze*).<br>• **1x Pakai (*Exhaust*)**: Kartu hangus permanen setelah digunakan. |
| `TEK_60` | **`Me Time`** *(Waktu Luang Pribadi)* | `Bebas` | `+4` | `+4` | `-4` | `0` | `0` | **Apresiasi Diri Tanpa Lompat Waktu**:<br>• Memulihkan `+4 Energi`, `+4 Joy`, dan meredakan `-4 Stres` dalam 1 babak normal tanpa melompati siklus (ideal dimainkan di sela-sela mengejar Pemahaman matkul atau menyelesaikan tugas Perlombaan/Organisasi).<br>• Menghapus 1 kondisi Beban Pikiran aktif dan memberikan `+1` kuota *Cari Ide Lain `[R]`*.<br>• **1x Pakai (*Exhaust*)**: Kartu hangus permanen setelah digunakan. |

**Deskripsi Kartu Fisik (`FigmaCardView` — Patuh Hukum #16, 1 Kalimat Bebas Rumus)**:
- **`TEK_59` (`Homecoming Break`)**: *"Mengemas tas ransel dan pulang ke kampung halaman untuk beristirahat tenang menikmati masakan rumah setelah seluruh tugas wajib tuntas."*
- **`TEK_60` (`Me Time`)**: *"Menghabiskan waktu luang pribadi seharian untuk bermain gim favorit, menonton film, dan memanjakan diri di kamar kos tanpa beban tenggat."*

---

### 3.5 State Fields & Konstanta Baru

**Konstanta Terkunci di `src/data/constants.ts`**:
```ts
export const EARLY_COMPLETION_PHASE_BONUS = 850
export const EARLY_COMPLETION_UNDERSTANDING_PER_PHASE = 2
export const CLOSING_PHASE_UNDERSTANDING_MULT = 0.7
export const CLOSING_PHASE_ENERGY_COST_MULT = 0.5
export const HOMECOMING_SKIP_CYCLES = 2
export const CLOSING_PHASE_LIFE_QUALITY_CARDS = ['TEK_59', 'TEK_60'] as const
```

**State di `src/data/types.ts`**:
```ts
type EndgamePhaseState = {
  isActive: boolean
  triggeredAtCycle: number
  triggeredAtPhase: Phase
  choiceMode: 'EARLY_COMPLETE' | 'CONTINUE'  // pilihan pemain

  // Hanya jika choiceMode === 'EARLY_COMPLETE'
  earlyCompletionBonusPoints?: number
  earlyCompletionBonusUnderstanding?: number

  // Hanya jika choiceMode === 'CONTINUE'
  closingStudyTasks?: ClosingStudyTask[]      // array tugas "Lanjut Mempelajari"
}

type ClosingStudyTask = {
  courseName: CourseName
  understanding: number          // poin pemahaman yang sudah terkumpul
  targetUnderstanding: number    // target untuk dianggap "selesai" (opsional, tidak ada penalti)
  isCompleted: boolean
}

// Tambahan di ActiveRunState:
endgamePhase: EndgamePhaseState | null  // null = belum memasuki Fase Penutup
allMandatoryTasksCompleted: boolean
```

**GameState baru** yang perlu ditambahkan ke union `GameState`:
```ts
// Tambahkan ke union GameState di types.ts:
| 'STATE_ENDGAME_CHOICE'    // menunggu pilihan pemain di EndgameChoiceModal
| 'STATE_CLOSING_PHASE'     // Fase Penutup aktif, gameplay berlanjut dengan modifier
```

---

## 4. Risiko & Catatan Implementasi

### 4.1 Risiko Tumpukan Tugas Wajib

Jika window kemunculan terlalu padat atau pemain menunda pengerjaan, bisa terjadi **5–6 tugas aktif sekaligus**. `mentalBurden` bisa melonjak ke nilai ekstrem.

**Mitigasi**:
- Desain window kemunculan per karakter harus mempertimbangkan `MENTAL_BURDEN_THRESHOLD = 6`
- Jangan izinkan lebih dari 4 tugas wajib aktif secara bersamaan sebagai soft cap (UI menampilkan peringatan)
- Playtest intensif dibutuhkan sebelum finalisasi window per karakter

### 4.2 Risiko UI Overflow `PinnedTasksDocket`

Tugas yang menumpuk perlu ditampilkan dalam `PinnedTasksDocket` yang sudah memiliki dimensi tetap. Scroll internal diperlukan.

**Mitigasi**: Pastikan `PinnedTasksDocket` mendukung scrollable list untuk tugas aktif >3. Verifikasi di resolusi 1920×1080 scale 0.667x.

### 4.3 Kompleksitas Tugas Perlombaan Multi-Tier

Tugas perlombaan memiliki state yang paling kompleks (pool Pemahaman eksklusif, jenjang naik, modifier IPK akumulatif).

**Mitigasi**:
- Implementasi bertahap: mulai dari 1 tier (Universitas) dulu, uji, baru tambah tier berikutnya
- `ipaBoostAccumulated` harus persisten di `OptionalTaskState` — jangan hitung ulang dari array `completedTiers` di render time

### 4.4 Interaksi Fase Penutup × Kartu Teknik Existing

Modifier Fase Penutup (Pemahaman ×0.7, Energi ×0.5) harus diterapkan di layer yang tepat agar tidak mengganggu kalkulasi kartu yang sudah ada.

**Rekomendasi**: Tambahkan post-processing step di `resolvePhaseHand` setelah semua efek kartu dihitung:
```ts
if (state.endgamePhase?.isActive && state.endgamePhase.choiceMode === 'CONTINUE') {
  result.understanding = Math.floor(result.understanding * 0.7)
  result.energyCost = Math.floor(result.energyCost * 0.5)
  // Progres untuk ClosingStudyTask diset ke 0
}
```

### 4.5 RNG Deterministik

Semua roll baru (window kemunculan tugas, splash distribution, istirahat Fase Penutup) **wajib** menggunakan `seededRng` dari `src/engine/rng.ts`. Tidak boleh ada `Math.random()` di path gameplay.

---

## 5. Breaking Changes & Migrasi State

### 5.1 Daftar Breaking Changes

| Komponen | Perubahan | Dampak |
|---|---|---|
| `TaskState` | Tambah `courseId`, `hasAppeared`, `appearedAtCycle`, `appearedAtPhase` | Save lama tidak valid |
| `ActiveRunState` | Hapus `optionalTaskIds` lama, tambah `activeMandatoryTasks`, `pendingMandatoryTasks`, `allMandatoryTasksCompleted`, `activeOptionalTasks`, `endgamePhase` | Save lama tidak valid |
| `GameState` union | Tambah `STATE_ENDGAME_CHOICE`, `STATE_CLOSING_PHASE` | TypeScript error jika ada switch exhaustive |
| `tugas_karakter.json` | Tambah `courseId`, `appearanceWindow` per tugas; hapus field optional lama | Data perlu migrasi manual |
| `getNextEligibleArrivalTask` | Dihapus atau diganti | Panggilan lama akan error |

### 5.2 Strategi Migrasi State (Zustand Persist)

Naikkan `version` di `useGameStore` dan tambahkan `migrate` function:

```ts
// Di useGameStore persist config:
version: 2,  // dinaikkan dari versi sebelumnya
migrate: (persistedState: unknown, fromVersion: number) => {
  if (fromVersion < 2) {
    // Reset run aktif jika ada (save V1 tidak kompatibel dengan run aktif V2)
    // Pertahankan settings dan arsip run yang sudah selesai
    const state = persistedState as LegacyState
    return {
      ...state,
      activeRun: null,  // reset run aktif
      version: 2
    }
  }
  return persistedState
}
```

> [!CAUTION]
> Run aktif dari save V1 **tidak bisa dimigrasi** karena struktur `TaskState` berubah fundamental. Run yang sedang berjalan akan di-reset. Arsip run yang sudah selesai bisa dipertahankan jika tidak ada field yang di-read dari `TaskState` aktif.

### 5.3 Data Migration: `tugas_karakter.json`

Script migrasi data manual diperlukan untuk:
1. Tambahkan `courseId` ke setiap entri tugas wajib
2. Tambahkan `appearanceWindow` (startCycle, endCycle, endPhase, appearChance) ke setiap entri
3. Hapus field `optionalTasks` per karakter
4. Tandai mata kuliah pasif di data karakter

> [!WARNING]
> **Jangan** jalankan `scripts/sync-sheet.ts` secara blind setelah migrasi — data tugas wajib mengandung kurasi manual (1 kalimat, nama ramah non-gamer). Proteksi field yang sudah dikurasi sesuai aturan di `01-architecture.md § Larangan Overwrite Buta`.

---

## 6. Definition of Done

Sebuah implementasi dianggap **Done** jika memenuhi semua kriteria berikut:

### Fungsional
- [ ] Tugas wajib muncul dalam window yang didefinisikan, guaranteed muncul di ujung window meskipun meja penuh
- [ ] Tugas wajib bisa menumpuk (>1 tugas aktif sekaligus) tanpa bug state
- [ ] `calcMentalBurden` menghitung beban dari SEMUA tugas aktif yang menumpuk dengan benar
- [ ] Mata kuliah pasif nilainya dirata-rata dari matkul aktif (tidak error jika tidak ada tugas)
- [ ] Tugas opsional Organisasi: reward Joy +2 Stres -2 langsung, tidak terpengaruh efek kartu
- [ ] Tugas opsional Penelitian: splash Pemahaman +20 dan Progres +15 ke tugas wajib aktif secara acak tidak merata
- [ ] Tugas opsional Perlombaan: pool Pemahaman eksklusif, jenjang bertahap, modifier IPK akumulatif
- [ ] Gagal perlombaan: Stres +1 selama 2 babak (8 fase), tidak lebih
- [ ] Trigger Fase Penutup muncul saat semua tugas wajib selesai sebelum siklus 16 malam
- [ ] Pilihan 1 (Selesaikan Sekarang): kalkulasi bonus `sisa_babak × 850` poin dan `sisa_babak × 2` Pemahaman acak benar, langsung ke evaluasi
- [ ] Pilihan 2 (Fase Penutup): modifier aktif (Pemahaman ×0.7, Energi ×0.5, no negative rest, no progress for closing tasks)
- [ ] Tugas "Lanjut Mempelajari" tidak memberikan beban mental
- [ ] Saat memilih Lanjut Bermain (Fase Penutup), 2 kartu khusus *Life Quality* (`TEK_59` `Homecoming Break` / Pulang Kampung yang skip 2 siklus tanpa penalti bolos & `TEK_60` `Me Time` yang memulihkan stat + hapus 1 beban pikiran tanpa skip siklus, keduanya *Exhaust* 1x pakai) otomatis disuntikkan ke deck pemain

### Teknis & Lokalisasi (Hukum #18 & #19)
- [ ] `npm run build` bersih tanpa error TypeScript (`tsc -b && vite build`)
- [ ] `npm test -- --run` lulus 100% (termasuk `i18nAudit.test.ts`)
- [ ] Semua roll window kemunculan, splash penelitian, dan istirahat menggunakan seeded RNG (`src/engine/rng.ts`)
- [ ] Persist version dinaikkan dan migrate function ter-implementasi
- [ ] Tidak ada `Math.random()` di path gameplay baru
- [ ] Tidak ada hardcoded magic number — semua konstanta di `constants.ts`
- [ ] Seluruh UI modal baru, tugas opsional, tugas penutup, log, float badge, 2 kartu *Life Quality* (`TEK_59`, `TEK_60`), dan Warta Kampus (`warta_*.ts`) tersedia lengkap di 6 bahasa aktif (`id`, `en`, `en-slang`, `zh`, `ja`, `es-MX`)

### UI
- [ ] `OptionalTaskArrivalModal` menampilkan tombol "Terima" dan "Tolak" keduanya menonjol
- [ ] `EndgameChoiceModal` menampilkan dua pilihan dengan preview konsekuensi
- [ ] `PinnedTasksDocket` mendukung scroll internal saat tugas menumpuk >3
- [ ] Float badge muncul saat tugas wajib baru muncul (termasuk guaranteed)
- [ ] Float badge muncul saat tugas opsional diterima/ditolak
- [ ] Tidak ada teks mikro (`text-[8px]`–`text-[11px]`) di komponen baru
- [ ] Verifikasi visual di scale 0.667x (1920×1080 → ~1280×720 efektif)

### Data
- [ ] Semua 15 karakter telah diaudit: setiap tugas wajib memiliki `courseId` valid
- [ ] Setiap tugas wajib memiliki `appearanceWindow` yang valid dan sudah diuji balance
- [ ] Mata kuliah pasif per karakter terdokumentasi di data
- [ ] `COMPETITION_IPK_MODIFIERS` terdefinisi di `constants.ts`

---

*Dokumen ini adalah spesifikasi arsitektur — bukan blueprint implementasi final. Nilai-nilai numerik (modifier IPK, `appearChance`, reward splash) bersifat saran awal dan wajib divalidasi melalui playtest sebelum dikunci sebagai konstanta final.*
