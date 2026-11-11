// src/components/AnnaFloatingCompanion.tsx - Reactive Auto-Popup Companion Bubble
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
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
      // Catat bahwa pemicu ini sudah berjalan
      triggeredIdsRef.current.add(speech.id);
      lastSpeechBabakRef.current = { cycle: currentRun.cycle, phase: currentRun.phase };
      setCurrentSpeech(speech);
      soundManager.playCue('info');

      // Bersihkan timer lama jika ada
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);

      // Auto-dismiss setelah 7.5 detik
      dismissTimerRef.current = setTimeout(() => {
        setCurrentSpeech(null);
      }, 7500);
    }
  }, [currentRun?.cycle, currentRun?.phase, currentRun?.stats.stress, currentRun?.stats.energy, currentRun?.stats.joy, currentRun?.absenceCount]);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  if (!currentSpeech) return null;

  const spriteSrc = ANNA_SQUARE_SPRITES[currentSpeech.pose] || ANNA_SQUARE_SPRITES.biasa;

  return (
    <div className="absolute right-6 top-[132px] z-35 pointer-events-none select-none flex items-start gap-3">
      <AnimatePresence>
        {/* Memo Balloon Box */}
        <motion.div
          key={currentSpeech.id}
          initial={{ opacity: 0, x: 15, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 10, scale: 0.92 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="relative w-72 p-3.5 rounded-2xl bg-[#FAF6EE] border-2 border-[#8C6D53] shadow-xl text-[#3D2614]"
        >
          {/* Header Tag */}
          <div className="flex items-center justify-between pb-1.5 border-b border-[#D4C3A3]/60 mb-1.5">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#A38262] flex items-center gap-1">
              <Sparkles size={11} className="text-amber-600" />
              <span>ANNA</span>
            </span>
            <span className="text-[10px] font-bold text-[#8C6D53]">
              Catatan Asisten
            </span>
          </div>

          {/* Title & Message */}
          <h5 className="text-xs font-black text-amber-900 leading-tight mb-1">
            {currentSpeech.title}
          </h5>
          <p className="text-xs font-semibold text-[#5C3D24] leading-relaxed">
            {currentSpeech.message}
          </p>

          {/* Little Pointer Notch pointing to the right avatar */}
          <div className="absolute top-5 -right-2 border-solid border-l-[#8C6D53] border-l-8 border-y-transparent border-y-6 border-r-0 w-0 h-0" />
        </motion.div>

        {/* 1:1 Circle Mascot Avatar */}
        <motion.div
          key={`avatar-${currentSpeech.id}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#8C6D53] bg-[#FAF6EE] shadow-lg shrink-0 p-0.5"
        >
          <img
            src={spriteSrc}
            alt="Anna"
            className="w-full h-full object-cover rounded-full"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
