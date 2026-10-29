// src/store/gameTurn.ts - Turn Logic, Card Actions & Lecture Checks
import { HAND_SIZE, UNDERSTANDING_CAP } from '../data/constants'
import jadwalJson from '../data/jadwal_kuliah.json'
import type { ActiveRunState, CharacterId, ConditionState, CourseName, Phase, PlayerStats, TaskId, TaskRunState, TechniqueId } from '../data/types'
import { applyEventRestModifiers } from '../engine/campusEvent'
import { resolveCardPlayed } from '../engine/deck'
import { clampStat } from '../engine/formula'
import { rollRandomRest } from '../engine/rest'
import { createRng } from '../engine/rng'
import { calculateTechniqueEffect, getTechniqueData } from '../engine/technique'

export const checkLectureScheduled = (characterId: CharacterId, cycle: number, phase: Phase) => {
  const match = (jadwalJson as Array<{ characterId: string; course: string; activeCycles: string; phase: string; sessionType: string }>).find(
    (j) => j.characterId === characterId && j.phase === phase && j.sessionType.includes('Playable') && j.activeCycles.includes(`Cycle ${cycle}`)
  )
  return { isScheduled: !!match, course: match?.course }
}

export const getHandSizeForPhase = (characterId: CharacterId, phase: Phase): number => {
  if (phase === 'Pagi') {
    if (characterId === 'CHR-02') return 2
    if (characterId === 'CHR-04') return 4
  }
  return HAND_SIZE
}

export const applyTechniqueToRun = (
  run: ActiveRunState,
  techniqueId: TechniqueId,
  targetTaskId: TaskId | null
): { nextRun: ActiveRunState; skipNextPhase: boolean } => {
  const tek = getTechniqueData(techniqueId)
  if (!tek) return { nextRun: run, skipNextPhase: false }

  const rng = createRng(run.seed + run.cycle * 13 + run.stats.energy * 3)
  const res = calculateTechniqueEffect(run, techniqueId, targetTaskId, rng)
  const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
  const targetTask = techniqueId === 'TEK_24' && taTask
    ? taTask
    : run.activeTasks.find((t) => t.id === targetTaskId) ?? run.activeTasks.find((t) => t.status === 'ACTIVE')

  const bonusMap = res.otherTasksBonus
    ? new Map(res.otherTasksBonus.map((b) => [b.taskId, b.progressDelta]))
    : null

  let updatedTasks: TaskRunState[] = []
  if (res.chunkedTasks) {
    for (const t of run.activeTasks) {
      if (t.id === targetTask?.id) updatedTasks.push(...res.chunkedTasks)
      else updatedTasks.push(t)
    }
  } else {
    updatedTasks = run.activeTasks.map((t) => {
      if (t.id === targetTask?.id) {
        const newProg = res.targetCompletedInstant
          ? Math.max(t.targetProgress, t.progress + res.progressGain)
          : t.progress + res.progressGain
        const touchedDelay = t.progress === 0 && newProg > 0 ? (t.firstTouchedDelayBabak ?? t.unstartedBabakCount ?? 0) : t.firstTouchedDelayBabak
        if (techniqueId === 'TEK_24' && t.scale === 'Tugas Akhir') {
          const isClutchValid = run.characterId !== 'CHR-03' && (newProg / t.targetProgress >= 0.85)
          if (isClutchValid || newProg >= t.targetProgress) {
            return {
              ...t,
              progress: newProg,
              status: 'COMPLETED' as const,
              submittedProgress: newProg,
              submittedUnderstanding: run.courseUnderstanding[t.course] ?? 0,
              isSubmittedInvalid: false,
              firstTouchedDelayBabak: touchedDelay,
            }
          }
        }
        return { ...t, progress: newProg, firstTouchedDelayBabak: touchedDelay }
      }
      let extra = 0
      if (res.splashProgress && t.status === 'ACTIVE') extra += res.splashProgress
      if (bonusMap?.has(t.id) && t.status === 'ACTIVE') extra += bonusMap.get(t.id)!
      if (extra > 0) {
        const newProg = t.progress + extra
        const touchedDelay = t.progress === 0 && newProg > 0 ? (t.firstTouchedDelayBabak ?? t.unstartedBabakCount ?? 0) : t.firstTouchedDelayBabak
        return { ...t, progress: newProg, firstTouchedDelayBabak: touchedDelay }
      }
      return t
    })
  }

  const curUnd = run.courseUnderstanding[res.course] ?? 0
  const nextUnderstanding = { ...run.courseUnderstanding, [res.course]: Math.max(0, Math.min(UNDERSTANDING_CAP, curUnd + res.extraUnderstanding)) }
  if (res.splashCourse) {
    const oldSplash = nextUnderstanding[res.splashCourse.course] ?? 0
    nextUnderstanding[res.splashCourse.course] = Math.min(UNDERSTANDING_CAP, oldSplash + res.splashCourse.amount)
  }

  let fabianJokiTriggered = false
  if (res.fabianSideHustleResult) {
    const fRes = res.fabianSideHustleResult
    if (fRes.type === 'UNDERSTANDING') {
      const cur = nextUnderstanding[fRes.course] ?? 0
      nextUnderstanding[fRes.course] = Math.min(UNDERSTANDING_CAP, cur + fRes.amount)
    } else if (fRes.type === 'PROGRESS') {
      updatedTasks = updatedTasks.map((t) => {
        if (t.id === fRes.taskId) {
          return { ...t, progress: t.progress + fRes.amount }
        }
        return t
      })
    } else if (fRes.type === 'JOKI') {
      fabianJokiTriggered = true
      nextUnderstanding[fRes.course] = Math.max(nextUnderstanding[fRes.course] ?? 0, 100)
      updatedTasks = updatedTasks.map((t) => {
        if (t.id === fRes.taskId) {
          return {
            ...t,
            progress: t.targetProgress,
            status: 'COMPLETED' as const,
            submittedProgress: t.targetProgress,
            submittedUnderstanding: 100,
            finalGrade: 'A-' as const,
            isSubmittedInvalid: false,
          }
        }
        return t
      })
    }
  }

  const { discardPile, exhaustPile } = resolveCardPlayed(techniqueId, run.discardPile, run.exhaustPile)
  let combinedConditions = [...(run.activeConditions ?? [])]
  for (const nc of res.newConditions) {
    const idx = combinedConditions.findIndex((c) => c.key === nc.key)
    if (idx >= 0) combinedConditions[idx] = nc
    else combinedConditions.push(nc)
  }
  if (res.consumeIvyLee) combinedConditions = combinedConditions.filter((c) => c.key !== 'buff_ivy_lee')
  if (res.consumeInterleaving) combinedConditions = combinedConditions.filter((c) => c.key !== 'buff_interleaving')
  if (res.nextJoy < 9) combinedConditions = combinedConditions.filter((c) => c.key !== 'theZone')
  else if (!combinedConditions.some((c) => c.key === 'theZone')) combinedConditions.push({ key: 'theZone', name: 'The Zone (+4 Progres, -1 Biaya Energi)', durationTurns: -1 })

  // Handle pinned task replacement when task chunking occurs
  let nextPinnedIds = run.pinnedTaskIds ?? []
  if (res.chunkedTasks && targetTask && nextPinnedIds.includes(targetTask.id)) {
    const remainingPins = nextPinnedIds.filter((id) => id !== targetTask.id)
    const chunkIds = res.chunkedTasks.map((c) => c.id)
    nextPinnedIds = [...remainingPins, ...chunkIds].slice(0, 3)
  }

  const finalStress = combinedConditions.some((c) => c.key === 'buff_premortem') ? 9 : res.nextStress

  const undStr = res.extraUnderstanding >= 0 ? `+${res.extraUnderstanding}` : `${res.extraUnderstanding}`
  const engStr = res.energyCost > 0 ? `+${res.energyCost}` : `${res.energyCost}`
  let desc = res.chunkedTasks
    ? `Memecah ${targetTask?.name} menjadi 3 sub-tugas [Chunk-1..3]`
    : `Target: ${targetTask?.name ?? 'Tugas'} (+${res.progressGain} Progres, ${undStr} Paham, ${engStr}⚡)`
  if (techniqueId === 'TEK_24' && targetTask?.scale === 'Tugas Akhir') {
    const nextProg = targetTask.progress + res.progressGain
    const isClutchValid = run.characterId !== 'CHR-03' && (nextProg / targetTask.targetProgress >= 0.85)
    if (nextProg >= targetTask.targetProgress) desc = `Target: ${targetTask.name} (+39 Progres, TERSUBMIT LENGKAP 100%!⚡)`
    else if (isClutchValid) desc = `Target: ${targetTask.name} (+39 Progres, TERSUBMIT via Kumpul Darurat (85%)!⚡)`
    else desc = `Target: ${targetTask.name} (+39 Progres, ${nextProg}/${targetTask.targetProgress} - Gagal mencapai 85% untuk submit)`
  }

  const deltaProgress = []
  if (targetTask && res.progressGain !== 0) {
    const updatedTarget = updatedTasks.find((t) => t.id === targetTask.id)
    if (updatedTarget) deltaProgress.push({ taskName: targetTask.name, delta: res.progressGain, prevProgress: targetTask.progress, newProgress: updatedTarget.progress, targetProgress: targetTask.targetProgress, remainingBabak: targetTask.remainingBabak })
  }
  if (bonusMap) {
    bonusMap.forEach((gain, taskId) => {
      const orig = run.activeTasks.find((t) => t.id === taskId)
      const upd = updatedTasks.find((t) => t.id === taskId)
      if (orig && upd && gain !== 0) deltaProgress.push({ taskName: orig.name, delta: gain, prevProgress: orig.progress, newProgress: upd.progress, targetProgress: orig.targetProgress, remainingBabak: orig.remainingBabak })
    })
  }

  const deltaUnderstanding = []
  if (res.extraUnderstanding !== 0) deltaUnderstanding.push({ course: res.course, delta: res.extraUnderstanding, prevUnderstanding: curUnd, newUnderstanding: nextUnderstanding[res.course] ?? Math.max(0, curUnd + res.extraUnderstanding) })
  if (res.splashCourse && res.splashCourse.amount > 0) {
    const oldSplash = run.courseUnderstanding[res.splashCourse.course] ?? 0
    deltaUnderstanding.push({ course: res.splashCourse.course, delta: res.splashCourse.amount, prevUnderstanding: oldSplash, newUnderstanding: nextUnderstanding[res.splashCourse.course] ?? oldSplash + res.splashCourse.amount })
  }

  const specialEffects: string[] = []
  if (res.chunkedTasks) specialEffects.push(`Task Chunking: Memecah tugas menjadi 3 sub-tugas [Chunk-1..3]`)
  if (res.targetCompletedInstant) specialEffects.push('Tugas langsung terselesaikan seketika!')
  if (res.skipNextPhase) specialEffects.push('Begadang / Kelelahan: Melewati 1 babak berikutnya')
  if (res.consumeIvyLee) specialEffects.push('Diskon Ivy Lee: Biaya energi dipotong 50%')
  if (res.consumeInterleaving) specialEffects.push('Interleaving: Konsumsi buff rotasi mata kuliah')
  for (const nc of res.newConditions) specialEffects.push(`+ Kondisi: ${nc.name} (${nc.durationTurns} babak)`)
  const condFlags: [string, string][] = [
    ['buff_woop', 'WOOP: Kenaikan stres diredam menjadi +1'],
    ['buff_flow_state', 'Flow State: Kenaikan stres dibatalkan'],
    ['buff_eisenhower', 'Eisenhower: Bonus flat +4 progres'],
    ['buff_mind_mapping', 'Mind Mapping: Pengganda progres +33% aktif'],
    ['buff_time_blocking', 'Time Blocking: Pengganda progres +35% & diskon -1⚡ aktif'],
    ['buff_premortem', 'Pre-Mortem: Pengganda progres +50% aktif, stres terkunci di 9'],
    ['in_a_mood', 'In A Mood Nirmala: Suasana hati pas memicu bonus +15% Progres & Pemahaman'],
    ['debuff_doomscrolling', 'Doomscrolling: Efektivitas pemahaman materi berkurang -20%'],
    ['debuff_late_hangout', 'Nongkrong Kemaleman: Konsumsi energi kartu berlipat 2x'],
    ['debuff_binge_watch', 'Binge Watch: Konsumsi energi kartu bertambah +1⚡'],
    ['debuff_food_coma', 'Food Coma: Efisiensi progres pengerjaan turun -15%'],
  ]
  for (const [k, msg] of condFlags) {
    if (run.activeConditions?.some((c) => c.key === k)) specialEffects.push(msg)
  }
  if (run.activeConditions?.some((c) => c.key === 'buff_feynman') && res.extraUnderstanding > 0) specialEffects.push('Teknik Feynman: Bonus pemahaman +20% aktif')
  if (run.activeConditions?.some((c) => c.key === 'buff_leitner') && res.extraUnderstanding > 0) specialEffects.push('Sistem Leitner: Bonus pemahaman +15% aktif')
  if (run.characterId === 'CHR-02' && run.phase === 'Malam') specialEffects.push('Sinergi Malam Nirmala: Progres & Pemahaman 1.75x (+75%)')
  if (run.characterId === 'CHR-02' && run.phase === 'Siang') specialEffects.push('Kelesuan Siang Nirmala: Pemahaman materi siang -10%')
  if (run.characterId === 'CHR-01' && run.phase === 'Malam') specialEffects.push('Kelelahan Malam Raden: Konsumsi energi kartu bertambah +1⚡')
  if (run.characterId === 'CHR-03' && tek.progress > 10) specialEffects.push('Perfeksionis Celyn: Beban kartu progres besar memicu +1 Stres')
  if (run.characterId === 'CHR-03' && targetTask?.scale === 'Tugas Akhir') specialEffects.push('Keraguan Skripsi Celyn: Kecepatan pengerjaan Tugas Akhir berkurang -5%')
  if (run.characterId === 'CHR-05' && tek.understanding === 0) specialEffects.push('Reflective Learner Divan: Penalti -15% progres pada teknik tanpa pemahaman')
  if (run.activeConditions?.some((c) => c.key === 'theZone')) {
    specialEffects.push('The Zone: Bonus +4 progres, pengurangan biaya energi -1⚡')
    if (run.characterId === 'CHR-06') specialEffects.push('Deep Architect Sheva: Sinergi The Zone +30% Progres & diskon energi total -2⚡')
  }
  if (run.characterId === 'CHR-06' && targetTask?.scale === 'Kecil') specialEffects.push('Deep Architect Sheva: Efisiensi tugas kecil bertambah +10% Progres')
  if (res.fabianSideHustleResult) {
    const f = res.fabianSideHustleResult
    if (f.type === 'ENERGY') specialEffects.push('Pragmatic Hustler: Side Hustle menghasilkan bonus +3 Energi⚡!')
    else if (f.type === 'JOY') specialEffects.push('Pragmatic Hustler: Side Hustle menghasilkan bonus +3 Joy!')
    else if (f.type === 'STRESS') specialEffects.push('Pragmatic Hustler: Side Hustle meredakan -3 Stres!')
    else if (f.type === 'UNDERSTANDING') specialEffects.push(`Pragmatic Hustler: Side Hustle memberi +6 Pemahaman pada matkul ${f.course}!`)
    else if (f.type === 'PROGRESS') specialEffects.push(`Pragmatic Hustler: Side Hustle menyumbang +10 Progres ke tugas ${f.taskName}!`)
    else if (f.type === 'JOKI') specialEffects.push(`🎰 JACKPOT JOKI FABIAN: Tugas ${f.taskName} diselesaikan joki seketika (100% Progres, Jaminan Nilai A-)!`)
  }
  if (run.activeConditions?.some((c) => c.key === 'adrenalineRush') && run.phase === 'Malam') specialEffects.push('Adrenaline Rush: Kecepatan pengerjaan tugas 2x lipat di babak Malam')
  if (run.activeConditions?.some((c) => c.key === 'calmNoon' || c.key === 'buff_calm_noon') && run.phase === 'Malam') specialEffects.push('Calm Noon: Bonus +6 progres ke 2 tugas acak di babak Malam')
  if (targetTask && updatedTasks.find((t) => t.id === targetTask.id)?.status === 'COMPLETED') {
    specialEffects.push(`🎉 Tugas Rampung: ${targetTask.name} mencapai target 100%!`)
  }

  const decisionTimeMs = run.decisionStartedAt ? Math.max(100, Date.now() - run.decisionStartedAt) : undefined
  const logEntry = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`, cycle: run.cycle, phase: run.phase, type: 'CARD' as const, techniqueId,
    title: `Mainkan: ${tek.name}`, description: desc, decisionTimeMs,
    deltaStats: { energy: clampStat(run.stats.energy + res.energyCost) - run.stats.energy, joy: res.nextJoy - run.stats.joy, stress: finalStress - run.stats.stress },
    deltaProgress: deltaProgress.length > 0 ? deltaProgress : undefined,
    deltaUnderstanding: deltaUnderstanding.length > 0 ? deltaUnderstanding : undefined,
    specialEffects: specialEffects.length > 0 ? specialEffects : undefined,
  }

  const isClutchSubmittedNow = techniqueId === 'TEK_24' && targetTask?.scale === 'Tugas Akhir' &&
    run.characterId !== 'CHR-03' &&
    ((targetTask.progress + res.progressGain) / targetTask.targetProgress >= 0.85) &&
    ((targetTask.progress + res.progressGain) < targetTask.targetProgress)

  return {
    nextRun: {
      ...run,
      stats: { energy: clampStat(run.stats.energy + res.energyCost), joy: res.nextJoy, stress: finalStress },
      activeTasks: updatedTasks,
      pinnedTaskIds: nextPinnedIds,
      courseUnderstanding: nextUnderstanding,
      activeConditions: combinedConditions,
      selectedTaskId: res.chunkedTasks && run.selectedTaskId === targetTask?.id ? res.chunkedTasks[0].id : run.selectedTaskId,
      hand: run.hand.filter((id) => id !== techniqueId),
      discardPile,
      exhaustPile,
      isClutchSubmitted: run.isClutchSubmitted || isClutchSubmittedNow,
      lastRestResult: null,
      lastStudiedCourse: res.studiedCourse ?? run.lastStudiedCourse,
      fabianJokiUsed: run.fabianJokiUsed || fabianJokiTriggered,
      actionHistory: [logEntry, ...(run.actionHistory ?? [])],
    },
    skipNextPhase: !!res.skipNextPhase,
  }
}

export const applyRestToRun = (
  run: ActiveRunState
): { nextRun: ActiveRunState; tookSleepRest: boolean; skipNextPhase: boolean } => {
  const isTimeBlocking = run.activeConditions?.some((c) => c.key === 'buff_time_blocking')
  const rng = createRng(run.seed + run.cycle * 50 + run.stats.energy * 7)
  const roll = rollRandomRest(run.phase, rng, run.characterId, run.stats.stress)
  const is135 = run.activeConditions?.some((c) => c.key === 'buff_135_rule')
  const isDeepSleep = run.activeConditions?.some((c) => c.key === 'buff_deep_sleep')
  let deltaEnergy = is135 ? roll.deltaEnergy * 2 : roll.deltaEnergy
  let deltaStress = is135 ? roll.deltaStress * 2 : roll.deltaStress
  if (isDeepSleep) {
    if (deltaEnergy > 0) deltaEnergy = Math.round(deltaEnergy * 1.5)
    if (deltaStress < 0) deltaStress = Math.round(deltaStress * 1.5)
  }
  const hasActiveTasks = run.activeTasks.some((t) => t.status === 'ACTIVE')
  if (roll.rest.id === 'IST_09' && hasActiveTasks) {
    deltaStress += 1
  }
  if (run.stats.stress >= 8 && deltaStress > -2) {
    deltaStress = -2
  }

  // Calm Noon: Terpicu jika pemain menyempatkan aksi istirahat di babak Sore setelah belajar di babak Siang
  const lastAction = run.actionHistory?.[0]
  const studiedAtSiang = run.phase === 'Sore' && (
    (lastAction && lastAction.phase === 'Siang' && (
      lastAction.type === 'LECTURE' ||
      (lastAction.type === 'CARD' && (
        (lastAction.deltaUnderstanding && lastAction.deltaUnderstanding.length > 0) ||
        (lastAction.deltaProgress && lastAction.deltaProgress.length > 0)
      ))
    )) ||
    !!run.lastStudiedCourse
  )

  let deltaJoy = roll.deltaJoy
  if (studiedAtSiang) {
    deltaStress = -5
    deltaJoy = Math.max(2, roll.deltaJoy + 2)
  }

  const isTaskFreeze = run.activeConditions?.some((c) => c.key === 'taskFreeze')
  if (isTaskFreeze && deltaJoy > 0) deltaJoy = Math.max(1, Math.floor(deltaJoy * 0.5))

  const evtRest = applyEventRestModifiers(run.activeConditions, { deltaJoy, deltaStress })
  deltaJoy = evtRest.deltaJoy
  deltaStress = evtRest.deltaStress

  if (isTimeBlocking) {
    if (deltaEnergy > 0) deltaEnergy = Math.max(1, Math.round(deltaEnergy * 0.5))
    if (deltaJoy > 0) deltaJoy = Math.round(deltaJoy * 0.5)
    if (deltaStress < 0) deltaStress = Math.round(deltaStress * 0.5)
  }

  const nextJoy = roll.rest.id === 'IST_06' && run.stats.joy < 5 && !isTimeBlocking
    ? (isTaskFreeze ? Math.min(8, run.stats.joy + Math.max(1, Math.floor((8 - run.stats.joy) * 0.5))) : 8)
    : clampStat(run.stats.joy + deltaJoy)

  const activeCourses = Array.from(new Set(run.activeTasks.map((t) => t.course)))
  const nextUnderstanding = { ...run.courseUnderstanding }
  let restUndAmount = 0
  let restUndCourse = ''
  let prevUnd = 0
  const isRadenNongkrong = run.characterId === 'CHR-01' && (roll.rest.id === 'IST_06' || roll.rest.id === 'IST_07')
  if ((roll.rest.understanding > 0 || isRadenNongkrong) && activeCourses.length > 0) {
    const targetCourse = activeCourses[Math.floor(rng() * activeCourses.length)]
    const curUnd = nextUnderstanding[targetCourse] ?? 0
    const bonus = roll.rest.id === 'IST_04' && curUnd < 40 ? 5 : 0
    let restUnd = roll.rest.understanding + bonus
    if (run.characterId === 'CHR-05' && restUnd > 0) restUnd = Math.round(restUnd * 2.5)
    if (isRadenNongkrong) restUnd += 7
    nextUnderstanding[targetCourse] = Math.min(UNDERSTANDING_CAP, curUnd + restUnd)
    restUndAmount = restUnd
    restUndCourse = targetCourse
    prevUnd = curUnd
  }

  let restConditions = [...(run.activeConditions ?? [])]
  if (is135) restConditions = restConditions.filter((c) => c.key !== 'buff_135_rule')
  if (studiedAtSiang) {
    const idx = restConditions.findIndex((c) => c.key === 'calmNoon')
    const calmNoonCond = { key: 'calmNoon', name: 'Calm Noon (+6 Progres Malam ke 2 Tugas)', durationTurns: 2 }
    if (idx >= 0) restConditions[idx] = calmNoonCond
    else restConditions.push(calmNoonCond)
  }
  if (roll.rest.id === 'IST_02' && run.phase === 'Malam') {
    const idx = restConditions.findIndex((c) => c.key === 'buff_deep_sleep')
    const deepSleepCond = { key: 'buff_deep_sleep', name: 'Tidur Nyenyak (Pemulihan 1.5x)', durationTurns: 5 }
    if (idx >= 0) restConditions[idx] = deepSleepCond
    else restConditions.push(deepSleepCond)
  }
  if (roll.rest.id === 'IST_08') {
    const idx = restConditions.findIndex((c) => c.key === 'buff_novel_reading')
    const novelCond = { key: 'buff_novel_reading', name: 'Membaca Novel (+10% Paham)', durationTurns: 2 }
    if (idx >= 0) restConditions[idx] = novelCond
    else restConditions.push(novelCond)
  }
  if (roll.rest.id === 'IST_05') {
    const idx = restConditions.findIndex((c) => c.key === 'debuff_doomscrolling')
    const cond = { key: 'debuff_doomscrolling', name: 'Doomscrolling (-20% Paham)', durationTurns: 3 }
    if (idx >= 0) restConditions[idx] = cond
    else restConditions.push(cond)
  }
  if (roll.rest.id === 'IST_07') {
    const idx = restConditions.findIndex((c) => c.key === 'debuff_late_hangout')
    const cond = { key: 'debuff_late_hangout', name: 'Nongkrong Kemaleman (Biaya Energi 2x)', durationTurns: 2 }
    if (idx >= 0) restConditions[idx] = cond
    else restConditions.push(cond)
  }
  if (roll.rest.id === 'IST_10') {
    const idx = restConditions.findIndex((c) => c.key === 'debuff_binge_watch')
    const cond = { key: 'debuff_binge_watch', name: 'Binge Watch (Biaya Energi +1)', durationTurns: 2 }
    if (idx >= 0) restConditions[idx] = cond
    else restConditions.push(cond)
  }
  if (roll.rest.id === 'IST_11') {
    const idx = restConditions.findIndex((c) => c.key === 'debuff_food_coma')
    const cond = { key: 'debuff_food_coma', name: 'Food Coma (-15% Progres)', durationTurns: 2 }
    if (idx >= 0) restConditions[idx] = cond
    else restConditions.push(cond)
  }
  if (nextJoy < 9) restConditions = restConditions.filter((c) => c.key !== 'theZone')
  else if (!restConditions.some((c) => c.key === 'theZone')) restConditions.push({ key: 'theZone', name: 'The Zone (+4 Progres, -1 Biaya Energi)', durationTurns: -1 })
  const urgentTasksCount = run.activeTasks.filter((t) => t.status === 'ACTIVE' && t.remainingBabak <= 4).length
  if (nextJoy >= 3 && urgentTasksCount <= 3) restConditions = restConditions.filter((c) => c.key !== 'taskFreeze')

  const finalRestStress = restConditions.some((c) => c.key === 'buff_premortem')
    ? 9
    : clampStat(run.stats.stress + deltaStress)

  const specialEffects: string[] = []
  if (isTaskFreeze) specialEffects.push('Task Freeze: Pemulihan Joy dari istirahat dipotong 50% (min +1)')
  if (isTimeBlocking) specialEffects.push('Time Blocking: Efisiensi pemulihan istirahat -50%')
  if (studiedAtSiang) specialEffects.push('Calm Noon: Istirahat di babak Sore meredam -5 Stres dan memulihkan +2 Joy! Bonus +6 Progres aktif di babak Malam.')
  if (is135) specialEffects.push('Metode 1-3-5: Pemulihan energi & stres digandakan 2x (Buff dikonsumsi)')
  if (isDeepSleep) specialEffects.push('Tidur Nyenyak: Efek pemulihan dikalikan 1.5x lipat')
  if (roll.rest.id === 'IST_02' && run.phase === 'Malam') specialEffects.push('+ Kondisi: Tidur Nyenyak (Pemulihan 1.5x selama 5 babak)')
  if (roll.rest.id === 'IST_08') specialEffects.push('+ Kondisi: Membaca Novel (+10% Pemahaman selama 2 babak)')
  if (roll.rest.id === 'IST_05') specialEffects.push('Doomscrolling: Efektivitas pemahaman belajar berkurang -20% selama 2 babak')
  if (roll.rest.id === 'IST_07') specialEffects.push('Nongkrong Kemaleman: Konsumsi energi aksi belajar babak berikutnya jadi 2x lipat')
  if (roll.rest.id === 'IST_09' && hasActiveTasks) specialEffects.push('Guilt Trip: Memikirkan tugas aktif menambah +1 Stres ekstra')
  if (roll.rest.id === 'IST_10') specialEffects.push('Binge Watch Maraton: Konsumsi energi aksi belajar babak berikutnya bertambah +1⚡')
  if (roll.rest.id === 'IST_11') specialEffects.push('Food Coma: Kantuk berat menurunkan efisiensi progres belajar babak berikutnya -15%')
  if (roll.rest.id === 'IST_12') specialEffects.push('Prokrastinasi Produktif: Energi habis terkuras untuk beres-beres kamar')
  if (roll.tookSleepRest) specialEffects.push('Tidur Cukup: Terhindar dari penalti Begadang saat malam')
  if (roll.skipNextPhase) specialEffects.push('Tidur Pulas: Melewati 1 babak berikutnya')
  if (run.characterId === 'CHR-05') specialEffects.push('Fokus Akademik Divan: Istirahat memberi +2 Energi dan +150% efisiensi pemahaman')
  if (isRadenNongkrong) specialEffects.push('Rehat Nongkrong Raden: Bonus +7 Pemahaman & +2 Joy sosial')
  if (run.characterId === 'CHR-02' && run.phase === 'Pagi') specialEffects.push('Kelelahan Pagi Nirmala: Pemulihan energi pagi -50%')
  if (run.characterId === 'CHR-06' && roll.rest.id === 'IST_06') specialEffects.push('Deep Architect Sheva: Nongkrong menguras -1 Energi bukannya memulihkan')
  if (run.characterId === 'CHR-06' && roll.rest.id === 'IST_03') specialEffects.push('Deep Architect Sheva: Tidur lelap kebablasan memulihkan +3 Joy')

  const deltaUnderstanding = restUndAmount > 0 ? [{ course: restUndCourse, delta: restUndAmount, prevUnderstanding: prevUnd, newUnderstanding: nextUnderstanding[restUndCourse] ?? prevUnd + restUndAmount }] : []
  const restResult = {
    id: roll.rest.id, name: roll.rest.name, energy: deltaEnergy, joy: deltaJoy, stress: deltaStress,
    description: roll.bonusNote ? `${roll.rest.description} (${roll.bonusNote})` : roll.rest.description,
    understandingBonus: restUndAmount > 0 ? { course: restUndCourse, amount: restUndAmount } : undefined,
    conditionAdded: studiedAtSiang ? 'Calm Noon (+6 Progres Malam)' : roll.rest.id === 'IST_02' && run.phase === 'Malam' ? 'Tidur Nyenyak (1.5x pemulihan)' : roll.rest.id === 'IST_08' ? 'Membaca Novel (+10% Paham)' : undefined,
    specialEffects: specialEffects.length > 0 ? specialEffects : undefined,
  }
  const decisionTimeMs = run.decisionStartedAt ? Math.max(100, Date.now() - run.decisionStartedAt) : undefined
  const logEntry = {
    id: `act-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`, cycle: run.cycle, phase: run.phase, type: 'REST' as const,
    title: `Istirahat: ${roll.rest.name}`, description: roll.bonusNote ? `${roll.rest.description} — ${roll.bonusNote}` : roll.rest.description,
    decisionTimeMs, deltaStats: { energy: deltaEnergy, joy: deltaJoy, stress: deltaStress },
    deltaUnderstanding: deltaUnderstanding.length > 0 ? deltaUnderstanding : undefined,
    specialEffects: specialEffects.length > 0 ? specialEffects : undefined,
  }

  return {
    nextRun: {
      ...run,
      fabianRestsThisCycle: run.characterId === 'CHR-04' ? (run.fabianRestsThisCycle ?? 0) + 1 : run.fabianRestsThisCycle,
      stats: { energy: clampStat(run.stats.energy + deltaEnergy), joy: nextJoy, stress: finalRestStress },
      courseUnderstanding: nextUnderstanding,
      activeConditions: restConditions,
      lastRestResult: restResult,
      actionHistory: [logEntry, ...(run.actionHistory ?? [])],
    },
    tookSleepRest: roll.tookSleepRest,
    skipNextPhase: roll.skipNextPhase,
  }
}

export const decrementTasksCountdown = (
  tasks: TaskRunState[],
  step: number = 1,
  semesterRemaining?: number
): TaskRunState[] => {
  return tasks.map((t) => {
    if (t.status !== 'ACTIVE') return t
    let remaining = Math.max(0, t.remainingBabak - step)
    if (semesterRemaining !== undefined) {
      remaining = t.scale === 'Tugas Akhir' ? semesterRemaining : Math.min(remaining, semesterRemaining)
    }
    const unstarted = t.progress === 0 ? (t.unstartedBabakCount ?? 0) + step : (t.unstartedBabakCount ?? 0)
    if (remaining <= 0) {
      if (t.progress >= t.targetProgress) {
        return { ...t, remainingBabak: 0, status: 'COMPLETED' as const, submittedProgress: t.progress, unstartedBabakCount: unstarted }
      }
      return { ...t, remainingBabak: 0, status: 'EXPIRED' as const, unstartedBabakCount: unstarted }
    }
    return { ...t, remainingBabak: remaining, unstartedBabakCount: unstarted }
  })
}

export const decrementConditionsCountdown = (conditions: ConditionState[], step: number = 1): ConditionState[] => {
  return (conditions ?? [])
    .map((c) => (c.durationTurns === -1 ? c : { ...c, durationTurns: c.durationTurns - step }))
    .filter((c) => c.durationTurns === -1 || c.durationTurns > 0)
}

export const evaluatePhaseConditions = (
  stats: PlayerStats,
  phase: Phase,
  tasks: TaskRunState[],
  conditions: ConditionState[],
  courseUnderstanding?: Record<CourseName, number>
): ConditionState[] => {
  let result = [...conditions]

  // The Zone: Joy >= 9 -> aktif; Joy < 9 -> nonaktif
  if (stats.joy >= 9) {
    const idx = result.findIndex((c) => c.key === 'theZone')
    const cond = { key: 'theZone', name: 'The Zone (+4 Progres, -1 Biaya Energi)', durationTurns: -1 }
    if (idx >= 0) result[idx] = cond; else result.push(cond)
  } else {
    result = result.filter((c) => c.key !== 'theZone')
  }

  // Adrenaline Rush: Malam & active task <= 4 babak remaining -> duration 1
  if (phase === 'Malam' && tasks.some((t) => t.status === 'ACTIVE' && t.remainingBabak <= 4)) {
    const idx = result.findIndex((c) => c.key === 'adrenalineRush')
    const cond = { key: 'adrenalineRush', name: 'Adrenaline Rush (2x Progres Malam)', durationTurns: 1 }
    if (idx >= 0) result[idx] = cond; else result.push(cond)
  }

  // Task Freeze: Joy <= 0 OR > 3 active tasks deadline <= 4 babak. Bertahan sampai Joy >= 3.
  const hasTaskFreeze = result.some((c) => c.key === 'taskFreeze')
  const urgentCount = tasks.filter((t) => t.status === 'ACTIVE' && t.remainingBabak <= 4).length
  if (hasTaskFreeze) {
    if (stats.joy >= 3 && urgentCount <= 3) result = result.filter((c) => c.key !== 'taskFreeze')
  } else if (stats.joy <= 0 || urgentCount > 3) {
    result.push({ key: 'taskFreeze', name: 'Task Freeze (Pemulihan Joy Rest 50%)', durationTurns: -1 })
  }

  // Chronic Burnout: Peringatan jika stres mencapai 10
  if (stats.stress >= 10) {
    const idx = result.findIndex((c) => c.key === 'chronicBurnout')
    const cond = { key: 'chronicBurnout', name: 'Burnout Kronis (Stres 10: DO jika 3 babak)', durationTurns: 1 }
    if (idx >= 0) result[idx] = cond; else result.push(cond)
  } else {
    result = result.filter((c) => c.key !== 'chronicBurnout')
  }

  // Over-Cap Mastery: Course understanding >= 101%
  if (courseUnderstanding && Object.values(courseUnderstanding).some((v) => v >= 101)) {
    const isMax = Object.values(courseUnderstanding).some((v) => v >= 120)
    const idx = result.findIndex((c) => c.key === 'overCapMastery')
    const cond = { key: 'overCapMastery', name: isMax ? 'Mastery Sempurna (Fix Nilai A)' : 'Over-Cap Mastery (Range A-/A)', durationTurns: -1 }
    if (idx >= 0) result[idx] = cond; else result.push(cond)
  } else {
    result = result.filter((c) => c.key !== 'overCapMastery')
  }

  return result
}
