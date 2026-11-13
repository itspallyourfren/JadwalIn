// game/scripts/simulate.ts - Multi-Persona Headless Automated Simulation & Analytics
import './mock_storage'
import { useGameStore } from '../src/store/useGameStore'
import { checkLectureScheduled } from '../src/store/gameTurn'
import { generateDraftOptions } from '../src/engine/deck'
import { createRng } from '../src/engine/rng'
import { getChapter } from '../src/engine/formula'
import characterData from '../src/data/karakter.json'
import { EXPERT_CHARACTERS } from '../src/data/expertCharacters'
import techniquesData from '../src/data/teknik.json'
import eventData from '../src/data/event_kampus.json'
import type { CampusEventData, CharacterId, EndingId, TechniqueId } from '../src/data/types'

export type PersonaType =
  | 'Tryhard Academic'
  | 'Stressed Overachiever'
  | 'Balanced Bohemian'
  | 'Minimalist Pass'
  | 'Clutch Submitter'
  | 'Average Joe'
  | 'Burnout Victim'
  | 'Apathetic Quitter'
  | 'Chronic Absentee'
  | 'Thesis Procrastinator'

export const ALL_PERSONAS: readonly PersonaType[] = [
  'Tryhard Academic',
  'Stressed Overachiever',
  'Balanced Bohemian',
  'Minimalist Pass',
  'Clutch Submitter',
  'Average Joe',
  'Burnout Victim',
  'Apathetic Quitter',
  'Chronic Absentee',
  'Thesis Procrastinator',
] as const

const characters: CharacterId[] = [
  'CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06',
  'CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12',
]

export interface RunReport {
  runIndex: number
  persona: PersonaType
  characterId: CharacterId
  characterName: string
  seed: number
  cyclesSurvived: number
  finalState: string
  endingId: EndingId | null
  isVictory: boolean
  gpa: number
  finalScore: number
  tasksCompleted: number
  tasksDropped: number
  absences: number
  finalStats: { energy: number; joy: number; stress: number }
  status: 'NORMAL' | 'ERROR'
  errorNote?: string
}

export async function runSingleSimulation(
  runIndex: number,
  charId: CharacterId,
  seed: number,
  persona: PersonaType = 'Tryhard Academic'
): Promise<RunReport> {
  const store = useGameStore.getState()
  store.quitToMainMenu()
  store.initRun(charId, seed)

  let steps = 0
  const maxSteps = 450
  const charName =
    characterData.find((c) => c.id === charId)?.name ??
    EXPERT_CHARACTERS.find((c) => c.id === charId)?.name ??
    charId

  while (steps < maxSteps) {
    steps++
    const run = useGameStore.getState().currentRun
    if (!run) break

    if (run.gameState === 'STATE_GAME_OVER' || run.gameState === 'STATE_RUN_COMPLETE') {
      break
    }

    if (run.activeTechniqueChoice?.options?.length) {
      store.resolveTechniqueChoice(run.activeTechniqueChoice.options[0].id)
      continue
    }

    // 0. Handle Card Draft if due
    if (run.cycle % 2 === 0 && run.lastDraftCycle !== run.cycle) {
      const rng = createRng(run.seed + run.cycle * 999)
      const chapter = getChapter(run.cycle)
      const options = generateDraftOptions(run.deck, rng, undefined, chapter)
      if (options.length > 0) {
        const scored = [...options].sort((a, b) => {
          const scoreCard = (c: typeof a) => {
            if (persona === 'Burnout Victim') {
              return c.stress * 10 + Math.abs(c.energy) * 5 + c.progress * 2
            }
            if (persona === 'Apathetic Quitter') {
              return -c.joy * 10 + c.stress * 4 + c.progress * 2
            }
            if (persona === 'Stressed Overachiever') {
              let s = c.progress * 1.5 + c.understanding * 3.5
              if (['TEK_15', 'TEK_16', 'TEK_20', 'TEK_22'].includes(c.id)) s += 25
              if (['TEK_07', 'TEK_24', 'TEK_27', 'TEK_34'].includes(c.id)) s += 20
              return s
            }
            if (persona === 'Clutch Submitter') {
              let s = c.progress * 1.5 + c.understanding * 2.0
              if (['TEK_06', 'TEK_24', 'TEK_27', 'TEK_34'].includes(c.id)) s += 25
              return s
            }
            let score =
              c.progress * 1.5 +
              c.understanding * 3.0 +
              c.joy * 4.0 -
              Math.abs(c.energy) * 1.5 -
              (c.stress > 0 ? c.stress * 2.0 : c.stress * -4.0)
            if (['TEK_03', 'TEK_15', 'TEK_22', 'TEK_26', 'TEK_33'].includes(c.id)) score += 25
            return score
          }
          return scoreCard(b) - scoreCard(a)
        })
        const picked = scored[0]
        useGameStore.setState((s) => ({
          currentRun: s.currentRun ? {
            ...s.currentRun,
            deck: [...s.currentRun.deck, picked.id],
            drawPile: [...s.currentRun.drawPile, picked.id],
            lastDraftCycle: s.currentRun.cycle,
          } : null,
        }))
      } else {
        useGameStore.setState((s) => ({
          currentRun: s.currentRun ? { ...s.currentRun, lastDraftCycle: s.currentRun.cycle } : null,
        }))
      }
      continue
    }

    // 1. Handle Pending Campus Event
    if (run.pendingEventId) {
      const campusEvents = eventData as unknown as CampusEventData[]
      const evt = campusEvents.find((e) => e.id === run.pendingEventId) ?? campusEvents[0]
      let choice = evt.choiceA
      if (persona === 'Burnout Victim') {
        choice = evt.choiceA.stress >= evt.choiceB.stress ? evt.choiceA : evt.choiceB
      } else if (persona === 'Apathetic Quitter') {
        choice = evt.choiceA.joy <= evt.choiceB.joy ? evt.choiceA : evt.choiceB
      } else if (persona === 'Stressed Overachiever' && run.cycle >= 14) {
        choice = evt.choiceA.stress >= evt.choiceB.stress ? evt.choiceA : evt.choiceB
      } else {
        choice = run.stats.stress >= 7 ? evt.choiceB : evt.choiceA
      }
      store.resolveCampusEvent(choice, evt.title)
      continue
    }

    // 2. Handle Pending Task Arrival
    if (run.pendingTaskArrival) {
      store.acceptArrivalTask()
      continue
    }

    // 3. Pin Active Tasks & Prioritize Tasks
    const activeTasks = run.activeTasks.filter((t) => t.status === 'ACTIVE')
    const taTask = activeTasks.find((t) => t.scale === 'Tugas Akhir')

    let targetToSelect: typeof activeTasks[0] | undefined
    if (persona === 'Thesis Procrastinator') {
      const nonTa = activeTasks.filter((t) => t.scale !== 'Tugas Akhir')
      targetToSelect = nonTa[0]
    } else if (persona === 'Clutch Submitter') {
      if (taTask && taTask.progress >= 85) {
        const nonTa = activeTasks.filter((t) => t.scale !== 'Tugas Akhir')
        targetToSelect = nonTa[0]
      } else {
        targetToSelect = taTask ?? activeTasks[0]
      }
    } else {
      const urgentTasks = activeTasks
        .filter((t) => t.scale !== 'Tugas Akhir')
        .sort((a, b) => a.remainingBabak - b.remainingBabak)

      const trulyUrgent = urgentTasks.find(
        (t) => t.remainingBabak <= 14 || (t.targetProgress - t.progress) <= 15
      )
      targetToSelect = trulyUrgent ?? (taTask && taTask.status === 'ACTIVE' && taTask.progress < taTask.targetProgress ? taTask : (urgentTasks[0] ?? activeTasks[0]))
    }

    if (targetToSelect) {
      const pinned = run.pinnedTaskIds ?? []
      if (!pinned.includes(targetToSelect.id)) {
        if (pinned.length < 3) store.pinTask(targetToSelect.id)
        else store.swapPinnedSlot(0, targetToSelect.id)
      }
      if (run.selectedTaskId !== targetToSelect.id) {
        store.setSelectedTaskId(targetToSelect.id)
      }
    }

    const pinnedAfter = run.pinnedTaskIds ?? []
    if (persona !== 'Thesis Procrastinator' && taTask && !pinnedAfter.includes(taTask.id) && pinnedAfter.length < 3) {
      store.pinTask(taTask.id)
    }

    // 4. Turn in completed regular tasks
    const readyTasks = run.activeTasks.filter(
      (t) => t.status === 'ACTIVE' && t.scale !== 'Tugas Akhir' && t.progress >= t.targetProgress
    )
    if (readyTasks.length > 0) {
      store.turnInTask(readyTasks[0].id)
      continue
    }

    // 5. TA Turn-in or Clutch
    if (taTask && taTask.status === 'ACTIVE') {
      const isClutchAllowed = run.characterId !== 'CHR-03'
      if (persona === 'Clutch Submitter' && isClutchAllowed && taTask.progress >= 85 && taTask.progress < taTask.targetProgress) {
        store.submitClutchFinalProject()
        continue
      }
      if (taTask.progress >= taTask.targetProgress) {
        store.turnInTask(taTask.id)
        continue
      }
    }

    // 6. Scheduled Lecture
    const { isScheduled } = checkLectureScheduled(run.characterId, run.cycle, run.phase)
    if (isScheduled) {
      if (persona === 'Chronic Absentee') {
        store.handleLectureAction(false)
      } else if (persona === 'Apathetic Quitter' && run.stats.joy <= 1) {
        store.handleLectureAction(false)
      } else {
        const shouldAttend = run.absenceCount >= 1 || run.stats.stress <= 9
        store.handleLectureAction(shouldAttend)
      }
      continue
    }

    // 7. Night Phase (Malam)
    const isTaDone = !taTask || taTask.status === 'COMPLETED'
    if (run.phase === 'Malam') {
      if (persona === 'Burnout Victim' || persona === 'Apathetic Quitter') {
        store.advancePhase(false)
        continue
      }
      if (persona === 'Stressed Overachiever' && run.cycle >= 15) {
        store.advancePhase(false)
        continue
      }
      if (run.stats.energy <= 6 || run.stats.stress >= 5 || (isTaDone && run.stats.joy < 8)) {
        store.advancePhase(true)
        continue
      }
    }

    // 8. Resource Recovery / Rest
    if (persona === 'Burnout Victim' || persona === 'Apathetic Quitter') {
      // No rest
    } else if (persona === 'Stressed Overachiever' && run.cycle >= 14) {
      if (run.stats.energy <= 1) store.executeQuickRest()
    } else if (persona === 'Tryhard Academic') {
      if (run.cycle >= 15 && isTaDone && (run.stats.joy < 7 || run.stats.stress > 4)) {
        store.executeQuickRest()
        continue
      }
      if (run.stats.energy <= 3 || run.stats.stress >= 7) {
        store.executeQuickRest()
        continue
      }
    } else if (persona === 'Balanced Bohemian') {
      if (run.cycle >= 15 && (run.stats.joy < 6 || run.stats.stress > 7)) {
        store.executeQuickRest()
        continue
      }
      if (run.stats.energy <= 3 || run.stats.stress >= 7) {
        store.executeQuickRest()
        continue
      }
    } else if (persona === 'Minimalist Pass') {
      if (run.cycle >= 15 && (run.stats.joy < 4 || run.stats.joy > 6 || run.stats.stress > 7)) {
        store.executeQuickRest()
        continue
      }
      if (run.stats.energy <= 3 || run.stats.stress >= 7) {
        store.executeQuickRest()
        continue
      }
    } else {
      if (run.stats.energy <= 3 || run.stats.stress >= 7 || (isTaDone && (run.stats.joy < 7 || run.stats.stress > 4))) {
        store.executeQuickRest()
        continue
      }
    }

    // 9. Play Card Action or Reroll
    let played = false
    const playableCards = run.hand
      .map((id) => techniquesData.find((t) => t.id === id))
      .filter((c): c is typeof techniquesData[0] => {
        if (!c) return false
        const cost = c.id === 'TEK_17' ? 4 : c.id === 'TEK_33' ? (run.phase === 'Pagi' ? 2 : 0) : c.energy < 0 ? Math.abs(c.energy) : 0
        if (run.stats.energy < cost) return false
        return c.timeRequirement === 'Bebas' || c.timeRequirement === run.phase
      })

    if (playableCards.length > 0) {
      const selectedTask = run.activeTasks.find((t) => t.id === run.selectedTaskId)
      const curUnd = selectedTask ? (run.courseUnderstanding[selectedTask.course] ?? 0) : 0
      const taskRatio = selectedTask && selectedTask.targetProgress > 0 ? selectedTask.progress / selectedTask.targetProgress : 0

      playableCards.sort((a, b) => {
        const scorePlay = (c: typeof a) => {
          if (persona === 'Burnout Victim') {
            return c.stress * 10 + Math.abs(c.energy) * 3 + c.progress
          }
          if (persona === 'Apathetic Quitter') {
            return -c.joy * 10 + c.stress * 3 + c.progress
          }
          if (persona === 'Stressed Overachiever') {
            let score = c.progress * 2.0 + c.understanding * 2.5
            if (['TEK_07', 'TEK_24', 'TEK_27', 'TEK_34'].includes(c.id)) score += 35
            if (run.cycle >= 14) score += c.stress * 8 - c.joy * 5
            return score
          }
          if (persona === 'Clutch Submitter') {
            let score = c.progress * 1.5 + c.understanding * 2.0
            if (taTask && taTask.status === 'ACTIVE' && selectedTask?.id === taTask.id) {
              const remainingTo90 = 90 - taTask.progress
              if (c.progress > remainingTo90 + 5) score -= 60
              else score += 30
            }
            if (c.id === 'TEK_06' && taskRatio >= 0.85 && selectedTask?.scale !== 'Tugas Akhir') score += 40
            if (['TEK_24', 'TEK_27', 'TEK_34'].includes(c.id)) score += 25
            return score
          }
          if (persona === 'Minimalist Pass') {
            return c.progress * 2.0 + (curUnd < 60 ? c.understanding * 2.0 : 0) + c.joy * 2.0
          }
          let score = c.progress * 1.5 + c.understanding * 2.5 + c.joy * 3.5
          if (c.id === 'TEK_06' && taskRatio >= 0.85) score += 40
          if (c.id === 'TEK_33') score += run.phase === 'Pagi' ? 25 : run.stats.energy <= 5 ? 35 : 15
          if (curUnd < 80 && c.understanding > 0) score += 25
          if (c.joy > 0) score += c.joy * 5
          if (c.stress < 0) score += Math.abs(c.stress) * 6
          if (run.stats.stress >= 6 && c.stress > 0) score -= c.stress * 12
          if (run.stats.energy <= 3) score -= Math.abs(c.energy) * 3
          return score
        }
        return scorePlay(b) - scorePlay(a)
      })

      const bestCard = playableCards[0]
      const playTargetId =
        persona === 'Clutch Submitter' && taTask && taTask.progress >= 85
          ? run.activeTasks.find((t) => t.scale !== 'Tugas Akhir' && t.status === 'ACTIVE')?.id ?? run.selectedTaskId
          : run.selectedTaskId
      store.executePlayCard(bestCard.id as TechniqueId, playTargetId ?? undefined)
      played = true
    }

    if (!played) {
      if (run.rerollsLeft > 0 && run.phase !== 'Malam' && run.stats.energy >= 3) {
        store.rerollHandAction()
        continue
      }
      if (run.phase === 'Malam') {
        const sleepRest = persona !== 'Burnout Victim' && persona !== 'Apathetic Quitter'
        store.advancePhase(sleepRest)
      } else {
        if (persona === 'Burnout Victim' || persona === 'Apathetic Quitter') {
          store.advancePhase(false)
        } else {
          store.executeQuickRest()
        }
      }
    }
  }

  const finalRun = useGameStore.getState().currentRun
  const completedTasks = finalRun?.activeTasks.filter((t) => t.status === 'COMPLETED').length ?? 0
  const droppedTasks = finalRun?.activeTasks.filter((t) => t.status === 'DROPPED').length ?? 0
  const isVictory = finalRun?.gameState === 'STATE_RUN_COMPLETE'

  return {
    runIndex,
    persona,
    characterId: charId,
    characterName: charName,
    seed,
    cyclesSurvived: Math.min(16, finalRun?.cycle ?? 1),
    finalState: finalRun?.gameState ?? 'UNKNOWN',
    endingId: finalRun?.finalEndingId ?? null,
    isVictory,
    gpa: finalRun?.finalGpa ?? 0,
    finalScore: finalRun?.finalScore ?? 0,
    tasksCompleted: completedTasks,
    tasksDropped: droppedTasks,
    absences: finalRun?.absenceCount ?? 0,
    finalStats: {
      energy: finalRun?.stats.energy ?? 0,
      joy: finalRun?.stats.joy ?? 0,
      stress: finalRun?.stats.stress ?? 0,
    },
    status: steps < maxSteps ? 'NORMAL' : 'ERROR',
    errorNote: steps >= maxSteps ? 'Exceeded max steps (possible loop)' : undefined,
  }
}

async function main() {
  const TOTAL_RUNS = parseInt(process.argv[2] ?? '10', 10) || 10
  console.log(`Starting headless simulation of ${TOTAL_RUNS} runs across personas...`)
  for (let i = 0; i < TOTAL_RUNS; i++) {
    const persona = ALL_PERSONAS[i % ALL_PERSONAS.length]
    const charId = characters[i % characters.length]
    const rep = await runSingleSimulation(i + 1, charId, 1000 + i * 37, persona)
    console.log(`Run ${i + 1} [${persona}] (${rep.characterName}): Ending ${rep.endingId}, GPA ${rep.gpa}, Score ${rep.finalScore}, Tasks: ${rep.tasksCompleted}`)
  }
}

if (process.argv[1]?.includes('simulate.ts')) {
  main()
}
