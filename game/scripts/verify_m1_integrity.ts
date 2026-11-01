import fs from 'node:fs'
import path from 'node:path'

interface CharacterData {
  id: string
  name: string
  faculty: string
  major: string
  mbti: string
  totalSks: number
  initialEnergy: number
  initialJoy: number
  initialStress: number
  traitName: string
  finalProjectSpawn: string
  positiveTrait: string
  negativeTrait: string
  description: string
  isComingSoon?: boolean
}

interface TechniqueData {
  id: string
  name: string
  timeRequirement: string
  rarity: string
  understanding: number
  progress: number
  energy: number
  joy: number
  stress: number
  specialEffect: string
  description: string
}

interface LectureSchedule {
  characterId: string
  characterName: string
  course: string
  sks: number
  day: string
  activeCycles: string
  passiveSchedule: string
  phase: string
  sessionType: string
  totalActiveSessions: number
  totalPassiveSessions: number
  impact: string
}

interface TaskData {
  characterId: string
  course: string
  sks: number
  id: string
  name: string
  scale: string
  targetUnderstanding: number
  targetProgress: number
  cycleRangeText: string
  spawnRange: { minCycle: number; maxCycle: number }
  probability: string
  prerequisiteTaskIds?: string[]
  isAiCompatible?: boolean
}

interface ConditionData {
  name: string
  type: string
  description: string
  effect: string
}

const dataDir = path.resolve(import.meta.dirname, '../src/data')

function readJson<T>(filename: string): T {
  const fullPath = path.join(dataDir, filename)
  if (!fs.existsSync(fullPath)) {
    throw new Error(`File not found: ${fullPath}`)
  }
  return JSON.parse(fs.readFileSync(fullPath, 'utf-8'))
}

let failureCount = 0
function assert(condition: boolean, message: string) {
  if (!condition) {
    console.error(`[FAIL] ${message}`)
    failureCount++
  } else {
    // console.log(`[PASS] ${message}`)
  }
}

console.log('=== EMPIRICAL STRESS TEST: MILESTONE 1 DATA LAYER ===\n')

// 1. KARAKTER.JSON
console.log('--- 1. Testing karakter.json ---')
const karakter = readJson<CharacterData[]>('karakter.json')
assert(karakter.length === 12, `karakter.json has 12 entries (found: ${karakter.length})`)

const expectedCharacters: Record<string, { sks: number; energy: number; joy: number; stress: number; name: string }> = {
  'CHR-01': { sks: 20, energy: 9, joy: 6, stress: 0, name: 'Raden' },
  'CHR-02': { sks: 21, energy: 7, joy: 5, stress: 1, name: 'Nirmala' },
  'CHR-03': { sks: 22, energy: 9, joy: 5, stress: 3, name: 'Celyn' },
  'CHR-04': { sks: 24, energy: 10, joy: 4, stress: 1, name: 'Fabian' },
  'CHR-05': { sks: 21, energy: 8, joy: 7, stress: 0, name: 'Divan' },
  'CHR-06': { sks: 23, energy: 8, joy: 5, stress: 2, name: 'Sheva' },
  'CHR-07': { sks: 22, energy: 8, joy: 5, stress: 3, name: 'Bhumi' },
  'CHR-08': { sks: 24, energy: 10, joy: 4, stress: 2, name: 'Mahika' },
  'CHR-09': { sks: 21, energy: 9, joy: 6, stress: 1, name: 'Rendra' },
  'CHR-10': { sks: 24, energy: 9, joy: 4, stress: 2, name: 'Rasheed' },
  'CHR-11': { sks: 23, energy: 8, joy: 5, stress: 3, name: 'Nindya' },
  'CHR-12': { sks: 24, energy: 10, joy: 5, stress: 1, name: 'Pia' },
}

for (const c of karakter) {
  assert(/^CHR-(0[1-9]|1[0-2])$/.test(c.id), `Character ID valid format: ${c.id}`)
  assert(typeof c.name === 'string' && c.name.length > 0, `${c.id} has valid name: "${c.name}"`)
  assert(c.initialEnergy >= 0 && c.initialEnergy <= 10, `${c.id} initialEnergy 0-10: ${c.initialEnergy}`)
  assert(c.initialJoy >= 0 && c.initialJoy <= 10, `${c.id} initialJoy 0-10: ${c.initialJoy}`)
  assert(c.initialStress >= 0 && c.initialStress <= 10, `${c.id} initialStress 0-10: ${c.initialStress}`)
  
  const exp = expectedCharacters[c.id]
  if (exp) {
    assert(c.name === exp.name, `${c.id} name matches spec: "${c.name}" === "${exp.name}"`)
    assert(c.totalSks === exp.sks, `${c.id} (${c.name}) totalSks matches spec: ${c.totalSks} === ${exp.sks}`)
    assert(c.initialEnergy === exp.energy, `${c.id} initialEnergy matches spec: ${c.initialEnergy} === ${exp.energy}`)
    assert(c.initialJoy === exp.joy, `${c.id} initialJoy matches spec: ${c.initialJoy} === ${exp.joy}`)
    assert(c.initialStress === exp.stress, `${c.id} initialStress matches spec: ${c.initialStress} === ${exp.stress}`)
  }
}

// 2. TEKNIK.JSON
console.log('--- 2. Testing teknik.json ---')
const teknik = readJson<TechniqueData[]>('teknik.json')
assert(teknik.length === 38, `teknik.json has 38 cards (found: ${teknik.length})`)

const validTimeReqs = new Set(['Pagi', 'Siang', 'Sore', 'Malam', 'Bebas'])
const validRarities = new Set(['Sangat Rendah', 'Rendah', 'Sedang', 'Tinggi'])
const cardIdSet = new Set<string>()

for (let i = 0; i < teknik.length; i++) {
  const card = teknik[i]
  assert(!cardIdSet.has(card.id), `Card ID is unique: ${card.id}`)
  cardIdSet.add(card.id)

  const expectedId = `TEK_${String(i + 1).padStart(2, '0')}`
  assert(card.id === expectedId, `Card ${i} has canonical ID: ${card.id} === ${expectedId}`)
  assert(validTimeReqs.has(card.timeRequirement), `${card.id} valid timeRequirement: ${card.timeRequirement}`)
  assert(validRarities.has(card.rarity), `${card.id} valid rarity: ${card.rarity}`)
  assert(!isNaN(card.understanding) && typeof card.understanding === 'number', `${card.id} numeric understanding`)
  assert(!isNaN(card.progress) && typeof card.progress === 'number', `${card.id} numeric progress`)
  assert(!isNaN(card.energy) && typeof card.energy === 'number', `${card.id} numeric energy`)
  assert(!isNaN(card.joy) && typeof card.joy === 'number', `${card.id} numeric joy`)
  assert(!isNaN(card.stress) && typeof card.stress === 'number', `${card.id} numeric stress`)
  assert(typeof card.description === 'string' && card.description.length > 0, `${card.id} non-empty description`)
}

// Verify TEK_36, TEK_37, TEK_38 details
const tek36 = teknik.find(t => t.id === 'TEK_36')!
assert(tek36?.name.startsWith('Adapt'), `TEK_36 name starts with Adapt: "${tek36?.name}"`)
assert(tek36?.energy === 0, `TEK_36 energy cost is 0: ${tek36?.energy}`)
assert(tek36?.description.includes('Membumilah'), `TEK_36 description includes flavor: "${tek36?.description}"`)

const tek37 = teknik.find(t => t.id === 'TEK_37')!
assert(tek37?.name.startsWith('Revival'), `TEK_37 name starts with Revival: "${tek37?.name}"`)
assert(tek37?.energy === -1, `TEK_37 energy delta is -1 (costs 1 Energy): ${tek37?.energy}`)
assert(tek37?.stress === -6, `TEK_37 stress delta is -6: ${tek37?.stress}`)
assert(tek37?.joy === -1, `TEK_37 joy delta is -1: ${tek37?.joy}`)

const tek38 = teknik.find(t => t.id === 'TEK_38')!
assert(tek38?.name.startsWith('The Devil Himself'), `TEK_38 name starts with The Devil Himself: "${tek38?.name}"`)
assert(tek38?.energy === 0, `TEK_38 energy cost is 0: ${tek38?.energy}`)
assert(tek38?.description.length > 20, `TEK_38 transparent catalog description present`)

// 3. JADWAL_KULIAH.JSON
console.log('--- 3. Testing jadwal_kuliah.json ---')
const jadwalKuliah = readJson<LectureSchedule[]>('jadwal_kuliah.json')
assert(jadwalKuliah.length === 73, `jadwal_kuliah.json has 73 entries (found: ${jadwalKuliah.length})`)

const coursesByChar: Record<string, LectureSchedule[]> = {}
for (const entry of jadwalKuliah) {
  assert(Boolean(expectedCharacters[entry.characterId]), `jadwal_kuliah characterId valid: ${entry.characterId}`)
  assert(typeof entry.course === 'string' && entry.course.length > 0, `Valid course name: "${entry.course}"`)
  assert(typeof entry.sks === 'number' && entry.sks > 0, `Valid sks for "${entry.course}": ${entry.sks}`)
  assert(['Playable (In-Cycle)', 'Story-Through (Off)', 'Story-Through (Off-Cycle)'].includes(entry.sessionType), `Valid sessionType: "${entry.sessionType}" for "${entry.course}"`)
  
  if (!coursesByChar[entry.characterId]) {
    coursesByChar[entry.characterId] = []
  }
  coursesByChar[entry.characterId].push(entry)
}

// SKS sum verification per character
for (const [charId, expected] of Object.entries(expectedCharacters)) {
  const courses = coursesByChar[charId] || []
  const sksSum = courses.reduce((sum, c) => sum + c.sks, 0)
  assert(sksSum === expected.sks, `${charId} SKS sum matches totalSks: ${sksSum} === ${expected.sks}`)
}

// Specific Pia (CHR-12) test
const piaCourses = coursesByChar['CHR-12'] || []
assert(piaCourses.length === 6, `Pia (CHR-12) has exactly 6 courses (found: ${piaCourses.length})`)
const piaSks = piaCourses.reduce((sum, c) => sum + c.sks, 0)
assert(piaSks === 24, `Pia (CHR-12) SKS sum is exactly 24 (found: ${piaSks})`)
const piaCourseNames = new Set(piaCourses.map(c => c.course))
assert(piaCourseNames.size === 6, `Pia (CHR-12) has 6 unique courses without duplicates`)

// 4. TUGAS_KARAKTER.JSON
console.log('--- 4. Testing tugas_karakter.json ---')
const tugasKarakter = readJson<TaskData[]>('tugas_karakter.json')
assert(tugasKarakter.length === 255, `tugas_karakter.json has 255 tasks (found: ${tugasKarakter.length})`)

const validScales = new Set(['Kecil', 'Sedang', 'Besar', 'Tugas Akhir'])
const validProbabilities = new Set([
  'Pasti', 'Sedang', 'Kecil',
  'Pool TA (Pasti)', 'Pool TA (Sedang)', 'Pool TA (Kecil)',
  'Pasti (Tunggal)'
])
const allTaskIdSet = new Set<string>(tugasKarakter.map(t => t.id))
assert(allTaskIdSet.size === 255, `All 255 task IDs are strictly unique`)

const tasksByChar: Record<string, TaskData[]> = {}
const expectedTaskCounts: Record<string, number> = {
  'CHR-01': 21, 'CHR-02': 21, 'CHR-03': 21, 'CHR-04': 21, 'CHR-05': 21, 'CHR-06': 21,
  'CHR-07': 21, 'CHR-08': 24, 'CHR-09': 21, 'CHR-10': 26, 'CHR-11': 16, 'CHR-12': 21,
}

for (const task of tugasKarakter) {
  assert(Boolean(expectedCharacters[task.characterId]), `${task.id} valid characterId: ${task.characterId}`)
  assert(validScales.has(task.scale), `${task.id} valid scale: ${task.scale}`)
  assert(validProbabilities.has(task.probability), `${task.id} valid probability: "${task.probability}"`)
  assert(task.targetUnderstanding > 0, `${task.id} targetUnderstanding > 0: ${task.targetUnderstanding}`)
  assert(task.targetProgress > 0, `${task.id} targetProgress > 0: ${task.targetProgress}`)
  assert(task.spawnRange.minCycle >= 1 && task.spawnRange.maxCycle <= 16 && task.spawnRange.minCycle <= task.spawnRange.maxCycle, `${task.id} valid spawnRange: [${task.spawnRange.minCycle}, ${task.spawnRange.maxCycle}]`)

  // Foreign Key check: Course exists for this character
  const charCourses = coursesByChar[task.characterId] || []
  const courseMatch = charCourses.find(c => c.course === task.course)
  assert(Boolean(courseMatch), `FK MATCH: ${task.id} course "${task.course}" exists in jadwal_kuliah for ${task.characterId}`)
  if (courseMatch) {
    assert(task.sks === courseMatch.sks, `FK SKS MATCH: ${task.id} task.sks (${task.sks}) === course.sks (${courseMatch.sks})`)
  }

  // Prerequisite Foreign Key check
  if (task.prerequisiteTaskIds && task.prerequisiteTaskIds.length > 0) {
    for (const prereqId of task.prerequisiteTaskIds) {
      assert(allTaskIdSet.has(prereqId), `FK PREREQ: ${task.id} prereq ${prereqId} exists in task dataset`)
      const prereqTask = tugasKarakter.find(t => t.id === prereqId)
      if (prereqTask) {
        assert(prereqTask.characterId === task.characterId, `FK PREREQ SAME CHAR: ${task.id} (${task.characterId}) prereq ${prereqId} belongs to ${prereqTask.characterId}`)
        assert(prereqTask.spawnRange.minCycle <= task.spawnRange.minCycle, `PREREQ TIMING: ${prereqId} minCycle (${prereqTask.spawnRange.minCycle}) <= ${task.id} minCycle (${task.spawnRange.minCycle})`)
      }
    }
  }

  if (!tasksByChar[task.characterId]) tasksByChar[task.characterId] = []
  tasksByChar[task.characterId].push(task)
}

// Task counts per character
for (const [charId, expCount] of Object.entries(expectedTaskCounts)) {
  const actualCount = tasksByChar[charId]?.length || 0
  assert(actualCount === expCount, `${charId} task count matches spec: ${actualCount} === ${expCount}`)
}

// Specific check: Mahika (CHR-08) prerequisites
console.log('--- Checking Mahika (CHR-08) Prerequisites ---')
const tsk0822 = tugasKarakter.find(t => t.id === 'TSK-0822')
assert(JSON.stringify(tsk0822?.prerequisiteTaskIds) === JSON.stringify(['TSK-0821']), `TSK-0822 requires ['TSK-0821']: ${JSON.stringify(tsk0822?.prerequisiteTaskIds)}`)

const tsk0823 = tugasKarakter.find(t => t.id === 'TSK-0823')
assert(JSON.stringify(tsk0823?.prerequisiteTaskIds) === JSON.stringify(['TSK-0806', 'TSK-0808']), `TSK-0823 requires ['TSK-0806', 'TSK-0808']: ${JSON.stringify(tsk0823?.prerequisiteTaskIds)}`)

const tsk0824 = tugasKarakter.find(t => t.id === 'TSK-0824')
assert(JSON.stringify(tsk0824?.prerequisiteTaskIds) === JSON.stringify(['TSK-0812', 'TSK-0820', 'TSK-0822']), `TSK-0824 requires ['TSK-0812', 'TSK-0820', 'TSK-0822']: ${JSON.stringify(tsk0824?.prerequisiteTaskIds)}`)
assert(tsk0824?.probability === 'Pasti (Tunggal)', `TSK-0824 probability is 'Pasti (Tunggal)': "${tsk0824?.probability}"`)

// Specific check: Rasheed (CHR-10) isAiCompatible flags
console.log('--- Checking Rasheed (CHR-10) isAiCompatible Flags ---')
const rasheedTasks = tasksByChar['CHR-10'] || []
assert(rasheedTasks.length === 26, `Rasheed has 26 tasks`)
let aiCompatibleCount = 0
let nonAiCount = 0
for (const t of rasheedTasks) {
  assert(typeof t.isAiCompatible === 'boolean', `${t.id} has boolean isAiCompatible: ${t.isAiCompatible}`)
  if (t.name.includes('[AI]')) {
    assert(t.isAiCompatible === true, `${t.id} [AI] task has isAiCompatible === true`)
    aiCompatibleCount++
  } else if (t.name.includes('[No-AI]')) {
    assert(t.isAiCompatible === false, `${t.id} [No-AI] task has isAiCompatible === false`)
    nonAiCount++
  } else {
    // TA tasks might or might not have tag, check value
    if (t.isAiCompatible) aiCompatibleCount++
    else nonAiCount++
  }
}
assert(aiCompatibleCount === 18, `Rasheed has 18 AI-compatible tasks (found: ${aiCompatibleCount})`)
assert(nonAiCount === 8, `Rasheed has 8 non-AI tasks (found: ${nonAiCount})`)

// Specific check: Nindya (CHR-11) Scale Lock 4 initial tasks
console.log('--- Checking Nindya (CHR-11) Scale Lock Tasks ---')
const nindyaTasks = tasksByChar['CHR-11'] || []
assert(nindyaTasks.length === 16, `Nindya has 16 tasks`)
const nindyaInitial = nindyaTasks.slice(0, 4)
for (const t of nindyaInitial) {
  assert(['TSK-1101', 'TSK-1102', 'TSK-1103', 'TSK-1104'].includes(t.id), `${t.id} is one of 4 initial tasks`)
  assert(t.scale === 'Kecil', `${t.id} is Kecil scale`)
  assert(t.spawnRange.minCycle === 1 && t.spawnRange.maxCycle === 4, `${t.id} cycle range is 1-4`)
}

// 5. KONDISI.JSON
console.log('--- 5. Testing kondisi.json ---')
const kondisi = readJson<ConditionData[]>('kondisi.json')
assert(kondisi.length === 23, `kondisi.json has 23 entries (found: ${kondisi.length})`)
const validCondTypes = new Set(['Buff', 'Debuff', 'Mekanik Khusus'])
for (const c of kondisi) {
  assert(typeof c.name === 'string' && c.name.length > 0, `Condition name non-empty: "${c.name}"`)
  assert(validCondTypes.has(c.type), `Condition "${c.name}" valid type: "${c.type}"`)
  assert(typeof c.description === 'string' && c.description.length > 0, `Condition "${c.name}" has description`)
}

// Check expert condition entries
const condNames = new Set(kondisi.map(c => c.name))
const expectedExpertConditions = [
  'Overwhelmed',
  'Code Blue',
  'Carpe Diem',
  'Judgement',
  'Studio Charrette',
  'Studio Hangover',
  'Drafting Fatigue',
  'Reagen Kimia Aktif',
  'Conscious',
  'Subconscious',
]
for (const ec of expectedExpertConditions) {
  assert(condNames.has(ec), `Expert condition "${ec}" is present in kondisi.json`)
}

// 6. EXPERT CHARACTERS METADATA
console.log('--- 6. Testing expertCharacters.ts metadata ---')
const expertCharsModule = await import('../src/data/expertCharacters.ts')
const expertRoster = expertCharsModule.EXPERT_CHARACTERS
assert(Array.isArray(expertRoster) && expertRoster.length === 6, `EXPERT_CHARACTERS has 6 entries`)
for (const c of expertRoster) {
  assert(c.isComingSoon === false, `Expert character ${c.id} (${c.name}) isComingSoon is false`)
}

console.log(`\n========================================`)
console.log(`TOTAL EMPIRICAL VERIFICATION FAILURES: ${failureCount}`)
console.log(`========================================`)

if (failureCount > 0) {
  process.exit(1)
} else {
  console.log('ALL EMPIRICAL INTEGRITY TESTS PASSED WITH 0 FAILURES!')
}
