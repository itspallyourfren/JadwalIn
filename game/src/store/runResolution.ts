import jadwalJson from '../data/jadwal_kuliah.json'
import type { ActiveRunState, EndingId, GameStoreState, Grade, RunCommitmentPlan, RunSummary, TaskRunState } from '../data/types'
import { resolveEnding } from '../engine/ending'
import { calcFinalScore, evaluateCourseGradesAndGpa, calcPartialGrade, rollGrade } from '../engine/grade'
import { calcRunActionTiming, evaluateMaps15, pruneArchiveRuns } from '../engine/mapsReflection'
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
  const timing = calcRunActionTiming(run.actionHistory ?? [])

  const summary: RunSummary = {
    runId: `RUN-${Date.now()}`,
    characterId: run.characterId,
    endingId,
    finalGpa: gpa,
    finalScore,
    finalStress: run.stats.stress,
    finalEnergy: run.stats.energy,
    finalJoy: run.stats.joy,
    completedTasksCount: gradedTasks.filter((t) => t.status === 'COMPLETED').length,
    date: new Date().toLocaleDateString('id-ID'),
    isVictory,
    finalCycle: run.cycle,
    finalPhase: run.phase,
    absenceCount: run.absenceCount,
    finalDeck: [...(run.deck ?? [])],
    avgCardDecisionMs: timing.avgCardDecisionMs,
    avgRestDecisionMs: timing.avgRestDecisionMs,
    courseGrades: { ...courseGrades },
    courseUnderstanding: { ...(run.courseUnderstanding ?? {}) },
    activeTasks: gradedTasks,
    actionHistory: [...(run.actionHistory ?? [])],
    maps15,
    trainingGroupCode: run.trainingSession?.groupCode,
    trainingRunNumber: run.trainingSession?.runNumber,
  }

  return { endingId, gpa, finalScore, summary, isVictory, gradedTasks, courseGrades }
}

export const resolveFinalRunState = (stateTree: GameStoreState): Partial<GameStoreState> | null => {
  const run = stateTree.currentRun
  if (!run) return null

  const { endingId, gpa, finalScore, summary, isVictory, gradedTasks, courseGrades } = computeRunResolution(run)
  const nextTrainingArchive = { ...(stateTree.trainingArchive ?? {}) }

  if (run.trainingSession?.runNumber === 1 && summary.maps15) {
    const grp = run.trainingSession.groupCode
    const m = summary.maps15
    const weakest = [
      { k: 'initiation' as const, s: m.initiation.score, ifC: 'Tugas baru diterima dari dosen', thenA: 'Langsung kerjakan minimal 1 babak di hari yang sama' },
      { k: 'timeManagement' as const, s: m.timeManagement.score, ifC: 'Beban pikiran mendekati batas aman (>= 6)', thenA: 'Pecah tugas dengan Task Chunking atau susun prioritas' },
      { k: 'focusPersistence' as const, s: m.focusPersistence.score, ifC: 'Muncul ajakan nongkrong atau dilema kampus mendadak', thenA: 'Pasang kartu komitmen/perisai fokus dan tolak jalan pintas merugikan' },
    ].sort((a, b) => a.s - b.s)[0]
    const defaultPlan: RunCommitmentPlan = nextTrainingArchive[grp]?.plan ?? {
      focusDimension: weakest.k,
      ifCondition: weakest.ifC,
      thenAction: weakest.thenA,
      committedCardIds: ['TEK_31', 'TEK_02', 'TEK_01'],
    }
    summary.commitmentPlan = defaultPlan
    nextTrainingArchive[grp] = {
      groupCode: grp,
      characterId: run.characterId,
      endingId,
      finalGpa: gpa,
      finalScore,
      finalStress: run.stats.stress,
      completedTasksCount: summary.completedTasksCount,
      initiationScore: m.initiation.score,
      timeScore: m.timeManagement.score,
      focusScore: m.focusPersistence.score,
      overallScore: m.overallSelfRegulation,
      archetypeShortCode: m.archetype.shortCode,
      indicators: m.indicators,
      plan: defaultPlan,
    }
  }

  const nextGroupLocks = { ...(stateTree.groupCharacterLocks ?? {}) }
  if (run.trainingSession?.groupCode && !run.trainingSession.isAdmin) {
    nextGroupLocks[run.trainingSession.groupCode] = run.characterId
  }

  const prunedRuns = pruneArchiveRuns([summary, ...(stateTree.archive.completedRuns ?? [])])

  return {
    currentRun: {
      ...run,
      activeTasks: gradedTasks,
      finalEndingId: endingId,
      finalGpa: gpa,
      finalScore,
      courseGrades,
      gameState: isVictory ? 'STATE_RUN_COMPLETE' : 'STATE_GAME_OVER',
    },
    archive: {
      unlockedEndings: Array.from(new Set([...(stateTree.archive.unlockedEndings ?? []), endingId])),
      completedRuns: prunedRuns,
    },
    trainingArchive: nextTrainingArchive,
    groupCharacterLocks: nextGroupLocks,
  }
}
