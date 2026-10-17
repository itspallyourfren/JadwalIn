// src/engine/mapsReflection.ts - Pure Engine MAPS-15 Self-Regulation & Decision Latency Evaluator
import type {
  ActiveRunState,
  DecisionLatencyMetrics,
  Maps15DimensionScore,
  Maps15Evaluation,
  ProcrastinationArchetype,
  TechniqueId,
} from '../data/types'
import { clampStat, getChapter } from './formula'

const INITIATION_TECHNIQUES = new Set(['TEK_31', 'TEK_08', 'TEK_09', 'TEK_04', 'TEK_27'])
const PLANNING_TECHNIQUES = new Set(['TEK_02', 'TEK_10', 'TEK_11', 'TEK_12', 'TEK_25', 'TEK_28', 'TEK_30'])
const SHIELD_TECHNIQUES = new Set(['TEK_01', 'TEK_05', 'TEK_07', 'TEK_13', 'TEK_14', 'TEK_29', 'TEK_35'])

const getDimensionLabel = (score: number): 'Perlu Perhatian' | 'Cukup Terkendali' | 'Regulasi Optimal' => {
  if (score >= 75) return 'Regulasi Optimal'
  if (score >= 50) return 'Cukup Terkendali'
  return 'Perlu Perhatian'
}

const calcLatencyMetrics = (run: ActiveRunState): DecisionLatencyMetrics => {
  const history = run.actionHistory ?? []
  const timedEntries = history.filter(
    (e) => e.type !== 'NIGHT' && typeof e.decisionTimeMs === 'number' && e.decisionTimeMs > 0
  )

  if (timedEntries.length === 0) {
    return {
      avgDecisionSeconds: 0,
      chapterAvgSeconds: [0, 0, 0, 0],
      impulsiveRate: 0,
      impulsiveCount: 0,
      hesitationRate: 0,
      hesitationCount: 0,
      deliberationScore: 100,
      tempoLabel: 'Deliberatif-Seimbang',
    }
  }

  let totalMs = 0
  let impulsiveCount = 0
  let hesitationCount = 0
  const chapterSums = [0, 0, 0, 0]
  const chapterCounts = [0, 0, 0, 0]

  for (const entry of timedEntries) {
    const ms = entry.decisionTimeMs ?? 0
    totalMs += ms
    if (ms < 2500) impulsiveCount += 1
    if (ms > 15000) hesitationCount += 1

    const chIdx = Math.min(3, Math.max(0, getChapter(entry.cycle) - 1))
    chapterSums[chIdx] += ms
    chapterCounts[chIdx] += 1
  }

  const totalCount = timedEntries.length
  const avgDecisionSeconds = Number((totalMs / 1000 / totalCount).toFixed(1))
  const chapterAvgSeconds: [number, number, number, number] = [
    chapterCounts[0] > 0 ? Number((chapterSums[0] / 1000 / chapterCounts[0]).toFixed(1)) : 0,
    chapterCounts[1] > 0 ? Number((chapterSums[1] / 1000 / chapterCounts[1]).toFixed(1)) : 0,
    chapterCounts[2] > 0 ? Number((chapterSums[2] / 1000 / chapterCounts[2]).toFixed(1)) : 0,
    chapterCounts[3] > 0 ? Number((chapterSums[3] / 1000 / chapterCounts[3]).toFixed(1)) : 0,
  ]

  const impulsiveRate = Math.round((impulsiveCount / totalCount) * 100)
  const hesitationRate = Math.round((hesitationCount / totalCount) * 100)
  const deliberationScore = clampStat(
    100 - Math.round(impulsiveRate * 0.65) - Math.round(hesitationRate * 0.85),
    0,
    100
  )

  let tempoLabel: DecisionLatencyMetrics['tempoLabel'] = 'Deliberatif-Seimbang'
  if (impulsiveRate >= 35) {
    tempoLabel = 'Impulsif-Reaktif'
  } else if (hesitationRate >= 25) {
    tempoLabel = 'Overthinking / Ragu'
  }

  return {
    avgDecisionSeconds,
    chapterAvgSeconds,
    impulsiveRate,
    impulsiveCount,
    hesitationRate,
    hesitationCount,
    deliberationScore,
    tempoLabel,
  }
}

const resolveArchetype = (
  initiationScore: number,
  timeScore: number,
  focusScore: number,
  overall: number
): ProcrastinationArchetype => {
  const minScore = Math.min(initiationScore, timeScore, focusScore)
  if (overall >= 75 && minScore >= 65) {
    return {
      id: 'ARCH_STRATEGIC',
      shortCode: 'STRATEGIC',
      title: 'Arsitek Akademik Strategis (Self-Regulated)',
      subtitle: 'Regulasi Diri Optimal · Tempo Deliberatif',
      psychologicalRoot: 'Efikasi Diri Akademik & Regulasi Metakognitif (Zimmerman, 2002)',
      strengthFact: 'Mampu menjaga ritme inisiasi dini, mengendalikan beban kognitif di bawah ambang batas, dan tahan terhadap distraksi.',
      blindSpotFact: 'Waspadai perfeksionisme berlebih saat menghadapi Tugas Akhir berskala besar.',
      discussionPrompt:
        'Diskusikan bersama kelompokmu: Strategi pembagian kartu dan pengaturan energi apa yang paling krusial membuat tim kalian berhasil menjaga keseimbangan semester ini?',
    }
  }

  const ranked = [
    { key: 'initiation' as const, score: initiationScore },
    { key: 'timeManagement' as const, score: timeScore },
    { key: 'focusPersistence' as const, score: focusScore },
  ].sort((a, b) => a.score - b.score)

  const weakest = ranked[0].key
  if (weakest === 'initiation') {
    return {
      id: 'ARCH_HESITANT',
      shortCode: 'HESITANT',
      title: 'Penunda Inisiasi (The Hesitant Starter)',
      subtitle: 'Dominan Core Procrastination (LO 1)',
      psychologicalRoot: 'Task Aversion & Kecemasan Memulai (Blunt & Pychyl, 2000)',
      strengthFact: 'Saat tugas sudah berhasil disentuh melewati langkah pertama, tim mampu mengejar ketertinggalan progres.',
      blindSpotFact: 'Sering membiarkan tugas baru mengendap di 0% terlalu lama hingga memicu penalti Beban Inisiasi.',
      discussionPrompt:
        'Diskusikan bersama kelompokmu: Mengapa banyak tugas baru yang kalian biarkan 0% di awal? Buka [Katalog 35 Teknik] di Menu Utama dan temukan kartu yang memberi keuntungan khusus saat progres tugas masih di bawah 10%–20%!',
    }
  }

  if (weakest === 'timeManagement') {
    return {
      id: 'ARCH_DEADLINER',
      shortCode: 'DEADLINER',
      title: 'Pejuang Tenggat Panik (The Panic Deadliner)',
      subtitle: 'Dominan Poor Time Management (LO 2)',
      psychologicalRoot: 'Hyperbolic Discounting & Planning Fallacy (Steel, 2007)',
      strengthFact: 'Memiliki daya dobrak tinggi di saat genting (Adrenaline Rush) untuk menyelamatkan tugas di detik akhir.',
      blindSpotFact: 'Menumpuk terlalu banyak tugas aktif secara bersamaan hingga memicu Overload malam dan mengandalkan aksi mepet tenggat.',
      discussionPrompt:
        'Diskusikan bersama kelompokmu: Bagaimana pola beban mental kalian saat mendekati batas tenggat waktu? Temukan teknik di katalog yang membantu memecah tugas atau menyusun prioritas sebelum malam tiba!',
    }
  }

  return {
    id: 'ARCH_SWAPPER',
    shortCode: 'SWAPPER',
    title: 'Pelompat Fokus Impulsif (The Distracted Swapper)',
    subtitle: 'Dominan Work Disconnection (LO 3)',
    psychologicalRoot: 'Attention Residue & Kegagalan Kontrol Impuls (Leroy, 2009)',
    strengthFact: 'Responsif terhadap dinamika kampus dan cepat beradaptasi mencoba berbagai variasi kartu teknik.',
    blindSpotFact: 'Terlalu sering berpindah-pindah target tugas sebelum tuntas dan mudah tergoda memilih opsi jalan pintas yang merugikan.',
    discussionPrompt:
      'Diskusikan bersama kelompokmu: Apa yang paling sering memecah konsentrasi kalian di tengah jalan? Cari tahu teknik komitmen dan perisai fokus di katalog untuk menahan godaan distraksi kampus!',
  }
}

export const evaluateMaps15 = (run: ActiveRunState): Maps15Evaluation => {
  const eligibleTasks = (run.activeTasks ?? []).filter((t) => t.status !== 'QUEUED')
  const history = run.actionHistory ?? []

  // --- DIMENSI 1: Inisiasi Tugas (Core Procrastination) ---
  let totalDelay = 0
  let dragCount = 0

  for (const t of eligibleTasks) {
    const delay =
      t.firstTouchedDelayBabak !== undefined
        ? t.firstTouchedDelayBabak
        : t.unstartedBabakCount ?? 0

    totalDelay += delay
    if ((t.unstartedBabakCount ?? 0) >= 4) {
      dragCount += 1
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
        const isCritical =
          e.deltaProgress?.some((p) => p.remainingBabak !== undefined && p.remainingBabak <= 4) ||
          e.techniqueId === 'TEK_24'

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
    (e) =>
      e.type === 'NIGHT' &&
      (e.description.includes('Overload') ||
        e.description.includes('Beban Mental >= 8') ||
        e.specialEffects?.some((s) => s.includes('Overload') || s.includes('>= 8')))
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

  const chronologicalHistory = [...history].reverse()

  for (const e of chronologicalHistory) {
    if (e.type === 'TURN_IN' && e.deltaProgress && e.deltaProgress.length > 0) {
      if (e.deltaProgress[0].taskName === lastTargetTaskName) {
        lastTargetCompleted = true
      }
      continue
    }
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

  const overallSelfRegulation = Math.round((initiationScore + timeScore + focusScore) / 3)

  // --- TELEMETRI TAMBAHAN: Latensi, Rasio Aksi, Top Kartu, & Arketipe ---
  const latency = calcLatencyMetrics(run)

  const actionCounts = {
    card: history.filter((e) => e.type === 'CARD').length,
    rest: history.filter((e) => e.type === 'REST').length,
    lecture: history.filter((e) => e.type === 'LECTURE').length,
  }

  const cardCountsMap: Record<string, number> = {}
  for (const e of history) {
    if (e.type === 'CARD' && e.techniqueId) {
      cardCountsMap[e.techniqueId] = (cardCountsMap[e.techniqueId] ?? 0) + 1
    }
  }
  const topCards = Object.entries(cardCountsMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([id, count]) => ({ id: id as TechniqueId, count }))

  const categoryCounts = {
    init: initCardCount,
    plan: planCardCount,
    shield: shieldedCount,
  }

  const archetype = resolveArchetype(initiationScore, timeScore, focusScore, overallSelfRegulation)

  return {
    initiation,
    timeManagement,
    focusPersistence,
    overallSelfRegulation,
    latency,
    actionCounts,
    topCards,
    categoryCounts,
    taskSwitchCount,
    archetype,
  }
}

export const generateTelemetryCode = (
  run: ActiveRunState,
  evalData: Maps15Evaluation,
  groupCode: string = '01',
  runNumber: number = 1
): string => {
  const cleanGroup =
    groupCode
      .trim()
      .replace(/^KEL[-_:\s]*/i, '')
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .toUpperCase() || '01'

  const gpaStr = (run.finalGpa ?? 0).toFixed(2)
  const scoreStr = Math.round(run.finalScore ?? 0)
  const mapsStr = `${evalData.initiation.score},${evalData.timeManagement.score},${evalData.focusPersistence.score},${evalData.overallSelfRegulation}`
  const latStr = `${evalData.latency.avgDecisionSeconds.toFixed(1)}s,I${evalData.latency.impulsiveRate}%,H${evalData.latency.hesitationRate}%`
  const chLatStr = evalData.latency.chapterAvgSeconds.map((v) => v.toFixed(1)).join(',')
  const ratioStr = `${evalData.actionCounts.card}C/${evalData.actionCounts.rest}R/${evalData.actionCounts.lecture}L`
  const topStr =
    evalData.topCards.length > 0
      ? evalData.topCards.map((c) => `${c.id}:${c.count}`).join(',')
      : 'NONE'
  const tagsStr = `INIT:${evalData.categoryCounts.init},PLAN:${evalData.categoryCounts.plan},SHLD:${evalData.categoryCounts.shield}`

  return [
    'JADWALIN-V2',
    `KEL:${cleanGroup}`,
    `R:${runNumber}`,
    `CHR:${run.characterId}`,
    `GPA:${gpaStr}`,
    `SCR:${scoreStr}`,
    `MAPS:${mapsStr}`,
    `LAT:${latStr}`,
    `CH_LAT:${chLatStr}`,
    `RATIO:${ratioStr}`,
    `TOP:${topStr}`,
    `TAGS:${tagsStr}`,
    `SWTCH:${evalData.taskSwitchCount}`,
    `ARCH:${evalData.archetype.shortCode}`,
  ].join('|')
}
