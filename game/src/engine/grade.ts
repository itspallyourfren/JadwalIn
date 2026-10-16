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
  rng: () => number
): Grade => {
  const u = Math.max(0, Math.min(120, understanding))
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

export const getProjectedGrade = (understanding: number): Grade => {
  const u = Math.max(0, Math.min(120, understanding))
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

export const calcGpa = (
  tasks: TaskRunState[],
  courseSks: Record<CourseName, number>,
  courseUnderstanding?: Record<CourseName, number>
): number => {
  // Group tasks by course to prevent SKS duplication from chunked tasks
  const courseTasksMap: Record<CourseName, TaskRunState[]> = {}
  for (const t of tasks) {
    if (!courseTasksMap[t.course]) courseTasksMap[t.course] = []
    courseTasksMap[t.course].push(t)
  }

  let totalWeighted = 0
  let totalSks = 0

  for (const [course, courseTasks] of Object.entries(courseTasksMap)) {
    const sks = courseSks[course] ?? 2
    const completedTasks = courseTasks.filter((t) => t.status === 'COMPLETED')
    const failedCount = courseTasks.filter(
      (t) => t.status === 'DROPPED' || t.status === 'EXPIRED'
    ).length
    const understanding = courseUnderstanding?.[course] ?? 0

    let coursePts = 0
    if (completedTasks.length > 0) {
      const sumPts = completedTasks.reduce((acc, t) => {
        const grade = t.finalGrade ?? 'C'
        return acc + (GRADE_POINT_MAP[grade] ?? 2.0)
      }, 0)
      const baseAvg = sumPts / completedTasks.length
      // If student built strong lecture understanding, grant up to +0.2 bonus
      const undBonus = understanding >= 80 ? 0.2 : understanding >= 50 ? 0.1 : 0.0
      // Step penalty: -0.15 points per incomplete/expired task in that course
      coursePts = Math.max(0.0, Math.min(4.0, baseAvg + undBonus - failedCount * 0.15))
    } else {
      // Partial credit for tasks active when semester ended
      const activeTask = courseTasks.find((t) => t.status === 'ACTIVE')
      if (activeTask && activeTask.targetProgress > 0) {
        const pct = activeTask.progress / activeTask.targetProgress
        coursePts = pct >= 0.85 ? 3.7 : pct >= 0.65 ? 3.3 : pct >= 0.40 ? 2.5 : 1.5
      } else if (understanding > 0) {
        // Did not finish task, but attended lectures & gained theoretical understanding (UTS/UAS)
        const baseUndPts =
          understanding >= 80 ? 3.0 : // B
          understanding >= 60 ? 2.7 : // B-
          understanding >= 40 ? 2.3 : // C+
          understanding >= 20 ? 2.0 : // C
          understanding >= 10 ? 1.0 : // D
          0.0 // E
        const penalty = failedCount > 0 ? failedCount * 0.3 : 0.0
        coursePts = Math.max(0.0, baseUndPts - penalty)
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
