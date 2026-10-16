// src/screens/LectureBanner.tsx - PG-08 Passive Lecture Story-Through Banner with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';

interface LectureBannerProps {
  courseName: string;
  onDismiss: () => void;
}

export const LectureBanner: React.FC<LectureBannerProps> = ({ courseName, onDismiss }) => {
  React.useEffect(() => {
    soundManager.playSfx('bell');
  }, []);

  return (
    <ModalBackdrop zIndex="z-50" onClose={onDismiss}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="w-[600px]"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-8 flex flex-col items-center text-center gap-5"
        >
          <span className="px-3 py-1 rounded-md bg-[var(--color-blue-sky)]/20 text-[var(--color-blue-sky)] text-xs font-bold tracking-widest border border-[var(--color-blue-sky)]/40 flex items-center gap-1.5">
            <GraduationCap size={14} />
            <span>SESI PERKULIAHAN PASIF</span>
          </span>
          <h3 className="font-black text-2xl text-[var(--color-ink)]">
            KULIAH HARIAN: {courseName.toUpperCase()}
          </h3>
          <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed max-w-md">
            Kamu hadir mendengarkan materi kuliah di kampus secara mandiri. Semester tetap berjalan lancar tanpa menguras stamina aktif.
          </p>
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              soundManager.playSfx('click');
              onDismiss();
            }}
            className="cursor-pointer mt-2"
          >
            <GlassPanel
              shape="chevron"
              tone="glass-accent"
              className="w-72 h-12 sheen"
              innerClassName="flex items-center justify-center gap-2 text-xs font-black text-[var(--color-blue-abyss)] tracking-wider"
            >
              <span>KEMBALI KE MEJA NUGAS</span>
              <ArrowRight size={14} />
            </GlassPanel>
          </motion.div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
