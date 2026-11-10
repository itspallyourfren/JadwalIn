import { Component, ErrorInfo, ReactNode, Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { AudioPlayer } from './components/AudioPlayer'
import { InitialPreloader } from './components/InitialPreloader'
import { StageContainer } from './components/StageContainer'
import type { CharacterId } from './data/types'
import { MainMenuScreen } from './screens/MainMenuScreen'
import { CharacterSelectScreen } from './screens/CharacterSelectScreen'
import { CharacterBriefingScreen } from './screens/CharacterBriefingScreen'
import { GameplayScreen } from './screens/GameplayScreen'
import { EndingScreen } from './screens/EndingScreen'
import { StoryDialoguePlayer } from './components/StoryDialoguePlayer'
import { useGameStore } from './store/useGameStore'

// Lazy-loaded dev prototype screens
const GameplayPrototypeScreen = lazy(() =>
  import('./prototype/GameplayPrototypeScreen').then((m) => ({ default: m.GameplayPrototypeScreen }))
)
const StoryPrototypeScreen = lazy(() =>
  import('./prototype/StoryPrototypeScreen').then((m) => ({ default: m.StoryPrototypeScreen }))
)
const CardLabScreen = lazy(() =>
  import('./prototype/card_lab/CardLabScreen').then((m) => ({ default: m.CardLabScreen }))
)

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
  const [briefingCharId, setBriefingCharId] = useState<CharacterId | null>(null)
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
  const [isCardLab, setIsCardLab] = useState(() => {
    try {
      return typeof window !== 'undefined' && (window.location.search.includes('preview=cards') || window.location.search.includes('preview=card') || window.location.search.includes('preview=cardlab'))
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
      // Preload dev prototype screens during idle
      import('./prototype/GameplayPrototypeScreen')
      import('./prototype/StoryPrototypeScreen')
    }
    if ('requestIdleCallback' in window) {
      (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(prefetch)
    } else {
      setTimeout(prefetch, 1200)
    }
  }, [])

  const handleStartNewRun = () => {
    setBriefingCharId(null)
    setIsCharSelect(true)
    setIsMainMenu(false)
  }

  const handleProceedToBriefing = (charId: CharacterId) => {
    setBriefingCharId(charId)
    setIsCharSelect(false)
  }

  const handleBackToCharSelect = () => {
    setBriefingCharId(null)
    setIsCharSelect(true)
  }

  const handleConfirmStartBriefing = (charId: CharacterId) => {
    setBriefingCharId(null)
    setIsCharSelect(false)
    setIsMainMenu(false)
    initRun(charId)
  }

  const handleResumeRun = () => {
    setBriefingCharId(null)
    setIsCharSelect(false)
    setIsMainMenu(false)
  }

  const handleStartInteractiveTutorial = () => {
    setBriefingCharId(null)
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
    setBriefingCharId(null)
    setIsCharSelect(false)
    setIsPrototype(false)
    setIsStoryPrototype(false)
    setIsCardLab(false)
    setIsMainMenu(true)
  }

  const getScreenKey = () => {
    if (isCardLab) return 'card_lab'
    if (typeof window !== 'undefined' && (window.location.search.includes('preview=cards') || window.location.search.includes('preview=card') || window.location.search.includes('preview=cardlab'))) return 'card_lab'
    if (isStoryPrototype) return 'story_prototype'
    if (typeof window !== 'undefined' && window.location.search.includes('preview=story')) return 'story_prototype'
    if (isPrototype) return 'prototype'
    if (typeof window !== 'undefined' && (window.location.search.includes('preview=proto') || window.location.search.includes('preview=layout'))) return 'prototype'
    if (isTutorialMode && currentRun) return 'gameplay'
    if (isMainMenu) return 'main_menu'
    if (briefingCharId) return 'char_briefing'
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
        <Suspense fallback={null}>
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
                onProceedToBriefing={handleProceedToBriefing}
                onBack={() => setIsCharSelect(false)}
              />
            </motion.div>
          )}

          {screenKey === 'char_briefing' && briefingCharId && (
            <motion.div
              key={`char_briefing_${briefingCharId}`}
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <CharacterBriefingScreen
                characterId={briefingCharId}
                onBack={handleBackToCharSelect}
                onConfirmStart={handleConfirmStartBriefing}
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
                  key={currentRun.activeStoryId}
                  storyId={currentRun.activeStoryId}
                  characterId={currentRun.characterId}
                  onComplete={() => useGameStore.getState().dismissStoryAction()}
                />
              ) : null}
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

          {screenKey === 'card_lab' && (
            <motion.div
              key="card_lab"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
              style={{ willChange: 'opacity' }}
            >
              <CardLabScreen onBack={handleReturnToMainMenu} />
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
      </Suspense>
    </ErrorBoundary>
      {import.meta.env.DEV && screenKey === 'main_menu' && (
        <div className="absolute bottom-6 left-6 z-[9999] pointer-events-auto">
          <button
            type="button"
            onClick={() => setIsCardLab(true)}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs shadow-xl flex items-center gap-2 transition-all hover:scale-105 cursor-pointer border-2 border-amber-300"
            title="Buka Lab Eksperimen Visual Kartu"
          >
            <span>🧪</span>
            <span>Uji Visual Kartu (Code Lab)</span>
          </button>
        </div>
      )}
    </StageContainer>
  )
}

export default App

