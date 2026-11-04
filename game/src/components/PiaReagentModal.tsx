// game/src/components/PiaReagentModal.tsx
// On-Screen Tabletop Chemistry Lab Mode for Pia (CHR-12)
import React, { useState, useMemo, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Sparkles, AlertCircle, CheckCircle2,
  RotateCcw, BookOpen, X, Check, Play,
} from 'lucide-react'
import { soundManager } from './AudioPlayer'
import type { ActiveRunState } from '../data/types'
import {
  synthesizePiaReagents, REACTION_DEFINITIONS,
  type ReagentType, type ChemicalReactionResult,
} from '../engine/expertMechanics'
import { useGameStore } from '../store/useGameStore'
import { PIA_LAB_ASSETS } from '../data/assetMap'

export interface PiaReagentModalProps {
  isOpen: boolean
  run: ActiveRunState
  onSynthesize?: (reagents: [ReagentType, ReagentType, ReagentType]) => void
  onClose?: () => void
}

const REAGENT_ASSET_MAP: Record<ReagentType, string> = {
  'H+': PIA_LAB_ASSETS.reagentHPlus,
  'OH-': PIA_LAB_ASSETS.reagentOHMinus,
  Cat: PIA_LAB_ASSETS.reagentCatalyst,
}

// 9-Card Hand Pool: 3 H+, 3 OH-, 3 Cat
const HAND_REAGENT_POOL: ReagentType[] = [
  'H+', 'H+', 'H+',
  'OH-', 'OH-', 'OH-',
  'Cat', 'Cat', 'Cat',
]

// Card & Slot Geometry (Matched to CardFan.tsx physics)
const CARD_SIZE = 224
const HOVER_LIFT = 76
const SLOT_SPACING_X = 236
const SLOT_TARGET_Y = -268
const PLAY_THRESHOLD_Y = -75
const PLAY_THRESHOLD_VELOCITY = -480

function getNineCardFanTransform(index: number, total: number) {
  const offset = index - (total - 1) / 2
  const groupIndex = Math.floor(index / 3) - 1 // -1 (H+), 0 (OH-), +1 (Cat)
  const rotate = offset * 4.5
  const x = offset * 132 + groupIndex * 28
  const y = Math.abs(offset) * 6.5
  return { rotate, x, y }
}

export const PiaReagentModal: React.FC<PiaReagentModalProps> = ({
  isOpen,
  run: _run,
  onSynthesize,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion()
  const [selectedCardIndices, setSelectedCardIndices] = useState<number[]>([])
  const [hoveredHandIndex, setHoveredHandIndex] = useState<number | null>(null)
  const [showCodex, setShowCodex] = useState(false)
  const [isSynthesizing, setIsSynthesizing] = useState(false)

  // Deterministic slight tilt per thrown card index (like CardFan pileTransforms)
  const slotTilts = useRef<number[]>([-3.5, 2.5, -2.0, 3.0, -2.5, 3.5, -3.0, 2.0, -2.5])

  if (!isOpen) return null

  const slots: [ReagentType | null, ReagentType | null, ReagentType | null] = [
    selectedCardIndices[0] !== undefined ? HAND_REAGENT_POOL[selectedCardIndices[0]] : null,
    selectedCardIndices[1] !== undefined ? HAND_REAGENT_POOL[selectedCardIndices[1]] : null,
    selectedCardIndices[2] !== undefined ? HAND_REAGENT_POOL[selectedCardIndices[2]] : null,
  ]

  const activeReaction = useMemo<ChemicalReactionResult | null>(() => {
    if (!slots[0] || !slots[1] || !slots[2]) return null
    try {
      return synthesizePiaReagents([slots[0], slots[1], slots[2]])
    } catch {
      return null
    }
  }, [slots[0], slots[1], slots[2]])

  const handleThrowOrReturnCard = (handIndex: number) => {
    if (isSynthesizing) return
    soundManager.playSfx('card')
    setSelectedCardIndices((prev) => {
      if (prev.includes(handIndex)) {
        return prev.filter((idx) => idx !== handIndex)
      }
      if (prev.length >= 3) {
        return [prev[0], prev[1], handIndex]
      }
      return [...prev, handIndex]
    })
  }

  const handleRemoveSlot = (slotIdx: number) => {
    if (isSynthesizing || selectedCardIndices[slotIdx] === undefined) return
    soundManager.playCue('cancel')
    setSelectedCardIndices((prev) => prev.filter((_, i) => i !== slotIdx))
  }

  const handleReset = () => {
    if (isSynthesizing || selectedCardIndices.length === 0) return
    soundManager.playCue('cancel')
    setSelectedCardIndices([])
  }

  const handleQuickFill = (reagents: [ReagentType, ReagentType, ReagentType]) => {
    if (isSynthesizing) return
    soundManager.playSfx('card')
    const picked: number[] = []
    for (const r of reagents) {
      const idx = HAND_REAGENT_POOL.findIndex((type, i) => type === r && !picked.includes(i))
      if (idx !== -1) picked.push(idx)
    }
    setSelectedCardIndices(picked)
    setShowCodex(false)
  }

  const handleConfirmSynthesize = () => {
    if (!slots[0] || !slots[1] || !slots[2] || isSynthesizing) return
    setIsSynthesizing(true)
    soundManager.playSfx('stamp_high')

    setTimeout(() => {
      if (onSynthesize) {
        onSynthesize([slots[0]!, slots[1]!, slots[2]!])
      } else {
        useGameStore.getState().synthesizePiaReaction([slots[0]!, slots[1]!, slots[2]!])
      }
      setIsSynthesizing(false)
      onClose?.()
    }, 600)
  }

  const cardTransition = shouldReduceMotion
    ? { duration: 0.16, ease: 'easeOut' as const }
    : { damping: 28, mass: 0.9, stiffness: 320, type: 'spring' as const }

  return (
    <div
      aria-label="LEMBAR LAPORAN PRAKTIKUM STOIKIOMETRI"
      className="fixed inset-0 z-[25] pointer-events-none flex flex-col justify-end p-6 select-none overflow-hidden"
    >
      <span className="sr-only">LEMBAR LAPORAN PRAKTIKUM STOIKIOMETRI</span>

      {/* ===================================================================== */}
      {/* MAIN TABLETOP STAGE: REACTION EFFECT BAR + 3 SLOTS + 9-CARD FAN       */}
      {/* ===================================================================== */}
      <div
        className="relative h-[520px] w-full flex items-end justify-center select-none"
        onMouseLeave={() => setHoveredHandIndex(null)}
      >
        {/* 1. COMPACT REACTION EFFECT BAR (Only appears above the 3 boxes when 3 cards are thrown) */}
        <AnimatePresence>
          {activeReaction && (
            <motion.div
              key={activeReaction.key}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              style={{ bottom: 472 }}
              className="pointer-events-auto absolute left-1/2 -translate-x-1/2 z-30 w-[820px] bg-[#FAF6EE]/95 border-3 border-[#362217] rounded-2xl shadow-2xl px-5 py-3 flex items-center gap-4"
            >
              {/* Erlenmeyer Icon + Reaction Title */}
              <div className="flex items-center gap-3 shrink-0 pr-4 border-r-2 border-[#D4C3A3]">
                <img
                  src={PIA_LAB_ASSETS.apparatusErlenmeyer}
                  alt="Reaksi"
                  className="w-12 h-12 object-contain drop-shadow-sm"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles size={16} className="text-[#D97706] shrink-0" />
                    <span className="text-xs font-black uppercase tracking-wider text-[#B45309]">
                      {slots.map((s) => `[${s}]`).join(' + ')}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#241711] tracking-tight leading-snug">
                    {activeReaction.name}
                  </h3>
                </div>
              </div>

              {/* Compact Positive & Negative Effect Chips */}
              <div className="flex-1 grid grid-cols-2 gap-2.5">
                <div className="px-3 py-2 rounded-xl border-2 border-[#16A34A] bg-[#16A34A]/10 flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                  <p className="text-sm font-black text-[#14532D] leading-snug">
                    {activeReaction.positiveEffect}
                  </p>
                </div>

                <div className="px-3 py-2 rounded-xl border-2 border-rose-400 bg-rose-50 flex items-center gap-2">
                  <AlertCircle size={18} className="text-rose-600 shrink-0" />
                  <p className="text-sm font-black text-rose-900 leading-snug">
                    {activeReaction.negativeEffect}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2. THREE SEMI-TRANSPARENT TARGET BOXES ON THE TABLE */}
        {[0, 1, 2].map((slotIdx) => {
          const isFilled = slots[slotIdx] !== null
          const slotX = (slotIdx - 1) * SLOT_SPACING_X
          return (
            <div
              key={`slot-box-${slotIdx}`}
              onClick={() => isFilled && handleRemoveSlot(slotIdx)}
              style={{
                bottom: 256,
                marginLeft: -98,
                transform: `translateX(${slotX}px)`,
              }}
              className={`pointer-events-auto absolute left-1/2 w-[196px] h-[196px] rounded-3xl border-3 flex flex-col items-center justify-center transition-all z-10 ${
                isFilled
                  ? 'border-[#FAF6EE]/90 bg-[#FAF6EE]/15 shadow-2xl cursor-pointer'
                  : 'border-dashed border-[#FAF6EE]/45 bg-[#1A0F0A]/30'
              }`}
            >
              {!isFilled && (
                <img
                  src={PIA_LAB_ASSETS.apparatusTestTube}
                  alt=""
                  className="w-20 h-20 object-contain opacity-35 pointer-events-none"
                />
              )}
            </div>
          )
        })}

        {/* Slam Stamp Climax Overlay Over the 3 Slots */}
        <AnimatePresence>
          {isSynthesizing && (
            <motion.div
              initial={{ scale: 2.2, opacity: 0, rotate: -14 }}
              animate={{ scale: 1, opacity: 1, rotate: -6 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', damping: 14, stiffness: 240 }}
              style={{ bottom: 230 }}
              className="absolute left-1/2 -translate-x-1/2 z-[60] pointer-events-none"
            >
              <img
                src={PIA_LAB_ASSETS.stampLabApproved}
                alt="Terverifikasi"
                className="w-56 h-56 object-contain drop-shadow-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. NINE REAGENT CARDS (Direct 1:1 Assets, Real CardFan Throw Animation) */}
        {HAND_REAGENT_POOL.map((reagentType, handIndex) => {
          const assetPath = REAGENT_ASSET_MAP[reagentType]
          const slotIdx = selectedCardIndices.indexOf(handIndex)
          const isPlayed = slotIdx !== -1
          const isHovered = hoveredHandIndex === handIndex
          const fan = getNineCardFanTransform(handIndex, HAND_REAGENT_POOL.length)

          let target: { rotate: number; scale: number; x: number; y: number }
          let zIndex: number

          if (isPlayed) {
            target = {
              rotate: slotTilts.current[handIndex] ?? 0,
              scale: 0.86,
              x: (slotIdx - 1) * SLOT_SPACING_X,
              y: SLOT_TARGET_Y,
            }
            zIndex = isHovered ? 55 : 45 + slotIdx
          } else {
            const neighborShift =
              hoveredHandIndex !== null && !isHovered && !selectedCardIndices.includes(hoveredHandIndex)
                ? (Math.sign(handIndex - hoveredHandIndex) * 22) /
                  Math.max(1, Math.abs(handIndex - hoveredHandIndex))
                : 0

            target = {
              rotate: isHovered ? fan.rotate * 0.25 : fan.rotate,
              scale: isHovered ? 1.14 : 1,
              x: fan.x + neighborShift,
              y: fan.y - (isHovered ? HOVER_LIFT : 0),
            }
            zIndex = isHovered ? 35 : 15 + handIndex
          }

          return (
            <motion.div
              key={`reagent-card-${handIndex}`}
              animate={target}
              transition={cardTransition}
              style={{
                bottom: -12,
                marginLeft: -CARD_SIZE / 2,
                width: CARD_SIZE,
                height: CARD_SIZE,
                zIndex,
                willChange: 'transform',
              }}
              className="pointer-events-auto absolute left-1/2 transform-gpu"
            >
              <motion.div
                drag={isPlayed ? false : 'y'}
                dragConstraints={{ bottom: 0, top: -360 }}
                dragElastic={0.15}
                dragSnapToOrigin
                onDragEnd={(_e, info) => {
                  setHoveredHandIndex(null)
                  if (
                    info.offset.y < PLAY_THRESHOLD_Y ||
                    info.velocity.y < PLAY_THRESHOLD_VELOCITY
                  ) {
                    handleThrowOrReturnCard(handIndex)
                  }
                }}
                onTap={() => {
                  setHoveredHandIndex(null)
                  handleThrowOrReturnCard(handIndex)
                }}
                onMouseEnter={() => setHoveredHandIndex(handIndex)}
                onPointerEnter={() => setHoveredHandIndex(handIndex)}
                onMouseLeave={() => {
                  if (hoveredHandIndex === handIndex) setHoveredHandIndex(null)
                }}
                className={`w-full h-full flex items-center justify-center transform-gpu ${
                  isPlayed ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
                }`}
              >
                <img
                  src={assetPath}
                  alt={reagentType}
                  draggable={false}
                  className="w-full h-full object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.55)] select-none"
                />
              </motion.div>
            </motion.div>
          )
        })}
      </div>

      {/* ===================================================================== */}
      {/* BOTTOM TACTILE CONTROLS (Matching GameplayBottomControls)             */}
      {/* ===================================================================== */}
      <div className="pointer-events-auto w-full flex items-center justify-center gap-14 mt-2 pb-1 select-none relative z-20">
        {/* 1. Left Circular Button: Reset Reagen */}
        <div className="flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={selectedCardIndices.length > 0 ? { scale: 1.08 } : {}}
            whileTap={selectedCardIndices.length > 0 ? { scale: 0.94 } : {}}
            disabled={selectedCardIndices.length === 0 || isSynthesizing}
            onClick={handleReset}
            className={`w-21 h-21 rounded-full flex items-center justify-center transition-all select-none border-2 flat-sheen ${
              selectedCardIndices.length === 0
                ? 'bg-[var(--color-paper-card)] border-[var(--color-coffee-roast)]/30 opacity-40 cursor-not-allowed text-[var(--color-ink-subtle)]'
                : 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-[var(--color-coffee-roast)] text-[var(--color-ink)] cursor-pointer'
            }`}
            title="Kembalikan semua kartu reagen ke tangan"
          >
            <RotateCcw size={30} className="text-[var(--color-coffee-roast)]" />
          </motion.button>
          <span className="text-base font-black uppercase tracking-wider text-[var(--color-paper-cream)] mt-1.5 leading-none">
            Reset
          </span>
          <span className="text-sm font-extrabold text-[var(--color-peanut-light)] leading-none mt-1">
            {selectedCardIndices.length}/3 Slot
          </span>
        </div>

        {/* 2. Center Hero Execute Button: Sintesis Reagen & Mulai Babak */}
        <div className="flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={activeReaction && !isSynthesizing ? { scale: 1.02 } : {}}
            whileTap={activeReaction && !isSynthesizing ? { scale: 0.98 } : {}}
            disabled={!activeReaction || isSynthesizing}
            onClick={handleConfirmSynthesize}
            className={`w-[420px] h-21 rounded-2xl border-2 flex flex-col justify-center px-7 transition-all select-none relative overflow-hidden flat-sheen ${
              activeReaction && !isSynthesizing
                ? 'bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] border-[var(--color-coffee-umber)] text-[var(--color-paper-cream)] font-black cursor-pointer shadow-xl'
                : 'bg-[#FAF6EE]/20 border-dashed border-[#FAF6EE]/40 opacity-50 cursor-not-allowed text-[#FAF6EE]/80'
            }`}
          >
            <span
              className={`text-sm uppercase tracking-widest font-black leading-tight truncate max-w-[310px] ${
                activeReaction ? 'text-[var(--color-peanut-light)]' : 'text-[#FAF6EE]/70'
              }`}
            >
              {activeReaction
                ? activeReaction.name.toUpperCase()
                : `LEMPAR 3 REAGEN (${selectedCardIndices.length}/3)`}
            </span>
            <span className="font-black text-xl text-[var(--color-paper-cream)] leading-tight mt-0.5">
              {isSynthesizing ? 'Menyintesis Reagen...' : 'Sintesis Reagen & Mulai Babak'}
            </span>
            <div
              className={`absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border flex items-center justify-center ${
                activeReaction
                  ? 'bg-white/10 border-white/20 text-[var(--color-paper-cream)]'
                  : 'bg-white/5 border-white/10 text-white/30'
              }`}
            >
              {activeReaction ? (
                <Check size={24} className="stroke-[3]" />
              ) : (
                <Play size={20} fill="currentColor" className="opacity-25 ml-0.5" />
              )}
            </div>
          </motion.button>
          <div className="h-[28px]" />
        </div>

        {/* 3. Right Circular Button: 10 Formula Stoikiometri */}
        <div className="flex flex-col items-center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => {
              soundManager.playSfx('click')
              setShowCodex((v) => !v)
            }}
            className={`w-21 h-21 rounded-full flex items-center justify-center transition-all select-none border-2 flat-sheen cursor-pointer ${
              showCodex
                ? 'bg-[var(--color-peanut-tan)] border-[var(--color-coffee-umber)] text-[var(--color-coffee-dark)]'
                : 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-[var(--color-coffee-roast)] text-[var(--color-ink)]'
            }`}
            title="Buka Catatan 10 Formula Reaksi Stoikiometri"
          >
            <BookOpen
              size={30}
              className={showCodex ? 'text-[var(--color-coffee-dark)]' : 'text-[var(--color-coffee-roast)]'}
            />
          </motion.button>
          <span className="text-base font-black uppercase tracking-wider text-[var(--color-paper-cream)] mt-1.5 leading-none">
            10 Formula
          </span>
          <span className="text-sm font-extrabold text-[var(--color-peanut-light)] leading-none mt-1">
            Buku Resep
          </span>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* FLOATING 10-FORMULA CODEX PANEL (Like CardInspectorPanel)             */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {showCodex && (
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute right-24 bottom-36 z-[70] w-[540px] max-h-[660px] bg-[#FAF6EE] border-3 border-[#362217] rounded-2xl shadow-2xl p-5 flex flex-col"
          >
            <div className="flex items-center justify-between border-b-2 border-[#362217] pb-3 mb-3">
              <div>
                <h3 className="text-lg font-black text-[#241711] uppercase tracking-wide flex items-center gap-2">
                  <BookOpen size={20} className="text-[#B45309]" />
                  10 Formula Stoikiometri
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCodex(false)}
                className="p-2 rounded-xl border-2 border-[#362217] bg-[#F5EDE0] hover:bg-[#EDE2D1] text-[#241711] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-2.5">
              {Object.entries(REACTION_DEFINITIONS).map(([comboKey, def]) => {
                const reagents = comboKey.split(',') as [ReagentType, ReagentType, ReagentType]
                return (
                  <div
                    key={comboKey}
                    className="p-3 rounded-xl border-2 border-[#362217] bg-[#F5EDE0] hover:bg-[#EDE2D1] transition-all flex flex-col gap-1.5 shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {reagents.map((r, i) => (
                          <span
                            key={i}
                            className="text-xs font-black px-2 py-0.5 rounded bg-[#362217] text-[#FAF6EE]"
                          >
                            {r}
                          </span>
                        ))}
                        <span className="text-base font-black text-[#241711] ml-1">{def.name}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleQuickFill(reagents)}
                        className="px-3 py-1.5 rounded-lg border-2 border-[#362217] bg-[#FAF6EE] hover:bg-[#362217] hover:text-[#FAF6EE] text-xs font-black uppercase transition-all cursor-pointer shrink-0"
                      >
                        Pasang
                      </button>
                    </div>

                    <div className="text-sm font-bold leading-snug mt-0.5">
                      <span className="text-[#16A34A] block">✓ {def.positiveEffect}</span>
                      <span className="text-rose-700 block mt-0.5">⚠️ {def.negativeEffect}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
