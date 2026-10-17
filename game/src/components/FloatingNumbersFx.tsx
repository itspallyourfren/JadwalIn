// src/components/FloatingNumbersFx.tsx - Anime Combat-Style Floating Action Text & Numbers
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FloatingItem {
  id: string;
  text: string;
  type: 'gain' | 'loss' | 'stress' | 'progress' | 'info';
  x?: number;
  y?: number;
}

interface FloatingNumbersFxProps {
  items: FloatingItem[];
  onCompleteItem?: (id: string) => void;
}

const STYLE_BY_TYPE: Record<FloatingItem['type'], { color: string; border: string; glow: string; icon: string }> = {
  gain: {
    color: 'text-emerald-300 bg-emerald-950/80',
    border: 'border-emerald-400/80',
    glow: 'shadow-[0_0_20px_rgba(52,211,153,0.6)]',
    icon: '▲',
  },
  loss: {
    color: 'text-amber-300 bg-amber-950/80',
    border: 'border-amber-400/80',
    glow: 'shadow-[0_0_20px_rgba(251,191,36,0.5)]',
    icon: '▼',
  },
  stress: {
    color: 'text-rose-300 bg-rose-950/90',
    border: 'border-rose-500/90',
    glow: 'shadow-[0_0_22px_rgba(244,63,94,0.7)]',
    icon: '⚡',
  },
  progress: {
    color: 'text-cyan-200 bg-cyan-950/90',
    border: 'border-cyan-400/90',
    glow: 'shadow-[0_0_25px_rgba(34,211,238,0.7)]',
    icon: '✦',
  },
  info: {
    color: 'text-white bg-slate-900/90',
    border: 'border-white/40',
    glow: 'shadow-[0_0_15px_rgba(255,255,255,0.3)]',
    icon: '●',
  },
};

export const FloatingNumbersFx: React.FC<FloatingNumbersFxProps> = ({ items, onCompleteItem }) => {
  return (
    <div className="absolute inset-0 pointer-events-none z-[100] overflow-hidden flex items-center justify-center">
      <AnimatePresence>
        {items.map((item, index) => {
          const cfg = STYLE_BY_TYPE[item.type] ?? STYLE_BY_TYPE.info;
          // Stagger slight offset horizontally if multiple spawn together
          const xOffset = (index - (items.length - 1) / 2) * 90;

          return (
            <motion.div
              key={item.id}
              initial={{
                opacity: 0,
                scale: 0.5,
                y: 40,
                x: xOffset,
              }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.6, 1.15, 1, 0.95],
                y: [40, -40, -75, -110],
                x: xOffset,
              }}
              transition={{
                duration: 1.3,
                times: [0, 0.15, 0.7, 1],
                ease: 'easeOut',
              }}
              style={{ willChange: 'transform, opacity' }}
              onAnimationComplete={() => onCompleteItem?.(item.id)}
              className={`absolute transform-gpu px-4 py-1.5 rounded-2xl border-2 font-black text-sm tracking-wider flex items-center gap-2 select-none ${cfg.color} ${cfg.border} ${cfg.glow}`}
            >
              <span className="text-xs">{cfg.icon}</span>
              <span className="font-extrabold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                {item.text}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
