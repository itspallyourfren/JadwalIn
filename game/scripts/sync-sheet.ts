import fs from 'node:fs'
import path from 'node:path'

function parseVal(v: unknown): number {
  if (typeof v === 'number') return v
  if (!v || typeof v !== 'string') return 0
  const clean = v.replace(/Plus\s*/gi, '').replace(/Minus\s*/gi, '-').replace(',', '.').trim()
  const n = parseFloat(clean)
  return isNaN(n) ? 0 : n
}

function parseCycleRange(rangeStr: string): { minCycle: number; maxCycle: number } {
  const matches = rangeStr?.match(/(\d+)\s*-\s*(\d+)/)
  if (matches) {
    return { minCycle: parseInt(matches[1], 10), maxCycle: parseInt(matches[2], 10) }
  }
  return { minCycle: 1, maxCycle: 13 }
}

const dumpPath = path.resolve(import.meta.dirname, '../../sheet_dump.json')
const outDir = path.resolve(import.meta.dirname, '../src/data')
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true })

const raw = JSON.parse(fs.readFileSync(dumpPath, 'utf-8'))

// 1. Teknik (TEK_01 .. TEK_24)
const teknik = raw.Teknik.slice(2).map((r: string[]) => ({
  id: r[0],
  name: r[1],
  timeRequirement: r[2],
  rarity: r[3],
  understanding: parseVal(r[4]),
  progress: parseVal(r[5]),
  energy: parseVal(r[6]),
  joy: parseVal(r[7]),
  stress: parseVal(r[8]),
  specialEffect: r[9] || '',
  description: r[10] || '',
}))

// 2. Istirahat (IST_01 .. IST_12)
const istirahat = raw.Istirahat.slice(2).map((r: string[]) => ({
  id: r[0],
  name: r[1],
  rarity: r[2],
  understanding: parseVal(r[3]),
  energy: parseVal(r[4]),
  joy: parseVal(r[5]),
  stress: parseVal(r[6]),
  specialEffect: r[7] || '',
  description: r[8] || '',
}))

// 3. Karakter (CHR-01 .. CHR-06)
const karakter = raw.Karakter.slice(1).map((r: string[]) => ({
  id: r[0],
  name: r[1],
  faculty: r[2],
  major: r[3],
  mbti: r[4],
  totalSks: Number(r[5]),
  initialEnergy: Number(r[6]),
  initialJoy: Number(r[7]),
  initialStress: Number(r[8]),
  traitName: r[9],
  finalProjectSpawn: r[10],
  positiveTrait: r[11],
  negativeTrait: r[12],
  description: r[13],
}))

// 4. Tugas Karakter (126 Tugas)
const tugasKarakter = raw.Tugas_Karakter.slice(1).map((r: (string | number)[]) => {
  const cycleRangeText = String(r[8] || '')
  return {
    characterId: r[0],
    course: r[1],
    sks: Number(r[2]),
    id: r[3],
    name: r[4],
    scale: r[5],
    targetUnderstanding: Number(r[6]),
    targetProgress: Number(r[7]),
    cycleRangeText,
    spawnRange: parseCycleRange(cycleRangeText),
    probability: r[9],
  }
})

// 5. Jadwal Kuliah
const jadwalKuliah = raw.Jadwal_Kuliah.slice(1).map((r: string[]) => ({
  characterId: r[0],
  characterName: r[1],
  course: r[2],
  sks: Number(r[3]),
  day: r[4],
  activeCycles: r[5],
  passiveSchedule: r[6],
  phase: r[7],
  sessionType: r[8],
  totalActiveSessions: Number(r[9]),
  totalPassiveSessions: Number(r[10]),
  impact: r[11],
}))

// 6. Event Kampus (EVT_01 .. EVT_12)
const eventKampus = raw.Event_Kampus.slice(2).map((r: (string | number)[]) => ({
  id: r[1],
  title: r[2],
  chapter: r[3],
  waktuPemicu: r[4],
  rarity: r[5],
  narrative: r[6],
  choiceA: {
    label: r[7],
    thought: String(r[8] || ''),
    text: r[7],
    energy: parseVal(r[9]),
    joy: parseVal(r[10]),
    stress: parseVal(r[11]),
    understanding: parseVal(r[12]),
    progress: parseVal(r[13]),
    targetScope: r[14],
    specialStatus: r[15] || 'Tidak Ada',
  },
  choiceB: {
    label: r[16],
    thought: String(r[17] || ''),
    text: r[16],
    energy: parseVal(r[18]),
    joy: parseVal(r[19]),
    stress: parseVal(r[20]),
    understanding: parseVal(r[21]),
    progress: parseVal(r[22]),
    targetScope: r[23],
    specialStatus: r[24] || 'Tidak Ada',
  },
  description: r[2] || '',
}))

// 7. Ending (END_01 .. END_10)
const ending = raw.Ending.slice(2, 12).map((r: string[]) => ({
  id: r[0],
  title: r[1],
  category: r[2],
  finalProjectReq: r[3],
  gpaReq: r[4],
  joyReq: r[5],
  stressReq: r[6],
  specialReq: r[7],
  tierRank: r[8],
  epilogue: r[9],
  reflection: r[10],
}))

// 8. Kondisi
const kondisi = raw.Kondisi.slice(1).map((r: string[]) => ({
  name: r[0],
  type: r[1],
  description: r[2],
  effect: r[3],
}))

// 9. Skala Tugas
const skalaTugas = {
  scales: [
    { scale: 'Kecil', baseProgress: 30, mentalBurden: 1, lifespanBabak: 12 },
    { scale: 'Sedang', baseProgress: 50, mentalBurden: 2, lifespanBabak: 16 },
    { scale: 'Besar', baseProgress: 75, mentalBurden: 3, lifespanBabak: 24 },
    { scale: 'Tugas Akhir', baseProgress: 100, mentalBurden: 4, lifespanBabak: 64 },
  ],
  gradeRolls: [
    { range: [0, 10], category: 'Sangat Kurang (Gagal)', weights: { E: 1.0 } },
    { range: [11, 25], category: 'Kurang / Dasar', weights: { D: 0.5, 'C-': 0.35, C: 0.15 } },
    { range: [26, 55], category: 'Cukup / Standar', weights: { C: 0.3, 'C+': 0.25, 'B-': 0.2, B: 0.15, 'B+': 0.1 } },
    { range: [56, 85], category: 'Baik / Kompeten', weights: { 'B-': 0.15, B: 0.25, 'B+': 0.3, 'A-': 0.2, A: 0.1 } },
    { range: [86, 100], category: 'Sangat Baik / Unggul', weights: { 'B+': 0.2, 'A-': 0.45, A: 0.35 } },
    { range: [101, 120], category: 'Mastery / Sempurna', weights: { 'A-': 0.25, A: 0.75 } },
  ],
}

fs.writeFileSync(path.join(outDir, 'teknik.json'), JSON.stringify(teknik, null, 2))
fs.writeFileSync(path.join(outDir, 'istirahat.json'), JSON.stringify(istirahat, null, 2))
fs.writeFileSync(path.join(outDir, 'karakter.json'), JSON.stringify(karakter, null, 2))
fs.writeFileSync(path.join(outDir, 'tugas_karakter.json'), JSON.stringify(tugasKarakter, null, 2))
fs.writeFileSync(path.join(outDir, 'jadwal_kuliah.json'), JSON.stringify(jadwalKuliah, null, 2))
fs.writeFileSync(path.join(outDir, 'event_kampus.json'), JSON.stringify(eventKampus, null, 2))
fs.writeFileSync(path.join(outDir, 'ending.json'), JSON.stringify(ending, null, 2))
fs.writeFileSync(path.join(outDir, 'kondisi.json'), JSON.stringify(kondisi, null, 2))
fs.writeFileSync(path.join(outDir, 'skala_tugas.json'), JSON.stringify(skalaTugas, null, 2))

console.log('✓ Sheet data successfully synced to src/data/*.json')
