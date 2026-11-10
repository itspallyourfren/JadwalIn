// src/prototype/card_lab/FigmaCardView.tsx - 1:1 Pixel-Perfect Modular Card from Figma Templates
import React from 'react';
import type { TechniqueData } from '../../data/types';
import { resolveCardTemplateAndArt } from './figmaCardResolver';

export interface FigmaCardViewProps {
  card: TechniqueData;
  width?: number;
  isPlayable?: boolean;
  isPlayed?: boolean;
  isHovered?: boolean;
  disabledReason?: string | null;
  tweakedStats?: {
    energy?: number;
    progress?: number;
    understanding?: number;
    joy?: number;
    stress?: number;
    name?: string;
    description?: string;
  };
}

export const FigmaCardView: React.FC<FigmaCardViewProps> = ({
  card,
  width = 300,
  isPlayable = true,
  isPlayed = false,
  isHovered = false,
  disabledReason,
  tweakedStats,
}) => {
  const { templateType, frameSrc, illustrationSrc } = resolveCardTemplateAndArt(card.id);

  // Dynamic values
  const energy = tweakedStats?.energy !== undefined ? tweakedStats.energy : card.energy;
  const joy = tweakedStats?.joy !== undefined ? tweakedStats.joy : card.joy;
  const stress = tweakedStats?.stress !== undefined ? tweakedStats.stress : card.stress;
  const understanding = tweakedStats?.understanding !== undefined ? tweakedStats.understanding : card.understanding;
  const progress = tweakedStats?.progress !== undefined ? tweakedStats.progress : card.progress;
  const name = tweakedStats?.name !== undefined ? tweakedStats.name : card.name;
  const description = tweakedStats?.description !== undefined ? tweakedStats.description : card.description;

  // Scale calculation from Figma base size (1088 x 1456)
  const baseWidth = 1088;
  const baseHeight = 1456;
  const scale = width / baseWidth;
  const height = width * (baseHeight / baseWidth);

  return (
    <div
      style={{ width, height }}
      className={`relative select-none overflow-hidden rounded-2xl transition-all duration-200 ${
        isPlayed
          ? 'ring-4 ring-amber-400 shadow-2xl scale-[1.03]'
          : isHovered
          ? 'shadow-2xl -translate-y-2 scale-[1.02]'
          : isPlayable
          ? 'shadow-xl'
          : 'opacity-70 grayscale-[25%]'
      }`}
    >
      {/* 1088x1456 GPU-Scaled Master Canvas */}
      <div
        style={{
          width: baseWidth,
          height: baseHeight,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="relative bg-transparent"
      >
        {/* ========================================================= */}
        {/* 1. AUTO-SLOTTED CARD ILLUSTRATION (Underneath the Frame) */}
        {/* ========================================================= */}
        {templateType === 'standar' && (
          <div className="absolute left-[145px] top-[127px] w-[811px] h-[811px] rounded-[32px] overflow-hidden bg-stone-900">
            <img src={illustrationSrc} alt={name} className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'fabian' && (
          <div className="absolute left-[136px] top-[93px] w-[811px] h-[811px] rounded-[32px] overflow-hidden bg-stone-900">
            <img src={illustrationSrc} alt={name} className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'rendra' && (
          <div className="absolute left-[138px] top-[133px] w-[811px] h-[811px] rounded-[32px] overflow-hidden bg-stone-900">
            <img src={illustrationSrc} alt={name} className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'bhumi' && (
          <div className="absolute left-[138px] top-[134px] w-[811px] h-[811px] rounded-[32px] overflow-hidden bg-stone-900">
            <img src={illustrationSrc} alt={name} className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'mahika' && (
          <div className="absolute left-[138px] top-[137px] w-[811px] h-[811px] rounded-[32px] overflow-hidden bg-stone-900">
            <img src={illustrationSrc} alt={name} className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'logical_fallacy' && (
          <div className="absolute left-[139px] top-[99px] w-[811px] h-[811px] rounded-[32px] overflow-hidden bg-stone-900">
            <img src={illustrationSrc} alt={name} className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}

        {/* ========================================================= */}
        {/* 2. THE HIGH-RESOLUTION FIGMA FRAME TEMPLATE COVER         */}
        {/* ========================================================= */}
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <img src={frameSrc} alt="Card Frame" className="w-full h-full object-contain pointer-events-none" draggable={false} />
        </div>

        {/* ========================================================= */}
        {/* 3. DYNAMIC TEXT & STAT NUMBERS PER TEMPLATE               */}
        {/* ========================================================= */}

        {/* --- A. STANDARD TEMPLATE --- */}
        {templateType === 'standar' && (
          <>
            {/* Energy (Blue) */}
            <div className="absolute left-[277px] top-[808px] w-[131px] h-[130px] flex items-center justify-center font-['Comfortaa'] font-bold text-[#5170FF] text-[84px] tracking-[-8px]">
              <span className="tabular-nums">{energy}</span>
            </div>

            {/* Joy (Yellow) */}
            <div className="absolute left-[480px] top-[808px] w-[131px] h-[130px] flex items-center justify-center font-['Comfortaa'] font-bold text-[#F0E714] text-[84px] tracking-[-8px]">
              <span className="tabular-nums">{joy >= 0 ? `+${joy}` : joy}</span>
            </div>

            {/* Stress (Red) */}
            <div className="absolute left-[682px] top-[808px] w-[131px] h-[130px] flex items-center justify-center font-['Comfortaa'] font-bold text-[#FF3600] text-[84px] tracking-[-8px]">
              <span className="tabular-nums">{stress >= 0 ? `+${stress}` : stress}</span>
            </div>

            {/* Understanding (Bottom-Left Rosette) */}
            <div className="absolute left-[110px] top-[1210px] w-[142px] h-[134px] flex items-center justify-center font-['Comfortaa'] font-bold text-[#FF976A] text-[84px] tracking-[-8px]">
              <span className="tabular-nums">+{understanding}</span>
            </div>

            {/* Progress (Bottom-Right Rosette) */}
            <div className="absolute left-[847px] top-[1210px] w-[141px] h-[134px] flex items-center justify-center font-['Comfortaa'] font-bold text-[#FF73FE] text-[84px] tracking-[-8px]">
              <span className="tabular-nums">+{progress}</span>
            </div>

            {/* Title (Handwritten Indie Flower) */}
            <div className="absolute left-[149px] top-[980px] w-[784px] h-[64px] flex items-center justify-center font-['Indie_Flower'] text-[#1A1817] text-[72px] text-center" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.37)' }}>
              <span className="truncate">{name}</span>
            </div>

            {/* Description (Notebook handwriting) */}
            <div className="absolute left-[145px] top-[1048px] w-[785px] h-[280px] flex items-center justify-center text-center font-['Indie_Flower'] text-[38px] text-stone-900 leading-[1.18] px-6">
              <p className="line-clamp-4 italic">"{description}"</p>
            </div>
          </>
        )}

        {/* --- B. FABIAN TEMPLATE (Side Hustle) --- */}
        {templateType === 'fabian' && (
          <>
            {/* Energy */}
            <div className="absolute left-[277px] top-[803px] w-[131px] h-[130px] flex items-center justify-center font-['Jockey_One'] text-[#5170FF] text-[96px]">
              <span className="tabular-nums">{energy}</span>
            </div>
            {/* Joy */}
            <div className="absolute left-[480px] top-[803px] w-[131px] h-[130px] flex items-center justify-center font-['Jockey_One'] text-[#F0E714] text-[96px]">
              <span className="tabular-nums">{joy >= 0 ? `+${joy}` : joy}</span>
            </div>
            {/* Stress */}
            <div className="absolute left-[682px] top-[803px] w-[131px] h-[130px] flex items-center justify-center font-['Jockey_One'] text-[#FF3600] text-[96px]">
              <span className="tabular-nums">{stress >= 0 ? `+${stress}` : stress}</span>
            </div>
            {/* Understanding */}
            <div className="absolute left-[114px] top-[1208px] w-[125px] h-[130px] flex items-center justify-center font-['Jockey_One'] text-[#FF976A] text-[96px]">
              <span className="tabular-nums">+{understanding}</span>
            </div>
            {/* Progress */}
            <div className="absolute left-[856px] top-[1208px] w-[125px] h-[130px] flex items-center justify-center font-['Jockey_One'] text-[#FF73FE] text-[96px]">
              <span className="tabular-nums">+{progress}</span>
            </div>
            {/* Title */}
            <div className="absolute left-[153px] top-[977px] w-[784px] h-[64px] flex items-center justify-center font-['Jockey_One'] text-[#FF5A23] text-[96px] text-center" style={{ textShadow: '4px 2px 0px rgba(0,0,0,0.37)' }}>
              <span className="truncate">{name}</span>
            </div>
            {/* Description */}
            <div className="absolute left-[149px] top-[1049px] w-[785px] h-[289px] flex items-center justify-center text-center font-['Jockey_One'] text-[#E96033] text-[36px] leading-[1.2] px-6">
              <p className="line-clamp-4">"{description}"</p>
            </div>
          </>
        )}

        {/* --- C. RENDRA TEMPLATE (The Devil Himself) --- */}
        {templateType === 'rendra' && (
          <>
            {/* Center Demon Orb */}
            <div className="absolute left-[431px] top-[765px] w-[225px] h-[257px] flex items-center justify-center font-['New_Rocker'] text-[240px] text-black" style={{ textShadow: '9px 4px 0px rgba(255,0,0,0.3), -9px 4px 0px rgba(0,0,0,0.6)' }}>
              <span className="tabular-nums">{energy}</span>
            </div>
            {/* Title */}
            <div className="absolute left-[163px] top-[1015px] w-[760px] h-[68px] flex items-center justify-center font-['New_Rocker'] text-[92px] text-black text-center" style={{ textShadow: '6px 1px 0px rgba(0,0,0,0.2)' }}>
              <span className="truncate">{name}</span>
            </div>
            {/* Description */}
            <div className="absolute left-[163px] top-[1106px] w-[760px] h-[240px] flex items-center justify-center text-center font-['New_Rocker'] text-[34px] text-stone-900 leading-[1.2] px-6" style={{ textShadow: '4px 1px 0px rgba(0,0,0,0.15)' }}>
              <p className="line-clamp-4">"{description}"</p>
            </div>
          </>
        )}

        {/* --- D. BHUMI TEMPLATE (Adapt) --- */}
        {templateType === 'bhumi' && (
          <>
            {/* Center Emerald Gem */}
            <div className="absolute left-[424px] top-[865px] w-[225px] h-[160px] flex items-center justify-center font-['Mrs_Saint_Delafield'] text-[240px] text-[#6BD12F]" style={{ textShadow: '8px 4px 0px rgba(8,71,8,0.56)' }}>
              <span className="tabular-nums">{energy}</span>
            </div>
            {/* Description / Quotes */}
            <div className="absolute left-[164px] top-[981px] w-[760px] h-[311px] flex items-center justify-center text-center font-['Niconne'] text-[84px] text-[#6BD12F] leading-snug px-6" style={{ textShadow: '2px 3px 0px rgba(8,71,8,0.56)' }}>
              <p className="line-clamp-3">"{description}"</p>
            </div>
          </>
        )}

        {/* --- E. MAHIKA TEMPLATE (Revival) --- */}
        {templateType === 'mahika' && (
          <>
            {/* Center Medical Orb */}
            <div className="absolute left-[431px] top-[801px] w-[225px] h-[166px] flex items-center justify-center font-['Ephesis'] text-[240px] text-[#E6FBFE]" style={{ textShadow: '6px 1px 0px rgba(0,0,0,0.3)' }}>
              <span className="tabular-nums">{energy}</span>
            </div>
            {/* Title / Description */}
            <div className="absolute left-[164px] top-[976px] w-[760px] h-[338px] flex items-center justify-center text-center font-['Ephesis'] text-[120px] text-[#E6FBFE] leading-tight px-6" style={{ textShadow: '6px 1px 0px rgba(0,0,0,0.3)' }}>
              <p className="line-clamp-2">{name}</p>
            </div>
          </>
        )}

        {/* --- F. LOGICAL FALLACY TEMPLATE --- */}
        {templateType === 'logical_fallacy' && (
          <>
            {/* Title */}
            <div className="absolute left-[173px] top-[872px] w-[750px] h-[75px] flex items-center justify-center font-['Jolly_Lodger'] text-black text-[96px] text-center" style={{ textShadow: '4px 2px 0px rgba(0,0,0,0.37)' }}>
              <span className="truncate">{name}</span>
            </div>
            {/* Description */}
            <div className="absolute left-[173px] top-[953px] w-[750px] h-[329px] flex items-center justify-center text-center font-['Jolly_Lodger'] text-[40px] text-stone-900 leading-[1.1] px-6" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.2)' }}>
              <p className="line-clamp-5">"{description}"</p>
            </div>
          </>
        )}
      </div>

      {/* Disabled Scrim Overlay if not playable */}
      {!isPlayable && !isPlayed && (
        <div className="absolute inset-0 bg-stone-950/85 rounded-2xl flex flex-col items-center justify-center p-3 text-center pointer-events-none z-30">
          <span className="text-xs font-black text-rose-300 leading-tight px-3 py-1 bg-black/90 border border-rose-500/40 rounded-lg shadow-md">
            {disabledReason ?? 'Energi Tidak Cukup'}
          </span>
        </div>
      )}
    </div>
  );
};
