// src/components/AnimeCardView.tsx - 1:1 Modular Figma Anime Card View with In-game Exclusive Aura
import React from 'react';
import type { TechniqueData } from '../data/types';
import type { EffectiveCardStats } from '../engine/technique';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';
import { CardAuraEffect } from './CardAuraEffect';

export interface AnimeCardViewProps {
  card: TechniqueData;
  isPlayable: boolean;
  isPlayed: boolean;
  isHovered: boolean;
  width?: number;
  disabledReason?: string | null;
  effectiveEnergy?: number;
  effectiveStats?: EffectiveCardStats;
}

const AnimeCardViewComponent: React.FC<AnimeCardViewProps> = ({
  card,
  isPlayable,
  isPlayed,
  isHovered,
  width = 246,
  disabledReason,
  effectiveEnergy,
  effectiveStats,
}) => {
  return (
    <div className="relative inline-block overflow-visible">
      {/* 1. LAYER BELAKANG: Ambient Glow, Embers/Dust & Back Leaves */}
      <CardAuraEffect
        cardId={card.id}
        isHovered={isHovered}
        isPlayed={isPlayed}
        isPlayable={isPlayable}
        layer="back"
      />

      {/* 2. LAYER TENGAH: Fisik Kartu Anime */}
      <FigmaCardView
        card={card}
        width={width}
        isPlayable={isPlayable}
        isPlayed={isPlayed}
        isHovered={isHovered}
        disabledReason={disabledReason}
        effectiveEnergy={effectiveEnergy}
        effectiveStats={effectiveStats}
      />

      {/* 3. LAYER DEPAN: Front Sheen Sweep, Sparkles & Front Leaves */}
      <CardAuraEffect
        cardId={card.id}
        isHovered={isHovered}
        isPlayed={isPlayed}
        isPlayable={isPlayable}
        layer="front"
      />
    </div>
  );
};

export const AnimeCardView = React.memo(AnimeCardViewComponent);
