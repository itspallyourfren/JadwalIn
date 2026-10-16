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
        return 'border-amber-400/60 bg-amber-400/20 text-amber-300';
      case 'Sedang':
        return 'border-purple-400/60 bg-purple-400/20 text-purple-300';
      case 'Rendah':
        return 'border-sky-400/60 bg-sky-400/20 text-sky-300';
      default:
        return 'border-slate-400/60 bg-slate-400/20 text-slate-300';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`w-[800px] md:w-[400px] rounded-3xl p-5 text-left select-none relative overflow-hidden transition-all duration-200 border-2 ${isLocked
        ? 'bg-[#0c224a]/95 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.3)]'
        : 'bg-[#081836]/95 border-sky-400/40 shadow-2xl'
        }`}
    >
      {/* Top Geometric Accent Edge */}
      <div
        className={`absolute top-0 inset-x-0 h-1 transition-colors ${isLocked
          ? 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300'
          : 'bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-500'
          }`}
      />

      {/* Header: Title & Badges */}
      <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-white/10 mt-0.5">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-sky-300 mb-0.5">
            {isLocked && <Pin size={12} className="text-amber-400 animate-pulse" />}
            <span>{card.id}</span>
            <span className="text-white/40">·</span>
            <span
              className={`px-1.5 py-0.5 rounded border text-[11px] font-black uppercase ${getRarityBadgeStyle(
                card.rarity
              )}`}
            >
              {card.rarity}
            </span>
          </div>
          <h3 className="text-base font-black text-white leading-tight truncate">
            {card.name}
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-1 text-xs font-bold text-sky-200 bg-white/10 border border-white/15 px-2 py-0.5 rounded-md mt-0.5">
          <Clock size={13} className="text-sky-300" />
          <span>{card.timeRequirement === 'Bebas' ? 'Bebas' : `Babak ${card.timeRequirement}`}</span>
        </div>
      </div>

      {/* Vital Stats Mini Badge Stamps: Energy, Joy, Stress */}
      <div className="grid grid-cols-3 gap-2 py-2.5 border-b border-white/10">
        <div className="bg-[#0b284e]/80 border border-sky-400/40 rounded-lg p-1.5 text-center">
          <span className="block text-[11px] font-extrabold text-sky-300/90">ENERGI</span>
          <span className="text-xs font-black text-sky-300">
            {card.energy > 0 ? `+${card.energy}` : card.energy}
          </span>
        </div>
        <div className="bg-[#382b0a]/80 border border-amber-400/40 rounded-lg p-1.5 text-center">
          <span className="block text-[11px] font-extrabold text-amber-300/90">JOY</span>
          <span className="text-xs font-black text-amber-300">
            {card.joy > 0 ? `+${card.joy}` : card.joy}
          </span>
        </div>
        <div className="bg-[#380e18]/80 border border-rose-400/40 rounded-lg p-1.5 text-center">
          <span className="block text-[11px] font-extrabold text-rose-300/90">STRES</span>
          <span className="text-xs font-black text-rose-300">
            {card.stress > 0 ? `+${card.stress}` : card.stress}
          </span>
        </div>
      </div>

      {/* Output Points Row: Pemahaman & Progres */}
      <div className="grid grid-cols-2 gap-2 py-2.5 border-b border-white/10">
        <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-[11px] font-bold text-emerald-300">Pemahaman</span>
          <span className="text-sm font-black text-[var(--color-understanding)]">
            +{card.understanding} pt
          </span>
        </div>
        <div className="bg-sky-950/60 border border-sky-500/40 rounded-lg px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-[11px] font-bold text-sky-300">Progres</span>
          <span className="text-sm font-black text-sky-300">
            +{card.progress} pt
          </span>
        </div>
      </div>

      {/* Description & Special Effect */}
      <div className="py-2.5 space-y-2">
        <p className="text-xs text-slate-200 leading-relaxed font-medium">
          {card.description}
        </p>

        {card.specialEffect && (
          <div className="bg-amber-400/15 border border-amber-400/40 rounded-lg p-2.5 text-amber-200 text-xs font-medium leading-relaxed flex items-start gap-1.5">
            <Sparkles size={14} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-[11px] text-amber-300 uppercase tracking-wider block mb-0.5">
                EFEK KHUSUS
              </span>
              <span>{card.specialEffect}</span>
            </div>
          </div>
        )}
      </div>

      {/* Status Footer Stamp */}
      <div className="pt-1">
        <div
          className={`w-full py-1.5 px-3 rounded-lg text-center text-[11px] font-black uppercase tracking-wider transition-colors ${isLocked
            ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-slate-950 font-black shadow-md'
            : 'bg-sky-500/20 border border-sky-400/50 text-sky-300 font-extrabold'
            }`}
        >
          {isLocked
            ? 'TERKUNCI DI MEJA · SIAP DIEKSEKUSI ▶'
            : 'PRATINJAU KARTU · KLIK UNTUK MEMILIH'}
        </div>
      </div>
    </motion.div>
  );
};
