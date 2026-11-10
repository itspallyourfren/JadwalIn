// src/components/CardInspectorPanel.tsx - Glassy Anime Asymmetric Geometric Card Inspector
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Pin } from 'lucide-react';
import type { TechniqueData } from '../data/types';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';
import { getEnergyColor } from '../engine/technique';

interface CardInspectorPanelProps {
  card: TechniqueData;
  isLocked: boolean;
  isFree?: boolean;
  effectiveEnergy?: number;
}

export const CardInspectorPanel: React.FC<CardInspectorPanelProps> = ({
  card,
  isLocked,
  isFree,
  effectiveEnergy,
}) => {
  const isDisguisedDevil = card.id === 'TEK_38';
  const cardTier = getCardTier(card.rarity);
  const effEnergy = effectiveEnergy !== undefined ? effectiveEnergy : (isFree ? 0 : card.energy);
  const energyColor = isDisguisedDevil ? '#5170FF' : getEnergyColor(card.energy, effEnergy);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`w-[580px] max-w-full rounded-2xl p-6 text-left select-none relative overflow-hidden transition-colors duration-150 border-2 bg-[var(--color-paper-cream)] ${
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
            {isLocked && <Pin size={16} className="text-[var(--color-accent-amber)]" />}
            <span
              className={`px-2 py-0.5 rounded border text-sm font-black uppercase ${
                isDisguisedDevil
                  ? 'border-purple-400 bg-purple-100 text-purple-900'
                  : getCardTierBadgeStyle(cardTier)
              }`}
            >
              {isDisguisedDevil ? '???' : cardTier}
            </span>
          </div>
          <h3 className="text-2xl font-black text-[var(--color-ink)] leading-tight truncate">
            {isDisguisedDevil ? 'The Devil Himself' : card.name}
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-1.5 text-sm font-bold text-[var(--color-ink)] bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/30 px-3 py-1.5 rounded-lg mt-0.5">
          <Clock size={16} className="text-[var(--color-leather-cedar)]" />
          <span>{isDisguisedDevil ? 'Bebas' : card.timeRequirement === 'Bebas' ? 'Bebas' : `Babak ${card.timeRequirement}`}</span>
        </div>
      </div>

      {/* Vital Stats Mini Badge Stamps: Energy, Joy, Stress */}
      <div id="tutorial-inspector-vitals" className="grid grid-cols-3 gap-3 py-3 border-b border-[var(--color-coffee-roast)]/20">
        <div
          className="border rounded-xl p-2.5 text-center transition-colors duration-150"
          style={{
            backgroundColor: `${energyColor}18`,
            borderColor: `${energyColor}66`,
          }}
        >
          <span className="block text-sm font-black mb-0.5" style={{ color: energyColor }}>ENERGI</span>
          <span className="text-2xl font-black" style={{ color: energyColor }}>
            {isDisguisedDevil ? '0⚡' : isFree ? 'GRATIS (0⚡)' : effEnergy > 0 ? `+${effEnergy}` : effEnergy}
          </span>
        </div>
        <div className="bg-[#F0E714]/15 border border-[#F0E714]/50 rounded-xl p-2.5 text-center">
          <span className="block text-sm font-black text-[#854D0E] mb-0.5">JOY</span>
          <span className="text-2xl font-black text-[#854D0E]">
            {isDisguisedDevil ? '???' : card.joy > 0 ? `+${card.joy}` : card.joy}
          </span>
        </div>
        <div className="bg-[#FF3600]/10 border border-[#FF3600]/40 rounded-xl p-2.5 text-center">
          <span className="block text-sm font-black text-[#FF3600] mb-0.5">STRES</span>
          <span className="text-2xl font-black text-[#FF3600]">
            {isDisguisedDevil ? '???' : card.stress > 0 ? `+${card.stress}` : card.stress}
          </span>
        </div>
      </div>

      {/* Output Points Row: Pemahaman & Progres */}
      <div id="tutorial-inspector-output" className="grid grid-cols-2 gap-3 py-3 border-b border-[var(--color-coffee-roast)]/20">
        <div className="bg-[#FF976A]/10 border border-[#FF976A]/40 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-base font-bold text-[#9A3412]">Pemahaman</span>
          <span className="text-xl font-black text-[#EA580C]">
            {isDisguisedDevil ? '??? pt' : `+${card.understanding} pt`}
          </span>
        </div>
        <div className="bg-[#FF73FE]/10 border border-[#FF73FE]/40 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-base font-bold text-[#86198F]">Progres</span>
          <span className="text-xl font-black text-[#C026D3]">
            {isDisguisedDevil ? '??? pt' : `+${card.progress} pt`}
          </span>
        </div>
      </div>

      {/* Special Effect & Mechanics Footer */}
      <div id="tutorial-inspector-footer" className="py-3">
        {isDisguisedDevil ? (
          <div className="bg-[var(--color-paper-warm)] border border-[#B45309]/50 rounded-xl p-3.5 text-[var(--color-ink)] text-base leading-relaxed flex items-start gap-2.5 shadow-xs">
            <Sparkles size={18} className="text-[#B45309] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="font-black text-sm text-[#B45309] uppercase tracking-wider block mb-1">
                EFEK KHUSUS KARTU
              </span>
              <p className="text-[var(--color-ink)] font-black text-xl tracking-widest leading-relaxed">
                ???
              </p>
            </div>
          </div>
        ) : card.specialEffect ? (
          <div className="bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/30 rounded-xl p-3.5 text-[var(--color-ink)] text-base leading-relaxed flex items-start gap-2.5 shadow-xs">
            <Sparkles size={18} className="text-[#B45309] shrink-0 mt-0.5" />
            <div className="flex-1 min-w-0">
              <span className="font-black text-sm text-[var(--color-coffee-roast)] uppercase tracking-wider block mb-1">
                EFEK KHUSUS KARTU
              </span>
              <p className="text-[var(--color-ink)] font-semibold whitespace-pre-line text-base leading-relaxed">
                {card.specialEffect}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-[var(--color-paper-warm)]/60 border border-[var(--color-coffee-roast)]/20 rounded-xl p-3 text-sm text-[var(--color-ink-muted)] italic">
            Tidak ada efek khusus tambahan pada kartu ini.
          </div>
        )}
      </div>
    </motion.div>
  );
};
