// src/engine/deck.ts - Deterministic Deck Cycle & Card Mechanics
import { DRAFT_OPTION_COUNT, HAND_SIZE, STARTER_DECK_SIZE } from '../data/constants'
import { isFallacyCard } from '../data/fallacyCards'
import teknikJson from '../data/teknik.json'
import type { CardTier, CharacterId, Phase, Rarity, TaskScale, TechniqueData, TechniqueId } from '../data/types'

export const CARD_TIER_MAP: Record<Rarity, CardTier> = {
  Tinggi: 'Biasa',
  Sedang: 'Langka',
  Rendah: 'Epik',
  'Sangat Rendah': 'Paripurna',
} as const

export const getCardTier = (rarity: Rarity | string): CardTier => {
  return CARD_TIER_MAP[rarity as Rarity] ?? 'Biasa'
}

export const getCardTierBadgeStyle = (tierOrRarity: string): string => {
  switch (tierOrRarity) {
    case 'Paripurna':
    case 'Sangat Rendah':
      return 'border-amber-400 bg-amber-100 text-amber-900 shadow-xs font-black'
    case 'Epik':
    case 'Rendah':
      return 'border-purple-300 bg-purple-100 text-purple-900 font-bold'
    case 'Langka':
    case 'Sedang':
      return 'border-blue-300 bg-blue-100 text-blue-900 font-bold'
    case 'Biasa':
    case 'Tinggi':
    default:
      return 'border-stone-300 bg-stone-100 text-stone-800 font-semibold'
  }
}

export const getTechniqueRarityWeights = (chapter: number = 1): Record<Rarity, number> => {
  const chapterBoost = Math.max(0, Math.min(2, chapter - 1))
  return {
    Tinggi: 35,
    Sedang: 20 + chapterBoost * 2,
    Rendah: 10 + chapterBoost * 3,
    'Sangat Rendah': 5 + chapterBoost * 4,
  }
}

export const TECHNIQUE_RARITY_WEIGHTS: Record<Rarity, number> = getTechniqueRarityWeights(1)

export const EXCLUSIVE_TECHNIQUE_IDS: readonly TechniqueId[] = [
  'TEK_23',
  'TEK_24',
  'TEK_36',
  'TEK_37',
  'TEK_38',
] as const

export const CHARACTER_EXCLUSIVE_TECHNIQUE_IDS: readonly TechniqueId[] = [
  'TEK_23',
  'TEK_36',
  'TEK_37',
  'TEK_38',
] as const

export const isCharacterExclusiveTechnique = (cardId: TechniqueId | string): boolean => {
  return (CHARACTER_EXCLUSIVE_TECHNIQUE_IDS as readonly string[]).includes(cardId)
}

export const canThinTechnique = (
  cardId: TechniqueId,
  currentDeck: TechniqueId[]
): { canThin: boolean; reason?: string } => {
  if (isFallacyCard(cardId)) {
    return { canThin: true }
  }
  if (currentDeck.length <= 3) {
    return { canThin: false, reason: 'Catatan minimal memiliki 3 kartu.' }
  }
  if (isCharacterExclusiveTechnique(cardId) || (EXCLUSIVE_TECHNIQUE_IDS as readonly string[]).includes(cardId)) {
    return { canThin: false, reason: 'Kartu eksklusif karakter tidak dapat dihapus.' }
  }
  return { canThin: true }
}

export const generateStarterDeck = (
  characterId: CharacterId,
  rng: () => number,
  count: number = STARTER_DECK_SIZE
): TechniqueId[] => {
  const allCards = teknikJson as TechniqueData[]
  const isCelynOrMahika = ['CHR-03', 'CHR-08'].includes(characterId)
  const pool = allCards.filter(
    (t) =>
      !EXCLUSIVE_TECHNIQUE_IDS.includes(t.id) &&
      (characterId !== 'CHR-11' || t.id !== 'TEK_02') &&
      (!isCelynOrMahika || t.id !== 'TEK_06')
  )

  const chosen: TechniqueId[] = []
  const remaining = [...pool]
  const weights = getTechniqueRarityWeights(1)
  const targetCount = characterId === 'CHR-09' ? 5 : count

  while (chosen.length < targetCount && remaining.length > 0) {
    const totalWeight = remaining.reduce(
      (sum, card) => sum + (weights[card.rarity] ?? 10),
      0
    )
    const roll = rng() * totalWeight
    let cumulative = 0
    let pickedIndex = 0

    for (let i = 0; i < remaining.length; i++) {
      cumulative += weights[remaining[i].rarity] ?? 10
      if (roll <= cumulative) {
        pickedIndex = i
        break
      }
    }

    chosen.push(remaining[pickedIndex].id)
    remaining.splice(pickedIndex, 1)
  }

  // Fabian (CHR-04) gets 7 common starter cards + exclusive TEK_23 (Total 8 cards)
  if (characterId === 'CHR-04') {
    return [...chosen, 'TEK_23']
  }

  // Rendra (CHR-09) gets 5 common starter cards + exclusive TEK_38 (Total 6 cards)
  if (characterId === 'CHR-09') {
    return [...chosen, 'TEK_38']
  }

  return chosen
}

export const generateDraftOptions = (
  existingDeck: TechniqueId[],
  rng: () => number,
  count: number = DRAFT_OPTION_COUNT,
  chapter: number = 1,
  characterId?: string
): TechniqueData[] => {
  const allCards = teknikJson as TechniqueData[]
  const isCelynOrMahika = ['CHR-03', 'CHR-08'].includes(characterId || '')
  const pool = allCards.filter(
    (t) =>
      !EXCLUSIVE_TECHNIQUE_IDS.includes(t.id) &&
      !existingDeck.includes(t.id) &&
      (characterId !== 'CHR-11' || t.id !== 'TEK_02') &&
      (!isCelynOrMahika || t.id !== 'TEK_06')
  )

  const selected: TechniqueData[] = []
  const remaining = [...pool]
  const weights = getTechniqueRarityWeights(chapter)

  while (selected.length < count && remaining.length > 0) {
    const totalWeight = remaining.reduce(
      (sum, card) => sum + (weights[card.rarity] ?? 10),
      0
    )
    const roll = rng() * totalWeight
    let cumulative = 0
    let pickedIndex = 0

    for (let i = 0; i < remaining.length; i++) {
      cumulative += weights[remaining[i].rarity] ?? 10
      if (roll <= cumulative) {
        pickedIndex = i
        break
      }
    }

    selected.push(remaining[pickedIndex])
    remaining.splice(pickedIndex, 1)
  }

  return selected
}

export const shufflePile = <T>(pile: T[], rng: () => number): T[] => {
  const arr = [...pile]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    const temp = arr[i]
    arr[i] = arr[j]
    arr[j] = temp
  }
  return arr
}

export const isCardEligibleForPhase = (cardId: TechniqueId, phase?: Phase): boolean => {
  if (!phase) return true
  const card = (teknikJson as TechniqueData[])?.find((t) => t.id === cardId)
  if (!card) return true
  return card.timeRequirement === 'Bebas' || card.timeRequirement === phase
}

export const getTechniqueRequiredEnergy = (
  card: TechniqueData,
  _phase?: Phase,
  isFree?: boolean,
  effectiveEnergy?: number
): number => {
  if (isFree) return 0
  const eff = effectiveEnergy !== undefined ? effectiveEnergy : card.energy
  return eff < 0 ? Math.abs(eff) : 0
}

export type PlayableContext = {
  targetTaskScale?: TaskScale
  targetCourseUnderstanding?: number
}

export const isTechniquePlayable = (
  card: TechniqueData,
  currentEnergy: number,
  phase: Phase,
  _hasActiveFinalProject: boolean = false,
  allowedCardId?: string | null,
  characterId?: string,
  isFree?: boolean,
  effectiveEnergy?: number,
  context?: PlayableContext
): boolean => {
  if (card.isPlayable === false || isFallacyCard(card.id)) return false
  if (characterId === 'CHR-11' && card.id === 'TEK_02') return false
  if (['CHR-03', 'CHR-08'].includes(characterId || '') && (card.id === 'TEK_06' || card.id === 'TEK_24')) return false
  if (card.id === 'TEK_56' && context?.targetTaskScale === 'Kecil') return false
  if (card.id === 'TEK_58' && context?.targetCourseUnderstanding !== undefined && context.targetCourseUnderstanding < 72) return false
  const isCardAllowed = allowedCardId === undefined || allowedCardId === null || card.id === allowedCardId
  const isTimeMatch = card.timeRequirement === 'Bebas' || card.timeRequirement === phase
  const reqEnergy = getTechniqueRequiredEnergy(card, phase, isFree, effectiveEnergy)
  return isCardAllowed && currentEnergy >= reqEnergy && isTimeMatch
}

export const getTechniqueDisabledReason = (
  card: TechniqueData,
  currentEnergy: number,
  phase: Phase,
  _hasActiveFinalProject: boolean = false,
  allowedCardId?: string | null,
  characterId?: string,
  isFree?: boolean,
  effectiveEnergy?: number,
  context?: PlayableContext
): string | null => {
  if (card.isPlayable === false || isFallacyCard(card.id)) {
    return 'Kesesatan Logika (Tidak Dapat Dimainkan)'
  }
  if (characterId === 'CHR-11' && card.id === 'TEK_02') {
    return 'Dilarang Dosen (Wajib Asistensi Penuh)'
  }
  if (['CHR-03', 'CHR-08'].includes(characterId || '') && (card.id === 'TEK_06' || card.id === 'TEK_24')) {
    return 'Ditolak Karakter'
  }
  if (card.id === 'TEK_56' && context?.targetTaskScale === 'Kecil') {
    return 'Wajib Tugas Sedang, Besar, atau TA'
  }
  if (card.id === 'TEK_58' && context?.targetCourseUnderstanding !== undefined && context.targetCourseUnderstanding < 72) {
    return 'Wajib Pemahaman Matkul ≥ 60%'
  }
  if (allowedCardId !== undefined && allowedCardId !== null && card.id !== allowedCardId) {
    return 'Terkunci Tutorial'
  }
  if (card.timeRequirement !== 'Bebas' && card.timeRequirement !== phase) {
    return `Wajib Babak ${card.timeRequirement}`
  }
  const reqEnergy = getTechniqueRequiredEnergy(card, phase, isFree, effectiveEnergy)
  if (currentEnergy < reqEnergy) {
    return `Energi Kurang (${currentEnergy}/${reqEnergy})`
  }
  return null
}

export const drawCards = (
  drawPile: TechniqueId[],
  discardPile: TechniqueId[],
  count: number,
  rng: () => number,
  phase?: Phase
): { drawn: TechniqueId[]; drawPile: TechniqueId[]; discardPile: TechniqueId[] } => {
  let curDraw = [...drawPile]
  let curDiscard = [...discardPile]
  const drawn: TechniqueId[] = []
  const skipped: TechniqueId[] = []

  let attempts = 0
  const maxAttempts = (curDraw.length + curDiscard.length) * 2

  while (drawn.length < count && attempts < maxAttempts) {
    attempts++
    if (curDraw.length === 0) {
      if (curDiscard.length === 0) break
      curDraw = shufflePile(curDiscard, rng)
      curDiscard = []
    }
    const card = curDraw.shift()
    if (!card) continue
    if (isCardEligibleForPhase(card, phase) && !drawn.includes(card)) {
      drawn.push(card)
    } else {
      skipped.push(card)
    }
  }

  // Fallback: If not enough phase-matching cards exist in deck/discard to satisfy count,
  // draw from unique skipped cards so hand is never starved and never duplicated.
  while (drawn.length < count && skipped.length > 0) {
    const fallbackCard = skipped.shift()!
    if (!drawn.includes(fallbackCard)) {
      drawn.push(fallbackCard)
    } else {
      curDraw.push(fallbackCard)
    }
  }

  // Preserve skipped cards in draw pile for future matching phases
  curDraw = [...curDraw, ...skipped]

  return { drawn, drawPile: curDraw, discardPile: curDiscard }
}

export const drawHand = (
  drawPile: TechniqueId[],
  discardPile: TechniqueId[],
  count: number = HAND_SIZE,
  rng: () => number,
  phase?: Phase
): { hand: TechniqueId[]; drawPile: TechniqueId[]; discardPile: TechniqueId[] } => {
  const result = drawCards(drawPile, discardPile, count, rng, phase)
  return {
    hand: result.drawn,
    drawPile: result.drawPile,
    discardPile: result.discardPile,
  }
}

export const rerollHand = (
  hand: TechniqueId[],
  drawPile: TechniqueId[],
  discardPile: TechniqueId[],
  count: number = HAND_SIZE,
  rng: () => number,
  phase?: Phase
): { hand: TechniqueId[]; drawPile: TechniqueId[]; discardPile: TechniqueId[] } => {
  const nextDiscard = [...discardPile, ...hand]
  return drawHand(drawPile, nextDiscard, count, rng, phase)
}

export const isNonCyclingCard = (cardId: TechniqueId | string): boolean => {
  return ['TEK_24', 'TEK_36', 'TEK_37', 'TEK_39', 'TEK_54', 'TEK_58'].includes(cardId as string)
}

export const resolveCardPlayed = (
  cardId: TechniqueId,
  discardPile: TechniqueId[],
  exhaustPile: TechniqueId[],
  longTermMemoryPile: TechniqueId[] = []
): { discardPile: TechniqueId[]; exhaustPile: TechniqueId[]; longTermMemoryPile: TechniqueId[] } => {
  if (cardId === 'TEK_24' || cardId === 'TEK_58') {
    return {
      discardPile,
      exhaustPile: exhaustPile.includes(cardId) ? exhaustPile : [...exhaustPile, cardId],
      longTermMemoryPile,
    }
  }
  if (cardId === 'TEK_39') {
    return {
      discardPile,
      exhaustPile,
      longTermMemoryPile: longTermMemoryPile.includes(cardId) ? longTermMemoryPile : [...longTermMemoryPile, cardId],
    }
  }
  if (cardId === 'TEK_54') {
    // Spaced echo is handled via deferredReturnCards, not immediately into discard
    return {
      discardPile,
      exhaustPile,
      longTermMemoryPile,
    }
  }
  return {
    discardPile: [...discardPile, cardId],
    exhaustPile,
    longTermMemoryPile,
  }
}

export interface SanitizedPilesResult {
  deck: TechniqueId[]
  hand: TechniqueId[]
  drawPile: TechniqueId[]
  discardPile: TechniqueId[]
}

export const sanitizeDeckPiles = (
  deck: TechniqueId[],
  hand: TechniqueId[],
  drawPile: TechniqueId[],
  discardPile: TechniqueId[],
  exhaustPile: TechniqueId[] = [],
  characterId?: string,
  isCourtActive?: boolean,
  longTermMemoryPile: TechniqueId[] = [],
  deferredReturnPile: TechniqueId[] = []
): SanitizedPilesResult => {
  const isRendraCourt = characterId === 'CHR-09' && isCourtActive

  const poolCards = Array.from(new Set([...(deck || []), ...(drawPile || []), ...(discardPile || []), ...(hand || [])]))
  const cleanDeck = Array.from(new Set(deck && deck.length > 0 ? deck : poolCards))

  const cleanHand: TechniqueId[] = []
  const handSet = new Set<TechniqueId>()
  for (const c of hand || []) {
    if (isRendraCourt && c === 'TEK_38') {
      cleanHand.push(c)
    } else if (!handSet.has(c)) {
      handSet.add(c)
      cleanHand.push(c)
    }
  }

  // If hand lost duplicate cards, replenish hand up to previous length with unique cards from pool
  if (cleanHand.length < (hand || []).length && poolCards.length > 0) {
    const held = new Set([...cleanHand, ...exhaustPile, ...(longTermMemoryPile || []), ...(deferredReturnPile || [])])
    for (const c of poolCards) {
      if (cleanHand.length >= (hand || []).length) break
      if (!held.has(c)) {
        cleanHand.push(c)
        held.add(c)
      }
    }
  }

  const alreadyInPlay = new Set([...cleanHand, ...exhaustPile, ...(longTermMemoryPile || []), ...(deferredReturnPile || [])])
  const cleanDraw: TechniqueId[] = []
  for (const c of drawPile || []) {
    if (isRendraCourt && c === 'TEK_38') {
      cleanDraw.push(c)
    } else if (!alreadyInPlay.has(c)) {
      cleanDraw.push(c)
      alreadyInPlay.add(c)
    }
  }

  const cleanDiscard: TechniqueId[] = []
  for (const c of discardPile || []) {
    if (isRendraCourt && c === 'TEK_38') {
      cleanDiscard.push(c)
    } else if (!alreadyInPlay.has(c)) {
      cleanDiscard.push(c)
      alreadyInPlay.add(c)
    }
  }

  // Restore any missing cards from cleanDeck to cleanDraw
  for (const c of cleanDeck) {
    if (!alreadyInPlay.has(c)) {
      cleanDraw.push(c)
      alreadyInPlay.add(c)
    }
  }

  return {
    deck: cleanDeck,
    hand: cleanHand,
    drawPile: cleanDraw,
    discardPile: cleanDiscard,
  }
}

