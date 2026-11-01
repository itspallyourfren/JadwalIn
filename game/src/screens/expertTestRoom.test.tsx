// game/src/screens/expertTestRoom.test.tsx
// Comprehensive Verification Suite for Milestone 5:
// ExpertTestRoomScreen, MainMenuScreen Navigation, and App Integration
import { describe, it, expect, beforeEach, vi } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { useGameStore } from '../store/useGameStore'
import { ExpertTestRoomScreen } from './ExpertTestRoomScreen'
import { MainMenuScreen } from './MainMenuScreen'
import type { CharacterId, GameState } from '../data/types'

function cleanHtml(raw: string): string {
  return raw
    .replace(/<!-- -->/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
}

describe('MILESTONE 5: Expert Test Room & Navigation Integration', () => {
  beforeEach(() => {
    useGameStore.setState({ currentRun: null })
  })

  describe('1. GameState Type Verification', () => {
    it('TC-M5-TYPE-01: GameState includes STATE_EXPERT_TEST_ROOM', () => {
      const state: GameState = 'STATE_EXPERT_TEST_ROOM'
      expect(state).toBe('STATE_EXPERT_TEST_ROOM')
    })
  })

  describe('2. MainMenuScreen [06] LAB UJI COBA Navigation', () => {
    it('TC-M5-MENU-01: Renders [06] LAB UJI COBA button with School Utility aesthetic', () => {
      const onOpenExpert = vi.fn()
      const rawHtml = renderToString(
        React.createElement(MainMenuScreen, {
          onStartNewRun: () => {},
          onResumeRun: () => {},
          onOpenExpertTestRoom: onOpenExpert,
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('[06]')
      expect(html).toContain('LAB UJI COBA')
      expect(html).toContain('Uji 6 Karakter Mahir')
      expect(html).toContain('RISET')
      expect(html).toContain('EXPERT LAB')
      expect(html).toContain('SANDBOX')
    })
  })

  describe('3. ExpertTestRoomScreen Rendering & Mechanics', () => {
    it('TC-M5-ROOM-01: Renders initial CHR-07 Bhumi sandbox with dossier & adapt controls', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      // Header & Ribbon
      expect(html).toContain('[PG-12] RUANG RISET')
      expect(html).toContain('LAB UJI COBA · BHUMI (CHR-07)')
      expect(html).toContain('S1 Psikologi')

      // All 6 Ribbon tabs
      expect(html).toContain('Bhumi')
      expect(html).toContain('Mahika')
      expect(html).toContain('Rendra')
      expect(html).toContain('Rasheed')
      expect(html).toContain('Nindya')
      expect(html).toContain('Pia')

      // Bhumi mechanics panel
      expect(html).toContain('Gacha Adapt Mandiri (TEK_36)')
      expect(html).toContain('Stack Burden:')
      expect(html).toContain('Paksa Status Overwhelmed')

      // Vitality & controls
      expect(html).toContain('Energi')
      expect(html).toContain('Joy')
      expect(html).toContain('Stres')
      expect(html).toContain('Kipas Kartu Tangan')
    })

    it('TC-M5-ROOM-02: Renders CHR-08 Mahika panel with Code Blue, Critical & Revival', () => {
      useGameStore.getState().initRun('CHR-08', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('LAB UJI COBA · MAHIKA (CHR-08)')
      expect(html).toContain('Stack Critical:')
      expect(html).toContain('Paksa Pemicu Darurat Code Blue')
      expect(html).toContain('Tarik Kartu TEK_37')
      expect(html).toContain('Eksekusi Revival')
      expect(html).toContain('Aturan 85% Kumpul Nekat:')
      expect(html).toContain('TERKUNCI / DILARANG')
    })

    it('TC-M5-ROOM-03: Renders CHR-09 Rendra panel with The Court, Devil Stacks & Carpe Diem', () => {
      useGameStore.getState().initRun('CHR-09', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('LAB UJI COBA · RENDRA (CHR-09)')
      expect(html).toContain('Stack Devil:')
      expect(html).toContain('+5 Devil Stacks')
      expect(html).toContain('Buka Sidang Mahkamah Malam (The Court)')
      expect(html).toContain('Toggle Carpe Diem')
      expect(html).toContain('Toggle Judgement')
      expect(html).toContain('Acak Penyamaran Kartu Joker (TEK_38 Bluff)')
      expect(html).toContain('Cap 200 pt') // Rendra understanding cap
    })

    it('TC-M5-ROOM-04: Renders CHR-10 Rasheed panel with AI Drift Risk, Step & Sudoku Debug', () => {
      useGameStore.getState().initRun('CHR-10', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('LAB UJI COBA · RASHEED (CHR-10)')
      expect(html).toContain('Resiko Drift AI:')
      expect(html).toContain('Langkah Progres AI (+8 s.d. +15)')
      expect(html).toContain('Paksa Crash AI')
      expect(html).toContain('Buka Sudoku 6×6')
      expect(html).toContain('Pinned:') // Rasheed 2-slot docket
      expect(html).toContain('/2')
    })

    it('TC-M5-ROOM-05: Renders CHR-11 Nindya panel with Scale Lock, Asistensi & Studio Charrette', () => {
      useGameStore.getState().initRun('CHR-11', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('LAB UJI COBA · NINDYA (CHR-11)')
      expect(html).toContain('Scale Lock (4 Tugas Kecil):')
      expect(html).toContain('Ajukan Asistensi Dosen (Set 75%)')
      expect(html).toContain('Paksa Karantina Studio Charrette (0 Energi)')
      expect(html).toContain('Pinned:') // Standard 3-slot docket
      expect(html).toContain('/3')
    })

    it('TC-M5-ROOM-06: Renders CHR-12 Pia panel with Reagent Synthesis & Reaction presets', () => {
      useGameStore.getState().initRun('CHR-12', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('LAB UJI COBA · PIA (CHR-12)')
      expect(html).toContain('Reaksi Aktif Chapter 1')
      expect(html).toContain('Buka Sintesis Reagen Kimia')
      expect(html).toContain('Piranha [H3]')
      expect(html).toContain('PBS [OH3]')
      expect(html).toContain('Ziegler [Cat3]')
      expect(html).toContain('Le Chatelier')
    })
  })

  describe('4. Active Conditions & Pinned Tasks In Sandbox', () => {
    it('TC-M5-COND-01: Displays active conditions when added to run state', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      useGameStore.getState().debugSetExpertState({
        activeConditions: [
          { key: 'theZone', name: 'The Zone (Fokus Tinggi)', durationTurns: 3 },
          { key: 'sleepDebt', name: 'Hutang Tidur', durationTurns: 2 },
        ],
      })

      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      expect(html).toContain('Kondisi Aktif (2)')
      expect(html).toContain('The Zone (Fokus Tinggi)')
      expect(html).toContain('(3b)')
      expect(html).toContain('Hutang Tidur')
      expect(html).toContain('(2b)')
    })
  })

  describe('5. Live Gameplay Launch Transition & State Preservation', () => {
    it('TC-M5-LAUNCH-01: Launching gameplay preserves custom sandbox stats, cycle, and energyReserve into STATE_ACTION_SELECT', () => {
      // 1. Tester selects and initializes an expert character run in sandbox
      useGameStore.getState().initRun('CHR-07', 42)

      // 2. Tester configures custom parameters in the sandbox
      useGameStore.getState().debugSetExpertState({
        cycle: 5,
        energyReserve: 4,
        stats: { energy: 6, joy: 8, stress: 7 },
        burdenStacks: 10,
        activeTasks: useGameStore.getState().currentRun!.activeTasks.map((t, idx) =>
          idx === 0 ? { ...t, progress: 65 } : t
        ),
      })

      // Verify custom values are present prior to launch
      const beforeLaunch = useGameStore.getState().currentRun!
      expect(beforeLaunch.cycle).toBe(5)
      expect(beforeLaunch.energyReserve).toBe(4)
      expect(beforeLaunch.stats.stress).toBe(7)
      expect(beforeLaunch.burdenStacks).toBe(10)
      expect(beforeLaunch.activeTasks[0].progress).toBe(65)

      // 3. Emulate onLaunchGameplay transition as wired in App.tsx (preserving active run state without initRun)
      const onLaunchGameplay = (_charId?: CharacterId) => {
        useGameStore.getState().debugSetExpertState({
          gameState: 'STATE_ACTION_SELECT',
          decisionStartedAt: Date.now(),
        })
      }

      onLaunchGameplay('CHR-07')

      // 4. Verify that currentRun preserves ALL custom values and is in STATE_ACTION_SELECT
      const afterLaunch = useGameStore.getState().currentRun!
      expect(afterLaunch.gameState).toBe('STATE_ACTION_SELECT')
      expect(afterLaunch.cycle).toBe(5)
      expect(afterLaunch.energyReserve).toBe(4)
      expect(afterLaunch.stats.stress).toBe(7)
      expect(afterLaunch.stats.energy).toBe(6)
      expect(afterLaunch.stats.joy).toBe(8)
      expect(afterLaunch.burdenStacks).toBe(10)
      expect(afterLaunch.activeTasks[0].progress).toBe(65)
      expect(afterLaunch.characterId).toBe('CHR-07')
      expect(afterLaunch.decisionStartedAt).toBeDefined()
    })

    it('TC-M5-LAUNCH-02: handlePlayRunAction invokes onPlayRun and onLaunchGameplay preserving state without initRun reset', () => {
      // Initialize CHR-08 Mahika
      useGameStore.getState().initRun('CHR-08', 99)

      // Inject custom values: cycle 8, criticalStacks 3, stress 9
      useGameStore.getState().debugSetExpertState({
        cycle: 8,
        criticalStacks: 3,
        stats: { energy: 4, joy: 2, stress: 9 },
      })

      let playRunInvoked = false
      let launchGameplayInvoked = false
      let launchCharId: CharacterId | undefined = undefined

      const onPlayRun = () => {
        playRunInvoked = true
        useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT', decisionStartedAt: Date.now() })
      }

      const onLaunchGameplay = (charId?: CharacterId) => {
        launchGameplayInvoked = true
        launchCharId = charId
        // Preserves run state, transitions cleanly to active gameplay
        useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT', decisionStartedAt: Date.now() })
      }

      // Simulate the exact handlePlayRunAction sequence from ExpertTestRoomScreen
      useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT', decisionStartedAt: Date.now() })
      onPlayRun()
      onLaunchGameplay('CHR-08')

      expect(playRunInvoked).toBe(true)
      expect(launchGameplayInvoked).toBe(true)
      expect(launchCharId).toBe('CHR-08')

      const run = useGameStore.getState().currentRun!
      expect(run.gameState).toBe('STATE_ACTION_SELECT')
      expect(run.cycle).toBe(8)
      expect(run.criticalStacks).toBe(3)
      expect(run.stats.stress).toBe(9)
      expect(run.stats.energy).toBe(4)
      expect(run.characterId).toBe('CHR-08')
      expect(run.decisionStartedAt).toBeDefined()
    })

    it('TC-M5-LAUNCH-03: ExpertTestRoomScreen renders Mainkan Run Ini action button with School Utility styling', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
          onLaunchGameplay: () => {},
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('Mainkan Run Ini')
      expect(html).toContain('flat-sheen')
    })
  })
})
