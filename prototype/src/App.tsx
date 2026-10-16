import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AudioPlayer } from './components/AudioPlayer'
import { StageContainer } from './components/StageContainer'
import type { CharacterId } from './data/types'
import { CharacterSelectScreen } from './screens/CharacterSelectScreen'
import { EndingScreen } from './screens/EndingScreen'
import { GameplayScreen } from './screens/GameplayScreen'
import { MainMenuScreen } from './screens/MainMenuScreen'
import { useGameStore } from './store/useGameStore'

const screenTransitionVariants = {
  initial: { opacity: 0, x: 28 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -28 },
}

export function App() {
  const currentRun = useGameStore((s) => s.currentRun)
  const initRun = useGameStore((s) => s.initRun)
  const quitToMainMenu = useGameStore((s) => s.quitToMainMenu)

  const [isCharSelect, setIsCharSelect] = useState(false)

  const handleStartNewRun = () => {
    setIsCharSelect(true)
  }

  const handleSelectCharacter = (charId: CharacterId) => {
    setIsCharSelect(false)
    initRun(charId)
  }

  const handleResumeRun = () => {
    setIsCharSelect(false)
  }

  const handleReturnToMainMenu = () => {
    quitToMainMenu()
    setIsCharSelect(false)
  }

  const getScreenKey = () => {
    if (isCharSelect) return 'char_select'
    if (!currentRun) return 'main_menu'
    if (
      currentRun.gameState === 'STATE_RUN_COMPLETE' ||
      currentRun.gameState === 'STATE_GAME_OVER'
    ) {
      return 'ending'
    }
    return 'gameplay'
  }

  const screenKey = getScreenKey()
  const audioScreen: 'menu' | 'game' | 'ending' = screenKey === 'gameplay' ? 'game' : screenKey === 'ending' ? 'ending' : 'menu'

  return (
    <StageContainer>
      <AudioPlayer screen={audioScreen} />
      <AnimatePresence mode="wait">
        <motion.div
          key={screenKey}
          variants={screenTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="w-full h-full relative overflow-hidden"
        >
          {screenKey === 'char_select' && (
            <CharacterSelectScreen
              onSelectCharacter={handleSelectCharacter}
              onBack={() => setIsCharSelect(false)}
            />
          )}
          {screenKey === 'main_menu' && (
            <MainMenuScreen
              onStartNewRun={handleStartNewRun}
              onResumeRun={handleResumeRun}
            />
          )}
          {screenKey === 'ending' && (
            <EndingScreen onReturnToMainMenu={handleReturnToMainMenu} />
          )}
          {screenKey === 'gameplay' && (
            <GameplayScreen
              onQuit={handleReturnToMainMenu}
              onStartNewRun={handleStartNewRun}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </StageContainer>
  )
}

export default App
