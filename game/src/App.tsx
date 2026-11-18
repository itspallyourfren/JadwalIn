import { Component, ErrorInfo, ReactNode, Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, type Variants } from 'framer-motion'
import { AudioPlayer } from './components/AudioPlayer'
import { InitialPreloader } from './components/InitialPreloader'
import { StageContainer } from './components/StageContainer'
import type { CharacterId } from './data/types'
import { MainMenuScreen } from './screens/MainMenuScreen'
const CharacterSelectScreen = lazy(() =>
  import('./screens/CharacterSelectScreen').then((m) => ({ default: m.CharacterSelectScreen }))
)
const CharacterBriefingScreen = lazy(() =>
  import('./screens/CharacterBriefingScreen').then((m) => ({ default: m.CharacterBriefingScreen }))
)
const GameplayScreen = lazy(() =>
  import('./screens/GameplayScreen').then((m) => ({ default: m.GameplayScreen }))
)
const EndingScreen = lazy(() =>
  import('./screens/EndingScreen').then((m) => ({ default: m.EndingScreen }))
)
const StoryDialoguePlayer = lazy(() =>
  import('./components/StoryDialoguePlayer').then((m) => ({ default: m.StoryDialoguePlayer }))
)
import { AchievementToast } from './components/AchievementToast'
import { useGameStore } from './store/useGameStore'
import { useSettingsStore } from './store/useSettingsStore'

// Lazy-loaded dev prototype screens
const GameplayPrototypeScreen = lazy(() =>
  import('./prototype/GameplayPrototypeScreen').then((m) => ({ default: m.GameplayPrototypeScreen }))
)
const StoryPrototypeScreen = lazy(() =>
  import('./prototype/StoryPrototypeScreen').then((m) => ({ default: m.StoryPrototypeScreen }))
)
const AnnaBubblePreviewScreen = lazy(() =>
  import('./prototype/AnnaBubblePreviewScreen').then((m) => ({ default: m.AnnaBubblePreviewScreen }))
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

  const reducedMotion = useSettingsStore((s) => s.reducedMotion)
  const highContrast = useSettingsStore((s) => s.highContrast)
  const textScale = useSettingsStore((s) => s.textScale)
  const locale = useSettingsStore((s) => s.locale)

  // Sync accessibility classes and <html lang> to <html>
  useEffect(() => {
    const root = document.documentElement
    root.lang = locale
    if (reducedMotion) root.classList.add('reduced-motion')
    else root.classList.remove('reduced-motion')

    if (highContrast) root.classList.add('high-contrast')
    else root.classList.remove('high-contrast')

    root.classList.remove('text-scale-small', 'text-scale-normal', 'text-scale-large', 'text-scale-extra')
    if (textScale === 'Kecil') root.classList.add('text-scale-small')
    else if (textScale === 'Besar') root.classList.add('text-scale-large')
    else if (textScale === 'Ekstra') root.classList.add('text-scale-extra')
    else root.classList.add('text-scale-normal')
  }, [reducedMotion, highContrast, textScale, locale])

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
  const [isAnnaPrototype, setIsAnnaPrototype] = useState(() => {
    try {
      return typeof window !== 'undefined' && window.location.search.includes('preview=anna')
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

  // Idle prefetching for smoother initial card/board render
  useEffect(() => {
    const preloadAssets = [
      '/assets/bg/tabletop_game.webp',
      '/assets/cards/templates/frame_standar.webp',
      '/assets/cards/templates/frame_logical_fallacy.webp',
      '/assets/cards/illustrations/tek (1).webp',
      '/assets/cards/illustrations/tek (2).webp',
      '/assets/cards/illustrations/tek (3).webp',
      '/assets/cards/illustrations/tek (4).webp',
    ]
    const prefetch = () => {
      for (const src of preloadAssets) {
        const img = new Image()
        img.src = src
      }
      // Eagerly preload lazy game screens so transitions are chunk-ready (no blank flash)
      import('./screens/CharacterSelectScreen')
      import('./screens/CharacterBriefingScreen')
      import('./screens/GameplayScreen')
      import('./screens/EndingScreen')
      // Prototype screens: only preload in dev to avoid wasting prod bandwidth
      if (import.meta.env.DEV) {
        import('./prototype/GameplayPrototypeScreen')
        import('./prototype/StoryPrototypeScreen')
      }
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
    setIsAnnaPrototype(false)
    setIsMainMenu(true)
  }

  const getScreenKey = () => {
    if (isAnnaPrototype) return 'anna_prototype'
    if (typeof window !== 'undefined' && window.location.search.includes('preview=anna')) return 'anna_prototype'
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
    <MotionConfig reducedMotion={reducedMotion ? 'always' : 'never'}>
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
        {/* mode="wait": exit old screen fully before entering new one — eliminates double-layer blink & GPU overdraw */}
        <Suspense fallback={null}>
          <AnimatePresence mode="wait">
            {screenKey === 'char_select' && (
            <motion.div
              key="char_select"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
            >
              <AnimatePresence>
                <CharacterSelectScreen
                  onProceedToBriefing={handleProceedToBriefing}
                  onBack={() => setIsCharSelect(false)}
                />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                <CharacterBriefingScreen
                  characterId={briefingCharId}
                  onBack={handleBackToCharSelect}
                  onConfirmStart={handleConfirmStartBriefing}
                />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                <MainMenuScreen
                  onStartNewRun={handleStartNewRun}
                  onResumeRun={handleResumeRun}
                  onStartInteractiveTutorial={handleStartInteractiveTutorial}
                  onSelectRecommendedChar={handleProceedToBriefing}
                  onOpenPrototype={() => setIsPrototype(true)}
                  onOpenStoryPrototype={() => setIsStoryPrototype(true)}
                />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                {currentRun?.activeStoryId ? (
                  <StoryDialoguePlayer
                    key={currentRun.activeStoryId}
                    storyId={currentRun.activeStoryId}
                    characterId={currentRun.characterId}
                    onComplete={() => useGameStore.getState().dismissStoryAction()}
                  />
                ) : null}
              </AnimatePresence>
            </motion.div>
          )}

          {screenKey === 'anna_prototype' && (
            <motion.div
              key="anna_prototype"
              variants={screenTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full h-full absolute inset-0 overflow-hidden transform-gpu"
            >
              <AnimatePresence>
                <AnnaBubblePreviewScreen onReturnToMainMenu={handleReturnToMainMenu} />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                <StoryPrototypeScreen onBackToMainMenu={handleReturnToMainMenu} />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                <GameplayPrototypeScreen onReturnToMainMenu={handleReturnToMainMenu} />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                <EndingScreen onReturnToMainMenu={handleReturnToMainMenu} />
              </AnimatePresence>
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
            >
              <AnimatePresence>
                <GameplayScreen
                  onQuit={handleReturnToMainMenu}
                  onStartNewRun={handleStartNewRun}
                  onStartRecommendedChar={handleProceedToBriefing}
                />
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </Suspense>
      <AchievementToast />
    </ErrorBoundary>
    </StageContainer>
    </MotionConfig>
  )
}

export default App

