// src/store/gameInit.ts - Run Initialization Helper
import karakterJson from '../data/karakter.json'
import type {
  ActiveRunState,
  CharacterData,
  CharacterId,
  CourseName,
} from '../data/types'
import { generateStarterDeck, shufflePile } from '../engine/deck'
import { createRng } from '../engine/rng'
import { selectRunTaskPool } from '../engine/taskSpawn'

export const createInitialRunState = (
  characterId: CharacterId,
  seed: number = Date.now()
): ActiveRunState => {
  const rng = createRng(seed)
  const char = (karakterJson as CharacterData[]).find((c) => c.id === characterId) ?? karakterJson[0]

  // Task Pool with Progressive Spawning
  const activeTasks = selectRunTaskPool(characterId, rng)
  const firstActive = activeTasks.find((t) => t.status === 'ACTIVE')

  // Starter Deck (Weighted random from pool based on Kemungkinan Muncul; Fabian CHR-04 has 7 + TEK_23 = 8 cards)
  const starterDeck = generateStarterDeck(characterId, rng)
  const shuffledDraw = shufflePile(starterDeck, rng)

  // Initial Course Understanding
  const initialUnderstanding: Record<CourseName, number> = {}
  const uniqueCourses = Array.from(new Set(activeTasks.map((t) => t.course)))
  for (const c of uniqueCourses) {
    // Catch-up balancing for Nirmala (CHR-02) & Sheva (CHR-06): +10 Poin Pemahaman acak
    if (characterId === 'CHR-02' || characterId === 'CHR-06') {
      initialUnderstanding[c] = Math.floor(rng() * 10) + 5
    } else {
      initialUnderstanding[c] = 0
    }
  }

  return {
    seed,
    rngState: seed,
    gameState: 'STATE_PHASE_DRAW',
    characterId,
    cycle: 1,
    phase: 'Pagi',
    stats: {
      energy: char.initialEnergy,
      joy: char.initialJoy,
      stress: char.initialStress,
    },
    activeTasks,
    pinnedTaskIds: activeTasks.filter((t) => t.status === 'ACTIVE').slice(0, 3).map((t) => t.id),
    modalQueue: [],
    pendingPinSwapTaskId: null,
    courseUnderstanding: initialUnderstanding,
    deck: starterDeck,
    drawPile: shuffledDraw,
    hand: [],
    discardPile: [],
    exhaustPile: [],
    rerollsLeft: 2,
    thinningUsed: false,
    absenceCount: 0,
    burnoutStreak: 0,
    apathyStreak: 0,
    activeConditions: [],
    selectedTaskId: firstActive?.id ?? null,
    lectureActive: false,
    pendingEventId: null,
    pendingTaskArrival: null,
    actionHistory: [],
    finalEndingId: null,
    finalGpa: 0,
    finalScore: 0,
    isClutchSubmitted: false,
    lastRestResult: null,
    nirmalaInAMoodCycleTriggered: undefined,
    fabianRestsThisCycle: 0,
    fabianJokiUsed: false,
    decisionStartedAt: Date.now(),
  }
}
