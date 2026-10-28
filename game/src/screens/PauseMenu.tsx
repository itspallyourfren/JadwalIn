// src/screens/PauseMenu.tsx - PG-10 Quick Pause Menu with GlassPanel (Desk Organizer Grid)
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Volume2,
  BookOpen,
  AlertOctagon,
  LogOut,
  User,
  CheckCircle2,
} from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import { TutorialModal } from '../components/TutorialModal';
import charactersData from '../data/karakter.json';
import { getChapter } from '../engine/formula';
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
  const [isConfirmingSurrender, setIsConfirmingSurrender] = useState(false);

  const resolveFinalRun = useGameStore((s) => s.resolveFinalRun);
  const currentRun = useGameStore((s) => s.currentRun);
  const characterId = currentRun?.characterId;
  const cycle = currentRun?.cycle ?? 1;
  const phase = currentRun?.phase ?? 'Pagi';

  if (!isOpen) return null;

  const chapter = getChapter(cycle);
  const character = charactersData.find((c) => c.id === characterId);
  const characterName = character ? character.name : 'Mahasiswa';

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
        className="w-[620px] max-w-[95vw]"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-8 flex flex-col items-center gap-5"
        >
          {/* Header Judul */}
          <div className="flex flex-col items-center text-center gap-1">
            <span className="text-[11px] font-black text-[var(--color-burden)] tracking-widest uppercase">
              PERMAINAN DIJEDA
            </span>
            <h3 className="text-2xl font-black text-[var(--color-coffee-roast)] tracking-tight">
              MENU JEDA
            </h3>
          </div>

          {/* Status Snapshot Banner */}
          <div className="w-full bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-xl px-4 py-2.5 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 font-bold text-[var(--color-coffee-roast)]">
              <User size={15} className="text-[var(--color-coffee-umber)]" />
              <span>{characterName}</span>
              <span className="text-[var(--color-coffee-umber)]/50">·</span>
              <span className="text-[var(--color-coffee-umber)]">Chapter {chapter}</span>
              <span className="text-[var(--color-coffee-umber)]/50">·</span>
              <span className="text-[var(--color-coffee-umber)]">Hari {cycle} ({phase})</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full shrink-0">
              <CheckCircle2 size={13} className="text-emerald-600" />
              <span>Progres Tersimpan</span>
            </div>
          </div>

          {/* Hero Button: Lanjutkan Permainan (Fitts's Law Target) */}
          <button
            onClick={() => {
              soundManager.playSfx('click');
              onResume();
            }}
            className="relative overflow-hidden w-full py-4 px-5 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white rounded-2xl flex items-center justify-between cursor-pointer transition-all shadow-md active:scale-[0.99] flat-sheen"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Play size={20} fill="currentColor" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-sm font-black tracking-wider uppercase">LANJUTKAN PERMAINAN</span>
                <span className="text-[11px] text-white/80 font-normal">
                  Kembali ke meja belajar mahasiswa
                </span>
              </div>
            </div>
            <span className="text-[11px] font-black tracking-wider bg-white/20 px-2.5 py-1 rounded-lg">
              ESC
            </span>
          </button>

          {/* 2-Column Grid: Pengaturan Suara & Panduan Kampus */}
          <div className="grid grid-cols-2 gap-3.5 w-full">
            {/* Pengaturan Suara */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                setShowSettings(true);
              }}
              className="relative overflow-hidden p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] flex flex-col text-left gap-2 cursor-pointer transition-all active:scale-[0.99] flat-sheen group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-coffee-roast)]/10 text-[var(--color-coffee-roast)] flex items-center justify-center">
                  <Volume2 size={17} />
                </div>
                <span className="text-[10px] font-black text-[var(--color-coffee-umber)] group-hover:text-[var(--color-coffee-roast)] transition-colors">
                  BUKA ↗
                </span>
              </div>
              <div>
                <h4 className="text-xs font-black text-[var(--color-coffee-roast)] tracking-wide">
                  PENGATURAN SUARA
                </h4>
                <p className="text-[11px] text-[var(--color-ink-muted)] mt-0.5 line-clamp-1">
                  Atur volume musik & efek audio
                </p>
              </div>
            </button>

            {/* Panduan Mekanik */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                setShowTutorial(true);
              }}
              className="relative overflow-hidden p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] flex flex-col text-left gap-2 cursor-pointer transition-all active:scale-[0.99] flat-sheen group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-8 h-8 rounded-lg bg-[var(--color-coffee-roast)]/10 text-[var(--color-coffee-roast)] flex items-center justify-center">
                  <BookOpen size={17} />
                </div>
                <span className="text-[10px] font-black text-[var(--color-coffee-umber)] group-hover:text-[var(--color-coffee-roast)] transition-colors">
                  BACA ↗
                </span>
              </div>
              <div>
                <h4 className="text-xs font-black text-[var(--color-coffee-roast)] tracking-wide">
                  PANDUAN KAMPUS
                </h4>
                <p className="text-[11px] text-[var(--color-ink-muted)] mt-0.5 line-clamp-1">
                  Kamus aturan & info mekanik
                </p>
              </div>
            </button>
          </div>

          {/* Bottom Split Footer: Keluar ke Menu & Menyerah Guard */}
          <div className="flex items-center justify-between gap-3 w-full pt-2 border-t border-[var(--color-coffee-umber)]/20">
            {/* Keluar ke Menu Utama */}
            <button
              onClick={() => {
                soundManager.playSfx('click');
                onQuit();
              }}
              className="relative overflow-hidden h-10 px-4 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] text-[var(--color-coffee-roast)] text-xs font-bold rounded-xl flex items-center gap-2 cursor-pointer transition-colors flat-sheen active:scale-[0.98]"
            >
              <LogOut size={15} />
              <span>Keluar ke Menu Utama</span>
            </button>

            {/* Menyerah (Cuti Kuliah) - Protected against accidental clicks */}
            {!isConfirmingSurrender ? (
              <button
                onClick={() => {
                  soundManager.playSfx('click');
                  setIsConfirmingSurrender(true);
                }}
                className="relative overflow-hidden h-10 px-3.5 border border-red-300/80 hover:bg-red-50 text-red-800 text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors flat-sheen active:scale-[0.98]"
              >
                <AlertOctagon size={15} className="text-red-700" />
                <span>Menyerah (Cuti Kuliah)</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleSurrender}
                  className="relative overflow-hidden h-10 px-3.5 bg-red-700 hover:bg-red-800 text-white text-xs font-black rounded-xl flex items-center gap-1.5 cursor-pointer transition-colors flat-sheen active:scale-[0.98]"
                >
                  <AlertOctagon size={15} />
                  <span>YAKIN CUTI/DO? (KLIK LAGI)</span>
                </button>
                <button
                  onClick={() => setIsConfirmingSurrender(false)}
                  className="h-10 px-2.5 text-xs text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] font-bold cursor-pointer"
                >
                  Batal
                </button>
              </div>
            )}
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
