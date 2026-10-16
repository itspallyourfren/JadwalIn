// src/engine/mapsReflection.ts - Pure Engine MAPS-15 Self-Regulation Evaluator
import type { ActiveRunState, Maps15DimensionScore, Maps15Evaluation } from '../data/types'
import { clampStat } from './formula'

const INITIATION_TECHNIQUES = new Set(['TEK_31', 'TEK_08', 'TEK_09', 'TEK_04', 'TEK_27'])
const PLANNING_TECHNIQUES = new Set(['TEK_02', 'TEK_10', 'TEK_11', 'TEK_12', 'TEK_25', 'TEK_28', 'TEK_30'])
const SHIELD_TECHNIQUES = new Set(['TEK_01', 'TEK_05', 'TEK_07', 'TEK_13', 'TEK_14', 'TEK_29', 'TEK_35'])

const getDimensionLabel = (score: number): 'Perlu Perhatian' | 'Cukup Terkendali' | 'Regulasi Optimal' => {
  if (score >= 75) return 'Regulasi Optimal'
  if (score >= 50) return 'Cukup Terkendali'
  return 'Perlu Perhatian'
}

export const evaluateMaps15 = (run: ActiveRunState): Maps15Evaluation => {
  const eligibleTasks = (run.activeTasks ?? []).filter((t) => t.status !== 'QUEUED')
  const history = run.actionHistory ?? []

  // --- DIMENSI 1: Inisiasi Tugas (Core Procrastination) ---
  let totalDelay = 0
  let dragCount = 0

  if (eligibleTasks.length > 0) {
    for (const t of eligibleTasks) {
      let delay: number
      if (t.firstTouchedDelayBabak !== undefined) {
        delay = t.firstTouchedDelayBabak
      } else if (t.progress > 0) {
        delay = t.unstartedBabakCount ?? 0
      } else {
        delay = t.unstartedBabakCount ?? 0
      }

      totalDelay += delay
      if ((t.unstartedBabakCount ?? 0) >= 4) {
        dragCount += 1
      }
    }
  }

  const avgDelay = eligibleTasks.length > 0 ? totalDelay / eligibleTasks.length : 0
  const initCardCount = history.filter(
    (e) => e.type === 'CARD' && e.techniqueId && INITIATION_TECHNIQUES.has(e.techniqueId)
  ).length

  const initPenalty = Math.round(avgDelay * 8) + dragCount * 10
  const initBonus = Math.min(20, initCardCount * 5)
  const initiationScore = clampStat(100 - initPenalty + initBonus, 0, 100)

  const initiation: Maps15DimensionScore = {
    score: initiationScore,
    label: getDimensionLabel(initiationScore),
    primaryFact: `Rata-rata tugas baru mulai dikerjakan setelah didiamkan ${avgDelay.toFixed(1)} babak sejak diterima.`,
    secondaryFact: `Terdapat ${dragCount} tugas yang mengendap di 0% lebih dari 1 hari penuh (memicu Beban Inisiasi).`,
  }

  // --- DIMENSI 2: Manajemen Waktu & Beban (Poor Time Management) ---
  let progressActionCount = 0
  let deadlinerActionCount = 0

  for (const e of history) {
    if (e.type === 'CARD') {
      const hasProgress = e.deltaProgress && e.deltaProgress.length > 0
      if (hasProgress) {
        progressActionCount += 1
        const isCritical = e.deltaProgress?.some(
          (p) => (p.remainingBabak !== undefined && p.remainingBabak <= 4)
        ) || e.techniqueId === 'TEK_24'

        if (isCritical) {
          deadlinerActionCount += 1
        }
      }
    }
  }

  const deadlinerRatio = progressActionCount > 0 ? deadlinerActionCount / progressActionCount : 0

  const expiredOrInvalidCount = eligibleTasks.filter(
    (t) => t.status === 'EXPIRED' || t.status === 'DROPPED' || t.isSubmittedInvalid || t.status === 'ACTIVE'
  ).length

  const overloadNights = history.filter(
    (e) => e.type === 'NIGHT' && (e.description.includes('Overload') || e.description.includes('Beban Mental >= 8'))
  ).length

  const planCardCount = history.filter(
    (e) => e.type === 'CARD' && e.techniqueId && PLANNING_TECHNIQUES.has(e.techniqueId)
  ).length

  const timePenalty = expiredOrInvalidCount * 18 + overloadNights * 6 + Math.round(deadlinerRatio * 35)
  const timeBonus = Math.min(20, planCardCount * 4)
  const timeScore = clampStat(100 - timePenalty + timeBonus, 0, 100)

  const timeManagement: Maps15DimensionScore = {
    score: timeScore,
    label: getDimensionLabel(timeScore),
    primaryFact: `${Math.round(deadlinerRatio * 100)}% aksi pengerjaan dilakukan saat tenggat sudah kritis (≤ 4 babak), dengan ${expiredOrInvalidCount} tugas gagal/terlambat kumpul.`,
    secondaryFact: `Mengalami ${overloadNights} malam dengan tumpukan Beban Mental berlebih (Overload ≥ 8).`,
  }

  // --- DIMENSI 3: Ketahanan Fokus (Work Disconnection) ---
  let taskSwitchCount = 0
  let lastTargetTaskName: string | null = null
  let lastTargetCompleted = false

  // Iterasi riwayat dari terlama ke terbaru
  const chronologicalHistory = [...history].reverse()

  for (const e of chronologicalHistory) {
    if (e.type === 'CARD' && e.deltaProgress && e.deltaProgress.length > 0) {
      const primaryTarget = e.deltaProgress[0]
      const currentTargetName = primaryTarget.taskName
      const isInterleaving = e.specialEffects?.some((s) => s.includes('Interleaving'))

      if (lastTargetTaskName && lastTargetTaskName !== currentTargetName && !lastTargetCompleted && !isInterleaving) {
        taskSwitchCount += 1
      }

      lastTargetTaskName = currentTargetName
      lastTargetCompleted = primaryTarget.newProgress >= primaryTarget.targetProgress
    }
  }

  const distractionChosenCount = history.filter((e) => {
    if (e.type !== 'EVENT') return false
    const progressPenalty = e.deltaProgress?.some((p) => p.delta < 0)
    const understandingPenalty = e.deltaUnderstanding?.some((u) => u.delta < 0)
    return progressPenalty || understandingPenalty
  }).length

  const shieldedCount = history.filter(
    (e) => e.type === 'CARD' && e.techniqueId && SHIELD_TECHNIQUES.has(e.techniqueId)
  ).length

  const focusPenalty = taskSwitchCount * 6 + distractionChosenCount * 12
  const focusBonus = Math.min(24, shieldedCount * 4)
  const focusScore = clampStat(100 - focusPenalty + focusBonus, 0, 100)

  const focusPersistence: Maps15DimensionScore = {
    score: focusScore,
    label: getDimensionLabel(focusScore),
    primaryFact: `Berpindah-pindah fokus tugas yang belum rampung sebanyak ${taskSwitchCount} kali selama semester.`,
    secondaryFact: `Tergoda mengambil jalan pintas/distraksi pada ${distractionChosenCount} dilema kampus.`,
  }

  const overallSelfRegulation = Math.round(
    (initiationScore + timeScore + focusScore) / 3
  )

  return {
    initiation,
    timeManagement,
    focusPersistence,
    overallSelfRegulation,
  }
}
