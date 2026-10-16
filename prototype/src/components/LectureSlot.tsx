// src/components/LectureSlot.tsx - Mandatory Lecture Modal with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, AlertCircle, Check, X } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ModalBackdrop } from './ModalBackdrop';

interface LectureSlotProps {
  onAttend: () => void;
  onSkip: () => void;
  absenceCount: number;
}

export const LectureSlot: React.FC<LectureSlotProps> = ({
  onAttend,
  onSkip,
  absenceCount,
}) => {
  return (
    <ModalBackdrop zIndex="z-[110]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.25 }}
        className="w-[620px] rounded-2xl glass-strong shadow-2xl p-6 flex flex-col gap-4 border border-white/30"
      >
        {/* Header Foto Kelas Sinematik Rounded */}
        <div className="relative h-44 w-full rounded-xl overflow-hidden shadow-md">
          <img
            src="/assets/bg/bg_college_time.webp"
            alt="College Lecture Classroom"
            className="w-full h-full object-cover filter brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-blue-abyss)]/90 via-[var(--color-blue-abyss)]/40 to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between">
            <span className="px-3 py-1 rounded-md bg-[var(--color-blue-sky)]/25 border border-[var(--color-blue-sky)]/40 text-[var(--color-blue-sky)] font-extrabold text-xs flex items-center gap-1.5">
              <GraduationCap size={14} />
              JADWAL KULIAH WAJIB
            </span>
            <span
              className={`px-3 py-1 rounded-md text-xs font-black border ${
                absenceCount >= 1
                  ? 'bg-[var(--color-stress)]/25 border-[var(--color-stress)]/50 text-[var(--color-stress)]'
                  : 'bg-white/15 border-white/25 text-[var(--color-ink)]'
              }`}
            >
              Absen Bolos: {absenceCount}/1
            </span>
          </div>

          {/* Classroom Title Info */}
          <div className="absolute bottom-3 left-4 right-4">
            <h3 className="text-xl font-black text-[var(--color-ink)] tracking-tight">
              Sesi Perkuliahan Tatap Muka
            </h3>
            <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">
              Dosen pengampu sedang membagikan materi esensial di kelas tatap muka.
            </p>
          </div>
        </div>

        {/* 2 Kolom Pilihan Aksi Bersih */}
        <div className="grid grid-cols-2 gap-4">
          {/* Kartu Kiri: HADIRI PERKULIAHAN */}
          <div className="rounded-xl p-4 border border-[var(--color-blue-sky)]/35 bg-[var(--color-blue-sky)]/10 flex flex-col justify-between gap-3 shadow-inner">
            <div className="space-y-1.5">
              <span className="font-black text-xs text-[var(--color-blue-sky)] flex items-center gap-1.5 uppercase tracking-wide">
                <Check size={16} /> Hadiri Perkuliahan
              </span>
              <p className="text-xs font-bold text-[var(--color-ink)] leading-snug">
                +15 Poin Pemahaman materi kuliah bersangkutan.
              </p>
              <p className="text-[11px] text-[var(--color-ink-muted)]">
                Biaya: -3 Energi, -2 Joy, +1 Stres.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('success');
                onAttend();
              }}
              className="w-full py-2.5 rounded-xl glass-accent font-black text-xs text-[var(--color-blue-abyss)] sheen flex items-center justify-center gap-2 cursor-pointer shadow-md transition-transform"
            >
              <span>HADIRI KELAS</span>
              <Check size={16} className="stroke-[3]" />
            </motion.button>
          </div>

          {/* Kartu Kanan: BOLOS KULIAH */}
          <div className="rounded-xl p-4 border border-[var(--color-stress)]/35 bg-[var(--color-stress)]/10 flex flex-col justify-between gap-3 shadow-inner">
            <div className="space-y-1.5">
              <span className="font-black text-xs text-[var(--color-stress)] flex items-center gap-1.5 uppercase tracking-wide">
                <AlertCircle size={16} /> Bolos Kuliah
              </span>
              <p className="text-xs font-bold text-[var(--color-stress)] leading-snug">
                {absenceCount >= 1
                  ? 'PERINGATAN KRITIS: Bolos sekarang langsung DO (Game Over)!'
                  : 'Toleransi bolos tersisa 1x. Tidak dapat pemahaman.'}
              </p>
              <p className="text-[11px] text-[var(--color-ink-muted)]">
                Dapat +2 Joy instan santai di kos.
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('rest');
                onSkip();
              }}
              className="w-full py-2.5 rounded-xl glass font-bold text-xs text-[var(--color-stress)] border border-[var(--color-stress)]/30 hover:bg-[var(--color-stress)]/20 flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>BOLOS KULIAH</span>
              <X size={16} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};
