// src/components/AnnaFloatingCompanion.tsx - Reactive Auto-Popup Companion Bubble
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, MessageSquareHeart } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { evaluateAnnaCompanionSpeech } from '../engine/annaCompanion';
import {
  ANNA_SQUARE_SPRITES,
  type AnnaSpeechEntry,
} from '../data/annaCompanionData';
import { soundManager } from './AudioPlayer';

export const AnnaFloatingCompanion: React.FC = () => {
  const currentRun = useGameStore((s) => s.currentRun);
  const [currentSpeech, setCurrentSpeech] = useState<AnnaSpeechEntry | null>(null);
  const lastSpeechBabakRef = useRef<{ cycle: number; phase: any } | null>(null);
  const triggeredIdsRef = useRef<Set<string>>(new Set());
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!currentRun) {
      setCurrentSpeech(null);
      return;
    }

    const speech = evaluateAnnaCompanionSpeech(
      currentRun,
      lastSpeechBabakRef.current,
      triggeredIdsRef.current
    );

    if (speech) {
      triggeredIdsRef.current.add(speech.id);
      lastSpeechBabakRef.current = { cycle: currentRun.cycle, phase: currentRun.phase };
      setCurrentSpeech(speech);
      soundManager.playCue('info');

      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);

      // Tampil selama 9.5 detik agar pemain nyaman membaca tanpa buru-buru
      dismissTimerRef.current = setTimeout(() => {
        setCurrentSpeech(null);
      }, 9500);
    }
  }, [
    currentRun?.cycle,
    currentRun?.phase,
    currentRun?.stats.stress,
    currentRun?.stats.energy,
    currentRun?.stats.joy,
    currentRun?.absenceCount,
  ]);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  return (
    <div className="absolute right-8 top-[138px] z-35 pointer-events-none select-none flex items-start gap-3.5">
      <AnimatePresence mode="wait">
        {currentSpeech && (
          <motion.div
            key={currentSpeech.id}
            initial={{ opacity: 0, y: -10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{
              type: 'spring',
              stiffness: 380,
              damping: 24,
            }}
            className="flex items-start gap-3.5"
          >
            {/* Visual Manga/Anime Speech Bubble */}
            <div className="relative w-80 rounded-2xl bg-[#FFFDF9] border-[2.5px] border-[#3D2614] shadow-[0_6px_0_rgba(61,38,20,0.9)] p-4 text-[#3D2614]">
              {/* Pin Aksesori Kertas di Kiri Atas */}
              <div className="absolute -top-2.5 left-4 px-2 py-0.5 rounded-full bg-[#EADBCE] border-1.5 border-[#8C6D53] text-[10px] font-black uppercase tracking-wider text-[#3D2614] shadow-xs flex items-center gap-1">
                <Sparkles size={11} className="text-amber-600" />
                <span>CATATAN ANNA</span>
              </div>

              {/* Title Header */}
              <div className="flex items-center gap-1.5 pt-1 mb-1.5">
                <MessageSquareHeart size={15} className="text-amber-800 shrink-0" />
                <h5 className="text-sm font-black text-[#241711] tracking-wide leading-tight">
                  {currentSpeech.title}
                </h5>
              </div>

              {/* Speech Message Body */}
              <p className="text-xs font-bold text-[#5C3D24] leading-relaxed bg-[#FAF6EE] p-2.5 rounded-xl border border-[#D4C3A3]/70">
                {currentSpeech.message}
              </p>

              {/* Manga Dialogue Tail / Pointer Notch pointing right to Anna's circle */}
              <div className="absolute top-6 -right-[11px] w-0 h-0 border-solid border-l-[11px] border-l-[#3D2614] border-y-[8px] border-y-transparent" />
              <div className="absolute top-6 -right-[7px] w-0 h-0 border-solid border-l-[9px] border-l-[#FFFDF9] border-y-[6px] border-y-transparent" />
            </div>

            {/* 1:1 Circle Mascot Avatar (Ukuran lebih besar: w-20 h-20 / 80px) */}
            <motion.div
              initial={{ scale: 0.75, rotate: -6 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.75, rotate: 6 }}
              transition={{ type: 'spring', stiffness: 420, damping: 22 }}
              className="relative w-20 h-20 rounded-full overflow-hidden border-[3px] border-[#3D2614] bg-[#FAF6EE] shadow-[0_6px_0_rgba(61,38,20,0.85)] shrink-0 ring-4 ring-[#EADBCE]"
            >
              <img
                src={ANNA_SQUARE_SPRITES[currentSpeech.pose] || ANNA_SQUARE_SPRITES.biasa}
                alt="Anna"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
