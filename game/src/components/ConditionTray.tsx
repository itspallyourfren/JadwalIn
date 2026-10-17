// src/components/ConditionTray.tsx - Clean Vector Icon Active Status Tray with GlassPanel Tooltips
import React, { useState } from 'react';
import {
  Zap,
  Flame,
  Sun,
  Moon,
  Snowflake,
  Brain,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import type { ConditionState } from '../data/types';

interface ConditionTrayProps {
  conditions: ConditionState[];
  characterId: string;
  mentalBurden: number;
}

interface ConditionMeta {
  title: string;
  desc: string;
  type: 'BUFF' | 'DEBUFF' | 'SPECIAL';
  icon: LucideIcon;
  colorClass: string;
}

const CONDITION_META: Record<string, ConditionMeta> = {
  theZone: {
    title: 'The Zone',
    desc: 'Fokus tinggi: Bonus +4 Progres dan biaya Energi berkurang 1 poin per aksi.',
    type: 'BUFF',
    icon: Zap,
    colorClass: 'text-[var(--color-energy)] border-[var(--color-energy)]/40 bg-[var(--color-energy)]/15',
  },
  adrenalineRush: {
    title: 'Adrenaline Rush',
    desc: 'Deadline mendesak: Progres pengerjaan 2x lipat di babak Malam & kebal kantuk (Pagi esoknya Stres +4, Energi = 1).',
    type: 'BUFF',
    icon: Flame,
    colorClass: 'text-[var(--color-accent-amber)] border-[var(--color-accent-amber)]/40 bg-[var(--color-accent-amber)]/15',
  },
  calmNoon: {
    title: 'Calm Noon',
    desc: 'Ketenangan siang: -5 Stres & +2 Joy seketika, bonus +6 Progres ke 2 tugas acak di babak Malam.',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-[var(--color-joy)] border-[var(--color-joy)]/40 bg-[var(--color-joy)]/15',
  },
  chronicBurnout: {
    title: 'Burnout Kronis',
    desc: 'Beban mental ekstrem: Batas maksimal Energi terkunci di 5 poin.',
    type: 'DEBUFF',
    icon: Flame,
    colorClass: 'text-[var(--color-stress)] border-[var(--color-stress)]/40 bg-[var(--color-stress)]/15',
  },
  sleepDebt: {
    title: 'Sleep Debt',
    desc: 'Kurang tidur: Energi pagi tidak pulih maksimal (-2 penalti energi).',
    type: 'DEBUFF',
    icon: Moon,
    colorClass: 'text-[var(--color-blue-sky)] border-[var(--color-blue-sky)]/40 bg-[var(--color-blue-sky)]/15',
  },
  taskFreeze: {
    title: 'Task Freeze',
    desc: 'Stres tinggi: Tidak dapat memainkan teknik berbiaya energi > 5.',
    type: 'DEBUFF',
    icon: Snowflake,
    colorClass: 'text-[var(--color-blue-ice)] border-[var(--color-blue-ice)]/40 bg-[var(--color-blue-ice)]/15',
  },
};

export const ConditionTray: React.FC<ConditionTrayProps> = ({
  conditions,
  characterId,
  mentalBurden,
}) => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const items = [
    ...conditions.map((c) => {
      const meta = CONDITION_META[c.key] ?? {
        title: c.name,
        desc: 'Efek aktif pada karakter.',
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-[var(--color-ink)] border-white/20 bg-white/10',
      };
      return {
        key: c.key,
        name: c.name,
        turns: c.durationTurns,
        meta,
      };
    }),
  ];

  if (mentalBurden >= 4) {
    items.push({
      key: 'mental_burden',
      name: 'Beban Berat',
      turns: 0,
      meta: {
        title: 'Beban Mental Berat',
        desc: `Akumulasi tugas aktif (${mentalBurden}/6): Konsumsi energi meningkat jika beban mental melebihi 6.`,
        type: 'DEBUFF' as const,
        icon: Brain,
        colorClass: 'text-[var(--color-burden)] border-[var(--color-burden)]/40 bg-[var(--color-burden)]/15',
      },
    });
  }

  if (characterId === 'CHR-02') {
    items.push({
      key: 'night_surge',
      name: 'Night Surge',
      turns: 0,
      meta: {
        title: 'Night Surge (Nirmala)',
        desc: 'Pasif: Progres pengerjaan kartu meningkat 1.5x lipat saat babak Malam.',
        type: 'BUFF' as const,
        icon: Moon,
        colorClass: 'text-[var(--color-blue-sky)] border-[var(--color-blue-sky)]/40 bg-[var(--color-blue-sky)]/15',
      },
    });
  }

  if (items.length === 0) return null;

  return (
    <div className="flex items-center gap-2 relative select-none">
      {items.map((item) => {
        const Icon = item.meta.icon;

        return (
          <div
            key={item.key}
            onMouseEnter={() => setHoveredKey(item.key)}
            onMouseLeave={() => setHoveredKey(null)}
            className={`relative w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer transition-transform hover:scale-110 ${item.meta.colorClass}`}
          >
            <Icon size={20} />

            {item.turns > 0 && (
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-black/90 border border-white/20 rounded-full text-[10px] font-black text-[var(--color-accent-amber)] leading-none">
                {item.turns}
              </span>
            )}

            {/* GlassPanel Popover Tooltip (Appears to the LEFT of cursor/icon with z-50) */}
            {hoveredKey === item.key && (
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 z-50 w-80 pointer-events-none text-left select-none">
                <GlassPanel
                  shape="cutTR"
                  tone="glass-strong"
                  className="w-full shadow-2xl border border-sky-400/40"
                  innerClassName="p-4 space-y-2"
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-1.5">
                    <span className="font-black text-sm text-white">
                      {item.meta.title}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-black tracking-wider uppercase ${
                        item.meta.type === 'BUFF'
                          ? 'bg-emerald-500/25 border border-emerald-400/50 text-emerald-300'
                          : 'bg-rose-500/25 border border-rose-400/50 text-rose-300'
                      }`}
                    >
                      {item.meta.type}
                    </span>
                  </div>
                  <p className="text-xs text-sky-100 font-medium leading-relaxed">
                    {item.meta.desc}
                  </p>
                </GlassPanel>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
