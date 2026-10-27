// src/components/AnimeCardView.tsx - Direct Card Image View without HTML Frames
import React from 'react';
import { getCardAsset } from '../data/assetMap';
import type { TechniqueData } from '../data/types';

interface AnimeCardViewProps {
  card: TechniqueData;
  isPlayable: boolean;
  isPlayed: boolean;
  isHovered: boolean;
  width?: number;
  disabledReason?: string | null;
  isRescue?: boolean;
}

const AnimeCardViewComponent: React.FC<AnimeCardViewProps> = ({
  card,
  isPlayable,
  isPlayed,
  isHovered,
  width = 246,
  disabledReason,
  isRescue = false,
}) => {
  const cardSrc = getCardAsset(card.id);

  return (
    <div
      style={{ width }}
      className={`relative aspect-[3/4] select-none rounded-xl overflow-hidden transition-[box-shadow,transform] duration-200 ${
        isPlayed
          ? 'ring-2 ring-[var(--color-accent-amber)] shadow-2xl scale-[1.03]'
          : isHovered
          ? 'shadow-2xl scale-[1.02]'
          : isPlayable
          ? 'shadow-lg'
          : 'shadow-none'
      }`}
    >
      {/* Real Card Illustration Full Image */}
      <img
        src={cardSrc}
        alt={card.name}
        className={`w-full h-full object-contain pointer-events-none transition-[filter] duration-200 ${
          isPlayable ? 'brightness-100' : 'brightness-70'
        }`}
        draggable={false}
      />

      {/* Disabled Scrim Overlay if not playable */}
      {!isPlayable && !isPlayed && (
        <div className="absolute inset-0 bg-[var(--color-blue-abyss)]/85 flex flex-col items-center justify-center p-3 text-center pointer-events-none">
          <span className="text-xs font-black text-[var(--color-stress)] leading-tight px-3 py-1 bg-black/80 border border-white/10 rounded shadow-md">
            {disabledReason ??
              (card.timeRequirement !== 'Bebas'
                ? `Wajib Babak ${card.timeRequirement}`
                : 'Energi Tidak Cukup')}
          </span>
        </div>
      )}

      {/* Selected Indicator Outline Overlay */}
      {isPlayed && (
        <div className="absolute inset-0 border-2 border-[var(--color-accent-amber)] rounded-xl pointer-events-none" />
      )}

      {/* Rescue Action Indicator Badge (Tier 2/3 Danger) */}
      {isRescue && isPlayable && !isPlayed && (
        <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 rounded-full bg-[#2D6A4F] border border-emerald-300 text-white font-black text-[10px] tracking-wider uppercase shadow-md flex items-center gap-1">
          <span>✨</span>
          <span>PENYELAMAT</span>
        </div>
      )}
    </div>
  );
};

export const AnimeCardView = React.memo(AnimeCardViewComponent);
