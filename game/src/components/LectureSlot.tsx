// src/components/LectureSlot.tsx - Mandatory Lecture Modal with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, AlertCircle, Check, X } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ModalBackdrop } from './ModalBackdrop';
import { useGameStore } from '../store/useGameStore';

interface LectureSlotProps {
  onAttend: () => void;
  onSkip: () => void;
  absenceCount: number;
  courseName?: string | null;
  phase?: string;
  isCelyn?: boolean;
}

export const LectureSlot: React.FC<LectureSlotProps> = ({
  onAttend,
  onSkip,
  absenceCount,
  courseName,
  phase,
  isCelyn: propIsCelyn,
}) => {
  const storeIsCelyn = useGameStore((s) => s.currentRun?.characterId === 'CHR-03');
  const isCelyn = propIsCelyn ?? storeIsCelyn;
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleAttendClick = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    soundManager.playSfx('success');
    onAttend();
  };

  const handleSkipClick = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    soundManager.playSfx('rest');
    onSkip();
  };
  return (
    <ModalBackdrop zIndex="z-[110]">
      <motion.div
        id="tutorial-lecture-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="w-[820px] max-w-[95vw] rounded-2xl bg-[var(--color-paper-cream)] border-2 border-[var(--color-coffee-roast)] p-7 flex flex-col gap-5 select-none"
      >
        {/* Header Foto Kelas Sinematik Rounded */}
        <div className="relative h-56 w-full rounded-xl overflow-hidden border border-[var(--color-coffee-roast)]/30">
          <img
            src="/assets/bg/bg_college_time.webp"
            alt="College Lecture Classroom"
            className="w-full h-full object-cover filter brightness-95"
          />
          <div className="absolute inset-0 bg-[var(--color-coffee-dark)]/50" />

          {/* Top Badges */}
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
            <span className="px-3.5 py-1.5 rounded-lg bg-[var(--color-paper-cream)] border border-[var(--color-coffee-roast)] text-[var(--color-ink)] font-black text-xs flex items-center gap-2">
              <GraduationCap size={16} className="text-[var(--color-coffee-roast)]" />
              {courseName
                ? `KULIAH${phase ? ` BABAK ${phase.toUpperCase()}` : ''}: ${courseName.toUpperCase()}`
                : 'JADWAL KULIAH WAJIB'}
            </span>
            <span
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black border ${
                absenceCount >= 1
                  ? 'bg-rose-100 border-rose-400 text-rose-800'
                  : 'bg-[var(--color-paper-cream)] border-[var(--color-coffee-roast)] text-[var(--color-ink)]'
              }`}
            >
              Absen Bolos: {absenceCount}/1
            </span>
          </div>

          {/* Classroom Title Info */}
          <div className="absolute bottom-4 left-5 right-5">
            <h3 className="text-2xl font-black text-white tracking-tight">
              {courseName
                ? `Kuliah Tatap Muka: ${courseName}${phase ? ` (${phase})` : ''}`
                : 'Sesi Perkuliahan Tatap Muka'}
            </h3>
            <p className="text-sm text-[var(--color-peanut-light)] mt-1 font-medium">
              Dosen pengampu sedang membagikan materi esensial di kelas tatap muka.
            </p>
          </div>
        </div>

        {/* 2 Kolom Pilihan Aksi Bersih */}
        <div className="grid grid-cols-2 gap-4">
          {/* Kartu Kiri: MASUK KELAS */}
          <div id="tutorial-lecture-attend" className="rounded-xl p-5 border-1.5 border-blue-300 bg-blue-50/70 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-black text-xs text-blue-900 flex items-center gap-1.5 uppercase tracking-wide">
                <Check size={16} /> Masuk Kelas &amp; Simak Materi
              </span>
              <p className="text-base font-bold text-blue-950 leading-snug">
                +{isCelyn ? 25 : 20} Poin Pemahaman pada mata kuliah ini.
              </p>
              <p className="text-sm font-semibold text-blue-800/80">
                Biaya: -3 Energi, +1 Stres.
              </p>
            </div>

            <motion.button
              whileHover={isSubmitting ? {} : { scale: 1.02 }}
              whileTap={isSubmitting ? {} : { scale: 0.98 }}
              disabled={isSubmitting}
              onClick={handleAttendClick}
              className={`w-full h-13 rounded-xl bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] font-black text-sm text-[var(--color-paper-cream)] tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors flat-sheen shadow-2xs ${
                isSubmitting ? 'opacity-70 cursor-wait' : ''
              }`}
            >
              <span>{isSubmitting ? 'MENYIMAK MATERI...' : 'MASUK KELAS'}</span>
              <Check size={18} className="stroke-[3]" />
            </motion.button>
          </div>

          {/* Kartu Kanan: BOLOS KULIAH */}
          <div id="tutorial-lecture-skip" className="rounded-xl p-5 border-1.5 border-rose-300 bg-rose-50/70 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <span className="font-black text-xs text-rose-900 flex items-center gap-1.5 uppercase tracking-wide">
                <AlertCircle size={16} /> Bolos Kuliah
              </span>
              <p className="text-base font-bold text-rose-950 leading-snug">
                {absenceCount >= 1
                  ? 'PERINGATAN: Jatah bolosmu sudah habis! Bolos lagi bakal langsung dikeluarkan dari kampus.'
                  : 'Toleransi bolos tersisa 1x. Tidak dapat poin pemahaman.'}
              </p>
              <p className="text-sm font-semibold text-rose-800/80">
                Melewati sesi kuliah tanpa perubahan stat. Kuota bolos berkurang. Waktu babak ini bebas kamu pakai untuk beraktivitas di meja!
              </p>
            </div>

            <motion.button
              whileHover={isSubmitting ? {} : { scale: 1.02 }}
              whileTap={isSubmitting ? {} : { scale: 0.98 }}
              disabled={isSubmitting}
              onClick={handleSkipClick}
              className={`w-full h-13 rounded-xl bg-rose-100 hover:bg-rose-200 border border-rose-300 font-black text-sm text-rose-800 tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors flat-sheen shadow-2xs ${
                isSubmitting ? 'opacity-70 cursor-wait' : ''
              }`}
            >
              <span>{isSubmitting ? 'MEMPROSES ABSEN...' : 'BOLOS KULIAH'}</span>
              <X size={18} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};
