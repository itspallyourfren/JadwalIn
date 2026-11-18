// src/components/AnnaFloatingCompanion.tsx - Reactive Auto-Popup Companion Bubble
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';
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
  // Regex mencari kata kunci stat & mekanik (multi-bahasa: id, en, en-slang, zh, ja, es-MX)
  const regex =
    /(stres(?:mu)?|stress|estrés|压力|ストレス|joy(?:mu)?|ánimo|alegría|心情|喜悦|やる気|モチベ|energi(?:mu)?|energy|energia|energía|pila|batería|stamina|精力|体力|スタミナ|pemahaman(?:nya)?|understanding|comprensión|理解度|progres(?:nya)?|progress|tugas(?:mu)?|tasks?|tareas?|任务|进度|課題|進捗|beban mental(?:mu)?|mental burden|carga mental|心理负担|精神的負担|メンタル|aturan 85%|85% (?:clutch )?rule|regla del 85%|85%冲刺法则|85%交差大招|85%ルール|85%提出ルール|chapter|presensi|attendance|bolos|absence|faltas?|ausencia|旷课|欠席|サボっ?|rehat|istirahat|rest|descans[oar]?|pestañita|休息|摸鱼|息抜き|ひと休み|チル|pomodoro|potret|snap|fotografiar|拍照|撮影|album|アルバム|相册)/gi;

  const parts = text.split(regex);

  return parts.map((part, i) => {
    const lower = part.toLowerCase();
    if (
      lower.startsWith('stres') ||
      lower === 'stress' ||
      lower === 'estrés' ||
      lower === '压力' ||
      lower === 'ストレス'
    ) {
      return (
        <span key={i} className="text-[#FF3600] font-black underline decoration-[#FF3600]/40">
          {part}
        </span>
      );
    }
    if (
      lower.startsWith('joy') ||
      lower === 'ánimo' ||
      lower === 'alegría' ||
      lower === '心情' ||
      lower === '喜悦' ||
      lower === 'やる気' ||
      lower === 'モチベ'
    ) {
      return (
        <span key={i} className="text-[#B45309] font-black underline decoration-[#B45309]/40">
          {part}
        </span>
      );
    }
    if (
      lower.startsWith('energi') ||
      lower === 'energy' ||
      lower === 'pila' ||
      lower === 'batería' ||
      lower === 'stamina' ||
      lower === '精力' ||
      lower === '体力' ||
      lower === 'スタミナ'
    ) {
      return (
        <span key={i} className="text-[#2563EB] font-black underline decoration-[#2563EB]/40">
          {part}
        </span>
      );
    }
    if (
      lower.startsWith('pemahaman') ||
      lower === 'understanding' ||
      lower === 'comprensión' ||
      lower === '理解度'
    ) {
      return (
        <span key={i} className="text-[#EA580C] font-black">
          {part}
        </span>
      );
    }
    if (
      lower.startsWith('progres') ||
      lower === 'progress' ||
      lower.startsWith('tugas') ||
      lower.startsWith('task') ||
      lower.startsWith('tarea') ||
      lower === '任务' ||
      lower === '进度' ||
      lower === '課題' ||
      lower === '進捗'
    ) {
      return (
        <span key={i} className="text-[#DB2777] font-black">
          {part}
        </span>
      );
    }
    if (
      lower.includes('beban') ||
      lower.includes('burden') ||
      lower.includes('carga') ||
      lower.includes('负担') ||
      lower.includes('負担') ||
      lower.includes('メンタル')
    ) {
      return (
        <span key={i} className="text-[#7C3AED] font-black">
          {part}
        </span>
      );
    }
    if (
      lower.includes('85%') ||
      lower.includes('chapter')
    ) {
      return (
        <span key={i} className="text-[#B45309] font-black">
          {part}
        </span>
      );
    }
    if (
      lower.includes('presensi') ||
      lower.includes('attendance') ||
      lower.includes('bolos') ||
      lower.includes('absence') ||
      lower.includes('falta') ||
      lower.includes('ausencia') ||
      lower.includes('旷课') ||
      lower.includes('欠席') ||
      lower.includes('サボ')
    ) {
      return (
        <span key={i} className="text-[#DC2626] font-black">
          {part}
        </span>
      );
    }
    if (
      lower.includes('rehat') ||
      lower.includes('istirahat') ||
      lower.includes('rest') ||
      lower.includes('descans') ||
      lower.includes('pestañita') ||
      lower.includes('休息') ||
      lower.includes('摸鱼') ||
      lower.includes('息抜き') ||
      lower.includes('ひと休み') ||
      lower.includes('チル')
    ) {
      return (
        <span key={i} className="text-[#059669] font-black">
          {part}
        </span>
      );
    }
    if (lower.includes('pomodoro')) {
      return (
        <span key={i} className="text-[#4338CA] font-black">
          {part}
        </span>
      );
    }
    if (
      lower === 'potret' ||
      lower === 'snap' ||
      lower === 'fotografiar' ||
      lower === '拍照' ||
      lower === '撮影' ||
      lower === 'album' ||
      lower === 'アルバム' ||
      lower === '相册'
    ) {
      return (
        <span key={i} className="text-[#C2410C] font-black underline decoration-[#C2410C]/40">
          {part}
        </span>
      );
    }
    return part;
  });
};

export const AnnaFloatingCompanion: React.FC = () => {
  const currentRun = useGameStore((s) => s.currentRun);
  const locale = useSettingsStore((s) => s.locale);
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
      triggeredIdsRef.current,
      locale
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
    currentRun?.senjaRuminationTurnsLeft,
    currentRun?.senjaFilmRollsLeft,
    locale,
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

  const topOffsetClass =
    currentRun?.characterId === 'CHR-13' || currentRun?.characterId === 'CHR-14'
      ? 'top-[306px]'
      : 'top-[140px]';

  return (
    <div className={`absolute right-8 ${topOffsetClass} z-35 pointer-events-none select-none flex items-start gap-3.5 transition-all duration-200`}>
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
            title={locale === 'id' ? 'Klik untuk menutup pesan Anna' : 'Click to dismiss'}
          >
            {/* Visual Manga/Anime Speech Bubble (Natural paper warmth with subtle shadow) */}
            <div className="relative w-80 rounded-2xl bg-[#FFFDF9] border-2 border-[#8C6D53] shadow-[0_4px_12px_rgba(36,23,17,0.18)] p-3.5 text-[#3D2614] group-hover:border-[#5C3D28] transition-colors">
              {/* Speaker Header: Just 'Anna' like someone actually speaking */}
              <div className="flex items-center justify-between pb-1 mb-1.5 border-b border-[#D4C3A3]/50">
                <span className="text-sm font-black text-[#8C6D53] tracking-wide">
                  Anna
                </span>
                <span className="text-xs font-bold text-[#A38262] opacity-80 group-hover:opacity-100 transition-opacity">
                  {locale === 'zh' ? '点击关闭 ✕' : locale === 'ja' ? 'クリックで閉じる ✕' : locale === 'es-MX' ? 'Click para cerrar ✕' : (locale === 'en' || locale === 'en-slang') ? 'Click to close ✕' : 'Klik untuk tutup ✕'}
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
