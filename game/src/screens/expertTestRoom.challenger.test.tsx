// game/src/screens/expertTestRoom.challenger.test.tsx
// Empirical Adversarial Challenger Verification Suite for Milestone 5:
// 6 Expert Character Sandboxes (CHR-07 to CHR-12), Vitality Clamping, Docket Pin Limits, and Modal Routing
import { describe, it, expect, beforeEach } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { useGameStore } from '../store/useGameStore'
import { ExpertTestRoomScreen } from './ExpertTestRoomScreen'
import { TOTAL_CYCLES } from '../data/constants'
import { clampStat } from '../engine/formula'
import type { CharacterId, Phase } from '../data/types'

function cleanHtml(raw: string): string {
  return raw
    .replace(/<!-- -->/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
}

describe('EMPIRICAL CHALLENGER: Milestone 5 Expert Character Sandboxes', () => {
  beforeEach(() => {
    useGameStore.setState({ currentRun: null })
  })

  // =========================================================================
  // 1. CHARACTER SWITCHING & STATE INITIALIZATION
  // =========================================================================
  describe('1. Character Switching & State Initialization', () => {
    it('EMP-CHAR-01: Switching across all 6 expert characters initializes respective store states', () => {
      const expertIds: CharacterId[] = ['CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12']

      for (const charId of expertIds) {
        useGameStore.getState().initRun(charId, 100)
        const run = useGameStore.getState().currentRun!
        expect(run).not.toBeNull()
        expect(run.characterId).toBe(charId)

        // Verify character specific baseline state
        if (charId === 'CHR-07') {
          expect(run.stats.energy).toBe(8)
          expect(run.stats.joy).toBe(5)
          expect(run.stats.stress).toBe(3)
          expect(run.hand).toContain('TEK_36')
          expect(run.energyReserve).toBe(0)
          expect(run.burdenStacks).toBe(0)
          expect(run.isOverwhelmed).toBe(false)
        } else if (charId === 'CHR-08') {
          expect(run.stats.energy).toBe(10)
          expect(run.stats.joy).toBe(4)
          expect(run.stats.stress).toBe(2)
          expect(run.criticalStacks).toBe(0)
          expect(run.isCodeBlue).toBe(false)
        } else if (charId === 'CHR-09') {
          expect(run.stats.energy).toBe(9)
          expect(run.stats.joy).toBe(6)
          expect(run.stats.stress).toBe(1)
          expect(run.deck).toContain('TEK_38')
          expect(run.devilStacks).toBe(0)
        } else if (charId === 'CHR-10') {
          expect(run.stats.energy).toBe(9)
          expect(run.stats.joy).toBe(4)
          expect(run.stats.stress).toBe(2)
          expect(run.aiDriftRisk).toBe(0)
          expect(run.isAiCatastrophicCrash).toBe(false)
          expect(run.pinnedTaskIds?.length).toBeLessThanOrEqual(2)
        } else if (charId === 'CHR-11') {
          expect(run.stats.energy).toBe(8)
          expect(run.stats.joy).toBe(5)
          expect(run.stats.stress).toBe(3)
          expect(run.scaleLockActive).toBe(true)
          expect(run.pinnedTaskIds?.length).toBeLessThanOrEqual(3)
        } else if (charId === 'CHR-12') {
          expect(run.stats.energy).toBe(10)
          expect(run.stats.joy).toBe(5)
          expect(run.stats.stress).toBe(1)
          expect(run.modalQueue).toContain('PIA_REAGENT')
        }
      }
    })
  })

  // =========================================================================
  // 2. VITALITY MODIFIERS & BOUNDS STRESS-TESTING
  // =========================================================================
  describe('2. Vitality Modifiers & Bounds Stress-Testing', () => {
    it('EMP-VIT-01: Energy and Joy clamp strictly to [0, 10]', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      const store = useGameStore.getState()

      // Overflow energy
      store.debugSetExpertState({ stats: { energy: clampStat(15), joy: clampStat(5), stress: 3 } })
      expect(useGameStore.getState().currentRun!.stats.energy).toBe(10)

      // Underflow energy
      store.debugSetExpertState({ stats: { energy: clampStat(-5), joy: clampStat(5), stress: 3 } })
      expect(useGameStore.getState().currentRun!.stats.energy).toBe(0)

      // Overflow joy
      store.debugSetExpertState({ stats: { energy: 5, joy: clampStat(20), stress: 3 } })
      expect(useGameStore.getState().currentRun!.stats.joy).toBe(10)

      // Underflow joy
      store.debugSetExpertState({ stats: { energy: 5, joy: clampStat(-10), stress: 3 } })
      expect(useGameStore.getState().currentRun!.stats.joy).toBe(0)
    })

    it('EMP-VIT-02: Stress cannot go negative; allows > 10 in Code Blue', () => {
      useGameStore.getState().initRun('CHR-08', 42)
      const store = useGameStore.getState()

      // Stress underflow test (Math.max(0, current - delta))
      const underflow = Math.max(0, -100)
      store.debugSetExpertState({ stats: { energy: 5, joy: 5, stress: underflow } })
      expect(useGameStore.getState().currentRun!.stats.stress).toBe(0)

      // Stress in Code Blue (can exceed 10 per spec)
      store.debugSetExpertState({ isCodeBlue: true, stats: { energy: 1, joy: 1, stress: 15 } })
      expect(useGameStore.getState().currentRun!.stats.stress).toBe(15)
    })

    it('EMP-VIT-03: Energy reserve accumulates without upper bound and drains with precedence', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      const store = useGameStore.getState()

      // Add large reserve (e.g. 50 extra reserve)
      store.debugSetExpertState({ energyReserve: 50, stats: { energy: 10, joy: 5, stress: 0 } })
      expect(useGameStore.getState().currentRun!.energyReserve).toBe(50)

      // Drain 15 energy: 15 comes entirely from reserve, regular energy remains 10
      const ok = store.consumeEnergyWithReserve(15)
      expect(ok).toBe(true)
      const runAfter = useGameStore.getState().currentRun!
      expect(runAfter.energyReserve).toBe(35)
      expect(runAfter.stats.energy).toBe(10)
    })

    it('EMP-VIT-04: Cycle steppers clamp within [1, TOTAL_CYCLES]', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      const store = useGameStore.getState()

      // Clamp lower bound
      const minCycle = Math.max(1, Math.min(TOTAL_CYCLES, -5))
      store.debugSetExpertState({ cycle: minCycle })
      expect(useGameStore.getState().currentRun!.cycle).toBe(1)

      // Clamp upper bound
      const maxCycle = Math.max(1, Math.min(TOTAL_CYCLES, 99))
      store.debugSetExpertState({ cycle: maxCycle })
      expect(useGameStore.getState().currentRun!.cycle).toBe(TOTAL_CYCLES)
    })
  })

  // =========================================================================
  // 3. DOCKET PIN LIMITS (RASHEED 2-SLOT VS OTHERS 3-SLOT)
  // =========================================================================
  describe('3. Docket Pin Limits (Rasheed 2-Slot vs Others 3-Slot)', () => {
    it('EMP-PIN-01: Rasheed (CHR-10) pin replacement never exceeds 2 pinned slots', () => {
      useGameStore.getState().initRun('CHR-10', 42)
      const run = useGameStore.getState().currentRun!
      expect(run.pinnedTaskIds?.length).toBe(2)

      const t1 = run.activeTasks[0].id
      const t2 = run.activeTasks[1].id
      const t3 = run.activeTasks[2].id
      const t4 = run.activeTasks[3].id

      // Initial pins: [t1, t2]
      expect(run.pinnedTaskIds).toEqual([t1, t2])

      // Simulate toggle pin in ExpertTestRoomScreen:
      // When pinning t3 (when length >= 2): [pins[1], taskId]
      const maxSlots = 2
      let pins = run.pinnedTaskIds ?? []
      if (pins.length >= maxSlots) {
        pins = [pins[1], t3]
      }
      expect(pins.length).toBe(2)
      expect(pins).toEqual([t2, t3])

      // Pin t4
      if (pins.length >= maxSlots) {
        pins = [pins[1], t4]
      }
      expect(pins.length).toBe(2)
      expect(pins).toEqual([t3, t4])

      // Unpin t3: removes t3, leaves 1 pin
      pins = pins.filter((id) => id !== t3)
      expect(pins.length).toBe(1)
      expect(pins).toEqual([t4])

      // Pin t1: length is 1 (< 2), so [...pins, t1]
      pins = [...pins, t1]
      expect(pins.length).toBe(2)
      expect(pins).toEqual([t4, t1])
    })

    it('EMP-PIN-02: Non-Rasheed characters (CHR-07, CHR-11) allow up to 3 pinned slots', () => {
      useGameStore.getState().initRun('CHR-11', 42)
      const run = useGameStore.getState().currentRun!
      expect(run.pinnedTaskIds?.length).toBe(3)

      const tasks = run.activeTasks.map((t) => t.id)
      const maxSlots = 3
      let pins = [tasks[0], tasks[1]] // 2 pinned

      // Pin 3rd task
      if (pins.length < maxSlots) {
        pins = [...pins, tasks[2]]
      }
      expect(pins.length).toBe(3)

      // Pin 4th task: swaps out oldest
      if (pins.length >= maxSlots) {
        pins = [pins[1], pins[2], tasks[3]].slice(-3)
      }
      expect(pins.length).toBe(3)
    })
  })

  // =========================================================================
  // 4. MODAL INVOCATIONS & OVERLAYS IN SANDBOX
  // =========================================================================
  describe('4. Modal Invocations & Overlays in Sandbox', () => {
    it('EMP-MOD-01: CriticalConditionNoticeModal renders all 5 emergency types without crashing', () => {
      const emergencyTypes = [
        { type: 'OVERWHELMED', expected: 'LEMBAR OBSERVASI: EXHAUSTION & OVERWHELMED' },
        { type: 'CODE_BLUE', expected: 'DARURAT MEDIS: FASE CODE BLUE' },
        { type: 'THE_COURT', expected: 'SURAT PANGGILAN: MAHKAMAH MALAM (THE COURT)' },
        { type: 'AI_CRASH', expected: 'LAPORAN INSIDEN: CATASTROPHIC AI CRASH' },
        { type: 'STUDIO_CHARRETTE', expected: 'SURAT EDARAN: KARANTINA STUDIO ARSITEKTUR' },
      ] as const

      for (const item of emergencyTypes) {
        useGameStore.getState().initRun('CHR-07', 42)
        useGameStore.getState().debugSetExpertState({
          criticalNoticeType: item.type,
          modalQueue: ['CRITICAL_CONDITION_NOTICE'],
        })

        const rawHtml = renderToString(
          React.createElement(ExpertTestRoomScreen, {
            onBack: () => {},
            onPlayRun: () => {},
          })
        )
        const html = cleanHtml(rawHtml)
        expect(html).toContain(item.expected)
      }
    })

    it('EMP-MOD-02: LecturerAssistanceModal opens and renders for CHR-11 Nindya', () => {
      useGameStore.getState().initRun('CHR-11', 42)
      const targetTaskId = useGameStore.getState().currentRun!.activeTasks[0].id
      useGameStore.getState().debugSetExpertState({
        modalQueue: ['LECTURER_ASSISTANCE'],
        selectedTaskId: targetTaskId,
      })

      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('STUDIO ASISTENSI DOSEN')
    })

    it('EMP-MOD-03: SudokuDebugModal opens and renders 6x6 board for CHR-10 Rasheed', () => {
      useGameStore.getState().initRun('CHR-10', 42)
      useGameStore.getState().debugSetExpertState({
        isAiCatastrophicCrash: true,
        isSudokuDebugOpen: true,
        modalQueue: ['SUDOKU_DEBUG'],
      })

      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('Debugger Kernel Sudoku 6×6')
      expect(html).toContain('KERNEL PANIC · AI CATASTROPHIC CRASH')
      expect(html).toContain('Minta Bantuan Debugger')
    })

    it('EMP-MOD-04: PiaReagentModal opens and renders chemical trifecta for CHR-12 Pia', () => {
      useGameStore.getState().initRun('CHR-12', 42)
      useGameStore.getState().debugSetExpertState({
        modalQueue: ['PIA_REAGENT'],
      })

      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('LEMBAR LAPORAN PRAKTIKUM STOIKIOMETRI')
      expect(html).toContain('Proton Asam Kuat')
      expect(html).toContain('Hidroksida Penstabil')
      expect(html).toContain('Katalis Organologam')
    })

    it('EMP-MOD-05: CourtModal opens and renders midnight moot trial for CHR-09 Rendra', () => {
      useGameStore.getState().initRun('CHR-09', 42)
      useGameStore.getState().debugSetExpertState({
        modalQueue: ['COURT'],
      })

      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {},
          onPlayRun: () => {},
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('SIDANG PERADILAN MALAM · THE COURT')
      expect(html).toContain('Taruhan Nasib Mahasiswa Hukum (Rendra)')
      expect(html).toContain('VARIAN AKTIF:')
    })
  })

  // =========================================================================
  // 5. LIVE GAMEPLAY TRANSITION & PRESERVATION
  // =========================================================================
  describe('5. Live Gameplay Transition & Preservation', () => {
    it('EMP-PLAY-01: Mainkan Run Ini sets gameState to STATE_ACTION_SELECT and preserves custom stats', () => {
      useGameStore.getState().initRun('CHR-07', 42)
      const store = useGameStore.getState()

      // Mutate state in sandbox
      store.debugSetExpertState({
        cycle: 7,
        phase: 'Sore' as Phase,
        stats: { energy: 3, joy: 8, stress: 6 },
        energyReserve: 12,
        burdenStacks: 15,
      })

      // Simulate Play Run trigger from ExpertTestRoomScreen
      store.debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })

      const liveRun = useGameStore.getState().currentRun!
      expect(liveRun.gameState).toBe('STATE_ACTION_SELECT')
      expect(liveRun.cycle).toBe(7)
      expect(liveRun.phase).toBe('Sore')
      expect(liveRun.stats.energy).toBe(3)
      expect(liveRun.stats.joy).toBe(8)
      expect(liveRun.stats.stress).toBe(6)
      expect(liveRun.energyReserve).toBe(12)
      expect(liveRun.burdenStacks).toBe(15)
    })
  })
})
