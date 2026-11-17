// src/engine/rest.ts - Pure RNG Rest Roller with Character Traits verbatim from sheet
import { RADEN_NONGKRONG_WEIGHT_MULT } from '../data/constants'
import istirahatJson from '../data/istirahat.json'
import type { CharacterId, KarsaSinId, Phase, RestData } from '../data/types'
import { applySeruniPostConcertRestCap } from './seruniMechanics'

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

export const getRestWeight = (
  rest: RestData,
  phase: Phase,
  characterId?: CharacterId,
  hasSub50Task: boolean = false
): number => {
  let base = RARITY_WEIGHTS[rest.rarity] ?? 20
  if (rest.id === 'IST_01') base = 30
  else if (rest.id === 'IST_09') base = phase === 'Siang' ? 35 : 25
  else if (rest.id === 'IST_10') base = phase === 'Malam' ? 35 : 25
  else if (rest.id === 'IST_07') base = 20
  else if (rest.id === 'IST_03') base = 20

  if (characterId === 'CHR-01' && (rest.id === 'IST_06' || rest.id === 'IST_07')) {
    return base * RADEN_NONGKRONG_WEIGHT_MULT
  }
  if (characterId === 'CHR-24' && hasSub50Task && NEGATIVE_REST_IDS.has(rest.id)) {
    return Math.round(base * 1.75)
  }
  return base
}

const NEGATIVE_REST_IDS = new Set([
  'IST_03',
  'IST_05',
  'IST_07',
  'IST_09',
  'IST_10',
  'IST_11',
  'IST_12',
])

export const rollRandomRest = (
  phase: Phase,
  rng: () => number,
  characterId?: CharacterId,
  currentStress?: number,
  isClosingPhase: boolean = false,
  hasSub50Task: boolean = false,
  seruniPostConcertFatigueTurns: number = 0,
  karsaActiveMask?: KarsaSinId | null,
  karsaIsInFinale: boolean = false
): RestResolution => {
  const allRests = istirahatJson as RestData[]
  const forceNegativeByKarsaPride =
    characterId === 'CHR-15' && karsaActiveMask === 'pride' && !karsaIsInFinale
  const rests = allRests.filter((r) => {
    if (r.id === 'IST_07' && phase !== 'Malam') return false
    if (forceNegativeByKarsaPride) return NEGATIVE_REST_IDS.has(r.id)
    if (isClosingPhase && NEGATIVE_REST_IDS.has(r.id)) return false
    return true
  })
  const totalWeight = rests.reduce((sum, r) => sum + getRestWeight(r, phase, characterId, hasSub50Task), 0)
  const roll = rng() * totalWeight
  let cumulative = 0
  let chosen = rests[0]

  for (const r of rests) {
    cumulative += getRestWeight(r, phase, characterId, hasSub50Task)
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
    deltaEnergy += 3
    deltaStress -= 2
    bonusNote = 'Bonus Siang: +3 Energi & -2 Stres!'
  } else if (chosen.id === 'IST_02' && phase === 'Malam') {
    deltaEnergy = Math.round(deltaEnergy * 1.5)
    deltaStress = Math.round(deltaStress * 1.5)
    deltaJoy += 1
    tookSleepRest = true
    bonusNote = 'Tidur Nyenyak Malam: Pemulihan 1.5x, +1 Joy, & Efek 1.5x berlanjut selama cycle berikutnya!'
  } else if (chosen.id === 'IST_03') {
    skipNextPhase = true
    bonusNote = 'Tidur Kebablasan: Karakter terlambat & melewati 1 babak!'
  } else if (chosen.id === 'IST_05') {
    if (rng() < 0.4) {
      deltaJoy += 1
      bonusNote = 'Doomscrolling: Terhibur meme (+1 Joy), tapi pemahaman belajar berikutnya -20%!'
    }
  } else if (chosen.id === 'IST_08') {
    bonusNote = 'Membaca Novel Ringan: +4 Paham Materi Acak & +10% Pemahaman babak berikutnya!'
  } else if (chosen.id === 'IST_09') {
    bonusNote = 'Rebahan & Overthinking: Rasa bersalah memicu stres berlebih jika ada tugas aktif!'
  } else if (chosen.id === 'IST_10') {
    bonusNote = 'Binge Watch Maraton: Keasyikan nonton menguras energi & aksi belajar berikutnya +1⚡!'
  } else if (chosen.id === 'IST_11') {
    bonusNote = 'Makan Berat & Food Coma: Kenyang bertenaga (+2 Energi), tapi kantuk menurunkan efisiensi progres belajar -10%!'
  } else if (chosen.id === 'IST_12') {
    bonusNote = 'Bersih-bersih Kamar Impulsif: Lelah fisik beres-beres (-4 Energi), kamar rapi (+3 Joy) tapi tugas kuliah terabaikan!'
  }

  // Character Traits during Rest
  if (characterId === 'CHR-01' && (chosen.id === 'IST_06' || chosen.id === 'IST_07')) {
    deltaJoy = Math.min(10, deltaJoy + 2)
    bonusNote = `${bonusNote} [Raden]: +2 Joy nongkrong.`.trim()
  } else if (characterId === 'CHR-02' && phase === 'Pagi') {
    deltaEnergy = Math.floor(deltaEnergy * 0.5)
    bonusNote = `${bonusNote} [Nirmala]: Pemulihan energi pagi -50%.`.trim()
  } else if (characterId === 'CHR-05') {
    deltaEnergy += 2
    bonusNote = `${bonusNote} [Divan]: +2 Energi istirahat reflektif.`.trim()
  } else if (characterId === 'CHR-06') {
    if (chosen.id === 'IST_06') {
      deltaEnergy = -1
      bonusNote = `${bonusNote} [Sheva]: Nongkrong menguras -1 Energi.`.trim()
    } else if (chosen.id === 'IST_03') {
      deltaJoy = 3
      bonusNote = `${bonusNote} [Sheva]: Tidur lelap kebablasan memberi +3 Joy.`.trim()
    }
  }

  // Emergency Stress Floor: Jika Stres pemain berada di ambang tinggi (>= 8), istirahat menjamin peredaman stres min -2
  if (currentStress !== undefined && currentStress >= 8) {
    if (deltaStress > -2) {
      deltaStress = -2
      bonusNote = `${bonusNote} [Darurat Stres]: Dijamin meredam stres minimal -2.`.trim()
    }
  }

  // Seruni Pasca-Konser Lelah: pemulihan Energi positif istirahat dibatasi maks +1
  if (characterId === 'CHR-13' && seruniPostConcertFatigueTurns > 0) {
    const cappedEnergy = applySeruniPostConcertRestCap(deltaEnergy, seruniPostConcertFatigueTurns)
    if (cappedEnergy !== deltaEnergy) {
      deltaEnergy = cappedEnergy
      bonusNote = `${bonusNote} [Seruni Pasca-Konser]: Pemulihan Energi istirahat dibatasi maks +1.`.trim()
    }
  }

  // Karsa Seven Deadly Sins (Sloth: 2x Energi & Joy recovery; Pride: paksa istirahat negatif)
  if (characterId === 'CHR-15') {
    if (karsaActiveMask === 'sloth') {
      if (deltaEnergy > 0) deltaEnergy *= 2
      if (deltaJoy > 0) deltaJoy *= 2
      bonusNote = `${bonusNote} [Sloth]: Pemulihan Energi & Joy 2x lipat.`.trim()
    } else if (forceNegativeByKarsaPride) {
      bonusNote = `${bonusNote} [Pride]: Topeng Kesombongan memicu istirahat negatif.`.trim()
    }
  }

  return { rest: chosen, deltaEnergy, deltaJoy, deltaStress, tookSleepRest, skipNextPhase, bonusNote }
}
