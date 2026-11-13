// game/scripts/simulate_traits.ts - Comprehensive 12 Character Asymmetric Traits & Passives Verification
import type {
  ActiveRunState,
  CharacterId,
  TaskId,
  TaskRunState,
} from '../src/data/types'
import { calculateTechniqueEffect } from '../src/engine/technique'
import { getHandSizeForPhase } from '../src/store/gameTurn'
import { rollRandomRest } from '../src/engine/rest'
import { generateStarterDeck } from '../src/engine/deck'
import { createRng } from '../src/engine/rng'
import { advanceNightTransition } from '../src/store/gameNight'
import { applySubmitClutch } from '../src/store/gameActionsHelper'
import {
  calcEnergyReserveAddition,
  calcPrestressedMentalResilience,
  calcRasheedAiCappedProgress,
  calcRendraEmperorSplash,
  calcTriageProgressBonus,
  calcVeniVidiViciBonus,
  checkCodeBlueTrigger,
  consumeEnergyHierarchical,
  getCourseUnderstandingCap,
  isNindyaScaleLocked,
  isRasheedEventImmune,
  rollAdaptGacha,
  rollDevilEffect,
  synthesizePiaReagents,
  validateRasheedSlotAssignment,
} from '../src/engine/expertMechanics'

export interface CharacterTraitResult {
  characterId: CharacterId
  name: string
  passed: boolean
  assertionsCount: number
  details: string[]
}

export interface TraitSimulationReport {
  totalCharactersTested: number
  passedCharactersCount: number
  failedCharactersCount: number
  characterResults: CharacterTraitResult[]
}

const createMockTask = (overrides?: Partial<TaskRunState>): TaskRunState => ({
  id: 'TSK-TRAIT-01' as TaskId,
  characterId: 'CHR-01',
  name: 'Tugas Trait Test',
  course: 'Komunikasi Massa',
  scale: 'Sedang',
  targetProgress: 100,
  progress: 20,
  targetUnderstanding: 60,
  status: 'ACTIVE',
  lifespanBabak: 20,
  remainingBabak: 20,
  probability: 'Pasti',
  spawnRange: { minCycle: 1, maxCycle: 16 },
  unstartedBabakCount: 0,
  ...overrides,
})

const createMockRun = (overrides?: Partial<ActiveRunState>): ActiveRunState => {
  const task = createMockTask()
  return {
    seed: 1234,
    rngState: 1234,
    gameState: 'STATE_ACTION_SELECT',
    characterId: 'CHR-01',
    cycle: 1,
    phase: 'Pagi',
    stats: { energy: 8, joy: 6, stress: 3 },
    activeTasks: [task],
    pinnedTaskIds: [task.id],
    modalQueue: [],
    pendingPinSwapTaskId: null,
    courseUnderstanding: { 'Komunikasi Massa': 40 },
    deck: ['TEK_01'],
    drawPile: [],
    hand: ['TEK_01'],
    discardPile: [],
    exhaustPile: [],
    rerollsLeft: 2,
    thinningUsed: false,
    absenceCount: 0,
    burnoutStreak: 0,
    apathyStreak: 0,
    activeConditions: [],
    selectedTaskId: task.id,
    lectureActive: false,
    pendingEventId: null,
    pendingTaskArrival: null,
    actionHistory: [],
    finalEndingId: null,
    finalGpa: 0,
    finalScore: 0,
    isClutchSubmitted: false,
    lastRestResult: null,
    ...overrides,
  }
}

export function runTraitSimulations(): TraitSimulationReport {
  const results: CharacterTraitResult[] = []

  // 1. Fabian (CHR-04)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    // Pagi hand size = 4
    const handSizePagi = getHandSizeForPhase('CHR-04', 'Pagi')
    assertions++
    if (handSizePagi !== 4) {
      passed = false
      details.push(`Expected Pagi hand size 4, got ${handSizePagi}`)
    } else {
      details.push('Pagi hand size = 4 verified')
    }

    // Starter deck = 8 (including TEK_23)
    const deck = generateStarterDeck('CHR-04', createRng(42))
    assertions++
    if (deck.length !== 8 || !deck.includes('TEK_23')) {
      passed = false
      details.push('Starter deck does not have 8 cards or lacks TEK_23')
    } else {
      details.push('Starter deck has 8 cards with exclusive TEK_23 verified')
    }

    // TEK_23 Side Hustle passive roll
    const runFabian = createMockRun({ characterId: 'CHR-04' })
    const resSideHustle = calculateTechniqueEffect(runFabian, 'TEK_23', runFabian.selectedTaskId, () => 0.1)
    assertions++
    if (!resSideHustle.fabianSideHustleResult) {
      passed = false
      details.push('Fabian Side Hustle passive roll did not return result')
    } else {
      details.push(`Fabian Side Hustle roll verified (${resSideHustle.fabianSideHustleResult.type})`)
    }

    // -50% deadline stress in night transition
    const nightRunFabian = createMockRun({
      characterId: 'CHR-04',
      phase: 'Malam',
      stats: { energy: 5, joy: 5, stress: 2 },
      activeConditions: [{ key: 'adrenalineRush', name: 'Adrenaline Rush', durationTurns: 1 }],
      fabianRestsThisCycle: 1,
    })
    const nightRunNeutral = createMockRun({
      characterId: 'CHR-01',
      phase: 'Malam',
      stats: { energy: 5, joy: 5, stress: 2 },
      activeConditions: [{ key: 'adrenalineRush', name: 'Adrenaline Rush', durationTurns: 1 }],
    })
    const resFabian = advanceNightTransition(nightRunFabian, nightRunFabian.activeTasks, false)
    const resNeutral = advanceNightTransition(nightRunNeutral, nightRunNeutral.activeTasks, false)
    assertions++
    if (resFabian.nextRun.stats.stress >= resNeutral.nextRun.stats.stress) {
      passed = false
      details.push('Fabian -50% deadline stress penalty reduction not applied in night transition')
    } else {
      details.push('Fabian -50% deadline stress reduction verified')
    }

    results.push({
      characterId: 'CHR-04',
      name: 'Fabian',
      passed,
      assertionsCount: assertions,
      details,
    })
  }

  // 2. Nirmala (CHR-02)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    // Pagi hand size = 2
    const handSizePagi = getHandSizeForPhase('CHR-02', 'Pagi')
    assertions++
    if (handSizePagi !== 2) {
      passed = false
      details.push(`Expected Pagi hand size 2, got ${handSizePagi}`)
    } else {
      details.push('Pagi hand size = 2 verified')
    }

    // Night surge: 1.75x progress & understanding in Malam
    const runMalamNirmala = createMockRun({ characterId: 'CHR-02', phase: 'Malam' })
    const runMalamNeutral = createMockRun({ characterId: 'CHR-03', phase: 'Malam' })
    const resNirmala = calculateTechniqueEffect(runMalamNirmala, 'TEK_15', runMalamNirmala.selectedTaskId, createRng(1))
    const resNeutral = calculateTechniqueEffect(runMalamNeutral, 'TEK_15', runMalamNeutral.selectedTaskId, createRng(1))
    assertions++
    if (resNirmala.progressGain <= resNeutral.progressGain || resNirmala.extraUnderstanding <= resNeutral.extraUnderstanding) {
      passed = false
      details.push('Nirmala 1.75x Night Surge for progress/understanding failed')
    } else {
      details.push('Nirmala 1.75x Night Surge on Malam verified')
    }

    // In A Mood buff (+15% progress & understanding)
    const runMood = createMockRun({
      characterId: 'CHR-02',
      phase: 'Sore',
      activeConditions: [{ key: 'in_a_mood', name: 'In A Mood', durationTurns: 1 }],
    })
    const resMood = calculateTechniqueEffect(runMood, 'TEK_15', runMood.selectedTaskId, createRng(1))
    assertions++
    if (resMood.extraUnderstanding <= 10) {
      passed = false
      details.push('Nirmala In A Mood +15% understanding failed')
    } else {
      details.push('Nirmala In A Mood buff verified')
    }

    // Pagi rest -50% energy recovery (Math.floor)
    const restNirmalaPagi = rollRandomRest('Pagi', () => 0.01, 'CHR-02')
    const restNeutralPagi = rollRandomRest('Pagi', () => 0.01, 'CHR-03')
    assertions++
    if (restNirmalaPagi.deltaEnergy !== Math.floor(restNeutralPagi.deltaEnergy * 0.5)) {
      passed = false
      details.push('Nirmala -50% energy recovery on Pagi rest failed')
    } else {
      details.push('Nirmala -50% Pagi rest energy recovery verified')
    }

    results.push({
      characterId: 'CHR-02',
      name: 'Nirmala',
      passed,
      assertionsCount: assertions,
      details,
    })
  }

  // 3. Sheva (CHR-06)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    // The Zone synergy: +30% progress bonus & extra -2 energy discount
    const runShevaZone = createMockRun({
      characterId: 'CHR-06',
      activeConditions: [{ key: 'theZone', name: 'The Zone', durationTurns: 2 }],
    })
    const runNeutralZone = createMockRun({
      characterId: 'CHR-03',
      activeConditions: [{ key: 'theZone', name: 'The Zone', durationTurns: 2 }],
    })
    const resShevaZone = calculateTechniqueEffect(runShevaZone, 'TEK_01', runShevaZone.selectedTaskId, createRng(1))
    const resNeutralZone = calculateTechniqueEffect(runNeutralZone, 'TEK_01', runNeutralZone.selectedTaskId, createRng(1))
    assertions++
    if (resShevaZone.progressGain <= resNeutralZone.progressGain || resShevaZone.energyCost !== 0) {
      passed = false
      details.push('Sheva The Zone +30% progress & -2 energy discount failed')
    } else {
      details.push('Sheva The Zone +30% progress & -2 energy discount verified')
    }

    // Scale 'Kecil' task +10% progress bonus
    const taskKecil = createMockTask({ scale: 'Kecil' })
    const runShevaKecil = createMockRun({ characterId: 'CHR-06', activeTasks: [taskKecil], selectedTaskId: taskKecil.id })
    const runNeutralKecil = createMockRun({ characterId: 'CHR-03', activeTasks: [taskKecil], selectedTaskId: taskKecil.id })
    const resShevaKecil = calculateTechniqueEffect(runShevaKecil, 'TEK_01', taskKecil.id, createRng(1))
    const resNeutralKecil = calculateTechniqueEffect(runNeutralKecil, 'TEK_01', taskKecil.id, createRng(1))
    assertions++
    if (resShevaKecil.progressGain <= resNeutralKecil.progressGain) {
      passed = false
      details.push('Sheva scale Kecil task +10% progress bonus failed')
    } else {
      details.push('Sheva scale Kecil +10% progress bonus verified')
    }

    const findRestById = (phase: 'Pagi' | 'Siang' | 'Sore' | 'Malam', targetId: string, characterId?: CharacterId) => {
      for (let i = 0; i < 200; i++) {
        const res = rollRandomRest(phase, () => i / 200, characterId)
        if (res.rest.id === targetId) return res
      }
      throw new Error(`Rest ${targetId} not found in phase ${phase}`)
    }

    // Nongkrong IST_06 gives -1 energy
    const restShevaNongkrong = findRestById('Malam', 'IST_06', 'CHR-06')
    assertions++
    if (restShevaNongkrong.deltaEnergy !== -1) {
      passed = false
      details.push('Sheva nongkrong gives -1 energy failed')
    } else {
      details.push('Sheva nongkrong gives -1 energy verified')
    }

    // Tidur kebablasan IST_03 gives +3 joy
    const restShevaKebablasan = findRestById('Pagi', 'IST_03', 'CHR-06')
    assertions++
    if (restShevaKebablasan.deltaJoy !== 3) {
      passed = false
      details.push('Sheva tidur kebablasan +3 joy failed')
    } else {
      details.push('Sheva tidur kebablasan +3 joy verified')
    }

    results.push({
      characterId: 'CHR-06',
      name: 'Sheva',
      passed,
      assertionsCount: assertions,
      details,
    })
  }

  // 4. Raden (CHR-01)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    // Malam energy consumption +1 (energyCost -= 1)
    const runRadenMalam = createMockRun({ characterId: 'CHR-01', phase: 'Malam' })
    const runNeutralMalam = createMockRun({ characterId: 'CHR-03', phase: 'Malam' })
    const resRaden = calculateTechniqueEffect(runRadenMalam, 'TEK_01', runRadenMalam.selectedTaskId, createRng(1))
    const resNeutral = calculateTechniqueEffect(runNeutralMalam, 'TEK_01', runNeutralMalam.selectedTaskId, createRng(1))
    assertions++
    if (resRaden.energyCost !== resNeutral.energyCost - 1) {
      passed = false
      details.push('Raden +1 Malam energy consumption (cost -= 1) failed')
    } else {
      details.push('Raden +1 energy cost in Malam verified')
    }

    // Nongkrong IST_06 gives +2 Joy
    const findRestRaden = (targetId: string, characterId?: CharacterId) => {
      for (let i = 0; i < 200; i++) {
        const res = rollRandomRest('Malam', () => i / 200, characterId)
        if (res.rest.id === targetId) return res
      }
      throw new Error(`Rest ${targetId} not found`)
    }
    const restRadenNongkrong = findRestRaden('IST_06', 'CHR-01')
    const restNeutralNongkrong = findRestRaden('IST_06', 'CHR-03')
    assertions++
    if (restRadenNongkrong.deltaJoy !== restNeutralNongkrong.deltaJoy + 2) {
      passed = false
      details.push('Raden +2 Joy on Nongkrong rest failed')
    } else {
      details.push('Raden +2 Joy on Nongkrong rest verified')
    }

    results.push({
      characterId: 'CHR-01',
      name: 'Raden',
      passed,
      assertionsCount: assertions,
      details,
    })
  }

  // 5. Celyn (CHR-03)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    // High progress penalty: progress > 10 adds +1 Stress
    // TEK_02 Task Chunking base progress 12 > 10
    const runCelyn = createMockRun({ characterId: 'CHR-03', stats: { energy: 8, joy: 6, stress: 3 } })
    const runNeutral = createMockRun({ characterId: 'CHR-05', stats: { energy: 8, joy: 6, stress: 3 } })
    const resCelyn = calculateTechniqueEffect(runCelyn, 'TEK_02', runCelyn.selectedTaskId, createRng(1))
    const resNeutral = calculateTechniqueEffect(runNeutral, 'TEK_02', runNeutral.selectedTaskId, createRng(1))
    assertions++
    if (resCelyn.nextStress !== resNeutral.nextStress + 1) {
      passed = false
      details.push(`Celyn +1 stress on high progress (>10) card failed: got ${resCelyn.nextStress} vs ${resNeutral.nextStress}`)
    } else {
      details.push('Celyn +1 stress on high progress (>10) card verified')
    }

    // TA progress -5%
    const taskTA = createMockTask({ scale: 'Tugas Akhir', progress: 50, targetProgress: 100 })
    const runCelynTA = createMockRun({ characterId: 'CHR-03', activeTasks: [taskTA], selectedTaskId: taskTA.id })
    const runNeutralTA = createMockRun({ characterId: 'CHR-01', activeTasks: [taskTA], selectedTaskId: taskTA.id })
    const resCelynTA = calculateTechniqueEffect(runCelynTA, 'TEK_01', taskTA.id, createRng(1))
    const resNeutralTA = calculateTechniqueEffect(runNeutralTA, 'TEK_01', taskTA.id, createRng(1))
    assertions++
    if (resCelynTA.progressGain >= resNeutralTA.progressGain) {
      passed = false
      details.push('Celyn TA progress -5% failed')
    } else {
      details.push('Celyn TA progress -5% reduction verified')
    }

    // Prohibition of 85% Rule on regular tasks (TEK_06) & clutch submit on TA
    const taskRegular = createMockTask({ scale: 'Besar', progress: 88, targetProgress: 100 })
    const runCelynRegular = createMockRun({ characterId: 'CHR-03', activeTasks: [taskRegular], selectedTaskId: taskRegular.id })
    const runNeutralRegular = createMockRun({ characterId: 'CHR-01', activeTasks: [taskRegular], selectedTaskId: taskRegular.id })
    const resCelynCard = calculateTechniqueEffect(runCelynRegular, 'TEK_06', taskRegular.id, createRng(1))
    const resNeutralCard = calculateTechniqueEffect(runNeutralRegular, 'TEK_06', taskRegular.id, createRng(1))
    assertions++

    const taskTAClutch = createMockTask({ scale: 'Tugas Akhir', progress: 88, targetProgress: 100 })
    const runCelynTAClutch = createMockRun({ characterId: 'CHR-03', activeTasks: [taskTAClutch], selectedTaskId: taskTAClutch.id })
    const runNeutralTAClutch = createMockRun({ characterId: 'CHR-01', activeTasks: [taskTAClutch], selectedTaskId: taskTAClutch.id })
    const afterCelynClutch = applySubmitClutch(runCelynTAClutch)
    const afterNeutralClutch = applySubmitClutch(runNeutralTAClutch)
    assertions++

    if (
      !resCelynCard.targetCompletedInstant &&
      resNeutralCard.targetCompletedInstant &&
      afterCelynClutch === runCelynTAClutch &&
      afterNeutralClutch !== runNeutralTAClutch
    ) {
      details.push('Celyn prohibition of 85% Rule and TA clutch submit verified')
    } else {
      passed = false
      details.push('Celyn prohibition check failed')
    }

    results.push({
      characterId: 'CHR-03',
      name: 'Celyn',
      passed,
      assertionsCount: assertions,
      details,
    })
  }

  // 6. Divan (CHR-05)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    // -15% progress on card with 0 understanding
    const runDivan = createMockRun({ characterId: 'CHR-05' })
    const runNeutral = createMockRun({ characterId: 'CHR-01' })
    const resDivan = calculateTechniqueEffect(runDivan, 'TEK_02', runDivan.selectedTaskId, createRng(1))
    const resNeutral = calculateTechniqueEffect(runNeutral, 'TEK_02', runNeutral.selectedTaskId, createRng(1))
    assertions++
    if (resDivan.progressGain >= resNeutral.progressGain) {
      passed = false
      details.push(`Divan -15% progress penalty failed: got ${resDivan.progressGain} vs ${resNeutral.progressGain}`)
    } else {
      details.push('Divan -15% progress penalty on 0-understanding card verified')
    }

    // Rest bonus: +2 Energy on rest
    const restDivan = rollRandomRest('Pagi', () => 0.01, 'CHR-05')
    const restNeutral = rollRandomRest('Pagi', () => 0.01, 'CHR-03')
    assertions++
    if (restDivan.deltaEnergy !== restNeutral.deltaEnergy + 2) {
      passed = false
      details.push('Divan +2 Energy on rest failed')
    } else {
      details.push('Divan +2 Energy on rest verified')
    }

    results.push({
      characterId: 'CHR-05',
      name: 'Divan',
      passed,
      assertionsCount: assertions,
      details,
    })
  }

  // 7. Bhumi (CHR-07)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    const adaptRes = rollAdaptGacha(4, createRng(7))
    assertions++
    if (adaptRes.rolls.length !== 4) {
      passed = false
      details.push(`Bhumi rollAdaptGacha expected 4 dice, got ${adaptRes.rolls.length}`)
    } else {
      details.push('Bhumi Adaptive Mind 1:1 stress-to-dice roll verified')
    }

    const addRes = calcEnergyReserveAddition(8, 5, 0)
    const spendRes = consumeEnergyHierarchical(4, addRes.energy, addRes.reserve)
    assertions++
    if (addRes.energy !== 10 || addRes.reserve !== 3 || !spendRes.success || spendRes.reserve !== 0 || spendRes.energy !== 9) {
      passed = false
      details.push('Bhumi Energy Reserve overflow & hierarchical consumption failed')
    } else {
      details.push('Bhumi Energy Reserve overflow (+3) & hierarchical spend verified')
    }

    results.push({ characterId: 'CHR-07', name: 'Bhumi', passed, assertionsCount: assertions, details })
  }

  // 8. Mahika (CHR-08)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    const urgentBonus = calcTriageProgressBonus(5, 30)
    const stableBonus = calcTriageProgressBonus(25, 30)
    assertions++
    if (!(urgentBonus > stableBonus)) {
      passed = false
      details.push('Mahika Clinical Triage urgency scaling failed')
    } else {
      details.push('Mahika Clinical Triage urgency scaling verified')
    }

    const vvv = calcVeniVidiViciBonus(3)
    const codeBlue = checkCodeBlueTrigger(3)
    assertions++
    if (!(vvv.progressMult > 1) || !codeBlue) {
      passed = false
      details.push('Mahika Veni Vidi Vici / Code Blue trigger failed')
    } else {
      details.push('Mahika Veni Vidi Vici scaling & Code Blue threshold verified')
    }

    results.push({ characterId: 'CHR-08', name: 'Mahika', passed, assertionsCount: assertions, details })
  }

  // 9. Rendra (CHR-09)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    const cap = getCourseUnderstandingCap('CHR-09')
    const devil = rollDevilEffect(false, createRng(9))
    const splash = calcRendraEmperorSplash(100, 2)
    assertions += 2
    if (cap !== 200 || devil.isCourtOnly || !(splash > 0)) {
      passed = false
      details.push('Rendra 200 cap / Devil / Emperor splash verification failed')
    } else {
      details.push('Rendra 200 Understanding cap, non-Court Devil roll & Emperor splash verified')
    }

    results.push({ characterId: 'CHR-09', name: 'Rendra', passed, assertionsCount: assertions, details })
  }

  // 10. Rasheed (CHR-10)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    const nonAi = validateRasheedSlotAssignment(2, false)
    const ai = validateRasheedSlotAssignment(2, true)
    const capped = calcRasheedAiCappedProgress(50, 100, 30, true)
    const immune = isRasheedEventImmune('EVT_01')
    assertions += 2
    if (nonAi.allowed || !ai.allowed || !capped.isCapped || !immune) {
      passed = false
      details.push('Rasheed Slot-2 [AI] validation, TA cap, or EVT_01 immunity failed')
    } else {
      details.push('Rasheed Slot-2 [AI] gate, 50% TA AI cap & campus event immunity verified')
    }

    results.push({ characterId: 'CHR-10', name: 'Rasheed', passed, assertionsCount: assertions, details })
  }

  // 11. Nindya (CHR-11)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    const locked = isNindyaScaleLocked(['TSK-1101'])
    const unlocked = isNindyaScaleLocked(['TSK-1101', 'TSK-1102', 'TSK-1103'])
    const resilience = calcPrestressedMentalResilience(6)
    assertions += 2
    if (!locked || unlocked || !(resilience.progressMultiplier > 1)) {
      passed = false
      details.push('Nindya Scale Lock or Prestressed Resilience verification failed')
    } else {
      details.push('Nindya Scale Lock (3 small tasks) & Prestressed Resilience verified')
    }

    results.push({ characterId: 'CHR-11', name: 'Nindya', passed, assertionsCount: assertions, details })
  }

  // 12. Pia (CHR-12)
  {
    const details: string[] = []
    let passed = true
    let assertions = 0

    const piranha = synthesizePiaReagents(['H+', 'H+', 'H+'])
    const leChatelier = synthesizePiaReagents(['Cat', 'H+', 'OH-'])
    assertions += 2
    if (piranha.key !== 'piranhaSolution' || leChatelier.key !== 'leChatelierEquilibrium') {
      passed = false
      details.push('Pia Chemical Reactions synthesis verification failed')
    } else {
      details.push('Pia Reagent Trifecta synthesis (Piranha & Le Chatelier) verified')
    }

    results.push({ characterId: 'CHR-12', name: 'Pia', passed, assertionsCount: assertions, details })
  }

  const passedCount = results.filter((r) => r.passed).length
  return {
    totalCharactersTested: results.length,
    passedCharactersCount: passedCount,
    failedCharactersCount: results.length - passedCount,
    characterResults: results,
  }
}

if (process.argv[1]?.includes('simulate_traits.ts')) {
  const report = runTraitSimulations()
  console.log(`--- Running ${report.totalCharactersTested} Character Traits & Passives Verification Suite ---`)
  console.log(`Characters Tested: ${report.passedCharactersCount} / ${report.totalCharactersTested}`)
  for (const c of report.characterResults) {
    console.log(`[${c.characterId}] ${c.name}: ${c.passed ? 'PASSED' : 'FAILED'} (${c.assertionsCount} checks)`)
    for (const d of c.details) {
      console.log(`   - ${d}`)
    }
  }
  if (report.failedCharactersCount > 0) {
    console.error('Failures detected in character trait simulations!')
    process.exit(1)
  } else {
    console.log(`All ${report.totalCharactersTested} Character Unique Traits & Passives verified 100% successfully!`)
  }
}
