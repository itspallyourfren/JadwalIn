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
  AlertTriangle,
  AlertOctagon,
  type LucideIcon,
} from 'lucide-react';
import type { ConditionState } from '../data/types';

interface ConditionTrayProps {
  conditions: ConditionState[];
  characterId: string;
  mentalBurden: number;
  stress?: number;
  burnoutStreak?: number;
  joy?: number;
  apathyStreak?: number;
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
    desc: 'Joy >= 9: +4 Progres & -1 Biaya Energi per aksi (Nonaktif jika Joy < 9).',
    type: 'BUFF',
    icon: Zap,
    colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
  },
  adrenalineRush: {
    title: 'Adrenaline Rush',
    desc: 'Malam: Progres 2x lipat & kebal kantuk (Pagi: Stres +4, Energi = 1).',
    type: 'BUFF',
    icon: Flame,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  calmNoon: {
    title: 'Calm Noon',
    desc: 'Siang: -5 Stres & +2 Joy, +6 Progres ke 2 tugas acak saat Malam.',
    type: 'BUFF',
    icon: Sun,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  chronicBurnout: {
    title: 'Kelelahan Akut',
    desc: 'Pikiran dan energimu terkuras habis akibat stres berlebih. Jika dibiarkan sampai 3 babak, tubuhmu bakal tumbang karena kelelahan.',
    type: 'DEBUFF',
    icon: Flame,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  sleepDebt: {
    title: 'Sleep Debt',
    desc: 'Kebablasan bangun akibat begadang 3 malam: Babak Pagi terlewati/skip.',
    type: 'DEBUFF',
    icon: Moon,
    colorClass: 'text-stone-800 border-stone-400 bg-stone-200',
  },
  taskFreeze: {
    title: 'Task Freeze',
    desc: 'Joy <= 0 atau >3 tugas mepet deadline: Pemulihan Joy dari istirahat dipotong 50% (min +1).',
    type: 'DEBUFF',
    icon: Snowflake,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  overCapMastery: {
    title: 'Over-Cap Mastery',
    desc: 'Pemahaman matkul 101%-120%: Menjamin evaluasi grade A- / A (Fix A mutlak pada 120%).',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-amber-900 border-amber-400 bg-amber-100',
  },
  in_a_mood: {
    title: 'In A Mood',
    desc: 'Suasana hati pas (Nirmala): Bonus +15% Progres dan +15% Pemahaman pada babak ini.',
    type: 'BUFF',
    icon: Sparkles,
    colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
  },
  debuff_doomscrolling: {
    title: 'Doomscrolling',
    desc: 'Terdistraksi linimasa medsos: Efektivitas pemahaman belajar berkurang 20%.',
    type: 'DEBUFF',
    icon: AlertTriangle,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  debuff_late_hangout: {
    title: 'Begadang Nongkrong',
    desc: 'Kurang tidur karena nongkrong larut malam: Konsumsi energi kartu belajar menjadi 2x lipat.',
    type: 'DEBUFF',
    icon: Moon,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  debuff_binge_watch: {
    title: 'Lelah Maraton Serial',
    desc: 'Mata lelah sehabis nonton maraton: Konsumsi energi kartu belajar bertambah +1.',
    type: 'DEBUFF',
    icon: AlertTriangle,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
  debuff_food_coma: {
    title: 'Food Coma (Kekenyangan)',
    desc: 'Kantuk berat sehabis makan banyak: Efisiensi progres belajar turun 15%.',
    type: 'DEBUFF',
    icon: Snowflake,
    colorClass: 'text-rose-900 border-rose-400 bg-rose-100',
  },
};

export const ConditionTray: React.FC<ConditionTrayProps> = ({
  conditions,
  characterId,
  mentalBurden,
  stress = 0,
  burnoutStreak = 0,
  joy = 10,
  apathyStreak = 0,
}) => {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);

  const items = [
    ...conditions.map((c) => {
      const meta = CONDITION_META[c.key] ?? {
        title: c.name,
        desc: 'Efek aktif pada karakter.',
        type: 'BUFF' as const,
        icon: Sparkles,
        colorClass: 'text-[var(--color-ink)] border-[var(--color-coffee-roast)]/40 bg-[var(--color-paper-card)]',
      };
      return {
        key: c.key,
        name: c.name,
        turns: c.durationTurns,
        meta,
      };
    }),
  ];

  if (stress >= 10) {
    items.push({
      key: 'hazard_burnout',
      name: 'Pikiran Tertekan',
      turns: 0,
      meta: {
        title: `Pikiran Tertekan [Babak ${burnoutStreak + 1}/3]`,
        desc: `Kepala terasa mau pecah karena stres maksimal selama ${burnoutStreak + 1} babak berturut-turut. Jika dibiarkan sampai 3 babak, tubuhmu bakal tumbang dan terpaksa cuti kuliah. Segera ambil waktu istirahat atau kurangi beban stres!`,
        type: 'DEBUFF' as const,
        icon: AlertTriangle,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

  if (joy === 0) {
    items.push({
      key: 'hazard_apathy',
      name: 'Hilang Semangat',
      turns: 0,
      meta: {
        title: `Hilang Semangat [Babak ${apathyStreak + 1}/4]`,
        desc: `Kamu merasa hampa dan kehilangan motivasi selama ${apathyStreak + 1} babak berturut-turut. Jika dibiarkan sampai 4 babak, kamu bakal menyerah dan putus kuliah. Luangkan waktu untuk bersantai atau lakukan hal yang kamu sukai!`,
        type: 'DEBUFF' as const,
        icon: AlertOctagon,
        colorClass: 'text-rose-900 border-rose-500 bg-rose-100',
      },
    });
  }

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
        colorClass: 'text-purple-900 border-purple-400 bg-purple-100',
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
        desc: 'Pasif: Progres pengerjaan kartu & pemahaman meningkat 1.75x lipat saat babak Malam.',
        type: 'BUFF' as const,
        icon: Moon,
        colorClass: 'text-blue-900 border-blue-400 bg-blue-100',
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
            className={`relative w-10 h-10 rounded-xl border flex items-center justify-center cursor-pointer transition-transform hover:scale-105 ${item.meta.colorClass}`}
          >
            <Icon size={20} />

            {item.turns > 0 && (
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 bg-[var(--color-coffee-dark)] border border-[var(--color-paper-cream)] rounded-full text-[10px] font-black text-[var(--color-paper-cream)] leading-none">
                {item.turns}
              </span>
            )}

            {/* Flat Paper Popover Tooltip (Muncul ke Bawah Drop-down, 100% Solid & Bebas Terpotong) */}
            {hoveredKey === item.key && (
              <div className="absolute top-full mt-3 left-0 z-[100] w-84 pointer-events-none text-left select-none drop-shadow-xl">
                <div className="w-full bg-[#FAF6EE] border-2 border-[var(--color-coffee-roast)] rounded-xl p-4 space-y-2 shadow-xl relative">
                  {/* Panah Indikator ke Atas */}
                  <div className="absolute -top-1.5 left-3.5 w-3 h-3 bg-[#FAF6EE] border-t-2 border-l-2 border-[var(--color-coffee-roast)] rotate-45" />

                  <div className="flex items-center justify-between border-b border-[var(--color-coffee-roast)]/20 pb-1.5 relative z-10">
                    <span className="font-black text-sm text-[var(--color-ink)]">
                      {item.meta.title}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-black tracking-wider uppercase ${
                        item.meta.type === 'BUFF'
                          ? 'bg-emerald-100 border border-emerald-300 text-emerald-800'
                          : 'bg-rose-100 border border-rose-300 text-rose-800'
                      }`}
                    >
                      {item.meta.type === 'BUFF' ? 'POSITIF' : 'NEGATIF'}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-ink)] font-semibold leading-relaxed relative z-10">
                    {item.meta.desc}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
