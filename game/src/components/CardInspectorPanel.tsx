// src/components/CardInspectorPanel.tsx - Glassy Anime Asymmetric Geometric Card Inspector
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Pin } from 'lucide-react';
import type { TechniqueData } from '../data/types';

interface CardInspectorPanelProps {
  card: TechniqueData;
  isLocked: boolean;
}

export const CardInspectorPanel: React.FC<CardInspectorPanelProps> = ({
  card,
  isLocked,
}) => {
  const getRarityBadgeStyle = (rarity: string) => {
    switch (rarity) {
      case 'Tinggi':
        return 'border-[var(--color-accent-amber)] bg-amber-100 text-amber-900';
      case 'Sedang':
        return 'border-purple-300 bg-purple-100 text-purple-900';
      case 'Rendah':
        return 'border-blue-300 bg-blue-100 text-blue-900';
      default:
        return 'border-stone-300 bg-stone-100 text-stone-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`w-[540px] max-w-[95vw] rounded-2xl p-6 text-left select-none relative overflow-hidden transition-colors duration-150 border-2 bg-[var(--color-paper-cream)] ${
        isLocked
          ? 'border-[var(--color-accent-amber)]'
          : 'border-[var(--color-coffee-roast)]'
      }`}
    >
      {/* Top Paper Header Border */}
      <div
        className={`absolute top-0 inset-x-0 h-1.5 transition-colors ${
          isLocked ? 'bg-[var(--color-accent-amber)]' : 'bg-[var(--color-coffee-roast)]'
        }`}
      />

      {/* Header: Title & Badges */}
      <div id="tutorial-inspector-header" className="flex items-start justify-between gap-3 pb-3 border-b border-[var(--color-coffee-roast)]/20 mt-1">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--color-leather-cedar)] mb-1">
            {isLocked && <Pin size={15} className="text-[var(--color-accent-amber)]" />}
            <span>{card.id}</span>
            <span className="text-[var(--color-ink-muted)]">·</span>
            <span
              className={`px-2 py-0.5 rounded border text-xs font-black uppercase ${getRarityBadgeStyle(
                card.rarity
              )}`}
            >
              {card.rarity}
            </span>
          </div>
          <h3 className="text-2xl font-black text-[var(--color-ink)] leading-tight truncate">
            {card.name}
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-1.5 text-sm font-bold text-[var(--color-ink)] bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/30 px-3 py-1.5 rounded-lg mt-0.5">
          <Clock size={16} className="text-[var(--color-leather-cedar)]" />
          <span>{card.timeRequirement === 'Bebas' ? 'Bebas' : `Babak ${card.timeRequirement}`}</span>
        </div>
      </div>

      {/* Vital Stats Mini Badge Stamps: Energy, Joy, Stress */}
      <div id="tutorial-inspector-vitals" className="grid grid-cols-3 gap-3 py-3 border-b border-[var(--color-coffee-roast)]/20">
        <div className="bg-blue-50/80 border border-blue-300 rounded-xl p-2.5 text-center">
          <span className="block text-xs font-black text-blue-900 mb-0.5">ENERGI</span>
          <span className="text-xl font-black text-blue-700">
            {card.energy > 0 ? `+${card.energy}` : card.energy}
          </span>
        </div>
        <div className="bg-amber-50/80 border border-amber-300 rounded-xl p-2.5 text-center">
          <span className="block text-xs font-black text-amber-900 mb-0.5">JOY</span>
          <span className="text-xl font-black text-amber-700">
            {card.joy > 0 ? `+${card.joy}` : card.joy}
          </span>
        </div>
        <div className="bg-rose-50/80 border border-rose-300 rounded-xl p-2.5 text-center">
          <span className="block text-xs font-black text-rose-900 mb-0.5">STRES</span>
          <span className="text-xl font-black text-rose-700">
            {card.stress > 0 ? `+${card.stress}` : card.stress}
          </span>
        </div>
      </div>

      {/* Output Points Row: Pemahaman & Progres */}
      <div id="tutorial-inspector-output" className="grid grid-cols-2 gap-3 py-3 border-b border-[var(--color-coffee-roast)]/20">
        <div className="bg-emerald-50/80 border border-emerald-300 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-emerald-900">Pemahaman</span>
          <span className="text-lg font-black text-emerald-700">
            +{card.understanding} pt
          </span>
        </div>
        <div className="bg-amber-50/80 border border-amber-300 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-amber-900">Progres</span>
          <span className="text-lg font-black text-amber-700">
            +{card.progress} pt
          </span>
        </div>
      </div>

      {/* Description, Special Effect & Status Footer Stamp */}
      <div id="tutorial-inspector-footer">
        <div className="py-3 space-y-2.5">
          <p className="text-base text-[var(--color-ink)] leading-relaxed font-medium">
            {card.description}
          </p>

          {card.specialEffect && (
            <div className="bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/40 rounded-xl p-3.5 text-[var(--color-ink)] text-sm font-medium leading-relaxed flex items-start gap-2.5">
              <Sparkles size={18} className="text-[var(--color-accent-amber)] shrink-0 mt-0.5" />
              <div>
                <span className="font-black text-xs text-[var(--color-coffee-roast)] uppercase tracking-wider block mb-0.5">
                  EFEK KHUSUS
                </span>
                <span className="text-[var(--color-ink)] font-semibold whitespace-pre-line">{card.specialEffect}</span>
              </div>
            </div>
          )}
        </div>

        {/* Status Footer Stamp */}
        <div className="pt-1.5">
          <div
            className={`w-full py-2.5 px-4 rounded-xl text-center text-sm font-black uppercase tracking-wider transition-colors flat-sheen ${
              isLocked
                ? 'bg-[var(--color-coffee-roast)] text-[var(--color-paper-cream)] border border-[var(--color-coffee-umber)]'
                : 'bg-[var(--color-paper-card)] border border-[var(--color-coffee-roast)]/50 text-[var(--color-ink)]'
            }`}
          >
            {isLocked
              ? 'TERKUNCI DI MEJA · SIAP DIEKSEKUSI ▶'
              : 'PRATINJAU KARTU · KLIK UNTUK MEMILIH'}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
