# Technical Specification (SPEC.md) — Jadwal-In

**Versi:** 2.0.0 (Master Database 100% Aligned)  
**Status:** Architecture Contract Locked  
**Standar Arsitektur:** Pure Engine Separation + 2-Store Zustand State Machine + Fixed 16:9 Anime Stage  
**Batas File:** Maksimal 750 baris per file kode TypeScript/TSX (Prinsip YAGNI, cegah over-splitting; file JSON/copywriting dikecualikan)  

---

## 1. Arsitektur Sistem & Lapisan Dependensi

Arah dependensi terkunci:
$$\text{Data Layer (JSON/Constants)} \longrightarrow \text{Engine (Pure TS)} \longrightarrow \text{Store (Zustand Persist)} \longrightarrow \text{Screens & UI Components}$$

```
prototype/src/
├── data/                    # JSON data sinkronisasi + constants + types
│   ├── types.ts             # Definisi seluruh tipe data, union literal, dan ID
│   ├── constants.ts         # Konstanta balancing (TOTAL_CYCLES, HAND_SIZE, LIFESPAN, dll.)
│   └── *.json               # Data statis hasil sync Google Sheets
├── engine/                  # TS murni: Formula matematika, deck, RNG, ending
│   ├── rng.ts               # Mulberry32 seeded pseudo-random generator
│   ├── formula.ts           # clampStat, calcMentalBurden, calcProgressPercent, calcDailyTransition
│   ├── deck.ts              # drawHand, rerollHand, reshuffleDiscard
│   ├── event.ts             # rollCampusEvent, applyEventChoice
│   ├── grade.ts             # rollGrade (weighted roll + confidence/stres), calcGpa, calcFinalScore
│   └── ending.ts            # resolveEnding (hierarki 10 ending)
├── store/                   # Hanya 2 Zustand stores
│   ├── useGameStore.ts      # State run aktif + archive galeri (key: jadwalin-run)
│   └── useSettingsStore.ts  # State audio & preferensi (key: jadwalin-settings)
├── screens/                 # 1 file per layar utama (maks < 750 baris)
│   ├── MainMenuScreen.tsx          # PG-01
│   ├── CharacterSelectScreen.tsx   # PG-02
│   ├── GameplayScreen.tsx          # PG-03
│   ├── AcademicSidebar.tsx         # PG-04 (Sliding Drawer)
│   ├── CardDraftModal.tsx          # PG-05
│   ├── DeckThinningModal.tsx       # PG-06
│   ├── CampusEventModal.tsx        # PG-07
│   ├── LectureBanner.tsx           # PG-08
│   ├── AudioSettingsModal.tsx      # PG-09
│   ├── PauseMenu.tsx               # PG-10
│   └── EndingScreen.tsx            # PG-11
└── components/              # UI reusable (digunakan ≥ 2 layar)
    ├── StageContainer.tsx   # Pembungkus 16:9 fixed ratio letterbox
    ├── CardView.tsx         # Representasi visual fisik kartu teknik/istirahat
    ├── StatGauge.tsx        # Gauge bersegmen untuk Energi, Joy, Stres
    ├── AudioPlayer.tsx      # Web Audio procedural synth & audio manager
    └── motion.ts            # Konfigurasi preset animasi Framer Motion
```

---

## 2. Model Entitas & Kontrak Tipe (`src/data/types.ts`)

```ts
// === Literal Unions ===
export type Phase = 'Pagi' | 'Siang' | 'Sore' | 'Malam'
export type TimeRequirement = Phase | 'Bebas'
export type Rarity = 'Sangat Rendah' | 'Rendah' | 'Sedang' | 'Tinggi'
export type TaskScale = 'Kecil' | 'Sedang' | 'Besar' | 'Tugas Akhir'
export type TaskStatus = 'ACTIVE' | 'COMPLETED' | 'DROPPED' | 'EXPIRED'
export type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'E'
export type TierRank = 'S' | 'A' | 'B' | 'C' | 'F'
export type EndingCategory = 'Victory' | 'Defeat'
export type ConditionType = 'Buff' | 'Debuff' | 'Mekanik Khusus'
export type AmbiencePreset = 'Lo-Fi Cozy Study' | 'Kafe Kampus Ramai' | 'Hujan & Perpustakaan' | 'Hening Malam Kamar Kos'

// === Verbatim IDs ===
export type CharacterId = 'CHR-01' | 'CHR-02' | 'CHR-03' | 'CHR-04' | 'CHR-05' | 'CHR-06'
export type TaskId = `TSK-${string}`
export type TechniqueId = `TEK_${string}`
export type RestId = `IST_${string}`
export type ActionId = 'ACT_01' | 'ACT_02'
export type EventId = `EVT_${string}`
export type EndingId = `END_${string}`
export type CourseName = string

// === Game State Machine ===
export type GameState =
  | 'STATE_MAIN_MENU'
  | 'STATE_CHAR_SELECT'
  | 'STATE_SEMESTER_INIT'
  | 'STATE_CYCLE_START'
  | 'STATE_PHASE_DRAW'
  | 'STATE_HAND_REROLL'
  | 'STATE_ACTION_SELECT'
  | 'STATE_ACTION_RESOLVE'
  | 'STATE_CAMPUS_EVENT'
  | 'STATE_TASK_EVAL'
  | 'STATE_MENTAL_CHECK'
  | 'STATE_PHASE_ADVANCE'
  | 'STATE_CHAPTER_TRANSITION'
  | 'STATE_FINALE_CLIMAX'
  | 'STATE_EVALUATION_IPK'
  | 'STATE_RUN_COMPLETE'
  | 'STATE_GAME_OVER'

// === Core Data Structures ===
export type PlayerStats = {
  energy: number     // 0 - 10
  joy: number        // 0 - 10
  stress: number     // 0 - 10
}

export type TaskRunState = {
  id: TaskId
  characterId: CharacterId
  course: CourseName
  name: string
  scale: TaskScale
  targetUnderstanding: number
  targetProgress: number
  progress: number
  lifespanBabak: number      // Total babak masa aktif
  remainingBabak: number     // Sisa babak sebelum kedaluwarsa (gugur)
  status: TaskStatus
  finalGrade?: Grade
}

export type ConditionState = {
  key: string
  name: string
  durationTurns: number
}

export type ActiveRunState = {
  seed: number
  rngState: number
  gameState: GameState
  characterId: CharacterId
  cycle: number              // 1 - 16
  phase: Phase
  stats: PlayerStats
  activeTasks: TaskRunState[]
  courseUnderstanding: Record<CourseName, number>
  deck: TechniqueId[]
  drawPile: TechniqueId[]
  hand: TechniqueId[]
  discardPile: TechniqueId[]
  exhaustPile: TechniqueId[]
  rerollsLeft: number
  thinningUsed: boolean
  absenceCount: number
  burnoutStreak: number
  apathyStreak: number
  activeConditions: ConditionState[]
  selectedTaskId: TaskId | null
  lectureActive: boolean
  pendingEventId: EventId | null
  finalEndingId: EndingId | null
  finalScore: number
}

export type RunSummary = {
  runId: string
  characterId: CharacterId
  endingId: EndingId
  finalGpa: number
  finalScore: number
  completedTasksCount: number
  date: string
}

export type GameStoreState = {
  currentRun: ActiveRunState | null
  archive: {
    unlockedEndings: EndingId[]
    completedRuns: RunSummary[]
  }
}
```

---

## 3. Kontrak Fungsi Engine Murni (`src/engine/`)

Semua fungsi di bawah murni (zero side-effects, zero React/DOM, seeded PRNG):

| File | Nama Fungsi | Signature | Deskripsi |
| --- | --- | --- | --- |
| `rng.ts` | `createRng` | `(seed: number) => () => number` | PRNG Mulberry32 deterministik rentang [0, 1). |
| `formula.ts` | `clampStat` | `(val: number, min?: number, max?: number) => number` | Menjaga stat tetap di rentang 0 s.d. 10. |
| `formula.ts` | `getChapter` | `(cycle: number) => number` | Mengembalikan Chapter 1 s.d. 4 berdasarkan cycle. |
| `formula.ts` | `calcMentalBurden` | `(tasks: TaskRunState[]) => number` | Menghitung akumulasi beban tugas aktif (Kecil=1, Sedang=2, Besar=3, TA=4). |
| `formula.ts` | `calcProgressMultiplier` | `(understanding: number, stress: number) => number` | Menghitung multiplier progres dari pemahaman (s/d 2.0x) dan penalti stres berjenjang (0.85x pada Stres ≥ 8; 0.65x / 0.70x CHR-03 pada Stres ≥ 10). |
| `formula.ts` | `calcDailyTransition` | `(stats: PlayerStats, burden: number, tookSleepRest: boolean) => PlayerStats` | Pemulihan harian: Energi +3 (atau 10 jika tidur malam), Joy stabil (0 delta), Stres 3 Zona (Beban ≤ 5: -1, 6–7: 0, ≥ 8: +1). |
| `deck.ts` | `drawHand` | `(drawPile: TechniqueId[], discardPile: TechniqueId[], count: number, rng: () => number) => { hand: TechniqueId[], drawPile: TechniqueId[], discardPile: TechniqueId[] }` | Mengambil 3 kartu dengan reshuffle otomatis saat draw pile habis. |
| `deck.ts` | `rerollHand` | `(hand: TechniqueId[], drawPile: TechniqueId[], discardPile: TechniqueId[], rng: () => number) => { hand: TechniqueId[], drawPile: TechniqueId[], discardPile: TechniqueId[] }` | Mengocok ulang 3 kartu tangan. |
| `grade.ts` | `rollGrade` | `(understanding: number, isClutch: boolean, joy: number, stress: number, rng: () => number) => Grade` | Weighted roll grade dari tabel sheet Skala_Tugas, Confidence Boost (Joy > 7 reroll lowest), penalti stres (25% downgrade), dan penalti -1 tier jika clutch submit. |
| `grade.ts` | `calcGpa` | `(tasks: TaskRunState[], courseSks: Record<CourseName, number>) => number` | Menghitung IPK akhir berbobot SKS. |
| `grade.ts` | `calcFinalScore` | `(gpa: number, tasks: TaskRunState[], understanding: Record<CourseName, number>, joy: number, stress: number, remainingCycles: number, isClutch: boolean, isVictory: boolean) => number` | Formula skor akhir run standalone. |
| `ending.ts` | `resolveEnding` | `(state: ActiveRunState, gpa: number) => EndingId` | Evaluasi sekuensial hierarki penentu 10 Ending. |

---

## 4. Spesifikasi Kontrak Audio Store (`src/store/useSettingsStore.ts`)

```ts
export type SettingsStoreState = {
  masterVolume: number     // 0.0 - 1.0 (default 0.8)
  bgmVolume: number        // 0.0 - 1.0 (default 0.75)
  sfxVolume: number        // 0.0 - 1.0 (default 0.85)
  isMuted: boolean         // default false
  ambiencePreset: AmbiencePreset // default 'Lo-Fi Cozy Study'
  isFocusDucking: boolean  // default true
  setMasterVolume: (val: number) => void
  setBgmVolume: (val: number) => void
  setSfxVolume: (val: number) => void
  toggleMute: () => void
  setAmbiencePreset: (preset: AmbiencePreset) => void
  toggleFocusDucking: () => void
  resetToDefaults: () => void
}
```

---

## 5. Rencana Pengujian (Vitest TDD Suite)

Semua fungsi di `src/engine/` diuji dengan file tes di sebelahnya:

1. `rng.test.ts`: Verifikasi sekuens angka deterministik untuk seed yang sama.
2. `formula.test.ts`: Verifikasi clamp batas stat, multiplier pemahaman + penalti stres berjenjang (0.85x / 0.65x), kalkulasi transisi harian malam-ke-pagi (+3 atau 10, joy stabil, stres 3 zona beban mental).
3. `deck.test.ts`: Verifikasi draw 3 kartu, auto-reshuffle ketika draw pile kosong, konsumsi reroll kuota.
4. `grade.test.ts`: Verifikasi distribusi bobot grade, Confidence Boost reroll, penalti The 85% Rule, kalkulasi IPK, dan kalkulasi skor akhir run.
5. `ending.test.ts`: Verifikasi hierarki top-down 10 varian ending (END_01 s.d. END_10) sesuai kriteria defeat, clutch, dan IPK.

---

## 6. Spesifikasi UI PG-06 (Deck Thinning Album Grid Penuh + Pop-up Detail 2-Click + Dialog Konfirmasi Lewati)

- **Pola Tata Letak (Layout Paradigm)**:
  - **Layar Utama (Album Grid Penuh)**: Seluruh kartu di dek pemain (7–15+ kartu) tampil dalam grid album 4 kolom yang lapang, proporsional, dan dapat di-scroll vertikal. Tidak ada side panel yang memakan tempat. Setiap kartu berproporsi tegak 3:4 asli yang lega dengan nama, rarity, dan biaya energi.
  - **Pop-up Detail Kartu (Split Kiri-Kanan)**: Saat kartu diklik, muncul pop-up overlay fokus di tengah:
    - *Sisi Kiri*: Gambar fisik kartu vertikal utuh berukuran besar.
    - *Sisi Kanan*: Rincian stat lengkap (Energi, Joy, Stres, Pemahaman, Progres, Syarat Waktu, Deskripsi, Efek Khusus).
    - *Klik Luar / Tutup*: Klik di luar pop-up atau tombol silang akan menutup pop-up detail dan kembali ke grid album awal.
- **Mekanisme Konfirmasi 2-Click (Destructive Action)**:
  - *Klik 1*: Tombol merah berubah teks menjadi `YAKIN HAPUS [NAMA]? (KLIK 1X LAGI)` dengan aksen merah menyala dan feedback audio.
  - *Klik 2*: Eksekusi pembuangan kartu dari deck, drawPile, discardPile, dan hand secara permanen.
- **Dialog Konfirmasi Lewati (Batal Rapikan Catatan)**:
  - Saat pemain mengklik tombol silang modal utama atau tombol `Simpan & Lanjutkan Tanpa Menghapus`, muncul dialog konfirmasi memo di tengah:
    - Judul: "Lewati Kesempatan Merapikan Catatan?"
    - Pesan ramah non-gamer: "Kesempatan membuang 1 metode lama ini hanya datang 1x per chapter. Yakin ingin melanjutkan tanpa merapikan catatan belajar?"
    - Tombol: `[Kembali Pilih Kartu]` (batal lewati) dan `[Lewati & Lanjutkan]` (konfirmasi lewati).
