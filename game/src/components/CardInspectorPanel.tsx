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
  const isDisguisedJoker = card.id === 'TEK_38';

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
              className={`px-2 py-0.5 rounded border text-xs font-black uppercase ${
                isDisguisedJoker
                  ? 'border-purple-400 bg-purple-100 text-purple-900'
                  : getRarityBadgeStyle(card.rarity)
              }`}
            >
              {isDisguisedJoker ? 'Misterius' : card.rarity}
            </span>
          </div>
          <h3 className="text-2xl font-black text-[var(--color-ink)] leading-tight truncate">
            {isDisguisedJoker ? 'The Devil Himself (The Joker)' : card.name}
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-1.5 text-sm font-bold text-[var(--color-ink)] bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/30 px-3 py-1.5 rounded-lg mt-0.5">
          <Clock size={16} className="text-[var(--color-leather-cedar)]" />
          <span>{card.timeRequirement === 'Bebas' ? 'Bebas' : `Babak ${card.timeRequirement}`}</span>
        </div>
      </div>

      {/* Vital Stats Mini Badge Stamps: Energy, Joy, Stress */}
      <div id="tutorial-inspector-vitals" className="grid grid-cols-3 gap-3 py-3 border-b border-[var(--color-coffee-roast)]/20">
        <div className="bg-[#5170FF]/10 border border-[#5170FF]/40 rounded-xl p-2.5 text-center">
          <span className="block text-xs font-black text-[#5170FF] mb-0.5">ENERGI</span>
          <span className="text-xl font-black text-[#5170FF]">
            {isDisguisedJoker ? '0⚡' : card.energy > 0 ? `+${card.energy}` : card.energy}
          </span>
        </div>
        <div className="bg-[#F0E714]/15 border border-[#F0E714]/50 rounded-xl p-2.5 text-center">
          <span className="block text-xs font-black text-[#854D0E] mb-0.5">JOY</span>
          <span className="text-xl font-black text-[#854D0E]">
            {isDisguisedJoker ? '???' : card.joy > 0 ? `+${card.joy}` : card.joy}
          </span>
        </div>
        <div className="bg-[#FF3600]/10 border border-[#FF3600]/40 rounded-xl p-2.5 text-center">
          <span className="block text-xs font-black text-[#FF3600] mb-0.5">STRES</span>
          <span className="text-xl font-black text-[#FF3600]">
            {isDisguisedJoker ? '???' : card.stress > 0 ? `+${card.stress}` : card.stress}
          </span>
        </div>
      </div>

      {/* Output Points Row: Pemahaman & Progres */}
      <div id="tutorial-inspector-output" className="grid grid-cols-2 gap-3 py-3 border-b border-[var(--color-coffee-roast)]/20">
        <div className="bg-[#FF976A]/10 border border-[#FF976A]/40 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-[#9A3412]">Pemahaman</span>
          <span className="text-lg font-black text-[#EA580C]">
            {isDisguisedJoker ? '??? pt' : `+${card.understanding} pt`}
          </span>
        </div>
        <div className="bg-[#FF73FE]/10 border border-[#FF73FE]/40 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-[#86198F]">Progres</span>
          <span className="text-lg font-black text-[#C026D3]">
            {isDisguisedJoker ? '??? pt' : `+${card.progress} pt`}
          </span>
        </div>
      </div>

      {/* Special Effect & Mechanics Footer */}
      <div id="tutorial-inspector-footer" className="py-3">
        {isDisguisedJoker ? (
          <div className="bg-[var(--color-paper-warm)] border border-[#B45309]/50 rounded-xl p-3.5 text-[var(--color-ink)] text-sm leading-relaxed flex items-start gap-2.5 shadow-xs">
            <Sparkles size={18} className="text-[#B45309] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="font-black text-xs text-[#B45309] uppercase tracking-wider block mb-1">
                PENYAMARAN THE JOKER · TARUHAN NASIB (BIAYA 0⚡)
              </span>
              <p className="text-[var(--color-ink)] font-semibold text-sm leading-relaxed">
                Efek kartu ini diselubungi tanda tanya hingga dimainkan ke meja! Bisa jadi merupakan kartu teknik aslimu yang disamarkan berbiaya 0⚡ (gratis), atau kartu Devil pembawa berkah mau pun petaka. Berani bertaruh?
              </p>
            </div>
          </div>
        ) : card.specialEffect ? (
          <div className="bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/30 rounded-xl p-3.5 text-[var(--color-ink)] text-sm leading-relaxed flex items-start gap-2.5 shadow-xs">
            <Sparkles size={18} className="text-[#B45309] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="font-black text-xs text-[var(--color-coffee-roast)] uppercase tracking-wider block mb-1">
                EFEK KHUSUS KARTU
              </span>
              <p className="text-[var(--color-ink)] font-semibold whitespace-pre-line text-sm leading-relaxed">
                {card.specialEffect}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[var(--color-paper-warm)]/60 border border-[var(--color-coffee-roast)]/20 rounded-xl p-3 text-xs text-[var(--color-ink-muted)] italic">
            Tidak ada efek khusus tambahan pada kartu ini.
          </div>
        )}
      </div>
    </motion.div>
  );
};
