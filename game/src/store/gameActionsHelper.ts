import { ABSENCE_TOLERANCE, UNDERSTANDING_CAP } from '../data/constants'
import type { ActiveRunState, CampusEventChoice, TaskId } from '../data/types'
import { calcSemesterRemainingBabak, clampStat } from '../engine/formula'
import { parseSpecialStatus, resolveEventTargetTask } from '../engine/campusEvent'
import { checkLectureScheduled } from './gameTurn'
import { getNextEligibleArrivalTask } from '../engine/taskSpawn'

export { parseSpecialStatus, resolveEventTargetTask }

export const applyLectureAttendance = (
  run: ActiveRunState,
  attended: boolean
): { nextRun: ActiveRunState; isGameOver: boolean } => {
  const entryId = `act-${Date.now()}`
  const { course } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
  const targetCourse = course ?? (run.activeTasks[0]?.course || 'Umum')

  if (attended) {
    const curUnd = run.courseUnderstanding[targetCourse] ?? 0
    const bonusUnd = run.characterId === 'CHR-03' ? 25 : 20
    const nextUnderstanding = {
      ...run.courseUnderstanding,
      [targetCourse]: Math.min(UNDERSTANDING_CAP, curUnd + bonusUnd),
    }

    const hasIvyLee = run.phase === 'Pagi' && (run.activeConditions ?? []).some((c) => c.key === 'buff_ivy_lee')
    const energyDelta = hasIvyLee ? -1 : -3
    const updatedConditions = hasIvyLee
      ? (run.activeConditions ?? []).filter((c) => c.key !== 'buff_ivy_lee')
      : run.activeConditions

    const hasPremortem = (run.activeConditions ?? []).some((c) => c.key === 'buff_premortem')
    const finalStress = hasPremortem ? 9 : clampStat(run.stats.stress + 1)

    const specialEffects: string[] = ['Hadir terverifikasi (Absensi kuliah aman)']
    if (hasIvyLee) specialEffects.push('Diskon Ivy Lee: Biaya energi dipotong 50%')
    if (run.characterId === 'CHR-03') specialEffects.push('Bonus Celyn: +5 Paham Tambahan')

    const logEntry = {
      id: entryId,
      cycle: run.cycle,
      phase: run.phase,
      type: 'LECTURE' as const,
      title: `Hadir Kuliah: ${targetCourse}`,
      description: `Hadir perkuliahan ${targetCourse} (+${bonusUnd} Paham, ${energyDelta}⚡, +1⚠)`,
      deltaStats: { energy: energyDelta, joy: 0, stress: 1 },
      deltaUnderstanding: [{
        course: targetCourse,
        delta: bonusUnd,
        prevUnderstanding: curUnd,
        newUnderstanding: nextUnderstanding[targetCourse] ?? curUnd + bonusUnd,
      }],
      specialEffects,
    }
    return {
      nextRun: {
        ...run,
        stats: {
          ...run.stats,
          energy: clampStat(run.stats.energy + energyDelta),
          joy: run.stats.joy,
          stress: finalStress,
        },
        courseUnderstanding: nextUnderstanding,
        activeConditions: updatedConditions,
        lectureActive: false,
        actionHistory: [logEntry, ...(run.actionHistory ?? [])],
      },
      isGameOver: false,
    }
  }

  const nextAbsence = run.absenceCount + 1
  if (nextAbsence > ABSENCE_TOLERANCE) {
    return {
      nextRun: { ...run, absenceCount: nextAbsence, gameState: 'STATE_GAME_OVER', finalEndingId: 'END_09' },
      isGameOver: true,
    }
  }

  const logEntry = {
    id: entryId,
    cycle: run.cycle,
    phase: run.phase,
    type: 'LECTURE' as const,
    title: `Bolos Kuliah: ${targetCourse}`,
    description: `Membolos sesi kuliah (${nextAbsence}/${ABSENCE_TOLERANCE} toleransi)`,
    specialEffects: [`Peringatan Absensi: Bolos ke-${nextAbsence} (Batas Toleransi: ${ABSENCE_TOLERANCE})`],
  }
  return {
    nextRun: {
      ...run,
      absenceCount: nextAbsence,
      lectureActive: false,
      actionHistory: [logEntry, ...(run.actionHistory ?? [])],
    },
    isGameOver: false,
  }
}

export const applyAcceptArrivalTask = (run: ActiveRunState): ActiveRunState => {
  if (!run.pendingTaskArrival) return run
  const arrival = run.pendingTaskArrival
  const semBabak = calcSemesterRemainingBabak(run.cycle, run.phase)
  const actualRemaining = arrival.scale === 'Tugas Akhir' ? semBabak : Math.min(arrival.remainingBabak, semBabak)
  const tasks = run.activeTasks.map((t) =>
    t.id === arrival.id ? { ...t, status: 'ACTIVE' as const, remainingBabak: actualRemaining } : t
  )
  const logEntry = {
    id: `act-${Date.now()}`,
    cycle: run.cycle,
    phase: run.phase,
    type: 'TASK' as const,
    title: `Tugas Masuk: ${arrival.name}`,
    description: `Menerima tugas kuliah resmi dari dosen pengampu: ${arrival.course} (Skala: ${arrival.scale})`,
    specialEffects: [
      `Mata Kuliah: ${arrival.course}`,
      `Skala: ${arrival.scale}`,
      `Target: ${arrival.targetProgress} Progres`,
      `Tenggat Waktu: ${actualRemaining} Babak`,
    ],
  }
  return {
    ...run,
    activeTasks: tasks,
    selectedTaskId: run.selectedTaskId ?? arrival.id,
    pendingTaskArrival: null,
    actionHistory: [logEntry, ...(run.actionHistory ?? [])],
  }
}

export const applyTurnInTask = (run: ActiveRunState, taskId: TaskId): ActiveRunState => {
  const target = run.activeTasks.find((t) => t.id === taskId)
  if (!target) return run

  const isTA = target.scale === 'Tugas Akhir'
  const isClutchValid = isTA && run.characterId !== 'CHR-03' && target.progress >= 85
  const isReady = target.progress >= target.targetProgress || isClutchValid

  const curUnd = run.courseUnderstanding[target.course] ?? 0
  const tasks = run.activeTasks.map((t) => {
    if (t.id !== taskId) return t
    if (isReady) {
      return {
        ...t,
        status: 'COMPLETED' as const,
        submittedProgress: t.progress,
        submittedUnderstanding: curUnd,
        isSubmittedInvalid: false,
      }
    } else {
      return {
        ...t,
        status: 'DROPPED' as const,
        submittedProgress: t.progress,
        submittedUnderstanding: curUnd,
        isSubmittedInvalid: true,
      }
    }
  })

  const nextPinned = (run.pinnedTaskIds ?? []).filter((id) => id !== taskId)
  let nextSelectedId = run.selectedTaskId
  if (run.selectedTaskId === taskId) {
    nextSelectedId = nextPinned[0] ?? tasks.find((t) => t.status === 'ACTIVE')?.id ?? null
  }

  const specialEffects: string[] = [
    isReady
      ? 'Status: DITERIMA / RAMPUNG (Tersimpan untuk evaluasi IPK semester)'
      : 'Status: DITOLAK / INVALID (Tugas dikumpulkan sebelum rampung)',
  ]
  if (isClutchValid && target.progress < target.targetProgress) {
    specialEffects.push('The 85% Rule (Clutch Submit): Tugas TA diterima walau belum 100%!')
  }

  const logEntry = {
    id: `act-${Date.now()}`,
    cycle: run.cycle,
    phase: run.phase,
    type: 'TURN_IN' as const,
    title: isReady ? `Kumpulkan: ${target.name}` : `Kumpulkan Dini (Invalid): ${target.name}`,
    description: isReady
      ? `Tugas ${target.name} berhasil dikumpulkan (${target.progress}/${target.targetProgress} progres, ${curUnd} pemahaman).`
      : `Tugas ${target.name} dikumpulkan sebelum rampung (${target.progress}/${target.targetProgress} progres). Tugas dinyatakan ditolak/invalid.`,
    deltaProgress: [{
      taskName: target.name,
      delta: 0,
      prevProgress: target.progress,
      newProgress: target.progress,
      targetProgress: target.targetProgress,
    }],
    deltaUnderstanding: [{
      course: target.course,
      delta: 0,
      prevUnderstanding: curUnd,
      newUnderstanding: curUnd,
    }],
    specialEffects,
  }

  const followUpArrival = isReady && run.cycle <= 13 ? getNextEligibleArrivalTask(tasks, run.characterId, run.cycle) : null

  return {
    ...run,
    activeTasks: tasks,
    pinnedTaskIds: nextPinned,
    selectedTaskId: nextSelectedId,
    isClutchSubmitted: run.isClutchSubmitted || (isClutchValid && target.progress < target.targetProgress),
    pendingTaskArrival: followUpArrival ?? run.pendingTaskArrival,
    actionHistory: [logEntry, ...(run.actionHistory ?? [])],
  }
}

export const applyDropTask = (run: ActiveRunState, taskId: TaskId): ActiveRunState => {
  return applyTurnInTask(run, taskId)
}

export const applySubmitClutch = (run: ActiveRunState): ActiveRunState => {
  if (run.characterId === 'CHR-03') return run
  const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
  if (!taTask) return run
  return applyTurnInTask(run, taTask.id)
}

export const applyCampusEventChoice = (
  run: ActiveRunState,
  choice: CampusEventChoice,
  eventTitle: string
): ActiveRunState => {
  const hasPremortem = (run.activeConditions ?? []).some((c) => c.key === 'buff_premortem')
  const hasFlowState = (run.activeConditions ?? []).some((c) => c.key === 'buff_flow_state')
  const hasWoop = (run.activeConditions ?? []).some((c) => c.key === 'buff_woop')
  let stressGain = choice.stress
  if (hasWoop && stressGain > 1) {
    stressGain = 1
  }
  let nextStress = clampStat(run.stats.stress + stressGain)
  if (hasFlowState && nextStress > run.stats.stress) nextStress = run.stats.stress
  if (hasPremortem) nextStress = 9

  const nextStats = {
    energy: clampStat(run.stats.energy + choice.energy),
    joy: clampStat(run.stats.joy + choice.joy),
    stress: nextStress,
  }

  const targetTask = resolveEventTargetTask(
    run.activeTasks,
    run.selectedTaskId,
    choice.targetScope ?? 'Acak (Semua Tugas Aktif)'
  )

  let updatedTasks = run.activeTasks
  if (targetTask && choice.progress !== 0) {
    const isCelyn = run.characterId === 'CHR-03'
    const maxCap = isCelyn ? Math.round(targetTask.targetProgress * 1.2) : targetTask.targetProgress
    updatedTasks = run.activeTasks.map((t) => {
      if (t.id === targetTask.id) {
        const nextProg = Math.max(0, Math.min(maxCap, t.progress + choice.progress))
        const touchedDelay =
          t.progress === 0 && nextProg > 0
            ? t.firstTouchedDelayBabak ?? (t.unstartedBabakCount ?? 0)
            : t.firstTouchedDelayBabak
        return { ...t, progress: nextProg, firstTouchedDelayBabak: touchedDelay }
      }
      return t
    })
  }

  const nextUnderstanding = { ...run.courseUnderstanding }
  if (targetTask && choice.understanding !== 0) {
    const curUnd = nextUnderstanding[targetTask.course] ?? 0
    nextUnderstanding[targetTask.course] = Math.max(0, Math.min(UNDERSTANDING_CAP, curUnd + choice.understanding))
  }

  const newCondition = parseSpecialStatus(choice.specialStatus, run.cycle)
  let updatedConditions = [...(run.activeConditions ?? [])]
  if (newCondition) {
    updatedConditions = updatedConditions.filter((c) => c.key !== newCondition.key)
    updatedConditions.push(newCondition)
  }

  const specialEffects: string[] = []
  if (newCondition) specialEffects.push(`+ Kondisi: ${newCondition.name} (${newCondition.durationTurns} babak)`)
  if (hasFlowState && choice.stress > 0) specialEffects.push('Flow State: Kenaikan stres dibatalkan')
  if (hasPremortem) specialEffects.push('Pre-Mortem: Stres dikunci pada nilai aman 9')

  const deltaProgress = targetTask && choice.progress !== 0 ? [{
    taskName: targetTask.name,
    delta: choice.progress,
    prevProgress: targetTask.progress,
    newProgress: Math.max(0, Math.min(run.characterId === 'CHR-03' ? Math.round(targetTask.targetProgress * 1.2) : targetTask.targetProgress, targetTask.progress + choice.progress)),
    targetProgress: targetTask.targetProgress,
  }] : undefined

  const deltaUnderstanding = targetTask && choice.understanding !== 0 ? [{
    course: targetTask.course,
    delta: choice.understanding,
    prevUnderstanding: nextUnderstanding[targetTask.course] ? (nextUnderstanding[targetTask.course] - choice.understanding) : 0,
    newUnderstanding: nextUnderstanding[targetTask.course] ?? 0,
  }] : undefined

  const choiceTitle = choice.label || choice.text || 'Pilihan Keputusan'
  const logEntry = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    cycle: run.cycle,
    phase: run.phase,
    type: 'EVENT' as const,
    title: `Event: ${eventTitle}`,
    description: `Pilihan: "${choiceTitle}"`,
    deltaStats: { energy: choice.energy, joy: choice.joy, stress: choice.stress },
    deltaProgress,
    deltaUnderstanding,
    specialEffects: specialEffects.length > 0 ? specialEffects : undefined,
  }

  return {
    ...run,
    stats: nextStats,
    activeTasks: updatedTasks,
    courseUnderstanding: nextUnderstanding,
    activeConditions: updatedConditions,
    pendingEventId: null,
    gameState: 'STATE_ACTION_SELECT',
    actionHistory: [logEntry, ...(run.actionHistory ?? [])],
  }
}
