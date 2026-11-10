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

export function getDefaultFigmaCardCopy(card: TechniqueData): { name: string; description: string } {
  if (card.id === 'TEK_23') {
    return {
      name: 'Side Hustle',
      description: 'Refreshing produktif ngerjain proyek sampingan yang asyik buat balikin mood.',
    };
  }
  if (card.id === 'TEK_38') {
    return {
      name: 'The Devil Himself',
      description: 'The Star, the Sun, the Moon, it is I, who conquer The World.',
    };
  }
  if (card.id === 'TEK_36') {
    return {
      name: 'Adapt',
      description: 'Membumilah.',
    };
  }
  if (card.id === 'TEK_37') {
    return {
      name: 'Revival',
      description: 'Revival',
    };
  }
  return {
    name: card.name.replace(/\s*\([^)]*\)/g, '').trim(),
    description: card.description,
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
  const defaultCopy = getDefaultFigmaCardCopy(card);

  // Dynamic values
  const energy = tweakedStats?.energy !== undefined ? tweakedStats.energy : card.energy;
  const joy = tweakedStats?.joy !== undefined ? tweakedStats.joy : card.joy;
  const stress = tweakedStats?.stress !== undefined ? tweakedStats.stress : card.stress;
  const understanding = tweakedStats?.understanding !== undefined ? tweakedStats.understanding : card.understanding;
  const progress = tweakedStats?.progress !== undefined ? tweakedStats.progress : card.progress;
  const name = tweakedStats?.name !== undefined ? tweakedStats.name : defaultCopy.name;
  const description = tweakedStats?.description !== undefined ? tweakedStats.description : defaultCopy.description;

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
        className="relative bg-transparent overflow-hidden"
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
        {/* Exact Bleed and Dimensions from Figma Desktop Node Spec   */}
        {/* ========================================================= */}
        {templateType === 'standar' && (
          <div className="absolute left-0 top-0 w-[1089px] h-[1457px] pointer-events-none">
            <img src={frameSrc} alt="Card Frame" className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'fabian' && (
          <div className="absolute left-[-64px] top-[-87px] w-[1216px] h-[1629px] pointer-events-none">
            <img src={frameSrc} alt="Card Frame" className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'rendra' && (
          <div className="absolute left-[-49px] top-[-38px] w-[1185px] h-[1588px] pointer-events-none">
            <img src={frameSrc} alt="Card Frame" className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'bhumi' && (
          <div className="absolute left-[-37px] top-[-28px] w-[1162px] h-[1556px] pointer-events-none">
            <img src={frameSrc} alt="Card Frame" className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'mahika' && (
          <div className="absolute left-[-41px] top-[-55px] w-[1169px] h-[1566px] pointer-events-none">
            <img src={frameSrc} alt="Card Frame" className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}
        {templateType === 'logical_fallacy' && (
          <div className="absolute left-0 top-0 w-[1088px] h-[1451px] pointer-events-none">
            <img src={frameSrc} alt="Card Frame" className="w-full h-full object-cover pointer-events-none" draggable={false} />
          </div>
        )}

        {/* ========================================================= */}
        {/* 3. DYNAMIC TEXT & STAT NUMBERS PER TEMPLATE               */}
        {/* ========================================================= */}

        {/* --- A. STANDARD TEMPLATE (Template-Kartu-Standar) --- */}
        {templateType === 'standar' && (
          <>
            {/* Joy */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[130px] justify-center leading-[0] left-[545.5px] text-[#f0e714] text-[84px] text-center top-[873px] tracking-[-8.4px] w-[131px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p className="leading-[1.08]">{joy >= 0 ? `+${joy}` : joy}</p>
            </div>

            {/* Energy */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[130px] justify-center leading-[0] left-[342.5px] text-[#5170ff] text-[84px] text-center top-[873px] tracking-[-8.4px] w-[131px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p className="leading-[1.08]">{energy}</p>
            </div>

            {/* Stress */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[130px] justify-center leading-[0] left-[747.5px] text-[#ff3600] text-[84px] text-center top-[873px] tracking-[-8.4px] w-[131px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p className="leading-[1.08]">{stress >= 0 ? `+${stress}` : stress}</p>
            </div>

            {/* Progress (Bottom-Right Rosette) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[134px] justify-center leading-[0] left-[917.5px] text-[#ff73fe] text-[84px] text-center top-[1277px] tracking-[-8.4px] w-[141px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p className="leading-[1.08]">+{progress}</p>
            </div>

            {/* Understanding (Bottom-Left Rosette) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col font-normal h-[134px] justify-center leading-[0] left-[181px] text-[#ff976a] text-[84px] text-center top-[1277px] tracking-[-8.4px] w-[142px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p className="leading-[1.08]">+{understanding}</p>
            </div>

            {/* Title (Handwritten Indie Flower) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[50px] justify-center leading-[0] left-[541px] not-italic text-[#1a1817] text-[72px] text-center top-[1018px] w-[784px]"
              style={{
                fontFamily: "'Indie Flower', cursive",
                textShadow: '2px 2px 0px rgba(0,0,0,0.37)',
              }}
            >
              <p className="leading-[normal] truncate">{name}</p>
            </div>

            {/* Description (TOP-ALIGNED at top-[1043px], matching Figma notebook lines) */}
            <p
              className="-translate-x-1/2 [word-break:break-word] absolute h-[289px] leading-[1.08] left-[537.5px] not-italic text-[40px] text-black text-center top-[1043px] tracking-[-1.2px] w-[785px] overflow-hidden"
              style={{ fontFamily: "'Indie Flower', cursive" }}
            >
              {description}
            </p>
          </>
        )}

        {/* --- B. FABIAN TEMPLATE (Template-Fabian - Side Hustle) --- */}
        {templateType === 'fabian' && (
          <>
            {/* Joy */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[130px] justify-center leading-[0] left-[545.5px] not-italic text-[#f0e714] text-[96px] text-center top-[868px] w-[131px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p className="leading-[1.08]">{joy >= 0 ? `+${joy}` : joy}</p>
            </div>

            {/* Energy */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[130px] justify-center leading-[0] left-[342.5px] not-italic text-[#5170ff] text-[96px] text-center top-[868px] w-[131px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p className="leading-[1.08]">{energy}</p>
            </div>

            {/* Stress */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[130px] justify-center leading-[0] left-[747.5px] not-italic text-[#ff3600] text-[96px] text-center top-[868px] w-[131px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p className="leading-[1.08]">{stress >= 0 ? `+${stress}` : stress}</p>
            </div>

            {/* Progress */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[130px] justify-center leading-[0] left-[918.5px] not-italic text-[#ff73fe] text-[96px] text-center top-[1273px] w-[125px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p className="leading-[1.08]">+{progress}</p>
            </div>

            {/* Understanding */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[130px] justify-center leading-[0] left-[176.5px] not-italic text-[#ff976a] text-[96px] text-center top-[1273px] w-[125px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p className="leading-[1.08]">+{understanding}</p>
            </div>

            {/* Title */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[64px] justify-center leading-[0] left-[545px] not-italic text-[#ff5a23] text-[96px] text-center top-[1009px] w-[784px]"
              style={{
                fontFamily: "'Jockey One', sans-serif",
                textShadow: '4px 2px 0px rgba(0,0,0,0.37)',
              }}
            >
              <p className="leading-[normal] truncate">{name}</p>
            </div>

            {/* Description (Topped at top-[1049px]) */}
            <p
              className="-translate-x-1/2 [word-break:break-word] absolute h-[289px] leading-[1.1] left-[541.5px] not-italic text-[#e96033] text-[36px] text-center top-[1049px] w-[785px] overflow-hidden"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              {description}
            </p>
          </>
        )}

        {/* --- C. RENDRA TEMPLATE (Template-Rendra - The Devil Himself) --- */}
        {templateType === 'rendra' && (
          <>
            {/* Center Demon Orb */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[257px] justify-center leading-[0] left-[543.5px] not-italic text-[256px] text-black text-center top-[893.5px] w-[225px]"
              style={{
                fontFamily: "'New Rocker', cursive",
                textShadow: '9px 4px 0px rgba(255,0,0,0.2), -9px 4px 0px rgba(0,0,0,0.5)',
              }}
            >
              <p className="leading-[1.08]">{energy}</p>
            </div>

            {/* Title */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[68px] justify-center leading-[0] left-[543px] not-italic text-[96px] text-black text-center top-[1049px] w-[760px]"
              style={{
                fontFamily: "'New Rocker', cursive",
                textShadow: '6px 1px 0px rgba(0,0,0,0.18)',
              }}
            >
              <p className="leading-[1.08] truncate">{name}</p>
            </div>

            {/* Description / Quote */}
            <p
              className="-translate-x-1/2 [word-break:break-word] absolute h-[240px] leading-[1.17] left-[543px] not-italic text-[36px] text-black text-center top-[1106px] w-[760px] overflow-hidden"
              style={{
                fontFamily: "'New Rocker', cursive",
                textShadow: '6px 1px 0px rgba(0,0,0,0.18)',
              }}
            >
              {description}
            </p>
          </>
        )}

        {/* --- D. BHUMI TEMPLATE (Template-Bhumi - Adapt) --- */}
        {templateType === 'bhumi' && (
          <>
            {/* Center Emerald Gem */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[99px] justify-center leading-[0] left-[536.5px] not-italic text-[#6bd12f] text-[256px] text-center top-[944.5px] w-[225px]"
              style={{
                fontFamily: "'Mrs Saint Delafield', cursive",
                textShadow: '8px 4px 0px rgba(8,71,8,0.56)',
              }}
            >
              <p className="leading-none">{energy}</p>
            </div>

            {/* Quote ("Membumilah.") */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[311px] justify-center leading-[0] left-[544px] not-italic text-[#6bd12f] text-[96px] text-center top-[1136.5px] w-[760px]"
              style={{
                fontFamily: "'Niconne', cursive",
                textShadow: '2px 3px 0px rgba(8,71,8,0.56)',
              }}
            >
              <p className="leading-none">{description || 'Membumilah.'}</p>
            </div>
          </>
        )}

        {/* --- E. MAHIKA TEMPLATE (Template-Mahika - Revival) --- */}
        {templateType === 'mahika' && (
          <>
            {/* Center Medical Orb */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[166px] justify-center leading-[0] left-[543.5px] not-italic text-[#e6fbfe] text-[256px] text-center top-[884px] w-[225px]"
              style={{
                fontFamily: "'Ephesis', cursive",
                textShadow: '6px 1px 0px rgba(0,0,0,0.18)',
              }}
            >
              <p className="leading-[1.17]">{energy}</p>
            </div>

            {/* Title ("Revival") */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[338px] justify-center leading-[0] left-[544px] not-italic text-[#e6fbfe] text-[128px] text-center top-[1145px] w-[760px]"
              style={{
                fontFamily: "'Ephesis', cursive",
                textShadow: '6px 1px 0px rgba(0,0,0,0.18)',
              }}
            >
              <p className="leading-[1.17] truncate">{name || 'Revival'}</p>
            </div>
          </>
        )}

        {/* --- F. LOGICAL FALLACY TEMPLATE (Template-Logical-Fallacy) --- */}
        {templateType === 'logical_fallacy' && (
          <>
            {/* Title */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col h-[75px] justify-center leading-[0] left-[548px] not-italic text-[96px] text-black text-center top-[909.5px] w-[750px]"
              style={{
                fontFamily: "'Jolly Lodger', cursive",
                textShadow: '4px 2px 0px rgba(0,0,0,0.37)',
              }}
            >
              <p className="leading-[normal] truncate">{name}</p>
            </div>

            {/* Description (Topped at top-[953px]) */}
            <p
              className="-translate-x-1/2 [word-break:break-word] absolute h-[329px] leading-[1.08] left-[548px] not-italic text-[40px] text-black text-center top-[953px] w-[750px] overflow-hidden"
              style={{
                fontFamily: "'Jolly Lodger', cursive",
                textShadow: '4px 4px 0px rgba(0,0,0,0.24)',
              }}
            >
              {description}
            </p>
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
