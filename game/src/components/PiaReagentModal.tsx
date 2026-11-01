// game/src/components/PiaReagentModal.tsx
// Chemistry Lab Report Sheet Modal for Pia's Chapter Reagent Trifecta Synthesis
import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { FlaskConical, Beaker, Sparkles, AlertCircle, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { ModalBackdrop } from './ModalBackdrop'
import type { ActiveRunState } from '../data/types'
import { getChapter } from '../engine/formula'
import { synthesizePiaReagents, type ReagentType, type ChemicalReactionResult } from '../engine/expertMechanics'
import { useGameStore } from '../store/useGameStore'

export interface PiaReagentModalProps {
  isOpen: boolean
  run: ActiveRunState
  onSynthesize?: (reagents: [ReagentType, ReagentType, ReagentType]) => void
  onClose?: () => void
}

const REAGENTS_CATALOG: { type: ReagentType; label: string; formula: string; role: string; color: string }[] = [
  {
    type: 'H+',
    label: 'Proton Asam Kuat',
    formula: '[H⁺]',
    role: 'Akselerasi Progres & Sprint Deadline',
    color: '#FF3600',
  },
  {
    type: 'OH-',
    label: 'Hidroksida Penstabil',
    formula: '[OH⁻]',
    role: 'Pemulihan Energi & Reduksi Stres',
    color: '#5170FF',
  },
  {
    type: 'Cat',
    label: 'Katalis Organologam',
    formula: '[Cat]',
    role: 'Poin Pemahaman & Joy Eksplorasi',
    color: '#C97D26',
  },
]

export const PiaReagentModal: React.FC<PiaReagentModalProps> = ({
  isOpen,
  run,
  onSynthesize,
  onClose,
}) => {
  if (!isOpen) return null

  const currentChapter = getChapter(run.cycle)

  // 3 Reagent Slots state
  const [slots, setSlots] = useState<[ReagentType | null, ReagentType | null, ReagentType | null]>([
    null,
    null,
    null,
  ])

  // Compute active preview when 3 slots are filled
  const activeReaction = useMemo<ChemicalReactionResult | null>(() => {
    if (!slots[0] || !slots[1] || !slots[2]) return null
    try {
      return synthesizePiaReagents([slots[0], slots[1], slots[2]])
    } catch {
      return null
    }
  }, [slots])

  // Add reagent to the first available slot
  const handleAddReagent = (type: ReagentType) => {
    soundManager.playSfx('click')
    setSlots((prev) => {
      const emptyIdx = prev.findIndex((s) => s === null)
      if (emptyIdx === -1) {
        // all slots full, replace last slot
        return [prev[0], prev[1], type]
      }
      const next: [ReagentType | null, ReagentType | null, ReagentType | null] = [...prev]
      next[emptyIdx] = type
      return next
    })
  }

  // Remove reagent from a specific slot
  const handleClearSlot = (index: number) => {
    soundManager.playSfx('click')
    setSlots((prev) => {
      const next: [ReagentType | null, ReagentType | null, ReagentType | null] = [...prev]
      next[index] = null
      return next
    })
  }

  // Reset all slots
  const handleReset = () => {
    soundManager.playSfx('click')
    setSlots([null, null, null])
  }

  // Confirm and synthesize reaction
  const handleConfirmSynthesize = () => {
    if (!slots[0] || !slots[1] || !slots[2]) return
    soundManager.playSfx('success')
    if (onSynthesize) {
      onSynthesize([slots[0], slots[1], slots[2]])
    } else {
      useGameStore.getState().synthesizePiaReaction([slots[0], slots[1], slots[2]])
    }
    onClose?.()
  }

  return (
    <ModalBackdrop zIndex="z-[140]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="w-[940px] max-w-[95vw] bg-[#FAF6EE] border-4 border-[#362217] rounded-2xl shadow-2xl p-7 relative select-none text-[#241711] overflow-hidden"
      >
        {/* Lab Report Sheet Header */}
        <div className="flex items-center justify-between border-b-2 border-[#362217] pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#C97D26]/20 border-2 border-[#C97D26] flex items-center justify-center text-[#362217]">
              <FlaskConical size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-widest text-[#C97D26] uppercase bg-[#C97D26]/10 px-2 py-0.5 rounded border border-[#C97D26]/30">
                  LEMBAR LAPORAN PRAKTIKUM STOIKIOMETRI
                </span>
                <span className="text-xs font-bold text-[#6b5446]">
                  FMIPA · S1 Kimia Murni · Praktikan: Pia
                </span>
              </div>
              <h2 className="text-2xl font-black text-[#241711] tracking-tight">
                Sintesis Reagen Chapter {currentChapter}
              </h2>
            </div>
          </div>

          <div className="text-right">
            <span className="text-xs font-bold text-[#6b5446] block">Masa Aktif Reaksi</span>
            <span className="text-sm font-black text-[#241711]">
              4 Cycle ({run.cycle} s.d. {run.cycle + 3})
            </span>
          </div>
        </div>

        {/* Section 1: 3 Interactive Reagent Slots */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#6b5446]">
              Tabung Reaksi: 3 Slot Formulasi Laboratorium
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-bold text-rose-700 hover:underline flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw size={12} /> Reset Formulasi
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {slots.map((reagent, idx) => {
              const info = REAGENTS_CATALOG.find((r) => r.type === reagent)
              return (
                <div
                  key={idx}
                  onClick={() => reagent && handleClearSlot(idx)}
                  className={`h-24 rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-3 relative transition-all ${
                    reagent
                      ? 'border-[#362217] bg-[#F5EDE0] cursor-pointer hover:bg-[#EDE2D1]'
                      : 'border-[#D4C3A3] bg-[#FCF8F0] cursor-default'
                  }`}
                >
                  <span className="absolute top-2 left-2.5 text-[10px] font-black text-[#9e8778] uppercase">
                    Slot {idx + 1}
                  </span>

                  {info ? (
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-2xl font-black tracking-tight" style={{ color: info.color }}>
                        {info.formula}
                      </span>
                      <span className="text-xs font-bold text-[#241711]">{info.label}</span>
                      <span className="text-[10px] text-[#9e8778]">(Klik untuk lepas)</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-[#9e8778]">
                      <Beaker size={22} className="opacity-40" />
                      <span className="text-xs font-bold">Kosong</span>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Section 2: Reagent Picker Shelf */}
        <div className="mb-6">
          <span className="text-xs font-black uppercase tracking-wider text-[#6b5446] block mb-2">
            Rak Botol Reagen Laboratorium (Klik untuk menambahkan)
          </span>
          <div className="grid grid-cols-3 gap-3">
            {REAGENTS_CATALOG.map((item) => (
              <button
                key={item.type}
                type="button"
                onClick={() => handleAddReagent(item.type)}
                className="p-3 rounded-xl border-2 border-[#362217] bg-[#FAF6EE] hover:bg-[#F5EDE0] active:scale-[0.98] text-left transition-all flex items-start gap-3 shadow-sm cursor-pointer"
              >
                <div
                  className="w-10 h-10 rounded-lg border flex items-center justify-center font-black text-lg shrink-0"
                  style={{ borderColor: item.color, backgroundColor: `${item.color}15`, color: item.color }}
                >
                  {item.formula}
                </div>
                <div>
                  <h4 className="text-sm font-black text-[#241711] leading-tight">{item.label}</h4>
                  <p className="text-[11px] text-[#6b5446] mt-0.5 leading-snug">{item.role}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Real-Time Stoichiometric Reaction Preview */}
        <div className="border-2 border-[#362217] rounded-xl p-4 bg-[#F5EDE0] mb-6">
          <div className="flex items-center justify-between mb-2 border-b border-[#D4C3A3] pb-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#6b5446]">
              Hasil Reaksi Kimia Stoikiometri
            </span>
            {activeReaction && (
              <span className="text-xs font-black px-2 py-0.5 rounded bg-[#362217] text-[#FAF6EE]">
                FORMULA: {slots.map((s) => `[${s}]`).join('')}
              </span>
            )}
          </div>

          {activeReaction ? (
            <div className="flex flex-col gap-3">
              <div>
                <h3 className="text-xl font-black text-[#241711] tracking-tight flex items-center gap-2">
                  <Sparkles size={20} className="text-[#C97D26]" />
                  {activeReaction.name}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* Kondisi Positif / Positive Effect */}
                <div className="p-3 rounded-lg border border-[#16A34A] bg-[#16A34A]/10 flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-[#16A34A] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-black uppercase text-[#16A34A] block">
                      Efek Positif (Kondisi Menguntungkan)
                    </span>
                    <p className="text-xs font-bold text-[#241711] leading-relaxed">
                      {activeReaction.positiveEffect}
                    </p>
                  </div>
                </div>

                {/* Beban Pikiran / Negative Risk */}
                <div className="p-3 rounded-lg border border-rose-300 bg-rose-50 flex items-start gap-2.5">
                  <AlertCircle size={18} className="text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-black uppercase text-rose-700 block">
                      Risiko Reaksi (Beban Pikiran & Penalti)
                    </span>
                    <p className="text-xs font-bold text-[#241711] leading-relaxed">
                      {activeReaction.negativeEffect}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-6 flex flex-col items-center justify-center text-center text-[#9e8778] gap-1.5">
              <Beaker size={32} className="opacity-40" />
              <p className="text-xs font-bold">
                Pilih 3 botol reagen dari rak di atas untuk melihat pembentukan reaksi kimia.
              </p>
              <span className="text-[11px] text-[#6b5446]">
                Terdapat 10 varian reaksi stoikiometri nyata yang dapat diracik.
              </span>
            </div>
          )}
        </div>

        {/* Section 4: Action Footer */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-[#6b5446]">
            *Reaksi kimia yang diracik akan aktif selama 4 cycle ke depan.
          </span>

          <button
            type="button"
            disabled={!activeReaction}
            onClick={handleConfirmSynthesize}
            className={`py-3 px-6 rounded-xl border-2 font-black text-sm uppercase tracking-wider flex items-center gap-2 transition-all shadow-md flat-sheen cursor-pointer ${
              activeReaction
                ? 'border-[#362217] bg-[#4a3325] text-[#FAF6EE] hover:bg-[#362217] active:scale-[0.98]'
                : 'border-[#D4C3A3] bg-[#EDE2D1] text-[#9e8778] cursor-not-allowed opacity-75'
            }`}
          >
            Sintesis Reagen & Mulai Babak <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </ModalBackdrop>
  )
}
