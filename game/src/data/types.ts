// src/data/types.ts - Kontrak Tipe Master Jadwal-In!
export type Phase = 'Pagi' | 'Siang' | 'Sore' | 'Malam'
export type TimeRequirement = Phase | 'Bebas'
export type Rarity = 'Sangat Rendah' | 'Rendah' | 'Sedang' | 'Tinggi'
export type TaskScale = 'Kecil' | 'Sedang' | 'Besar' | 'Tugas Akhir'
export type TaskStatus = 'ACTIVE' | 'COMPLETED' | 'DROPPED' | 'EXPIRED' | 'QUEUED'
export type Grade = 'A' | 'A-' | 'B+' | 'B' | 'B-' | 'C+' | 'C' | 'C-' | 'D' | 'E'
export type TierRank = 'S' | 'A' | 'B' | 'C' | 'F'
export type EndingCategory = 'Victory' | 'Defeat'
export type ConditionType = 'Buff' | 'Debuff' | 'Mekanik Khusus'
export type AmbiencePreset = 'Lo-Fi Cozy Study' | 'Kafe Kampus Ramai' | 'Hujan & Perpustakaan' | 'Hening Malam Kamar Kos'

export type CharacterId =
  | 'CHR-01'
  | 'CHR-02'
  | 'CHR-03'
  | 'CHR-04'
  | 'CHR-05'
  | 'CHR-06'
  | 'CHR-07'
  | 'CHR-08'
  | 'CHR-09'
  | 'CHR-10'
  | 'CHR-11'
  | 'CHR-12'
export type TaskId = `TSK-${string}`
export type TechniqueId = `TEK_${string}`
export type RestId = `IST_${string}`
export type ActionId = 'ACT_01' | 'ACT_02'
export type EventId = `EVT_${string}`
export type EndingId = `END_${string}`
export type CourseName = string

export type GameState =
  | 'STATE_MAIN_MENU' | 'STATE_CHAR_SELECT' | 'STATE_SEMESTER_INIT' | 'STATE_CYCLE_START'
  | 'STATE_PHASE_DRAW' | 'STATE_HAND_REROLL' | 'STATE_ACTION_SELECT' | 'STATE_ACTION_RESOLVE'
  | 'STATE_CAMPUS_EVENT' | 'STATE_TASK_EVAL' | 'STATE_MENTAL_CHECK' | 'STATE_PHASE_ADVANCE'
  | 'STATE_CHAPTER_TRANSITION' | 'STATE_FINALE_CLIMAX' | 'STATE_EVALUATION_IPK'
  | 'STATE_RUN_COMPLETE' | 'STATE_GAME_OVER'

export type PlayerStats = { energy: number; joy: number; stress: number }
export type ConditionState = { key: string; name: string; durationTurns: number }
export type ProgressChange = {
  taskName: string
  delta: number
  prevProgress: number
  newProgress: number
  targetProgress: number
  remainingBabak?: number
}

export type UnderstandingChange = {
  course: string
  delta: number
  prevUnderstanding: number
  newUnderstanding: number
}

export type RestResult = {
  id?: string
  name: string
  energy: number
  joy: number
  stress: number
  description: string
  understandingBonus?: { course: string; amount: number }
  conditionAdded?: string
  specialEffects?: string[]
}

export type ActionLogEntry = {
  id: string
  cycle: number
  phase: Phase
  type: 'CARD' | 'REST' | 'LECTURE' | 'EVENT' | 'TASK' | 'TURN_IN' | 'NIGHT'
  techniqueId?: TechniqueId
  title: string
  description: string
  decisionTimeMs?: number
  deltaStats?: { energy?: number; joy?: number; stress?: number }
  deltaProgress?: ProgressChange[]
  deltaUnderstanding?: UnderstandingChange[]
  specialEffects?: string[]
}

export type TaskProbability =
  | 'Pasti'
  | 'Sedang'
  | 'Kecil'
  | 'Pool TA (Pasti)'
  | 'Pool TA (Sedang)'
  | 'Pool TA (Kecil)'

export type TaskSpawnRange = {
  minCycle: number
  maxCycle: number
}

export type RawTaskData = {
  characterId: CharacterId
  course: CourseName
  sks: number
  id: TaskId
  name: string
  scale: TaskScale
  targetUnderstanding: number
  targetProgress: number
  cycleRangeText: string
  spawnRange: TaskSpawnRange
  probability: TaskProbability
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
  lifespanBabak: number
  remainingBabak: number
  status: TaskStatus
  spawnRange: TaskSpawnRange
  probability: TaskProbability
  finalGrade?: Grade
  submittedProgress?: number
  submittedUnderstanding?: number
  isSubmittedInvalid?: boolean
  unstartedBabakCount?: number
  firstTouchedDelayBabak?: number
}

export type ActiveModalType =
  | 'NONE'
  | 'CAMPUS_EVENT'
  | 'CARD_DRAFT'
  | 'DECK_THINNING'
  | 'TASK_ARRIVAL'
  | 'PIN_REPLACE'
  | 'ACADEMIC_DOSSIER'
  | 'DECK_VIEWER'
  | 'ACTION_LOG'
  | 'PAUSE_MENU'

export type ActiveRunState = {
  seed: number
  rngState: number
  gameState: GameState
  characterId: CharacterId
  cycle: number
  phase: Phase
  stats: PlayerStats
  activeTasks: TaskRunState[]
  pinnedTaskIds?: TaskId[]
  modalQueue?: ActiveModalType[]
  pendingPinSwapTaskId?: TaskId | null
  courseUnderstanding: Record<CourseName, number>
  deck: TechniqueId[]
  drawPile: TechniqueId[]
  hand: TechniqueId[]
  discardPile: TechniqueId[]
  exhaustPile: TechniqueId[]
  rerollsLeft: number
  thinningUsed: boolean
  lastDraftCycle?: number
  absenceCount: number
  burnoutStreak: number
  apathyStreak: number
  sleepDebtNights?: number
  activeConditions: ConditionState[]
  selectedTaskId: TaskId | null
  lectureActive: boolean
  scheduledLectureCourse?: CourseName | null
  pendingEventId: EventId | null
  pendingTaskArrival?: TaskRunState | null
  actionHistory: ActionLogEntry[]
  finalEndingId: EndingId | null
  finalGpa: number
  finalScore: number
  courseGrades?: Record<CourseName, Grade>
  isClutchSubmitted?: boolean
  malamRerollCount?: number
  lastRestResult?: RestResult | null
  lastStudiedCourse?: string
  nirmalaInAMoodCycleTriggered?: number
  fabianRestsThisCycle?: number
  fabianJokiUsed?: boolean
  decisionStartedAt?: number
  activeStoryId?: string | null
  trainingSession?: TrainingSessionState | null
}

export type Maps15DimensionKey = 'initiation' | 'timeManagement' | 'focusPersistence'

export type Maps15RegulationLabel = 'Kuat' | 'Berkembang' | 'Perlu Dilatih'

export type Maps15IndicatorRatios = {
  startPosition: number
  lateStartRate: number
  neverStartedRate: number
  deadlineClustering: number
  missedRate: number
  overloadNightRate: number
  switchRate: number
  abandonRate: number
  distractionRate: number
}

export type Maps15DimensionScore = {
  score: number // 0 - 100 (semakin tinggi = regulasi diri semakin baik)
  label: Maps15RegulationLabel
  primaryFact: string
  secondaryFact: string
}

export type DecisionLatencyMetrics = {
  avgDecisionSeconds: number
  chapterAvgSeconds: [number, number, number, number]
  impulsiveRate: number
  impulsiveCount: number
  hesitationRate: number
  hesitationCount: number
  deliberationScore: number
  tempoLabel: 'Pengambil Keputusan Spontan & Tanggap' | 'Deliberatif-Seimbang' | 'Perencana Analitis & Teliti'
}

export type ProcrastinationArchetype = {
  id: 'ARCH_STRATEGIC' | 'ARCH_HESITANT' | 'ARCH_DEADLINER' | 'ARCH_SWAPPER'
  shortCode: 'STRATEGIC' | 'HESITANT' | 'DEADLINER' | 'SWAPPER'
  title: string
  subtitle: string
  psychologicalRoot: string
  strengthFact: string
  blindSpotFact: string
  discussionPrompt: string
}

export type Maps15Evaluation = {
  initiation: Maps15DimensionScore
  timeManagement: Maps15DimensionScore
  focusPersistence: Maps15DimensionScore
  overallSelfRegulation: number
  indicators: Maps15IndicatorRatios
  latency: DecisionLatencyMetrics
  actionCounts: { card: number; rest: number; lecture: number }
  topCards: Array<{ id: TechniqueId; count: number }>
  categoryCounts: { init: number; plan: number; shield: number }
  taskSwitchCount: number
  archetype: ProcrastinationArchetype
}

export type TrainingSessionState = {
  code: string
  groupCode: string
  runNumber: 1 | 2
}

export type RunCommitmentPlan = {
  focusDimension: Maps15DimensionKey
  ifCondition: string
  thenAction: string
  committedCardIds: TechniqueId[]
}

export type TrainingRunBackup = {
  groupCode: string
  characterId: CharacterId
  endingId: EndingId
  finalGpa: number
  finalScore: number
  finalStress: number
  completedTasksCount: number
  initiationScore: number
  timeScore: number
  focusScore: number
  overallScore: number
  archetypeShortCode: 'STRATEGIC' | 'HESITANT' | 'DEADLINER' | 'SWAPPER'
  indicators: Maps15IndicatorRatios
  plan?: RunCommitmentPlan
}

export type RunSummary = {
  runId: string
  characterId: CharacterId
  endingId: EndingId
  finalGpa: number
  finalScore: number
  finalStress?: number
  completedTasksCount: number
  date: string
  maps15?: Maps15Evaluation
  trainingGroupCode?: string
  trainingRunNumber?: 1 | 2
  commitmentPlan?: RunCommitmentPlan
}

export type GameStoreState = {
  currentRun: ActiveRunState | null
  archive: {
    unlockedEndings: EndingId[]
    completedRuns: RunSummary[]
  }
  trainingArchive: Record<string, TrainingRunBackup>
  activeTrainingSession: TrainingSessionState | null
  isTutorialMode: boolean
  backupRun: ActiveRunState | null
}

export type TechniqueData = {
  id: TechniqueId
  name: string
  timeRequirement: TimeRequirement
  rarity: Rarity
  understanding: number
  progress: number
  energy: number
  joy: number
  stress: number
  specialEffect: string
  description: string
}

export type RestData = {
  id: RestId
  name: string
  rarity: Rarity
  understanding: number
  energy: number
  joy: number
  stress: number
  specialEffect: string
  description: string
}

export type CharacterData = {
  id: CharacterId
  name: string
  faculty: string
  major: string
  mbti: string
  totalSks: number
  initialEnergy: number
  initialJoy: number
  initialStress: number
  traitName: string
  finalProjectSpawn: string
  positiveTrait: string
  negativeTrait: string
  description: string
  isComingSoon?: boolean
}

export type EventTargetScope =
  | 'Acak (Semua Tugas Aktif)'
  | 'Khusus Tugas Kecil'
  | 'Khusus Tugas Sedang'
  | 'Khusus Tugas Besar'
  | 'Khusus Tugas Kecil & Sedang'
  | 'Khusus Tugas Besar & Sedang'
  | 'Khusus Tugas Besar & Tugas Akhir'
  | 'Eksklusif Skripsi / TA'
  | 'Tidak Ada'

export type CampusEventChoice = {
  label: string
  thought?: string
  text?: string
  energy: number
  joy: number
  stress: number
  understanding: number
  progress: number
  targetScope: EventTargetScope
  specialStatus: string
}

export type CampusEventData = {
  id: EventId
  title: string
  chapter: string
  waktuPemicu: string
  rarity: Rarity
  narrative: string
  choiceA: CampusEventChoice
  choiceB: CampusEventChoice
  description: string
}

export type EndingData = {
  id: EndingId
  title: string
  category: EndingCategory
  finalProjectReq: string
  gpaReq: string
  joyReq: string
  stressReq: string
  specialReq: string
  tierRank: TierRank
  epilogue: string
  reflection: string
}

export type RealWorldCategory =
  | 'Manajemen Waktu'
  | 'Metode Belajar Kognitif'
  | 'Regulasi Diri & Psikologi'
  | 'Strategi Eksekusi & Fokus'

export type RealWorldTechnique = {
  id: TechniqueId
  name: string
  category: RealWorldCategory
  creator: string
  originYear: string
  sourceBookOrPaper: string
  realDefinition: string
  cognitiveMechanism: string
  practicalApplication: string
  gameplayContext: string
}

export type StoryCategory =
  | 'Prologue'
  | 'Chapter_Transition'
  | 'Ending_Universal'
  | 'Ending_Epilogue'

export type StorySpritePosition = 'Kiri' | 'Kanan' | 'Tengah' | 'None'
export type StorySpriteExpression = 'Biasa' | 'Senang' | 'Panik' | 'Lelah' | 'Fokus'

export type StoryDialogueLine = {
  Story_Id: string
  Kategori: StoryCategory
  Character_Id: CharacterId | 'ALL'
  Chapter: string
  Kondisi_Pemicu: string
  Urutan_Dialog: number
  Nama_Pembicara: string
  Posisi_Sprite: StorySpritePosition
  Ekspresi_Sprite: StorySpriteExpression
  Teks_Dialog: string
  Catatan_Konteks: string
}

