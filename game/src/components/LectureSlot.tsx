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
        className="w-[820px] max-w-[95vw] rounded-3xl glass-strong shadow-2xl p-8 flex flex-col gap-6 border border-white/30"
      >
        {/* Header Foto Kelas Sinematik Rounded */}
        <div className="relative h-60 w-full rounded-2xl overflow-hidden shadow-md">
          <img
            src="/assets/bg/bg_college_time.webp"
            alt="College Lecture Classroom"
            className="w-full h-full object-cover filter brightness-95"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-blue-abyss)]/90 via-[var(--color-blue-abyss)]/40 to-transparent" />

          {/* Top Badges */}
          <div className="absolute top-4 left-5 right-5 flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-lg bg-[var(--color-blue-sky)]/25 border border-[var(--color-blue-sky)]/40 text-[var(--color-blue-sky)] font-extrabold text-sm flex items-center gap-2">
              <GraduationCap size={18} />
              JADWAL KULIAH WAJIB
            </span>
            <span
              className={`px-4 py-1.5 rounded-lg text-sm font-black border ${
                absenceCount >= 1
                  ? 'bg-[var(--color-stress)]/25 border-[var(--color-stress)]/50 text-[var(--color-stress)]'
                  : 'bg-white/15 border-white/25 text-[var(--color-ink)]'
              }`}
            >
              Absen Bolos: {absenceCount}/1
            </span>
          </div>

          {/* Classroom Title Info */}
          <div className="absolute bottom-4 left-5 right-5">
            <h3 className="text-2xl font-black text-[var(--color-ink)] tracking-tight">
              Sesi Perkuliahan Tatap Muka
            </h3>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1">
              Dosen pengampu sedang membagikan materi esensial di kelas tatap muka.
            </p>
          </div>
        </div>

        {/* 2 Kolom Pilihan Aksi Bersih */}
        <div className="grid grid-cols-2 gap-5">
          {/* Kartu Kiri: HADIRI PERKULIAHAN */}
          <div className="rounded-2xl p-5 border border-[var(--color-blue-sky)]/35 bg-[var(--color-blue-sky)]/10 flex flex-col justify-between gap-4 shadow-inner">
            <div className="space-y-2">
              <span className="font-black text-sm text-[var(--color-blue-sky)] flex items-center gap-2 uppercase tracking-wide">
                <Check size={18} /> Hadiri Perkuliahan
              </span>
              <p className="text-sm font-bold text-[var(--color-ink)] leading-snug">
                +15 Poin Pemahaman materi kuliah bersangkutan.
              </p>
              <p className="text-xs font-semibold text-[var(--color-ink-muted)]">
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
              className="w-full h-14 rounded-xl glass-accent font-black text-sm text-[var(--color-blue-abyss)] sheen flex items-center justify-center gap-2 cursor-pointer shadow-md transition-transform"
            >
              <span>HADIRI KELAS</span>
              <Check size={18} className="stroke-[3]" />
            </motion.button>
          </div>

          {/* Kartu Kanan: BOLOS KULIAH */}
          <div className="rounded-2xl p-5 border border-[var(--color-stress)]/35 bg-[var(--color-stress)]/10 flex flex-col justify-between gap-4 shadow-inner">
            <div className="space-y-2">
              <span className="font-black text-sm text-[var(--color-stress)] flex items-center gap-2 uppercase tracking-wide">
                <AlertCircle size={18} /> Bolos Kuliah
              </span>
              <p className="text-sm font-bold text-[var(--color-stress)] leading-snug">
                {absenceCount >= 1
                  ? 'PERINGATAN KRITIS: Bolos sekarang langsung DO (Game Over)!'
                  : 'Toleransi bolos tersisa 1x. Tidak dapat pemahaman.'}
              </p>
              <p className="text-xs font-semibold text-[var(--color-ink-muted)]">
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
              className="w-full h-14 rounded-xl glass font-bold text-sm text-[var(--color-stress)] border border-[var(--color-stress)]/30 hover:bg-[var(--color-stress)]/20 flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>BOLOS KULIAH</span>
              <X size={18} />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};
