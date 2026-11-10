// src/components/AnimeCardView.tsx - 1:1 Modular Figma Anime Card View
import React from 'react';
import type { TechniqueData } from '../data/types';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';

export interface AnimeCardViewProps {
  card: TechniqueData;
  isPlayable: boolean;
  isPlayed: boolean;
  isHovered: boolean;
  width?: number;
  disabledReason?: string | null;
  effectiveEnergy?: number;
}

const AnimeCardViewComponent: React.FC<AnimeCardViewProps> = ({
  card,
  isPlayable,
  isPlayed,
  isHovered,
  width = 246,
  disabledReason,
  effectiveEnergy,
}) => {
  return (
    <FigmaCardView
      card={card}
      width={width}
      isPlayable={isPlayable}
      isPlayed={isPlayed}
      isHovered={isHovered}
      disabledReason={disabledReason}
      effectiveEnergy={effectiveEnergy}
    />
  );
};

export const AnimeCardView = React.memo(AnimeCardViewComponent);
