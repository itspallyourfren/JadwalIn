// src/components/TutorialCompletionModal.tsx - Flat Paper Notebook Tutorial Celebration Modal
import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, GraduationCap, Play, RotateCcw } from 'lucide-react'
import { soundManager } from './AudioPlayer'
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
      <div className="w-[920px] max-w-[95vw] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl shadow-2xl p-10 flex flex-col justify-between select-none">
        {/* Header Celebration */}
        <div className="text-center flex flex-col items-center border-b border-[#D4C3A3] pb-6">
          <div className="w-20 h-20 rounded-2xl bg-[#EADBCE] border-2 border-[#CBB59D] flex items-center justify-center text-[#5C3D24] mb-4">
            <GraduationCap size={44} />
          </div>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-black tracking-widest text-[#2D5A27] uppercase px-3 py-1 rounded-lg bg-[#E8F5E9] border border-[#C8E6C9]">
              SIMULASI BERHASIL
            </span>
          </div>

          <h2 className="text-3xl font-black text-[#3D2614] tracking-wide">
            TUTORIAL SELESAI — MAHASISWA SIAP TEMPUR!
          </h2>
          <p className="text-sm text-[#5C3D24] mt-2 max-w-xl leading-relaxed">
            Selamat! Kamu telah menguasai ritme dasar meja belajar, manajemen 4 kondisi vitalitas, dan cara mengeksekusi kartu teknik di Jadwal-In!.
          </p>
        </div>

        {/* Competencies Mastered Checklist */}
        <div className="my-7 grid grid-cols-2 gap-4">
          <div className="p-4.5 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex items-start gap-3.5">
            <CheckCircle size={22} className="text-[#2D5A27] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black text-[#3D2614]">4 Bar Vitalitas</h4>
              <p className="text-xs text-[#5C3D24] mt-1 leading-snug">
                Paham bahaya Stres 10 (Burnout) dan Joy 0 (Apatis).
              </p>
            </div>
          </div>

          <div className="p-4.5 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex items-start gap-3.5">
            <CheckCircle size={22} className="text-[#2D5A27] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black text-[#3D2614]">Siklus 16 Hari</h4>
              <p className="text-xs text-[#5C3D24] mt-1 leading-snug">
                Memahami transisi babak: Pagi, Siang, Sore, dan Malam.
              </p>
            </div>
          </div>

          <div className="p-4.5 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex items-start gap-3.5">
            <CheckCircle size={22} className="text-[#2D5A27] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black text-[#3D2614]">Kartu Teknik & Eksekusi</h4>
              <p className="text-xs text-[#5C3D24] mt-1 leading-snug">
                Memilih kartu belajar, tombol eksekusi anti-skip, dan menuntaskan tugas 100%.
              </p>
            </div>
          </div>

          <div className="p-4.5 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex items-start gap-3.5">
            <CheckCircle size={22} className="text-[#2D5A27] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-black text-[#3D2614]">Istirahat & Transkrip</h4>
              <p className="text-xs text-[#5C3D24] mt-1 leading-snug">
                Aksi istirahat cepat dan shortcut [Tab] untuk transkrip nilai.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 items-center justify-between pt-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onReturnToMainMenu()
            }}
            className="flex-1 h-14 rounded-2xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#5C3D24] hover:text-[#3D2614] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all relative overflow-hidden flat-sheen"
          >
            <RotateCcw size={18} />
            <span>KEMBALI KE MENU UTAMA</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onStartNewRun()
            }}
            className="flex-1 h-14 rounded-2xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] font-black text-sm flex items-center justify-center gap-2.5 cursor-pointer transition-all relative overflow-hidden flat-sheen shadow-sm"
          >
            <Play size={18} fill="currentColor" />
            <span>MULAI SEMESTER BARU</span>
          </motion.button>
        </div>
      </div>
    </ModalBackdrop>
  )
}
