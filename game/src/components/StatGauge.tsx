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
    icon: Zap,
  },
  joy: {
    color: 'bg-[var(--color-joy)]',
    textColor: 'text-[var(--color-joy)]',
    icon: Sun,
  },
  stress: {
    color: 'bg-[var(--color-stress)]',
    textColor: 'text-[var(--color-stress)]',
    icon: AlertTriangle,
  },
  burden: {
    color: 'bg-[var(--color-burden)]',
    textColor: 'text-[var(--color-burden)]',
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

  return (
    <div className="flex flex-col gap-1 px-2 select-none">
      {/* Label, Icon, and Numbers */}
      <div className="flex items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-1.5 font-extrabold tracking-wider uppercase text-[var(--color-ink)]">
          <Icon size={14} className={isOverloaded ? 'text-rose-400 animate-pulse' : cfg.textColor} />
          <span>{label}</span>
        </span>
        <div className="flex items-baseline gap-1">
          <span
            className={`text-sm font-extrabold leading-none ${
              isOverloaded ? 'text-rose-400 font-black animate-pulse' : cfg.textColor
            }`}
          >
            {value}
          </span>
          <span className="text-[11px] text-[var(--color-ink-muted)] font-extrabold">
            /{max}
          </span>
          {isOverloaded && (
            <span className="text-[9px] font-black text-rose-400 bg-rose-500/20 px-1 py-0.5 rounded-xs leading-none">
              OVER
            </span>
          )}
          {delta !== undefined && delta !== 0 && (
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className={`text-[11px] font-black ${
                delta > 0
                  ? 'text-[var(--color-understanding)]'
                  : 'text-[var(--color-stress)]'
              }`}
            >
              {delta > 0 ? `+${delta}` : delta}
            </motion.span>
          )}
        </div>
      </div>

      {/* 10 Segmented Linear Game Gauge */}
      <div className="flex gap-1 items-center">
        {Array.from({ length: max }).map((_, i) => {
          const isFilled = i < clamped;
          return (
            <div
              key={i}
              className={`h-2 flex-1 rounded-[1px] transition-all duration-200 ${
                isOverloaded
                  ? 'bg-rose-500 shadow-xs shadow-rose-500/50'
                  : isFilled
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
