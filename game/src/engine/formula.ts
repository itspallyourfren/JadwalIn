import {
  CYCLES_PER_CHAPTER,
  MENTAL_BURDEN_BY_SCALE,
  PHASES,
  STAT_MAX,
  STAT_MIN,
  TOTAL_CYCLES,
} from '../data/constants'
import type { ConditionState, Phase, PlayerStats, TaskRunState } from '../data/types'

export const calcSemesterRemainingBabak = (cycle: number, phase: Phase): number => {
  const phaseIdx = PHASES.indexOf(phase)
  if (phaseIdx === -1 || cycle > TOTAL_CYCLES) return 0
  const phasesLeftInCurrentCycle = 4 - phaseIdx
  const fullCyclesLeft = Math.max(0, TOTAL_CYCLES - cycle)
  return fullCyclesLeft * 4 + phasesLeftInCurrentCycle
}

export const getTaskEffectiveRemainingBabak = (
  task: Pick<TaskRunState, 'scale' | 'remainingBabak'>,
  cycle: number,
  phase: Phase
): number => {
  const semBabak = calcSemesterRemainingBabak(cycle, phase)
  if (task.scale === 'Tugas Akhir') {
    return semBabak
  }
  return Math.min(task.remainingBabak, semBabak)
}

export const clampStat = (
  val: number,
  min: number = STAT_MIN,
  max: number = STAT_MAX
): number => {
  return Math.max(min, Math.min(max, val))
}

export const getChapter = (cycle: number): number => {
  return Math.min(4, Math.max(1, Math.ceil(cycle / CYCLES_PER_CHAPTER)))
}

export const calcMentalBurden = (tasks: TaskRunState[], conditions?: ConditionState[]): number => {
  const base = tasks
    .filter((t) => t.status === 'ACTIVE')
    .reduce((acc, t) => {
      const scaleBurden = MENTAL_BURDEN_BY_SCALE[t.scale] ?? 1
      const initiationBurden = t.progress === 0 && (t.unstartedBabakCount ?? 0) >= 4 ? 1 : 0
      return acc + scaleBurden + initiationBurden
    }, 0)
  const discount = conditions?.some((c) => c.key === 'buff_side_hustle') ? 1 : 0
  return Math.max(0, base - discount)
}

export const calcProgressMultiplier = (
  understanding: number,
  stress: number
): number => {
  const understandingMult = Math.min(2.0, 1 + Math.max(0, understanding) / 100)
  let stressMult = 1.0
  if (stress >= 10) {
    stressMult = 0.65
  } else if (stress >= 8) {
    stressMult = 0.85
  }
  return understandingMult * stressMult
}

export const calcProgressPercent = (
  progress: number,
  targetProgress: number
): number => {
  if (targetProgress <= 0) return 100
  const pct = (progress / targetProgress) * 100
  return Math.min(100.0, Math.round(pct * 10) / 10)
}

export const calcDailyTransition = (
  stats: PlayerStats,
  burden: number,
  tookSleepRest: boolean
): PlayerStats => {
  const nextEnergy = tookSleepRest
    ? 10
    : clampStat(stats.energy + 3, STAT_MIN, STAT_MAX)
  const nextJoy = stats.joy
  const stressDelta = burden >= 8 ? 1 : burden <= 5 ? -1 : 0
  const nextStress = clampStat(stats.stress + stressDelta, STAT_MIN, STAT_MAX)

  return {
    energy: nextEnergy,
    joy: nextJoy,
    stress: nextStress,
  }
}
