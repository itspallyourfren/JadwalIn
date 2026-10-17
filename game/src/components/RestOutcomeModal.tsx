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
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[110] w-full max-w-2xl px-4 pointer-events-none select-none">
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
            className="w-full shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(16,185,129,0.35)] border border-emerald-400/50 relative overflow-hidden"
            innerClassName="p-6 flex flex-col gap-3.5 relative"
          >
            {/* Ambient Background Aura */}
            <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-emerald-500/25 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-teal-500/20 blur-2xl pointer-events-none" />

            {/* Top Bar: Icon, Title, and Close Button */}
            <div className="flex items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500/35 via-teal-600/25 to-sky-500/15 border border-emerald-400/50 shadow-[0_0_20px_rgba(52,211,153,0.35)] flex items-center justify-center text-emerald-300 relative shrink-0">
                  <div className="absolute -top-1.5 -right-1.5">
                    <Sparkles size={16} className="text-amber-300 animate-pulse" />
                  </div>
                  {result.id === 'IST_02' ? <Moon size={26} /> : <Coffee size={26} />}
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-black uppercase tracking-[0.22em] text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded border border-emerald-500/40">
                      HASIL REHAT MAHASISWA
                    </span>
                    <span className="text-xs text-emerald-300/90 font-bold">
                      (Informasi)
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[var(--color-ink)] tracking-wide mt-1 leading-snug">
                    {result.name}
                  </h3>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/15 border border-white/15 text-white/70 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                title="Tutup (Esc)"
              >
                <X size={18} />
              </button>
            </div>

            {/* Description Text */}
            <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed relative z-10 pl-0.5">
              {result.description}
            </p>

            {/* Stat Deltas Row */}
            <div className="flex flex-wrap items-center gap-2.5 relative z-10">
              {/* Energy */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-950/50 border border-amber-500/40 text-sm font-black text-amber-300">
                <Zap size={16} fill="currentColor" />
                <span>{result.energy >= 0 ? `+${result.energy}` : result.energy} Energi</span>
              </div>

              {/* Joy */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-pink-950/50 border border-pink-500/40 text-sm font-black text-pink-300">
                <Heart size={16} fill="currentColor" />
                <span>{result.joy >= 0 ? `+${result.joy}` : result.joy} Joy</span>
              </div>

              {/* Stress */}
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-950/50 border border-teal-500/40 text-sm font-black text-teal-300">
                <AlertTriangle size={16} />
                <span>{result.stress <= 0 ? `${result.stress}` : `+${result.stress}`} Stres</span>
              </div>

              {/* Understanding Bonus if present */}
              {result.understandingBonus && (
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-sky-950/60 border border-sky-400/50 text-sm font-black text-sky-200">
                  <BookOpen size={16} className="text-sky-300 shrink-0" />
                  <span>+{result.understandingBonus.amount} Paham ({result.understandingBonus.course})</span>
                </div>
              )}
            </div>

            {/* Special Conditions or Effects if present */}
            {result.specialEffects && result.specialEffects.length > 0 && (
              <div className="flex flex-col gap-1.5 relative z-10 pt-2 border-t border-white/10">
                {result.specialEffects.map((eff, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs text-emerald-300 font-bold"
                  >
                    <Sparkles size={14} className="text-emerald-400 shrink-0" />
                    <span className="truncate">{eff}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Auto-Dismiss Progress Bar & Footer */}
            <div className="flex flex-col gap-1.5 relative z-10 pt-1 mt-0.5">
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-75 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--color-ink-muted)]">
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
