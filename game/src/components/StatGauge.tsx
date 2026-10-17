// src/components/StatGauge.tsx - Segmented Game HUD Gauge without dark enclosing box
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Sun, AlertTriangle, Brain } from 'lucide-react';

export type StatType = 'energy' | 'joy' | 'stress' | 'burden';

interface StatGaugeProps {
  label: string;
  value: number;
  max?: number;
  type: StatType;
  delta?: number;
}

const STAT_CONFIG = {
  energy: {
    color: 'bg-[var(--color-energy)]',
    textColor: 'text-[var(--color-energy)]',
    ghostGain: 'bg-[var(--color-energy)]/40 border border-[var(--color-energy)] animate-pulse',
    ghostLoss: 'bg-rose-500/50 border border-rose-400 animate-pulse',
    icon: Zap,
  },
  joy: {
    color: 'bg-[var(--color-joy)]',
    textColor: 'text-[var(--color-joy)]',
    ghostGain: 'bg-[var(--color-joy)]/40 border border-[var(--color-joy)] animate-pulse',
    ghostLoss: 'bg-rose-500/50 border border-rose-400 animate-pulse',
    icon: Sun,
  },
  stress: {
    color: 'bg-[var(--color-stress)]',
    textColor: 'text-[var(--color-stress)]',
    ghostGain: 'bg-rose-500/60 border border-rose-400 animate-pulse',
    ghostLoss: 'bg-emerald-400/40 border border-emerald-400 animate-pulse',
    icon: AlertTriangle,
  },
  burden: {
    color: 'bg-[var(--color-burden)]',
    textColor: 'text-[var(--color-burden)]',
    ghostGain: 'bg-rose-500/60 border border-rose-400 animate-pulse',
    ghostLoss: 'bg-sky-400/40 border border-sky-400 animate-pulse',
    icon: Brain,
  },
};

export const StatGauge: React.FC<StatGaugeProps> = ({
  label,
  value,
  max = 10,
  type,
  delta,
}) => {
  const cfg = STAT_CONFIG[type];
  const clamped = Math.max(0, Math.min(max, value));
  const isOverloaded = value > max;
  const Icon = cfg.icon;

  // Projected value with delta
  const projectedVal = delta !== undefined ? Math.max(0, Math.min(max, value + delta)) : null;

  return (
    <div className="flex flex-col gap-1.5 px-2 select-none">
      {/* Label, Icon, and Numbers */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-1.5 font-black tracking-wider uppercase text-[var(--color-ink)]">
          <Icon size={16} className={isOverloaded ? 'text-rose-400 animate-pulse' : cfg.textColor} />
          <span>{label}</span>
        </span>
        <div className="flex items-baseline gap-1">
          <span
            className={`text-base font-black leading-none ${
              isOverloaded ? 'text-rose-400 animate-pulse' : cfg.textColor
            }`}
          >
            {value}
          </span>
          <span className="text-xs text-[var(--color-ink-muted)] font-extrabold">
            /{max}
          </span>
          {isOverloaded && (
            <span className="text-[10px] font-black text-rose-400 bg-rose-500/20 px-1 py-0.5 rounded-xs leading-none">
              OVER
            </span>
          )}
          {delta !== undefined && delta !== 0 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8, x: -2 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              className={`text-xs font-black px-1 py-0.2 rounded border ${
                delta > 0
                  ? type === 'stress'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                    : 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                  : type === 'stress'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                  : 'bg-rose-500/20 text-rose-300 border-rose-400/40'
              }`}
            >
              {delta > 0 ? `+${delta}` : delta}
            </motion.span>
          )}
        </div>
      </div>

      {/* 10 Segmented Linear Game Gauge with Ghost Preview */}
      <div className="flex gap-1 items-center">
        {Array.from({ length: max }).map((_, i) => {
          const isCurrentlyFilled = i < clamped;
          const isProjectedLoss =
            delta !== undefined && delta < 0 && projectedVal !== null && i >= projectedVal && i < clamped;
          const isProjectedGain =
            delta !== undefined && delta > 0 && projectedVal !== null && i >= clamped && i < projectedVal;

          return (
            <div
              key={i}
              className={`h-2.5 flex-1 rounded-[2px] transition-all duration-200 ${
                isOverloaded
                  ? 'bg-rose-500 shadow-xs shadow-rose-500/50'
                  : isProjectedLoss
                  ? cfg.ghostLoss
                  : isProjectedGain
                  ? cfg.ghostGain
                  : isCurrentlyFilled
                  ? `${cfg.color} shadow-xs`
                  : 'bg-white/10'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
