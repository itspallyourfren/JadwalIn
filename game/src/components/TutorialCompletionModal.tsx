// src/components/TutorialCompletionModal.tsx - Crystal Glass Tutorial Celebration Modal
import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, GraduationCap, Play, RotateCcw } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { GlassPanel } from './GlassPanel'
import { ModalBackdrop } from './ModalBackdrop'

interface TutorialCompletionModalProps {
  isOpen: boolean
  onStartNewRun: () => void
  onReturnToMainMenu: () => void
}

export const TutorialCompletionModal: React.FC<TutorialCompletionModalProps> = ({
  isOpen,
  onStartNewRun,
  onReturnToMainMenu,
}) => {
  if (!isOpen) return null

  return (
    <ModalBackdrop zIndex="z-[50000]" onClose={() => {}}>
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-[720px] max-w-[95vw]"
        innerClassName="p-8 flex flex-col justify-between select-none"
      >
        {/* Header Celebration */}
        <div className="text-center flex flex-col items-center border-b border-[var(--color-glass-edge-soft)] pb-5">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 border-2 border-amber-200 flex items-center justify-center shadow-[0_0_24px_rgba(251,191,36,0.4)] mb-3">
            <GraduationCap size={36} className="text-slate-950" />
          </div>

          <div className="flex items-center gap-2 mb-1">
            <span className="text-[11px] font-black tracking-widest text-amber-300 uppercase px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-300/40">
              SIMULASI BERHASIL
            </span>
          </div>

          <h2 className="text-2xl font-black text-white tracking-wide">
            TUTORIAL SELESAI — MAHASISWA SIAP TEMPUR!
          </h2>
          <p className="text-xs text-[var(--color-ink-muted)] mt-1.5 max-w-lg leading-relaxed">
            Selamat! Kamu telah menguasai ritme dasar meja belajar, manajemen 4 kondisi vitalitas, dan cara mengeksekusi kartu teknik di Jadwal-In!.
          </p>
        </div>

        {/* Competencies Mastered Checklist */}
        <div className="my-6 grid grid-cols-2 gap-3">
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-white">4 Bar Vitalitas</h4>
              <p className="text-[11px] text-slate-300/80 mt-0.5 leading-snug">
                Paham bahaya Stres 10 (Burnout) dan Joy 0 (Apatis).
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-white">Siklus 16 Hari</h4>
              <p className="text-[11px] text-slate-300/80 mt-0.5 leading-snug">
                Memahami transisi babak: Pagi, Siang, Sore, dan Malam.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-white">Kartu Teknik & Progres</h4>
              <p className="text-[11px] text-slate-300/80 mt-0.5 leading-snug">
                Memilih kartu belajar dan menuntaskan progres tugas 100%.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
            <CheckCircle size={18} className="text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-black text-white">Istirahat & Transkrip</h4>
              <p className="text-[11px] text-slate-300/80 mt-0.5 leading-snug">
                Aksi istirahat cepat dan shortcut [Tab] untuk transkrip nilai.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 items-center justify-between pt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onReturnToMainMenu()
            }}
            className="flex-1 h-12 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-slate-200 font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <RotateCcw size={15} />
            <span>KEMBALI KE MENU UTAMA</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onStartNewRun()
            }}
            className="flex-1 h-12 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 hover:from-amber-300 hover:to-orange-400 border border-amber-200 shadow-[0_4px_20px_rgba(245,158,11,0.4)] text-slate-950 font-black text-xs flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <Play size={16} fill="currentColor" />
            <span>MULAI SEMESTER BARU</span>
          </motion.button>
        </div>
      </GlassPanel>
    </ModalBackdrop>
  )
}
