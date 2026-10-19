// src/components/CardInspectorPanel.tsx - Glassy Anime Asymmetric Geometric Card Inspector
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Pin, X } from 'lucide-react';
import type { TechniqueData } from '../data/types';

interface CardInspectorPanelProps {
  card: TechniqueData;
  isLocked: boolean;
  onClose?: () => void;
}

export const CardInspectorPanel: React.FC<CardInspectorPanelProps> = ({
  card,
  isLocked,
  onClose,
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
      className={`w-[540px] max-w-[95vw] rounded-3xl p-6 text-left select-none relative overflow-hidden transition-colors duration-200 border-2 ${isLocked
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
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10 mt-0.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm font-bold text-sky-300 mb-1">
            {isLocked && <Pin size={15} className="text-amber-400 animate-pulse" />}
            <span>{card.id}</span>
            <span className="text-white/40">·</span>
            <span
              className={`px-2.5 py-0.5 rounded border text-xs font-black uppercase ${getRarityBadgeStyle(
                card.rarity
              )}`}
            >
              {card.rarity}
            </span>
          </div>
          <h3 className="text-2xl font-black text-white leading-tight truncate">
            {card.name}
          </h3>
        </div>

        <div className="shrink-0 flex items-center gap-2 mt-0.5">
          <div className="flex items-center gap-1.5 text-sm font-bold text-sky-200 bg-white/10 border border-white/15 px-3 py-1.5 rounded-lg">
            <Clock size={16} className="text-sky-300" />
            <span>{card.timeRequirement === 'Bebas' ? 'Bebas' : `Babak ${card.timeRequirement}`}</span>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-colors cursor-pointer border border-white/15"
              title="Tutup pratinjau kartu"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Vital Stats Mini Badge Stamps: Energy, Joy, Stress */}
      <div className="grid grid-cols-3 gap-3 py-3 border-b border-white/10">
        <div className="bg-[#0b284e]/80 border border-sky-400/40 rounded-xl p-2.5 text-center">
          <span className="block text-sm font-black text-sky-300/90 mb-0.5">ENERGI</span>
          <span className="text-xl font-black text-sky-300">
            {card.energy > 0 ? `+${card.energy}` : card.energy}
          </span>
        </div>
        <div className="bg-[#382b0a]/80 border border-amber-400/40 rounded-xl p-2.5 text-center">
          <span className="block text-sm font-black text-amber-300/90 mb-0.5">JOY</span>
          <span className="text-xl font-black text-amber-300">
            {card.joy > 0 ? `+${card.joy}` : card.joy}
          </span>
        </div>
        <div className="bg-[#380e18]/80 border border-rose-400/40 rounded-xl p-2.5 text-center">
          <span className="block text-sm font-black text-rose-300/90 mb-0.5">STRES</span>
          <span className="text-xl font-black text-rose-300">
            {card.stress > 0 ? `+${card.stress}` : card.stress}
          </span>
        </div>
      </div>

      {/* Output Points Row: Pemahaman & Progres */}
      <div className="grid grid-cols-2 gap-3 py-3 border-b border-white/10">
        <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-emerald-300">Pemahaman</span>
          <span className="text-lg font-black text-[var(--color-understanding)]">
            +{card.understanding} pt
          </span>
        </div>
        <div className="bg-sky-950/60 border border-sky-500/40 rounded-xl px-4 py-2.5 flex items-center justify-between">
          <span className="text-sm font-bold text-sky-300">Progres</span>
          <span className="text-lg font-black text-sky-300">
            +{card.progress} pt
          </span>
        </div>
      </div>

      {/* Description & Special Effect */}
      <div className="py-3 space-y-2.5">
        <p className="text-base text-slate-100 leading-relaxed font-medium">
          {card.description}
        </p>

        {card.specialEffect && (
          <div className="bg-amber-400/15 border border-amber-400/40 rounded-xl p-3.5 text-amber-200 text-sm font-medium leading-relaxed flex items-start gap-2.5">
            <Sparkles size={18} className="text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="font-black text-sm text-amber-300 uppercase tracking-wider block mb-0.5">
                EFEK KHUSUS
              </span>
              <span>{card.specialEffect}</span>
            </div>
          </div>
        )}
      </div>

      {/* Status Footer Stamp */}
      <div className="pt-1.5">
        <button
          type="button"
          onClick={!isLocked && onClose ? onClose : undefined}
          className={`w-full py-2.5 px-4 rounded-xl text-center text-sm font-black uppercase tracking-wider transition-colors ${isLocked
            ? 'bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 text-slate-950 font-black shadow-md cursor-default'
            : 'bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-300 font-black cursor-pointer'
            }`}
        >
          {isLocked
            ? 'TERKUNCI DI MEJA · SIAP DIEKSEKUSI ▶'
            : 'PRATINJAU KARTU · KLIK UNTUK MENUTUP'}
        </button>
      </div>
    </motion.div>
  );
};
