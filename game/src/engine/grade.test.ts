import { describe, expect, it } from 'vitest'
import type { TaskRunState } from '../data/types'
import { calcFinalScore, calcGpa, calcPartialGrade, rollGrade } from './grade'
import { createRng } from './rng'

describe('grade engine', () => {
  it('rollGrade returns E for very low understanding (0-10)', () => {
    const rng = createRng(1)
    const grade = rollGrade(5, false, 5, 2, rng)
    expect(grade).toBe('E')
  })

  it('rollGrade returns A or A- for mastery understanding (101-120)', () => {
    const rng = createRng(42)
    for (let i = 0; i < 20; i++) {
      const grade = rollGrade(110, false, 5, 2, rng)
      expect(['A', 'A-']).toContain(grade)
    }
  })

  it('rollGrade applies clutch submit penalty (-1 tier / 2 steps)', () => {
    // If rng gives A (index 0) from 110 understanding, clutch downgrades to B+ (index 2)
    const mockRng = () => 0.99 // sample A, no stress penalty
    const gradeNormal = rollGrade(110, false, 5, 2, mockRng)
    const gradeClutch = rollGrade(110, true, 5, 2, mockRng)
    expect(gradeNormal).toBe('A')
    expect(gradeClutch).toBe('B+')
  })

  it('calcGpa computes weighted average by course SKS', () => {
    const tasks: Partial<TaskRunState>[] = [
      { course: 'Algoritma', status: 'COMPLETED', finalGrade: 'A' },  // 4.0 * 3 = 12.0
      { course: 'Basis Data', status: 'COMPLETED', finalGrade: 'B+' }, // 3.3 * 3 = 9.9
      { course: 'Pancasila', status: 'EXPIRED', finalGrade: undefined }, // 0.0 * 2 = 0.0
    ]
    const sksMap = { 'Algoritma': 3, 'Basis Data': 3, 'Pancasila': 2 }
    // Total weighted: 21.9 / 8 = 2.7375 -> 2.74
    const gpa = calcGpa(tasks as TaskRunState[], sksMap)
    expect(gpa).toBe(2.74)
  })

  it('calcFinalScore applies victory bonus and crisis penalties', () => {
    const tasks: Partial<TaskRunState>[] = [
      { status: 'COMPLETED', progress: 100 },
      { status: 'COMPLETED', progress: 80 },
    ]
    const scoreVictory = calcFinalScore(
      3.5,
      tasks as TaskRunState[],
      { 'Matkul A': 50 },
      8, // joy
      2, // stress
      1, // remaining cycle
      false, // not clutch
      true // victory
    )
    expect(scoreVictory).toBeGreaterThan(0)
  })

  it('calcGpa correctly evaluates multiple chunked tasks in the same course without multiplying SKS', () => {
    const tasks: Partial<TaskRunState>[] = [
      { course: 'Algoritma', status: 'COMPLETED', finalGrade: 'A' }, // 4.0
      { course: 'Algoritma', status: 'COMPLETED', finalGrade: 'B' }, // 3.0
      // Algoritma avg pts: (4.0 + 3.0) / 2 = 3.5. Course SKS: 4 -> weighted: 14.0
      { course: 'Basis Data', status: 'COMPLETED', finalGrade: 'A' }, // 4.0 * 2 = 8.0
    ]
    const sksMap = { 'Algoritma': 4, 'Basis Data': 2 }
    // Total SKS: 6. Total weighted: 22.0 / 6 = 3.666... -> 3.67
    const gpa = calcGpa(tasks as TaskRunState[], sksMap)
    expect(gpa).toBe(3.67)
  })

  it('calcGpa factors in lecture courseUnderstanding to prevent unfair 0.0 collapse on attended courses with expired tasks', () => {
    const tasks: Partial<TaskRunState>[] = [
      { course: 'Algoritma', status: 'COMPLETED', finalGrade: 'A' },
      { course: 'Basis Data', status: 'COMPLETED', finalGrade: 'A' },
      { course: 'Riset', status: 'COMPLETED', finalGrade: 'A' },
      { course: 'PR Krisis', status: 'COMPLETED', finalGrade: 'C+' },
      { course: 'Etika Pers', status: 'EXPIRED', finalGrade: undefined },
      { course: 'Hukum', status: 'EXPIRED', finalGrade: undefined },
    ]
    const sksMap = {
      'Algoritma': 3,
      'Basis Data': 3,
      'Riset': 4,
      'PR Krisis': 3,
      'Etika Pers': 3,
      'Hukum': 3,
    }
    const understandingMap = {
      'Algoritma': 85,
      'Basis Data': 75,
      'Riset': 90,
      'PR Krisis': 50,
      'Etika Pers': 45,
      'Hukum': 40,
    }
    const gpa = calcGpa(tasks as TaskRunState[], sksMap, understandingMap)
    expect(gpa).toBeGreaterThanOrEqual(3.0)
  })

  describe('calcPartialGrade (toleransi tugas tidak tuntas / gagal)', () => {
    it('returns E if progress is < 20% even if understanding is high', () => {
      // "E tuh berarti emang ga diapa apain atau cuman dikit banget. tapi ini fokus utama liat di progres ya"
      expect(calcPartialGrade(0, 100, 100, 100)).toBe('E')
      expect(calcPartialGrade(15, 100, 100, 100)).toBe('E')
      expect(calcPartialGrade(19, 100, 50, 50)).toBe('E')
    })

    it('returns D for progress around 20% - 49%', () => {
      expect(calcPartialGrade(25, 100, 10, 50)).toBe('D')
      expect(calcPartialGrade(40, 100, 30, 50)).toBe('D')
    })

    it('returns C- for progress around 50% - 74%', () => {
      expect(calcPartialGrade(55, 100, 40, 50)).toBe('C-')
      expect(calcPartialGrade(70, 100, 50, 50)).toBe('C-')
    })

    it('returns C for high progress (>= 75%) and caps at C', () => {
      // "cuman nilai max dari mekanik sistem ini cuman hingga nilai C aja"
      expect(calcPartialGrade(80, 100, 60, 50)).toBe('C')
      expect(calcPartialGrade(95, 100, 100, 100)).toBe('C')
      expect(calcPartialGrade(100, 100, 100, 100)).toBe('C')
    })
  })

  it('calcGpa computes realistic GPA incorporating partial and failed tasks', () => {
    // Matkul A (3 SKS): 1 task completed A (4.0) -> 12.0
    // Matkul B (3 SKS): 1 task uncompleted with 80% progress -> C (2.0) -> 6.0
    // Matkul C (2 SKS): 1 task uncompleted with 10% progress -> E (0.0) -> 0.0
    // Total SKS: 8. Total weighted: 12 + 6 + 0 = 18.
    // GPA = 18 / 8 = 2.25
    const tasks: Partial<TaskRunState>[] = [
      { course: 'Matkul A', status: 'COMPLETED', finalGrade: 'A' },
      { course: 'Matkul B', status: 'EXPIRED', progress: 80, targetProgress: 100, finalGrade: 'C' },
      { course: 'Matkul C', status: 'DROPPED', progress: 10, targetProgress: 100, finalGrade: 'E' },
    ]
    const sksMap = { 'Matkul A': 3, 'Matkul B': 3, 'Matkul C': 2 }
    const gpa = calcGpa(tasks as TaskRunState[], sksMap)
    expect(gpa).toBe(2.25)
  })
})

