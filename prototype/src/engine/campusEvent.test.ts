// src/engine/campusEvent.test.ts - Unit tests for Campus Event Engine v2.0
import { describe, expect, it } from 'vitest'
import {
  getCampusEventData,
  isChapterEligible,
  isPhaseEligible,
  parseSpecialStatus,
  resolveEventTargetTask,
  rollCampusEvent,
} from './campusEvent'
import eventJson from '../data/event_kampus.json'
import type { CampusEventData, EventTargetScope, Phase, TaskRunState } from '../data/types'

describe('Campus Event Engine v2.0', () => {
  it('Uji Parsing Data: All 12 events have clean numeric values and valid types', () => {
    const events = eventJson as CampusEventData[]
    expect(events.length).toBe(12)

    const expectedScopes: EventTargetScope[] = [
      'Acak (Semua Tugas Aktif)',
      'Khusus Tugas Kecil',
      'Khusus Tugas Sedang',
      'Khusus Tugas Besar',
      'Khusus Tugas Kecil & Sedang',
      'Khusus Tugas Besar & Sedang',
      'Khusus Tugas Besar & Tugas Akhir',
      'Eksklusif Skripsi / TA',
      'Tidak Ada',
    ]

    events.forEach((evt) => {
      expect(evt.id).toMatch(/^EVT_\d{2}$/)
      expect(typeof evt.title).toBe('string')
      expect(typeof evt.narrative).toBe('string')
      expect(typeof evt.waktuPemicu).toBe('string')
      expect(typeof evt.chapter).toBe('string')

      for (const choice of [evt.choiceA, evt.choiceB]) {
        expect(typeof choice.label).toBe('string')
        expect(typeof choice.energy).toBe('number')
        expect(Number.isNaN(choice.energy)).toBe(false)
        expect(typeof choice.joy).toBe('number')
        expect(Number.isNaN(choice.joy)).toBe(false)
        expect(typeof choice.stress).toBe('number')
        expect(Number.isNaN(choice.stress)).toBe(false)
        expect(typeof choice.understanding).toBe('number')
        expect(Number.isNaN(choice.understanding)).toBe(false)
        expect(typeof choice.progress).toBe('number')
        expect(Number.isNaN(choice.progress)).toBe(false)

        expect(expectedScopes).toContain(choice.targetScope)
        expect(typeof choice.specialStatus).toBe('string')
      }
    })
  })

  it('Uji Peluang Chapter: Uses Mekanik_Game I37:K42 rates [0.05, 0.07, 0.09, 0.11]', () => {
    // Chapter 1 (Cycle 1-4): rate = 0.05
    // 0.04 < 0.05 -> roll succeeds
    const rngSuccessCh1 = () => 0.04
    expect(rollCampusEvent(1, 'Bebas' as Phase, rngSuccessCh1)).not.toBeNull()
    // 0.05 >= 0.05 -> roll fails
    const rngFailCh1 = () => 0.05
    expect(rollCampusEvent(1, 'Bebas' as Phase, rngFailCh1)).toBeNull()

    // Chapter 2 (Cycle 5-8): rate = 0.07
    // 0.06 < 0.07 -> succeeds
    const rngSuccessCh2 = () => 0.06
    expect(rollCampusEvent(5, 'Bebas' as Phase, rngSuccessCh2)).not.toBeNull()
    // 0.07 >= 0.07 -> fails
    const rngFailCh2 = () => 0.07
    expect(rollCampusEvent(5, 'Bebas' as Phase, rngFailCh2)).toBeNull()

    // Chapter 3 (Cycle 9-12): rate = 0.09
    // 0.08 < 0.09 -> succeeds
    const rngSuccessCh3 = () => 0.08
    expect(rollCampusEvent(9, 'Bebas' as Phase, rngSuccessCh3)).not.toBeNull()
    // 0.09 >= 0.09 -> fails
    const rngFailCh3 = () => 0.09
    expect(rollCampusEvent(9, 'Bebas' as Phase, rngFailCh3)).toBeNull()

    // Chapter 4 (Cycle 13-16): rate = 0.11
    // 0.10 < 0.11 -> succeeds
    const rngSuccessCh4 = () => 0.10
    expect(rollCampusEvent(13, 'Bebas' as Phase, rngSuccessCh4)).not.toBeNull()
    // 0.11 >= 0.11 -> fails
    const rngFailCh4 = () => 0.11
    expect(rollCampusEvent(13, 'Bebas' as Phase, rngFailCh4)).toBeNull()
  })

  it('Uji Filter Waktu Pemicu: isPhaseEligible matches appropriate phases', () => {
    expect(isPhaseEligible('Bebas', 'Pagi')).toBe(true)
    expect(isPhaseEligible('Bebas', 'Malam')).toBe(true)

    expect(isPhaseEligible('Malam', 'Malam')).toBe(true)
    expect(isPhaseEligible('Malam', 'Pagi')).toBe(false)
    expect(isPhaseEligible('Malam', 'Siang')).toBe(false)

    expect(isPhaseEligible('Siang / Sore', 'Siang')).toBe(true)
    expect(isPhaseEligible('Siang / Sore', 'Sore')).toBe(true)
    expect(isPhaseEligible('Siang / Sore', 'Pagi')).toBe(false)
    expect(isPhaseEligible('Siang / Sore', 'Malam')).toBe(false)

    expect(isPhaseEligible('Sore, Malam', 'Sore')).toBe(true)
    expect(isPhaseEligible('Sore, Malam', 'Malam')).toBe(true)
    expect(isPhaseEligible('Sore, Malam', 'Pagi')).toBe(false)

    expect(isPhaseEligible('Pagi, Malam', 'Pagi')).toBe(true)
    expect(isPhaseEligible('Pagi, Malam', 'Malam')).toBe(true)
    expect(isPhaseEligible('Pagi, Malam', 'Siang')).toBe(false)
  })

  it('Uji Filter Chapter: isChapterEligible matches chapter intervals', () => {
    // "Chapter 1 - 4"
    expect(isChapterEligible('Chapter 1 - 4', 1)).toBe(true)
    expect(isChapterEligible('Chapter 1 - 4', 4)).toBe(true)

    // "Chapter 2 - 3"
    expect(isChapterEligible('Chapter 2 - 3', 1)).toBe(false)
    expect(isChapterEligible('Chapter 2 - 3', 2)).toBe(true)
    expect(isChapterEligible('Chapter 2 - 3', 3)).toBe(true)
    expect(isChapterEligible('Chapter 2 - 3', 4)).toBe(false)

    // "Chapter 4"
    expect(isChapterEligible('Chapter 4', 1)).toBe(false)
    expect(isChapterEligible('Chapter 4', 2)).toBe(false)
    expect(isChapterEligible('Chapter 4', 3)).toBe(false)
    expect(isChapterEligible('Chapter 4', 4)).toBe(true)
  })

  it('rollCampusEvent filters eligible events by both chapter and phase', () => {
    // In Chapter 4 (Cycle 14), phase Malam, with rng forced to pass:
    let call = 0
    const mockRng = () => {
      call++
      return call === 1 ? 0.01 : 0.0 // pass chance, pick first eligible
    }
    const rolledId = rollCampusEvent(14, 'Malam', mockRng)
    expect(rolledId).toBeDefined()
    const evt = getCampusEventData(rolledId!)
    expect(evt).toBeDefined()
    expect(isChapterEligible(evt!.chapter, 4)).toBe(true)
    expect(isPhaseEligible(evt!.waktuPemicu, 'Malam')).toBe(true)
  })

  describe('resolveEventTargetTask', () => {
    const mockTasks: TaskRunState[] = [
      {
        id: 'TSK-0101',
        characterId: 'CHR-01',
        course: 'Matkul A',
        name: 'Tugas Kecil 1',
        scale: 'Kecil',
        targetUnderstanding: 20,
        targetProgress: 35,
        progress: 10,
        lifespanBabak: 12,
        remainingBabak: 12,
        status: 'ACTIVE',
        spawnRange: { minCycle: 1, maxCycle: 4 },
        probability: 'Pasti',
      },
      {
        id: 'TSK-0102',
        characterId: 'CHR-01',
        course: 'Matkul B',
        name: 'Tugas Sedang 1',
        scale: 'Sedang',
        targetUnderstanding: 35,
        targetProgress: 60,
        progress: 20,
        lifespanBabak: 16,
        remainingBabak: 16,
        status: 'ACTIVE',
        spawnRange: { minCycle: 3, maxCycle: 7 },
        probability: 'Pasti',
      },
      {
        id: 'TSK-0105',
        characterId: 'CHR-01',
        course: 'Matkul C',
        name: 'Tugas Besar 1',
        scale: 'Besar',
        targetUnderstanding: 70,
        targetProgress: 90,
        progress: 30,
        lifespanBabak: 24,
        remainingBabak: 24,
        status: 'ACTIVE',
        spawnRange: { minCycle: 5, maxCycle: 10 },
        probability: 'Pasti',
      },
      {
        id: 'TSK-0119',
        characterId: 'CHR-01',
        course: 'Matkul D',
        name: 'Tugas Akhir',
        scale: 'Tugas Akhir',
        targetUnderstanding: 100,
        targetProgress: 100,
        progress: 40,
        lifespanBabak: 64,
        remainingBabak: 64,
        status: 'ACTIVE',
        spawnRange: { minCycle: 8, maxCycle: 9 },
        probability: 'Pool TA (Pasti)',
      },
    ]

    it('returns null if scope is Tidak Ada or missing', () => {
      expect(resolveEventTargetTask(mockTasks, null, 'Tidak Ada')).toBeNull()
      expect(resolveEventTargetTask(mockTasks, null, undefined)).toBeNull()
    })

    it('targets scale specific tasks accurately', () => {
      expect(resolveEventTargetTask(mockTasks, null, 'Khusus Tugas Besar')?.scale).toBe('Besar')
      expect(resolveEventTargetTask(mockTasks, null, 'Khusus Tugas Sedang')?.scale).toBe('Sedang')
      expect(resolveEventTargetTask(mockTasks, null, 'Khusus Tugas Kecil')?.scale).toBe('Kecil')
      expect(resolveEventTargetTask(mockTasks, null, 'Eksklusif Skripsi / TA')?.scale).toBe('Tugas Akhir')
    })

    it('prefers selectedTaskId if matching scope', () => {
      expect(resolveEventTargetTask(mockTasks, 'TSK-0105', 'Khusus Tugas Besar')?.id).toBe('TSK-0105')
      expect(resolveEventTargetTask(mockTasks, 'TSK-0101', 'Khusus Tugas Besar')?.id).toBe('TSK-0105')
    })

    it('handles dual-scale scopes', () => {
      const besarSedang = resolveEventTargetTask(mockTasks, null, 'Khusus Tugas Besar & Sedang')
      expect(['Besar', 'Sedang']).toContain(besarSedang?.scale)

      const kecilSedang = resolveEventTargetTask(mockTasks, null, 'Khusus Tugas Kecil & Sedang')
      expect(['Kecil', 'Sedang']).toContain(kecilSedang?.scale)

      const besarTa = resolveEventTargetTask(mockTasks, null, 'Khusus Tugas Besar & Tugas Akhir')
      expect(['Besar', 'Tugas Akhir']).toContain(besarTa?.scale)
    })

    it('handles Acak (Semua Tugas Aktif)', () => {
      expect(resolveEventTargetTask(mockTasks, 'TSK-0102', 'Acak (Semua Tugas Aktif)')?.id).toBe('TSK-0102')
      expect(resolveEventTargetTask(mockTasks, null, 'Acak (Semua Tugas Aktif)')?.id).toBe('TSK-0101')
    })
  })

  describe('parseSpecialStatus', () => {
    it('returns null for empty or Tidak Ada', () => {
      expect(parseSpecialStatus('Tidak Ada')).toBeNull()
      expect(parseSpecialStatus(undefined)).toBeNull()
    })

    it('parses babak duration correctly', () => {
      const res = parseSpecialStatus('DEBUFF "Pemahaman Dangkal" (2 Babak): -2 Poin')
      expect(res).toEqual({
        key: 'evt_pemahaman_dangkal',
        name: 'Pemahaman Dangkal',
        durationTurns: 2,
      })
    })

    it('parses hari duration correctly (1 Hari = 4 Babak)', () => {
      const res = parseSpecialStatus('BUFF "Recharge Sosial" (1 Hari): Kenaikan stres berkurang')
      expect(res).toEqual({
        key: 'evt_recharge_sosial',
        name: 'Recharge Sosial',
        durationTurns: 4,
      })

      const res3 = parseSpecialStatus('BUFF "Referensi Lengkap" (3 Hari): Bonus pemahaman')
      expect(res3).toEqual({
        key: 'evt_referensi_lengkap',
        name: 'Referensi Lengkap',
        durationTurns: 12,
      })
    })

    it('parses Hingga Akhir Chapter dynamically based on currentCycle', () => {
      // Chapter 3, Cycle 10: cycleInChapter = ((10-1)%4)+1 = 2 -> remaining 3 cycles = 12 babak
      const res = parseSpecialStatus('BUFF "Pengalaman Industri" (Hingga Akhir Chapter): Wawasan', 10)
      expect(res?.key).toBe('evt_pengalaman_industri')
      expect(res?.durationTurns).toBe(12)
    })
  })
})
