import { Component, ErrorInfo, ReactNode, useEffect, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { AudioPlayer } from './components/AudioPlayer'
import { InitialPreloader } from './components/InitialPreloader'
import { StageContainer } from './components/StageContainer'
import type { CharacterId } from './data/types'
import { CharacterSelectScreen } from './screens/CharacterSelectScreen'
import { EndingScreen } from './screens/EndingScreen'
import { GameplayScreen } from './screens/GameplayScreen'
import { MainMenuScreen } from './screens/MainMenuScreen'
import { ExpertTestRoomScreen } from './screens/ExpertTestRoomScreen'
import { GameplayPrototypeScreen } from './prototype/GameplayPrototypeScreen'
import { StoryPrototypeScreen } from './prototype/StoryPrototypeScreen'
import { StoryDialoguePlayer } from './components/StoryDialoguePlayer'
import { useGameStore } from './store/useGameStore'

const screenTransitionVariants: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      duration: 0.28,
      ease: 'easeOut',
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.2,
      ease: 'easeIn',
    },
  },
}

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error | null
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('JadwalIn Uncaught Error:', error, errorInfo)
  }

  handleReset = () => {
    try {
      useGameStore.getState().quitToMainMenu()
    } catch {
      localStorage.removeItem('jadwalin-run')
    }
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#FAF6EE] text-[#3D2614]">
          <h2 className="text-2xl font-black mb-2 text-[#991B1B]">Terjadi Kendala Memuat Layar</h2>
          <p className="text-xs text-[#5C3D24] mb-4 max-w-md">
            Sistem mendeteksi inkonsistensi status sementara. Klik tombol di bawah untuk memulihkan dan kembali ke Menu Utama.
          </p>
          {this.state.error && (
            <pre className="text-xs text-red-800 bg-red-100/90 border border-red-300 p-4 rounded-xl max-w-2xl max-h-60 overflow-auto text-left font-mono mb-6 whitespace-pre-wrap select-text">
              {this.state.error.message}
              {'\n\n'}
              {this.state.error.stack}
            </pre>
          )}
          <button
            onClick={this.handleReset}
            className="px-6 py-3 rounded-xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] font-black text-sm shadow-sm cursor-pointer active:scale-95 transition-all relative overflow-hidden flat-sheen"
          >
            Kembali ke Menu Utama
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export function App() {
  const currentRun = useGameStore((s) => s.currentRun)
  const isTutorialMode = useGameStore((s) => s.isTutorialMode)
  const initRun = useGameStore((s) => s.initRun)
  const quitToMainMenu = useGameStore((s) => s.quitToMainMenu)

  const [isInitialLoading, setIsInitialLoading] = useState(() => {
    try {
      if (typeof window !== 'undefined' && (window.location.search.includes('preview=proto') || window.location.search.includes('preview=layout'))) return false
      if (typeof window !== 'undefined' && window.location.search.includes('preloader=1')) return true
      return !sessionStorage.getItem('jadwalin_initial_loaded')
    } catch {
      return false
    }
  })
  const [isCharSelect, setIsCharSelect] = useState(false)
  const [isMainMenu, setIsMainMenu] = useState(false)
  const [isStoryPrototype, setIsStoryPrototype] = useState(() => {
    try {
      return typeof window !== 'undefined' && window.location.search.includes('preview=story')
    } catch {
      return false
    }
  })
  const [isPrototype, setIsPrototype] = useState(() => {
    try {
      return typeof window !== 'undefined' && (window.location.search.includes('preview=proto') || window.location.search.includes('preview=layout'))
    } catch {
      return false
    }
  })
  const [isExpertTestRoom, setIsExpertTestRoom] = useState(() => {
    try {
      return typeof window !== 'undefined' && (window.location.search.includes('preview=expert') || window.location.search.includes('preview=lab'))
    } catch {
      return false
    }
  })

  // Idle prefetching for smoother initial card/board render
  useEffect(() => {
    const preloadAssets = [
      '/assets/bg/tabletop_game.webp',
      '/assets/cards/tek_01_pomodoro.webp',
      '/assets/cards/tek_02_task_chunking.webp',
      '/assets/cards/tek_03_temptation_bundling.webp',
      '/assets/cards/tek_04_zeigarnik.webp',
      '/assets/cards/tek_05_seinfeld.webp',
      '/assets/cards/tek_06_85_rule.webp',
      '/assets/cards/tek_07_ulysses.webp',
    ]
    const prefetch = () => {
      for (const src of preloadAssets) {
        const img = new Image()
        img.src = src
      }
    }
    if ('requestIdleCallback' in window) {
      (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(prefetch)
    } else {
      setTimeout(prefetch, 1200)
    }
  }, [])

  const handleStartNewRun = () => {
    setIsCharSelect(true)
    setIsMainMenu(false)
  }

  const handleSelectCharacter = (charId: CharacterId) => {
    setIsCharSelect(false)
    setIsMainMenu(false)
    initRun(charId)
  }

  const handleResumeRun = () => {
    setIsCharSelect(false)
    setIsMainMenu(false)
  }

  const handleStartInteractiveTutorial = () => {
    setIsCharSelect(false)
    setIsMainMenu(false)
  }

  const handleReturnToMainMenu = () => {
    try {
      if (typeof window !== 'undefined' && window.location.search.includes('preview=')) {
        const url = new URL(window.location.href)
        url.searchParams.delete('preview')
        window.history.replaceState({}, '', url.pathname + (url.search ? url.search : ''))
      }
    } catch {
      // ignore
    }
    quitToMainMenu()
    setIsCharSelect(false)
    setIsPrototype(false)
    setIsStoryPrototype(false)
    setIsExpertTestRoom(false)
    setIsMainMenu(true)
  }

  const getScreenKey = () => {
    if (isStoryPrototype) return 'story_prototype'
    if (typeof window !== 'undefined' && window.location.search.includes('preview=story')) return 'story_prototype'
    if (isPrototype) return 'prototype'
    if (typeof window !== 'undefined' && (window.location.search.includes('preview=proto') || window.location.search.includes('preview=layout'))) return 'prototype'
    if (isExpertTestRoom) return 'expert_test_room'
    if (typeof window !== 'undefined' && (window.location.search.includes('preview=expert') || window.location.search.includes('preview=lab'))) return 'expert_test_room'
    if (currentRun?.gameState === 'STATE_EXPERT_TEST_ROOM') return 'expert_test_room'
    if (isTutorialMode && currentRun) return 'gameplay'
    if (isMainMenu) return 'main_menu'
    if (isCharSelect) return 'char_select'
    if (typeof window !== 'undefined' && window.location.search.includes('preview=ending')) return 'ending'
    if (!currentRun) return 'main_menu'
    if (
      currentRun.gameState === 'STATE_RUN_COMPLETE' ||
      currentRun.gameState === 'STATE_GAME_OVER'
    ) {
      return 'ending'
    }
    if (
      (currentRun.gameState === 'STATE_SEMESTER_INIT' ||
        currentRun.gameState === 'STATE_CHAPTER_TRANSITION') &&
      currentRun.activeStoryId
    ) {
      return 'story_scene'
    }
    return 'gameplay'
  }

  const screenKey = getScreenKey()
  const audioScreen: 'menu' | 'game' | 'ending' =
    screenKey === 'gameplay' || screenKey === 'story_scene'
      ? 'game'
      : screenKey === 'ending'
      ? 'ending'
      : 'menu'

  return (
    <StageContainer>
      <AnimatePresence>
        {isInitialLoading && (
          <InitialPreloader
            onComplete={() => setIsInitialLoading(false)}
            freeze={typeof window !== 'undefined' && window.location.search.includes('freeze_preloader=1')}
          />
        )}
      </AnimatePresence>
      <AudioPlayer screen={audioScreen} />
      <ErrorBoundary>
        <AnimatePresence>
          {screenKey === 'char_select' && (
            <motion.div
              key="char_select"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <CharacterSelectScreen
                onSelectCharacter={handleSelectCharacter}
                onBack={() => setIsCharSelect(false)}
              />
            </motion.div>
          )}

          {screenKey === 'main_menu' && (
            <motion.div
              key="main_menu"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <MainMenuScreen
                onStartNewRun={handleStartNewRun}
                onResumeRun={handleResumeRun}
                onStartInteractiveTutorial={handleStartInteractiveTutorial}
                onOpenPrototype={() => setIsPrototype(true)}
                onOpenStoryPrototype={() => setIsStoryPrototype(true)}
                onOpenExpertTestRoom={() => {
                  setIsExpertTestRoom(true)
                  setIsMainMenu(false)
                }}
              />
            </motion.div>
          )}

          {screenKey === 'expert_test_room' && (
            <motion.div
              key="expert_test_room"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <ExpertTestRoomScreen
                onBack={() => {
                  setIsExpertTestRoom(false)
                  setIsMainMenu(true)
                }}
                onPlayRun={() => {
                  setIsExpertTestRoom(false)
                  setIsMainMenu(false)
                  setIsCharSelect(false)
                  useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })
                }}
                onReturnToMainMenu={handleReturnToMainMenu}
                onLaunchGameplay={() => {
                  setIsExpertTestRoom(false)
                  setIsMainMenu(false)
                  setIsCharSelect(false)
                  // Preserve active sandbox run state without resetting via initRun
                  useGameStore.getState().debugSetExpertState({ gameState: 'STATE_ACTION_SELECT' })
                }}
              />
            </motion.div>
          )}

          {screenKey === 'story_scene' && (
            <motion.div
              key={`story_${currentRun?.activeStoryId ?? 'active'}`}
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              {currentRun?.activeStoryId ? (
                <StoryDialoguePlayer
                  storyId={currentRun.activeStoryId}
                  characterId={currentRun.characterId}
                  onComplete={() => useGameStore.getState().dismissStoryAction()}
                />
              ) : (
                <GameplayScreen
                  onQuit={handleReturnToMainMenu}
                  onStartNewRun={handleStartNewRun}
                />
              )}
            </motion.div>
          )}

          {screenKey === 'story_prototype' && (
            <motion.div
              key="story_prototype"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <StoryPrototypeScreen onBackToMainMenu={handleReturnToMainMenu} />
            </motion.div>
          )}

          {screenKey === 'prototype' && (
            <motion.div
              key="prototype"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <GameplayPrototypeScreen onReturnToMainMenu={handleReturnToMainMenu} />
            </motion.div>
          )}

          {screenKey === 'ending' && (
            <motion.div
              key="ending"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <EndingScreen onReturnToMainMenu={handleReturnToMainMenu} />
            </motion.div>
          )}

          {screenKey === 'gameplay' && (
            <motion.div
              key="gameplay"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <GameplayScreen
                onQuit={handleReturnToMainMenu}
                onStartNewRun={handleStartNewRun}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </ErrorBoundary>
    </StageContainer>
  )
}

export default App

