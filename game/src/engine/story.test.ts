// src/engine/story.test.ts - Unit tests for Visual Novel Story Resolver
import { describe, expect, it } from 'vitest'
import type { CharacterId } from '../data/types'
import {
  determineMentalCondition,
  getStorySceneLines,
  resolveChapterTransitionStoryId,
  resolveEndingEpilogueStoryId,
  resolveEndingUniversalStoryId,
  resolvePrologueStoryId,
} from './story'

describe('Story Engine Tests', () => {
  const ALL_CHARS: CharacterId[] = ['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06']

  describe('getStorySceneLines', () => {
    it('returns sorted dialogue lines for a known scene', () => {
      const lines = getStorySceneLines('STR_PRO_01')
      expect(lines.length).toBeGreaterThan(0)
      for (let i = 0; i < lines.length - 1; i++) {
        expect(lines[i].Urutan_Dialog).toBeLessThanOrEqual(lines[i + 1].Urutan_Dialog)
      }
    })

    it('returns empty array for invalid scene ID', () => {
      const lines = getStorySceneLines('INVALID_NONEXISTENT_ID')
      expect(lines).toEqual([])
    })
  })

  describe('determineMentalCondition', () => {
    it('returns Kewalahan when stress is >= 8', () => {
      expect(determineMentalCondition({ energy: 5, joy: 5, stress: 8 }, 2)).toBe('Kewalahan')
      expect(determineMentalCondition({ energy: 8, joy: 8, stress: 10 }, 0)).toBe('Kewalahan')
    })

    it('returns Kewalahan when mental burden is >= 6 even if stress is moderate', () => {
      expect(determineMentalCondition({ energy: 6, joy: 6, stress: 5 }, 6)).toBe('Kewalahan')
    })

    it('returns Santai when joy >= 7 and stress <= 3', () => {
      expect(determineMentalCondition({ energy: 5, joy: 8, stress: 2 }, 3)).toBe('Santai')
    })

    it('returns Produktif when energy >= 7 and stress <= 5 without high joy', () => {
      expect(determineMentalCondition({ energy: 8, joy: 5, stress: 4 }, 2)).toBe('Produktif')
    })

    it('returns Stabil for balanced baseline stats', () => {
      expect(determineMentalCondition({ energy: 5, joy: 5, stress: 5 }, 2)).toBe('Stabil')
    })
  })

  describe('resolvePrologueStoryId', () => {
    it('resolves valid prologue scenes for all 6 characters', () => {
      for (const charId of ALL_CHARS) {
        const storyId = resolvePrologueStoryId(charId, () => 0)
        expect(storyId).toBeDefined()
        const lines = getStorySceneLines(storyId)
        expect(lines.length).toBeGreaterThan(0)
        expect(lines[0].Kategori).toBe('Prologue')
      }
    })
  })

  describe('resolveChapterTransitionStoryId', () => {
    it('resolves valid chapter transition scenes for chapters 1, 2, and 3', () => {
      for (const charId of ALL_CHARS) {
        for (const ch of [1, 2, 3]) {
          const sidKewal = resolveChapterTransitionStoryId(
            charId,
            ch,
            { energy: 2, joy: 2, stress: 9 },
            7,
            () => 0
          )
          expect(sidKewal).toBeDefined()
          const lines = getStorySceneLines(sidKewal)
          expect(lines.length).toBeGreaterThan(0)
          expect(lines[0].Kategori).toBe('Chapter_Transition')

          const sidSantai = resolveChapterTransitionStoryId(
            charId,
            ch,
            { energy: 8, joy: 8, stress: 1 },
            2,
            () => 0
          )
          expect(sidSantai).toBeDefined()
        }
      }
    })
  })

  describe('resolveEndingUniversalStoryId', () => {
    it('resolves correct universal ending scene for END_01 through END_10', () => {
      for (let i = 1; i <= 10; i++) {
        const endId = `END_${String(i).padStart(2, '0')}`
        const storyId = resolveEndingUniversalStoryId(endId)
        expect(storyId).toBeDefined()
        const lines = getStorySceneLines(storyId)
        expect(lines.length).toBeGreaterThan(0)
        expect(lines[0].Kategori).toBe('Ending_Universal')
        expect(lines[0].Kondisi_Pemicu).toBe(endId)
      }
    })
  })

  describe('resolveEndingEpilogueStoryId', () => {
    it('resolves unique character epilogue for ending combinations', () => {
      for (const charId of ALL_CHARS) {
        const storyId = resolveEndingEpilogueStoryId(charId, 'END_01')
        expect(storyId).toBeDefined()
        const lines = getStorySceneLines(storyId)
        expect(lines.length).toBeGreaterThan(0)
      }
    })
  })
})
