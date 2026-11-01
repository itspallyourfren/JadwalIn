// game/scripts/challenge_m2_cross_mechanics.ts
// Empirical Stress Harness for CHR-07..12 Cross-Mechanics & Regression Resistance
import { createRng } from '../src/engine/rng'
import {
  calcPrestressedMentalResilience,
  calcTriageProgressBonus,
  canMahikaClutchSubmit,
  checkCodeBlueTrigger,
  checkDraftingFatigue,
  checkLeChatelierExtinction,
  executeRevival,
  isDraftingFatigued,
  isLeChatelierExtinguished,
  isNindyaScaleLocked,
  calcMahikaRestRecovery,
  resolveChemicalReaction,
  synthesizePiaReagents,
  REACTION_DEFINITIONS,
  ReagentType,
} from '../src/engine/expertMechanics'
import {
  EXCLUSIVE_TECHNIQUE_IDS,
  generateDraftOptions,
  generateStarterDeck,
} from '../src/engine/deck'
import {
  clampCourseUnderstanding,
  getCourseUnderstandingCap,
} from '../src/engine/formula'
import type { CharacterId } from '../src/data/types'

let totalAssertions = 0
let failedAssertions = 0

function assert(condition: boolean, message: string) {
  totalAssertions++
  if (!condition) {
    failedAssertions++
    console.error(`[FAIL] ${message}`)
  }
}

console.log('=================================================================')
console.log('CHALLENGE M2.2 — CROSS-MECHANICS & REGRESSION EMPIRICAL HARNESS')
console.log('=================================================================\n')

// -----------------------------------------------------------------------------
// 1. PIA REAGENTS 10 CHEMICAL REACTIONS & MULTISET ORDER-INVARIANCE
// -----------------------------------------------------------------------------
console.log('>>> [1/4] Stress-Testing Pia Reagents 10 Chemical Reactions...')
const REAGENTS: readonly ReagentType[] = ['H+', 'OH-', 'Cat'] as const

// Catalog validation
const defKeys = Object.keys(REACTION_DEFINITIONS)
assert(defKeys.length === 10, `Expected exactly 10 reaction definitions, got ${defKeys.length}`)
const uniqueNames = new Set(Object.values(REACTION_DEFINITIONS).map((r) => r.name))
assert(uniqueNames.size === 10, `Expected 10 unique reaction names, got ${uniqueNames.size}`)

// Permutations generator
const getPermutations = <T>(arr: T[]): T[][] => {
  if (arr.length <= 1) return [arr]
  const result: T[][] = []
  for (let i = 0; i < arr.length; i++) {
    const current = arr[i]
    const remaining = [...arr.slice(0, i), ...arr.slice(i + 1)]
    for (const p of getPermutations(remaining)) {
      result.push([current, ...p])
    }
  }
  return result
}

// Generate all 27 3-tuples
const allTuples: [ReagentType, ReagentType, ReagentType][] = []
for (const r1 of REAGENTS) {
  for (const r2 of REAGENTS) {
    for (const r3 of REAGENTS) {
      allTuples.push([r1, r2, r3])
    }
  }
}
assert(allTuples.length === 27, `Expected 27 possible 3-tuples, got ${allTuples.length}`)

const multisetMap = new Map<string, string>()

for (const tuple of allTuples) {
  const result = synthesizePiaReagents(tuple)
  const aliasResult = resolveChemicalReaction(tuple)
  assert(result.key === aliasResult.key, `Alias mismatch for tuple ${tuple.join(',')}`)
  assert(result.name === aliasResult.name, `Alias name mismatch for tuple ${tuple.join(',')}`)

  // Canonical multiset key = sorted tuple
  const canonicalKey = [...tuple].sort().join(',')
  if (!multisetMap.has(canonicalKey)) {
    multisetMap.set(canonicalKey, result.key)
  } else {
    assert(
      multisetMap.get(canonicalKey) === result.key,
      `Multiset order-invariance violation for ${tuple.join(',')}: expected ${multisetMap.get(canonicalKey)}, got ${result.key}`
    )
  }

  // All permutations must yield the exact same result
  const perms = getPermutations(tuple)
  for (const perm of perms) {
    const pRes = synthesizePiaReagents(perm as [ReagentType, ReagentType, ReagentType])
    assert(
      pRes.key === result.key,
      `Permutation ${perm.join(',')} did not match base ${tuple.join(',')}`
    )
  }
}

assert(multisetMap.size === 10, `Expected exactly 10 unique canonical multisets, got ${multisetMap.size}`)

// Le Chatelier Extinction Stress Test
assert(!isLeChatelierExtinguished(0), 'Stress 0 should not extinguish Le Chatelier')
assert(!isLeChatelierExtinguished(7), 'Stress 7 should not extinguish Le Chatelier')
assert(!isLeChatelierExtinguished(7.99), 'Stress 7.99 should not extinguish Le Chatelier')
assert(isLeChatelierExtinguished(8), 'Stress 8 must extinguish Le Chatelier')
assert(isLeChatelierExtinguished(8.01), 'Stress 8.01 must extinguish Le Chatelier')
assert(isLeChatelierExtinguished(10), 'Stress 10 must extinguish Le Chatelier')
assert(isLeChatelierExtinguished(15), 'Stress 15 must extinguish Le Chatelier')
assert(checkLeChatelierExtinction(8) === isLeChatelierExtinguished(8), 'checkLeChatelierExtinction alias match')

console.log('✓ Pia Reagents: All 27 permutations, 10 unique multisets, and extinction boundaries passed.\n')

// -----------------------------------------------------------------------------
// 2. MAHIKA TRIAGE BOUNDARIES, CODE BLUE TRIGGER (5 STACKS), & REVIVAL RESET
// -----------------------------------------------------------------------------
console.log('>>> [2/4] Stress-Testing Mahika Triage, Code Blue & Revival...')

// Lifespan 0 and negative fallback
assert(calcTriageProgressBonus(5, 0) === 0.15, 'Lifespan 0 should fallback to 0.15')
assert(calcTriageProgressBonus(5, -5) === 0.15, 'Lifespan -5 should fallback to 0.15')

// Test across various lifespans (10 to 60)
for (let total = 6; total <= 60; total += 6) {
  // 1st third: remaining > 2/3 total
  const remaining1 = Math.floor(total * 0.9)
  assert(
    calcTriageProgressBonus(remaining1, total) === 0.15,
    `Triage 1st third failed at ${remaining1}/${total}`
  )

  // Exactly at 2/3 total: (remaining / total == 2/3) -> strictly NOT > 2/3, so enters 2nd third (+30%)
  const twoThirds = Math.round((2 / 3) * total)
  // If twoThirds / total is exactly 2/3, ratio > 2/3 is false, so it should be 0.30
  if (Math.abs(twoThirds / total - 2 / 3) < 1e-9) {
    assert(
      calcTriageProgressBonus(twoThirds, total) === 0.30,
      `Triage 2/3 exact boundary failed at ${twoThirds}/${total}`
    )
  }

  // 2nd third: between 1/3 and 2/3
  const mid = Math.round(total * 0.5)
  assert(
    calcTriageProgressBonus(mid, total) === 0.30,
    `Triage 2nd third failed at ${mid}/${total}`
  )

  // Exactly at 1/3 total: (remaining / total == 1/3) -> strictly NOT > 1/3, so enters 3rd third (+45%)
  const oneThird = Math.round((1 / 3) * total)
  if (Math.abs(oneThird / total - 1 / 3) < 1e-9) {
    assert(
      calcTriageProgressBonus(oneThird, total) === 0.45,
      `Triage 1/3 exact boundary failed at ${oneThird}/${total}`
    )
  }

  // 3rd third: remaining <= 1/3 total
  const remaining3 = Math.floor(total * 0.2)
  assert(
    calcTriageProgressBonus(remaining3, total) === 0.45,
    `Triage 3rd third failed at ${remaining3}/${total}`
  )

  // 0 remaining (final turn)
  assert(
    calcTriageProgressBonus(0, total) === 0.45,
    `Triage 0 remaining failed at 0/${total}`
  )
}

// Clutch Submit is strictly prohibited
assert(canMahikaClutchSubmit() === false, 'Mahika clutch submit must be false')

// Code Blue Trigger at exactly 5 stacks
for (let s = -2; s <= 10; s++) {
  const isCodeBlue = checkCodeBlueTrigger(s)
  if (s < 5) {
    assert(!isCodeBlue, `Critical stack ${s} should NOT trigger Code Blue`)
  } else {
    assert(isCodeBlue, `Critical stack ${s} MUST trigger Code Blue`)
  }
}

// Rest recovery degradation across stacks
const rest0 = calcMahikaRestRecovery(10, 4, 0)
assert(rest0.energy === 15 && rest0.joy === 4 && !rest0.isSpacedOut, 'Stack 0: +50% energy bonus')

const rest1 = calcMahikaRestRecovery(10, 4, 1)
assert(rest1.energy === 8 && rest1.joy === 3 && !rest1.isSpacedOut, 'Stack 1: -20% recovery')

const rest2 = calcMahikaRestRecovery(10, 4, 2)
assert(rest2.energy === 6 && rest2.joy === 2 && !rest2.isSpacedOut, 'Stack 2: -40% recovery')

const rest3 = calcMahikaRestRecovery(10, 4, 3)
assert(rest3.energy === 4 && rest3.joy === 2 && !rest3.isSpacedOut, 'Stack 3: -60% recovery')

const rest4 = calcMahikaRestRecovery(10, 4, 4)
assert(rest4.energy === 2 && rest4.joy === 1 && !rest4.isSpacedOut, 'Stack 4: -80% recovery')

const rest5 = calcMahikaRestRecovery(10, 4, 5)
assert(rest5.energy === 0 && rest5.joy === 0 && rest5.isSpacedOut, 'Stack 5: 0 recovery + isSpacedOut true')

const rest6 = calcMahikaRestRecovery(10, 4, 6)
assert(rest6.energy === 0 && rest6.joy === 0 && rest6.isSpacedOut, 'Stack 6: 0 recovery + isSpacedOut true')

// Revival reset state transitions
const revA = executeRevival(10, 1)
assert(revA.newStress === 4, `Revival Stress (10 - 6): expected 4, got ${revA.newStress}`)
assert(revA.newJoy === 0, `Revival Joy (1 - 1): expected 0, got ${revA.newJoy}`)
assert(revA.newEnergy === 0, `Revival Energy: expected 0, got ${revA.newEnergy}`)
assert(revA.criticalStacks === 0, `Revival Critical Stacks: expected 0, got ${revA.criticalStacks}`)
assert(revA.exitCodeBlue === true, 'Revival must set exitCodeBlue true')

const revB = executeRevival(16, 5)
assert(revB.newStress === 10, `Revival Over-cap Stress (16 - 6): expected 10, got ${revB.newStress}`)
assert(revB.newJoy === 4, `Revival Joy (5 - 1): expected 4, got ${revB.newJoy}`)

const revC = executeRevival(4, 0)
assert(revC.newStress === 0, `Revival Clamped Stress max(0, 4 - 6): expected 0, got ${revC.newStress}`)
assert(revC.newJoy === 0, `Revival Clamped Joy max(0, 0 - 1): expected 0, got ${revC.newJoy}`)

console.log('✓ Mahika: Triage boundaries, Code Blue 5-stack gate, and Revival state resets passed.\n')

// -----------------------------------------------------------------------------
// 3. NINDYA SCALE LOCK & PRESTRESSED RESILIENCE
// -----------------------------------------------------------------------------
console.log('>>> [3/4] Stress-Testing Nindya Scale Lock & Prestressed Resilience...')

// Power set of 4 small tasks: only the full set of 4 should unlock
const smallTasks = ['TSK-1101', 'TSK-1102', 'TSK-1103', 'TSK-1104']
for (let mask = 0; mask < 15; mask++) {
  const subset: string[] = []
  for (let b = 0; b < 4; b++) {
    if ((mask & (1 << b)) !== 0) subset.push(smallTasks[b])
  }
  assert(
    isNindyaScaleLocked(subset) === true,
    `Subset [${subset.join(',')}] must be locked!`
  )
}
assert(isNindyaScaleLocked(smallTasks) === false, 'Full set of 4 small tasks must UNLOCK!')
assert(isNindyaScaleLocked([...smallTasks, 'TSK-1105']) === false, 'Full set + extra must UNLOCK!')

// Object-based checking
const objTasks = smallTasks.map((id) => ({ id, isCompleted: true, status: 'COMPLETED' }))
assert(isNindyaScaleLocked(objTasks) === false, 'All completed objects must UNLOCK!')

for (let i = 0; i < 4; i++) {
  const partial = objTasks.map((t, idx) => ({ ...t, isCompleted: idx !== i, status: idx !== i ? 'COMPLETED' : 'ACTIVE' }))
  assert(isNindyaScaleLocked(partial) === true, `Missing object index ${i} must remain LOCKED!`)
}

// Prestressed Resilience Tier Boundaries
const b0 = calcPrestressedMentalResilience(0)
assert(b0.progressMultiplier === 1.0 && b0.costDiscount === 0, 'Burden 0: 1.0x, 0 discount')

const b3_99 = calcPrestressedMentalResilience(3.99)
assert(b3_99.progressMultiplier === 1.0 && b3_99.costDiscount === 0, 'Burden 3.99: 1.0x, 0 discount')

const b4_0 = calcPrestressedMentalResilience(4.0)
assert(b4_0.progressMultiplier === 1.25 && b4_0.costDiscount === 0, 'Burden 4.0: 1.25x, 0 discount')

const b5_99 = calcPrestressedMentalResilience(5.99)
assert(b5_99.progressMultiplier === 1.25 && b5_99.costDiscount === 0, 'Burden 5.99: 1.25x, 0 discount')

const b6_0 = calcPrestressedMentalResilience(6.0)
assert(b6_0.progressMultiplier === 1.50 && b6_0.costDiscount === 1, 'Burden 6.0: 1.50x, 1 discount')

const b10 = calcPrestressedMentalResilience(10.0)
assert(b10.progressMultiplier === 1.50 && b10.costDiscount === 1, 'Burden 10.0: 1.50x, 1 discount')

// Drafting fatigue
assert(!isDraftingFatigued(7, 6), 'Stress 7, Burden 6: no fatigue')
assert(!isDraftingFatigued(8, 5.9), 'Stress 8, Burden 5.9: no fatigue')
assert(isDraftingFatigued(8, 6.0), 'Stress 8, Burden 6.0: FATIGUE!')
assert(isDraftingFatigued(10, 8), 'Stress 10, Burden 8: FATIGUE!')

console.log('✓ Nindya: Scale lock gate, Prestressed boundaries, and Drafting Fatigue passed.\n')

// -----------------------------------------------------------------------------
// 4. RENDRA STARTER DECK & 200 UNDERSTANDING CAP
// -----------------------------------------------------------------------------
console.log('>>> [4/4] Stress-Testing Rendra Starter Deck & 200 Understanding Cap...')

// Run 1000 starter deck draws across different seeds
for (let seed = 1; seed <= 1000; seed++) {
  const rng = createRng(seed * 31 + 7)
  const deck = generateStarterDeck('CHR-09', rng)
  assert(deck.length === 6, `Seed ${seed}: Deck length must be 6, got ${deck.length}`)

  const devilCards = deck.filter((c) => c === 'TEK_38')
  assert(devilCards.length === 1, `Seed ${seed}: Must contain exactly 1 TEK_38, got ${devilCards.length}`)

  const otherCards = deck.filter((c) => c !== 'TEK_38')
  assert(otherCards.length === 5, `Seed ${seed}: Must contain exactly 5 common cards`)

  for (const card of otherCards) {
    assert(
      !EXCLUSIVE_TECHNIQUE_IDS.includes(card),
      `Seed ${seed}: Common card ${card} was in exclusive list!`
    )
  }
}

// Check other characters for regression:
// Fabian (CHR-04) gets 8 cards (7 common + TEK_23)
const fabianDeck = generateStarterDeck('CHR-04', createRng(42))
assert(fabianDeck.length === 8, `Fabian deck length must be 8, got ${fabianDeck.length}`)
assert(fabianDeck.includes('TEK_23'), 'Fabian deck must include TEK_23')

// Standard characters get 7 common cards
const standardDeck = generateStarterDeck('CHR-01', createRng(42))
assert(standardDeck.length === 7, `Standard deck length must be 7, got ${standardDeck.length}`)
for (const c of standardDeck) {
  assert(!EXCLUSIVE_TECHNIQUE_IDS.includes(c), `Standard deck contains exclusive card ${c}`)
}

// 200 Understanding Cap
assert(getCourseUnderstandingCap('CHR-09') === 200, 'Rendra cap must be 200')
const nonRendraChars: (CharacterId | string)[] = [
  'CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06',
  'CHR-07', 'CHR-08', 'CHR-10', 'CHR-11', 'CHR-12',
]
for (const cid of nonRendraChars) {
  assert(
    getCourseUnderstandingCap(cid) === 120,
    `Character ${cid} cap must be 120, got ${getCourseUnderstandingCap(cid)}`
  )
}

// Clamp verification
assert(clampCourseUnderstanding(180, 'CHR-09') === 180, 'Rendra 180 -> 180')
assert(clampCourseUnderstanding(200, 'CHR-09') === 200, 'Rendra 200 -> 200')
assert(clampCourseUnderstanding(250, 'CHR-09') === 200, 'Rendra 250 -> 200')
assert(clampCourseUnderstanding(-5, 'CHR-09') === 0, 'Rendra -5 -> 0')

assert(clampCourseUnderstanding(120, 'CHR-07') === 120, 'Bhumi 120 -> 120')
assert(clampCourseUnderstanding(150, 'CHR-07') === 120, 'Bhumi 150 -> 120')
assert(clampCourseUnderstanding(200, 'CHR-07') === 120, 'Bhumi 200 -> 120')

console.log('✓ Rendra: 1,000 deck seeds verified, 200 Understanding cap & clamping verified.\n')

// -----------------------------------------------------------------------------
// SUMMARY
// -----------------------------------------------------------------------------
console.log('=================================================================')
console.log(`TOTAL ASSERTIONS: ${totalAssertions}`)
console.log(`FAILED ASSERTIONS: ${failedAssertions}`)
console.log('=================================================================')

if (failedAssertions > 0) {
  process.exit(1)
} else {
  console.log('VERDICT: 100% EMPIRICAL STRESS CHECKS PASSED!')
  process.exit(0)
}
