// src/engine/technique.ts - Pure Calculation for Card Techniques TEK_01 to TEK_35
import teknikJson from '../data/teknik.json'
import type { ActiveRunState, ConditionState, TaskId, TaskRunState, TechniqueData, TechniqueId } from '../data/types'
import { applyEventTechniqueModifiers } from './campusEvent'
import { clampStat, calcProgressMultiplier } from './formula'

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

export const calculateTechniqueEffect = (
  run: ActiveRunState,
  techniqueId: TechniqueId,
  targetTaskId: TaskId | null,
  rng: () => number
): TechniqueResolution => {
  const tek = getTechniqueData(techniqueId)
  if (!tek) throw new Error(`Unknown technique: ${techniqueId}`)

  const taTask = run.activeTasks.find((t) => t.scale === 'Tugas Akhir')
  const targetTask = techniqueId === 'TEK_24' && taTask
    ? taTask
    : run.activeTasks.find((t) => t.id === targetTaskId) ?? run.activeTasks.find((t) => t.status === 'ACTIVE')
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
  if (hasBuff('buff_time_blocking')) bonusMult += 0.35
  if (hasBuff('buff_premortem')) bonusMult += 0.5
  if (hasBuff('debuff_food_coma')) bonusMult -= 0.15
  if (techniqueId === 'TEK_07' && run.phase === 'Malam') bonusMult += 1.0 // Ulysses Pact (+100% / doubles base)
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
  if (hasBuff('buff_feynman')) extraUnderstanding = Math.round(extraUnderstanding * 1.2)
  if (hasBuff('buff_leitner')) extraUnderstanding = Math.round(extraUnderstanding * 1.15)
  let consumeInterleaving = false
  if (hasBuff('buff_interleaving')) {
    if (run.lastStudiedCourse && run.lastStudiedCourse === course) {
      consumeInterleaving = true
    } else {
      extraUnderstanding = Math.round(extraUnderstanding * 1.5)
      progressGain += 4
    }
  }
  if (hasBuff('buff_novel_reading')) extraUnderstanding = Math.round(extraUnderstanding * 1.1)
  if (hasBuff('debuff_doomscrolling') && extraUnderstanding > 0) extraUnderstanding = Math.round(extraUnderstanding * 0.8)
  if (hasBuff('buff_premortem')) extraUnderstanding = Math.round(extraUnderstanding * 1.5)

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
    progressGain += 6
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
    progressGain += 4
  }

  const newConditions: ConditionState[] = []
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
    case 'TEK_01': // Pomodoro: +0.14 * curUnderstanding (min 1)
      extraUnderstanding += Math.max(1, Math.round(curUnderstanding * 0.14))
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
    case 'TEK_04': // The Zeigarnik Effect: +16 if curUnderstanding < 30
      if (curUnderstanding < 30) extraUnderstanding += 16
      break
    case 'TEK_05': { // Seinfeld Strategy: streak bonus +10 & +1 Joy for streak 2, +16 & +2 Joy for streak 3
      const streakCond = run.activeConditions?.find((c) => c.key === 'seinfeld_streak')
      const match = streakCond?.name.match(/x(\d+)/)
      const streak = match ? parseInt(match[1], 10) + 1 : 1
      if (streak === 2) {
        progressGain += 10
        nextJoy = clampStat(nextJoy + 1)
      } else if (streak >= 3) {
        progressGain += 16
        nextJoy = clampStat(nextJoy + 2)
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
    case 'TEK_08': // The 10-Minute Rule: Joy > 5 gives 50:50 RNG roll: +15% target progress to random task OR +10% understanding to random course
      if (run.stats.joy > 5) {
        if (rng() < 0.5) {
          const activeList = run.activeTasks.filter((t) => t.status === 'ACTIVE')
          const chosenTask = activeList.length > 0 ? activeList[Math.floor(rng() * activeList.length)] : targetTask
          if (chosenTask) {
            const bonusProg = Math.max(1, Math.round(chosenTask.targetProgress * 0.15))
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
          const curCourseUnd = run.courseUnderstanding[chosenCourse] ?? 0
          const bonusUnd = Math.max(1, Math.round(curCourseUnd * 0.1))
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
    case 'TEK_10': // Pareto 80/20: < 80 gives +50% curUnd (max 12)
      if (curUnderstanding < 80) extraUnderstanding += Math.min(12, Math.round(curUnderstanding * 0.5))
      break
    case 'TEK_11': { // The 1-3-5 Rule: +3 progress to a secondary active task & boost next rest
      const otherActive = run.activeTasks.filter(
        (t) => t.id !== targetTask?.id && t.status === 'ACTIVE'
      )
      if (otherActive.length > 0) {
        addOtherTaskBonus(otherActive[0].id, 3)
      }
      newConditions.push({ key: 'buff_135_rule', name: '1-3-5 Rest 2x', durationTurns: 2 })
      break
    }
    case 'TEK_12': // Time Blocking: 2 turns, +35% progress, -1 energy cost, -50% rest recovery
      newConditions.push({ key: 'buff_time_blocking', name: 'Time Blocking (+35% Progres, -1⚡, Rest -50%)', durationTurns: 2 })
      break
    case 'TEK_13': { // WOOP: Convert up to 3 Stress into Joy 1:1, limit future stress gain to +1 for 3 turns
      const stressToConvert = Math.min(3, run.stats.stress)
      nextStress = clampStat(run.stats.stress - stressToConvert)
      nextJoy = clampStat(run.stats.joy + stressToConvert)
      newConditions.push({ key: 'buff_woop', name: 'WOOP Shield (+1 Stress Cap)', durationTurns: 3 })
      break
    }
    case 'TEK_14': // Premortem: lock stress to 9, 3 turns
      nextStress = 9
      newConditions.push({ key: 'buff_premortem', name: 'Premortem (Lock Stress 9, 1.5x)', durationTurns: 3 })
      break
    case 'TEK_15': // Feynman: +20% understanding for 3 turns
      newConditions.push({ key: 'buff_feynman', name: 'Metode Feynman (+20% Paham)', durationTurns: 3 })
      break
    case 'TEK_16': // Active Recall: +12% total understanding
      extraUnderstanding += Math.max(1, Math.round(curUnderstanding * 0.12))
      break
    case 'TEK_17': // SQ3R: Deep Night Session murni (no skipNextPhase)
      break
    case 'TEK_18': // Blurting: 2 turns splash progress
      newConditions.push({ key: 'buff_blurting', name: 'Blurting (Splash Progres)', durationTurns: 2 })
      break
    case 'TEK_19': // Interleaving: 4 turns alternating subject bonus (+50% Paham, +4 Progres)
      newConditions.push({ key: 'buff_interleaving', name: 'Interleaving (+50% Paham, +4 Progres)', durationTurns: 4 })
      break
    case 'TEK_20': { // Leitner System: 3-Box Tiered Mastery
      const leitnerCond = run.activeConditions?.find((c) => c.key === 'leitner_box_count')
      const match = leitnerCond?.name.match(/Kotak (\d+)/)
      const currentBox = match ? parseInt(match[1], 10) : 0
      const nextBox = Math.min(3, currentBox + 1)
      if (nextBox === 1) {
        extraUnderstanding = 8
      } else if (nextBox === 2) {
        extraUnderstanding = 12
        nextJoy = clampStat(nextJoy + 1)
      } else {
        extraUnderstanding = 16
        nextJoy = clampStat(nextJoy + 2)
        nextStress = clampStat(nextStress - 1)
      }
      newConditions.push({ key: 'leitner_box_count', name: `Leitner Kotak ${nextBox}`, durationTurns: -1 })
      break
    }
    case 'TEK_21': // Mind Mapping: +33% progress for 3 turns
      newConditions.push({ key: 'buff_mind_mapping', name: 'Mind Mapping (+33% Progres)', durationTurns: 3 })
      break
    case 'TEK_22': { // Dual Coding: splash 100% understanding to other course
      const otherCourses = Object.keys(run.courseUnderstanding).filter((c) => c !== course)
      if (otherCourses.length > 0) {
        const picked = otherCourses[Math.floor(rng() * otherCourses.length)]
        splashCourse = { course: picked, amount: extraUnderstanding }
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
    case 'TEK_25': // Matriks Eisenhower: +4 flat progress per turn for 3 turns
      newConditions.push({ key: 'buff_eisenhower', name: 'Matriks Eisenhower (+4 Progres)', durationTurns: 3 })
      break
    case 'TEK_26': { // Structured Procrastination: +2 Joy instan, -1 Stress instan, +12% target progress to up to 2 other active tasks
      nextJoy = clampStat(nextJoy + 2)
      nextStress = clampStat(nextStress - 1)
      const otherActive = run.activeTasks.filter(
        (t) => t.id !== targetTask?.id && t.status === 'ACTIVE' && t.progress < t.targetProgress
      )
      if (otherActive.length > 0) {
        otherActive.slice(0, 2).forEach((t) => {
          addOtherTaskBonus(t.id, Math.max(1, Math.round(t.targetProgress * 0.12)))
        })
      }
      break
    }
    case 'TEK_27': // Action Method Sprint: if energy > 7 -> +8 bonus progress
      if (run.stats.energy > 7) progressGain += 8
      extraUnderstanding = 0
      break
    case 'TEK_28': // Ivy Lee Method: -50% energy consumption and +6 progress to active task on next morning
      newConditions.push({ key: 'buff_ivy_lee', name: 'Ivy Lee Method (-50% Energi & +6 Progres Pagi)', durationTurns: 2 })
      break
    case 'TEK_29': // Flow State Sprint: if stress < 6 -> +6 progress & lock stress for next turn
      if (run.stats.stress < 6) {
        progressGain += 6
        newConditions.push({ key: 'buff_flow_state', name: 'Flow State (Stres Terkunci)', durationTurns: 2 })
      }
      break
    case 'TEK_30': { // Kanban Focus: +N*4 progress to target and all active tasks where N = count of active tasks
      const activeCount = run.activeTasks.filter((t) => t.status === 'ACTIVE').length
      const bonus = activeCount * 4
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
    case 'TEK_32': { // Rubber Duck Debugging: 2x understanding, +2 energy refund, -3 stress, +2 joy
      const lastAction = run.actionHistory?.[0]
      let wasStudy = false
      if (lastAction) {
        if (lastAction.type === 'LECTURE') {
          wasStudy = true
        } else if (lastAction.type === 'CARD') {
          const cardName = lastAction.title.replace(/^Mainkan:\s*/, '').trim()
          const cardData = (teknikJson as TechniqueData[]).find((c) => c.name.toLowerCase() === cardName.toLowerCase())
          wasStudy = cardData ? cardData.understanding > 0 : true
        }
      }
      if (wasStudy || hasBuff('last_action_study')) {
        extraUnderstanding *= 2
        energyCost += 2
        nextStress = clampStat(nextStress - 3)
        nextJoy = clampStat(nextJoy + 2)
      }
      break
    }
    case 'TEK_33': // Biological Prime Time: Flat 0 Cost, Adaptive Circadian Boost
      energyCost = 0
      if (run.phase === 'Pagi') {
        // Morning Clarity: +2 Joy, +6 Pemahaman
        nextJoy = clampStat(run.stats.joy + 2)
        nextStress = run.stats.stress
        extraUnderstanding = 6
        progressGain = 0
      } else if (run.phase === 'Siang') {
        // Midday Execution: +6 Progres, +2 Pemahaman
        nextJoy = run.stats.joy
        nextStress = run.stats.stress
        extraUnderstanding = 2
        progressGain = 6
      } else if (run.phase === 'Sore') {
        // Afternoon Unwind: +2 Energi, -2 Stres
        energyCost = 2
        nextJoy = run.stats.joy
        nextStress = clampStat(run.stats.stress - 2)
        extraUnderstanding = 0
        progressGain = 0
      } else if (run.phase === 'Malam') {
        // Night Recovery: +2 Energi, +2 Joy, -1 Stres
        energyCost = 2
        nextJoy = clampStat(run.stats.joy + 2)
        nextStress = clampStat(run.stats.stress - 1)
        extraUnderstanding = 0
        progressGain = 0
      }
      break
    case 'TEK_34': // Hukum Parkinson: if remaining <= 4 babak (1 cycle) -> +10 progress, stress +2 (max +5 total)
      if (targetTask && targetTask.remainingBabak <= 4) {
        progressGain += 10
        nextStress = clampStat(nextStress + 2)
      }
      break
    case 'TEK_35': { // Habit Stacking: permanent cumulative +4 progress per play
      const habitCond = run.activeConditions?.find((c) => c.key === 'habit_stacking_count')
      const count = habitCond ? parseInt(habitCond.name.match(/\d+/)?.[0] ?? '0', 10) : 0
      const nextCount = count + 1
      progressGain += nextCount * 4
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
    splashProgress = Math.max(1, Math.round(extraUnderstanding * 2))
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
