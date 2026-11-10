// src/prototype/card_lab/cardThemes.ts - Visual Theme Tokens for Procedural Cards
import type { CardTier, TechniqueId } from '../../data/types';
import { CHARACTER_EXCLUSIVE_TECHNIQUE_IDS } from '../../engine/deck';

export interface CardThemeConfig {
  tierName: string;
  isExclusive: boolean;
  // Frame styles
  containerBg: string;
  borderColor: string;
  outerBorderClass: string;
  innerBorderClass: string;
  headerBg: string;
  headerTextColor: string;
  badgeBg: string;
  badgeTextColor: string;
  badgeBorder: string;
  // Artwork frame
  artBorderColor: string;
  artGlowClass: string;
  // Description / text box
  descBoxBg: string;
  descBoxBorder: string;
  descTextColor: string;
  effectHighlightBg: string;
  // Footer stats
  statBarBg: string;
}

export function getProceduralCardTheme(tier: CardTier, cardId?: TechniqueId | string): CardThemeConfig {
  const isExclusive = cardId ? (CHARACTER_EXCLUSIVE_TECHNIQUE_IDS as readonly string[]).includes(cardId) : tier === 'Paripurna';

  if (isExclusive) {
    return {
      tierName: 'Eksklusif Karakter',
      isExclusive: true,
      containerBg: 'bg-[#1C1917]', // Deep obsidian coffee
      borderColor: 'border-[#F59E0B]',
      outerBorderClass: 'border-2 border-[#D97706] ring-2 ring-[#F59E0B]/40',
      innerBorderClass: 'border border-[#F59E0B]/50',
      headerBg: 'bg-[#292524]',
      headerTextColor: 'text-[#FEF3C7]',
      badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-400',
      badgeTextColor: 'text-stone-950 font-black',
      badgeBorder: 'border-amber-300',
      artBorderColor: 'border-[#F59E0B]',
      artGlowClass: 'ring-1 ring-amber-400/30',
      descBoxBg: 'bg-[#292524]/90',
      descBoxBorder: 'border-[#78350F]',
      descTextColor: 'text-stone-200',
      effectHighlightBg: 'bg-amber-950/60 border border-amber-600/40 text-amber-200',
      statBarBg: 'bg-[#18181B]',
    };
  }

  switch (tier) {
    case 'Epik':
      return {
        tierName: 'Epik',
        isExclusive: false,
        containerBg: 'bg-[#2E1065]', // Deep Royal Violet
        borderColor: 'border-[#A855F7]',
        outerBorderClass: 'border-2 border-[#9333EA] ring-1 ring-[#C084FC]/30',
        innerBorderClass: 'border border-[#C084FC]/40',
        headerBg: 'bg-[#3B0764]',
        headerTextColor: 'text-[#F3E8FF]',
        badgeBg: 'bg-[#7E22CE]',
        badgeTextColor: 'text-purple-100 font-bold',
        badgeBorder: 'border-purple-400',
        artBorderColor: 'border-[#A855F7]',
        artGlowClass: 'ring-1 ring-purple-400/20',
        descBoxBg: 'bg-[#3B0764]/85',
        descBoxBorder: 'border-[#6B21A8]',
        descTextColor: 'text-purple-100',
        effectHighlightBg: 'bg-purple-950/60 border border-purple-500/40 text-purple-200',
        statBarBg: 'bg-[#1E1B4B]',
      };

    case 'Langka':
      return {
        tierName: 'Langka',
        isExclusive: false,
        containerBg: 'bg-[#1E293B]', // Midnight Slate Blue
        borderColor: 'border-[#38BDF8]',
        outerBorderClass: 'border-2 border-[#0284C7] ring-1 ring-[#38BDF8]/30',
        innerBorderClass: 'border border-[#38BDF8]/40',
        headerBg: 'bg-[#0F172A]',
        headerTextColor: 'text-[#E0F2FE]',
        badgeBg: 'bg-[#0369A1]',
        badgeTextColor: 'text-sky-100 font-bold',
        badgeBorder: 'border-sky-300',
        artBorderColor: 'border-[#38BDF8]',
        artGlowClass: 'ring-1 ring-sky-400/20',
        descBoxBg: 'bg-[#0F172A]/85',
        descBoxBorder: 'border-[#0369A1]',
        descTextColor: 'text-slate-200',
        effectHighlightBg: 'bg-sky-950/60 border border-sky-500/40 text-sky-200',
        statBarBg: 'bg-[#0F172A]',
      };

    case 'Biasa':
    default:
      return {
        tierName: 'Biasa',
        isExclusive: false,
        containerBg: 'bg-[#FAF6EE]', // Warm Paper Cream
        borderColor: 'border-[#8C6D53]',
        outerBorderClass: 'border-2 border-[#8C6D53]',
        innerBorderClass: 'border border-[#D4C3A3]',
        headerBg: 'bg-[#F4EBE1]',
        headerTextColor: 'text-[#3D2614]',
        badgeBg: 'bg-[#EADBCE]',
        badgeTextColor: 'text-[#5C3D24] font-bold',
        badgeBorder: 'border-[#CBB59D]',
        artBorderColor: 'border-[#8C6D53]',
        artGlowClass: '',
        descBoxBg: 'bg-[#FFFFFF]/90',
        descBoxBorder: 'border-[#D4C3A3]',
        descTextColor: 'text-[#3D2614]',
        effectHighlightBg: 'bg-[#F5EFE6] border border-[#CBB59D] text-[#5C3D24]',
        statBarBg: 'bg-[#F4EBE1]',
      };
  }
}
