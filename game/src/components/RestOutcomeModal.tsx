import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Moon, Sparkles, BookOpen, X, Zap, Heart, AlertTriangle } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { soundManager } from './AudioPlayer';
import type { RestResult } from '../data/types';

interface RestOutcomeModalProps {
  result: RestResult | null;
  onClose: () => void;
}

const AUTO_DISMISS_DURATION_MS = 4500;

export const RestOutcomeModal: React.FC<RestOutcomeModalProps> = ({ result, onClose }) => {
  const [progress, setProgress] = useState(100);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!result) return;
    soundManager.playSfx('rest');
    setProgress(100);

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remainingPct = Math.max(0, 100 - (elapsed / AUTO_DISMISS_DURATION_MS) * 100);
      setProgress(remainingPct);
      if (remainingPct <= 0) {
        clearInterval(interval);
        onCloseRef.current();
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [result]);

  if (!result) return null;

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[110] w-full max-w-lg px-4 pointer-events-none select-none">
      <AnimatePresence>
        <motion.div
          key={result.id || result.name}
          initial={{ opacity: 0, y: -24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="pointer-events-auto cursor-pointer"
          onClick={onClose}
          title="Klik di mana saja untuk menutup"
        >
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className="w-full shadow-[0_16px_50px_rgba(0,0,0,0.7),0_0_35px_rgba(16,185,129,0.3)] border border-emerald-400/40 relative overflow-hidden"
            innerClassName="p-4 flex flex-col gap-2.5 relative"
          >
            {/* Ambient Background Aura */}
            <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-teal-500/15 blur-2xl pointer-events-none" />

            {/* Top Bar: Icon, Title, and Close Button */}
            <div className="flex items-center justify-between gap-3 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/30 via-teal-600/20 to-sky-500/10 border border-emerald-400/40 shadow-[0_0_15px_rgba(52,211,153,0.3)] flex items-center justify-center text-emerald-300 relative shrink-0">
                  <div className="absolute -top-1 -right-1">
                    <Sparkles size={13} className="text-amber-300 animate-pulse" />
                  </div>
                  {result.id === 'IST_02' ? <Moon size={20} /> : <Coffee size={20} />}
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black uppercase tracking-[0.22em] text-emerald-400 bg-emerald-950/70 px-2.5 py-0.5 rounded border border-emerald-500/30">
                      HASIL REHAT MAHASISWA
                    </span>
                    <span className="text-[11px] text-emerald-300/80 font-bold">
                      (Informasi)
                    </span>
                  </div>
                  <h3 className="text-base font-black text-[var(--color-ink)] tracking-wide mt-0.5 leading-snug">
                    {result.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                title="Tutup (Esc)"
              >
                <X size={15} />
              </button>
            </div>

            {/* Description Text */}
            <p className="text-[11px] text-[var(--color-ink-muted)] leading-relaxed relative z-10 pl-0.5">
              {result.description}
            </p>

            {/* Stat Deltas Row */}
            <div className="flex flex-wrap items-center gap-2 relative z-10">
              {/* Energy */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-950/40 border border-amber-500/30 text-xs font-bold text-amber-300">
                <Zap size={12} fill="currentColor" />
                <span>{result.energy >= 0 ? `+${result.energy}` : result.energy} Energi</span>
              </div>

              {/* Joy */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-950/40 border border-pink-500/30 text-xs font-bold text-pink-300">
                <Heart size={12} fill="currentColor" />
                <span>{result.joy >= 0 ? `+${result.joy}` : result.joy} Joy</span>
              </div>

              {/* Stress */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-teal-950/40 border border-teal-500/30 text-xs font-bold text-teal-300">
                <AlertTriangle size={12} />
                <span>{result.stress <= 0 ? `${result.stress}` : `+${result.stress}`} Stres</span>
              </div>

              {/* Understanding Bonus if present */}
              {result.understandingBonus && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-950/50 border border-sky-400/40 text-xs font-bold text-sky-200">
                  <BookOpen size={12} className="text-sky-300 shrink-0" />
                  <span>+{result.understandingBonus.amount} Paham ({result.understandingBonus.course})</span>
                </div>
              )}
            </div>

            {/* Special Conditions or Effects if present */}
            {result.specialEffects && result.specialEffects.length > 0 && (
              <div className="flex flex-col gap-1 relative z-10 pt-1 border-t border-white/5">
                {result.specialEffects.map((eff, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 text-[11px] text-emerald-300/90 font-semibold"
                  >
                    <Sparkles size={11} className="text-emerald-400 shrink-0" />
                    <span className="truncate">{eff}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Auto-Dismiss Progress Bar & Footer */}
            <div className="flex flex-col gap-1 relative z-10 pt-1 mt-0.5">
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
                <span>Tercatat otomatis di Jurnal (L)</span>
                <span>Klik untuk menutup</span>
              </div>
            </div>
          </GlassPanel>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
