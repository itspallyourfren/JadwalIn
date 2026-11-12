// src/screens/LectureBanner.tsx - PG-08 Passive Lecture Story-Through Banner with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';

import { useSettingsStore } from '../store/useSettingsStore';
import { t, tCourse } from '../engine/i18n';

interface LectureBannerProps {
  courseName: string;
  onDismiss: () => void;
}

export const LectureBanner: React.FC<LectureBannerProps> = ({ courseName, onDismiss }) => {
  const locale = useSettingsStore((s) => s.locale);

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
          innerClassName="p-8 flex flex-col items-center text-center gap-4"
        >
          <span className="px-3 py-1 rounded-md bg-[var(--color-energy)]/15 text-[var(--color-energy)] text-xs font-black tracking-widest border border-[var(--color-energy)]/30 flex items-center gap-1.5 uppercase">
            <GraduationCap size={14} />
            <span>{t('lecture.bannerNotice', undefined, locale)}</span>
          </span>
          <h3 className="font-black text-2xl text-[var(--color-coffee-roast)]">
            {t('lecture.bannerTitle', { course: tCourse(courseName, locale).toUpperCase() }, locale)}
          </h3>
          <p className="text-sm text-[var(--color-coffee-umber)] leading-relaxed max-w-md">
            {t('lecture.bannerDesc', undefined, locale)}
          </p>
          <button
            onClick={() => {
              soundManager.playSfx('click');
              onDismiss();
            }}
            className="relative overflow-hidden mt-2 px-8 h-12 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white text-xs font-black rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors flat-sheen"
          >
            <span>{t('common.continue', undefined, locale).toUpperCase()}</span>
            <ArrowRight size={14} />
          </button>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
