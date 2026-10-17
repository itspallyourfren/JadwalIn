// game/scripts/simulate_events.ts - Comprehensive 12 Campus Events & 17 Status Modifiers Verification
import eventJson from '../src/data/event_kampus.json'
import type {
  ActiveRunState,
  CampusEventChoice,
  CampusEventData,
  ConditionState,
  EventId,
  TaskId,
  TaskRunState,
} from '../src/data/types'
import {
  applyEventRestModifiers,
  applyEventTechniqueModifiers,
  EVENT_CONDITION_MODIFIERS,
  parseSpecialStatus,
} from '../src/engine/campusEvent'
import { applyCampusEventChoice } from '../src/store/gameActionsHelper'

export interface EventChoiceVerification {
  choiceLabel: string
  statsOk: boolean
  taskProgressOk: boolean
  conditionRegistered: boolean
  notes: string[]
}

export interface SingleEventResult {
  id: EventId
  title: string
  passed: boolean
  choiceA: EventChoiceVerification
  choiceB: EventChoiceVerification
}

export interface EventSimulationReport {
  totalEventsTested: number
  passedEventsCount: number
  failedEventsCount: number
  results: SingleEventResult[]
  totalStatusModifiersTested: number
  passedStatusModifiersCount: number
  modifierResults: Array<{ key: string; passed: boolean; note: string }>
}

const createMockTask = (overrides?: Partial<TaskRunState>): TaskRunState => ({
  id: 'TSK-EVT-01' as TaskId,
  characterId: 'CHR-01',
  name: 'Tugas Event Test',
  course: 'Komunikasi Massa',
  scale: 'Besar',
  targetProgress: 100,
  progress: 30,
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
  const taskBesar = createMockTask({ id: 'TSK-BESAR-01' as TaskId, scale: 'Besar', progress: 20 })
  const taskTA = createMockTask({ id: 'TSK-TA-01' as TaskId, scale: 'Tugas Akhir', progress: 40 })
  const taskSedang = createMockTask({ id: 'TSK-SEDANG-01' as TaskId, scale: 'Sedang', progress: 25 })
  const taskKecil = createMockTask({ id: 'TSK-KECIL-01' as TaskId, scale: 'Kecil', progress: 10 })
  return {
    seed: 42,
    rngState: 42,
    gameState: 'STATE_CAMPUS_EVENT',
    characterId: 'CHR-01',
    cycle: 2,
    phase: 'Siang',
    stats: { energy: 7, joy: 6, stress: 3 },
    activeTasks: [taskBesar, taskTA, taskSedang, taskKecil],
    pinnedTaskIds: [taskBesar.id, taskTA.id, taskSedang.id],
    modalQueue: [],
    pendingPinSwapTaskId: null,
    courseUnderstanding: { 'Komunikasi Massa': 30 },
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
    selectedTaskId: taskBesar.id,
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

function verifyChoice(
  choice: CampusEventChoice,
  eventTitle: string,
  baseRun: ActiveRunState
): EventChoiceVerification {
  const notes: string[] = []
  const nextRun = applyCampusEventChoice(baseRun, choice, eventTitle)

  // 1. Verify Stats Clamping & Application
  const expectedEnergy = Math.max(0, Math.min(10, baseRun.stats.energy + choice.energy))
  const expectedJoy = Math.max(0, Math.min(10, baseRun.stats.joy + choice.joy))
  const expectedStress = Math.max(0, Math.min(10, baseRun.stats.stress + choice.stress))
  const statsOk =
    nextRun.stats.energy === expectedEnergy &&
    nextRun.stats.joy === expectedJoy &&
    nextRun.stats.stress === expectedStress

  if (!statsOk) {
    notes.push(
      `Stats mismatch: got (${nextRun.stats.energy},${nextRun.stats.joy},${nextRun.stats.stress}) vs expected (${expectedEnergy},${expectedJoy},${expectedStress})`
    )
  }

  // 2. Verify Task Progress if applicable
  let taskProgressOk = true
  if (choice.progress !== 0 && choice.targetScope !== 'Tidak Ada') {
    const updatedAny = nextRun.activeTasks.some((t, i) => t.progress !== baseRun.activeTasks[i].progress)
    if (!updatedAny) {
      taskProgressOk = false
      notes.push(`Task progress was not updated despite choice.progress = ${choice.progress}`)
    }
  }

  // 3. Verify Special Status parsing & registration
  let conditionRegistered = true
  const parsed = parseSpecialStatus(choice.specialStatus, baseRun.cycle)
  if (parsed) {
    const found = nextRun.activeConditions?.some((c) => c.key === parsed.key)
    if (!found) {
      conditionRegistered = false
      notes.push(`Condition ${parsed.key} was not registered in activeConditions`)
    }
  }

  return {
    choiceLabel: choice.label,
    statsOk,
    taskProgressOk,
    conditionRegistered,
    notes,
  }
}

export function runEventSimulations(): EventSimulationReport {
  const events = eventJson as CampusEventData[]
  const results: SingleEventResult[] = []

  // 1. Verify all 12 events
  for (const evt of events) {
    const baseRun = createMockRun({ pendingEventId: evt.id })
    const resA = verifyChoice(evt.choiceA, evt.title, baseRun)
    const resB = verifyChoice(evt.choiceB, evt.title, baseRun)
    const passed =
      resA.statsOk &&
      resA.taskProgressOk &&
      resA.conditionRegistered &&
      resB.statsOk &&
      resB.taskProgressOk &&
      resB.conditionRegistered

    results.push({
      id: evt.id,
      title: evt.title,
      passed,
      choiceA: resA,
      choiceB: resB,
    })
  }

  // 2. Verify all 17 status modifiers
  const modifierKeys = Object.keys(EVENT_CONDITION_MODIFIERS)
  const modifierResults: Array<{ key: string; passed: boolean; note: string }> = []

  const dummyStats = { energy: 7, joy: 6, stress: 4 }
  const taskBesar = createMockTask({ scale: 'Besar', targetProgress: 100, progress: 20 })
  const taskTA = createMockTask({ scale: 'Tugas Akhir', targetProgress: 100, progress: 50 })
  const taskKecil = createMockTask({ scale: 'Kecil', targetProgress: 50, progress: 10 })

  for (const key of modifierKeys) {
    let passed = true
    let note = 'Passed modifier calculation'

    try {
      const cond: ConditionState = { key, name: key, durationTurns: 3 }

      // Test card technique modifier
      const baseOutput = {
        progressGain: 10,
        extraUnderstanding: 6,
        energyCost: -3,
        nextJoy: 6,
        nextStress: 4,
      }

      const modOutputBesar = applyEventTechniqueModifiers([cond], 'Siang', taskBesar, dummyStats, baseOutput)
      const modOutputPagi = applyEventTechniqueModifiers([cond], 'Pagi', taskBesar, dummyStats, baseOutput)
      const modOutputMalam = applyEventTechniqueModifiers([cond], 'Malam', taskBesar, dummyStats, baseOutput)
      const modOutputTA = applyEventTechniqueModifiers([cond], 'Siang', taskTA, dummyStats, baseOutput)
      const modOutputKecil = applyEventTechniqueModifiers([cond], 'Siang', taskKecil, dummyStats, baseOutput)

      // Test rest modifier
      const baseRest = { deltaJoy: 3, deltaStress: -2 }
      const restOutput = applyEventRestModifiers([cond], baseRest)

      switch (key) {
        case 'evt_pemahaman_dangkal':
          if (modOutputBesar.extraUnderstanding !== 4) passed = false
          break
        case 'evt_fondasi_teori_kuat':
          if (modOutputBesar.extraUnderstanding !== 7) passed = false
          break
        case 'evt_fokus_tunggal':
          if (modOutputBesar.progressGain !== 12 || modOutputTA.progressGain !== 12 || modOutputKecil.progressGain !== 10) {
            passed = false
          }
          break
        case 'evt_referensi_lengkap':
          if (modOutputBesar.extraUnderstanding !== 8) passed = false
          break
        case 'evt_mood_booster':
          if (modOutputBesar.nextJoy !== 7 || modOutputBesar.energyCost !== -4) passed = false
          break
        case 'evt_konsentrasi_penuh':
          if (modOutputBesar.extraUnderstanding !== 8) passed = false
          break
        case 'evt_solo_carry':
          // 5% of targetProgress(100) = 5 -> progressGain 15, energyCost -4, stress 5
          if (modOutputBesar.progressGain !== 15 || modOutputBesar.energyCost !== -4 || modOutputBesar.nextStress !== 5) {
            passed = false
          }
          break
        case 'evt_drama_kelompok':
          if (modOutputBesar.nextJoy !== 5 || modOutputBesar.energyCost !== -2) passed = false
          break
        case 'evt_recharge_sosial':
          if (modOutputPagi.extraUnderstanding !== 4) passed = false
          break
        case 'evt_fomo_tongkrongan':
          if (modOutputKecil.nextJoy !== 5 || modOutputKecil.energyCost !== -2 || modOutputBesar.energyCost !== -3) {
            passed = false
          }
          break
        case 'evt_teknisi_mandiri':
          if (modOutputBesar.extraUnderstanding !== 8) passed = false
          break
        case 'evt_masa_pemulihan':
          if (restOutput.deltaJoy !== 5 || restOutput.deltaStress !== -4 || modOutputMalam.progressGain !== 5) {
            passed = false
          }
          break
        case 'evt_tubuh_ringkih':
          if (modOutputBesar.energyCost !== -4) passed = false
          break
        case 'evt_uang_saku_tebal':
          if (restOutput.deltaJoy !== 5 || modOutputBesar.progressGain !== 8) passed = false
          break
        case 'evt_kompak_bareng_tim':
          if (modOutputBesar.energyCost !== -2 || modOutputKecil.energyCost !== -3) passed = false
          break
        case 'evt_pengalaman_industri':
          if (modOutputBesar.nextStress !== 3) passed = false
          break
        case 'evt_fokus_kelulusan':
          if (modOutputTA.progressGain !== 13 || modOutputBesar.progressGain !== 10) passed = false
          break
      }

      if (!passed) {
        note = `Assertion failed on values for modifier: ${key}`
      }
    } catch (err: any) {
      passed = false
      note = `Error evaluating modifier ${key}: ${err.message}`
    }

    modifierResults.push({ key, passed, note })
  }

  const passedEvents = results.filter((r) => r.passed).length
  const passedModifiers = modifierResults.filter((m) => m.passed).length

  return {
    totalEventsTested: events.length,
    passedEventsCount: passedEvents,
    failedEventsCount: events.length - passedEvents,
    results,
    totalStatusModifiersTested: modifierKeys.length,
    passedStatusModifiersCount: passedModifiers,
    modifierResults,
  }
}

if (process.argv[1]?.includes('simulate_events.ts')) {
  console.log('--- Running 12 Campus Events & 17 Status Modifiers Verification Suite ---')
  const report = runEventSimulations()
  console.log(`Events Tested: ${report.passedEventsCount} / ${report.totalEventsTested}`)
  console.log(`Status Modifiers Tested: ${report.passedStatusModifiersCount} / ${report.totalStatusModifiersTested}`)
  if (report.failedEventsCount > 0 || report.passedStatusModifiersCount !== report.totalStatusModifiersTested) {
    console.error('Failures detected in event simulations!')
    process.exit(1)
  } else {
    console.log('All 12 Campus Events and 17 Status Modifiers passed 100% successfully!')
  }
}
