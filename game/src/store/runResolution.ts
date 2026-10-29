import jadwalJson from '../data/jadwal_kuliah.json'
import type { ActiveRunState, EndingId, Grade, RunSummary, TaskRunState } from '../data/types'
import { resolveEnding } from '../engine/ending'
import { calcFinalScore, evaluateCourseGradesAndGpa, calcPartialGrade, rollGrade } from '../engine/grade'
import { evaluateMaps15 } from '../engine/mapsReflection'
import { createRng } from '../engine/rng'

export const computeRunResolution = (
  run: ActiveRunState
): {
  endingId: EndingId
  gpa: number
  finalScore: number
  summary: RunSummary
  isVictory: boolean
  gradedTasks: TaskRunState[]
  courseGrades: Record<string, Grade>
} => {
  const sksMap: Record<string, number> = {}
  const passiveCourses: string[] = []
  for (const j of jadwalJson as Array<{
    characterId?: string
    course?: string
    sks?: number
    sessionType?: string
    totalActiveSessions?: number
  }>) {
    if (j.characterId === run.characterId && j.course && j.sks) {
      sksMap[j.course] = j.sks
      if (j.totalActiveSessions === 0 || (j.sessionType && j.sessionType.includes('Story-Through'))) {
        passiveCourses.push(j.course)
      }
    }
  }

  const rng = createRng(run.seed + run.cycle * 100 + run.stats.joy * 11)
  const eligibleTasks = run.activeTasks.filter((t) => t.status !== 'QUEUED')
  const gradedTasks = eligibleTasks.map((t) => {
    if (t.status === 'COMPLETED') {
      if (t.finalGrade) {
        return t
      }
      const prog = t.submittedProgress ?? t.progress
      const isCelynOvercap = run.characterId === 'CHR-03' && (prog >= 120 || (t.targetProgress > 0 && prog / t.targetProgress >= 1.2))
      if (isCelynOvercap) {
        return { ...t, finalGrade: 'A' as const }
      }
      const und = Math.max(t.submittedUnderstanding ?? 0, run.courseUnderstanding[t.course] ?? 0)
      const isClutch = !!run.isClutchSubmitted && t.scale === 'Tugas Akhir'
      const passiveTarget = passiveCourses.includes(t.course) ? t.targetUnderstanding : undefined
      const grade = rollGrade(und, isClutch, run.stats.joy, run.stats.stress, rng, passiveTarget)
      return { ...t, finalGrade: grade }
    }
    // Toleransi tugas tidak tuntas / expired / dropped (fokus progres, max C, E jika < 20%)
    const und = run.courseUnderstanding[t.course] ?? 0
    const partialGrade = calcPartialGrade(t.progress, t.targetProgress, und, t.targetUnderstanding)
    return { ...t, finalGrade: partialGrade }
  })


  const { gpa, courseGrades } = evaluateCourseGradesAndGpa(
    gradedTasks,
    sksMap,
    run.courseUnderstanding,
    passiveCourses,
    rng
  )
  const endingId: EndingId = run.finalEndingId ?? resolveEnding(run, gpa)
  const isVictory = !['END_07', 'END_08', 'END_09', 'END_10'].includes(endingId)

  const finalScore = calcFinalScore(
    gpa,
    gradedTasks,
    run.courseUnderstanding,
    run.stats.joy,
    run.stats.stress,
    16 - run.cycle,
    !!run.isClutchSubmitted,
    isVictory
  )

  const maps15 = evaluateMaps15({ ...run, activeTasks: gradedTasks })

  const summary: RunSummary = {
    runId: `RUN-${Date.now()}`,
    characterId: run.characterId,
    endingId,
    finalGpa: gpa,
    finalScore,
    finalStress: run.stats.stress,
    completedTasksCount: gradedTasks.filter((t) => t.status === 'COMPLETED').length,
    date: new Date().toLocaleDateString('id-ID'),
    maps15,
    trainingGroupCode: run.trainingSession?.groupCode,
    trainingRunNumber: run.trainingSession?.runNumber,
  }

  return { endingId, gpa, finalScore, summary, isVictory, gradedTasks, courseGrades }
}
