// src/prototype/card_lab/figmaCardResolver.ts - Maps techniques to Figma templates & illustrations
import type { TechniqueId } from '../../data/types';

export type CardTemplateType = 'standar' | 'fabian' | 'rendra' | 'bhumi' | 'mahika' | 'logical_fallacy';

export interface CardResolvedAssets {
  templateType: CardTemplateType;
  frameSrc: string;
  illustrationSrc: string;
}

export function resolveCardTemplateAndArt(cardId: TechniqueId | string): CardResolvedAssets {
  // 1. Exclusive Characters
  if (cardId === 'TEK_23') {
    return {
      templateType: 'fabian',
      frameSrc: '/assets/cards/templates/frame_fabian.png',
      illustrationSrc: '/assets/cards/illustrations/exclusive/10.png',
    };
  }
  if (cardId === 'TEK_36') {
    return {
      templateType: 'bhumi',
      frameSrc: '/assets/cards/templates/frame_bhumi.png',
      illustrationSrc: '/assets/cards/illustrations/exclusive/7.png',
    };
  }
  if (cardId === 'TEK_37') {
    return {
      templateType: 'mahika',
      frameSrc: '/assets/cards/templates/frame_mahika.png',
      illustrationSrc: '/assets/cards/illustrations/exclusive/8.png',
    };
  }
  if (cardId === 'TEK_38') {
    return {
      templateType: 'rendra',
      frameSrc: '/assets/cards/templates/frame_rendra.png',
      illustrationSrc: '/assets/cards/illustrations/exclusive/9.png',
    };
  }

  // 2. Logical Fallacies (if any)
  if (cardId.startsWith('FAL_') || cardId.includes('fallacy')) {
    return {
      templateType: 'logical_fallacy',
      frameSrc: '/assets/cards/templates/frame_logical_fallacy.png',
      illustrationSrc: '/assets/cards/illustrations/fallacy/tek (40).jpg',
    };
  }

  // 3. Standard Cards (TEK_01 .. TEK_35)
  const numMatch = cardId.match(/\d+/);
  const cardNum = numMatch ? parseInt(numMatch[0], 10) : 1;

  return {
    templateType: 'standar',
    frameSrc: '/assets/cards/templates/frame_standar.png',
    illustrationSrc: `/assets/cards/illustrations/tek (${cardNum}).jpg`,
  };
}
