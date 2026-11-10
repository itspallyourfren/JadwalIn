// src/engine/technique.ts - Pure Calculation for Card Techniques TEK_01 to TEK_35
import teknikJson from '../data/teknik.json'
import type { ActiveRunState, ConditionState, TaskId, TaskRunState, TechniqueData, TechniqueId } from '../data/types'
import { applyEventTechniqueModifiers } from './campusEvent'
import { clampStat, calcProgressMultiplier, getTaskEffectiveRemainingBabak } from './formula'

export type FabianSideHustleResult =
  | { type: 'ENERGY' | 'JOY' | 'STRESS'; amount: number }
  | { type: 'UNDERSTANDING'; course: string; amount: number }
  | { type: 'PROGRESS'; taskId: TaskId; taskName: string; amount: number }
  | { type: 'JOKI'; taskId: TaskId; taskName: string; course: string }

export type TechniqueResolution = {
  energyCost: number
  nextJoy: number
  nextStress: number
  progressGain: number
  extraUnderstanding: number
  course: string
  splashCourse?: { course: string; amount: number }
  splashProgress?: number
  skipNextPhase?: boolean
  newConditions: ConditionState[]
  targetCompletedInstant?: boolean
  chunkedTasks?: TaskRunState[]
  otherTasksBonus?: Array<{ taskId: TaskId; progressDelta: number }>
  consumeIvyLee?: boolean
  consumeInterleaving?: boolean
  studiedCourse?: string
  fabianSideHustleResult?: FabianSideHustleResult
}

export const getTechniqueData = (id: TechniqueId): TechniqueData | undefined => {
  return (teknikJson as TechniqueData[]).find((t) => t.id === id)
}

export const checkIsPreviousActionStudy = (run: ActiveRunState): boolean => {
  const lastAction = run.actionHistory?.[0]
  if (!lastAction) return run.activeConditions?.some((c) => c.key === 'last_action_study') ?? false
  if (lastAction.type === 'LECTURE') return true
  if (lastAction.type === 'CARD') {
    const cardName = lastAction.title.replace(/^Mainkan:\s*/, '').trim()
    const cardData = (teknikJson as TechniqueData[]).find((c) => c.name.toLowerCase() === cardName.toLowerCase())
    return cardData ? cardData.understanding > 0 : true
  }
  return run.activeConditions?.some((c) => c.key === 'last_action_study') ?? false
}

export const getEnergyColor = (baseEnergy: number, currentEnergy: number): string => {
  // Positive energy gain (when base was non-positive) -> Green
  if (currentEnergy > 0 && baseEnergy <= 0) return '#16a34a'

  const baseCost = baseEnergy < 0 ? Math.abs(baseEnergy) : 0
  const currentCost = currentEnergy < 0 ? Math.abs(currentEnergy) : 0

  // Cost reduced / cheaper (diskon energi) -> Green (#16a34a)
  if (currentCost < baseCost) return '#16a34a'

  // Cost increased / more expensive (penalti energi) -> Red (#ff3600)
  if (currentCost > baseCost) return '#ff3600'

  // Standard unaltered cost -> Blue (#5170ff)
  return '#5170ff'
}

export type StatOutcomeStatus = 'buff' | 'debuff' | 'neutral'

export interface EffectiveCardStats {
  energy: number
  joy: number
  stress: number
  understanding: number
  progress: number
  status: {
    energy: StatOutcomeStatus
    joy: StatOutcomeStatus
    stress: StatOutcomeStatus
    understanding: StatOutcomeStatus
    progress: StatOutcomeStatus
  }
}

export const getStatColor = (
  statType: 'energy' | 'joy' | 'stress' | 'understanding' | 'progress',
  status: StatOutcomeStatus
): string => {
  if (status === 'buff') return '#16a34a'
  if (status === 'debuff') return '#ff3600'
  switch (statType) {
    case 'energy': return '#5170ff'
    case 'joy': return '#f0e714'
    case 'stress': return '#ff3600'
    case 'understanding': return '#ff976a'
    case 'progress': return '#ff73fe'
  }
}

export const calcEffectiveCardEnergy = (
  card: TechniqueData,
  run: Pick<ActiveRunState, 'characterId' | 'phase' | 'activeConditions' | 'activeTasks' | 'stats' | 'actionHistory'>,
  targetTaskId?: TaskId | null,
  isFree?: boolean
): number => {
  if (isFree || card.id === 'TEK_36') return 0

  let energyCost = card.energy
  const hasBuff = (key: string) => run.activeConditions?.some((c) => c.key === key)

  // 1. General character & condition modifications
  if (run.characterId === 'CHR-01' && run.phase === 'Malam') energyCost -= 1
  if (hasBuff('debuff_binge_watch') && energyCost < 0) energyCost -= 1
  if (hasBuff('debuff_late_hangout') && energyCost < 0) energyCost = energyCost * 2
  if (hasBuff('theZone') && energyCost < 0) energyCost += 1
  if (run.characterId === 'CHR-06' && hasBuff('theZone') && energyCost < 0) energyCost += 2
  if (hasBuff('buff_time_blocking') && energyCost < 0) energyCost += 1

  if (run.phase === 'Pagi' && hasBuff('buff_ivy_lee') && energyCost < 0) {
    energyCost = -Math.floor(Math.abs(energyCost) * 0.5)
  }

  // 2. Specific card overrides
  const targetTask = run.activeTasks?.find((t) => t.id === targetTaskId) ??
    run.activeTasks?.find((t) => t.status === 'ACTIVE')

  if (card.id === 'TEK_31') {
    const curProg = targetTask?.progress ?? 0
    const targetProg = targetTask?.targetProgress ?? 100
    if (targetProg > 0 && curProg / targetProg < 0.25) {
      energyCost = 0
    }
  }

  if (card.id === 'TEK_32' && checkIsPreviousActionStudy(run as ActiveRunState)) {
    energyCost = 2 // +2 energy refund
  }

  if (card.id === 'TEK_33') {
    if (run.phase === 'Sore' || run.phase === 'Malam') {
      energyCost = 6
    } else {
      energyCost = 0
    }
  }

  // 3. Event technique modifiers
  if (run.activeConditions && run.stats) {
    const evtMod = applyEventTechniqueModifiers(run.activeConditions, run.phase, targetTask, run.stats, {
      progressGain: card.progress,
      extraUnderstanding: card.understanding,
      energyCost,
      nextJoy: run.stats.joy,
      nextStress: run.stats.stress,
    })
    energyCost = evtMod.energyCost
  }

  return energyCost
}

export const calcEffectiveCardStats = (
  card: TechniqueData,
  run?: ActiveRunState | null,
  targetTaskId?: TaskId | null,
  isFree?: boolean
): EffectiveCardStats => {
  if (!run) {
    return {
      energy: card.energy,
      joy: card.joy,
      stress: card.stress,
      understanding: card.understanding,
      progress: card.progress,
      status: {
        energy: 'neutral',
        joy: 'neutral',
        stress: 'neutral',
        understanding: 'neutral',
        progress: 'neutral',
      },
    }
  }

  // 1. Effective Energy
  const effEnergy = calcEffectiveCardEnergy(card, run, targetTaskId, isFree)

  // 2. Target task determination
  const taTask = run.activeTasks?.find((t) => t.scale === 'Tugas Akhir')
  const targetTask = run.activeTasks?.find((t) => t.id === targetTaskId) ??
    (card.id === 'TEK_24' && taTask
      ? taTask
      : run.activeTasks?.find((t) => (run.pinnedTaskIds ?? []).includes(t.id)) ??
        run.activeTasks?.find((t) => t.status === 'ACTIVE'))

  const course = targetTask?.course ?? 'Umum'
  const curUnderstanding = run.courseUnderstanding?.[course] ?? 0
  const curProgress = targetTask?.progress ?? 0
  const targetProgress = targetTask?.targetProgress ?? 100

  const hasBuff = (key: string) => run.activeConditions?.some((c) => c.key === key) ?? false

  // 3. Multiplier calculation for Progress
  const baseMult = calcProgressMultiplier(curUnderstanding, run.stats?.stress ?? 0)
  let bonusMult = 0

  if (run.characterId === 'CHR-02' && run.phase === 'Malam') bonusMult += 0.75
  if (hasBuff('in_a_mood')) bonusMult += 0.15
  if (run.characterId === 'CHR-05' && card.understanding === 0) bonusMult -= 0.15
  if (run.characterId === 'CHR-06' && hasBuff('theZone')) bonusMult += 0.3
  if (run.characterId === 'CHR-06' && targetTask?.scale === 'Kecil') bonusMult += 0.1
  if (hasBuff('buff_mind_mapping')) bonusMult += 0.33
  if (hasBuff('buff_time_blocking')) bonusMult += 0.25
  if (hasBuff('buff_premortem')) bonusMult += 0.75
  if (hasBuff('debuff_food_coma')) bonusMult -= 0.15
  if (card.id === 'TEK_07' && run.phase === 'Malam') bonusMult += 1.5
  if (hasBuff('adrenalineRush') && run.phase === 'Malam') bonusMult += 1.0

  const mult = Math.min(3.0, Math.max(0.5, baseMult + bonusMult))
  let effProgress = card.id === 'TEK_24' ? 39 : Math.round(card.progress * mult)
  if (run.characterId === 'CHR-03' && targetTask?.scale === 'Tugas Akhir' && card.id !== 'TEK_24') {
    effProgress = Math.round(effProgress * 0.95)
  }

  // The Zone: Universal +4 flat progres pengerjaan
  if (hasBuff('theZone') && card.id !== 'TEK_24') {
    effProgress += 4
  }

  // 4. Base Understanding calculation
  let effUnderstanding = card.understanding
  if (run.characterId === 'CHR-02' && run.phase === 'Malam') effUnderstanding = Math.round(effUnderstanding * 1.75)
  if (hasBuff('in_a_mood')) effUnderstanding = Math.round(effUnderstanding * 1.15)
  if (run.characterId === 'CHR-02' && run.phase === 'Siang') effUnderstanding = Math.round(effUnderstanding * 0.9)
  if (hasBuff('buff_feynman')) effUnderstanding = Math.round(effUnderstanding * 1.25)
  if (hasBuff('buff_novel_reading')) effUnderstanding = Math.round(effUnderstanding * 1.1)
  if (hasBuff('debuff_doomscrolling') && effUnderstanding > 0) effUnderstanding = Math.round(effUnderstanding * 0.8)
  if (hasBuff('buff_premortem')) effUnderstanding = Math.round(effUnderstanding * 1.75)

  // 5. Base Joy and Stress
  let effJoy = card.joy
  if (hasBuff('buff_temptation_bundling') && effJoy < 0) {
    effJoy = 0
  }

  let effStress = card.stress
  if (run.characterId === 'CHR-03' && card.progress > 10) effStress += 1
  if (hasBuff('buff_woop') && effStress > 1) effStress = 1
  if (hasBuff('buff_flow_state') && effStress > 0) effStress = 0
  if (hasBuff('buff_premortem')) effStress = 9 - (run.stats?.stress ?? 0)

  // Eisenhower flat progress bonus
  if (hasBuff('buff_eisenhower') && effProgress > 0 && card.id !== 'TEK_24') {
    effProgress += 8
  }

  // Ivy Lee morning flat progress bonus
  if (run.phase === 'Pagi' && hasBuff('buff_ivy_lee')) {
    effProgress += 10
  }

  // 6. Card-specific deterministic modifications
  switch (card.id) {
    case 'TEK_01': // Pomodoro
      effUnderstanding += Math.max(1, Math.round(curUnderstanding * 0.15))
      break
    case 'TEK_04': // Zeigarnik Effect
      if (curUnderstanding < 30) effUnderstanding += 20
      break
    case 'TEK_05': { // Seinfeld Strategy
      const streakCond = run.activeConditions?.find((c) => c.key === 'seinfeld_streak')
      const match = streakCond?.name.match(/x(\d+)/)
      const streak = match ? parseInt(match[1], 10) + 1 : 1
      if (streak >= 2) {
        effProgress += streak * 2
      }
      break
    }
    case 'TEK_06': { // 85% Rule
      const ratio = targetProgress > 0 ? curProgress / targetProgress : 0
      if (ratio >= 0.85 && targetTask?.scale !== 'Tugas Akhir' && run.characterId !== 'CHR-03') {
        effProgress = Math.max(effProgress, targetProgress - curProgress)
      }
      break
    }
    case 'TEK_09': { // Eat That Frog
      const ratio = targetProgress > 0 ? curProgress / targetProgress : 0
      if (ratio < 0.25) {
        effProgress += 12
        effStress -= 2
      } else if (ratio < 0.60) {
        effProgress += 6
      } else {
        effProgress += 2
      }
      break
    }
    case 'TEK_10': // Pareto 80/20
      if (curUnderstanding < 80) effUnderstanding += Math.min(25, Math.round(curUnderstanding * 0.5))
      break
    case 'TEK_13': { // WOOP
      const stressToConvert = Math.min(3, run.stats?.stress ?? 0)
      effStress -= stressToConvert
      effJoy += stressToConvert
      break
    }
    case 'TEK_14': // Premortem
      effStress = 9 - (run.stats?.stress ?? 0)
      break
    case 'TEK_16': // Active Recall
      effUnderstanding += Math.max(1, Math.round(curUnderstanding * 0.17))
      break
    case 'TEK_20': { // Leitner System
      const leitnerCond = run.activeConditions?.find((c) => c.key === 'leitner_box_count')
      const match = leitnerCond?.name.match(/Kotak (\d+)/)
      const currentBox = match ? parseInt(match[1], 10) : 0
      const nextBox = Math.min(3, currentBox + 1)
      if (nextBox === 1) {
        effUnderstanding = 10
      } else if (nextBox === 2) {
        effUnderstanding = 15
        effJoy += 1
      } else {
        effUnderstanding = 20
        effJoy += 2
        effStress -= 1
      }
      break
    }
    case 'TEK_26': // Structured Procrastination
      effJoy += 2
      effStress -= 1
      break
    case 'TEK_27': // Action Method Sprint
      if ((run.stats?.energy ?? 0) >= 8) effProgress += 10
      effUnderstanding = 0
      break
    case 'TEK_29': // Flow State Sprint
      if ((run.stats?.stress ?? 0) < 4) {
        effProgress += 10
      }
      break
    case 'TEK_30': { // Kanban Focus
      const activeCount = run.activeTasks?.filter((t) => t.status === 'ACTIVE').length ?? 1
      effProgress += activeCount * 6
      break
    }
    case 'TEK_31': { // 5-Second Rule
      if (targetProgress > 0 && curProgress / targetProgress < 0.25) {
        effProgress *= 2
      }
      break
    }
    case 'TEK_32': { // Rubber Duck Debugging
      if (checkIsPreviousActionStudy(run)) {
        effUnderstanding *= 2
        effStress -= 3
        effJoy += 2
      }
      break
    }
    case 'TEK_33': { // Biological Prime Time: Flat 0 Cost, Adaptive Circadian Boost
      if (run.phase === 'Pagi') {
        effJoy = 5
        effUnderstanding = 15
        effProgress = 0
        effStress = 0
      } else if (run.phase === 'Siang') {
        effJoy = 0
        effStress = 0
        effProgress = 15
        effUnderstanding = 20
      } else if (run.phase === 'Sore') {
        effJoy = 0
        effStress = -4
        effProgress = 0
        effUnderstanding = 0
      } else if (run.phase === 'Malam') {
        effJoy = -5
        effStress = -10
        effProgress = 0
        effUnderstanding = 0
      }
      break
    }
    case 'TEK_34': { // Hukum Parkinson
      const effRemaining = targetTask ? getTaskEffectiveRemainingBabak(targetTask, run.cycle, run.phase) : Infinity
      if (targetTask && effRemaining <= 8) {
        effProgress += 12
        effStress += 4
      }
      break
    }
    case 'TEK_35': { // Habit Stacking
      const habitCond = run.activeConditions?.find((c) => c.key === 'habit_stacking_count')
      const count = habitCond ? parseInt(habitCond.name.match(/\d+/)?.[0] ?? '0', 10) : 0
      const nextCount = count + 1
      if (nextCount >= 2) {
        effProgress += (nextCount - 1) * 6
      }
      break
    }
  }

  // 7. Event modifiers
  if (run.activeConditions && run.stats) {
    const curStats = run.stats
    const evtMod = applyEventTechniqueModifiers(run.activeConditions, run.phase, targetTask, curStats, {
      progressGain: effProgress,
      extraUnderstanding: effUnderstanding,
      energyCost: effEnergy,
      nextJoy: curStats.joy + effJoy,
      nextStress: curStats.stress + effStress,
    })
    effProgress = evtMod.progressGain
    effUnderstanding = evtMod.extraUnderstanding
    effJoy = evtMod.nextJoy - curStats.joy
    effStress = evtMod.nextStress - curStats.stress
  }

  // 8. Calculate status: 'buff' | 'debuff' | 'neutral'
  const energyStatus: StatOutcomeStatus = (() => {
    if (effEnergy > 0 && card.energy <= 0) return 'buff'
    const baseCost = card.energy < 0 ? Math.abs(card.energy) : 0
    const effCost = effEnergy < 0 ? Math.abs(effEnergy) : 0
    if (effCost < baseCost) return 'buff'
    if (effCost > baseCost) return 'debuff'
    return 'neutral'
  })()

  const joyStatus: StatOutcomeStatus =
    effJoy > card.joy ? 'buff' : effJoy < card.joy ? 'debuff' : 'neutral'

  const stressStatus: StatOutcomeStatus =
    effStress < card.stress ? 'buff' : effStress > card.stress ? 'debuff' : 'neutral'

  const understandingStatus: StatOutcomeStatus =
    effUnderstanding > card.understanding ? 'buff' : effUnderstanding < card.understanding ? 'debuff' : 'neutral'

  const progressStatus: StatOutcomeStatus =
    effProgress > card.progress ? 'buff' : effProgress < card.progress ? 'debuff' : 'neutral'

  return {
    energy: effEnergy,
    joy: effJoy,
    stress: effStress,
    understanding: effUnderstanding,
    progress: effProgress,
    status: {
      energy: energyStatus,
      joy: joyStatus,
      stress: stressStatus,
      understanding: understandingStatus,
      progress: progressStatus,
    },
  }
}

export const calculateTechniqueEffect = (
  run: ActiveRunState,
  techniqueId: TechniqueId,
  targetTaskId: TaskId | null,
  rng: () => number
): TechniqueResolution => {
  const tek = getTechniqueData(techniqueId)
  if (!tek) throw new Error(`Unknown technique: ${techniqueId}`)

  const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
  const targetTask = run.activeTasks.find((t) => t.id === targetTaskId) ??
    (techniqueId === 'TEK_24' && taTask ? taTask : run.activeTasks.find((t) => t.status === 'ACTIVE'))
  const course = targetTask?.course ?? 'Umum'
  const curUnderstanding = run.courseUnderstanding[course] ?? 0
  const curProgress = targetTask?.progress ?? 0
  const targetProgress = targetTask?.targetProgress ?? 100

  // Multiplier calculation from active conditions & traits: Additive bonus stacking to prevent runaway spikes
  const hasBuff = (key: string) => run.activeConditions?.some((c) => c.key === key)

  const baseMult = calcProgressMultiplier(curUnderstanding, run.stats.stress)
  let bonusMult = 0

  if (run.characterId === 'CHR-02' && run.phase === 'Malam') bonusMult += 0.75
  if (hasBuff('in_a_mood')) bonusMult += 0.15
  if (run.characterId === 'CHR-05' && tek.understanding === 0) bonusMult -= 0.15
  if (run.characterId === 'CHR-06' && hasBuff('theZone')) bonusMult += 0.3
  if (run.characterId === 'CHR-06' && targetTask?.scale === 'Kecil') bonusMult += 0.1
  if (hasBuff('buff_mind_mapping')) bonusMult += 0.33
  if (hasBuff('buff_time_blocking')) bonusMult += 0.25
  if (hasBuff('buff_premortem')) bonusMult += 0.75
  if (hasBuff('debuff_food_coma')) bonusMult -= 0.15
  if (techniqueId === 'TEK_07' && run.phase === 'Malam') bonusMult += 1.5 // Ulysses Pact (+150% / 2.5x base)
  if (hasBuff('adrenalineRush') && run.phase === 'Malam') bonusMult += 1.0 // Adrenaline Rush (+100% / doubles base)

  const mult = Math.min(3.0, Math.max(0.5, baseMult + bonusMult))
  let progressGain = techniqueId === 'TEK_24' ? 39 : Math.round(tek.progress * mult)
  if (run.characterId === 'CHR-03' && targetTask?.scale === 'Tugas Akhir' && techniqueId !== 'TEK_24') {
    progressGain = Math.round(progressGain * 0.95)
  }
  let extraUnderstanding = tek.understanding

  // The Zone: Universal +4 flat progres pengerjaan
  if (hasBuff('theZone') && techniqueId !== 'TEK_24') {
    progressGain += 4
  }

  // Buff pemahaman & character traits
  if (run.characterId === 'CHR-02' && run.phase === 'Malam') extraUnderstanding = Math.round(extraUnderstanding * 1.75)
  if (hasBuff('in_a_mood')) extraUnderstanding = Math.round(extraUnderstanding * 1.15)
  if (run.characterId === 'CHR-02' && run.phase === 'Siang') extraUnderstanding = Math.round(extraUnderstanding * 0.9)
  if (hasBuff('buff_feynman')) extraUnderstanding = Math.round(extraUnderstanding * 1.25)
  let consumeInterleaving = false
  let interleavingSwitchCondition: ConditionState | undefined
  if (hasBuff('buff_interleaving')) {
    if (run.lastStudiedCourse && run.lastStudiedCourse !== course) {
      const switchCond = run.activeConditions?.find((c) => c.key === 'interleaving_switch_count')
      const currentSwitches = switchCond ? parseInt(switchCond.name.match(/x(\d+)/)?.[1] ?? '0', 10) : 0
      const nextSwitches = currentSwitches + 1
      const bonusUnd = 15 + (nextSwitches - 1) * 5
      const bonusProg = 10 + (nextSwitches - 1) * 5
      extraUnderstanding += bonusUnd
      progressGain += bonusProg
      interleavingSwitchCondition = {
        key: 'interleaving_switch_count',
        name: `Interleaving Pergantian x${nextSwitches}`,
        durationTurns: -1,
      }
    }
  }
  if (hasBuff('buff_novel_reading')) extraUnderstanding = Math.round(extraUnderstanding * 1.1)
  if (hasBuff('debuff_doomscrolling') && extraUnderstanding > 0) extraUnderstanding = Math.round(extraUnderstanding * 0.8)
  if (hasBuff('buff_premortem')) extraUnderstanding = Math.round(extraUnderstanding * 1.75)

  // Energy modification
  let energyCost = tek.energy
  if (run.characterId === 'CHR-01' && run.phase === 'Malam') energyCost -= 1
  if (hasBuff('debuff_binge_watch') && energyCost < 0) energyCost -= 1
  if (hasBuff('debuff_late_hangout') && energyCost < 0) energyCost = energyCost * 2
  if (hasBuff('theZone') && energyCost < 0) energyCost += 1
  if (run.characterId === 'CHR-06' && hasBuff('theZone') && energyCost < 0) energyCost += 2
  if (hasBuff('buff_time_blocking') && energyCost < 0) energyCost += 1
  let consumeIvyLee = false
  if (run.phase === 'Pagi' && hasBuff('buff_ivy_lee')) {
    if (energyCost < 0) {
      energyCost = -Math.floor(Math.abs(energyCost) * 0.5)
    }
    progressGain += 10
    consumeIvyLee = true
  }

  // Stats calculation
  let joyDelta = tek.joy
  if (hasBuff('buff_temptation_bundling') && joyDelta < 0) {
    joyDelta = 0
  }
  let nextJoy = clampStat(run.stats.joy + joyDelta)
  let nextStress = clampStat(run.stats.stress + tek.stress)
  if (run.characterId === 'CHR-03' && tek.progress > 10) nextStress = clampStat(nextStress + 1)
  if (hasBuff('buff_woop') && tek.stress > 1) nextStress = clampStat(run.stats.stress + 1)
  if (hasBuff('buff_flow_state') && nextStress > run.stats.stress) nextStress = run.stats.stress
  if (hasBuff('buff_premortem')) nextStress = 9

  // Eisenhower flat progress bonus for actions that generate progress
  if (hasBuff('buff_eisenhower') && progressGain > 0 && techniqueId !== 'TEK_24') {
    progressGain += 8
  }

  const newConditions: ConditionState[] = []
  if (interleavingSwitchCondition) newConditions.push(interleavingSwitchCondition)
  let splashCourse: { course: string; amount: number } | undefined
  let splashProgress: number | undefined
  let skipNextPhase = false
  let targetCompletedInstant = false
  let chunkedTasks: TaskRunState[] | undefined
  let otherTasksBonus: Array<{ taskId: TaskId; progressDelta: number }> | undefined
  let fabianSideHustleResult: FabianSideHustleResult | undefined

  const addOtherTaskBonus = (taskId: TaskId, delta: number) => {
    if (!otherTasksBonus) otherTasksBonus = []
    const existing = otherTasksBonus.find((b) => b.taskId === taskId)
    if (existing) {
      existing.progressDelta += delta
    } else {
      otherTasksBonus.push({ taskId, progressDelta: delta })
    }
  }

  // Calm Noon: Di babak Malam, berikan bonus +6 Progres pada aksi apapun ke 2 tugas aktif acak
  if ((hasBuff('calmNoon') || hasBuff('buff_calm_noon')) && run.phase === 'Malam') {
    const activeTasksList = run.activeTasks.filter((t) => t.status === 'ACTIVE')
    if (activeTasksList.length > 0) {
      const shuffled = [...activeTasksList].sort(() => rng() - 0.5)
      const picked = shuffled.slice(0, 2)
      for (const t of picked) {
        if (t.id === targetTask?.id) {
          progressGain += 6
        } else {
          addOtherTaskBonus(t.id, 6)
        }
      }
    }
  }

  // Special Card Effects
  switch (techniqueId) {
    case 'TEK_01': // Pomodoro: +0.15 * curUnderstanding (min 1)
      extraUnderstanding += Math.max(1, Math.round(curUnderstanding * 0.15))
      break
    case 'TEK_02': // Task Chunking: split target task into 3 sub-tasks (not applicable to Tugas Akhir or already chunked tasks)
      if (
        targetTask &&
        targetTask.status === 'ACTIVE' &&
        targetTask.scale !== 'Tugas Akhir' &&
        !targetTask.name.startsWith('[Chunk-')
      ) {
        const cleanName = targetTask.name.replace(/^\[Chunk-\d\]\s*/, '')
        const newTarget = Math.max(1, Math.ceil(targetTask.targetProgress / 3))
        const totalProgress = targetTask.progress + progressGain
        const newProgress = Math.ceil(totalProgress / 3)
        chunkedTasks = [1, 2, 3].map((num) => ({
          ...targetTask,
          id: `${targetTask.id}-C${num}` as TaskId,
          name: `[Chunk-${num}] ${cleanName}`,
          scale: 'Kecil' as const,
          targetProgress: newTarget,
          progress: Math.min(newTarget, newProgress),
          status: newProgress >= newTarget ? ('COMPLETED' as const) : ('ACTIVE' as const),
          unstartedBabakCount: 0,
          firstTouchedDelayBabak:
            targetTask.firstTouchedDelayBabak ?? (targetTask.unstartedBabakCount ?? 0),
        }))
      }
      break
    case 'TEK_03': // Temptation Bundling: Joy Loss Immunity for 2 turns
      newConditions.push({
        key: 'buff_temptation_bundling',
        name: 'Temptation Bundling (Kebal Pengurangan Joy)',
        durationTurns: 2,
      })
      break
    case 'TEK_04': // The Zeigarnik Effect: +20 if curUnderstanding < 30
      if (curUnderstanding < 30) extraUnderstanding += 20
      break
    case 'TEK_05': { // Seinfeld Strategy: streak bonus = (streak * 2) for streak >= 2, no joy bonus
      const streakCond = run.activeConditions?.find((c) => c.key === 'seinfeld_streak')
      const match = streakCond?.name.match(/x(\d+)/)
      const streak = match ? parseInt(match[1], 10) + 1 : 1
      if (streak >= 2) {
        progressGain += streak * 2
      }
      newConditions.push({ key: 'seinfeld_streak', name: `Seinfeld Streak x${streak}`, durationTurns: 2 })
      break
    }
    case 'TEK_06': { // The 85% Rule: Finisher murni (hanya aktif jika progres >= 85% untuk menuntaskan 100%)
      const ratio = targetProgress > 0 ? curProgress / targetProgress : 0
      if (ratio >= 0.85 && targetTask?.scale !== 'Tugas Akhir' && run.characterId !== 'CHR-03') {
        targetCompletedInstant = true
        progressGain = Math.max(progressGain, targetProgress - curProgress)
      }
      break
    }
    case 'TEK_08': // The 10-Minute Rule: Joy > 3 gives 50:50 RNG roll: +30 flat progress to random task on desk OR +25 understanding to random course
      if (run.stats.joy > 3) {
        if (rng() < 0.5) {
          const activeList = run.activeTasks.filter((t) => t.status === 'ACTIVE')
          const deskTasks = activeList.filter((t) => (run.pinnedTaskIds ?? []).includes(t.id))
          const targetPool = deskTasks.length > 0 ? deskTasks : activeList
          const chosenTask = targetPool.length > 0 ? targetPool[Math.floor(rng() * targetPool.length)] : targetTask
          if (chosenTask) {
            const bonusProg = 30
            if (chosenTask.id === targetTask?.id) {
              progressGain += bonusProg
            } else {
              addOtherTaskBonus(chosenTask.id, bonusProg)
            }
          }
        } else {
          const courseKeys = Object.keys(run.courseUnderstanding).length > 0
            ? Object.keys(run.courseUnderstanding)
            : [course]
          const chosenCourse = courseKeys[Math.floor(rng() * courseKeys.length)]
          const bonusUnd = 25
          if (chosenCourse === course) {
            extraUnderstanding += bonusUnd
          } else {
            splashCourse = { course: chosenCourse, amount: bonusUnd }
          }
        }
      }
      break
    case 'TEK_09': { // Eat That Frog: Dynamic inverse scaling (high bonus if low progress, small if high)
      const ratio = targetProgress > 0 ? curProgress / targetProgress : 0
      if (ratio < 0.25) {
        progressGain += 12
        nextStress = clampStat(nextStress - 2)
      } else if (ratio < 0.60) {
        progressGain += 6
      } else {
        progressGain += 2
      }
      break
    }
    case 'TEK_10': // Pareto 80/20: < 80 gives +50% curUnd (max 25)
      if (curUnderstanding < 80) extraUnderstanding += Math.min(25, Math.round(curUnderstanding * 0.5))
      break
    case 'TEK_11': { // The 1-3-5 Rule: +7 progress to 2 other active tasks on desk & 2x energy on next rest
      const otherDeskActive = run.activeTasks.filter(
        (t) => t.id !== targetTask?.id && t.status === 'ACTIVE' && (run.pinnedTaskIds ?? []).includes(t.id)
      )
      const targetOthers = otherDeskActive.length > 0 ? otherDeskActive : run.activeTasks.filter((t) => t.id !== targetTask?.id && t.status === 'ACTIVE')
      targetOthers.slice(0, 2).forEach((t) => {
        addOtherTaskBonus(t.id, 7)
      })
      newConditions.push({ key: 'buff_135_rule', name: '1-3-5 Rest (2x Energi)', durationTurns: 2 })
      break
    }
    case 'TEK_12': // Time Blocking: 2 turns, +25% progress, -1 energy cost, -25% rest recovery
      newConditions.push({ key: 'buff_time_blocking', name: 'Time Blocking (+25% Progres, -1⚡, Rest -25%)', durationTurns: 2 })
      break
    case 'TEK_13': { // WOOP: Convert up to 3 Stress into Joy 1:1, limit future stress gain to +1 for 2 turns
      const stressToConvert = Math.min(3, run.stats.stress)
      nextStress = clampStat(run.stats.stress - stressToConvert)
      nextJoy = clampStat(run.stats.joy + stressToConvert)
      newConditions.push({ key: 'buff_woop', name: 'WOOP Shield (+1 Stress Cap)', durationTurns: 2 })
      break
    }
    case 'TEK_14': // Premortem: lock stress to 9, 3 turns
      nextStress = 9
      newConditions.push({ key: 'buff_premortem', name: 'Premortem (Lock Stress 9, 1.75x)', durationTurns: 3 })
      break
    case 'TEK_15': // Feynman: +25% understanding for 3 turns
      newConditions.push({ key: 'buff_feynman', name: 'Metode Feynman (+25% Paham)', durationTurns: 3 })
      break
    case 'TEK_16': // Active Recall: +17% total understanding
      extraUnderstanding += Math.max(1, Math.round(curUnderstanding * 0.17))
      break
    case 'TEK_17': // SQ3R: Deep Night Session murni (no skipNextPhase)
      break
    case 'TEK_18': // Blurting: 2 turns splash progress
      newConditions.push({ key: 'buff_blurting', name: 'Blurting (Splash Progres)', durationTurns: 2 })
      break
    case 'TEK_19': // Interleaving: 4 turns alternating subject bonus (+15 Paham, +10 Progres Bertingkat)
      newConditions.push({ key: 'buff_interleaving', name: 'Interleaving (+15 Paham, +10 Progres Bertingkat)', durationTurns: 4 })
      break
    case 'TEK_20': { // Leitner System: 3-Box Tiered Mastery
      const leitnerCond = run.activeConditions?.find((c) => c.key === 'leitner_box_count')
      const match = leitnerCond?.name.match(/Kotak (\d+)/)
      const currentBox = match ? parseInt(match[1], 10) : 0
      const nextBox = Math.min(3, currentBox + 1)
      if (nextBox === 1) {
        extraUnderstanding = 10
      } else if (nextBox === 2) {
        extraUnderstanding = 15
        nextJoy = clampStat(nextJoy + 1)
      } else {
        extraUnderstanding = 20
        nextJoy = clampStat(nextJoy + 2)
        nextStress = clampStat(nextStress - 1)
      }
      newConditions.push({ key: 'leitner_box_count', name: `Leitner Kotak ${nextBox}`, durationTurns: -1 })
      break
    }
    case 'TEK_21': // Mind Mapping: +33% progress for 3 turns
      newConditions.push({ key: 'buff_mind_mapping', name: 'Mind Mapping (+33% Progres)', durationTurns: 3 })
      break
    case 'TEK_22': { // Dual Coding: +6 to this task course, +10 splash to other course
      const otherCourses = Object.keys(run.courseUnderstanding).filter((c) => c !== course)
      if (otherCourses.length > 0) {
        const picked = otherCourses[Math.floor(rng() * otherCourses.length)]
        splashCourse = { course: picked, amount: 10 }
      }
      break
    }
    case 'TEK_23': { // Side Hustle: Fabian exclusive, -1 mental burden buff for 3 turns + passive rolls
      newConditions.push({ key: 'buff_side_hustle', name: 'Side Hustle (-1 Beban Mental)', durationTurns: 3 })
      if (run.characterId === 'CHR-04') {
        const canJoki = !run.fabianJokiUsed
        const nonTaActiveTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE' && t.scale !== 'Tugas Akhir')
        const roll = rng()
        if (canJoki && nonTaActiveTasks.length > 0 && roll < 0.005) {
          const jokiTarget = nonTaActiveTasks[Math.floor(rng() * nonTaActiveTasks.length)]
          fabianSideHustleResult = { type: 'JOKI', taskId: jokiTarget.id, taskName: jokiTarget.name, course: jokiTarget.course }
        } else {
          const subRoll = Math.floor(rng() * 5)
          if (subRoll === 0) { energyCost += 3; fabianSideHustleResult = { type: 'ENERGY', amount: 3 } }
          else if (subRoll === 1) { nextJoy = clampStat(nextJoy + 3); fabianSideHustleResult = { type: 'JOY', amount: 3 } }
          else if (subRoll === 2) { nextStress = clampStat(nextStress - 3); fabianSideHustleResult = { type: 'STRESS', amount: -3 } }
          else if (subRoll === 3) {
            const activeCourses = Array.from(new Set(run.activeTasks.filter((t) => t.status === 'ACTIVE').map((t) => t.course)))
            const targetCourse = activeCourses.length > 0 ? activeCourses[Math.floor(rng() * activeCourses.length)] : course
            fabianSideHustleResult = { type: 'UNDERSTANDING', course: targetCourse, amount: 6 }
          } else {
            const activeTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE')
            if (activeTasks.length > 0) {
              const targetProgTask = activeTasks[Math.floor(rng() * activeTasks.length)]
              fabianSideHustleResult = { type: 'PROGRESS', taskId: targetProgTask.id, taskName: targetProgTask.name, amount: 10 }
            } else { energyCost += 3; fabianSideHustleResult = { type: 'ENERGY', amount: 3 } }
          }
        }
      }
      break
    }
    case 'TEK_25': // Matriks Eisenhower: +8 flat progress per turn for 3 turns
      newConditions.push({ key: 'buff_eisenhower', name: 'Matriks Eisenhower (+8 Progres)', durationTurns: 3 })
      break
    case 'TEK_26': { // Structured Procrastination: +2 Joy instan, -1 Stress instan, +15 flat progress to 2 random active tasks
      nextJoy = clampStat(nextJoy + 2)
      nextStress = clampStat(nextStress - 1)
      const otherActive = run.activeTasks.filter(
        (t) => t.id !== targetTask?.id && t.status === 'ACTIVE' && t.progress < t.targetProgress
      )
      if (otherActive.length > 0) {
        const pool = [...otherActive]
        const selected: TaskRunState[] = []
        while (pool.length > 0 && selected.length < 2) {
          const idx = Math.floor(rng() * pool.length)
          selected.push(pool.splice(idx, 1)[0])
        }
        selected.forEach((t) => {
          addOtherTaskBonus(t.id, 15)
        })
      }
      break
    }
    case 'TEK_27': // Action Method Sprint: if energy >= 8 -> +10 bonus progress
      if (run.stats.energy >= 8) progressGain += 10
      extraUnderstanding = 0
      break
    case 'TEK_28': // Ivy Lee Method: -50% energy consumption and +10 progress to active task on next morning
      newConditions.push({ key: 'buff_ivy_lee', name: 'Ivy Lee Method (-50% Energi & +10 Progres Pagi)', durationTurns: 2 })
      break
    case 'TEK_29': // Flow State Sprint: if stress < 4 -> +10 progress & lock stress for 2 turns
      if (run.stats.stress < 4) {
        progressGain += 10
        newConditions.push({ key: 'buff_flow_state', name: 'Flow State (Stres Terkunci 2 Babak)', durationTurns: 3 })
      }
      break
    case 'TEK_30': { // Kanban Focus: +N*6 progress to target and all active tasks where N = count of active tasks
      const activeCount = run.activeTasks.filter((t) => t.status === 'ACTIVE').length
      const bonus = activeCount * 6
      progressGain += bonus
      splashProgress = bonus
      break
    }
    case 'TEK_31': { // 5-Second Rule: if progress < 25% -> 2x progress & free energy cost
      if (targetProgress > 0 && curProgress / targetProgress < 0.25) {
        progressGain *= 2
        energyCost = 0
      }
      break
    }
    case 'TEK_32': { // Rubber Duck Debugging: 2x understanding, free energy cost (0) + 2 energy refund, -3 stress, +2 joy
      if (checkIsPreviousActionStudy(run)) {
        extraUnderstanding *= 2
        energyCost = 2
        nextStress = clampStat(nextStress - 3)
        nextJoy = clampStat(nextJoy + 2)
      }
      break
    }
    case 'TEK_33': { // Biological Prime Time: Flat 0 Cost, Adaptive Circadian Boost
      energyCost = 0
      if (run.phase === 'Pagi') {
        // Morning Clarity: +5 Joy, +15 Pemahaman ke matkul acak
        nextJoy = clampStat(run.stats.joy + 5)
        nextStress = run.stats.stress
        extraUnderstanding = 0
        progressGain = 0
        const courseKeys = Object.keys(run.courseUnderstanding).length > 0
          ? Object.keys(run.courseUnderstanding)
          : [course]
        const pickedCourse = courseKeys[Math.floor(rng() * courseKeys.length)]
        if (pickedCourse === course) {
          extraUnderstanding = 15
        } else {
          splashCourse = { course: pickedCourse, amount: 15 }
        }
      } else if (run.phase === 'Siang') {
        // Midday Execution: +15 Progres ke tugas acak, +20 Pemahaman ke matkul acak
        nextJoy = run.stats.joy
        nextStress = run.stats.stress
        extraUnderstanding = 0
        progressGain = 0
        const activeList = run.activeTasks.filter((t) => t.status === 'ACTIVE' && t.progress < t.targetProgress)
        const chosenTask = activeList.length > 0 ? activeList[Math.floor(rng() * activeList.length)] : targetTask
        if (chosenTask) {
          if (chosenTask.id === targetTask?.id) {
            progressGain = 15
          } else {
            addOtherTaskBonus(chosenTask.id, 15)
          }
        }
        const courseKeys = Object.keys(run.courseUnderstanding).length > 0
          ? Object.keys(run.courseUnderstanding)
          : [course]
        const pickedCourse = courseKeys[Math.floor(rng() * courseKeys.length)]
        if (pickedCourse === course) {
          extraUnderstanding = 20
        } else {
          splashCourse = { course: pickedCourse, amount: 20 }
        }
      } else if (run.phase === 'Sore') {
        // Afternoon Unwind: +6 Energi, -4 Stres
        energyCost = 6
        nextJoy = run.stats.joy
        nextStress = clampStat(run.stats.stress - 4)
        extraUnderstanding = 0
        progressGain = 0
      } else if (run.phase === 'Malam') {
        // Night Recovery: -10 Stres, -5 Joy, +6 Energi
        energyCost = 6
        nextJoy = clampStat(run.stats.joy - 5)
        nextStress = clampStat(run.stats.stress - 10)
        extraUnderstanding = 0
        progressGain = 0
      }
      break
    }
    case 'TEK_34': { // Hukum Parkinson: if remaining <= 8 babak (2 cycles) -> +12 progress, stress +4 (max +5 total)
      const effRemaining = targetTask ? getTaskEffectiveRemainingBabak(targetTask, run.cycle, run.phase) : Infinity
      if (targetTask && effRemaining <= 8) {
        progressGain += 12
        nextStress = clampStat(nextStress + 4)
      }
      break
    }
    case 'TEK_35': { // Habit Stacking: permanent cumulative +6 progress starting from 2nd play
      const habitCond = run.activeConditions?.find((c) => c.key === 'habit_stacking_count')
      const count = habitCond ? parseInt(habitCond.name.match(/\d+/)?.[0] ?? '0', 10) : 0
      const nextCount = count + 1
      if (nextCount >= 2) {
        progressGain += (nextCount - 1) * 6
      }
      newConditions.push({ key: 'habit_stacking_count', name: `Habit Stacking x${nextCount}`, durationTurns: -1 })
      break
    }
  }

  // Apply Campus Event active condition modifiers (evt_*)
  const evtMod = applyEventTechniqueModifiers(run.activeConditions, run.phase, targetTask, run.stats, {
    progressGain,
    extraUnderstanding,
    energyCost,
    nextJoy,
    nextStress,
  })
  progressGain = evtMod.progressGain
  extraUnderstanding = evtMod.extraUnderstanding
  energyCost = evtMod.energyCost
  nextJoy = evtMod.nextJoy
  nextStress = evtMod.nextStress

  // Enforce Priority Effect Locks & Finisher Guarantee
  if (targetCompletedInstant) {
    progressGain = Math.max(progressGain, targetProgress - curProgress)
  }
  if (hasBuff('buff_flow_state') && nextStress > run.stats.stress) nextStress = run.stats.stress
  if (hasBuff('buff_premortem') || techniqueId === 'TEK_14') nextStress = 9

  if (hasBuff('buff_blurting') && techniqueId !== 'TEK_30' && extraUnderstanding > 0) {
    splashProgress = Math.max(1, Math.round(extraUnderstanding * 4))
  }

  return {
    energyCost,
    nextJoy,
    nextStress,
    progressGain,
    extraUnderstanding,
    course,
    splashCourse,
    splashProgress,
    skipNextPhase,
    newConditions,
    targetCompletedInstant,
    chunkedTasks,
    otherTasksBonus,
    consumeIvyLee,
    consumeInterleaving,
    studiedCourse: course,
    fabianSideHustleResult,
  }
}
