// src/components/StoryDialoguePlayer.tsx - Production-Grade Visual Novel Narrative Player
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Play, Pause, SkipForward } from 'lucide-react'
import { CrystalBackdrop } from './CrystalBackdrop'
import { soundManager } from './AudioPlayer'
import {
  getCharacterAsset,
  getEndingAsset,
  getCharacterExpressionAsset,
  getNpcAsset,
  getPlayableCharacterIdFromName,
} from '../data/assetMap'
import { getStorySceneLines } from '../engine/story'
import { useSettingsStore } from '../store/useSettingsStore'
import karakterJson from '../data/karakter.json'
import type { CharacterId, StoryDialogueLine, StorySpriteExpression } from '../data/types'

const SPRITE_TRANSITION = {
  opacity: { duration: 0.28, ease: 'easeInOut' as const },
  filter: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  scale: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  y: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
}

interface StoryDialoguePlayerProps {
  storyId: string
  characterId: CharacterId
  onComplete: () => void
  onSkipScene?: () => void
  allowFastSkipPreference?: boolean
}

export const StoryDialoguePlayer: React.FC<StoryDialoguePlayerProps> = ({
  storyId,
  characterId,
  onComplete,
  onSkipScene,
  allowFastSkipPreference = true,
}) => {
  const [dialogueIndex, setDialogueIndex] = useState<number>(0)
  const [displayedText, setDisplayedText] = useState<string>('')
  const [isTyping, setIsTyping] = useState<boolean>(false)
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false)
  const isStoryEnabled = useSettingsStore((s) => s.isStoryEnabled)
  const setStoryEnabled = useSettingsStore((s) => s.setStoryEnabled)
  const [feedbackToast, setFeedbackToast] = useState<string | null>(null)
  const hasCompletedRef = useRef<boolean>(false)

  const charAsset = getCharacterAsset(characterId)
  const charData = karakterJson.find((c) => c.id === characterId) ?? karakterJson[0]

  const sceneLines: StoryDialogueLine[] = useMemo(() => {
    return getStorySceneLines(storyId)
  }, [storyId])

  const currentLine: StoryDialogueLine | undefined = sceneLines[dialogueIndex]

  // Track the protagonist's last active spoken expression
  const [lastProtagonistExpression, setLastProtagonistExpression] = useState<StorySpriteExpression>('Biasa')

  useEffect(() => {
    if (currentLine && (currentLine.Posisi_Sprite === 'Kiri' || currentLine.Nama_Pembicara === charData.name)) {
      if (currentLine.Ekspresi_Sprite) {
        setLastProtagonistExpression(currentLine.Ekspresi_Sprite as StorySpriteExpression)
      }
    }
  }, [currentLine, charData.name])

  // Track interlocutors' latest active spoken expressions (keyed by speaker name)
  const [interlocutorExpressions, setInterlocutorExpressions] = useState<Record<string, StorySpriteExpression>>({})

  useEffect(() => {
    if (!currentLine) return
    const isRight =
      currentLine.Posisi_Sprite === 'Kanan' ||
      (currentLine.Nama_Pembicara !== 'Narator' &&
        currentLine.Nama_Pembicara !== 'Narasi Penutup' &&
        currentLine.Nama_Pembicara !== charData.name)

    if (isRight && currentLine.Ekspresi_Sprite) {
      setInterlocutorExpressions((prev) => ({
        ...prev,
        [currentLine.Nama_Pembicara]: currentLine.Ekspresi_Sprite as StorySpriteExpression,
      }))
    }
  }, [currentLine, charData.name])

  // Typewriter timer reference
  const typewriterTimerRef = useRef<NodeJS.Timeout | null>(null)

  const clearTypewriter = useCallback(() => {
    if (typewriterTimerRef.current) {
      clearInterval(typewriterTimerRef.current)
      typewriterTimerRef.current = null
    }
  }, [])

  useEffect(() => {
    return () => clearTypewriter()
  }, [clearTypewriter])

  // Typewriter animation
  useEffect(() => {
    clearTypewriter()
    if (!currentLine) {
      setDisplayedText('')
      setIsTyping(false)
      return
    }

    const fullText = currentLine.Teks_Dialog
    setDisplayedText('')
    setIsTyping(true)

    let charIndex = 0
    typewriterTimerRef.current = setInterval(() => {
      charIndex += 1
      setDisplayedText(fullText.slice(0, charIndex))
      if (charIndex >= fullText.length) {
        clearTypewriter()
        setIsTyping(false)
      }
    }, 18)

    return () => clearTypewriter()
  }, [currentLine, clearTypewriter])

  // Safety auto-skip jika scene tidak memiliki baris dialog
  useEffect(() => {
    if (!storyId || sceneLines.length === 0) {
      if (!hasCompletedRef.current) {
        hasCompletedRef.current = true
        onComplete()
      }
    }
  }, [storyId, sceneLines.length, onComplete])

  // Advance dialogue handler
  const handleNextDialogue = useCallback(() => {
    if (hasCompletedRef.current) return
    if (isTyping && currentLine) {
      clearTypewriter()
      setDisplayedText(currentLine.Teks_Dialog)
      setIsTyping(false)
      soundManager.playSfx('click')
      return
    }

    if (dialogueIndex < sceneLines.length - 1) {
      soundManager.playSfx('click')
      setDialogueIndex((prev) => prev + 1)
    } else {
      hasCompletedRef.current = true
      clearTypewriter()
      soundManager.playSfx('card')
      onComplete()
    }
  }, [isTyping, currentLine, dialogueIndex, sceneLines.length, clearTypewriter, onComplete])

  // Auto-Play timer
  useEffect(() => {
    if (!isAutoPlay || isTyping || !currentLine || hasCompletedRef.current) return
    const timer = setTimeout(() => {
      handleNextDialogue()
    }, 2800)
    return () => clearTimeout(timer)
  }, [isAutoPlay, isTyping, currentLine, handleNextDialogue])

  // Skip scene handler
  const handleSkip = useCallback(() => {
    if (hasCompletedRef.current) return
    hasCompletedRef.current = true
    clearTypewriter()
    soundManager.playSfx('click')
    if (onSkipScene) {
      onSkipScene()
    } else {
      onComplete()
    }
  }, [clearTypewriter, onSkipScene, onComplete])

  // Keyboard navigation: Space/Enter = next, Esc = skip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault()
        handleNextDialogue()
      } else if (e.code === 'Escape') {
        e.preventDefault()
        handleSkip()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleNextDialogue, handleSkip])

  // Toggle fast skip preference via Settings Store
  const handleToggleFastSkip = (skipChecked: boolean) => {
    setStoryEnabled(!skipChecked)
    soundManager.playSfx('click')
    setFeedbackToast(
      skipChecked
        ? 'Opsi Aktif: Ke depannya game akan langsung masuk babak tanpa jeda cerita.'
        : 'Opsi Nonaktif: Cerita akan selalu ditayangkan setiap perpindahan babak.'
    )
    setTimeout(() => setFeedbackToast(null), 2800)
  }

  // Interlocutor detection (tracks active or latest right-side speaker in multi-NPC scenes)
  const interlocutorName = useMemo(() => {
    const isRightLine = (line: StoryDialogueLine) =>
      line.Posisi_Sprite === 'Kanan' ||
      (line.Nama_Pembicara !== 'Narator' &&
        line.Nama_Pembicara !== 'Narasi Penutup' &&
        line.Nama_Pembicara !== charData.name)

    if (currentLine && isRightLine(currentLine)) {
      return currentLine.Nama_Pembicara
    }
    for (let i = dialogueIndex - 1; i >= 0; i--) {
      if (sceneLines[i] && isRightLine(sceneLines[i])) {
        return sceneLines[i].Nama_Pembicara
      }
    }
    const firstRightLine = sceneLines.find(isRightLine)
    return firstRightLine?.Nama_Pembicara ?? 'Lawan Bicara'
  }, [currentLine, dialogueIndex, sceneLines, charData.name])

  const sceneContextText = useMemo(() => {
    return sceneLines.map((l) => `${l.Teks_Dialog} ${l.Catatan_Konteks ?? ''}`).join(' ')
  }, [sceneLines])

  const hasNpcInScene = useMemo(() => {
    return sceneLines.some(
      (line) =>
        line.Posisi_Sprite === 'Kanan' ||
        (line.Nama_Pembicara !== 'Narator' &&
          line.Nama_Pembicara !== 'Narasi Penutup' &&
          line.Nama_Pembicara !== charData.name)
    )
  }, [sceneLines, charData.name])

  const isNarrator =
    currentLine?.Nama_Pembicara === 'Narator' ||
    currentLine?.Nama_Pembicara === 'Narasi Penutup' ||
    currentLine?.Posisi_Sprite === 'None'
  const isSpeakerLeft = currentLine?.Posisi_Sprite === 'Kiri' || currentLine?.Nama_Pembicara === charData.name
  const isSpeakerRight = currentLine?.Posisi_Sprite === 'Kanan' || (currentLine && !isNarrator && !isSpeakerLeft)

  // Dynamic Background
  const sceneBackground = useMemo(() => {
    if (currentLine?.Kategori === 'Ending_Universal' && currentLine?.Kondisi_Pemicu) {
      return getEndingAsset(currentLine.Kondisi_Pemicu).image
    }
    if (currentLine?.Kategori === 'Ending_Epilogue') {
      return charAsset.bg
    }
    if (currentLine?.Kondisi_Pemicu === 'Kewalahan') return '/assets/bg/tabletop_game.webp'
    if (currentLine?.Kondisi_Pemicu === 'Santai') return '/assets/bg/bg_college_time.webp'
    return charAsset.bg
  }, [currentLine, charAsset.bg])

  const characterExpressionSrc = getCharacterExpressionAsset(characterId, lastProtagonistExpression)
  const interlocutorCharId = getPlayableCharacterIdFromName(interlocutorName)
  const activeInterlocutorExpression = interlocutorExpressions[interlocutorName] ?? 'Biasa'
  const rightSpriteSrc = interlocutorCharId
    ? getCharacterExpressionAsset(interlocutorCharId, activeInterlocutorExpression)
    : getNpcAsset(interlocutorName, sceneContextText)

  // Lightweight visual effects & atmosphere mood
  const currentExpressionLower = currentLine?.Ekspresi_Sprite?.toLowerCase() ?? ''
  const isHighTension =
    currentLine?.Kondisi_Pemicu === 'Kewalahan' ||
    ['panik', 'marah', 'menangis', 'tertekan', 'terpukul', 'code_blue'].includes(currentExpressionLower)
  const isCodeBlue = currentExpressionLower === 'code_blue'
  const isWarmMood =
    currentLine?.Kondisi_Pemicu === 'Santai' ||
    ['hangat', 'senang', 'bangga'].includes(currentExpressionLower)

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#2A1810]">
      {/* 1. Latar Belakang Kristal / Suasana */}
      <CrystalBackdrop src={sceneBackground} />

      {/* 1b. Dynamic Ambient Mood Tint (Lightweight pure CSS overlay) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-15 transition-all duration-700 ${
          isCodeBlue
            ? 'bg-cyan-950/20 shadow-[inset_0_0_140px_rgba(6,182,212,0.25)]'
            : isHighTension
            ? 'bg-rose-950/15 shadow-[inset_0_0_140px_rgba(190,18,60,0.22)]'
            : isWarmMood
            ? 'bg-amber-950/10 shadow-[inset_0_0_120px_rgba(245,158,11,0.12)]'
            : 'bg-transparent'
        }`}
      />

      {/* 2. Top Bar Minimalis (Auto, Lewati [Esc], dan Fast Skip Checkbox) */}
      <div className="absolute top-4 right-6 z-50 flex items-center gap-3 pointer-events-auto">
        {allowFastSkipPreference && (
          <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6EE]/90 border border-[#D4C3A3] text-[11px] font-bold text-[#5C3D28] cursor-pointer hover:bg-[#FAF6EE] shadow-sm">
            <input
              type="checkbox"
              checked={!isStoryEnabled}
              onChange={(e) => handleToggleFastSkip(e.target.checked)}
              className="w-3.5 h-3.5 rounded border-[#8C6D53] accent-[#3D2614] cursor-pointer"
            />
            <span>Lewati Otomatis</span>
          </label>
        )}

        <button
          onClick={() => {
            soundManager.playSfx('click')
            setIsAutoPlay(!isAutoPlay)
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border shadow-sm cursor-pointer transition-all active:scale-95 ${
            isAutoPlay
              ? 'bg-[#B45309] text-[#FAF6EE] border-[#D4AF37]'
              : 'bg-[#FAF6EE]/95 text-[#5C3D28] border-[#D4C3A3] hover:bg-[#FAF6EE]'
          }`}
        >
          {isAutoPlay ? <Pause size={12} /> : <Play size={12} />}
          <span>{isAutoPlay ? 'Auto ON' : 'Auto'}</span>
        </button>

        <button
          onClick={handleSkip}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6EE]/95 hover:bg-[#FAF6EE] text-[#5C3D28] border-2 border-[#D4C3A3] font-black text-xs uppercase tracking-wider shadow-sm cursor-pointer transition-all active:scale-95"
        >
          <SkipForward size={12} />
          <span>Lewati [Esc]</span>
        </button>
      </div>

      {/* 3. Stage Karakter 16:9 (Z-10, Berdiri di Balik Meja Belajar) */}
      <div
        className={`absolute inset-0 pointer-events-none z-10 flex items-end pb-0 overflow-hidden ${
          !hasNpcInScene ? 'justify-center' : 'justify-between px-14'
        }`}
      >
        {/* Karakter Protagonis (Kiri) */}
        <div
          className={`relative h-[1020px] flex items-end justify-center transition-all duration-500 ${
            !hasNpcInScene ? 'w-[780px]' : 'w-[680px]'
          }`}
        >
          {!isNarrator && (
            <div className="relative w-full h-full flex items-end justify-center">
              <AnimatePresence mode="sync">
                <motion.img
                  key={`sprite-protagonist-${characterId}-${lastProtagonistExpression}`}
                  src={characterExpressionSrc}
                  alt={`${charData.name} - ${lastProtagonistExpression}`}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    filter: isSpeakerLeft ? 'brightness(1) contrast(1)' : 'brightness(0.55) contrast(0.92)',
                    scale: isSpeakerLeft ? 1.025 : 0.975,
                    y: isSpeakerLeft ? 0 : 14,
                  }}
                  exit={{ opacity: 0 }}
                  transition={SPRITE_TRANSITION}
                  className="absolute bottom-0 h-full w-auto object-contain origin-bottom drop-shadow-[0_16px_28px_rgba(20,10,5,0.65)] will-change-transform"
                />
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Karakter NPC / Lawan Bicara (Kanan) */}
        {hasNpcInScene && !isNarrator && (
          <div className="relative w-[680px] h-[1020px] flex items-end justify-center">
            <div className="relative w-full h-full flex items-end justify-center">
              <AnimatePresence mode="sync">
                <motion.img
                  key={`sprite-right-${interlocutorName}-${activeInterlocutorExpression}-${rightSpriteSrc}`}
                  src={rightSpriteSrc}
                  alt={`${interlocutorName} - ${activeInterlocutorExpression}`}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    filter: isSpeakerRight ? 'brightness(1) contrast(1)' : 'brightness(0.55) contrast(0.92)',
                    scale: isSpeakerRight ? 1.025 : 0.975,
                    y: isSpeakerRight ? 0 : 14,
                  }}
                  exit={{ opacity: 0 }}
                  transition={SPRITE_TRANSITION}
                  className="absolute bottom-0 h-full w-auto object-contain origin-bottom drop-shadow-[0_16px_28px_rgba(20,10,5,0.65)] scale-x-[-1] will-change-transform"
                />
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>

      {/* 4. Permukaan Meja Belajar Akademik (Z-20, Menutup Garis Pinggang Karakter) */}
      <div className="absolute inset-x-0 bottom-0 h-[180px] z-20 pointer-events-none bg-[#24140D] border-t-4 border-[#5C3D28] shadow-[0_-14px_32px_rgba(15,8,4,0.75)] flex flex-col justify-between">
        <div className="w-full flex flex-col">
          <div className="h-2 w-full bg-[#3D2614] border-b border-[#180C07]" />
          <div className="h-1 w-full bg-[#5C3D28]/40" />
        </div>
        <div className="h-2 w-full bg-[#180C07]" />
      </div>

      {/* 5. Kotak Dialog Kertas Memo di Bagian Bawah (Z-30, di Atas Meja Belajar) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 w-full max-w-5xl px-4">
        <motion.div
          key={`dialogue-box-${dialogueIndex}`}
          animate={isHighTension ? { x: [0, -3, 3, -2, 2, 0] } : { x: 0 }}
          transition={{ duration: 0.22, ease: 'easeInOut' }}
          onClick={handleNextDialogue}
          className="relative w-full rounded-2xl bg-[#FAF6EE] border-3 border-[#8C6D53] p-6 shadow-2xl cursor-pointer hover:border-[#3D2614] transition-all select-none"
        >
          {/* Badge Pembicara */}
          <div className="absolute -top-4.5 left-7 flex items-center gap-2">
            <div className="px-4 py-1.5 rounded-lg bg-[#3D2614] border-2 border-[#8C6D53] shadow-md flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-sm font-black text-[#FAF6EE] tracking-wide uppercase">
                {currentLine?.Nama_Pembicara ?? 'Narator'}
              </span>
            </div>

            {currentLine?.Ekspresi_Sprite && currentLine.Ekspresi_Sprite !== 'Biasa' && (
              <span className="px-2.5 py-1 rounded-md bg-[#EADBCE] text-[#5C3D28] text-[10px] font-black uppercase tracking-wider border border-[#CBB59D]">
                {currentLine.Ekspresi_Sprite}
              </span>
            )}
          </div>

          {/* Isi Percakapan (Typewriter Display) */}
          <div className="min-h-[76px] flex items-center pt-2">
            <p className="text-xl font-extrabold text-[#3D2614] leading-relaxed tracking-tight">
              {displayedText}
              {isTyping && <span className="inline-block w-2 h-5 bg-[#3D2614] ml-1 animate-pulse" />}
            </p>
          </div>

          {/* Footer Bar Dialog: Bersih, hanya petunjuk lanjut */}
          <div className="flex items-center justify-end pt-2 mt-1 text-xs">
            <span className="text-[11px] font-black text-[#8C6D53] animate-bounce">
              Klik / Spasi untuk Lanjut ▼
            </span>
          </div>
        </motion.div>
      </div>

      {/* 6. Feedback Toast */}
      <AnimatePresence>
        {feedbackToast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl bg-[#3D2614] text-[#FAF6EE] border-2 border-[#D4AF37] shadow-xl text-xs font-black flex items-center gap-2.5"
          >
            <CheckCircle2 size={16} className="text-[#D4AF37]" />
            <span>{feedbackToast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
