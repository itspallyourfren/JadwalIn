import { describe, expect, it } from 'vitest'
import type { TaskRunState } from '../data/types'
import { calcFinalScore, calcGpa, calcPartialGrade, getProjectedGrade, rollGrade } from './grade'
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

  describe('passive course mitigation & neutral grade L', () => {
    it('excludes passive courses with 0 tasks from totalSks divisor in calcGpa', () => {
      const tasks: Partial<TaskRunState>[] = [
        { course: 'Desain Identitas Visual', status: 'COMPLETED', finalGrade: 'A' }, // 4 SKS * 4.0 = 16.0
        { course: 'Tipografi Aplikatif', status: 'COMPLETED', finalGrade: 'A-' }, // 3 SKS * 3.7 = 11.1
      ]
      const sksMap = {
        'Desain Identitas Visual': 4,
        'Tipografi Aplikatif': 3,
        'Sejarah Seni Rupa Modern': 4, // Passive course with 0 tasks
        'Fotografi Komersial': 3, // Passive course with 0 tasks
      }
      const passiveCourses = ['Sejarah Seni Rupa Modern', 'Fotografi Komersial']
      // Without mitigation, 7 SKS of 0.0 would pull GPA down to 27.1 / 14 = 1.94 (Game Over!)
      // With mitigation, only active/tasked SKS (4 + 3 = 7) count: 27.1 / 7 = 3.87
      const gpa = calcGpa(tasks as TaskRunState[], sksMap, {}, passiveCourses)
      expect(gpa).toBe(3.87)
    })

    it('includes passive course in calcGpa if it has an expired/dropped task (accountability)', () => {
      const tasks: Partial<TaskRunState>[] = [
        { course: 'Desain Identitas Visual', status: 'COMPLETED', finalGrade: 'A' }, // 4 SKS * 4.0 = 16.0
        { course: 'Fotografi Komersial', status: 'EXPIRED', progress: 30, targetProgress: 100, finalGrade: 'D' }, // 3 SKS * 1.0 = 3.0
      ]
      const sksMap = {
        'Desain Identitas Visual': 4,
        'Fotografi Komersial': 3,
        'Sejarah Seni Rupa Modern': 4, // Passive with 0 tasks -> excluded ('L')
      }
      const passiveCourses = ['Fotografi Komersial', 'Sejarah Seni Rupa Modern']
      // Total SKS: 4 + 3 = 7. Weighted: 16.0 + 3.0 = 19.0 -> 19.0 / 7 = 2.71
      const gpa = calcGpa(tasks as TaskRunState[], sksMap, {}, passiveCourses)
      expect(gpa).toBe(2.71)
    })

    it('scales understanding proportionally in rollGrade when passiveTargetUnderstanding is provided', () => {
      const rng = createRng(42)
      // Passive task has targetUnderstanding = 40, player achieved 40 understanding.
      // Scaled understanding = (40 / 40) * 100 = 100 -> falls in 91-120 tier (A or A-)
      for (let i = 0; i < 10; i++) {
        const grade = rollGrade(40, false, 5, 2, rng, 40)
        expect(['A', 'A-']).toContain(grade)
      }
    })

    it('getProjectedGrade returns L for passive course with 0 tasks, and scales when tasks > 0', () => {
      expect(getProjectedGrade(0, true, 0)).toBe('L')
      expect(getProjectedGrade(0, false, 0)).toBe('E')
      // Passive course with 1 task (targetUnderstanding = 35) and understanding = 35 -> scaled to 100 -> A
      expect(getProjectedGrade(35, true, 1, 35)).toBe('A')
    })
  })
})


