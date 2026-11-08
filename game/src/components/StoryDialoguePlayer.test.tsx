// game/src/components/StoryDialoguePlayer.test.tsx
import { describe, it, expect, vi } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { StoryDialoguePlayer } from './StoryDialoguePlayer'
import { getStorySceneLines, resolveChapterTransitionStoryId } from '../engine/story'

describe('StoryDialoguePlayer diagnostic & regressions', () => {
  it('checks lines for STR_CH1_10_STABIL_B', () => {
    const lines = getStorySceneLines('STR_CH1_10_STABIL_B')
    expect(lines.length).toBe(2)
    expect(lines[0].Teks_Dialog).toBe(
      'Di bengkel mekatronika yang mulai lengang, Rasheed mematikan lampu meja kerjanya satu per satu secara teratur.'
    )
    expect(lines[0].Nama_Pembicara).toBe('Narator')
    expect(lines[1].Nama_Pembicara).toBe('Rasheed')
  })

  it('verifies all 12 characters have valid chapter transition scenes with non-empty dialogue', () => {
    const chars = ['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06', 'CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12'] as const
    for (const charId of chars) {
      for (const ch of [1, 2, 3]) {
        const storyId = resolveChapterTransitionStoryId(charId, ch, { energy: 5, joy: 5, stress: 5 }, 3, () => 0.5)
        const lines = getStorySceneLines(storyId)
        expect(lines.length, `Expected lines for ${charId} ch${ch} (${storyId})`).toBeGreaterThan(0)
        expect(lines[0].Teks_Dialog.length).toBeGreaterThan(0)
      }
    }
  })

  it('renders StoryDialoguePlayer via SSR without throwing', () => {
    const onComplete = vi.fn()
    const html = renderToString(
      <StoryDialoguePlayer
        storyId="STR_CH1_10_STABIL_B"
        characterId="CHR-10"
        onComplete={onComplete}
      />
    )
    expect(html).toContain('Narator')
    expect(html).toContain('Klik / Spasi untuk Lanjut')
  })
})
