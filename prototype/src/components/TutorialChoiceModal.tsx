// src/components/TutorialChoiceModal.tsx - Crystal Glass Dual Card Guide Selector
import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Sparkles, X } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { GlassPanel } from './GlassPanel'
import { ModalBackdrop } from './ModalBackdrop'

interface TutorialChoiceModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectQuickGuide: () => void
  onSelectInteractive: () => void
}

export const TutorialChoiceModal: React.FC<TutorialChoiceModalProps> = ({
  isOpen,
  onClose,
  onSelectQuickGuide,
  onSelectInteractive,
}) => {
  if (!isOpen) return null

  return (
    <ModalBackdrop zIndex="z-50" onClose={onClose}>
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-[840px] max-w-[95vw]"
        innerClassName="p-7 flex flex-col justify-between select-none"
      >
        {/* Header Bar */}
        <div className="flex justify-between items-center border-b border-[var(--color-glass-edge-soft)] pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black tracking-widest text-cyan-300 uppercase px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-400/30">
                PANDUAN AKADEMIK
              </span>
              <span className="text-xs text-[var(--color-ink-muted)]">· Mahasiswa Baru</span>
            </div>
            <h3 className="font-black text-2xl text-[var(--color-accent-amber)] mt-1 tracking-wide">
              PILIH FORMAT PANDUAN
            </h3>
            <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
              Tentukan metode belajar yang paling nyaman sebelum memulai semester
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click')
              onClose()
            }}
            className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-white transition-colors cursor-pointer"
            title="Tutup Modal"
          >
            <X size={22} />
          </button>
        </div>

        {/* 2 Side-by-Side Choice Anime Cards */}
        <div className="grid grid-cols-2 gap-5 my-6">
          {/* Card 1: Quick Guide */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onSelectQuickGuide()
            }}
            className="relative rounded-2xl bg-gradient-to-b from-[#0a2f4c]/80 via-[#061e38]/90 to-[#041226]/95 border-2 border-cyan-400/40 hover:border-cyan-300 shadow-xl hover:shadow-[0_12px_32px_rgba(6,182,212,0.35)] p-5 flex flex-col justify-between cursor-pointer group transition-all overflow-hidden"
          >
            {/* Background Sheen & Decors */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex justify-between items-start z-10">
              <span className="text-[11px] font-black tracking-widest px-2.5 py-1 rounded bg-cyan-500/20 text-cyan-200 border border-cyan-300/40">
                OPSI [A]
              </span>
              <BookOpen size={20} className="text-cyan-300 group-hover:scale-110 transition-transform" />
            </div>

            {/* Illustration */}
            <div className="my-3 flex justify-center items-center h-40">
              <img
                src="/assets/menu/btn_quick_guide.webp"
                alt="Quick Guide"
                className="max-h-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Title & Description */}
            <div className="z-10">
              <h4 className="text-lg font-black text-white group-hover:text-cyan-200 transition-colors">
                QUICK GUIDE
              </h4>
              <p className="text-[11px] font-bold text-cyan-300/80 mt-0.5">
                Buku Pedoman & Mekanik Akademik
              </p>
              <p className="text-xs text-slate-300/85 font-medium leading-relaxed mt-2 line-clamp-3">
                Baca pedoman teks lengkap, rincian 4 bar vitalitas mahasiswa, aturan absensi kuliah, hingga hierarki 10 ending kelulusan.
              </p>
              <div className="mt-4 pt-3 border-t border-cyan-400/20 flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-cyan-200">BACA MANUAL</span>
                <span className="text-sm text-cyan-300 group-hover:translate-x-1 transition-transform">➔</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Tutorial */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onSelectInteractive()
            }}
            className="relative rounded-2xl bg-gradient-to-b from-[#3a2006]/85 via-[#231505]/90 to-[#140c03]/95 border-2 border-amber-400/50 hover:border-amber-300 shadow-xl hover:shadow-[0_12px_32px_rgba(245,158,11,0.4)] p-5 flex flex-col justify-between cursor-pointer group transition-all overflow-hidden"
          >
            {/* Recommended Tag */}
            <div className="absolute top-3 right-3 z-20">
              <span className="text-[11px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md">
                DIREKOMENDASIKAN
              </span>
            </div>

            {/* Background Sheen & Decors */}
            <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex justify-between items-start z-10">
              <span className="text-[11px] font-black tracking-widest px-2.5 py-1 rounded bg-amber-500/20 text-amber-200 border border-amber-300/40">
                OPSI [B]
              </span>
              <Sparkles size={20} className="text-amber-300 group-hover:scale-110 transition-transform" />
            </div>

            {/* Illustration */}
            <div className="my-3 flex justify-center items-center h-40">
              <img
                src="/assets/menu/btn_tutorial_interactive.webp"
                alt="Tutorial Interaktif"
                className="max-h-full object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>

            {/* Title & Description */}
            <div className="z-10">
              <h4 className="text-lg font-black text-white group-hover:text-amber-200 transition-colors">
                TUTORIAL INTERAKTIF
              </h4>
              <p className="text-[11px] font-bold text-amber-300/80 mt-0.5">
                Tur Meja Belajar + Praktik 1 Cycle
              </p>
              <p className="text-xs text-slate-300/85 font-medium leading-relaxed mt-2 line-clamp-3">
                Tur sorotan HUD Driver.js di meja belajar mahasiswa dan simulasi praktik bermain kartu teknik terbimbing dari Pagi hingga Malam.
              </p>
              <div className="mt-4 pt-3 border-t border-amber-400/20 flex items-center justify-between">
                <span className="text-[11px] font-extrabold text-amber-200">MULAI PRAKTIK</span>
                <span className="text-sm text-amber-300 group-hover:translate-x-1 transition-transform">➔</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Tip */}
        <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-[var(--color-ink-muted)]">
          <span>💡 Kamu dapat melewati tutorial sewaktu-waktu di dalam game.</span>
          <span className="font-semibold text-slate-400">Tekan [ESC] untuk batal</span>
        </div>
      </GlassPanel>
    </ModalBackdrop>
  )
}
