// src/engine/campusEvent.ts - Pure engine for Campus Events EVT_01 to EVT_12 v2.0
import eventJson from '../data/event_kampus.json'
import type {
  CampusEventChoice,
  CampusEventData,
  ConditionState,
  EventId,
  EventTargetScope,
  Phase,
  PlayerStats,
  TaskId,
  TaskRunState,
  TaskScale,
} from '../data/types'
import { clampStat, getChapter } from './formula'

export type EventModifierRule = {
  understandingDelta?: number
  morningUnderstandingDelta?: number
  progressDelta?: number
  progressScales?: TaskScale[]
  targetProgressPct?: number
  energyDelta?: number
  energyRefundOnCost?: number
  energyRefundScales?: TaskScale[]
  joyDelta?: number
  stressDelta?: number
  stressGainMult?: number
  lockJoyIncrease?: boolean
  nightStudyPenalty?: boolean
  restJoyDelta?: number
  restStressDelta?: number
}

export const EVENT_CONDITION_MODIFIERS: Record<string, EventModifierRule> = {
  evt_shortcut_master: { energyRefundOnCost: 1, understandingDelta: -4 },
  evt_pemahaman_dangkal: { understandingDelta: -2 },
  evt_fondasi_teori_kuat: { understandingDelta: 2 },
  evt_adrenalin_lembur: { progressDelta: 5, progressScales: ['Besar'], energyDelta: -1 },
  evt_kebugaran_prima: { energyRefundOnCost: 1, stressDelta: -1 },
  evt_apresiasi_dosen: { understandingDelta: 2 },
  evt_fokus_tunggal: { progressDelta: 4, progressScales: ['Besar', 'Tugas Akhir'] },
  evt_referensi_lengkap: { understandingDelta: 2 },
  evt_dompet_aman_mindful: { restJoyDelta: 1 },
  evt_mood_booster: { joyDelta: 1, energyDelta: -1 },
  evt_konsentrasi_penuh: { understandingDelta: 2 },
  evt_solo_carry: { progressDelta: 3, progressScales: ['Besar'], energyDelta: -1 },
  evt_integritas_kelompok: { energyRefundOnCost: 1 },
  evt_drama_kelompok: { joyDelta: -1, energyRefundOnCost: 1 },
  evt_recharge_sosial: { stressGainMult: 0.7, morningUnderstandingDelta: -2 },
  evt_fokus_ulet: { understandingDelta: 2, joyDelta: -1 },
  evt_fomo_tongkrongan: { joyDelta: -1, energyRefundOnCost: 1, energyRefundScales: ['Kecil'] },
  evt_teknisi_mandiri: { understandingDelta: 2 },
  evt_fasilitas_lab_kampus: { progressDelta: 2, progressScales: ['Besar', 'Sedang'] },
  evt_masa_pemulihan: { restJoyDelta: 2, restStressDelta: -2, nightStudyPenalty: true },
  evt_adrenalin_tempur: { energyDelta: -1, understandingDelta: 2 },
  evt_tubuh_ringkih: { energyDelta: -1, lockJoyIncrease: true },
  evt_uang_saku_tebal: { restJoyDelta: 2 },
  evt_kompak_bareng_tim: { energyRefundOnCost: 1, energyRefundScales: ['Besar'] },
  evt_data_cepat_saji: { progressDelta: 2, progressScales: ['Tugas Akhir'], stressDelta: 1 },
  evt_riset_empiris_solid: { understandingDelta: 3, progressScales: ['Tugas Akhir'] },
  evt_pengalaman_industri: { stressDelta: -1, energyDelta: -1 },
  evt_fokus_kelulusan: { progressDelta: 3, progressScales: ['Tugas Akhir'] },
}

export const applyEventTechniqueModifiers = (
  conditions: ConditionState[] | undefined,
  phase: Phase,
  targetTask: TaskRunState | undefined,
  baseStats: PlayerStats,
  current: { progressGain: number; extraUnderstanding: number; energyCost: number; nextJoy: number; nextStress: number }
) => {
  const out = { ...current }
  for (const cond of conditions ?? []) {
    const rule = EVENT_CONDITION_MODIFIERS[cond.key]
    if (!rule) continue
    const scaleMatch = (scales?: TaskScale[]) => !scales || (!!targetTask && scales.includes(targetTask.scale))
    const isScaleMatched = scaleMatch(rule.progressScales)
    if (rule.understandingDelta) {
      if (rule.understandingDelta < 0 && out.extraUnderstanding > 0) {
        out.extraUnderstanding = Math.max(0, out.extraUnderstanding + rule.understandingDelta)
      } else if (rule.understandingDelta > 0 && out.extraUnderstanding > 0) {
        out.extraUnderstanding += rule.understandingDelta
      }
    }
    if (rule.morningUnderstandingDelta && phase === 'Pagi' && out.extraUnderstanding > 0) {
      out.extraUnderstanding = Math.max(0, out.extraUnderstanding + rule.morningUnderstandingDelta)
    }
    if (rule.progressDelta && isScaleMatched && out.progressGain > 0) {
      out.progressGain = Math.max(0, out.progressGain + rule.progressDelta)
    }
    if (rule.targetProgressPct && isScaleMatched && out.progressGain > 0) {
      out.progressGain += Math.max(1, Math.round((targetTask?.targetProgress ?? 100) * rule.targetProgressPct))
    }
    if (rule.nightStudyPenalty && phase === 'Malam') {
      out.progressGain = Math.round(out.progressGain * 0.5)
      if (out.extraUnderstanding > 0) out.extraUnderstanding = Math.round(out.extraUnderstanding * 0.5)
    }
    if (rule.energyDelta && isScaleMatched && (out.energyCost < 0 || out.progressGain > 0 || out.extraUnderstanding > 0)) {
      out.energyCost += rule.energyDelta
    }
    if (rule.energyRefundOnCost && out.energyCost < 0 && scaleMatch(rule.energyRefundScales)) {
      out.energyCost = Math.min(0, out.energyCost + rule.energyRefundOnCost)
    }
    if (rule.joyDelta) out.nextJoy = clampStat(out.nextJoy + rule.joyDelta)
    if (rule.stressDelta && isScaleMatched) out.nextStress = clampStat(out.nextStress + rule.stressDelta)
    if (rule.stressGainMult && out.nextStress > baseStats.stress) {
      const gain = out.nextStress - baseStats.stress
      out.nextStress = clampStat(baseStats.stress + Math.floor(gain * rule.stressGainMult))
    }
    if (rule.lockJoyIncrease && out.nextJoy > baseStats.joy) {
      out.nextJoy = baseStats.joy
    }
  }
  return out
}

export const applyEventRestModifiers = (
  conditions: ConditionState[] | undefined,
  current: { deltaJoy: number; deltaStress: number }
) => {
  let { deltaJoy, deltaStress } = current
  for (const cond of conditions ?? []) {
    const rule = EVENT_CONDITION_MODIFIERS[cond.key]
    if (!rule) continue
    if (rule.restJoyDelta) deltaJoy += rule.restJoyDelta
    if (rule.restStressDelta) deltaStress += rule.restStressDelta
  }
  return { deltaJoy, deltaStress }
}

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

export type CampusEventFeedbackBadge = {
  text: string
  type: 'gain' | 'loss' | 'stress' | 'progress' | 'info'
}

export type CampusEventChoiceFeedback = {
  items: CampusEventFeedbackBadge[]
  activeEffectName: string | null
  interludeText: string
}

export const getCampusEventFeedback = (
  choice: CampusEventChoice,
  run: { cycle: number; activeConditions?: ConditionState[] }
): CampusEventChoiceFeedback => {
  const items: CampusEventFeedbackBadge[] = []
  const hasFlowState = (run.activeConditions ?? []).some((c) => c.key === 'buff_flow_state')
  const hasWoop = (run.activeConditions ?? []).some((c) => c.key === 'buff_woop')

  // 1. Progres Pengerjaan
  if (choice.progress > 0) {
    items.push({ text: `+${choice.progress} Progres`, type: 'progress' })
  }

  // 2. Pemahaman
  if (choice.understanding > 0) {
    items.push({ text: `+${choice.understanding} Pemahaman`, type: 'gain' })
  } else if (choice.understanding < 0) {
    items.push({ text: `${choice.understanding} Pemahaman`, type: 'loss' })
  }

  // 3. Energi
  if (choice.energy > 0) {
    items.push({ text: `+${choice.energy} Energi`, type: 'gain' })
  } else if (choice.energy < 0) {
    items.push({ text: `${choice.energy} Energi`, type: 'loss' })
  }

  // 4. Joy
  if (choice.joy > 0) {
    items.push({ text: `+${choice.joy} Joy`, type: 'gain' })
  } else if (choice.joy < 0) {
    items.push({ text: `${choice.joy} Joy`, type: 'loss' })
  }

  // 5. Stres (Memperhitungkan Flow State & W.O.O.P.)
  if (hasFlowState && choice.stress > 0) {
    items.push({ text: '0 Stres (Flow State)', type: 'gain' })
  } else if (hasWoop && choice.stress > 1) {
    items.push({ text: '+1 Stres (Tertahan WOOP)', type: 'stress' })
  } else if (choice.stress > 0) {
    items.push({ text: `+${choice.stress} Stres`, type: 'stress' })
  } else if (choice.stress < 0) {
    items.push({ text: `${choice.stress} Stres`, type: 'gain' })
  }

  // 6. Efek Status Khusus
  const cond = parseSpecialStatus(choice.specialStatus, run.cycle)
  let activeEffectName: string | null = null
  if (cond) {
    activeEffectName = cond.name
    items.push({ text: `✨ Efek ${cond.name} Telah Aktif!`, type: 'gain' })
  } else if (hasFlowState && choice.stress > 0) {
    activeEffectName = 'Flow State'
    items.push({ text: '✨ Efek Flow State Telah Aktif!', type: 'gain' })
  }

  const choiceTitle = choice.label || choice.text || 'Pilihan Keputusan'
  const interludeText = activeEffectName
    ? `⚡ Dilema Kampus: Pilihan "${choiceTitle}" diambil. Efek ${activeEffectName} telah aktif!`
    : `⚡ Dilema Kampus: Pilihan "${choiceTitle}" diambil!`

  return { items, activeEffectName, interludeText }
}


