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

  // 3. Garansi Tugas Prasyarat Canon (Story / Gating Chain)
  // Semua tugas yang dibutuhkan sebagai prasyarat oleh TA atau tugas terpilih lainnya WAJIB masuk pool!
  const requiredPrereqIds = new Set<string>()
  const collectPrereqs = (rawTask: RawTaskData) => {
    if (rawTask.prerequisiteTaskIds && rawTask.prerequisiteTaskIds.length > 0) {
      for (const pId of rawTask.prerequisiteTaskIds) {
        if (!requiredPrereqIds.has(pId)) {
          requiredPrereqIds.add(pId)
          const pTask = rawList.find((t) => t.id === pId)
          if (pTask) collectPrereqs(pTask)
        }
      }
    }
  }

  collectPrereqs(chosenTa)
  for (const task of chosenRegular) {
    collectPrereqs(task)
  }

  for (const pId of requiredPrereqIds) {
    if (!chosenRegular.some((t) => t.id === pId)) {
      const pTask = rawList.find((t) => t.id === pId)
      if (pTask) {
        chosenRegular.push(pTask)
        const uIdx = unchosenRegular.findIndex((t) => t.id === pId)
        if (uIdx !== -1) unchosenRegular.splice(uIdx, 1)
      }
    }
  }

  // 4. Verifikasi Kuota Garansi Minimum (>= 2 Kecil, >= 1 Sedang, >= 1 Besar)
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

  const isEasyVariant = characterId === 'CHR-22' || characterId === 'CHR-23' || characterId === 'CHR-24'
  const cappedRegular = isEasyVariant ? chosenRegular.slice(0, 6) : chosenRegular

  // 4. Inisialisasi Starter Active Tasks (Hanya tugas yang mulai di Cycle 1)
  const sortedCandidates = [...cappedRegular]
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

  const activeStarters = cappedRegular.filter((t) => activeStarterIds.has(t.id))
  const queuedRegular = cappedRegular.filter((t) => !activeStarterIds.has(t.id))
  const allRunTasks = [...activeStarters, ...queuedRegular, chosenTa]

  return allRunTasks.map((t) => {
    const isStarter = activeStarterIds.has(t.id)
    const lifespan = LIFESPAN_BABAK_BY_SCALE[t.scale] ?? 16
    return {
      id: t.id,
      characterId,
      course: t.course,
      courseId: t.courseId ?? t.course,
      name: t.name,
      scale: t.scale,
      targetUnderstanding: t.targetUnderstanding,
      targetProgress: t.targetProgress,
      progress: 0,
      lifespanBabak: lifespan,
      remainingBabak: lifespan,
      status: isStarter ? 'ACTIVE' : 'QUEUED',
      hasAppeared: isStarter,
      appearedAtCycle: isStarter ? 1 : undefined,
      appearedAtPhase: isStarter ? 'Pagi' : undefined,
      spawnRange: t.spawnRange,
      appearanceWindow: t.appearanceWindow,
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

  const prerequisiteTargetIds = new Set<string>()
  for (const t of tasks) {
    if (t.prerequisiteTaskIds) {
      for (const pId of t.prerequisiteTaskIds) {
        prerequisiteTargetIds.add(pId)
      }
    }
  }

  return tasks.map((t) => {
    if (t.status !== 'QUEUED') return t

    // Spawn TA when its schedule arrives
    if (t.scale === 'Tugas Akhir' && cycle >= t.spawnRange.minCycle) {
      const semBabak = calcSemesterRemainingBabak(cycle, 'Pagi')
      return { ...t, status: 'ACTIVE', remainingBabak: semBabak, lifespanBabak: semBabak }
    }

    const isPrereq = prerequisiteTargetIds.has(t.id)
    if (shouldThrottle && !isPrereq) return t

    // Check spawn range (Tugas Pasti tidak boleh hangus sebelum freeze window)
    const isPasti = t.probability === 'Pasti'
    if (cycle >= t.spawnRange.minCycle && (isPasti || cycle <= t.spawnRange.maxCycle)) {
      const semBabak = calcSemesterRemainingBabak(cycle, 'Pagi')
      if (t.scale === 'Besar' && cycle >= 5 && activeNonTa < 4) {
        activeNonTa++
        return { ...t, status: 'ACTIVE', remainingBabak: Math.min(t.remainingBabak, semBabak) }
      }
      if ((t.scale === 'Kecil' || t.scale === 'Sedang') && (isPrereq ? activeNonTa < 4 : activeNonTa < 3)) {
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

  const isTaActive = tasks.some((t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE')
  const totalActive = tasks.filter((t) => t.status === 'ACTIVE').length

  // Kumpulkan semua task ID yang menjadi prasyarat untuk tugas lain
  const prerequisiteTargetIds = new Set<string>()
  for (const t of tasks) {
    if (t.prerequisiteTaskIds) {
      for (const pId of t.prerequisiteTaskIds) {
        prerequisiteTargetIds.add(pId)
      }
    }
  }
  const completedTaskIds = new Set(tasks.filter((t) => t.status === 'COMPLETED').map((t) => t.id))

  // Filter kandidat tugas reguler yang masuk jadwal spawn pada cycle ini
  const candidates = tasks.filter((t) => {
    if (t.status !== 'QUEUED' || t.scale === 'Tugas Akhir') return false
    const isPasti = t.probability === 'Pasti'
    if (cycle < t.spawnRange.minCycle) return false
    if (!isPasti && cycle > t.spawnRange.maxCycle) return false

    const isPrereq = prerequisiteTargetIds.has(t.id)

    // Jika TA aktif dan tugas sudah >= 3, tugas reguler biasa ditahan, KECUALI tugas prasyarat kunci!
    if (isTaActive && totalActive >= 3 && !isPrereq) {
      return false
    }

    if (t.scale === 'Besar') {
      if (cycle < 5) return false
      return activeNonTa < 4
    } else {
      return isPrereq ? activeNonTa < 4 : activeNonTa < 3
    }
  })

  if (candidates.length === 0) return null

  // Urutkan kandidat berdasarkan prioritas canon / alur cerita
  candidates.sort((a, b) => {
    const aIsPrereq = prerequisiteTargetIds.has(a.id)
    const bIsPrereq = prerequisiteTargetIds.has(b.id)

    // 1. Tugas kunci / prasyarat alur cerita selalu prioritas utama
    if (aIsPrereq && !bIsPrereq) return -1
    if (!aIsPrereq && bIsPrereq) return 1

    // 2. Jika sesama prasyarat, tugas yang prasyarat miliknya sendiri sudah selesai harus lebih dulu
    if (aIsPrereq && bIsPrereq) {
      const aOwnMet = !a.prerequisiteTaskIds?.some((id) => !completedTaskIds.has(id))
      const bOwnMet = !b.prerequisiteTaskIds?.some((id) => !completedTaskIds.has(id))
      if (aOwnMet && !bOwnMet) return -1
      if (!aOwnMet && bOwnMet) return 1
    }

    // 3. Tugas Pasti (garansi kurikulum canon) selalu diprioritaskan di atas tugas opsional filler
    const aIsPasti = a.probability === 'Pasti'
    const bIsPasti = b.probability === 'Pasti'
    if (aIsPasti && !bIsPasti) return -1
    if (!aIsPasti && bIsPasti) return 1

    // 4. Min cycle lebih awal lebih didahulukan
    if (a.spawnRange.minCycle !== b.spawnRange.minCycle) {
      return a.spawnRange.minCycle - b.spawnRange.minCycle
    }

    // 5. Di siklus lanjut (cycle >= 7), prioritaskan skala lebih besar (Besar > Sedang > Kecil)
    if (cycle >= 7) {
      const weight: Record<string, number> = { Besar: 1, Sedang: 2, Kecil: 3 }
      const aW = weight[a.scale] ?? 9
      const bW = weight[b.scale] ?? 9
      if (aW !== bW) return aW - bW
    }

    return 0
  })

  const chosen = candidates[0]
  return { ...chosen, remainingBabak: Math.min(chosen.remainingBabak, semBabak) }
}
