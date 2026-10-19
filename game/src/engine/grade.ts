// src/engine/grade.ts - Weighted Grade Rolling, GPA & Score Computation
import { GRADE_HIERARCHY, GRADE_POINT_MAP } from '../data/constants'
import type { CourseName, Grade, TaskRunState } from '../data/types'

type GradeWeightEntry = {
  min: number
  max: number
  lowest: Grade
  weights: { grade: Grade; weight: number }[]
}

const GRADE_TABLE: GradeWeightEntry[] = [
  { min: 0, max: 10, lowest: 'E', weights: [{ grade: 'E', weight: 1.0 }] },
  {
    min: 11,
    max: 25,
    lowest: 'D',
    weights: [
      { grade: 'D', weight: 0.45 },
      { grade: 'C-', weight: 0.35 },
      { grade: 'C', weight: 0.20 },
    ],
  },
  {
    min: 26,
    max: 45,
    lowest: 'C',
    weights: [
      { grade: 'C', weight: 0.25 },
      { grade: 'C+', weight: 0.35 },
      { grade: 'B-', weight: 0.25 },
      { grade: 'B', weight: 0.15 },
    ],
  },
  {
    min: 46,
    max: 70,
    lowest: 'B-',
    weights: [
      { grade: 'B-', weight: 0.10 },
      { grade: 'B', weight: 0.30 },
      { grade: 'B+', weight: 0.40 },
      { grade: 'A-', weight: 0.20 },
    ],
  },
  {
    min: 71,
    max: 90,
    lowest: 'B+',
    weights: [
      { grade: 'B+', weight: 0.15 },
      { grade: 'A-', weight: 0.45 },
      { grade: 'A', weight: 0.40 },
    ],
  },
  {
    min: 91,
    max: 120,
    lowest: 'A-',
    weights: [
      { grade: 'A-', weight: 0.20 },
      { grade: 'A', weight: 0.80 },
    ],
  },
]

const sampleWeightedGrade = (
  entry: GradeWeightEntry,
  rng: () => number
): Grade => {
  const r = rng()
  let cumulative = 0
  for (const item of entry.weights) {
    cumulative += item.weight
    if (r <= cumulative) return item.grade
  }
  return entry.weights[entry.weights.length - 1].grade
}

const downgradeGrade = (grade: Grade, steps: number): Grade => {
  const idx = GRADE_HIERARCHY.indexOf(grade)
  if (idx === -1) return 'E'
  const newIdx = Math.min(GRADE_HIERARCHY.length - 1, idx + steps)
  return GRADE_HIERARCHY[newIdx]
}

export const rollGrade = (
  understanding: number,
  isClutch: boolean,
  joy: number,
  stress: number,
  rng: () => number,
  passiveTargetUnderstanding?: number
): Grade => {
  const effectiveUnd =
    passiveTargetUnderstanding && passiveTargetUnderstanding > 0
      ? Math.min(120, Math.round((Math.max(0, understanding) / passiveTargetUnderstanding) * 100))
      : understanding
  const u = Math.max(0, Math.min(120, effectiveUnd))
  const entry =
    GRADE_TABLE.find((e) => u >= e.min && u <= e.max) ?? GRADE_TABLE[0]

  let grade = sampleWeightedGrade(entry, rng)

  // Confidence Boost (Joy > 7): 1x reroll if lowest tier grade
  if (joy > 7 && grade === entry.lowest && entry.weights.length > 1) {
    grade = sampleWeightedGrade(entry, rng)
  }

  // Stress Penalty (stress >= 8): 25% chance downgrade 1 step
  if (stress >= 8 && rng() < 0.25) {
    grade = downgradeGrade(grade, 1)
  }

  // The 85% Rule: downgrade 1 tier (2 hierarchy steps)
  if (isClutch) {
    grade = downgradeGrade(grade, 2)
  }

  return grade
}

export const getProjectedGrade = (
  understanding: number,
  isPassive = false,
  taskCount = 1,
  passiveTargetUnderstanding?: number
): Grade => {
  if (isPassive && taskCount === 0) {
    return 'L'
  }
  const effectiveUnd =
    isPassive && passiveTargetUnderstanding && passiveTargetUnderstanding > 0
      ? Math.min(120, Math.round((Math.max(0, understanding) / passiveTargetUnderstanding) * 100))
      : understanding
  const u = Math.max(0, Math.min(120, effectiveUnd))
  const entry = GRADE_TABLE.find((e) => u >= e.min && u <= e.max) ?? GRADE_TABLE[0]
  let bestGrade = entry.weights[0].grade
  let maxWeight = -1
  for (const w of entry.weights) {
    if (w.weight > maxWeight) {
      maxWeight = w.weight
      bestGrade = w.grade
    }
  }
  return bestGrade
}

export const calcPartialGrade = (
  progress: number,
  targetProgress: number,
  understanding: number,
  targetUnderstanding = 40
): Grade => {
  const safeTargetProg = Math.max(1, targetProgress)
  const progRatio = Math.max(0, Math.min(1.0, progress / safeTargetProg))

  // E tuh berarti emang ga diapa-apain atau cuma dikit banget (< 20% progres)
  if (progRatio < 0.20) {
    return 'E'
  }

  const safeTargetUnd = Math.max(1, targetUnderstanding)
  const undRatio = Math.max(0, Math.min(1.0, understanding / safeTargetUnd))

  // Fokus utama liat di progres (karena mungkin aja pemahaman full tapi progres ga kekejar)
  // Progres membatasi tier capaian maksimum:
  // >= 75% progres -> plafon toleransi maksimal C (2.0)
  // >= 50% progres -> C- (1.7)
  // >= 20% progres -> D (1.0)
  const composite = progRatio * 0.75 + undRatio * 0.25

  if (progRatio >= 0.75 || composite >= 0.80) {
    return 'C'
  }
  if (progRatio >= 0.50 || composite >= 0.55) {
    return 'C-'
  }
  if (progRatio >= 0.20 || composite >= 0.25) {
    return 'D'
  }
  return 'E'
}


export const calcGpa = (
  tasks: TaskRunState[],
  courseSks: Record<CourseName, number>,
  courseUnderstanding?: Record<CourseName, number>,
  passiveCourses?: CourseName[]
): number => {
  const passiveSet = new Set(passiveCourses ?? [])
  // Group tasks by course to prevent SKS duplication from chunked tasks
  const courseTasksMap: Record<CourseName, TaskRunState[]> = {}
  for (const t of tasks) {
    if (!courseTasksMap[t.course]) courseTasksMap[t.course] = []
    courseTasksMap[t.course].push(t)
  }

  const allCourses = Array.from(
    new Set([...Object.keys(courseTasksMap), ...Object.keys(courseSks)])
  )

  let totalWeighted = 0
  let totalSks = 0

  for (const course of allCourses) {
    const sks = courseSks[course] ?? 2
    const courseTasks = courseTasksMap[course] ?? []
    const completedTasks = courseTasks.filter((t) => t.status === 'COMPLETED')
    const failedCount = courseTasks.filter(
      (t) => t.status === 'DROPPED' || t.status === 'EXPIRED'
    ).length
    const understanding = courseUnderstanding?.[course] ?? 0
    const isPassive = passiveSet.has(course)

    // Matkul pasif (Story-Through) yang tidak memiliki tugas di run ini mendapat predikat 'L' (Non-GPA)
    if (isPassive && courseTasks.length === 0) {
      continue
    }

    let coursePts = 0

    if (courseTasks.length > 0) {
      // Hitung poin untuk setiap tugas di mata kuliah ini (termasuk toleransi tugas tidak tuntas / parsial)
      const taskPointsList = courseTasks.map((t) => {
        if (t.finalGrade) {
          return GRADE_POINT_MAP[t.finalGrade] ?? 0.0
        }
        if (t.status === 'COMPLETED') {
          return 2.0
        }
        const partialGrade = calcPartialGrade(
          t.progress ?? 0,
          t.targetProgress ?? 100,
          understanding,
          t.targetUnderstanding ?? 40
        )
        return GRADE_POINT_MAP[partialGrade] ?? 0.0
      })

      const taskAvg = taskPointsList.reduce((acc, p) => acc + p, 0) / taskPointsList.length

      if (completedTasks.length > 0) {
        const refTargetUnd = completedTasks[0].targetUnderstanding
        const effectiveUnd =
          isPassive && refTargetUnd && refTargetUnd > 0
            ? Math.min(120, Math.round((Math.max(0, understanding) / refTargetUnd) * 100))
            : understanding
        // Ada tugas tuntas: tambahkan bonus pemahaman jika materi dikuasai
        const undBonus = effectiveUnd >= 80 ? 0.2 : effectiveUnd >= 50 ? 0.1 : 0.0
        // Penalti ringan per tugas yang gugur/expired jika ada tugas lain yang selesai
        coursePts = Math.max(0.0, Math.min(4.0, taskAvg + undBonus - failedCount * 0.15))
      } else {
        // Tidak ada tugas COMPLETED: nilai dihitung dari progres parsial tugas (max C)
        // atau pemahaman kuliah dasar (dikurangi penalti) jika mahasiswa rajin masuk kuliah
        const baseUndPts =
          understanding >= 80 ? 3.0 : // B
          understanding >= 60 ? 2.7 : // B-
          understanding >= 40 ? 2.3 : // C+
          understanding >= 20 ? 2.0 : // C
          understanding >= 10 ? 1.0 : // D
          0.0 // E
        const lecturePts = Math.max(0.0, baseUndPts - courseTasks.length * 0.3)
        coursePts = Math.max(taskAvg, lecturePts)
      }
    } else {
      // Mata kuliah tanpa penugasan aktif: dinilai dari kehadiran dan pemahaman kuliah
      if (understanding > 0) {
        coursePts =
          understanding >= 80 ? 3.3 : // B+
          understanding >= 65 ? 3.0 : // B
          understanding >= 50 ? 2.7 : // B-
          understanding >= 35 ? 2.0 : // C
          understanding >= 20 ? 1.0 : // D
          0.0 // E
      } else {
        coursePts = 0.0
      }
    }

    totalWeighted += coursePts * sks
    totalSks += sks
  }

  if (totalSks === 0) return 0
  return Math.round((totalWeighted / totalSks) * 100) / 100
}


export const calcFinalScore = (
  gpa: number,
  tasks: TaskRunState[],
  courseUnderstanding: Record<CourseName, number>,
  joy: number,
  stress: number,
  remainingCycles: number,
  isClutch: boolean,
  isVictory: boolean
): number => {
  const totalCompletedProgress = tasks
    .filter((t) => t.status === 'COMPLETED')
    .reduce((acc, t) => acc + t.progress, 0)
  const academicBase = gpa * 1000 + totalCompletedProgress * 10

  const totalUnderstanding = Object.values(courseUnderstanding).reduce(
    (acc, v) => acc + v,
    0
  )
  const efficiencyBonus =
    totalUnderstanding * 5 + joy * 50 + Math.max(0, remainingCycles) * 100

  const failedCount = tasks.filter(
    (t) => t.status === 'DROPPED' || t.status === 'EXPIRED'
  ).length
  const crisisPenalty =
    stress * 30 + failedCount * 250 + (isClutch ? 200 : 0)

  const mult = isVictory ? 1.25 : 0.75
  const raw = (academicBase + efficiencyBonus - crisisPenalty) * mult
  return Math.max(0, Math.round(raw))
}
