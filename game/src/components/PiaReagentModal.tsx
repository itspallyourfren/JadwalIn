// game/src/components/PiaReagentModal.tsx
// On-Screen Tabletop Chemistry Lab Mode for Pia (CHR-12)
import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  FlaskConical, Sparkles, AlertCircle, CheckCircle2,
  RotateCcw, BookOpen, X, Check, Play,
} from 'lucide-react'
import { soundManager } from './AudioPlayer'
import type { ActiveRunState } from '../data/types'
import { getChapter } from '../engine/formula'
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

type ReagentGroupMeta = {
  type: ReagentType
  label: string
  shortLabel: string
  formula: string
  role: string
  themeColor: string
  borderColor: string
  badgeBg: string
  assetPath: string
}

const REAGENT_META: Record<ReagentType, ReagentGroupMeta> = {
  'H+': {
    type: 'H+',
    label: 'Proton Asam Kuat',
    shortLabel: 'Asam Kuat',
    formula: '[H⁺]',
    role: 'Akselerasi Progres (+35%~+60%)',
    themeColor: '#E11D48',
    borderColor: '#BE123C',
    badgeBg: '#FFF1F2',
    assetPath: PIA_LAB_ASSETS.reagentHPlus,
  },
  'OH-': {
    type: 'OH-',
    label: 'Hidroksida Penstabil',
    shortLabel: 'Basa Penstabil',
    formula: '[OH⁻]',
    role: 'Reduksi Stres & Pemulihan Energi',
    themeColor: '#2563EB',
    borderColor: '#1D4ED8',
    badgeBg: '#EFF6FF',
    assetPath: PIA_LAB_ASSETS.reagentOHMinus,
  },
  Cat: {
    type: 'Cat',
    label: 'Katalis Organologam',
    shortLabel: 'Katalis Logam',
    formula: '[Cat]',
    role: 'Pemahaman, 4 Kartu Tangan & Reroll',
    themeColor: '#D97706',
    borderColor: '#B45309',
    badgeBg: '#FFFBEB',
    assetPath: PIA_LAB_ASSETS.reagentCatalyst,
  },
}

// 9-Card Hand Pool: 3 H+, 3 OH-, 3 Cat
const HAND_REAGENT_POOL: ReagentType[] = [
  'H+', 'H+', 'H+',
  'OH-', 'OH-', 'OH-',
  'Cat', 'Cat', 'Cat',
]

const PIA_REACTION_DIALOGUES: Record<string, { sprite: string; dialogue: string }> = {
  piranhaSolution: {
    sprite: '/assets/char/expressions/chr_12_pia_kaget.webp',
    dialogue: 'Larutan Piranha sangat eksotermik! Progres kartu melonjak +60%, tapi Stres naik +2 tiap kartu.',
  },
  phosphateBufferedSaline: {
    sprite: '/assets/char/expressions/chr_12_pia_senang.webp',
    dialogue: 'Larutan penyangga PBS siap! Stres terkunci maksimal di angka 5 dan istirahat +50% lebih efektif.',
  },
  zieglerNattaPolymerization: {
    sprite: '/assets/char/expressions/chr_12_pia_senang.webp',
    dialogue: 'Katalis Ziegler-Natta aktif! Kapasitas analisis meluas: kamu selalu menarik 4 kartu di tangan tiap babak.',
  },
  acidicTitrationCurve: {
    sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
    dialogue: 'Kurva titrasi asam: +35% Progres & diskon energi di Pagi/Siang, namun -2 Joy saat masuk babak Malam.',
  },
  fischerEsterification: {
    sprite: '/assets/char/expressions/chr_12_pia_biasa.webp',
    dialogue: 'Esterifikasi Fischer: Tugas meja yang tuntas mencipratkan +30% progres ke tugas meja lainnya.',
  },
  alkalineBufferSalt: {
    sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
    dialogue: 'Garam buffer alkali: Biaya kartu maksimal 1 Energi, namun batas pemahaman terkunci di angka 70.',
  },
  hydroxideFlocculation: {
    sprite: '/assets/char/expressions/chr_12_pia_biasa.webp',
    dialogue: 'Flokulasi hidroksida: Aksi istirahat memulihkan stat 2x lipat & -3 Stres, tapi kartu di tangan hanya 2.',
  },
  grignardReagentSynthesis: {
    sprite: '/assets/char/expressions/chr_12_pia_senang.webp',
    dialogue: 'Reagen Grignard: Tiap tugas selesai memberi +1 Reroll permanen & +15 Pemahaman.',
  },
  fractionalCrystallization: {
    sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
    dialogue: 'Kristalisasi fraksional: Kenaikan pemahaman menyumbang +10 Progres gratis, tapi Malam dilarang belajar.',
  },
  leChatelierEquilibrium: {
    sprite: '/assets/char/expressions/chr_12_pia_cemas.webp',
    dialogue: 'Kesetimbangan Le Chatelier: Semua kartu +15% & diskon energi, tapi padam permanen jika Stres menyentuh 8!',
  },
}

function getNineCardFanTransform(index: number, total: number) {
  const offset = index - (total - 1) / 2
  // Add a subtle group gap between H+ (0..2), OH- (3..5), and Cat (6..8)
  const groupIndex = Math.floor(index / 3) - 1 // -1, 0, +1
  const rotate = offset * 4.2
  const x = offset * 124 + groupIndex * 22
  const y = Math.abs(offset) * 5.5
  return { rotate, x, y }
}

export const PiaReagentModal: React.FC<PiaReagentModalProps> = ({
  isOpen,
  run,
  onSynthesize,
  onClose,
}) => {
  const shouldReduceMotion = useReducedMotion()
  const [selectedCardIndices, setSelectedCardIndices] = useState<number[]>([])
  const [hoveredHandIndex, setHoveredHandIndex] = useState<number | null>(null)
  const [showCodex, setShowCodex] = useState(false)
  const [isSynthesizing, setIsSynthesizing] = useState(false)

  if (!isOpen) return null

  const currentChapter = getChapter(run.cycle)

  // Derive 3 slots from selected card indices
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

  const piaCompanion = useMemo(() => {
    if (!activeReaction) {
      return {
        sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
        dialogue:
          'Lempar 3 kartu senyawa dari tangan bawah ke tabung reaksi di meja. Kamu tetap bisa membuka Laci Tugas [TAB] untuk mengecek target semestermu!',
      }
    }
    return (
      PIA_REACTION_DIALOGUES[activeReaction.key] ?? {
        sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
        dialogue: 'Reaksi stoikiometri siap disintesis untuk 4 hari ke depan.',
      }
    )
  }, [activeReaction])

  const handleToggleHandCard = (handIndex: number) => {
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
    if (isSynthesizing) return
    soundManager.playSfx('click')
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

  const cardSpring = shouldReduceMotion
    ? { duration: 0.15 }
    : { type: 'spring' as const, stiffness: 320, damping: 26, mass: 0.85 }

  return (
    <div className="fixed inset-0 z-[25] pointer-events-none flex flex-col justify-between p-6 select-none overflow-hidden">
      {/* ===================================================================== */}
      {/* 1. UPPER-CENTER LAB REACTION BAR & 3 TEST TUBE SLOTS                  */}
      {/* Offset slightly right on desktop stage so PinnedTasksDocket is clear  */}
      {/* ===================================================================== */}
      <div className="w-full flex flex-col items-center mt-[116px] pl-[340px] pr-[76px] gap-3">
        {/* TOP REACTION STATUS & PREVIEW BAR */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="pointer-events-auto w-full max-w-[1040px] bg-[#FAF6EE] border-3 border-[#362217] rounded-2xl shadow-xl px-5 py-3.5 relative overflow-hidden"
        >
          {/* Header Strip */}
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2 mb-2.5">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#D97706]/15 border border-[#D97706] flex items-center justify-center text-[#B45309]">
                <FlaskConical size={16} />
              </div>
              <span className="text-xs font-black tracking-wider text-[#B45309] uppercase bg-[#D97706]/15 px-2.5 py-0.5 rounded border border-[#D97706]/30">
                LEMBAR LAPORAN PRAKTIKUM STOIKIOMETRI
              </span>
              <span className="text-sm font-black text-[#241711]">
                Chapter {currentChapter} · Berlaku 4 Hari (Hari {run.cycle} s.d. {Math.min(16, run.cycle + 3)})
              </span>
            </div>

            <div className="flex items-center gap-2">
              {activeReaction ? (
                <span className="text-xs font-black px-3 py-1 rounded-lg bg-[#362217] text-[#FAF6EE] tracking-wider">
                  FORMULA: {slots.map((s) => `[${s}]`).join(' + ')}
                </span>
              ) : (
                <span className="text-xs font-black px-3 py-1 rounded-lg bg-[#EDE2D1] text-[#6b5446] border border-[#D4C3A3]">
                  TABUNG REAKSI: {selectedCardIndices.length}/3 TERISI
                </span>
              )}
            </div>
          </div>

          {/* Body: Left (Pia + Erlenmeyer) | Right (Detected Reaction Stat Bar) */}
          <div className="grid grid-cols-12 gap-4 items-center">
            {/* Pia Companion + Erlenmeyer Flask */}
            <div className="col-span-5 flex items-center gap-3 bg-[#F5EDE0] border-2 border-[#D4C3A3] rounded-xl p-2.5">
              <div className="relative shrink-0 flex items-center">
                <div className="w-14 h-14 rounded-xl border-2 border-[#362217] bg-[#FAF6EE] overflow-hidden shadow-sm">
                  <img
                    src={piaCompanion.sprite}
                    alt="Pia"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <img
                  src={PIA_LAB_ASSETS.apparatusErlenmeyer}
                  alt="Erlenmeyer"
                  className="w-11 h-11 object-contain -ml-3 mt-4 drop-shadow-md"
                />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-black uppercase tracking-wider text-[#B45309] block">
                  Analisis Praktikan Pia
                </span>
                <p className="text-sm font-bold text-[#241711] leading-snug mt-0.5">
                  "{piaCompanion.dialogue}"
                </p>
              </div>
            </div>

            {/* Reaction Stat Preview Bar */}
            <div className="col-span-7">
              {activeReaction ? (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles size={18} className="text-[#D97706] shrink-0" />
                    <h3 className="text-lg font-black text-[#241711] tracking-tight leading-none">
                      {activeReaction.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-2.5 rounded-xl border-2 border-[#16A34A] bg-[#16A34A]/10 flex items-start gap-2">
                      <CheckCircle2 size={16} className="text-[#16A34A] shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-black uppercase text-[#16A34A] block">
                          Efek Katalis (Positif)
                        </span>
                        <p className="text-sm font-bold text-[#241711] leading-snug mt-0.5">
                          {activeReaction.positiveEffect}
                        </p>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-xl border-2 border-rose-400 bg-rose-50 flex items-start gap-2">
                      <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-black uppercase text-rose-700 block">
                          Beban Toksik (Risiko)
                        </span>
                        <p className="text-sm font-bold text-[#241711] leading-snug mt-0.5">
                          {activeReaction.negativeEffect}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-[92px] rounded-xl border-2 border-dashed border-[#D4C3A3] bg-[#F5EDE0]/60 flex items-center justify-center px-6 text-center">
                  <p className="text-base font-bold text-[#6b5446]">
                    Pilih atau tarik <span className="font-black text-[#241711]">3 Kartu Reagen</span> dari bawah ke dalam 3 tabung reaksi di meja untuk membaca hasil sintesis kimia.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Slam Stamp Overlay during Synthesis */}
          <AnimatePresence>
            {isSynthesizing && (
              <motion.div
                initial={{ scale: 2.2, opacity: 0, rotate: -14 }}
                animate={{ scale: 1, opacity: 1, rotate: -6 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', damping: 14, stiffness: 240 }}
                className="absolute inset-0 flex items-center justify-center bg-[#FAF6EE]/85 z-30 pointer-events-none"
              >
                <img
                  src={PIA_LAB_ASSETS.stampLabApproved}
                  alt="Sintesis Terverifikasi"
                  className="w-40 h-40 object-contain drop-shadow-xl"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* 3 TEST TUBE FORMULATION SLOTS ON THE TABLE */}
        <div className="pointer-events-auto flex items-center justify-center gap-6">
          {[0, 1, 2].map((slotIdx) => {
            const reagentType = slots[slotIdx]
            const meta = reagentType ? REAGENT_META[reagentType] : null
            return (
              <motion.div
                key={slotIdx}
                whileHover={reagentType ? { scale: 1.04, y: -4 } : {}}
                whileTap={reagentType ? { scale: 0.96 } : {}}
                onClick={() => reagentType && handleRemoveSlot(slotIdx)}
                className={`w-[220px] h-[142px] rounded-2xl border-3 flex items-center gap-3 px-3.5 py-2.5 relative transition-all shadow-lg ${
                  meta
                    ? 'bg-[#FAF6EE] border-[#362217] cursor-pointer group'
                    : 'bg-[#FAF6EE]/85 border-dashed border-[#362217]/60 cursor-default'
                }`}
                title={meta ? 'Klik untuk mengembalikan senyawa ke tangan' : `Tabung Reaksi ${slotIdx + 1} Kosong`}
              >
                {/* Test Tube Apparatus Visual + Thrown 1:1 Reagent Asset */}
                <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                  <img
                    src={PIA_LAB_ASSETS.apparatusTestTube}
                    alt={`Tabung ${slotIdx + 1}`}
                    className={`w-20 h-20 object-contain transition-opacity ${
                      meta ? 'opacity-35 scale-95' : 'opacity-85'
                    }`}
                  />
                  {meta && (
                    <motion.img
                      initial={{ scale: 0.5, y: 30, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      src={meta.assetPath}
                      alt={meta.label}
                      className="absolute inset-0 w-24 h-24 object-contain drop-shadow-md"
                    />
                  )}
                </div>

                {/* Slot Label & Status */}
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <span className="text-xs font-black uppercase tracking-wider text-[#6b5446]">
                    Tabung {slotIdx + 1}
                  </span>
                  {meta ? (
                    <>
                      <span
                        className="text-lg font-black leading-tight mt-0.5"
                        style={{ color: meta.themeColor }}
                      >
                        {meta.formula}
                      </span>
                      <span className="text-sm font-black text-[#241711] leading-tight truncate">
                        {meta.shortLabel}
                      </span>
                      <span className="text-xs font-bold text-rose-700 group-hover:underline mt-1">
                        ↺ Lepas Kartu
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-base font-black text-[#362217]/70 mt-0.5">
                        Kosong
                      </span>
                      <span className="text-xs font-bold text-[#6b5446] leading-tight mt-0.5">
                        Lempar kartu ke sini
                      </span>
                    </>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. BOTTOM 9-CARD REAGENT HAND FAN & GAMEPLAY BOTTOM CONTROLS          */}
      {/* ===================================================================== */}
      <div className="w-full flex flex-col items-center justify-end relative z-20 pb-1">
        {/* 9 Reagent Cards Fan (3 H+, 3 OH-, 3 Cat) - 1:1 Asset without 3:4 frame */}
        <div className="pointer-events-auto relative h-[230px] w-full flex items-end justify-center">
          {HAND_REAGENT_POOL.map((reagentType, handIndex) => {
            const meta = REAGENT_META[reagentType]
            const slotNumber = selectedCardIndices.indexOf(handIndex)
            const isThrown = slotNumber !== -1
            const isHovered = hoveredHandIndex === handIndex
            const fan = getNineCardFanTransform(handIndex, HAND_REAGENT_POOL.length)

            const target = isThrown
              ? {
                  rotate: 0,
                  scale: 0.82,
                  x: fan.x,
                  y: -48,
                }
              : {
                  rotate: isHovered ? fan.rotate * 0.25 : fan.rotate,
                  scale: isHovered ? 1.12 : 1,
                  x: fan.x,
                  y: fan.y - (isHovered ? 46 : 0),
                }

            return (
              <motion.div
                key={`reagent-card-${handIndex}`}
                animate={target}
                transition={cardSpring}
                style={{
                  bottom: 8,
                  marginLeft: -80,
                  zIndex: isHovered ? 40 : 10 + handIndex,
                }}
                className="absolute left-1/2 w-[160px] flex flex-col items-center"
              >
                <motion.div
                  drag={isThrown ? false : 'y'}
                  dragConstraints={{ bottom: 0, top: -220 }}
                  dragElastic={0.18}
                  dragSnapToOrigin
                  onDragEnd={(_e, info) => {
                    setHoveredHandIndex(null)
                    if (info.offset.y < -55 || info.velocity.y < -400) {
                      handleToggleHandCard(handIndex)
                    }
                  }}
                  onTap={() => {
                    setHoveredHandIndex(null)
                    handleToggleHandCard(handIndex)
                  }}
                  onMouseEnter={() => setHoveredHandIndex(handIndex)}
                  onMouseLeave={() => {
                    if (hoveredHandIndex === handIndex) setHoveredHandIndex(null)
                  }}
                  className={`flex flex-col items-center cursor-pointer select-none ${
                    isThrown ? 'opacity-45' : ''
                  }`}
                >
                  {/* 1:1 WebP Card Asset Directly (No 3:4 Card Frame) */}
                  <img
                    src={meta.assetPath}
                    alt={`${meta.label} #${(handIndex % 3) + 1}`}
                    draggable={false}
                    className="w-[152px] h-[152px] object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.45)] transition-transform"
                  />

                  {/* Crisp Chemical Pill Tag Underneath the 1:1 Asset */}
                  <div
                    className="mt-1 px-3 py-1 rounded-xl border-2 shadow-md flex items-center gap-1.5"
                    style={{
                      backgroundColor: isThrown ? '#362217' : meta.badgeBg,
                      borderColor: isThrown ? '#FAF6EE' : meta.borderColor,
                      color: isThrown ? '#FAF6EE' : meta.themeColor,
                    }}
                  >
                    <span className="text-xs font-black tracking-wider uppercase">
                      {isThrown ? `TABUNG ${slotNumber + 1}` : `${meta.formula} ${meta.shortLabel}`}
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom Tactile Controls (Matching GameplayBottomControls) */}
        <div className="pointer-events-auto w-full flex items-center justify-center gap-14 mt-2 select-none relative z-20">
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
              title="Kosongkan ketiga tabung reaksi"
            >
              <RotateCcw size={30} className="text-[var(--color-coffee-roast)]" />
            </motion.button>
            <span className="text-base font-black uppercase tracking-wider text-[var(--color-paper-cream)] mt-1.5 leading-none">
              Reset Reagen
            </span>
            <span className="text-sm font-extrabold text-[var(--color-peanut-light)] leading-none mt-1">
              {selectedCardIndices.length}/3 Tabung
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
                  : `PILIH 3 KARTU REAGEN (${selectedCardIndices.length}/3)`}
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
            <div className="h-[28px] flex items-center justify-center mt-1">
              <span className="text-sm font-bold text-[var(--color-paper-card)]/90 select-none">
                Klik atau tarik 3 kartu reagen ke tabung reaksi di atas
              </span>
            </div>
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
      </div>

      {/* ===================================================================== */}
      {/* 3. FLOATING 10-FORMULA CODEX PANEL (Like CardInspectorPanel)          */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {showCodex && (
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto absolute right-24 bottom-36 z-40 w-[560px] max-h-[680px] bg-[#FAF6EE] border-3 border-[#362217] rounded-2xl shadow-2xl p-5 flex flex-col"
          >
            <div className="flex items-center justify-between border-b-2 border-[#362217] pb-3 mb-3">
              <div>
                <h3 className="text-lg font-black text-[#241711] uppercase tracking-wide flex items-center gap-2">
                  <BookOpen size={20} className="text-[#B45309]" />
                  Catatan 10 Formula Stoikiometri
                </h3>
                <span className="text-sm font-bold text-[#6b5446]">
                  Klik &quot;Pasang&quot; untuk melempar 3 kartu formula tersebut secara otomatis
                </span>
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
