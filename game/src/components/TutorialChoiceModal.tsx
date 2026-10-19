// src/components/TutorialChoiceModal.tsx - Flat Paper Notebook Guide Selector
import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Sparkles, X } from 'lucide-react'
import { soundManager } from './AudioPlayer'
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
      <div className="w-[1040px] max-w-[95vw] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl shadow-2xl p-8 flex flex-col justify-between select-none">
        {/* Header Bar */}
        <div className="flex justify-between items-center border-b border-[#D4C3A3] pb-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-black tracking-widest text-[#5C3D24] uppercase px-3 py-1 rounded-lg bg-[#EADBCE] border border-[#CBB59D]">
                PANDUAN AKADEMIK
              </span>
              <span className="text-sm text-[#8C6D52]">· Mahasiswa Baru</span>
            </div>
            <h3 className="font-black text-3xl text-[#3D2614] mt-1.5 tracking-wide">
              PILIH FORMAT PANDUAN
            </h3>
            <p className="text-sm text-[#5C3D24] mt-1 font-medium">
              Tentukan metode belajar yang paling nyaman sebelum memulai semester
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click')
              onClose()
            }}
            className="p-2 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D24] hover:text-[#3D2614] transition-colors cursor-pointer"
            title="Tutup Modal"
          >
            <X size={26} />
          </button>
        </div>

        {/* 2 Side-by-Side Choice Anime Cards */}
        <div className="grid grid-cols-2 gap-6 my-6">
          {/* Card 1: Quick Guide */}
          <motion.div
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onSelectQuickGuide()
            }}
            className="relative rounded-2xl bg-[#F4EBE1] border-2 border-[#D4C3A3] hover:border-[#8C6D52] shadow-sm hover:shadow-md p-6 flex flex-col justify-between cursor-pointer group transition-all overflow-hidden"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-black tracking-widest px-3 py-1 rounded-lg bg-[#EADBCE] text-[#5C3D24] border border-[#CBB59D]">
                  OPSI [A] · MANUAL
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#5C3D24] group-hover:scale-105 transition-transform">
                  <BookOpen size={20} />
                </div>
              </div>

              {/* Title & Description */}
              <div className="mt-4">
                <h4 className="text-2xl font-black text-[#3D2614] group-hover:text-[#5C3D24] transition-colors">
                  QUICK GUIDE
                </h4>
                <p className="text-xs font-bold text-[#8C6D52] mt-1">
                  Buku Pedoman &amp; Mekanik Akademik
                </p>
                <p className="text-sm text-[#5C3D24] font-medium leading-relaxed mt-2.5">
                  Baca pedoman teks lengkap, rincian 4 bar vitalitas mahasiswa, aturan absensi kuliah, hingga hierarki 10 ending kelulusan.
                </p>
              </div>

              {/* Feature Points */}
              <div className="mt-4 space-y-2 text-xs text-[#5C3D24] font-semibold bg-[#FAF6EE] p-3.5 rounded-xl border border-[#D4C3A3]">
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D53] font-bold">•</span>
                  <span>Rincian 4 Vitalitas: Energi, Joy, Stres, Pemahaman</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D53] font-bold">•</span>
                  <span>Siklus 16 Hari: Pagi, Siang, Sore, Malam</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D53] font-bold">•</span>
                  <span>Aturan Absensi Kuliah &amp; Hierarki 10 Ending</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-[#D4C3A3] flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#3D2614]">BACA MANUAL SEKARANG</span>
              <span className="text-base text-[#5C3D24] group-hover:translate-x-1 transition-transform">➔</span>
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
            className="relative rounded-2xl bg-[#F4EBE1] border-2 border-[#8C6D52] hover:border-[#5C3D24] shadow-sm hover:shadow-md p-6 flex flex-col justify-between cursor-pointer group transition-all overflow-hidden"
          >
            {/* Recommended Tag */}
            <div className="absolute top-4 right-4 z-20">
              <span className="text-xs font-black tracking-wider uppercase px-3 py-1 rounded-full bg-[#B45309] text-[#FAF6EE] shadow-sm">
                DIREKOMENDASIKAN
              </span>
            </div>

            <div>
              <div className="flex justify-between items-start">
                <span className="text-xs font-black tracking-widest px-3 py-1 rounded-lg bg-[#EADBCE] text-[#5C3D24] border border-[#CBB59D]">
                  OPSI [B] · PRAKTIK
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#B45309] group-hover:scale-105 transition-transform">
                  <Sparkles size={20} />
                </div>
              </div>

              {/* Title & Description */}
              <div className="mt-4">
                <h4 className="text-2xl font-black text-[#3D2614] group-hover:text-[#5C3D24] transition-colors">
                  TUTORIAL INTERAKTIF LENGKAP
                </h4>
                <p className="text-xs font-bold text-[#8C6D52] mt-1">
                  Tur Langsung 22 Elemen &amp; Pop-up + Simulasi Praktik
                </p>
                <p className="text-sm text-[#5C3D24] font-medium leading-relaxed mt-2.5">
                  Tur interaktif menyeluruh yang langsung menunjuk setiap elemen UI, membuka pop-up Karakter, Dossier &amp; Pin Tugas, Simulasi Kuliah, membedah Kotak Detail Kartu, hingga rumus &amp; standar lulus.
                </p>
              </div>

              {/* Feature Points */}
              <div className="mt-4 space-y-2 text-xs text-[#5C3D24] font-semibold bg-[#FAF6EE] p-3.5 rounded-xl border border-[#D4C3A3]">
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D53] font-bold">•</span>
                  <span>Bedah 3 Stat + Beban, Pop-up Karakter &amp; Anatomi Kotak Detail Kartu</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D53] font-bold">•</span>
                  <span>Simulasi Langsung Pop-up Kuliah, Dossier (Cara &amp; Kapan Pin), &amp; 5 Side Button</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#8C6D53] font-bold">•</span>
                  <span>Praktik Kartu Pomodoro, Turn-In Tugas &amp; Ringkasan Rumus / Cara Menang</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-[#D4C3A3] flex items-center justify-between">
              <span className="text-xs font-extrabold text-[#3D2614]">MULAI TUTORIAL INTERAKTIF</span>
              <span className="text-base text-[#5C3D24] group-hover:translate-x-1 transition-transform">➔</span>
            </div>
          </motion.div>
        </div>

        {/* Footer Tip */}
        <div className="flex items-center justify-between pt-4 border-t border-[#D4C3A3] text-sm text-[#8C6D52]">
          <span>💡 Kamu dapat melewati tutorial sewaktu-waktu di dalam game.</span>
          <span className="font-semibold text-[#8C6D52]">Tekan [ESC] untuk batal</span>
        </div>
      </div>
    </ModalBackdrop>
  )
}
