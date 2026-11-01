import { createRng } from '../src/engine/rng'
import {
  rollTheCourtCards,
  rollDevilEffect,
  TarotVariant,
  CourtCard,
  CourtCardType,
  DevilEffect,
} from '../src/engine/expertMechanics'

interface TrialResult {
  variant: TarotVariant
  trial: number
  cardTypes: Record<CourtCardType, number>
  outcomes: Record<string, number>
  multipliers: Record<number, number>
  isValid: boolean
  failureReason?: string
}

interface VariantSummary {
  variant: TarotVariant
  trialsRun: number
  trialsPassed: number
  cardTypeTotals: Record<CourtCardType, number>
  outcomeTotals: Record<string, number>
  multiplierTotals: Record<number, number>
  allPassed: boolean
}

const VARIANTS: TarotVariant[] = [
  'The Fool',
  'The High Priestess',
  'Wheel of Fortune',
  'Justice',
  'The Hanged Man',
  'The Hermit',
  'Death',
]

function testTarotVariants() {
  console.log('=================================================================')
  console.log('PART 1: EMPIRICAL VERIFICATION OF 7 TAROT VARIANTS (100 TRIALS EACH)')
  console.log('=================================================================')

  const summaries: VariantSummary[] = []

  VARIANTS.forEach((variant, vIdx) => {
    let passed = 0
    const cardTypeTotals: Record<CourtCardType, number> = {
      TECHNIQUE: 0,
      DEVIL_POSITIF: 0,
      DEVIL_NETRAL: 0,
      DEVIL_NEGATIF: 0,
      DEVIL_KOSONG: 0,
    }
    const outcomeTotals: Record<string, number> = {
      CARPE_DIEM: 0,
      JUDGEMENT: 0,
      NEUTRAL: 0,
    }
    const multiplierTotals: Record<number, number> = {}

    for (let t = 1; t <= 100; t++) {
      const seed = 10000 * (vIdx + 1) + t * 37 + 13
      const rng = createRng(seed)
      const cards = rollTheCourtCards(variant, rng)

      if (cards.length !== 5) {
        console.error(`[FAIL] ${variant} trial ${t}: card length is ${cards.length}, expected 5`)
        continue
      }

      let trialValid = true
      let failReason = ''

      const typeCounts: Record<CourtCardType, number> = {
        TECHNIQUE: 0,
        DEVIL_POSITIF: 0,
        DEVIL_NETRAL: 0,
        DEVIL_NEGATIF: 0,
        DEVIL_KOSONG: 0,
      }

      for (const card of cards) {
        typeCounts[card.cardType]++
        cardTypeTotals[card.cardType]++
        outcomeTotals[card.outcome] = (outcomeTotals[card.outcome] || 0) + 1
        multiplierTotals[card.multiplier] = (multiplierTotals[card.multiplier] || 0) + 1

        // Verify devilEffect definition consistency
        if (card.cardType === 'TECHNIQUE' || card.cardType === 'DEVIL_KOSONG') {
          if (card.devilEffect !== undefined) {
            trialValid = false
            failReason = `card ${card.cardType} has defined devilEffect: ${JSON.stringify(card.devilEffect)}`
          }
        } else {
          if (!card.devilEffect) {
            trialValid = false
            failReason = `card ${card.cardType} has undefined devilEffect`
          } else {
            const expectedType = card.cardType.replace('DEVIL_', '')
            if (card.devilEffect.type !== expectedType) {
              trialValid = false
              failReason = `card ${card.cardType} devilEffect type mismatch: got ${card.devilEffect.type}, expected ${expectedType}`
            }
          }
        }
      }

      // Variant-specific checks
      if (variant === 'The Fool') {
        if (typeCounts.TECHNIQUE !== 1 || typeCounts.DEVIL_NEGATIF !== 4) {
          trialValid = false
          failReason = `The Fool counts mismatch: TECH=${typeCounts.TECHNIQUE}, NEG=${typeCounts.DEVIL_NEGATIF}`
        }
        for (const card of cards) {
          if (card.cardType === 'TECHNIQUE') {
            if (card.multiplier !== 3 || card.outcome !== 'CARPE_DIEM') trialValid = false
          } else if (card.cardType === 'DEVIL_NEGATIF') {
            if (card.multiplier !== 3 || card.outcome !== 'JUDGEMENT') trialValid = false
          }
        }
      } else if (variant === 'The High Priestess') {
        if (typeCounts.TECHNIQUE !== 1 || typeCounts.DEVIL_POSITIF !== 1 || typeCounts.DEVIL_NEGATIF !== 3) {
          trialValid = false
          failReason = `The High Priestess counts mismatch: TECH=${typeCounts.TECHNIQUE}, POS=${typeCounts.DEVIL_POSITIF}, NEG=${typeCounts.DEVIL_NEGATIF}`
        }
        for (const card of cards) {
          if (card.cardType === 'TECHNIQUE') {
            if (card.multiplier !== 2 || card.outcome !== 'CARPE_DIEM') trialValid = false
          } else if (card.cardType === 'DEVIL_POSITIF') {
            if (card.multiplier !== 3 || card.outcome !== 'CARPE_DIEM') trialValid = false
          } else if (card.cardType === 'DEVIL_NEGATIF') {
            if (card.multiplier !== 2 || card.outcome !== 'JUDGEMENT') trialValid = false
          }
        }
      } else if (variant === 'Wheel of Fortune') {
        if (typeCounts.TECHNIQUE !== 1 || typeCounts.DEVIL_KOSONG !== 4) {
          trialValid = false
          failReason = `Wheel of Fortune counts mismatch: TECH=${typeCounts.TECHNIQUE}, KOSONG=${typeCounts.DEVIL_KOSONG}`
        }
        for (const card of cards) {
          if (card.cardType === 'TECHNIQUE') {
            if (card.multiplier !== 4 || card.outcome !== 'CARPE_DIEM') trialValid = false
          } else if (card.cardType === 'DEVIL_KOSONG') {
            if (card.multiplier !== 1 || card.outcome !== 'JUDGEMENT' || card.devilEffect !== undefined) trialValid = false
          }
        }
      } else if (variant === 'Justice') {
        if (typeCounts.TECHNIQUE !== 3 || typeCounts.DEVIL_NETRAL !== 2) {
          trialValid = false
          failReason = `Justice counts mismatch: TECH=${typeCounts.TECHNIQUE}, NET=${typeCounts.DEVIL_NETRAL}`
        }
        for (const card of cards) {
          if (card.outcome !== 'NEUTRAL') {
            trialValid = false
            failReason = `Justice outcome is not NEUTRAL: ${card.outcome}`
          }
          if (!Number.isInteger(card.multiplier) || card.multiplier < 1 || card.multiplier > 4) {
            trialValid = false
            failReason = `Justice multiplier invalid: ${card.multiplier}`
          }
        }
      } else if (variant === 'The Hanged Man') {
        if (typeCounts.TECHNIQUE !== 1 || typeCounts.DEVIL_NETRAL !== 4) {
          trialValid = false
          failReason = `The Hanged Man counts mismatch: TECH=${typeCounts.TECHNIQUE}, NET=${typeCounts.DEVIL_NETRAL}`
        }
        for (const card of cards) {
          if (card.cardType === 'TECHNIQUE') {
            if (card.multiplier !== 2 || card.outcome !== 'CARPE_DIEM') trialValid = false
          } else if (card.cardType === 'DEVIL_NETRAL') {
            if (card.multiplier !== 2 || card.outcome !== 'NEUTRAL') trialValid = false
          }
        }
      } else if (variant === 'The Hermit') {
        if (typeCounts.TECHNIQUE !== 1 || typeCounts.DEVIL_POSITIF !== 3 || typeCounts.DEVIL_NEGATIF !== 1) {
          trialValid = false
          failReason = `The Hermit counts mismatch: TECH=${typeCounts.TECHNIQUE}, POS=${typeCounts.DEVIL_POSITIF}, NEG=${typeCounts.DEVIL_NEGATIF}`
        }
        for (const card of cards) {
          if (card.cardType === 'TECHNIQUE') {
            if (card.multiplier !== 2 || card.outcome !== 'CARPE_DIEM') trialValid = false
          } else if (card.cardType === 'DEVIL_POSITIF') {
            if (card.multiplier !== 2 || card.outcome !== 'NEUTRAL') trialValid = false
          } else if (card.cardType === 'DEVIL_NEGATIF') {
            if (card.multiplier !== 2 || card.outcome !== 'JUDGEMENT') trialValid = false
          }
        }
      } else if (variant === 'Death') {
        if (typeCounts.DEVIL_NEGATIF !== 5) {
          trialValid = false
          failReason = `Death counts mismatch: NEG=${typeCounts.DEVIL_NEGATIF}`
        }
        for (const card of cards) {
          if (card.cardType !== 'DEVIL_NEGATIF' || card.multiplier !== 2 || card.outcome !== 'JUDGEMENT') {
            trialValid = false
          }
        }
      }

      if (trialValid) {
        passed++
      } else {
        console.error(`[FAIL] ${variant} trial ${t}: ${failReason}`)
      }
    }

    const summary: VariantSummary = {
      variant,
      trialsRun: 100,
      trialsPassed: passed,
      cardTypeTotals,
      outcomeTotals,
      multiplierTotals,
      allPassed: passed === 100,
    }
    summaries.push(summary)

    console.log(`\nVariant: ${variant}`)
    console.log(`  Trials: ${passed}/100 Passed`)
    console.log(`  Card Types Total across 500 cards:`, JSON.stringify(cardTypeTotals))
    console.log(`  Outcomes Total across 500 cards:`, JSON.stringify(outcomeTotals))
    console.log(`  Multipliers Total across 500 cards:`, JSON.stringify(multiplierTotals))
  })

  return summaries
}

function testDevilEffectDistribution() {
  console.log('\n=================================================================')
  console.log('PART 2: STATISTICAL DISTRIBUTION OF rollDevilEffect (10,000 ROLLS EACH)')
  console.log('=================================================================')

  const N = 10000
  const expectedCount = N / 3 // 3333.333
  const expectedP = 1 / 3
  const sigma = Math.sqrt(N * expectedP * (1 - expectedP)) // ~47.14045
  const threeSigma = 3 * sigma // ~141.42136
  const lowerBound = expectedCount - threeSigma // ~3191.91
  const upperBound = expectedCount + threeSigma // ~3474.75

  console.log(`Parameters: N = ${N}, Expected count per category = ${expectedCount.toFixed(2)} (33.33%)`)
  console.log(`1-Sigma = ${sigma.toFixed(3)}, 3-Sigma = ${threeSigma.toFixed(3)}`)
  console.log(`3-Sigma Allowed Range: [${lowerBound.toFixed(2)}, ${upperBound.toFixed(2)}] (${((lowerBound / N) * 100).toFixed(2)}% - ${((upperBound / N) * 100).toFixed(2)}%)`)

  // Test 1: isCourt = false
  {
    console.log('\n--- Mode A: Regular / Non-Court (isCourt = false) ---')
    const rng = createRng(424242)
    const counts = { POSITIF: 0, NETRAL: 0, NEGATIF: 0 }
    let courtOnlyLeakCount = 0

    for (let i = 0; i < N; i++) {
      const eff = rollDevilEffect(false, rng)
      counts[eff.type]++
      if (eff.isCourtOnly) courtOnlyLeakCount++
    }

    const posP = (counts.POSITIF / N) * 100
    const netP = (counts.NETRAL / N) * 100
    const negP = (counts.NEGATIF / N) * 100

    const chiSquare =
      Math.pow(counts.POSITIF - expectedCount, 2) / expectedCount +
      Math.pow(counts.NETRAL - expectedCount, 2) / expectedCount +
      Math.pow(counts.NEGATIF - expectedCount, 2) / expectedCount

    const within3Sigma =
      counts.POSITIF >= lowerBound &&
      counts.POSITIF <= upperBound &&
      counts.NETRAL >= lowerBound &&
      counts.NETRAL <= upperBound &&
      counts.NEGATIF >= lowerBound &&
      counts.NEGATIF <= upperBound

    console.log(`  POSITIF: ${counts.POSITIF} (${posP.toFixed(2)}%) [Z = ${((counts.POSITIF - expectedCount) / sigma).toFixed(2)}]`)
    console.log(`  NETRAL:  ${counts.NETRAL} (${netP.toFixed(2)}%) [Z = ${((counts.NETRAL - expectedCount) / sigma).toFixed(2)}]`)
    console.log(`  NEGATIF: ${counts.NEGATIF} (${negP.toFixed(2)}%) [Z = ${((counts.NEGATIF - expectedCount) / sigma).toFixed(2)}]`)
    console.log(`  CourtOnly leaks: ${courtOnlyLeakCount} (Expected: 0)`)
    console.log(`  Chi-Square (df=2): ${chiSquare.toFixed(4)} (Critical 0.05: 5.991, Critical 0.01: 9.210)`)
    console.log(`  3-Sigma Status: ${within3Sigma ? 'PASS (ALL WITHIN 3-SIGMA)' : 'FAIL'}`)
    console.log(`  CourtOnly Leak Status: ${courtOnlyLeakCount === 0 ? 'PASS (ZERO LEAKS)' : 'FAIL'}`)
  }

  // Test 2: isCourt = true
  {
    console.log('\n--- Mode B: The Court (isCourt = true) ---')
    const rng = createRng(999999)
    const counts = { POSITIF: 0, NETRAL: 0, NEGATIF: 0 }
    let courtOnlyCount = 0

    for (let i = 0; i < N; i++) {
      const eff = rollDevilEffect(true, rng)
      counts[eff.type]++
      if (eff.isCourtOnly) courtOnlyCount++
    }

    const posP = (counts.POSITIF / N) * 100
    const netP = (counts.NETRAL / N) * 100
    const negP = (counts.NEGATIF / N) * 100

    const chiSquare =
      Math.pow(counts.POSITIF - expectedCount, 2) / expectedCount +
      Math.pow(counts.NETRAL - expectedCount, 2) / expectedCount +
      Math.pow(counts.NEGATIF - expectedCount, 2) / expectedCount

    const within3Sigma =
      counts.POSITIF >= lowerBound &&
      counts.POSITIF <= upperBound &&
      counts.NETRAL >= lowerBound &&
      counts.NETRAL <= upperBound &&
      counts.NEGATIF >= lowerBound &&
      counts.NEGATIF <= upperBound

    console.log(`  POSITIF: ${counts.POSITIF} (${posP.toFixed(2)}%) [Z = ${((counts.POSITIF - expectedCount) / sigma).toFixed(2)}]`)
    console.log(`  NETRAL:  ${counts.NETRAL} (${netP.toFixed(2)}%) [Z = ${((counts.NETRAL - expectedCount) / sigma).toFixed(2)}]`)
    console.log(`  NEGATIF: ${counts.NEGATIF} (${negP.toFixed(2)}%) [Z = ${((counts.NEGATIF - expectedCount) / sigma).toFixed(2)}]`)
    console.log(`  CourtOnly effects rolled: ${courtOnlyCount} (${((courtOnlyCount / N) * 100).toFixed(2)}%)`)
    console.log(`  Chi-Square (df=2): ${chiSquare.toFixed(4)} (Critical 0.05: 5.991, Critical 0.01: 9.210)`)
    console.log(`  3-Sigma Status: ${within3Sigma ? 'PASS (ALL WITHIN 3-SIGMA)' : 'FAIL'}`)
    console.log(`  CourtOnly Appearance Status: ${courtOnlyCount > 0 ? 'PASS (APPEARED)' : 'FAIL'}`)
  }
}

const summaries = testTarotVariants()
testDevilEffectDistribution()

const allVariantsPassed = summaries.every((s) => s.allPassed)
console.log('\n=================================================================')
console.log(`OVERALL TAROT EMPIRICAL RESULT: ${allVariantsPassed ? '100% PASS' : 'FAIL'}`)
console.log('=================================================================')
