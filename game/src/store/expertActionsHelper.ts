// src/store/expertActionsHelper.ts - Modular Action Handlers for Expert Characters (CHR-07 .. CHR-12)
import {
  BHUMI_ADAPT_DRAW_CHANCE,
  BHUMI_OVERWHELMED_DURATION_CYCLES,
  HAND_SIZE,
  MAHIKA_CRITICAL_MAX_STACKS,
  NINDYA_ASSISTANCE_PROGRESS_THRESHOLD,
  RENDRA_DEVIL_REAL_CHANCE,
  RASHEED_AI_DRIFT_MIN_PER_PHASE,
  RASHEED_AI_DRIFT_MAX_PER_PHASE,
} from '../data/constants'
import type {
  ActionLogEntry, ActiveModalType, ActiveRunState, AdaptOutcomeData, AiIssueType, ConditionState, CriticalNoticeType,
  GameStoreState, LecturerAssistanceResult, Phase, PiaReagent, PlayerStats,
  TaskId, TaskRunState, TechniqueId,
} from '../data/types'
import {
  applyCarpeDiemModifiers, applyJudgementModifiers, applyOverwhelmedStatClamps,
  applyStudioHangoverClamps, calcEnergyReserveAddition, calcLecturerAssistanceOdds,
  calcRasheedAiAutonomousProgress, calcRasheedAiContinuousUnderstanding, calcRendraEmperorSplash, calcTriageProgressBonus,
  checkDevilDisguise, checkOverwhelmedTrigger, checkPrerequisitesMet, checkTheCourtTrigger, clampCourseUnderstanding,
  consumeEnergyHierarchical, distributeEmperorSplash, executeRevival, isNindyaScaleLocked,
  rollAdaptGacha, rollDevilEffect, rollLecturerAssistance, rollRasheedAiDrift,
  rollRevivalDraw, rollTarotVariant, rollTheCourtCards,
  synthesizePiaReagents, validateRasheedSlotAssignment, type DevilEffect, type ReagentType,
} from '../engine/expertMechanics'
import { clampStat, getChapter, getCourseUnderstandingCap } from '../engine/formula'
import { createRng } from '../engine/rng'
import tugasJson from '../data/tugas_karakter.json'

export { rollRevivalDraw }

export type ExpertStoreGet = () => GameStoreState & {
  drawPhaseHand: () => void
  resolveFinalRun: () => void
  [key: string]: any
}
export type ExpertStoreSet = (
  partial:
    | Partial<GameStoreState & Record<string, any>>
    | ((state: GameStoreState & Record<string, any>) => Partial<GameStoreState & Record<string, any>>)
) => void

export type ExpertActions = {
  playAdaptCard: () => void; activateAdapt: () => void; dismissAdaptOutcome: () => void; consumeEnergyWithReserve: (cost: number) => boolean
  tickOverwhelmedCycle: () => void; triggerCodeBlue: () => void; executeRevivalAction: () => void; activateRevival: () => void
  applyMahikaTriageBonus: (taskId: TaskId) => number; incrementCriticalStack: () => void; drawTheCourtCardAction: () => void
  resolveCourtCardAction: (cardIndex: number) => void; resolveCourtChoice: (cardIndex: number) => void
  applyDevilHandDisguise: () => void; applyJokerHandDisguise: () => void; assignRasheedDocketSlot: (slot: 1 | 2, taskId: TaskId | null) => boolean
  setAiSlotTask: (taskId: TaskId | null) => void; tickRasheedAiTurn: () => void; resolveSudokuSolution: (solved: boolean) => void
  resolveSudokuDebug: (solved: boolean) => void; openSudokuDebug: () => void; requestSudokuHintAction: () => { row: number; col: number; val: number } | null
  dismissSudokuDebug: () => boolean
  requestLecturerAssistanceAction: (taskId: TaskId) => LecturerAssistanceResult | null; requestLecturerAssistance: (taskId: TaskId) => LecturerAssistanceResult | null
  applyStudioCharrette: () => void; applyStudioHangover: () => void
  synthesizeChapterReagents: (reagents: [PiaReagent, PiaReagent, PiaReagent] | [ReagentType, ReagentType, ReagentType]) => void
  synthesizePiaReaction: (reagents: [PiaReagent, PiaReagent, PiaReagent] | [ReagentType, ReagentType, ReagentType]) => void
  openCriticalNotice: (noticeType: CriticalNoticeType) => void; dismissCriticalNotice: () => void
  debugSetExpertState: (patch: Partial<ActiveRunState>) => void
}

const pushModal = (queue: ActiveModalType[] | undefined, modal: ActiveModalType): ActiveModalType[] => [
  ...(queue ?? []).filter((m) => m !== modal), modal,
]
const popModal = (queue: ActiveModalType[] | undefined, modal: ActiveModalType): ActiveModalType[] =>
  (queue ?? []).filter((m) => m !== modal)

// --- Permission Guards & Hand Modifiers ---

export const expertCanPinTask = (run: ActiveRunState, taskId: TaskId): boolean => {
  if (run.characterId === 'CHR-08' || run.characterId === 'CHR-10') {
    const target = run.activeTasks.find((t) => t.id === taskId)
    const raw = (tugasJson as Array<{ id: string; prerequisiteTaskIds?: string[] }>).find((rt) => rt.id === taskId)
    const prereqs = target?.prerequisiteTaskIds ?? raw?.prerequisiteTaskIds
    if (prereqs && prereqs.length > 0) {
      const completed = run.activeTasks.filter((t) => t.status === 'COMPLETED').map((t) => t.id)
      if (!checkPrerequisitesMet(prereqs, completed)) return false
    }
  }
  if (run.characterId === 'CHR-11' && isNindyaScaleLocked(run.activeTasks)) {
    const target = run.activeTasks.find((t) => t.id === taskId)
    if (target && target.scale !== 'Kecil') return false
  }
  return true
}

export const expertCanClutchSubmit = (run: ActiveRunState): boolean => run.characterId !== 'CHR-08'

export type ModifiedDrawnHandResult = {
  hand: TechniqueId[]
  disguise: {
    slotIndex: number
    originalTechniqueId: TechniqueId
    isRealDevil: boolean
    devilEffect: DevilEffect | null
  } | null
}

export const applyDevilDisguiseToHand = (
  hand: readonly TechniqueId[],
  rng: () => number,
  deckCards?: readonly TechniqueId[]
): {
  hand: TechniqueId[]
  disguise: {
    slotIndex: number
    originalTechniqueId: TechniqueId
    isRealDevil: boolean
    devilEffect: DevilEffect | null
  } | null
} => {
  if (hand.length === 0) return { hand: [...hand], disguise: null }
  const nextHand = [...hand]
  const firstDevilIdx = nextHand.indexOf('TEK_38')

  // Rule: Outside The Court, at most ONE (1) The Devil can exist in hand!
  if (firstDevilIdx >= 0) {
    // If multiple TEK_38 exist (e.g. from corrupt state or past leak), sanitize them
    for (let i = 0; i < nextHand.length; i++) {
      if (i !== firstDevilIdx && nextHand[i] === 'TEK_38') {
        const replacement = deckCards?.find((c) => c !== 'TEK_38') ?? 'TEK_01'
        nextHand[i] = replacement
      }
    }

    const isRealDevil = rng() < RENDRA_DEVIL_REAL_CHANCE
    const candidates = deckCards?.filter((c) => c !== 'TEK_38') ?? ['TEK_01', 'TEK_03', 'TEK_04']
    const originalTechniqueId = candidates[Math.floor(rng() * candidates.length)] ?? 'TEK_01'

    return {
      hand: nextHand,
      disguise: {
        slotIndex: firstDevilIdx,
        originalTechniqueId,
        isRealDevil,
        devilEffect: isRealDevil ? rollDevilEffect(false, rng) : null,
      },
    }
  }

  // If hand does NOT contain TEK_38, roll 30% disguise chance
  if (!checkDevilDisguise(rng)) {
    return { hand: nextHand, disguise: null }
  }

  const disguisedSlot = Math.floor(rng() * nextHand.length)
  const isRealDevil = rng() < RENDRA_DEVIL_REAL_CHANCE
  const originalTechniqueId = nextHand[disguisedSlot]
  nextHand[disguisedSlot] = 'TEK_38'

  return {
    hand: nextHand,
    disguise: {
      slotIndex: disguisedSlot,
      originalTechniqueId,
      isRealDevil,
      devilEffect: isRealDevil ? rollDevilEffect(false, rng) : null,
    },
  }
}
export const applyJokerDisguiseToHand = (hand: readonly TechniqueId[], rng: () => number, deckCards?: readonly TechniqueId[]): TechniqueId[] => {
  return applyDevilDisguiseToHand(hand, rng, deckCards).hand
}

export const expertModifyDrawnHand = (
  run: ActiveRunState,
  hand: TechniqueId[],
  rng: () => number,
  isReroll: boolean = false
): ModifiedDrawnHandResult => {
  let nextHand = [...hand]
  let disguise: ModifiedDrawnHandResult['disguise'] = null

  if (run.characterId === 'CHR-08' && run.isCodeBlue) {
    const isGuaranteedRevival = (run.codeBluePhasesCount ?? 0) >= 1
    nextHand = (isGuaranteedRevival || rollRevivalDraw(rng)) ? ['TEK_37'] : []
  }
  if (
    run.characterId === 'CHR-07' &&
    !run.isOverwhelmed &&
    !run.adaptUsedThisCycle &&
    !run.actionHistory?.some((l) => l.cycle === run.cycle && l.techniqueId === 'TEK_36') &&
    !nextHand.includes('TEK_36') &&
    !isReroll
  ) {
    if (rng() < BHUMI_ADAPT_DRAW_CHANCE) {
      if (nextHand.length > HAND_SIZE) {
        nextHand = nextHand.slice(0, HAND_SIZE)
      }
      nextHand = [...nextHand, 'TEK_36']
    }
  }
  if (run.characterId === 'CHR-11') {
    nextHand = nextHand.filter((id) => id !== 'TEK_02')
  }
  if (run.characterId === 'CHR-09') {
    if (run.isTheCourt || (run.courtCards && run.courtCards.length > 0)) {
      nextHand = ['TEK_38', 'TEK_38', 'TEK_38', 'TEK_38', 'TEK_38']
    } else if (nextHand.length > 0) {
      const res = applyDevilDisguiseToHand(nextHand, rng, run.deck)
      nextHand = res.hand
      disguise = res.disguise
    }
  }
  return { hand: nextHand, disguise }
}

// --- CHR-07 Bhumi Actions ---

export const expertPlayAdaptCard = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-07' || run.stats.stress <= 0 || run.isOverwhelmed) return

  const rng = createRng(run.seed + run.cycle * 31 + run.stats.stress * 17)
  const gacha = rollAdaptGacha(run.stats.stress, rng)
  const { energy, reserve } = calcEnergyReserveAddition(run.stats.energy, gacha.energyGained, run.energyReserve ?? 0)
  const reserveGained = reserve - (run.energyReserve ?? 0)
  const joy = clampStat(run.stats.joy + gacha.joyGained)

  let activeConditions = [...(run.activeConditions ?? [])]
  if (gacha.consciousBuff) {
    activeConditions = [
      ...activeConditions.filter((c) => c.key !== 'buff_conscious'),
      { key: 'buff_conscious', name: 'Conscious (+15% Pemahaman)', durationTurns: 4 },
    ]
  } else if (gacha.subconsciousBuff) {
    activeConditions = [
      ...activeConditions.filter((c) => c.key !== 'buff_subconscious'),
      { key: 'buff_subconscious', name: 'Subconscious (+20% Semua Efek)', durationTurns: 4 },
    ]
  }

  const adaptOutcome: AdaptOutcomeData = {
    initialStress: run.stats.stress,
    finalStress: gacha.finalStress,
    energyGained: energy - run.stats.energy,
    joyGained: joy - run.stats.joy,
    reserveGained,
    burdenAdded: gacha.burdenAdded,
    consciousBuff: gacha.consciousBuff,
    subconsciousBuff: gacha.subconsciousBuff,
    rolls: gacha.rolls,
  }

  const rollList = gacha.rolls.map((r) => `Dadu #${r.dieIndex}: ${r.label}`)

  const specialEffects: string[] = [
    ...rollList,
    reserveGained > 0 ? `+${reserveGained}⚡ dialirkan ke Cadangan Energi` : '',
    gacha.consciousBuff ? 'Kondisi Aktif: Conscious (+15% Pemahaman)' : '',
    gacha.subconsciousBuff ? 'Kondisi Aktif: Subconscious (+20% Semua Efek)' : '',
    `Beban Adaptasi bertambah +${gacha.burdenAdded} Stack`,
  ].filter(Boolean)

  const log: ActionLogEntry = {
    id: `log_adapt_${Date.now()}`,
    cycle: run.cycle,
    phase: run.phase,
    type: 'CARD',
    techniqueId: 'TEK_36',
    title: 'Adapt (TEK_36)',
    description: `Konversi ${run.stats.stress} Stres:\n• Stres: ${run.stats.stress} → ${gacha.finalStress}🔥\n• Energi: ${energy > run.stats.energy ? `+${energy - run.stats.energy}⚡` : '0⚡'}${reserveGained > 0 ? ` (+${reserveGained} Cadangan)` : ''}\n• Joy: ${joy > run.stats.joy ? `+${joy - run.stats.joy}😊` : '0😊'}\n• Beban Mental: +${gacha.burdenAdded} Stack`,
    deltaStats: {
      energy: energy - run.stats.energy,
      joy: joy - run.stats.joy,
      stress: gacha.finalStress - run.stats.stress,
    },
    specialEffects,
  }

  set({
    currentRun: {
      ...run,
      stats: { energy, joy, stress: gacha.finalStress },
      energyReserve: reserve,
      burdenStacks: (run.burdenStacks ?? 0) + gacha.burdenAdded,
      activeConditions,
      hand: run.hand.filter((id) => id !== 'TEK_36'),
      adaptUsedThisCycle: true,
      adaptOutcome,
      actionHistory: [log, ...(run.actionHistory ?? [])],
    },
  })
}

export const dismissAdaptOutcome = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || !run.adaptOutcome) return
  set({ currentRun: { ...run, adaptOutcome: null } })
}

export const expertConsumeEnergy = (set: ExpertStoreSet, get: ExpertStoreGet, cost: number): boolean => {
  const run = get().currentRun
  if (!run) return false
  const res = consumeEnergyHierarchical(cost, run.stats.energy, run.energyReserve ?? 0)
  if (!res.success) return false
  set({ currentRun: { ...run, stats: { ...run.stats, energy: res.energy }, energyReserve: res.reserve } })
  return true
}

export const expertTickOverwhelmed = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-07') return
  if (run.isOverwhelmed) {
    const left = (run.overwhelmedCyclesLeft ?? 1) - 1
    if (left <= 0) {
      set({
        currentRun: {
          ...run, isOverwhelmed: false, overwhelmedCyclesLeft: 0,
          activeConditions: (run.activeConditions ?? []).filter((c) => c.key !== 'overwhelmed'),
        },
      })
    } else {
      set({ currentRun: { ...run, overwhelmedCyclesLeft: left, stats: applyOverwhelmedStatClamps(run.stats) } })
    }
    return
  }
  const burdens = run.burdenStacks ?? 0
  if (burdens > 0) {
    const rng = createRng(run.seed + run.cycle * 19 + burdens * 3)
    if (checkOverwhelmedTrigger(burdens, rng)) {
      set({
        currentRun: {
          ...run, isOverwhelmed: true, overwhelmedCyclesLeft: BHUMI_OVERWHELMED_DURATION_CYCLES, burdenStacks: 0, energyReserve: 0,
          stats: applyOverwhelmedStatClamps(run.stats),
          modalQueue: pushModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE'),
        },
      })
    }
  }
}

// --- CHR-08 Mahika Actions ---

export const expertTriggerCodeBlue = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-08') return
  const hand: TechniqueId[] = rollRevivalDraw(createRng(run.seed + run.cycle * 47)) ? ['TEK_37'] : []
  const activeConditions = [
    ...(run.activeConditions ?? []).filter((c) => c.key !== 'code_blue'),
    { key: 'code_blue', name: 'Code Blue (Vitalitas Kritis)', durationTurns: 99 },
  ]
  set({
    currentRun: {
      ...run, isCodeBlue: true, criticalStacks: MAHIKA_CRITICAL_MAX_STACKS, codeBluePhasesCount: 0, stats: { ...run.stats, energy: 1, joy: 1 },
      hand, rerollsLeft: 0, activeConditions,
      modalQueue: pushModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE'),
    },
  })
}

export const expertExecuteRevival = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-08') return
  const res = executeRevival(run.stats.stress, run.stats.joy)
  const nextCycle = run.cycle + 1
  const isGameOver = nextCycle > 16

  set({
    currentRun: {
      ...run, isCodeBlue: false, criticalStacks: 0, codeBluePhasesCount: 0, burnoutStreak: 0,
      stats: { energy: 0, joy: res.newJoy, stress: res.newStress },
      cycle: isGameOver ? 16 : nextCycle, phase: 'Pagi',
      gameState: isGameOver ? 'STATE_FINALE_CLIMAX' : run.gameState,
      hand: [], activeConditions: (run.activeConditions ?? []).filter((c) => c.key !== 'code_blue'),
    },
  })
  if (!isGameOver) get().drawPhaseHand()
}

export const expertApplyTriageBonus = (get: ExpertStoreGet, taskId: TaskId): number => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-08') return 0
  const task = run.activeTasks.find((t) => t.id === taskId)
  if (!task) return 0
  return calcTriageProgressBonus(task.remainingBabak, task.unstartedBabakCount ?? 28)
}

export const expertIncrementCritical = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-08' || run.stats.stress < 10) return
  const nextStacks = (run.criticalStacks ?? 0) + 1
  set({ currentRun: { ...run, criticalStacks: nextStacks } })
  if (nextStacks >= MAHIKA_CRITICAL_MAX_STACKS) expertTriggerCodeBlue(set, get)
}

// --- CHR-09 Rendra Actions ---

export const expertDrawTheCourt = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-09' || run.cycle === 16 || run.phase !== 'Malam') return
  const hasBuff = (run.carpeDiemCyclesLeft ?? 0) > 0 || (run.judgementCyclesLeft ?? 0) > 0
  const rng = createRng(run.seed + run.cycle * 59 + (run.devilStacks ?? 0))
  if (!checkTheCourtTrigger(run.devilStacks ?? 0, run.cycle, run.phase, hasBuff, rng)) return
  const variant = rollTarotVariant(rng)
  const courtCards = rollTheCourtCards(variant, rng)
  const preservedDiscard = [...(run.discardPile ?? []), ...run.hand.filter((id) => id !== 'TEK_38')]
  set({
    currentRun: {
      ...run,
      devilStacks: 0,
      isTheCourt: true,
      courtVariant: variant,
      courtCards,
      hand: ['TEK_38', 'TEK_38', 'TEK_38', 'TEK_38', 'TEK_38'],
      discardPile: preservedDiscard,
      modalQueue: pushModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE'),
    },
  })
}

export const expertResolveCourt = (set: ExpertStoreSet, get: ExpertStoreGet, cardIndex: number): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-09') return
  const cards = run.courtCards && run.courtCards.length > 0
    ? run.courtCards
    : rollTheCourtCards(rollTarotVariant(createRng(run.seed + run.cycle * 71)), createRng(run.seed + run.cycle * 71))
  const card = cards[cardIndex] ?? cards[0]
  let nextStats = { ...run.stats }
  let carpeDiemCyclesLeft = run.carpeDiemCyclesLeft ?? 0
  let judgementCyclesLeft = run.judgementCyclesLeft ?? 0
  let nextUnderstanding = { ...run.courseUnderstanding }

  const mul = card.multiplier || 1
  if (card.outcome === 'CARPE_DIEM') {
    carpeDiemCyclesLeft = 1
    const cd = applyCarpeDiemModifiers(nextStats)
    nextStats = { energy: cd.energy, joy: cd.joy, stress: cd.stress }
  } else if (card.outcome === 'JUDGEMENT') {
    judgementCyclesLeft = 1
    const jm = applyJudgementModifiers(nextStats)
    nextStats = { energy: jm.energy, joy: jm.joy, stress: jm.stress }
  } else if (card.devilEffect?.delta) {
    const delta = card.devilEffect.delta
    if (delta.energy) nextStats.energy = clampStat(nextStats.energy + delta.energy * mul)
    if (delta.joy) nextStats.joy = clampStat(nextStats.joy + delta.joy * mul)
    if (delta.stress) nextStats.stress = clampStat(nextStats.stress + delta.stress * mul)
    if (delta.understanding) {
      const targetCourse = run.activeTasks.find((t) => run.pinnedTaskIds?.includes(t.id))?.course ?? run.activeTasks[0]?.course ?? 'Hukum Pidana'
      const curU = nextUnderstanding[targetCourse] ?? 0
      nextUnderstanding[targetCourse] = clampCourseUnderstanding(curU + delta.understanding * mul, 'CHR-09')
    }
  }

  let nextTasks = run.activeTasks
  const totalU = Object.values(nextUnderstanding).reduce((sum, v) => sum + (v ?? 0), 0)
  const splashAmount = calcRendraEmperorSplash(totalU, mul)
  let emperorNotice = ''
  if (splashAmount > 0) {
    const splashRng = createRng(run.seed + run.cycle * 83 + cardIndex * 17)
    const splashRes = distributeEmperorSplash(nextTasks, splashAmount, splashRng)
    nextTasks = splashRes.updatedTasks
    emperorNotice = `\n👑 The Emperor: Splash +${splashAmount} progres (${mul}×) terbagi ke seluruh tugas!`
  }

  const baseDesc = card.outcome === 'CARPE_DIEM'
    ? `⚖️ Putusan Sidang: CARPE DIEM! (Pengali ${mul}×)\nEnergi dipulihkan ke 10, Joy berlipat ganda, dan Beban Mental dinetralkan!`
    : card.outcome === 'JUDGEMENT'
    ? `⚖️ Putusan Sidang: JUDGEMENT! (Pengali ${mul}×)\n${card.devilEffect?.desc ? `Hukuman Mahkamah: ${card.devilEffect.desc}\n` : ''}Energi dikuras ke 0, Stres berlipat ganda, dan penalti akademik aktif!`
    : `⚖️ Putusan Sidang: Efek Netral (${mul}×)\n${card.devilEffect?.desc ?? 'Takdir diputuskan mahkamah malam.'}`
  const logDesc = baseDesc + emperorNotice

  const logEntry = {
    id: `court-${Date.now()}`,
    cycle: run.cycle,
    phase: run.phase,
    type: 'CARD' as const,
    techniqueId: 'TEK_38' as const,
    title: `Sidang Mahkamah: ${run.courtVariant ?? 'The Court'}`,
    description: logDesc,
    deltaStats: {
      energy: nextStats.energy - run.stats.energy,
      joy: nextStats.joy - run.stats.joy,
      stress: nextStats.stress - run.stats.stress,
    },
  }

  set({
    currentRun: {
      ...run,
      activeTasks: nextTasks,
      devilStacks: 0,
      isTheCourt: false,
      courtVariant: null,
      courtCards: null,
      hand: [],
      stats: nextStats,
      courseUnderstanding: nextUnderstanding,
      carpeDiemCyclesLeft,
      judgementCyclesLeft,
      lastDevilOutcome: {
        isTheCourt: true,
        courtVariant: run.courtVariant,
        courtOutcome: card.outcome,
        isDisguised: false,
        devilDesc: card.devilEffect?.desc,
        multiplier: mul,
        deltaStats: {
          energy: nextStats.energy - run.stats.energy,
          joy: nextStats.joy - run.stats.joy,
          stress: nextStats.stress - run.stats.stress,
        },
        deltaUnderstanding: card.devilEffect?.delta?.understanding ? card.devilEffect.delta.understanding * mul : undefined,
      },
      actionHistory: [logEntry, ...(run.actionHistory ?? [])],
      modalQueue: popModal(run.modalQueue, 'COURT'),
    },
  })
  get().advancePhase()
}

export const expertApplyJokerDisguise = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-09' || run.hand.length === 0) return
  const rng = createRng(run.seed + run.cycle * 101 + run.hand.length * 13)
  const nextHand = applyJokerDisguiseToHand(run.hand, rng)
  set({ currentRun: { ...run, hand: nextHand } })
}

// --- CHR-10 Rasheed Actions ---

export const expertAssignRasheedSlot = (
  set: ExpertStoreSet,
  get: ExpertStoreGet,
  slot: 1 | 2,
  taskId: TaskId | null
): boolean => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-10') return false

  if (taskId && !expertCanPinTask(run, taskId)) return false

  if (slot === 1) {
    const pins = taskId ? [taskId] : []
    const nextSelected = taskId ?? (run.selectedTaskId === run.pinnedTaskIds?.[0] ? null : run.selectedTaskId)
    const nextAiSlot = run.aiSlotTaskId === taskId ? null : run.aiSlotTaskId
    set({ currentRun: { ...run, pinnedTaskIds: pins, aiSlotTaskId: nextAiSlot, selectedTaskId: nextSelected } })
    return true
  }

  if (slot === 2) {
    if (!taskId) {
      set({ currentRun: { ...run, aiSlotTaskId: null } })
      return true
    }
    if (run.isAiCatastrophicCrash) return false
    const target = run.activeTasks.find((t) => t.id === taskId)
    const isAi = Boolean(target?.isAiCompatible || target?.name.includes('[AI]'))
    const valid = validateRasheedSlotAssignment(2, isAi)
    if (!valid.allowed) return false
    const pins = (run.pinnedTaskIds ?? []).filter((id) => id !== taskId)
    const nextSelected = run.selectedTaskId === taskId ? (pins[0] ?? null) : run.selectedTaskId
    set({ currentRun: { ...run, pinnedTaskIds: pins, aiSlotTaskId: taskId, selectedTaskId: nextSelected } })
    return true
  }
  return false
}

export const expertTickAiTurn = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-10' || !run.aiSlotTaskId || run.isAiCatastrophicCrash) return
  const taskIndex = run.activeTasks.findIndex((t) => t.id === run.aiSlotTaskId && t.status === 'ACTIVE')
  if (taskIndex === -1) return

  const rng = createRng(run.seed + run.cycle * 83 + run.stats.energy * 7)
  const drift = rollRasheedAiDrift(run.aiDriftRisk ?? 0, rng)
  const prog = drift.outcome === 'OUT_OF_CONTEXT' ? 0 : calcRasheedAiAutonomousProgress(rng)

  const updatedTasks = [...run.activeTasks]
  const currentTask = { ...updatedTasks[taskIndex] }
  const prevProg = currentTask.progress
  const totalProgChange = prog + drift.progressDelta
  currentTask.progress = Math.min(currentTask.targetProgress, Math.max(0, currentTask.progress + totalProgChange))
  updatedTasks[taskIndex] = currentTask

  // Continuous AI understanding
  const nextUnderstanding = { ...(run.courseUnderstanding ?? {}) }
  const uGain = calcRasheedAiContinuousUnderstanding(true, rng)
  const cap = getCourseUnderstandingCap('CHR-10')
  const prevU = nextUnderstanding[currentTask.course] ?? 0
  const nextU = Math.min(cap, prevU + uGain)
  nextUnderstanding[currentTask.course] = nextU

  const splashText = ''
  const isCrash = drift.outcome === 'CATASTROPHIC_CRASH'
  let aiLogEntry: ActionLogEntry | null = null
  if (isCrash) {
    aiLogEntry = {
      id: `ai-turn-${Date.now()}`,
      cycle: run.cycle,
      phase: run.phase,
      type: 'CARD',
      title: '💥 AI Co-Pilot: Catastrophic Crash!',
      description: `Sistem AI kolaps fatal akibat degradasi bobot model! Tugas "${currentTask.name}" terhenti. Buka terminal Sudoku Debugging untuk memperbaiki bobot model.${splashText}`,
      deltaStats: { stress: drift.stressDelta > 0 ? drift.stressDelta : undefined },
    }
  } else if (drift.outcome === 'HALLUCINATION') {
    aiLogEntry = {
      id: `ai-turn-${Date.now()}`,
      cycle: run.cycle,
      phase: run.phase,
      type: 'CARD',
      title: '⚠️ AI Co-Pilot: Halusinasi Kode!',
      description: `AI menghasilkan fungsi fiktif pada "${currentTask.name}". Progres berkurang ${Math.abs(drift.progressDelta)}, Stres +${drift.stressDelta}.${splashText}`,
      deltaStats: { stress: drift.stressDelta },
      deltaProgress: [{
        taskId: currentTask.id,
        taskName: currentTask.name,
        delta: totalProgChange,
        prevProgress: prevProg,
        newProgress: currentTask.progress,
        targetProgress: currentTask.targetProgress,
        remainingBabak: currentTask.remainingBabak,
      }],
    }
  } else if (drift.outcome === 'OUT_OF_CONTEXT') {
    aiLogEntry = {
      id: `ai-turn-${Date.now()}`,
      cycle: run.cycle,
      phase: run.phase,
      type: 'CARD',
      title: '🔄 AI Co-Pilot: Out of Context!',
      description: `Model AI kehilangan konteks pengerjaan "${currentTask.name}". Tidak ada progres yang diperoleh babak ini (0 progres).${splashText}`,
    }
  } else {
    aiLogEntry = {
      id: `ai-turn-${Date.now()}`,
      cycle: run.cycle,
      phase: run.phase,
      type: 'CARD',
      title: '🤖 AI Co-Pilot: Progres Otonom',
      description: `AI berhasil memproses sub-modul "${currentTask.name}" secara otonom (+${prog} Progres). Drift Risk bertambah +5%.${splashText}`,
      deltaProgress: [{
        taskId: currentTask.id,
        taskName: currentTask.name,
        delta: prog,
        prevProgress: prevProg,
        newProgress: currentTask.progress,
        targetProgress: currentTask.targetProgress,
        remainingBabak: currentTask.remainingBabak,
      }],
    }
  }

  const nextActionHistory = aiLogEntry ? [aiLogEntry, ...(run.actionHistory ?? [])] : run.actionHistory

  set({
    currentRun: {
      ...run, activeTasks: updatedTasks, aiDriftRisk: drift.newDriftRisk,
      isAiCatastrophicCrash: isCrash, isSudokuDebugOpen: isCrash,
      stats: { ...run.stats, stress: clampStat(run.stats.stress + drift.stressDelta) },
      actionHistory: nextActionHistory,
      courseUnderstanding: nextUnderstanding,
      modalQueue: isCrash ? pushModal(pushModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE'), 'SUDOKU_DEBUG') : run.modalQueue,
    },
  })
}

export const expertResolveSudoku = (set: ExpertStoreSet, get: ExpertStoreGet, solved: boolean): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-10') return
  if (solved) {
    const nextStats = {
      ...run.stats,
      stress: Math.max(0, run.stats.stress - 2),
      joy: Math.min(10, run.stats.joy + 1),
    }
    const nextUnderstanding = { ...(run.courseUnderstanding ?? {}) }
    const aiTask = run.activeTasks.find((t) => t.id === run.aiSlotTaskId)
    const targetCourse = aiTask?.course ?? 'Kecerdasan Buatan & Jaringan Saraf Tiruan'
    const prevU = nextUnderstanding[targetCourse] ?? 0
    const cap = getCourseUnderstandingCap('CHR-10')
    nextUnderstanding[targetCourse] = Math.min(cap, prevU + 15)

    const debugLog: ActionLogEntry = {
      id: `debug-sudoku-${Date.now()}`,
      cycle: run.cycle,
      phase: run.phase,
      type: 'CARD',
      title: '🔧 Terminal AI: Debugging Berhasil!',
      description: `Sistem AI berhasil di-reboot dan dikalibrasi di lab (1 Babak). Seluruh bug AI dibersihkan! Stres -2, Joy +1, dan +15 Pemahaman ${targetCourse}.`,
      deltaStats: { stress: -2, joy: 1 },
      deltaUnderstanding: [{
        course: targetCourse,
        delta: 15,
        prevUnderstanding: prevU,
        newUnderstanding: nextUnderstanding[targetCourse],
      }],
    }

    set({
      currentRun: {
        ...run,
        stats: nextStats,
        courseUnderstanding: nextUnderstanding,
        isAiCatastrophicCrash: false,
        isSudokuDebugOpen: false,
        aiDriftRisk: 0,
        activeAiIssues: [],
        currentAiIssue: null,
        isAiCalibratedPhase: true,
        modalQueue: popModal(run.modalQueue, 'SUDOKU_DEBUG'),
        actionHistory: [debugLog, ...(run.actionHistory ?? [])],
      },
    })
    // Maintenance di lab hanya memakan 1 babak
    get().advancePhase()
  } else {
    expertDismissSudokuDebug(set, get)
  }
}

export const expertDismissSudokuDebug = (set: ExpertStoreSet, get: ExpertStoreGet): boolean => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-10') return false
  if ((run.aiDriftRisk ?? 0) >= 100 || run.isAiCatastrophicCrash) return false

  const issue = run.currentAiIssue ?? 'LOW_PERFORM'
  const nextIssues = [...(run.activeAiIssues ?? [])]
  if (!nextIssues.includes(issue)) nextIssues.push(issue)

  const dismissLog: ActionLogEntry = {
    id: `dismiss-ai-debug-${Date.now()}`,
    cycle: run.cycle,
    phase: run.phase,
    type: 'CARD',
    title: '⚠️ AI Co-Pilot: Debugging Ditunda',
    description: `Kamu menunda perbaikan model AI. Isu [${issue}] menumpuk sebagai debuff aktif dan menambah kesulitan saat debug nanti. AI beroperasi dengan efisiensi terdegradasi.`,
  }

  set({
    currentRun: {
      ...run,
      isSudokuDebugOpen: false,
      activeAiIssues: nextIssues,
      currentAiIssue: null,
      modalQueue: popModal(run.modalQueue, 'SUDOKU_DEBUG'),
      actionHistory: [dismissLog, ...(run.actionHistory ?? [])],
    },
  })
  return true
}

export const expertOpenSudokuDebug = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-10') return
  set({ currentRun: { ...run, isSudokuDebugOpen: true, modalQueue: pushModal(run.modalQueue, 'SUDOKU_DEBUG') } })
}

export const expertRequestSudokuHint = (
  _set: ExpertStoreSet, _get: ExpertStoreGet
): { row: number; col: number; val: number } | null => null

// --- CHR-11 Nindya Actions ---

export const expertRequestLecturerAssistance = (
  set: ExpertStoreSet,
  get: ExpertStoreGet,
  taskId: TaskId
): LecturerAssistanceResult | null => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-11') return null
  const taskIndex = run.activeTasks.findIndex((t) => t.id === taskId)
  if (taskIndex === -1) return null
  const task = run.activeTasks[taskIndex]
  if (task.scale === 'Kecil') return null
  const cap70 = Math.ceil(task.targetProgress * 0.70)
  const progressPercent = task.targetProgress > 0 ? (task.progress / task.targetProgress) * 100 : 0
  if (task.isAccApproved || (task.progress < cap70 && progressPercent < NINDYA_ASSISTANCE_PROGRESS_THRESHOLD)) return null

  const understanding = run.courseUnderstanding[task.course] ?? 0
  const rng = createRng(run.seed + run.cycle * 67 + Math.floor(task.progress))
  const roll = rollLecturerAssistance(understanding, Math.max(progressPercent, NINDYA_ASSISTANCE_PROGRESS_THRESHOLD), rng)

  const updatedTasks = [...run.activeTasks]
  const nextTask = { ...task }
  if (roll.acc) nextTask.isAccApproved = true
  else nextTask.progress = Math.max(0, nextTask.progress + roll.progressDelta)
  updatedTasks[taskIndex] = nextTask

  set({
    currentRun: {
      ...run, activeTasks: updatedTasks,
      stats: { ...run.stats, stress: clampStat(run.stats.stress + roll.stressDelta) },
      modalQueue: pushModal(run.modalQueue, 'LECTURER_ASSISTANCE'),
    },
  })

  return {
    isAcc: roll.acc, accChance: calcLecturerAssistanceOdds(understanding),
    deltaProgress: roll.progressDelta, deltaStress: roll.stressDelta,
  }
}

export const expertApplyStudioCharrette = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-11') return
  set({ currentRun: { ...run, isStudioCharrette: true, modalQueue: pushModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE') } })
}

export const expertApplyStudioHangover = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-11') return
  set({ currentRun: { ...run, stats: applyStudioHangoverClamps(run.cycle, run.phase, run.stats), isStudioHangover: true, isStudioCharrette: false } })
}

// --- CHR-12 Pia Actions ---

export const expertSynthesizeReagents = (
  set: ExpertStoreSet,
  get: ExpertStoreGet,
  reagents: [PiaReagent, PiaReagent, PiaReagent] | [ReagentType, ReagentType, ReagentType]
): void => {
  const run = get().currentRun
  if (!run || run.characterId !== 'CHR-12') return

  const mapR = (r: PiaReagent | ReagentType): ReagentType =>
    (r === 'H_PLUS' || r === 'H+') ? 'H+' : (r === 'OH_MINUS' || r === 'OH-') ? 'OH-' : 'Cat'
  const reaction = synthesizePiaReagents([mapR(reagents[0]), mapR(reagents[1]), mapR(reagents[2])])
  const joyBonus = reaction.key === 'zieglerNattaPolymerization' ? 2 : 0
  const nextStress = reaction.key === 'phosphateBufferedSaline' ? Math.min(5, run.stats.stress) : run.stats.stress
  const isExtinguished = reaction.key === 'leChatelierEquilibrium' && nextStress >= 8
  const nextReserve = (run.energyReserve ?? 0) + (reaction.key === 'leChatelierEquilibrium' && !isExtinguished ? 1 : 0)

  let nextHand = [...run.hand]
  let nextDrawPile = [...run.drawPile]
  if (reaction.key === 'zieglerNattaPolymerization') {
    while (nextHand.length < 4 && nextDrawPile.length > 0) {
      nextHand.push(nextDrawPile.shift()!)
    }
  } else if (reaction.key === 'hydroxideFlocculation' && nextHand.length > 2) {
    const returned = nextHand.splice(2)
    nextDrawPile = [...returned, ...nextDrawPile]
  }

  set({
    currentRun: {
      ...run,
      piaActiveReaction: reaction.key,
      piaActiveChapter: getChapter(run.cycle),
      isLeChatelierExtinguished: isExtinguished,
      energyReserve: nextReserve,
      hand: nextHand,
      drawPile: nextDrawPile,
      stats: { ...run.stats, joy: clampStat(run.stats.joy + joyBonus), stress: nextStress },
      modalQueue: popModal(run.modalQueue, 'PIA_REAGENT'),
    },
  })
}

// --- Modal & Debug Controls ---
export const expertOpenCriticalNotice = (set: ExpertStoreSet, get: ExpertStoreGet, _noticeType?: CriticalNoticeType): void => {
  const run = get().currentRun
  if (run) set({ currentRun: { ...run, modalQueue: pushModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE') } })
}
export const expertDismissCriticalNotice = (set: ExpertStoreSet, get: ExpertStoreGet): void => {
  const run = get().currentRun
  if (run) set({ currentRun: { ...run, modalQueue: popModal(run.modalQueue, 'CRITICAL_CONDITION_NOTICE') } })
}
export const expertDebugSetState = (set: ExpertStoreSet, get: ExpertStoreGet, patch: Partial<ActiveRunState>): void => {
  const run = get().currentRun
  if (run) set({ currentRun: { ...run, ...patch } })
}
export const expertDebugSetExpertState = expertDebugSetState

// --- Lifecycle Integration Helpers for Store advancePhase ---

export const applyExpertNightTransition = (
  run: ActiveRunState,
  nextRun: ActiveRunState,
  conditions: ConditionState[]
): {
  conditions: ConditionState[]; overwhelmed: boolean; overwhelmedCyclesLeft: number;
  isStudioCharrette: boolean; isStudioHangover: boolean; modalQueue: ActiveModalType[]; energyReserve: number;
  isLeChatelierExtinguished?: boolean;
} => {
  let nextOverwhelmed = run.isOverwhelmed ?? false
  let nextOverwhelmedCyclesLeft = run.overwhelmedCyclesLeft ?? 0
  let updatedConditions = conditions
  if (run.characterId === 'CHR-07' && nextOverwhelmed) {
    nextOverwhelmedCyclesLeft = Math.max(0, nextOverwhelmedCyclesLeft - 1)
    if (nextOverwhelmedCyclesLeft <= 0) {
      nextOverwhelmed = false
      updatedConditions = updatedConditions.filter((c) => c.key !== 'overwhelmed')
    }
  }

  let nextIsStudioCharrette = false
  let nextIsStudioHangover = false
  if (run.characterId === 'CHR-11') {
    if ([4, 8, 12, 16].includes(nextRun.cycle)) nextIsStudioCharrette = true
    else if ([5, 9, 13].includes(nextRun.cycle)) {
      nextIsStudioHangover = true
      nextRun.stats.energy = Math.min(nextRun.stats.energy, 2)
      nextRun.stats.joy = Math.max(0, nextRun.stats.joy - 2)
    }
  }

  let nextModalQueue = [...(run.modalQueue ?? [])]
  if (run.characterId === 'CHR-12' && [5, 9, 13].includes(nextRun.cycle)) {
    nextModalQueue = pushModal(nextModalQueue, 'PIA_REAGENT')
  }
  let nextIsLeChatelierExtinguished = run.isLeChatelierExtinguished ?? false
  if (run.characterId === 'CHR-12' && run.piaActiveReaction === 'leChatelierEquilibrium' && nextRun.stats.stress >= 8) {
    nextIsLeChatelierExtinguished = true
  }
  let nextReserve = run.energyReserve ?? 0
  if (run.characterId === 'CHR-12' && run.piaActiveReaction === 'leChatelierEquilibrium' && !nextIsLeChatelierExtinguished && nextRun.stats.stress < 8) {
    nextReserve += 1
  }

  return {
    conditions: updatedConditions, overwhelmed: nextOverwhelmed,
    overwhelmedCyclesLeft: nextOverwhelmedCyclesLeft, isStudioCharrette: nextIsStudioCharrette,
    isStudioHangover: nextIsStudioHangover, modalQueue: nextModalQueue, energyReserve: nextReserve,
    isLeChatelierExtinguished: nextIsLeChatelierExtinguished,
  }
}

export const applyExpertPhaseAdvance = (
  run: ActiveRunState,
  targetPhase: Phase,
  tasks: TaskRunState[],
  stats: PlayerStats,
  modalQueue: ActiveModalType[],
  driftRisk: number,
  isCrash: boolean,
  criticalStacks: number,
  isCodeBlue: boolean,
  rerolls: number,
  devilStacks: number
): {
  tasks: TaskRunState[]; stats: PlayerStats; modalQueue: ActiveModalType[];
  driftRisk: number; isCrash: boolean; criticalStacks: number; isCodeBlue: boolean;
  codeBluePhasesCount?: number; isCodeBlueBurnoutRelapse?: boolean;
  rerolls: number; devilStacks: number; isOverwhelmed?: boolean; overwhelmedCyclesLeft?: number;
  burdenStacks?: number; energyReserve?: number; isTheCourt?: boolean; courtVariant?: string | null; courtCards?: any[] | null;
  aiLogEntry?: ActionLogEntry | null;
  courseUnderstanding?: Record<string, number>;
  currentAiIssue?: AiIssueType | null;
  isLeChatelierExtinguished?: boolean;
} => {
  let currentTasks = tasks
  let currentStats = { ...stats }
  let currentModalQueue = [...modalQueue]
  let nextDriftRisk = driftRisk
  let nextIsCrash = isCrash
  let nextCriticalStacks = criticalStacks
  let nextIsCodeBlue = isCodeBlue
  let nextCodeBluePhasesCount = run.codeBluePhasesCount ?? 0
  let isCodeBlueBurnoutRelapse = false
  let nextRerolls = rerolls
  let nextDevilStacks = devilStacks
  let nextIsOverwhelmed = run.isOverwhelmed ?? false
  let nextOverwhelmedCyclesLeft = run.overwhelmedCyclesLeft ?? 0
  let nextBurdenStacks = run.burdenStacks ?? 0
  let nextEnergyReserve = run.energyReserve ?? 0
  let nextUnderstanding: Record<string, number> = { ...(run.courseUnderstanding ?? {}) }
  let nextCurrentAiIssue = run.currentAiIssue ?? null
  let nextIsLeChatelierExtinguished = run.isLeChatelierExtinguished ?? false

  if (run.characterId === 'CHR-12') {
    if (run.piaActiveReaction === 'leChatelierEquilibrium' && currentStats.stress >= 8) {
      nextIsLeChatelierExtinguished = true
    }
    if (run.piaActiveReaction === 'acidicTitrationCurve' && targetPhase === 'Malam') {
      currentStats.joy = clampStat(currentStats.joy - 2)
    }
    if (run.piaActiveReaction === 'grignardReagentSynthesis') {
      const hasUrgentTask = currentTasks.some((t) => t.status === 'ACTIVE' && (t.remainingBabak ?? 99) <= 4)
      if (hasUrgentTask) {
        currentStats.joy = Math.min(1, currentStats.joy)
      }
    }
    if (run.piaActiveReaction === 'phosphateBufferedSaline') {
      currentStats.stress = Math.min(5, currentStats.stress)
    }
  }

  if (run.characterId === 'CHR-07') {
    if (nextIsOverwhelmed) {
      currentStats = applyOverwhelmedStatClamps(currentStats)
    } else if (nextBurdenStacks > 0) {
      const oRng = createRng(run.seed + run.cycle * 19 + nextBurdenStacks * 3 + targetPhase.length)
      if (checkOverwhelmedTrigger(nextBurdenStacks, oRng)) {
        nextIsOverwhelmed = true
        nextOverwhelmedCyclesLeft = BHUMI_OVERWHELMED_DURATION_CYCLES
        nextBurdenStacks = 0
        nextEnergyReserve = 0
        currentStats = applyOverwhelmedStatClamps(currentStats)
        currentModalQueue = pushModal(currentModalQueue, 'CRITICAL_CONDITION_NOTICE')
      }
    }
  }

  if (run.characterId === 'CHR-08') {
    if (nextIsCodeBlue) {
      currentStats.stress = clampStat(currentStats.stress + 1)
      currentStats.energy = 1
      currentStats.joy = 1
      nextCodeBluePhasesCount = (run.codeBluePhasesCount ?? 0) + 1
      if (nextCodeBluePhasesCount >= 8) {
        isCodeBlueBurnoutRelapse = true
      }
    } else if (currentStats.stress >= 10 || nextCriticalStacks >= MAHIKA_CRITICAL_MAX_STACKS) {
      const isStressMax = currentStats.stress >= 10
      if (isStressMax) nextCriticalStacks += 1
      if (nextCriticalStacks >= MAHIKA_CRITICAL_MAX_STACKS) {
        nextIsCodeBlue = true
        nextCriticalStacks = MAHIKA_CRITICAL_MAX_STACKS
        currentStats.energy = 1
        currentStats.joy = 1
        nextRerolls = 0
        nextCodeBluePhasesCount = 0
        currentModalQueue = pushModal(currentModalQueue, 'CRITICAL_CONDITION_NOTICE')
      }
    }
  }

  let nextIsTheCourt = run.isTheCourt ?? false
  let nextCourtVariant = run.courtVariant ?? null
  let nextCourtCards = run.courtCards ?? null

  if (run.characterId === 'CHR-09') {
    if (targetPhase === 'Malam' && run.cycle !== 16) {
      const hasBuff = (run.carpeDiemCyclesLeft ?? 0) > 0 || (run.judgementCyclesLeft ?? 0) > 0
      const cRng = createRng(run.seed + run.cycle * 59 + nextDevilStacks)
      if (checkTheCourtTrigger(nextDevilStacks, run.cycle, 'Malam', hasBuff, cRng)) {
        nextDevilStacks = 0
        nextIsTheCourt = true
        const v = rollTarotVariant(cRng)
        nextCourtVariant = v
        nextCourtCards = rollTheCourtCards(v, cRng)
        currentModalQueue = pushModal(currentModalQueue, 'CRITICAL_CONDITION_NOTICE')
      }
    } else if (targetPhase === 'Pagi' && run.isTheCourt) {
      currentStats.energy = 0
      nextIsTheCourt = false
      nextCourtVariant = null
      nextCourtCards = null
    }
  }

  let aiLogEntry: ActionLogEntry | null = null
  if (run.characterId === 'CHR-10' && !nextIsCrash) {
    const aiRng = createRng(run.seed + run.cycle * 83 + targetPhase.length * 11)
    const activeAiTask = run.aiSlotTaskId
      ? currentTasks.find((t) => t.id === run.aiSlotTaskId && t.status === 'ACTIVE')
      : null

    let targetCourse: string | null = activeAiTask ? activeAiTask.course : null
    if (!targetCourse) {
      const courses = Object.keys(nextUnderstanding)
      if (courses.length > 0) {
        const cIdx = Math.floor(aiRng() * courses.length)
        targetCourse = courses[cIdx]
      }
    }

    nextCurrentAiIssue = run.currentAiIssue ?? null
    const hasApiError = run.activeAiIssues?.includes('API_ERROR')
    const hasLowPerform = run.activeAiIssues?.includes('LOW_PERFORM')
    const hasDisconnect = run.activeAiIssues?.includes('DISCONNECT')
    const hasHallucination = run.activeAiIssues?.includes('HALLUCINATION')

    const uGain = hasDisconnect ? 0 : calcRasheedAiContinuousUnderstanding(Boolean(activeAiTask), aiRng)
    let prevCourseU = 0
    let nextCourseU = 0
    if (targetCourse && uGain > 0) {
      prevCourseU = nextUnderstanding[targetCourse] ?? 0
      const cap = getCourseUnderstandingCap('CHR-10')
      nextCourseU = Math.min(cap, prevCourseU + uGain)
      nextUnderstanding[targetCourse] = nextCourseU
    }

    if (run.isAiCalibratedPhase) {
      // Babak maintenance di lab: model AI baru saja dikalibrasi bersih (0% drift)
      nextDriftRisk = 0
    } else if (activeAiTask) {
      const tIdx = currentTasks.findIndex((t) => t.id === activeAiTask.id)
      const driftDelta = RASHEED_AI_DRIFT_MIN_PER_PHASE + Math.floor(aiRng() * (RASHEED_AI_DRIFT_MAX_PER_PHASE - RASHEED_AI_DRIFT_MIN_PER_PHASE + 1))
      const aDrift = rollRasheedAiDrift(nextDriftRisk, aiRng, driftDelta)
      nextDriftRisk = aDrift.newDriftRisk
      currentStats.stress = clampStat(currentStats.stress + aDrift.stressDelta)
      let aProg = aDrift.outcome === 'OUT_OF_CONTEXT' || hasApiError || aDrift.issueType === 'API_ERROR' ? 0 : calcRasheedAiAutonomousProgress(aiRng)
      if (hasLowPerform) aProg = Math.floor(aProg * 0.5)
      const curAiTask = { ...currentTasks[tIdx] }
      const prevAiProg = curAiTask.progress
      let totalProgDelta = aProg + aDrift.progressDelta
      if (hasHallucination) totalProgDelta -= (2 + Math.floor(aiRng() * 3))
      curAiTask.progress = Math.min(curAiTask.targetProgress, Math.max(0, curAiTask.progress + totalProgDelta))
      currentTasks = [...currentTasks]
      currentTasks[tIdx] = curAiTask

      if (aDrift.outcome === 'CATASTROPHIC_CRASH') {
        nextIsCrash = true
        nextCurrentAiIssue = aDrift.issueType
        currentModalQueue = pushModal(currentModalQueue, 'CRITICAL_CONDITION_NOTICE')
        currentModalQueue = pushModal(currentModalQueue, 'SUDOKU_DEBUG')
        aiLogEntry = {
          id: `ai-turn-${Date.now()}`,
          cycle: run.cycle,
          phase: run.phase,
          type: 'CARD',
          title: '💥 AI Co-Pilot: Catastrophic Crash!',
          description: `Sistem AI kolaps fatal akibat degradasi bobot model! Tugas "${curAiTask.name}" terhenti. Buka terminal Sudoku Debugging untuk memperbaiki bobot model.`,
          deltaStats: { stress: aDrift.stressDelta > 0 ? aDrift.stressDelta : undefined },
        }
      } else if (aDrift.issueType) {
        nextCurrentAiIssue = aDrift.issueType
        currentModalQueue = pushModal(currentModalQueue, 'SUDOKU_DEBUG')
        aiLogEntry = {
          id: `ai-turn-${Date.now()}`,
          cycle: run.cycle,
          phase: run.phase,
          type: 'CARD',
          title: '⚠️ AI Co-Pilot: Gangguan Diagnostik Terdeteksi!',
          description: `Anomali pada sistem AI (${aDrift.issueType}). Progres AI terpengaruh. Buka terminal debug atau tunda perbaikan.`,
          deltaStats: { stress: aDrift.stressDelta },
        }
      } else if (aDrift.outcome === 'HALLUCINATION') {
        aiLogEntry = {
          id: `ai-turn-${Date.now()}`,
          cycle: run.cycle,
          phase: run.phase,
          type: 'CARD',
          title: '⚠️ AI Co-Pilot: Halusinasi Kode!',
          description: `AI menghasilkan fungsi fiktif pada "${curAiTask.name}". Progres berkurang ${Math.abs(aDrift.progressDelta)}, Stres +${aDrift.stressDelta}. (📚 Riset AI: +${uGain} Pemahaman ${targetCourse})`,
          deltaStats: { stress: aDrift.stressDelta },
          deltaProgress: [{
            taskId: curAiTask.id,
            taskName: curAiTask.name,
            delta: totalProgDelta,
            prevProgress: prevAiProg,
            newProgress: curAiTask.progress,
            targetProgress: curAiTask.targetProgress,
            remainingBabak: curAiTask.remainingBabak,
          }],
          deltaUnderstanding: targetCourse ? [{
            course: targetCourse,
            delta: uGain,
            prevUnderstanding: prevCourseU,
            newUnderstanding: nextCourseU,
          }] : undefined,
        }
      } else if (aDrift.outcome === 'OUT_OF_CONTEXT') {
        aiLogEntry = {
          id: `ai-turn-${Date.now()}`,
          cycle: run.cycle,
          phase: run.phase,
          type: 'CARD',
          title: '🔄 AI Co-Pilot: Out of Context!',
          description: `Model AI kehilangan konteks pengerjaan "${curAiTask.name}" (0 progres). (📚 Riset AI: +${uGain} Pemahaman ${targetCourse})`,
          deltaUnderstanding: targetCourse ? [{
            course: targetCourse,
            delta: uGain,
            prevUnderstanding: prevCourseU,
            newUnderstanding: nextCourseU,
          }] : undefined,
        }
      } else {
        const isReadyMsg = curAiTask.progress >= curAiTask.targetProgress ? ' ✨ Target 100% tercapai! Siap dikumpulkan.' : ''
        aiLogEntry = {
          id: `ai-turn-${Date.now()}`,
          cycle: run.cycle,
          phase: run.phase,
          type: 'CARD',
          title: '🤖 AI Co-Pilot: Progres Otonom & Riset',
          description: `AI memproses "${curAiTask.name}" (+${aProg} Progres). Riset AI: +${uGain} Pemahaman ${targetCourse}.${isReadyMsg}`,
          deltaProgress: [{
            taskId: curAiTask.id,
            taskName: curAiTask.name,
            delta: aProg,
            prevProgress: prevAiProg,
            newProgress: curAiTask.progress,
            targetProgress: curAiTask.targetProgress,
            remainingBabak: curAiTask.remainingBabak,
          }],
          deltaUnderstanding: targetCourse ? [{
            course: targetCourse,
            delta: uGain,
            prevUnderstanding: prevCourseU,
            newUnderstanding: nextCourseU,
          }] : undefined,
        }
      }
    } else {
      // Slot AI kosong / standby: dapet pemahaman ke matkul acak
      aiLogEntry = {
        id: `ai-turn-${Date.now()}`,
        cycle: run.cycle,
        phase: run.phase,
        type: 'CARD',
        title: '🤖 AI Co-Pilot: Riset Latar Belakang',
        description: `Slot AI sedang kosong. AI melakukan riset mandiri (+${uGain} Pemahaman ${targetCourse}).`,
        deltaUnderstanding: targetCourse ? [{
          course: targetCourse,
          delta: uGain,
          prevUnderstanding: prevCourseU,
          newUnderstanding: nextCourseU,
        }] : undefined,
      }
    }
  }

  return {
    tasks: currentTasks, stats: currentStats, modalQueue: currentModalQueue,
    driftRisk: nextDriftRisk, isCrash: nextIsCrash, criticalStacks: nextCriticalStacks,
    isCodeBlue: nextIsCodeBlue, codeBluePhasesCount: nextCodeBluePhasesCount, isCodeBlueBurnoutRelapse,
    rerolls: nextRerolls, devilStacks: nextDevilStacks,
    isOverwhelmed: nextIsOverwhelmed, overwhelmedCyclesLeft: nextOverwhelmedCyclesLeft,
    burdenStacks: nextBurdenStacks, energyReserve: nextEnergyReserve,
    isTheCourt: nextIsTheCourt, courtVariant: nextCourtVariant, courtCards: nextCourtCards,
    aiLogEntry,
    courseUnderstanding: nextUnderstanding,
    currentAiIssue: nextCurrentAiIssue,
    isLeChatelierExtinguished: nextIsLeChatelierExtinguished,
  }
}

// --- Store Actions Bundle Factory ---

export const createExpertActions = (set: ExpertStoreSet, get: ExpertStoreGet): ExpertActions => ({
  playAdaptCard: () => expertPlayAdaptCard(set, get), activateAdapt: () => expertPlayAdaptCard(set, get),
  dismissAdaptOutcome: () => dismissAdaptOutcome(set, get),
  consumeEnergyWithReserve: (cost) => expertConsumeEnergy(set, get, cost),
  tickOverwhelmedCycle: () => expertTickOverwhelmed(set, get), triggerCodeBlue: () => expertTriggerCodeBlue(set, get),
  executeRevivalAction: () => expertExecuteRevival(set, get), activateRevival: () => expertExecuteRevival(set, get),
  applyMahikaTriageBonus: (taskId) => expertApplyTriageBonus(get, taskId),
  incrementCriticalStack: () => expertIncrementCritical(set, get), drawTheCourtCardAction: () => expertDrawTheCourt(set, get),
  resolveCourtCardAction: (cardIndex) => expertResolveCourt(set, get, cardIndex), resolveCourtChoice: (cardIndex) => expertResolveCourt(set, get, cardIndex),
  applyDevilHandDisguise: () => expertApplyJokerDisguise(set, get), applyJokerHandDisguise: () => expertApplyJokerDisguise(set, get),
  assignRasheedDocketSlot: (slot, taskId) => expertAssignRasheedSlot(set, get, slot, taskId),
  setAiSlotTask: (taskId) => { expertAssignRasheedSlot(set, get, 2, taskId) }, tickRasheedAiTurn: () => expertTickAiTurn(set, get),
  resolveSudokuSolution: (solved) => expertResolveSudoku(set, get, solved), resolveSudokuDebug: (solved) => expertResolveSudoku(set, get, solved),
  openSudokuDebug: () => expertOpenSudokuDebug(set, get), requestSudokuHintAction: () => expertRequestSudokuHint(set, get),
  dismissSudokuDebug: () => expertDismissSudokuDebug(set, get),
  requestLecturerAssistanceAction: (taskId) => expertRequestLecturerAssistance(set, get, taskId), requestLecturerAssistance: (taskId) => expertRequestLecturerAssistance(set, get, taskId),
  applyStudioCharrette: () => expertApplyStudioCharrette(set, get), applyStudioHangover: () => expertApplyStudioHangover(set, get),
  synthesizeChapterReagents: (reagents) => expertSynthesizeReagents(set, get, reagents), synthesizePiaReaction: (reagents) => expertSynthesizeReagents(set, get, reagents),
  openCriticalNotice: (noticeType) => expertOpenCriticalNotice(set, get, noticeType), dismissCriticalNotice: () => expertDismissCriticalNotice(set, get),
  debugSetExpertState: (patch) => expertDebugSetState(set, get, patch),
})
