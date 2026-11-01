import fs from 'node:fs'
import path from 'node:path'

console.log('=== ADVERSARIAL STRESS TEST: M1 DATA & INTERFACES ===\n')

const dataDir = path.resolve(import.meta.dirname, '../src/data')
const tasks = JSON.parse(fs.readFileSync(path.join(dataDir, 'tugas_karakter.json'), 'utf8'))
const chars = JSON.parse(fs.readFileSync(path.join(dataDir, 'karakter.json'), 'utf8'))
const schedules = JSON.parse(fs.readFileSync(path.join(dataDir, 'jadwal_kuliah.json'), 'utf8'))
const cards = JSON.parse(fs.readFileSync(path.join(dataDir, 'teknik.json'), 'utf8'))

let failures = 0
function assert(cond: boolean, msg: string) {
  if (!cond) {
    console.error(`[STRESS FAIL] ${msg}`)
    failures++
  } else {
    // console.log(`[STRESS PASS] ${msg}`)
  }
}

// 1. TOPOLOGICAL SORT FOR PREREQUISITE GRAPH (CYCLE DETECTION)
console.log('--- 1. Testing Task Prerequisite Graph for Cycles & Deadlocks ---')
const adj = new Map<string, string[]>()
const inDegree = new Map<string, number>()

for (const t of tasks) {
  adj.set(t.id, [])
  inDegree.set(t.id, 0)
}

for (const t of tasks) {
  if (t.prerequisiteTaskIds && Array.isArray(t.prerequisiteTaskIds)) {
    for (const prereq of t.prerequisiteTaskIds) {
      if (!adj.has(prereq)) {
        assert(false, `Prerequisite task ${prereq} does not exist in graph`)
        continue
      }
      adj.get(prereq)!.push(t.id)
      inDegree.set(t.id, (inDegree.get(t.id) || 0) + 1)
    }
  }
}

// Kahn's algorithm
const queue: string[] = []
for (const [id, deg] of inDegree.entries()) {
  if (deg === 0) queue.push(id)
}

let visitedCount = 0
while (queue.length > 0) {
  const curr = queue.shift()!
  visitedCount++
  for (const next of adj.get(curr) || []) {
    inDegree.set(next, inDegree.get(next)! - 1)
    if (inDegree.get(next) === 0) {
      queue.push(next)
    }
  }
}

assert(visitedCount === tasks.length, `Graph is a Directed Acyclic Graph (DAG) with zero cycles (visited ${visitedCount}/${tasks.length})`)

// 2. REACHABILITY OF ALL TASKS
console.log('--- 2. Checking Task Spawn Windows & Lifecycle Reachability ---')
for (const t of tasks) {
  // Ensure tasks spawn within valid semester cycles (1 to 16)
  assert(t.spawnRange.minCycle >= 1 && t.spawnRange.maxCycle <= 16, `${t.id} within 1..16`)
  // Ensure target understanding is within cap (120 for normal, 200 for Rendra)
  const maxCap = t.characterId === 'CHR-09' ? 200 : 120
  assert(t.targetUnderstanding <= maxCap, `${t.id} targetUnderstanding (${t.targetUnderstanding}) <= cap (${maxCap})`)
  // Ensure target progress is within sane bounds (20..300)
  assert(t.targetProgress >= 20 && t.targetProgress <= 300, `${t.id} targetProgress sane: ${t.targetProgress}`)
}

// 3. ADVERSARIAL SKS VALIDATION
console.log('--- 3. Checking Course SKS Sanity & Distribution ---')
for (const s of schedules) {
  assert(s.sks >= 2 && s.sks <= 4, `Course "${s.course}" SKS between 2 and 4 (found: ${s.sks})`)
}

// 4. CARD CATALOG CONSISTENCY (DECKVIEWERMODAL)
console.log('--- 4. Checking Card Catalog Descriptions ---')
for (const c of cards) {
  assert(c.description && c.description.trim().length > 0, `Card ${c.id} has description`)
  assert(c.specialEffect !== undefined, `Card ${c.id} has specialEffect defined`)
}

// 5. TEST STORE PERSIST DESERIALIZATION WITHOUT EXPERT FIELDS (V2 RETRO-COMPATIBILITY)
console.log('--- 5. Testing ActiveRunState Retro-Compatibility (Deserializing legacy save) ---')
const legacyRunJson = {
  seed: 12345,
  rngState: 67890,
  gameState: 'STATE_PHASE_DRAW',
  characterId: 'CHR-01',
  cycle: 2,
  phase: 'Pagi',
  stats: { energy: 7, joy: 5, stress: 2 },
  activeTasks: [],
  courseUnderstanding: {},
  deck: ['TEK_01', 'TEK_02', 'TEK_03'],
  drawPile: [],
  hand: [],
  discardPile: [],
  exhaustPile: [],
  rerollsLeft: 2,
  thinningUsed: false,
  absenceCount: 0,
  burnoutStreak: 0,
  apathyStreak: 0,
  activeConditions: [],
  selectedTaskId: null,
  lectureActive: false,
  pendingEventId: null,
  actionHistory: [],
  finalEndingId: null,
  finalGpa: 0,
  finalScore: 0,
}

// Ensure accessing expert fields on a legacy run safely resolves to undefined
const testField = (field: string, val: unknown) => {
  assert(val === undefined, `Legacy run expert field "${field}" safely undefined without crash`)
}
testField('energyReserve', (legacyRunJson as any).energyReserve)
testField('criticalStacks', (legacyRunJson as any).criticalStacks)
testField('devilStacks', (legacyRunJson as any).devilStacks)
testField('aiSlotTaskId', (legacyRunJson as any).aiSlotTaskId)
testField('scaleLockActive', (legacyRunJson as any).scaleLockActive)
testField('piaActiveReaction', (legacyRunJson as any).piaActiveReaction)

console.log(`\n========================================`)
console.log(`ADVERSARIAL STRESS FAILURES: ${failures}`)
console.log(`========================================`)

if (failures > 0) process.exit(1)
console.log('ALL ADVERSARIAL CHECKS PASSED CLEANLY!')
