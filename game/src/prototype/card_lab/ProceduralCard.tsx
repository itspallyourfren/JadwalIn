// src/prototype/card_lab/ProceduralCard.tsx - Fully Programmatic Anime TCG Card
import React from 'react';
import { Zap, Clock, Sparkles, BookOpen, CheckCircle, Smile, AlertCircle } from 'lucide-react';
import type { TechniqueData } from '../../data/types';
import { getCardTier } from '../../engine/deck';
import { getCardAsset } from '../../data/assetMap';
import { getProceduralCardTheme } from './cardThemes';

export interface ProceduralCardProps {
  card: TechniqueData;
  width?: number;
  isPlayable?: boolean;
  isPlayed?: boolean;
  isHovered?: boolean;
  disabledReason?: string | null;
  customArtSrc?: string;
  // Live tweaking override values
  tweakedStats?: {
    energy?: number;
    progress?: number;
    understanding?: number;
    joy?: number;
    stress?: number;
    timeRequirement?: string;
  };
}

export const ProceduralCard: React.FC<ProceduralCardProps> = ({
  card,
  width = 300,
  isPlayable = true,
  isPlayed = false,
  isHovered = false,
  disabledReason,
  customArtSrc,
  tweakedStats,
}) => {
  const tier = getCardTier(card.rarity);
  const theme = getProceduralCardTheme(tier, card.id);
  const artSrc = customArtSrc || getCardAsset(card.id);

  // Computed stats with tweaking override
  const energyCost = tweakedStats?.energy !== undefined ? tweakedStats.energy : card.energy;
  const progressVal = tweakedStats?.progress !== undefined ? tweakedStats.progress : card.progress;
  const understandingVal = tweakedStats?.understanding !== undefined ? tweakedStats.understanding : card.understanding;
  const joyVal = tweakedStats?.joy !== undefined ? tweakedStats.joy : card.joy;
  const stressVal = tweakedStats?.stress !== undefined ? tweakedStats.stress : card.stress;
  const timeReq = tweakedStats?.timeRequirement !== undefined ? tweakedStats.timeRequirement : card.timeRequirement;

  return (
    <div
      style={{ width }}
      className={`relative aspect-[3/4] select-none rounded-2xl overflow-hidden p-2 flex flex-col justify-between transition-all duration-200 ${
        theme.containerBg
      } ${theme.outerBorderClass} ${
        isPlayed
          ? 'ring-4 ring-amber-400 shadow-2xl scale-[1.03]'
          : isHovered
          ? 'shadow-2xl -translate-y-2'
          : isPlayable
          ? 'shadow-lg hover:shadow-xl'
          : 'opacity-70 grayscale-[25%]'
      }`}
    >
      {/* Outer Card Header: Energy Cost & Title & Requirement */}
      <div className="relative z-10 flex items-center justify-between gap-1.5 pb-1">
        {/* Energy Cost Hexagon / Badge */}
        <div className="flex items-center gap-1 bg-[#5170FF] text-white px-2 py-0.5 rounded-lg border-2 border-white/40 shadow-xs shrink-0">
          <Zap size={14} className="fill-white" />
          <span className="text-sm font-black tabular-nums">
            {energyCost}
          </span>
        </div>

        {/* Card Name */}
        <div className="flex-1 min-w-0 text-center px-1">
          <span className={`text-xs font-black truncate block leading-tight ${theme.headerTextColor}`}>
            {card.name}
          </span>
          <span className={`text-[10px] font-bold uppercase tracking-wider block opacity-75 ${theme.headerTextColor}`}>
            {theme.tierName}
          </span>
        </div>

        {/* Time Requirement Badge */}
        <div className="flex items-center gap-1 bg-stone-900/80 text-white px-1.5 py-0.5 rounded-md border border-white/20 text-[10px] font-bold shrink-0">
          <Clock size={11} className="text-amber-400" />
          <span>{timeReq}</span>
        </div>
      </div>

      {/* Auto-Framed Illustration Container */}
      <div
        className={`relative w-full h-[38%] rounded-xl overflow-hidden border-2 bg-stone-950 shrink-0 ${theme.artBorderColor} ${theme.artGlowClass}`}
      >
        <img
          src={artSrc}
          alt={card.name}
          className="w-full h-full object-cover object-center pointer-events-none"
          draggable={false}
        />
        {/* Tier Emblem Watermark / Corner Stamp */}
        {theme.isExclusive && (
          <div className="absolute top-1.5 right-1.5 px-2 py-0.5 rounded bg-amber-500 text-stone-950 text-[9px] font-black uppercase tracking-wider shadow-sm flex items-center gap-1">
            <Sparkles size={10} />
            <span>Khas</span>
          </div>
        )}
      </div>

      {/* Text / Effect Box */}
      <div
        className={`flex-1 my-1 p-2 rounded-xl border flex flex-col justify-between overflow-hidden leading-tight ${theme.descBoxBg} ${theme.descBoxBorder}`}
      >
        {/* Special Effect Highlight */}
        {card.specialEffect && (
          <div className={`p-1.5 rounded-lg text-[11px] font-bold mb-1 line-clamp-3 leading-snug ${theme.effectHighlightBg}`}>
            <span className="font-black text-amber-500 mr-1">✦</span>
            {card.specialEffect}
          </div>
        )}

        {/* Flavor / Description Text */}
        <p className={`text-[10.5px] font-medium leading-relaxed italic line-clamp-2 ${theme.descTextColor} opacity-90`}>
          "{card.description}"
        </p>
      </div>

      {/* Footer Stat Grid (Tinta Akademik) */}
      <div
        className={`w-full py-1.5 px-2 rounded-xl border flex items-center justify-around gap-1 shrink-0 ${theme.statBarBg} ${theme.innerBorderClass}`}
      >
        {/* Understanding */}
        <div className="flex items-center gap-1 text-[11px] font-black" title="Poin Pemahaman">
          <BookOpen size={13} className="text-[#FF976A]" />
          <span className="text-[#FF976A] tabular-nums font-black">
            +{understandingVal}
          </span>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-1 text-[11px] font-black" title="Progres Pengerjaan">
          <CheckCircle size={13} className="text-[#FF73FE]" />
          <span className="text-[#FF73FE] tabular-nums font-black">
            +{progressVal}
          </span>
        </div>

        {/* Joy */}
        <div className="flex items-center gap-1 text-[11px] font-black" title="Joy">
          <Smile size={13} className="text-[#F0E714]" />
          <span className={`tabular-nums font-black ${joyVal >= 0 ? 'text-[#F0E714]' : 'text-rose-400'}`}>
            {joyVal >= 0 ? `+${joyVal}` : joyVal}
          </span>
        </div>

        {/* Stress */}
        <div className="flex items-center gap-1 text-[11px] font-black" title="Stres">
          <AlertCircle size={13} className="text-[#FF3600]" />
          <span className={`tabular-nums font-black ${stressVal <= 0 ? 'text-emerald-400' : 'text-[#FF3600]'}`}>
            {stressVal >= 0 ? `+${stressVal}` : stressVal}
          </span>
        </div>
      </div>

      {/* Disabled Scrim Overlay if not playable */}
      {!isPlayable && !isPlayed && (
        <div className="absolute inset-0 bg-stone-950/80 rounded-2xl flex flex-col items-center justify-center p-3 text-center pointer-events-none z-20">
          <span className="text-xs font-black text-rose-300 leading-tight px-3 py-1 bg-black/90 border border-rose-500/40 rounded-lg shadow-md">
            {disabledReason ??
              (timeReq !== 'Bebas'
                ? `Wajib Babak ${timeReq}`
                : 'Energi Tidak Cukup')}
          </span>
        </div>
      )}
    </div>
  );
};
