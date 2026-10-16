// src/engine/rest.ts - Pure RNG Rest Roller with Character Traits verbatim from sheet
import istirahatJson from '../data/istirahat.json'
import type { CharacterId, Phase, RestData } from '../data/types'

export type RestResolution = {
  rest: RestData
  deltaEnergy: number
  deltaJoy: number
  deltaStress: number
  tookSleepRest: boolean
  skipNextPhase: boolean
  bonusNote?: string
}

const RARITY_WEIGHTS: Record<string, number> = {
  Tinggi: 35,
  Sedang: 20,
  Rendah: 10,
}

export const rollRandomRest = (
  phase: Phase,
  rng: () => number,
  characterId?: CharacterId,
  currentStress?: number
): RestResolution => {
  const allRests = istirahatJson as RestData[]
  const rests = allRests.filter((r) => r.id !== 'IST_07' || phase === 'Malam')
  const totalWeight = rests.reduce((sum, r) => sum + (RARITY_WEIGHTS[r.rarity] ?? 10), 0)
  const roll = rng() * totalWeight
  let cumulative = 0
  let chosen = rests[0]

  for (const r of rests) {
    cumulative += RARITY_WEIGHTS[r.rarity] ?? 10
    if (roll <= cumulative) {
      chosen = r
      break
    }
  }

  let deltaEnergy = chosen.energy
  let deltaJoy = chosen.joy
  let deltaStress = chosen.stress
  let tookSleepRest = false
  let skipNextPhase = false
  let bonusNote = ''

  if (chosen.id === 'IST_01' && phase === 'Siang') {
    deltaEnergy += 4
    deltaStress -= 2
    bonusNote = 'Bonus Siang: +4 Energi & -2 Stres!'
  } else if (chosen.id === 'IST_02' && phase === 'Malam') {
    deltaEnergy = Math.round(deltaEnergy * 1.5)
    deltaStress = Math.round(deltaStress * 1.5)
    tookSleepRest = true
    bonusNote = 'Tidur Nyenyak Malam: Pemulihan 1.5x & Efek 1.5x berlanjut selama cycle berikutnya!'
  } else if (chosen.id === 'IST_03') {
    skipNextPhase = true
    bonusNote = 'Tidur Kebablasan: Karakter terlambat & melewati 1 babak!'
  } else if (chosen.id === 'IST_08') {
    bonusNote = 'Membaca Novel Ringan: +4 Paham Materi Acak & +10% Pemahaman babak berikutnya!'
  }

  // Character Traits during Rest
  if (characterId === 'CHR-01' && (chosen.id === 'IST_05' || chosen.id === 'IST_06' || phase === 'Sore')) {
    deltaJoy = Math.min(10, deltaJoy + 2)
    bonusNote = `${bonusNote} [Raden]: +2 Joy istirahat sosial/sore.`.trim()
  } else if (characterId === 'CHR-02' && phase === 'Pagi') {
    deltaEnergy = Math.max(1, Math.round(deltaEnergy * 0.5))
    bonusNote = `${bonusNote} [Nirmala]: Pemulihan energi pagi -50%.`.trim()
  } else if (characterId === 'CHR-04') {
    deltaEnergy = Math.max(1, deltaEnergy - 2)
    bonusNote = `${bonusNote} [Fabian]: Penalti -2 Energi istirahat.`.trim()
  } else if (characterId === 'CHR-05') {
    deltaJoy = Math.min(10, deltaJoy + 1)
    bonusNote = `${bonusNote} [Divan]: +1 Joy reflektif.`.trim()
  } else if (characterId === 'CHR-06' && (chosen.id === 'IST_05' || chosen.id === 'IST_06')) {
    deltaEnergy = Math.max(1, Math.round(deltaEnergy * 0.5))
    bonusNote = `${bonusNote} [Sheva]: Social battery low -50% energi.`.trim()
  }

  // Emergency Stress Floor: Jika Stres pemain berada di ambang tinggi (>= 8), istirahat menjamin peredaman stres min -2
  if (currentStress !== undefined && currentStress >= 8) {
    if (deltaStress > -2) {
      deltaStress = -2
      bonusNote = `${bonusNote} [Darurat Stres]: Dijamin meredam stres minimal -2.`.trim()
    }
  }

  return { rest: chosen, deltaEnergy, deltaJoy, deltaStress, tookSleepRest, skipNextPhase, bonusNote }
}
