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
          <span className="text-xs font-black text-[var(--color-burden)] tracking-widest uppercase">
            PERMAINAN DIJEDA
          </span>
          <h3 className="text-3xl font-black text-[var(--color-coffee-roast)]">MENU JEDA</h3>
          <p className="text-xs text-[var(--color-coffee-umber)]">
            Tekan ESC atau pilih opsi di bawah untuk melanjutkan.
          </p>

          <div className="flex flex-col gap-3 w-full mt-2">
            {/* LANJUTKAN PERMAINAN */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                onResume();
              }}
              className="relative overflow-hidden w-full h-14 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white text-sm font-black rounded-xl flex items-center justify-center gap-2.5 tracking-wider cursor-pointer transition-colors flat-sheen"
            >
              <Play size={18} fill="currentColor" />
              <span>LANJUTKAN PERMAINAN</span>
            </button>

            {/* PENGATURAN SUARA */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                setShowSettings(true);
              }}
              className="relative overflow-hidden w-full h-12 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] text-[var(--color-coffee-roast)] text-xs font-black rounded-xl flex items-center justify-center gap-2 tracking-wider cursor-pointer transition-colors flat-sheen"
            >
              <Volume2 size={18} />
              <span>PENGATURAN SUARA</span>
            </button>

            {/* PANDUAN MEKANIK */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                setShowTutorial(true);
              }}
              className="relative overflow-hidden w-full h-12 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] text-[var(--color-coffee-roast)] text-xs font-black rounded-xl flex items-center justify-center gap-2 tracking-wider cursor-pointer transition-colors flat-sheen"
            >
              <BookOpen size={18} />
              <span>PANDUAN MEKANIK</span>
            </button>

            {/* MENYERAH */}
            <button
              onClick={handleSurrender}
              className="relative overflow-hidden w-full h-12 bg-[var(--color-stress)]/15 border border-[var(--color-stress)]/40 hover:bg-[var(--color-stress)]/25 text-[var(--color-stress)] text-xs font-black rounded-xl flex items-center justify-center gap-2 tracking-wider cursor-pointer transition-colors flat-sheen"
            >
              <AlertOctagon size={18} />
              <span>MENYERAH & KELUAR KULIAH (DO)</span>
            </button>

            {/* KELUAR KE MENU UTAMA */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                onQuit();
              }}
              className="relative overflow-hidden w-full h-11 border border-[var(--color-coffee-umber)]/25 hover:border-[var(--color-coffee-roast)] text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] text-xs font-bold rounded-xl flex items-center justify-center gap-2 tracking-wider cursor-pointer transition-colors flat-sheen"
            >
              <LogOut size={16} />
              <span>KELUAR KE MENU UTAMA</span>
            </button>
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
