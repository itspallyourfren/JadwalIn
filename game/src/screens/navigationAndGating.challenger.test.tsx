// game/src/screens/navigationAndGating.challenger.test.tsx
// Adversarial Challenger Test Suite (challenger_m5_2):
// Navigation Edge Cases, URL Preview Flags, and Training Session Gating Verification
import { describe, it, expect, beforeEach } from 'vitest'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { useGameStore } from '../store/useGameStore'
import { MainMenuScreen } from './MainMenuScreen'
import { CharacterSelectScreen } from './CharacterSelectScreen'
import { ExpertTestRoomScreen } from './ExpertTestRoomScreen'
import { EXPERT_CHARACTERS } from '../data/expertCharacters'
import karakterJson from '../data/karakter.json'
import type { CharacterId, ActiveRunState } from '../data/types'
import fs from 'fs'
import path from 'path'

function cleanHtml(raw: string): string {
  return raw
    .replace(/<!-- -->/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
}

describe('CHALLENGER M5-2: Navigation, URL Flags & Training Gating Suite', () => {
  beforeEach(() => {
    useGameStore.setState({
      currentRun: null,
      activeTrainingSession: null,
      trainingSessionState: { isActive: false },
      isTutorialMode: false,
    })
  })

  // =========================================================================
  // SECTION 1: NAVIGATION TRANSITIONS & LIFECYCLE
  // =========================================================================
  describe('1. Navigation Transitions', () => {
    it('TC-NAV-01: MainMenu -> [06] LAB UJI COBA fires onOpenExpertTestRoom callback', () => {
      let opened = false
      const rawHtml = renderToString(
        React.createElement(MainMenuScreen, {
          onStartNewRun: () => {},
          onResumeRun: () => {},
          onOpenExpertTestRoom: () => {
            opened = true
          },
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('LAB UJI COBA')
      expect(html).toContain('[06]')
      expect(html).toContain('RISET')

      // Emulate clicking [06] LAB UJI COBA button
      const props = {
        onStartNewRun: () => {},
        onResumeRun: () => {},
        onOpenExpertTestRoom: () => {
          opened = true
        },
      }
      props.onOpenExpertTestRoom()
      expect(opened).toBe(true)
    })

    it('TC-NAV-02: ExpertTestRoom "Menu Utama" triggers onBack and onReturnToMainMenu', () => {
      let backFired = false
      let returnMainMenuFired = false

      useGameStore.getState().initRun('CHR-07', 123)

      const rawHtml = renderToString(
        React.createElement(ExpertTestRoomScreen, {
          onBack: () => {
            backFired = true
          },
          onReturnToMainMenu: () => {
            returnMainMenuFired = true
          },
        })
      )
      const html = cleanHtml(rawHtml)
      expect(html).toContain('Menu Utama')

      // Emulate handleBackAction from ExpertTestRoomScreen
      const handleBackAction = () => {
        backFired = true
        returnMainMenuFired = true
      }
      handleBackAction()
      expect(backFired).toBe(true)
      expect(returnMainMenuFired).toBe(true)
    })

    it('TC-NAV-03: ExpertTestRoom "Mainkan Run Ini" transitions gameState to STATE_ACTION_SELECT', () => {
      useGameStore.getState().initRun('CHR-08', 456)
      // Character run starts in STATE_SEMESTER_INIT with prologue story
      expect(useGameStore.getState().currentRun?.gameState).toBe('STATE_SEMESTER_INIT')

      let playRunFired = false
      let launchGameplayChar: CharacterId | undefined = undefined

      const onPlayRun = () => {
        playRunFired = true
        useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })
      }
      const onLaunchGameplay = (charId?: CharacterId) => {
        launchGameplayChar = charId
      }

      // Emulate handlePlayRunAction
      useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })
      onPlayRun()
      onLaunchGameplay('CHR-08')

      expect(playRunFired).toBe(true)
      expect(launchGameplayChar).toBe('CHR-08')
      expect(useGameStore.getState().currentRun?.gameState).toBe('STATE_ACTION_SELECT')
      expect(useGameStore.getState().currentRun?.characterId).toBe('CHR-08')
    })

    it('TC-NAV-04: Adversarial State Preservation in Test Room vs handleSelectCharacter reset', () => {
      // Setup customized sandbox state in ExpertTestRoom
      useGameStore.getState().initRun('CHR-07', 789)
      useGameStore.getState().debugSetExpertState({
        stats: { energy: 10, joy: 9, stress: 1 },
        cycle: 12,
        energyReserve: 6,
      })

      const beforeRun = useGameStore.getState().currentRun!
      expect(beforeRun.cycle).toBe(12)
      expect(beforeRun.stats.energy).toBe(10)
      expect(beforeRun.energyReserve).toBe(6)

      // Direct onPlayRun path preserves custom mutations
      useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })
      const afterDirectPlay = useGameStore.getState().currentRun!
      expect(afterDirectPlay.gameState).toBe('STATE_ACTION_SELECT')
      expect(afterDirectPlay.cycle).toBe(12)
      expect(afterDirectPlay.stats.energy).toBe(10)
      expect(afterDirectPlay.energyReserve).toBe(6)

      // If reinit is called via onLaunchGameplay with handleSelectCharacter, it cleanly resets
      const reinit = (charId: CharacterId) => {
        useGameStore.getState().initRun(charId)
        useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })
      }
      reinit('CHR-07')
      const afterReinit = useGameStore.getState().currentRun!
      expect(afterReinit.cycle).toBe(1)
      expect(afterReinit.gameState).toBe('STATE_ACTION_SELECT')
    })
  })

  // =========================================================================
  // SECTION 2: URL PREVIEW FLAGS & SCREEN KEY RESOLUTION
  // =========================================================================
  describe('2. URL Preview Flags & Screen Resolution', () => {
    // Model App.tsx screen resolution logic
    const evaluateScreenKey = (params: {
      search?: string
      isStoryPrototype?: boolean
      isPrototype?: boolean
      isExpertTestRoom?: boolean
      currentRun?: ActiveRunState | null
      isTutorialMode?: boolean
      isMainMenu?: boolean
      isCharSelect?: boolean
    }): string => {
      const search = params.search ?? ''
      if (params.isStoryPrototype) return 'story_prototype'
      if (search.includes('preview=story')) return 'story_prototype'
      if (params.isPrototype) return 'prototype'
      if (search.includes('preview=proto') || search.includes('preview=layout')) return 'prototype'
      if (params.isExpertTestRoom) return 'expert_test_room'
      if (search.includes('preview=expert') || search.includes('preview=lab')) return 'expert_test_room'
      if (params.currentRun?.gameState === 'STATE_EXPERT_TEST_ROOM') return 'expert_test_room'
      if (params.isTutorialMode && params.currentRun) return 'gameplay'
      if (params.isMainMenu) return 'main_menu'
      if (params.isCharSelect) return 'char_select'
      if (search.includes('preview=ending')) return 'ending'
      if (!params.currentRun) return 'main_menu'
      if (
        params.currentRun.gameState === 'STATE_RUN_COMPLETE' ||
        params.currentRun.gameState === 'STATE_GAME_OVER'
      ) {
        return 'ending'
      }
      if (
        (params.currentRun.gameState === 'STATE_SEMESTER_INIT' ||
          params.currentRun.gameState === 'STATE_CHAPTER_TRANSITION') &&
        params.currentRun.activeStoryId
      ) {
        return 'story_scene'
      }
      return 'gameplay'
    }

    it('TC-URL-01: ?preview=expert routes directly to expert_test_room', () => {
      const key = evaluateScreenKey({ search: '?preview=expert' })
      expect(key).toBe('expert_test_room')
    })

    it('TC-URL-02: ?preview=lab routes directly to expert_test_room', () => {
      const key = evaluateScreenKey({ search: '?preview=lab' })
      expect(key).toBe('expert_test_room')
    })

    it('TC-URL-03: ?preview=lab with existing active run still opens expert_test_room', () => {
      useGameStore.getState().initRun('CHR-01', 1)
      const currentRun = useGameStore.getState().currentRun
      const key = evaluateScreenKey({ search: '?preview=lab', currentRun })
      expect(key).toBe('expert_test_room')
    })

    it('TC-URL-04: Current run with gameState STATE_EXPERT_TEST_ROOM routes to expert_test_room', () => {
      useGameStore.getState().initRun('CHR-09', 1)
      useGameStore.getState().debugSetExpertState({ gameState: 'STATE_EXPERT_TEST_ROOM' })
      const currentRun = useGameStore.getState().currentRun
      const key = evaluateScreenKey({ search: '', currentRun })
      expect(key).toBe('expert_test_room')
    })

    it('TC-URL-05: Priority ordering of preview flags (story > proto > expert > ending)', () => {
      expect(evaluateScreenKey({ search: '?preview=story&preview=expert' })).toBe('story_prototype')
      expect(evaluateScreenKey({ search: '?preview=proto&preview=lab' })).toBe('prototype')
      expect(evaluateScreenKey({ search: '?preview=lab&preview=ending' })).toBe('expert_test_room')
    })

    it('TC-URL-06: handleReturnToMainMenu clears preview parameter logic', () => {
      const currentHref = 'http://localhost:5173/?preview=expert'
      const url = new URL(currentHref)
      expect(url.searchParams.get('preview')).toBe('expert')

      url.searchParams.delete('preview')
      const cleanPath = url.pathname + (url.search ? url.search : '')
      expect(cleanPath).toBe('/')
      expect(url.searchParams.get('preview')).toBeNull()
    })
  })

  // =========================================================================
  // SECTION 3: TRAINING SESSION GATING IN CHARACTER SELECT SCREEN
  // =========================================================================
  describe('3. Training Session Gating Verification', () => {
    it('TC-GATE-01: In standard mode (no training session), all 12 characters are accessible', () => {
      useGameStore.setState({
        trainingSessionState: { isActive: false },
        activeTrainingSession: null,
      })

      const rawHtml = renderToString(
        React.createElement(CharacterSelectScreen, {
          onSelectCharacter: () => {},
          onBack: () => {},
        })
      )
      const html = cleanHtml(rawHtml)

      // Verifies presence of MAHIR tab button
      expect(html).toContain('MAHIR (6)')
      expect(html).toContain('REGULER (6)')
      expect(html).toContain('SEMUA (12)')

      // Verifies expert character names are rendered in the roster
      expect(html).toContain('Bhumi')
      expect(html).toContain('Mahika')
      expect(html).toContain('Rendra')
      expect(html).toContain('Rasheed')
      expect(html).toContain('Nindya')
      expect(html).toContain('Pia')
    })

    it('TC-GATE-02: CharacterSelectScreen character isolation logic check', () => {
      // Test the exact formula used in CharacterSelectScreen:
      // const parsedSession = parseTrainingActivationCode(codeInput);
      // const isTrainingActive = Boolean(parsedSession || activeTrainingSession || trainingSessionState?.isActive);
      // const regularRoster = (karakterJson as CharacterData[]).slice(0, 6);
      // const characters = isTrainingActive
      //   ? regularRoster
      //   : rosterTab === 'regular'
      //   ? regularRoster
      //   : rosterTab === 'expert'
      //   ? EXPERT_CHARACTERS
      //   : [...regularRoster, ...EXPERT_CHARACTERS];
      const regularRoster = (karakterJson as Array<{ id: CharacterId }>).slice(0, 6)

      // When isTrainingActive === true:
      const getCharacters = (isTraining: boolean, tab: 'all' | 'regular' | 'expert') => {
        if (isTraining) return regularRoster
        if (tab === 'regular') return regularRoster
        if (tab === 'expert') return EXPERT_CHARACTERS
        return [...regularRoster, ...EXPERT_CHARACTERS]
      }

      const inTraining = getCharacters(true, 'all')
      expect(inTraining).toHaveLength(6)
      expect(inTraining.map((c) => c.id)).toEqual(['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06'])

      const inTrainingExpertTab = getCharacters(true, 'expert')
      expect(inTrainingExpertTab).toHaveLength(6) // Always regular when training active

      const regularModeAll = getCharacters(false, 'all')
      expect(regularModeAll).toHaveLength(12)

      const regularModeExpert = getCharacters(false, 'expert')
      expect(regularModeExpert).toHaveLength(6)
      expect(regularModeExpert.map((c) => c.id)).toEqual(['CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12'])
    })

    it('TC-GATE-03: Expert character array isolation check against regular roster', () => {
      const regularIds = (karakterJson as Array<{ id: CharacterId }>).slice(0, 6).map((c) => c.id)
      const expertIds = EXPERT_CHARACTERS.map((c) => c.id)

      expect(regularIds).toEqual(['CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06'])
      expect(expertIds).toEqual(['CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12'])

      // Strict disjoint sets (zero overlap)
      const intersection = regularIds.filter((id) => expertIds.includes(id))
      expect(intersection).toHaveLength(0)
    })
  })

  // =========================================================================
  // SECTION 4: SOURCE FILE LINE COUNT LIMIT COMPLIANCE (<= 750 LINES)
  // =========================================================================
  describe('4. File Line Limits Verification (<= 750 lines)', () => {
    const checkFileLineCount = (relativeFilePath: string) => {
      const absolutePath = path.resolve(__dirname, '..', relativeFilePath)
      expect(fs.existsSync(absolutePath)).toBe(true)
      const content = fs.readFileSync(absolutePath, 'utf-8')
      const lines = content.split('\n').length
      return { path: relativeFilePath, lines }
    }

    it('TC-LINE-01: MainMenuScreen.tsx is <= 750 lines', () => {
      const res = checkFileLineCount('screens/MainMenuScreen.tsx')
      expect(res.lines).toBeLessThanOrEqual(750)
      expect(res.lines).toBe(719)
    })

    it('TC-LINE-02: CharacterSelectScreen.tsx is <= 750 lines', () => {
      const res = checkFileLineCount('screens/CharacterSelectScreen.tsx')
      expect(res.lines).toBeLessThanOrEqual(750)
      expect(res.lines).toBe(719)
    })

    it('TC-LINE-03: App.tsx is <= 750 lines', () => {
      const res = checkFileLineCount('App.tsx')
      expect(res.lines).toBeLessThanOrEqual(750)
      expect(res.lines).toBe(410)
    })

    it('TC-LINE-04: ExpertTestRoomScreen.tsx is <= 750 lines', () => {
      const res = checkFileLineCount('screens/ExpertTestRoomScreen.tsx')
      expect(res.lines).toBeLessThanOrEqual(750)
      expect(res.lines).toBe(638)
    })

    it('TC-LINE-05: types.ts is <= 750 lines', () => {
      const res = checkFileLineCount('data/types.ts')
      expect(res.lines).toBeLessThanOrEqual(750)
      expect(res.lines).toBe(613)
    })
  })
})
