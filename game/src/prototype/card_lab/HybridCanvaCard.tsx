// src/prototype/card_lab/HybridCanvaCard.tsx - Beautiful Canva Art with Dynamic Number Sockets
import React from 'react';
import type { TechniqueData } from '../../data/types';
import { getCardAsset } from '../../data/assetMap';

export interface HybridCanvaCardProps {
  card: TechniqueData;
  width?: number;
  isPlayable?: boolean;
  tweakedStats?: {
    energy?: number;
    progress?: number;
    understanding?: number;
    joy?: number;
    stress?: number;
  };
}

export const HybridCanvaCard: React.FC<HybridCanvaCardProps> = ({
  card,
  width = 300,
  isPlayable = true,
  tweakedStats,
}) => {
  const cardSrc = getCardAsset(card.id);

  // Stats from props or live tweak
  const energy = tweakedStats?.energy !== undefined ? tweakedStats.energy : card.energy;
  const joy = tweakedStats?.joy !== undefined ? tweakedStats.joy : card.joy;
  const stress = tweakedStats?.stress !== undefined ? tweakedStats.stress : card.stress;
  const understanding = tweakedStats?.understanding !== undefined ? tweakedStats.understanding : card.understanding;
  const progress = tweakedStats?.progress !== undefined ? tweakedStats.progress : card.progress;

  return (
    <div
      style={{ width }}
      className={`relative aspect-[3/4] select-none rounded-2xl overflow-hidden shadow-2xl transition-all duration-200 border-2 border-stone-800 ${
        isPlayable ? 'hover:scale-[1.02]' : 'opacity-70 grayscale-[25%]'
      }`}
    >
      {/* 1. Original Gorgeous Canva Card Illustration with all doodles, tape, clips, ruler */}
      <img
        src={cardSrc}
        alt={card.name}
        className="w-full h-full object-contain pointer-events-none"
        draggable={false}
      />

      {/* 2. Dynamic Overlay Sockets for the 5 Numbers */}
      
      {/* Circle 1: Energy (Blue Circle on Ruler) */}
      <div
        className="absolute flex items-center justify-center font-black text-white pointer-events-none"
        style={{
          top: '64.8%',
          left: '23.8%',
          width: '8.8%',
          height: '6.6%',
          backgroundColor: '#5170FF',
          borderRadius: '9999px',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.3)',
          fontSize: 'clamp(11px, 2.8cqw, 16px)',
        }}
      >
        <span className="tabular-nums drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
          {energy}
        </span>
      </div>

      {/* Circle 2: Joy (Yellow Circle on Ruler) */}
      <div
        className="absolute flex items-center justify-center font-black text-[#5C3D24] pointer-events-none"
        style={{
          top: '64.8%',
          left: '35.8%',
          width: '8.8%',
          height: '6.6%',
          backgroundColor: '#F0E714',
          borderRadius: '9999px',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.2)',
          fontSize: 'clamp(11px, 2.8cqw, 16px)',
        }}
      >
        <span className="tabular-nums">
          {joy >= 0 ? `+${joy}` : joy}
        </span>
      </div>

      {/* Circle 3: Stress (Red Circle on Ruler) */}
      <div
        className="absolute flex items-center justify-center font-black text-white pointer-events-none"
        style={{
          top: '64.8%',
          left: '47.8%',
          width: '8.8%',
          height: '6.6%',
          backgroundColor: '#FF3600',
          borderRadius: '9999px',
          boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.3)',
          fontSize: 'clamp(11px, 2.8cqw, 16px)',
        }}
      >
        <span className="tabular-nums drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">
          {stress >= 0 ? `+${stress}` : stress}
        </span>
      </div>

      {/* Circle 4: Understanding (Bottom-Left Rosette) */}
      <div
        className="absolute flex items-center justify-center font-black text-[#C2410C] pointer-events-none"
        style={{
          top: '81.4%',
          left: '6.5%',
          width: '11.5%',
          height: '8.5%',
          backgroundColor: '#FFF7ED',
          border: '2px solid #FF976A',
          borderRadius: '9999px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
          fontSize: 'clamp(11px, 3cqw, 17px)',
        }}
      >
        <span className="tabular-nums">
          +{understanding}
        </span>
      </div>

      {/* Circle 5: Progress (Bottom-Right Rosette) */}
      <div
        className="absolute flex items-center justify-center font-black text-[#9D174D] pointer-events-none"
        style={{
          top: '81.4%',
          left: '81.8%',
          width: '11.5%',
          height: '8.5%',
          backgroundColor: '#FDF2F8',
          border: '2px solid #FF73FE',
          borderRadius: '9999px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.25)',
          fontSize: 'clamp(11px, 3cqw, 17px)',
        }}
      >
        <span className="tabular-nums">
          +{progress}
        </span>
      </div>
    </div>
  );
};
