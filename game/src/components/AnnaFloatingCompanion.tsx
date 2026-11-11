// src/components/AnnaFloatingCompanion.tsx - Reactive Auto-Popup Companion Bubble
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';
import { evaluateAnnaCompanionSpeech } from '../engine/annaCompanion';
import {
  ANNA_SQUARE_SPRITES,
  type AnnaSpeechEntry,
} from '../data/annaCompanionData';
import { soundManager } from './AudioPlayer';

/**
 * Format teks dialog Anna dengan highlight warna kanonik game untuk istilah stat/mekanik:
 * - Stres: #FF3600 (Merah)
 * - Joy: #EAB308 / #CA8A04 (Kuning Emas pekat agar kontras di latar kertas)
 * - Energi: #3B82F6 (Biru)
 * - Pemahaman: #EA580C (Oranye)
 * - Progres / Tugas: #DB2777 (Pink Magenta)
 * - Beban Mental: #7C3AED (Ungu)
 */
const renderHighlightedMessage = (text: string) => {
  // Regex mencari kata kunci stat & mekanik
  const regex =
    /(stres(?:mu)?|joy(?:mu)?|energi(?:mu)?|pemahaman(?:nya)?|progres(?:nya)?|beban mental(?:mu)?|tugas(?:mu)?|aturan 85%|chapter|rehat|istirahat|presensi|bolos)/gi;

  const parts = text.split(regex);

  return parts.map((part, i) => {
    const lower = part.toLowerCase();
    if (lower.startsWith('stres')) {
      return (
        <span key={i} className="text-[#FF3600] font-black underline decoration-[#FF3600]/40">
          {part}
        </span>
      );
    }
    if (lower.startsWith('joy')) {
      return (
        <span key={i} className="text-[#B45309] font-black underline decoration-[#B45309]/40">
          {part}
        </span>
      );
    }
    if (lower.startsWith('energi')) {
      return (
        <span key={i} className="text-[#2563EB] font-black underline decoration-[#2563EB]/40">
          {part}
        </span>
      );
    }
    if (lower.startsWith('pemahaman')) {
      return (
        <span key={i} className="text-[#EA580C] font-black">
          {part}
        </span>
      );
    }
    if (lower.startsWith('progres') || lower.startsWith('tugas')) {
      return (
        <span key={i} className="text-[#DB2777] font-black">
          {part}
        </span>
      );
    }
    if (lower.includes('beban')) {
      return (
        <span key={i} className="text-[#7C3AED] font-black">
          {part}
        </span>
      );
    }
    if (lower.includes('aturan 85%') || lower.includes('chapter')) {
      return (
        <span key={i} className="text-[#B45309] font-black">
          {part}
        </span>
      );
    }
    if (lower.includes('presensi') || lower.includes('bolos')) {
      return (
        <span key={i} className="text-[#DC2626] font-black">
          {part}
        </span>
      );
    }
    if (lower.includes('rehat') || lower.includes('istirahat')) {
      return (
        <span key={i} className="text-[#059669] font-black">
          {part}
        </span>
      );
    }
    return part;
  });
};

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

      // Tampil selama 9 detik lalu menghilang halus
      dismissTimerRef.current = setTimeout(() => {
        setCurrentSpeech(null);
      }, 9000);
    }
  }, [
    currentRun?.cycle,
    currentRun?.phase,
    currentRun?.stats.stress,
    currentRun?.stats.energy,
    currentRun?.stats.joy,
    currentRun?.absenceCount,
  ]);

  const handleDismiss = () => {
    if (dismissTimerRef.current) {
      clearTimeout(dismissTimerRef.current);
      dismissTimerRef.current = null;
    }
    soundManager.playSfx('click');
    setCurrentSpeech(null);
  };

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  return (
    <div className="absolute right-8 top-[140px] z-35 pointer-events-none select-none flex items-start gap-3.5">
      <AnimatePresence mode="wait">
        {currentSpeech && (
          <motion.div
            key={currentSpeech.id}
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{
              type: 'spring',
              stiffness: 350,
              damping: 26,
            }}
            onClick={handleDismiss}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-start gap-3.5 pointer-events-auto cursor-pointer group"
            title="Klik untuk menutup pesan Anna"
          >
            {/* Visual Manga/Anime Speech Bubble (Natural paper warmth with subtle shadow) */}
            <div className="relative w-80 rounded-2xl bg-[#FFFDF9] border-2 border-[#8C6D53] shadow-[0_4px_12px_rgba(36,23,17,0.18)] p-3.5 text-[#3D2614] group-hover:border-[#5C3D28] transition-colors">
              {/* Speaker Header: Just 'Anna' like someone actually speaking */}
              <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-[#D4C3A3]/50">
                <span className="text-sm font-black text-[#8C6D53] tracking-wide">
                  Anna
                </span>
                <span className="text-[10px] font-bold text-[#A38262] opacity-70 group-hover:opacity-100 transition-opacity">
                  Klik untuk tutup ✕
                </span>
              </div>

              {/* Speech Message Body with Colored Stat Highlights */}
              <p className="text-sm font-bold text-[#3D2614] leading-relaxed">
                {renderHighlightedMessage(currentSpeech.message)}
              </p>

              {/* Speech Bubble Tail pointing right to Anna's circle */}
              <div className="absolute top-5 -right-2 w-0 h-0 border-solid border-l-8 border-l-[#8C6D53] border-y-6 border-y-transparent" />
              <div className="absolute top-5 -right-[6px] w-0 h-0 border-solid border-l-7 border-l-[#FFFDF9] border-y-5 border-y-transparent" />
            </div>

            {/* 1:1 Circle Mascot Avatar (80px, Natural Warm Border & Subtle Shadow) */}
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 380, damping: 24 }}
              className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#8C6D53] bg-[#FAF6EE] shadow-[0_4px_12px_rgba(36,23,17,0.18)] shrink-0 ring-2 ring-[#EADBCE]/80 group-hover:ring-[#8C6D53]/60 transition-all"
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
