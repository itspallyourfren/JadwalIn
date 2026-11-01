import { LIFESPAN_BABAK_BY_SCALE } from '../data/constants'
import tugasJson from '../data/tugas_karakter.json'
import type { CharacterId, RawTaskData, TaskRunState, TaskScale } from '../data/types'
import { calcSemesterRemainingBabak } from './formula'


export const selectRunTaskPool = (
  characterId: CharacterId,
  rng: () => number
): TaskRunState[] => {
  const rawList = (tugasJson as RawTaskData[]).filter((t) => t.characterId === characterId)

  // 1. Closed Single-Draw Pool untuk Tugas Akhir (Anti-Double TA)
  const taCandidates = rawList.filter((t) => t.scale === 'Tugas Akhir')
  const rTa = rng()
  let chosenTa: RawTaskData
  if (rTa < 0.65) {
    chosenTa = taCandidates.find((t) => t.probability === 'Pool TA (Pasti)') ?? taCandidates[0]
  } else if (rTa < 0.90) {
    chosenTa =
      taCandidates.find((t) => t.probability === 'Pool TA (Sedang)') ??
      taCandidates[1] ??
      taCandidates[0]
  } else {
    chosenTa =
      taCandidates.find((t) => t.probability === 'Pool TA (Kecil)') ??
      taCandidates[2] ??
      taCandidates[0]
  }

  // 2. Undi Tugas Reguler
  const regularTasks = rawList.filter((t) => t.scale !== 'Tugas Akhir')
  const chosenRegular: RawTaskData[] = []
  const unchosenRegular: RawTaskData[] = []

  for (const task of regularTasks) {
    if (task.probability === 'Pasti') {
      chosenRegular.push(task)
    } else if (task.probability === 'Sedang') {
      if (rng() < 0.55) {
        chosenRegular.push(task)
      } else {
        unchosenRegular.push(task)
      }
    } else if (task.probability === 'Kecil') {
      if (rng() < 0.30) {
        chosenRegular.push(task)
      } else {
        unchosenRegular.push(task)
      }
    } else {
      unchosenRegular.push(task)
    }
  }

  // 3. Verifikasi Kuota Garansi Minimum (>= 2 Kecil, >= 1 Sedang, >= 1 Besar)
  const fillQuota = (scale: TaskScale, minRequired: number) => {
    let currentCount = chosenRegular.filter((t) => t.scale === scale).length
    if (currentCount >= minRequired) return

    // Ambil cadangan dari unchosen pada skala tersebut (prioritas Sedang lalu Kecil)
    const candidates = unchosenRegular
      .filter((t) => t.scale === scale)
      .sort((a, b) => (a.probability === 'Sedang' ? -1 : b.probability === 'Sedang' ? 1 : 0))

    for (const cand of candidates) {
      if (currentCount >= minRequired) break
      chosenRegular.push(cand)
      currentCount++
      const idx = unchosenRegular.indexOf(cand)
      if (idx !== -1) unchosenRegular.splice(idx, 1)
    }
  }

  fillQuota('Kecil', 2)
  fillQuota('Sedang', 1)
  fillQuota('Besar', 1)

  // 4. Inisialisasi Starter Active Tasks (Hanya tugas yang mulai di Cycle 1)
  const sortedCandidates = [...chosenRegular]
    .filter((t) => t.scale === 'Kecil' || t.scale === 'Sedang')
    .sort((a, b) => a.spawnRange.minCycle - b.spawnRange.minCycle)

  const activeStarterIds = new Set<string>()
  for (const t of sortedCandidates) {
    if (t.spawnRange.minCycle <= 1 && activeStarterIds.size < 3) {
      activeStarterIds.add(t.id)
    }
  }
  // Fallback pengaman: jika tidak ada tugas dengan minCycle <= 1, ambil 1 tugas paling awal
  if (activeStarterIds.size === 0 && sortedCandidates.length > 0) {
    activeStarterIds.add(sortedCandidates[0].id)
  }

  const activeStarters = chosenRegular.filter((t) => activeStarterIds.has(t.id))
  const queuedRegular = chosenRegular.filter((t) => !activeStarterIds.has(t.id))
  const allRunTasks = [...activeStarters, ...queuedRegular, chosenTa]

  return allRunTasks.map((t) => {
    const isStarter = activeStarterIds.has(t.id)
    const lifespan = LIFESPAN_BABAK_BY_SCALE[t.scale] ?? 16
    return {
      id: t.id,
      characterId,
      course: t.course,
      name: t.name,
      scale: t.scale,
      targetUnderstanding: t.targetUnderstanding,
      targetProgress: t.targetProgress,
      progress: 0,
      lifespanBabak: lifespan,
      remainingBabak: lifespan,
      status: isStarter ? 'ACTIVE' : 'QUEUED',
      spawnRange: t.spawnRange,
      probability: t.probability,
      prerequisiteTaskIds: t.prerequisiteTaskIds,
      isAiCompatible: t.isAiCompatible,
    }
  })
}

export const updateTaskSpawns = (
  tasks: TaskRunState[],
  _characterId: CharacterId,
  cycle: number
): TaskRunState[] => {
  if (cycle >= 14) return tasks // Freeze Window: Cycle 14-16

  const isTaActive = tasks.some((t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE')
  const totalActive = tasks.filter((t) => t.status === 'ACTIVE').length
  const shouldThrottle = isTaActive && totalActive >= 3

  let activeNonTa = tasks.filter((t) => t.status === 'ACTIVE' && t.scale !== 'Tugas Akhir').length

  return tasks.map((t) => {
    if (t.status !== 'QUEUED') return t

    // Spawn TA when its schedule arrives
    if (t.scale === 'Tugas Akhir' && cycle >= t.spawnRange.minCycle) {
      const semBabak = calcSemesterRemainingBabak(cycle, 'Pagi')
      return { ...t, status: 'ACTIVE', remainingBabak: semBabak, lifespanBabak: semBabak }
    }

    if (shouldThrottle) return t

    // Check spawn range
    if (cycle >= t.spawnRange.minCycle && cycle <= t.spawnRange.maxCycle) {
      const semBabak = calcSemesterRemainingBabak(cycle, 'Pagi')
      if (t.scale === 'Besar' && cycle >= 5 && activeNonTa < 4) {
        activeNonTa++
        return { ...t, status: 'ACTIVE', remainingBabak: Math.min(t.remainingBabak, semBabak) }
      }
      if ((t.scale === 'Kecil' || t.scale === 'Sedang') && activeNonTa < 3) {
        activeNonTa++
        return { ...t, status: 'ACTIVE', remainingBabak: Math.min(t.remainingBabak, semBabak) }
      }
    }

    return t
  })
}

export const getNextEligibleArrivalTask = (
  tasks: TaskRunState[],
  _characterId: CharacterId,
  cycle: number
): TaskRunState | null => {
  if (cycle >= 14) return null // Freeze Window: Cycle 14-16

  const activeNonTa = tasks.filter((t) => t.status === 'ACTIVE' && t.scale !== 'Tugas Akhir').length
  const semBabak = calcSemesterRemainingBabak(cycle, 'Pagi')

  // Cek Pemicu Tugas Akhir
  const targetTa = tasks.find((t) => t.scale === 'Tugas Akhir' && t.status === 'QUEUED')
  if (targetTa && cycle >= targetTa.spawnRange.minCycle) {
    return { ...targetTa, remainingBabak: semBabak, lifespanBabak: semBabak }
  }

  // TA Pacing Throttling: Jika TA sudah ACTIVE dan pemain sedang punya >= 3 tugas aktif, hold tugas reguler
  const isTaActive = tasks.some((t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE')
  const totalActive = tasks.filter((t) => t.status === 'ACTIVE').length
  if (isTaActive && totalActive >= 3) {
    return null
  }

  // Cek Pemicu Tugas Reguler
  for (const t of tasks) {
    if (t.status !== 'QUEUED' || t.scale === 'Tugas Akhir') continue

    if (cycle >= t.spawnRange.minCycle && cycle <= t.spawnRange.maxCycle) {
      if (t.scale === 'Besar' && cycle >= 5 && activeNonTa < 4) {
        return { ...t, remainingBabak: Math.min(t.remainingBabak, semBabak) }
      }
      if ((t.scale === 'Kecil' || t.scale === 'Sedang') && activeNonTa < 3) {
        return { ...t, remainingBabak: Math.min(t.remainingBabak, semBabak) }
      }
    }
  }

  return null
}
