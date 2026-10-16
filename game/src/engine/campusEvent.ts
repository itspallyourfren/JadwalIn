// src/engine/campusEvent.ts - Pure engine for Campus Events EVT_01 to EVT_12 v2.0
import eventJson from '../data/event_kampus.json'
import type {
  CampusEventData,
  ConditionState,
  EventId,
  EventTargetScope,
  Phase,
  TaskId,
  TaskRunState,
} from '../data/types'
import { getChapter } from './formula'

export const getCampusEventData = (id: EventId): CampusEventData | undefined => {
  return (eventJson as CampusEventData[]).find((e) => e.id === id)
}

export const isChapterEligible = (chapterText: string, currentChapter: number): boolean => {
  const matchRange = chapterText.match(/(\d+)\s*-\s*(\d+)/)
  if (matchRange) {
    const minCh = parseInt(matchRange[1], 10)
    const maxCh = parseInt(matchRange[2], 10)
    return currentChapter >= minCh && currentChapter <= maxCh
  }
  const matchSingle = chapterText.match(/(\d+)/)
  if (matchSingle) {
    const ch = parseInt(matchSingle[1], 10)
    return currentChapter === ch
  }
  return true
}

export const isPhaseEligible = (waktuPemicu: string, phase: Phase): boolean => {
  if (waktuPemicu === 'Bebas') return true
  const tokens = waktuPemicu.split(/[/,]/).map((s) => s.trim())
  return tokens.includes(phase)
}

export const rollCampusEvent = (
  cycle: number,
  phase: Phase,
  rng: () => number
): EventId | null => {
  const chapter = getChapter(cycle)
  // Base chance per chapter dari Mekanik_Game I37:K42 (Ch 1 = 5%, Ch 2 = 7%, Ch 3 = 9%, Ch 4 = 11%)
  const chances = [0.05, 0.07, 0.09, 0.11]
  const chance = chances[chapter - 1] ?? 0.05

  if (rng() >= chance) return null

  const eligible = (eventJson as CampusEventData[]).filter((e) => {
    return isChapterEligible(e.chapter, chapter) && isPhaseEligible(e.waktuPemicu, phase)
  })

  if (eligible.length === 0) return null
  const idx = Math.floor(rng() * eligible.length)
  return eligible[idx].id
}

export const resolveEventTargetTask = (
  tasks: TaskRunState[],
  selectedTaskId: TaskId | null,
  scope?: EventTargetScope
): TaskRunState | null => {
  if (!scope || scope === 'Tidak Ada') return null

  const activeTasks = tasks.filter((t) => t.status === 'ACTIVE')
  if (activeTasks.length === 0) return null

  const selected = activeTasks.find((t) => t.id === selectedTaskId)

  switch (scope) {
    case 'Khusus Tugas Besar':
      if (selected && selected.scale === 'Besar') return selected
      return activeTasks.find((t) => t.scale === 'Besar') ?? null

    case 'Khusus Tugas Sedang':
      if (selected && selected.scale === 'Sedang') return selected
      return activeTasks.find((t) => t.scale === 'Sedang') ?? null

    case 'Khusus Tugas Kecil':
      if (selected && selected.scale === 'Kecil') return selected
      return activeTasks.find((t) => t.scale === 'Kecil') ?? null

    case 'Eksklusif Skripsi / TA':
      return activeTasks.find((t) => t.scale === 'Tugas Akhir') ?? null

    case 'Khusus Tugas Besar & Sedang':
      if (selected && (selected.scale === 'Besar' || selected.scale === 'Sedang')) return selected
      return activeTasks.find((t) => t.scale === 'Besar') ?? activeTasks.find((t) => t.scale === 'Sedang') ?? null

    case 'Khusus Tugas Kecil & Sedang':
      if (selected && (selected.scale === 'Kecil' || selected.scale === 'Sedang')) return selected
      return activeTasks.find((t) => t.scale === 'Kecil') ?? activeTasks.find((t) => t.scale === 'Sedang') ?? null

    case 'Khusus Tugas Besar & Tugas Akhir':
      if (selected && (selected.scale === 'Tugas Akhir' || selected.scale === 'Besar')) return selected
      return activeTasks.find((t) => t.scale === 'Tugas Akhir') ?? activeTasks.find((t) => t.scale === 'Besar') ?? null

    case 'Acak (Semua Tugas Aktif)':
    default:
      return selected ?? activeTasks[0] ?? null
  }
}

export const parseSpecialStatus = (statusStr?: string, currentCycle?: number): ConditionState | null => {
  if (!statusStr || statusStr === 'Tidak Ada') return null
  const nameMatch = statusStr.match(/"([^"]+)"/)
  const name = nameMatch ? nameMatch[1] : statusStr.split(':')[0].trim()
  const key = `evt_${name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')}`

  let durationTurns = 4
  const babakMatch = statusStr.match(/(\d+)\s*Babak/i)
  const hariMatch = statusStr.match(/(\d+)\s*Hari/i)
  if (babakMatch) {
    durationTurns = parseInt(babakMatch[1], 10)
  } else if (hariMatch) {
    durationTurns = parseInt(hariMatch[1], 10) * 4
  } else if (statusStr.includes('Hingga Akhir Chapter') && currentCycle) {
    const cycleInChapter = ((currentCycle - 1) % 4) + 1
    const remainingCycles = 4 - cycleInChapter + 1
    durationTurns = remainingCycles * 4
  }

  return { key, name, durationTurns }
}
