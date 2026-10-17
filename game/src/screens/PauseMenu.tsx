// src/screens/PauseMenu.tsx - PG-10 Quick Pause Menu with GlassPanel
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Volume2, BookOpen, AlertOctagon, LogOut } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import { TutorialModal } from '../components/TutorialModal';
import { useGameStore } from '../store/useGameStore';
import { AudioSettingsModal } from './AudioSettingsModal';

interface PauseMenuProps {
  isOpen: boolean;
  onResume: () => void;
  onQuit: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({ isOpen, onResume, onQuit }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const resolveFinalRun = useGameStore((s) => s.resolveFinalRun);

  if (!isOpen) return null;

  const handleSurrender = () => {
    soundManager.playSfx('penalty' as 'rest');
    resolveFinalRun();
  };

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onResume}>
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[640px] max-w-[95vw]"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-10 flex flex-col items-center gap-5 text-center"
        >
          <span className="text-sm font-bold text-[var(--color-blue-sky)] tracking-widest uppercase">
            PERMAINAN DIJEDA (PAUSE)
          </span>
          <h3 className="text-4xl font-black text-[var(--color-ink)]">MENU JEDA</h3>
          <p className="text-sm text-[var(--color-ink-muted)]">
            Tekan ESC atau klik tombol di bawah untuk melanjutkan.
          </p>

          <div className="flex flex-col gap-3.5 w-full mt-3">
            {/* LANJUTKAN PERMAINAN (glass-accent chevron) */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('click');
                onResume();
              }}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="chevron"
                tone="glass-accent"
                className="w-full h-16 sheen"
                innerClassName="flex items-center justify-center gap-2.5 text-sm font-black text-[var(--color-blue-abyss)] tracking-wider"
              >
                <Play size={20} fill="currentColor" />
                <span>LANJUTKAN PERMAINAN</span>
              </GlassPanel>
            </motion.div>

            {/* PENGATURAN SUARA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('click');
                setShowSettings(true);
              }}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass"
                className="w-full h-14"
                innerClassName="flex items-center justify-center gap-2.5 text-sm font-bold text-[var(--color-ink)] tracking-wider"
              >
                <Volume2 size={20} />
                <span>PENGATURAN SUARA</span>
              </GlassPanel>
            </motion.div>

            {/* PANDUAN MEKANIK */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('click');
                setShowTutorial(true);
              }}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass"
                className="w-full h-14"
                innerClassName="flex items-center justify-center gap-2.5 text-sm font-bold text-[var(--color-ink)] tracking-wider"
              >
                <BookOpen size={20} />
                <span>PANDUAN MEKANIK (CARA BERMAIN)</span>
              </GlassPanel>
            </motion.div>

            {/* MENYERAH */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSurrender}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass"
                className="w-full h-14"
                innerClassName="flex items-center justify-center gap-2.5 text-sm font-bold text-[var(--color-stress)] tracking-wider"
              >
                <AlertOctagon size={20} />
                <span>MENYERAH & AKHIRI RUN (DO)</span>
              </GlassPanel>
            </motion.div>

            {/* KELUAR KE MENU UTAMA */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('click');
                onQuit();
              }}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass"
                className="w-full h-14"
                innerClassName="flex items-center justify-center gap-2.5 text-sm font-bold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] tracking-wider"
              >
                <LogOut size={20} />
                <span>KELUAR KE MENU UTAMA</span>
              </GlassPanel>
            </motion.div>
          </div>
        </GlassPanel>
      </motion.div>

      {/* Mechanics Tutorial Modal */}
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />

      {/* Settings Modal */}
      {showSettings && <AudioSettingsModal onClose={() => setShowSettings(false)} />}
    </ModalBackdrop>
  );
};
