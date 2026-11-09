// src/components/TutorialChoiceModal.tsx - Differentiated Guide Format Selector (Text Manual vs In-Game Tabletop)
import React from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Sparkles, X, FileText, Gamepad2, MousePointerClick, ArrowRight, Clock, CheckCircle2 } from 'lucide-react'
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
      <div className="w-[1080px] max-w-[95%] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl shadow-2xl p-7 flex flex-col justify-between select-none">
        {/* Header Bar */}
        <div className="flex justify-between items-center border-b-2 border-[#EADBCE] pb-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-black tracking-widest text-[#5C3D24] uppercase px-3 py-1 rounded-lg bg-[#EADBCE] border border-[#CBB59D]">
                PANDUAN AKADEMIK
              </span>
              <span className="text-sm font-bold text-[#8C6D53]">· Mahasiswa Baru</span>
            </div>
            <h3 className="font-black text-3xl text-[#3D2614] mt-1.5 tracking-wide">
              PILIH FORMAT PANDUAN
            </h3>
            <p className="text-sm text-[#5C3D24] mt-1 font-semibold">
              Tentukan metode belajar yang paling nyaman sebelum memulai perkuliahan semester
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click')
              onClose()
            }}
            className="p-2 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D24] hover:text-[#3D2614] transition-colors cursor-pointer border border-[#CBB59D]"
            title="Tutup Modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* 2 Differentiated Choice Cards: Left (Text Document) vs Right (Live Gameplay Simulation) */}
        <div className="grid grid-cols-2 gap-6 my-6 items-stretch">
          {/* Card 1: Quick Guide (Buku Panduan Tekstual) */}
          <motion.div
            whileHover={{ scale: 1.015, y: -3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              soundManager.playSfx('click')
              onSelectQuickGuide()
            }}
            className="relative rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] shadow-xs hover:shadow-md p-6 flex flex-col justify-between cursor-pointer group transition-all"
          >
            <div className="space-y-3.5">
              {/* Card Meta Header */}
              <div className="flex justify-between items-center">
                <span className="text-xs font-black tracking-wider px-3 py-1 rounded-lg bg-[#EADBCE] text-[#5C3D24] border border-[#CBB59D] uppercase">
                  OPSI [A] · DOKUMEN BACAAN
                </span>
                <span className="text-xs font-bold text-[#8C6D53] flex items-center gap-1 bg-[#FAF6EE] px-2.5 py-1 rounded-md border border-[#D4C3A3]">
                  <Clock size={13} />
                  <span>~3 Menit Baca Santai</span>
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h4 className="text-2xl font-black text-[#3D2614] group-hover:text-[#5C3D24] transition-colors flex items-center gap-2">
                  <BookOpen size={22} className="text-[#8C6D53] shrink-0" />
                  <span>BUKU PEDOMAN TEKS</span>
                </h4>
                <p className="text-xs font-bold text-[#8C6D53] mt-0.5">
                  Buku Saku Orientasi &amp; Lembar Regulasi Akademik
                </p>
                <p className="text-sm text-[#5C3D24] font-medium leading-relaxed mt-2">
                  Pedoman tertulis lengkap berisi rangkuman 4 vitalitas, mekanisme 16 hari babak kuliah, aturan absensi, hingga hierarki 10 cabang kelulusan.
                </p>
              </div>

              {/* Visual Preview 1: Ruled Notebook Paper Snippet */}
              <div className="rounded-xl bg-[#FAF6EE] border-2 border-[#D4C3A3] p-3.5 flex flex-col justify-between gap-2 shadow-2xs">
                <div className="flex items-center justify-between border-b border-[#D4C3A3]/70 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4C3A3] border border-[#8C6D53]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D4C3A3] border border-[#8C6D53]" />
                    <span className="text-xs font-black text-[#8C6D53] uppercase tracking-wider pl-1">
                      Lembar Panduan Mahasiswa
                    </span>
                  </div>
                  <span className="text-xs font-black px-2 py-0.5 rounded bg-[#EADBCE] text-[#5C3D24]">
                    FORMAT TEKS
                  </span>
                </div>
                {/* Visual Ruled Document Lines */}
                <div className="space-y-1.5 py-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#8C6D53]">Bab 1</span>
                    <div className="h-2 w-3/5 bg-[#D4C3A3]/80 rounded" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#8C6D53]">Bab 2</span>
                    <div className="h-2 w-4/5 bg-[#EADBCE] rounded" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#8C6D53]">Bab 3</span>
                    <div className="h-2 w-1/2 bg-[#EADBCE] rounded" />
                  </div>
                </div>
                <div className="text-xs text-[#6F5643] font-semibold flex items-center gap-1.5 pt-1.5 border-t border-[#D4C3A3]/50">
                  <FileText size={13} className="text-[#8C6D53] shrink-0" />
                  <span>Baca dengan tenang tanpa gameplay interaktif · Kapan saja</span>
                </div>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2 text-xs text-[#5C3D24] font-semibold bg-[#FAF6EE] p-3 rounded-xl border border-[#D4C3A3]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#2D6A4F] shrink-0" />
                  <span>Rincian 4 Bar Vitalitas: Energi, Joy, Stres, &amp; Pemahaman</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#2D6A4F] shrink-0" />
                  <span>Tabel 16 Hari Semester (Pagi, Siang, Sore, Malam)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#2D6A4F] shrink-0" />
                  <span>Daftar Aturan Presensi &amp; 10 Syarat Kelulusan</span>
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="mt-5 pt-3.5 border-t-2 border-[#EADBCE] flex items-center justify-between">
              <span className="text-sm font-black text-[#3D2614] group-hover:text-[#5C3D24] transition-colors">
                BACA BUKU PEDOMAN
              </span>
              <div className="p-2 rounded-xl bg-[#EADBCE] group-hover:bg-[#D4C3A3] text-[#3D2614] transition-all group-hover:translate-x-1">
                <ArrowRight size={16} />
              </div>
            </div>
          </motion.div>

          {/* Card 2: Interactive Tutorial (Simulasi Meja Belajar In-Game) */}
          <motion.div
            whileHover={{ scale: 1.015, y: -3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => {
              soundManager.playSfx('click')
              onSelectInteractive()
            }}
            className="relative rounded-2xl bg-[#FFFBF5] border-2 border-[#B45309] hover:border-[#92400E] shadow-sm hover:shadow-lg p-6 flex flex-col justify-between cursor-pointer group transition-all ring-1 ring-[#B45309]/30"
          >
            <div className="space-y-3.5">
              {/* Card Meta Header */}
              <div className="flex justify-between items-center">
                <span className="text-xs font-black tracking-wider px-3 py-1 rounded-lg bg-[#B45309] text-[#FAF6EE] uppercase shadow-xs">
                  OPSI [B] · PRAKTIK IN-GAME
                </span>
                <span className="text-xs font-black tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#B45309]/15 text-[#B45309] border border-[#B45309]/30">
                  ⭐ DIREKOMENDASIKAN
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h4 className="text-2xl font-black text-[#3D2614] group-hover:text-[#B45309] transition-colors flex items-center gap-2">
                  <Sparkles size={22} className="text-[#B45309] shrink-0" />
                  <span>SIMULASI MEJA BELAJAR</span>
                </h4>
                <p className="text-xs font-bold text-[#8C6D53] mt-0.5">
                  Tur Interaktif Langsung di Layar Game Asli
                </p>
                <p className="text-sm text-[#5C3D24] font-medium leading-relaxed mt-2">
                  Terjun langsung ke meja belajar mahasiswa! Dipandu panah interaktif langkah demi langkah untuk klik kartu, sematkan tugas, masuk kelas, dan memahami antarmuka.
                </p>
              </div>

              {/* Visual Preview 2: Live In-Game Tabletop Vignette */}
              <div className="rounded-xl border-2 border-[#8C6D53] relative overflow-hidden shadow-xs h-[106px] bg-[#241711] flex items-center">
                {/* Tabletop Background Art */}
                <img
                  src="/assets/bg/tabletop_game.webp"
                  alt="Cuplikan Meja Belajar"
                  className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/35" />

                {/* Floating In-Game Mini Elements: Pomodoro Card & Click Pointer */}
                <div className="absolute inset-x-3 inset-y-2 flex items-center justify-between z-10 pointer-events-none">
                  {/* Left Pill: Live Game Tag */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-black text-white bg-black/70 px-2 py-0.5 rounded border border-white/20 flex items-center gap-1.5">
                      <Gamepad2 size={13} className="text-[#F59E0B]" />
                      <span>Layar Meja 16:9</span>
                    </span>
                    <span className="text-xs font-bold text-[#FDE68A] drop-shadow-sm">
                      Bimbingan Panah Interaktif
                    </span>
                  </div>

                  {/* Right: Card + Pointer Badge */}
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/cards/tek_01_pomodoro.webp"
                      alt="Kartu Pomodoro"
                      className="w-12 h-16 object-contain rounded-md shadow-md border border-[#D4C3A3] -rotate-6 group-hover:rotate-0 transition-transform"
                    />
                    <div className="bg-[#FAF6EE] text-[#3D2614] text-xs font-black px-2 py-1 rounded-md shadow border border-[#8C6D53] flex items-center gap-1 animate-pulse">
                      <MousePointerClick size={13} className="text-[#B45309]" />
                      <span>Coba Main!</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Feature Checklist */}
              <div className="space-y-2 text-xs text-[#5C3D24] font-semibold bg-[#FAF6EE] p-3 rounded-xl border border-[#D4C3A3]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#B45309] shrink-0" />
                  <span>Praktik Eksekusi Kartu Pomodoro &amp; Manajemen Tenaga</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#B45309] shrink-0" />
                  <span>Simulasi Laci Tugas (Ambil &amp; Taruh di Meja Belajar)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-[#B45309] shrink-0" />
                  <span>Aman &amp; Ramah Pemula: Bebas dilewati kapan saja via [ESC]</span>
                </div>
              </div>
            </div>

            {/* Bottom Button */}
            <div className="mt-5 pt-3.5 border-t-2 border-[#EADBCE] flex items-center justify-between">
              <span className="text-sm font-black text-[#B45309] group-hover:text-[#78350F] transition-colors">
                MULAI SIMULASI INTERAKTIF
              </span>
              <div className="p-2 rounded-xl bg-[#B45309] group-hover:bg-[#92400E] text-[#FAF6EE] transition-all group-hover:translate-x-1 shadow-sm">
                <ArrowRight size={16} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer Tip */}
        <div className="flex items-center justify-between pt-3.5 border-t-2 border-[#EADBCE] text-sm text-[#8C6D53]">
          <span className="font-semibold">💡 Kamu dapat melewati tutorial sewaktu-waktu di dalam game melalui tombol pojok kanan atas.</span>
          <span className="font-black text-[#5C3D24] bg-[#EADBCE] px-3 py-1 rounded-lg border border-[#CBB59D]">
            Tekan [ESC] untuk batal
          </span>
        </div>
      </div>
    </ModalBackdrop>
  )
}
