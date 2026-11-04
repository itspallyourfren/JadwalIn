// game/src/components/PiaReagentModal.tsx
// Chemistry Lab Report & Stoichiometry Workbench Modal for Pia (CHR-12)
import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FlaskConical, Beaker, Sparkles, AlertCircle, CheckCircle2,
  RotateCcw, ArrowRight, FileText, BookOpen, X, Flame,
} from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { ModalBackdrop } from './ModalBackdrop'
import type { ActiveRunState, TaskRunState } from '../data/types'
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

type ReagentCardInfo = {
  type: ReagentType
  label: string
  subLabel: string
  formula: string
  role: string
  themeColor: string
  borderColor: string
  bgColor: string
  assetPath: string
}

const REAGENTS_CATALOG: ReagentCardInfo[] = [
  {
    type: 'H+',
    label: 'Proton Asam Kuat',
    subLabel: 'Asam Anorganik',
    formula: '[H⁺]',
    role: 'Akselerasi Progres & Sprint Deadline (+60%~+35%)',
    themeColor: '#E11D48',
    borderColor: '#BE123C',
    bgColor: '#FFF1F2',
    assetPath: PIA_LAB_ASSETS.reagentHPlus,
  },
  {
    type: 'OH-',
    label: 'Hidroksida Penstabil',
    subLabel: 'Basa Penyangga',
    formula: '[OH⁻]',
    role: 'Pemulihan Energi & Reduksi Stres (Cap Stres 5 / Istirahat 2x)',
    themeColor: '#2563EB',
    borderColor: '#1D4ED8',
    bgColor: '#EFF6FF',
    assetPath: PIA_LAB_ASSETS.reagentOHMinus,
  },
  {
    type: 'Cat',
    label: 'Katalis Organologam',
    subLabel: 'Kompleks Logam',
    formula: '[Cat]',
    role: 'Poin Pemahaman, Hand Size 4, & Reroll Permanen',
    themeColor: '#D97706',
    borderColor: '#B45309',
    bgColor: '#FFFBEB',
    assetPath: PIA_LAB_ASSETS.reagentCatalyst,
  },
]

const PIA_REACTION_DIALOGUES: Record<string, { sprite: string; dialogue: string }> = {
  piranhaSolution: {
    sprite: '/assets/char/expressions/chr_12_pia_kaget.webp',
    dialogue: 'Larutan Piranha sangat korosif dan eksotermik! Progres kartu melonjak +60%, tapi Stresmu akan tertekan hebat (+2 tiap kartu).',
  },
  phosphateBufferedSaline: {
    sprite: '/assets/char/expressions/chr_12_pia_senang.webp',
    dialogue: 'Larutan penyangga PBS berhasil disintesis. Stres terkunci maksimal di angka 5 dan istirahat sangat efektif (+50%).',
  },
  zieglerNattaPolymerization: {
    sprite: '/assets/char/expressions/chr_12_pia_senang.webp',
    dialogue: 'Katalis Ziegler-Natta terbentuk sempurna! Kapasitas analisismu meluas: kamu selalu menarik 4 kartu di tangan tiap babak.',
  },
  acidicTitrationCurve: {
    sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
    dialogue: 'Kurva titrasi asam aktif! Efisiensi tinggi di babak Pagi & Siang (+35% Progres & diskon energi), tapi -2 Joy di babak Malam.',
  },
  fischerEsterification: {
    sprite: '/assets/char/expressions/chr_12_pia_biasa.webp',
    dialogue: 'Esterifikasi Fischer: Setiap tugas di meja yang tuntas akan mencipratkan +30% surplus progres ke tugas meja lainnya.',
  },
  alkalineBufferSalt: {
    sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
    dialogue: 'Garam buffer alkali menstabilkan energi: biaya kartu tidak pernah melebihi 1 Energi, namun pemahaman terkunci di angka 70.',
  },
  hydroxideFlocculation: {
    sprite: '/assets/char/expressions/chr_12_pia_biasa.webp',
    dialogue: 'Flokulasi hidroksida: Aksi istirahat memulihkan stat 2x lipat dan -3 Stres ekstra, namun kartu di tangan dibatasi hanya 2.',
  },
  grignardReagentSynthesis: {
    sprite: '/assets/char/expressions/chr_12_pia_senang.webp',
    dialogue: 'Reagen Grignard: Tiap tugas selesai memberi +1 Reroll permanen dan +15 Pemahaman. Waspadai tugas yang mendekati deadline.',
  },
  fractionalCrystallization: {
    sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
    dialogue: 'Kristalisasi fraksional: Pemahaman yang naik otomatis menyumbang +10 Progres gratis, tapi babak Malam dilarang belajar.',
  },
  leChatelierEquilibrium: {
    sprite: '/assets/char/expressions/chr_12_pia_cemas.webp',
    dialogue: 'Kesetimbangan dinamis Le Chatelier: Sangat menguntungkan (+15% Progres/Pemahaman), tapi jika Stres menyentuh 8, seluruh buff padam!',
  },
}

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

  // Slide-in Drawers: 'NONE' | 'TASKS' | 'CODEX'
  const [activeDrawer, setActiveDrawer] = useState<'NONE' | 'TASKS' | 'CODEX'>('NONE')

  // Climax synthesis state (triggering 600ms stamp animation)
  const [isSynthesizing, setIsSynthesizing] = useState(false)

  // Compute active reaction result when 3 slots are filled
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
        return [prev[0], prev[1], type]
      }
      const next: [ReagentType | null, ReagentType | null, ReagentType | null] = [...prev]
      next[emptyIdx] = type
      return next
    })
  }

  // Clear specific slot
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

  // Quick fill from Recipe Codex
  const handleQuickFill = (reagents: [ReagentType, ReagentType, ReagentType]) => {
    soundManager.playSfx('click')
    setSlots(reagents)
    setActiveDrawer('NONE')
  }

  // Confirm and synthesize reaction with 600ms synthesis ceremony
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

  // Companion Pia expression & dialogue
  const piaCompanion = useMemo<{ sprite: string; dialogue: string }>(() => {
    if (!activeReaction) {
      return {
        sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
        dialogue:
          'Pilih 3 kartu reagen di bawah. Cek daftar tugas semestermu terlebih dahulu agar racikan kimia ini tepat sasaran.',
      }
    }
    return (
      PIA_REACTION_DIALOGUES[activeReaction.key] ?? {
        sprite: '/assets/char/expressions/chr_12_pia_fokus.webp',
        dialogue: 'Reaksi stoikiometri siap disintesis. Pastikan kamu siap menghadapi efek sampingnya.',
      }
    )
  }, [activeReaction])

  const activeTasksList = useMemo<TaskRunState[]>(() => {
    return (run.activeTasks ?? []).filter((t) => t.status === 'ACTIVE')
  }, [run.activeTasks])

  return (
    <ModalBackdrop zIndex="z-[140]">
      {/* Background Ambience with Pia Lab Backdrop */}
      <div
        className="fixed inset-0 pointer-events-none opacity-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${PIA_LAB_ASSETS.tabletopPiaLab})` }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="w-[1140px] max-w-[96vw] max-h-[94vh] bg-[#FAF6EE] border-4 border-[#362217] rounded-3xl shadow-2xl p-6 relative select-none text-[#241711] overflow-hidden flex flex-col"
      >
        {/* Lab Report Sheet Header */}
        <div className="flex items-center justify-between border-b-2 border-[#362217] pb-4 mb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#D97706]/15 border-2 border-[#D97706] flex items-center justify-center text-[#362217] shadow-sm">
              <FlaskConical size={26} className="text-[#B45309]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black tracking-widest text-[#B45309] uppercase bg-[#D97706]/15 px-2.5 py-0.5 rounded-md border border-[#D97706]/30">
                  LEMBAR LAPORAN PRAKTIKUM STOIKIOMETRI
                </span>
                <span className="text-xs font-bold text-[#6b5446]">
                  FMIPA · S1 Kimia Murni · Praktikan: Pia
                </span>
              </div>
              <h2 className="text-2xl font-black text-[#241711] tracking-tight mt-0.5">
                Sintesis Reagen Chapter {currentChapter}{' '}
                <span className="text-sm font-bold text-[#6b5446]">
                  (Masa Aktif: Cycle {run.cycle} s.d. {run.cycle + 3})
                </span>
              </h2>
            </div>
          </div>

          {/* Quick Utility Tools in Header */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click')
                setActiveDrawer(activeDrawer === 'TASKS' ? 'NONE' : 'TASKS')
              }}
              className={`px-3 py-2 rounded-xl border-2 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                activeDrawer === 'TASKS'
                  ? 'border-[#362217] bg-[#362217] text-[#FAF6EE]'
                  : 'border-[#362217] bg-[#FAF6EE] hover:bg-[#F5EDE0] text-[#241711]'
              }`}
            >
              <FileText size={15} />
              Laci Tugas ({activeTasksList.length})
            </button>

            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click')
                setActiveDrawer(activeDrawer === 'CODEX' ? 'NONE' : 'CODEX')
              }}
              className={`px-3 py-2 rounded-xl border-2 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-sm ${
                activeDrawer === 'CODEX'
                  ? 'border-[#362217] bg-[#362217] text-[#FAF6EE]'
                  : 'border-[#362217] bg-[#FAF6EE] hover:bg-[#F5EDE0] text-[#241711]'
              }`}
            >
              <BookOpen size={15} />
              10 Formula Reaksi
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="p-2 rounded-xl border-2 border-[#D4C3A3] bg-[#FCF8F0] hover:bg-rose-50 hover:border-rose-300 text-rose-700 transition-all cursor-pointer"
              title="Reset Formulasi"
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Modal Main Body (Grid 2 Kolom) */}
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0 overflow-y-auto pr-1">
          {/* KOLOM KIRI (7/12): Meja Kerja & Kartu Reagen */}
          <div className="col-span-7 flex flex-col gap-4">
            {/* Bagian 1: 3 Slot Formulasi Tabung Reaksi */}
            <div className="bg-[#F5EDE0] border-2 border-[#362217] rounded-2xl p-4 shadow-sm relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#6b5446] flex items-center gap-1.5">
                  <Flame size={15} className="text-[#D97706]" />
                  Aparatus Tabung Reaksi (3 Slot Senyawa)
                </span>
                <span className="text-xs font-bold text-[#8c6f5a]">
                  Isi 3 slot dari kartu reagen di bawah
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {slots.map((reagent, idx) => {
                  const info = REAGENTS_CATALOG.find((r) => r.type === reagent)
                  return (
                    <div
                      key={idx}
                      onClick={() => reagent && handleClearSlot(idx)}
                      className={`h-32 rounded-xl border-2 flex flex-col items-center justify-between p-2.5 relative transition-all ${
                        reagent
                          ? 'border-[#362217] bg-[#FAF6EE] cursor-pointer hover:bg-rose-50 shadow-md group'
                          : 'border-dashed border-[#D4C3A3] bg-[#FAF6EE]/60 cursor-default'
                      }`}
                    >
                      <span className="text-[11px] font-black uppercase text-[#8c6f5a] self-start">
                        Slot {idx + 1}
                      </span>

                      {info ? (
                        <>
                          <div className="w-14 h-14 rounded-lg flex items-center justify-center p-1 bg-white border border-[#D4C3A3] shadow-sm">
                            <img
                              src={info.assetPath}
                              alt={info.label}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="text-center w-full">
                            <span
                              className="text-xs font-black block leading-tight"
                              style={{ color: info.themeColor }}
                            >
                              {info.formula} {info.label}
                            </span>
                            <span className="text-[10px] text-rose-700 font-bold group-hover:underline block">
                              (Klik untuk lepas)
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-1.5 text-[#9e8778] my-auto">
                          <img
                            src={PIA_LAB_ASSETS.apparatusTestTube}
                            alt="Tabung Kosong"
                            className="w-8 h-8 object-contain opacity-40"
                          />
                          <span className="text-xs font-bold">Kosong</span>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Bagian 2: Rak 3 Kartu Reagen Fisik */}
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-[#6b5446] block mb-2">
                Rak Kartu Reagen Laboratorium (Klik untuk menambahkan ke slot)
              </span>

              <div className="grid grid-cols-3 gap-3">
                {REAGENTS_CATALOG.map((card) => (
                  <button
                    key={card.type}
                    type="button"
                    onClick={() => handleAddReagent(card.type)}
                    className="rounded-2xl border-2 border-[#362217] bg-[#FAF6EE] hover:bg-[#F5EDE0] active:scale-[0.98] transition-all p-3 text-left shadow-md flex flex-col justify-between cursor-pointer group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-xs font-black px-2 py-0.5 rounded-md border"
                        style={{
                          backgroundColor: `${card.themeColor}18`,
                          borderColor: card.borderColor,
                          color: card.themeColor,
                        }}
                      >
                        {card.formula}
                      </span>
                      <span className="text-[10px] font-bold text-[#8c6f5a] uppercase">
                        {card.subLabel}
                      </span>
                    </div>

                    <div className="w-full h-24 rounded-xl bg-white border border-[#D4C3A3] p-1 flex items-center justify-center mb-2 overflow-hidden shadow-inner group-hover:scale-105 transition-transform">
                      <img
                        src={card.assetPath}
                        alt={card.label}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-black text-[#241711] leading-tight">
                        {card.label}
                      </h4>
                      <p className="text-xs font-bold text-[#6b5446] mt-1 leading-snug line-clamp-2">
                        {card.role}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* KOLOM KANAN (5/12): Live Preview, Pia Companion, & Sintesis */}
          <div className="col-span-5 flex flex-col gap-3 relative">
            {/* Kotak Pia Companion (Reaktif) */}
            <div className="bg-[#FAF6EE] border-2 border-[#362217] rounded-2xl p-3 shadow-sm flex items-start gap-3">
              <div className="w-16 h-16 rounded-xl border-2 border-[#362217] bg-[#F5EDE0] overflow-hidden shrink-0 shadow-inner">
                <img
                  src={piaCompanion.sprite}
                  alt="Pia"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[11px] font-black uppercase text-[#B45309]">
                    Pia · Catatan Praktikan
                  </span>
                </div>
                <p className="text-xs font-bold text-[#241711] leading-relaxed">
                  "{piaCompanion.dialogue}"
                </p>
              </div>
            </div>

            {/* Kotak Preview Reaksi Stoikiometri */}
            <div className="bg-[#F5EDE0] border-2 border-[#362217] rounded-2xl p-4 shadow-sm flex-1 flex flex-col justify-between relative overflow-hidden">
              <div>
                <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-2 mb-3">
                  <span className="text-xs font-black uppercase tracking-wider text-[#6b5446]">
                    Hasil Reaksi Kimia
                  </span>
                  {activeReaction && (
                    <span className="text-xs font-black px-2 py-0.5 rounded bg-[#362217] text-[#FAF6EE]">
                      FORMULA: {slots.map((s) => `[${s}]`).join('')}
                    </span>
                  )}
                </div>

                {activeReaction ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-xl bg-white border-2 border-[#362217] p-1 flex items-center justify-center shrink-0 shadow-sm">
                        <img
                          src={PIA_LAB_ASSETS.apparatusErlenmeyer}
                          alt="Erlenmeyer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-black text-[#241711] tracking-tight leading-tight flex items-center gap-1.5">
                          <Sparkles size={18} className="text-[#D97706] shrink-0" />
                          {activeReaction.name}
                        </h3>
                        <span className="text-xs font-bold text-[#6b5446]">
                          Efek berlaku 4 Cycle ke depan
                        </span>
                      </div>
                    </div>

                    {/* Rincian Efek Positif & Negatif */}
                    <div className="flex flex-col gap-2">
                      {/* Positif */}
                      <div className="p-2.5 rounded-xl border border-[#16A34A] bg-[#16A34A]/10 flex items-start gap-2">
                        <CheckCircle2 size={16} className="text-[#16A34A] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-black uppercase text-[#16A34A] block">
                            Efek Katalis (Keuntungan)
                          </span>
                          <p className="text-xs font-bold text-[#241711] leading-snug">
                            {activeReaction.positiveEffect}
                          </p>
                        </div>
                      </div>

                      {/* Negatif */}
                      <div className="p-2.5 rounded-xl border border-rose-300 bg-rose-50 flex items-start gap-2">
                        <AlertCircle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-black uppercase text-rose-700 block">
                            Beban Toksik (Penalti / Risiko)
                          </span>
                          <p className="text-xs font-bold text-[#241711] leading-snug">
                            {activeReaction.negativeEffect}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-8 flex flex-col items-center justify-center text-center text-[#8c6f5a] gap-2">
                    <img
                      src={PIA_LAB_ASSETS.apparatusErlenmeyer}
                      alt="Erlenmeyer Kosong"
                      className="w-16 h-16 object-contain opacity-40"
                    />
                    <p className="text-xs font-bold max-w-[260px]">
                      Pilih 3 kartu reagen di rak sebelah kiri untuk membentuk reaksi stoikiometri.
                    </p>
                    <span className="text-[11px] text-[#8c6f5a]/80">
                      Terdapat 10 kombinasi reaksi kimia stoikiometri yang dapat diracik.
                    </span>
                  </div>
                )}
              </div>

              {/* Tombol Eksekusi Sintesis Reagen */}
              <div className="pt-3 border-t border-[#D4C3A3] mt-3">
                <button
                  type="button"
                  disabled={!activeReaction || isSynthesizing}
                  onClick={handleConfirmSynthesize}
                  className={`w-full py-3.5 px-4 rounded-xl border-2 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md flat-sheen cursor-pointer ${
                    activeReaction && !isSynthesizing
                      ? 'border-[#362217] bg-[#362217] text-[#FAF6EE] hover:bg-[#241711] active:scale-[0.98]'
                      : 'border-[#D4C3A3] bg-[#EDE2D1] text-[#9e8778] cursor-not-allowed opacity-75'
                  }`}
                >
                  {isSynthesizing ? 'Menyintesis Reagen...' : 'Sintesis Reagen & Mulai Babak'}
                  <ArrowRight size={18} />
                </button>
              </div>

              {/* Animasi Slam Stempel Terverifikasi saat Sintesis */}
              <AnimatePresence>
                {isSynthesizing && (
                  <motion.div
                    initial={{ scale: 2, opacity: 0, rotate: -15 }}
                    animate={{ scale: 1, opacity: 1, rotate: -8 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="absolute inset-0 flex items-center justify-center bg-[#FAF6EE]/80 z-20 pointer-events-none"
                  >
                    <img
                      src={PIA_LAB_ASSETS.stampLabApproved}
                      alt="Terverifikasi"
                      className="w-48 h-48 object-contain drop-shadow-xl"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SLIDE-IN DRAWER 1: LACI TUGAS & LEMBAR AKADEMIK               */}
        {/* ============================================================== */}
        <AnimatePresence>
          {activeDrawer === 'TASKS' && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute top-0 right-0 bottom-0 w-[420px] bg-[#FAF6EE] border-l-4 border-[#362217] shadow-2xl z-30 p-5 flex flex-col"
            >
              <div className="flex items-center justify-between border-b-2 border-[#362217] pb-3 mb-4">
                <div>
                  <h3 className="text-base font-black text-[#241711] uppercase tracking-wide flex items-center gap-2">
                    <FileText size={18} /> Laci Tugas Semester
                  </h3>
                  <span className="text-xs font-bold text-[#6b5446]">
                    Daftar tugas aktif yang akan dihadapi
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDrawer('NONE')}
                  className="p-1.5 rounded-lg border border-[#D4C3A3] hover:bg-stone-200 text-[#241711] cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-1 flex flex-col gap-3">
                {activeTasksList.length === 0 ? (
                  <div className="py-12 text-center text-xs font-bold text-[#8c6f5a]">
                    Tidak ada tugas aktif di semester ini.
                  </div>
                ) : (
                  activeTasksList.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl border-2 border-[#362217] bg-[#F5EDE0] shadow-sm flex flex-col gap-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-[#241711] truncate max-w-[200px]">
                          {t.name}
                        </span>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#362217] text-[#FAF6EE] uppercase">
                          {t.scale}
                        </span>
                      </div>

                      <div className="text-[11px] font-bold text-[#6b5446] flex items-center justify-between">
                        <span>Matkul: {t.course}</span>
                        <span>Sisa: {t.remainingBabak ?? 0} Babak</span>
                      </div>

                      {/* Progress bar */}
                      <div className="w-full bg-[#D4C3A3] h-2 rounded-full overflow-hidden mt-1">
                        <div
                          className="bg-[#241711] h-full rounded-full transition-all"
                          style={{
                            width: `${Math.min(100, (t.progress / t.targetProgress) * 100)}%`,
                          }}
                        />
                      </div>
                      <div className="text-right text-[10px] font-black text-[#241711]">
                        {t.progress} / {t.targetProgress} Progres
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ============================================================== */}
        {/* SLIDE-IN DRAWER 2: JURNAL 10 FORMULA REAKSI (RECIPE CODEX)     */}
        {/* ============================================================== */}
        <AnimatePresence>
          {activeDrawer === 'CODEX' && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute top-0 right-0 bottom-0 w-[540px] bg-[#FAF6EE] border-l-4 border-[#362217] shadow-2xl z-30 p-5 flex flex-col"
            >
              <div className="flex items-center justify-between border-b-2 border-[#362217] pb-3 mb-4">
                <div>
                  <h3 className="text-base font-black text-[#241711] uppercase tracking-wide flex items-center gap-2">
                    <BookOpen size={18} /> 10 Formula Stoikiometri
                  </h3>
                  <span className="text-xs font-bold text-[#6b5446]">
                    Klik salah satu reaksi untuk mengisi slot otomatis
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDrawer('NONE')}
                  className="p-1.5 rounded-lg border border-[#D4C3A3] hover:bg-stone-200 text-[#241711] cursor-pointer"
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
                      className="p-3 rounded-xl border-2 border-[#362217] bg-[#F5EDE0] hover:bg-[#EDE2D1] transition-all flex flex-col gap-2 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          {reagents.map((r, i) => (
                            <span
                              key={i}
                              className="text-xs font-black px-1.5 py-0.5 rounded bg-[#362217] text-[#FAF6EE]"
                            >
                              {r}
                            </span>
                          ))}
                          <span className="text-xs font-black text-[#241711] ml-1">{def.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleQuickFill(reagents)}
                          className="px-2.5 py-1 rounded-lg border border-[#362217] bg-[#FAF6EE] hover:bg-[#362217] hover:text-[#FAF6EE] text-[11px] font-black uppercase transition-all cursor-pointer"
                        >
                          Gunakan Formula
                        </button>
                      </div>

                      <div className="text-[11px] font-bold leading-tight">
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
      </motion.div>
    </ModalBackdrop>
  )
}
