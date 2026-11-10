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
  if (card.id.startsWith('FAL_') || card.id.includes('fallacy')) {
    return {
      name: 'Lorem Ipsum',
      description:
        'Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet Lorem ipsum dolor sit amet',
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

  // Responsive title font size to prevent overflow clipping
  const getStandardTitleFontSize = (str: string) => {
    if (str.length > 24) return '52px';
    if (str.length > 18) return '60px';
    return '68px';
  };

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
        {/* Zero Clipping · Pure Stroke & Shadow Effects from Figma   */}
        {/* ========================================================= */}

        {/* --- A. STANDARD TEMPLATE (Template-Kartu-Standar) --- */}
        {templateType === 'standar' && (
          <>
            {/* Joy (Middle circle) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-normal h-[130px] justify-center leading-none left-[545.5px] text-[#f0e714] text-[84px] text-center top-[873px] tracking-[-8.4px] w-[131px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p>{joy >= 0 ? `+${joy}` : joy}</p>
            </div>

            {/* Energy (Left circle) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-normal h-[130px] justify-center leading-none left-[342.5px] text-[#5170ff] text-[84px] text-center top-[873px] tracking-[-8.4px] w-[131px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p>{energy}</p>
            </div>

            {/* Stress (Right circle) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-normal h-[130px] justify-center leading-none left-[747.5px] text-[#ff3600] text-[84px] text-center top-[873px] tracking-[-8.4px] w-[131px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p>{stress >= 0 ? `+${stress}` : stress}</p>
            </div>

            {/* Progress (Bottom-Right Rosette) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-normal h-[134px] justify-center leading-none left-[917.5px] text-[#ff73fe] text-[84px] text-center top-[1277px] tracking-[-8.4px] w-[141px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p>+{progress}</p>
            </div>

            {/* Understanding (Bottom-Left Rosette) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-normal h-[134px] justify-center leading-none left-[181px] text-[#ff976a] text-[84px] text-center top-[1277px] tracking-[-8.4px] w-[142px]"
              style={{ fontFamily: "'Comfortaa', cursive, sans-serif" }}
            >
              <p>+{understanding}</p>
            </div>

            {/* Title (Centered in Notebook Header Bar above the Red Line, No Clipping) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[541px] text-[#1a1817] text-center top-[996px] w-[784px] overflow-visible"
              style={{
                fontFamily: "'Indie Flower', cursive",
                fontSize: getStandardTitleFontSize(name),
                textShadow: '2px 2px 0px rgba(0,0,0,0.37)',
                lineHeight: 1.1,
              }}
            >
              <span className="whitespace-normal px-2">{name}</span>
            </div>

            {/* Description (Topped on First Rule Line below Red Line, left: 544px, w: 772px per Figma tweak) */}
            <div
              className="-translate-x-1/2 absolute left-[544px] text-black text-center top-[1048px] tracking-[-1.2px] w-[772px] overflow-visible"
              style={{
                fontFamily: "'Indie Flower', cursive",
                fontSize: '40px',
                lineHeight: 1.15,
              }}
            >
              <p>{description}</p>
            </div>
          </>
        )}

        {/* --- B. FABIAN TEMPLATE (Template-Fabian - Side Hustle) --- */}
        {templateType === 'fabian' && (
          <>
            {/* Joy */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col h-[130px] justify-center leading-none left-[545.5px] not-italic text-[#f0e714] text-[96px] text-center top-[868px] w-[131px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p>{joy >= 0 ? `+${joy}` : joy}</p>
            </div>

            {/* Energy */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col h-[130px] justify-center leading-none left-[342.5px] not-italic text-[#5170ff] text-[96px] text-center top-[868px] w-[131px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p>{energy}</p>
            </div>

            {/* Stress */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col h-[130px] justify-center leading-none left-[747.5px] not-italic text-[#ff3600] text-[96px] text-center top-[868px] w-[131px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p>{stress >= 0 ? `+${stress}` : stress}</p>
            </div>

            {/* Progress */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col h-[130px] justify-center leading-none left-[918.5px] not-italic text-[#ff73fe] text-[96px] text-center top-[1273px] w-[125px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p>+{progress}</p>
            </div>

            {/* Understanding */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col h-[130px] justify-center leading-none left-[176.5px] not-italic text-[#ff976a] text-[96px] text-center top-[1273px] w-[125px]"
              style={{ fontFamily: "'Jockey One', sans-serif" }}
            >
              <p>+{understanding}</p>
            </div>

            {/* Title */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[545px] not-italic text-[#ff5a23] text-[96px] text-center top-[1009px] w-[784px] overflow-visible"
              style={{
                fontFamily: "'Jockey One', sans-serif",
                textShadow: '4px 2px 0px rgba(0,0,0,0.37)',
                lineHeight: 1.1,
              }}
            >
              <span>{name}</span>
            </div>

            {/* Description (Topped at top-[1055px], warm orange) */}
            <div
              className="-translate-x-1/2 absolute left-[541.5px] not-italic text-[#e96033] text-[36px] text-center top-[1055px] w-[785px] overflow-visible"
              style={{
                fontFamily: "'Jockey One', sans-serif",
                lineHeight: 1.18,
                textShadow: '1px 1px 0px rgba(0,0,0,0.15)',
              }}
            >
              <p>{description}</p>
            </div>
          </>
        )}

        {/* --- C. RENDRA TEMPLATE (Template-Rendra - The Devil Himself) --- */}
        {templateType === 'rendra' && (
          <>
            {/* Center Demon Orb (Deep Black with Bright Red Stroke & Dual Shadow) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[543.5px] not-italic text-[256px] text-center top-[893.5px] w-[225px] overflow-visible"
              style={{
                fontFamily: "'New Rocker', cursive",
                color: '#000000',
                WebkitTextStroke: '6px #ff0000',
                paintOrder: 'stroke fill',
                textShadow: '9px 4px 0px rgba(255,0,0,0.45), -9px 4px 0px rgba(0,0,0,0.8)',
                lineHeight: 1,
              }}
            >
              <span>{energy}</span>
            </div>

            {/* Title (Black with Red Outline Stroke & Shadow, Clean Unclipped) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[543px] not-italic text-[92px] text-center top-[1040px] w-[760px] overflow-visible"
              style={{
                fontFamily: "'New Rocker', cursive",
                color: '#000000',
                WebkitTextStroke: '2.5px #ff0000',
                paintOrder: 'stroke fill',
                textShadow: '6px 1px 0px rgba(0,0,0,0.25)',
                lineHeight: 1.1,
              }}
            >
              <span>{name}</span>
            </div>

            {/* Description / Quote (Topped cleanly on Parchment Lines) */}
            <div
              className="-translate-x-1/2 absolute left-[543px] not-italic text-[36px] text-stone-900 text-center top-[1112px] w-[760px] overflow-visible"
              style={{
                fontFamily: "'New Rocker', cursive",
                lineHeight: 1.18,
                textShadow: '4px 1px 0px rgba(0,0,0,0.2)',
              }}
            >
              <p>{description}</p>
            </div>
          </>
        )}

        {/* --- D. BHUMI TEMPLATE (Template-Bhumi - Adapt) --- */}
        {templateType === 'bhumi' && (
          <>
            {/* Center Emerald Gem (Lime Green with Dark Forest Green Stroke) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[536.5px] not-italic text-[#6bd12f] text-[256px] text-center top-[940px] w-[225px] overflow-visible"
              style={{
                fontFamily: "'Mrs Saint Delafield', cursive",
                WebkitTextStroke: '4px #084708',
                paintOrder: 'stroke fill',
                textShadow: '8px 4px 0px rgba(8,71,8,0.56)',
                lineHeight: 1,
              }}
            >
              <span>{energy}</span>
            </div>

            {/* Quote ("Membumilah." with Dark Forest Green Stroke & Shadow) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[544px] not-italic text-[#6bd12f] text-[96px] text-center top-[1136.5px] w-[760px] overflow-visible"
              style={{
                fontFamily: "'Niconne', cursive",
                WebkitTextStroke: '2.5px #084708',
                paintOrder: 'stroke fill',
                textShadow: '2px 3px 0px rgba(8,71,8,0.56)',
                lineHeight: 1.1,
              }}
            >
              <span>{description || 'Membumilah.'}</span>
            </div>
          </>
        )}

        {/* --- E. MAHIKA TEMPLATE (Template-Mahika - Revival) --- */}
        {templateType === 'mahika' && (
          <>
            {/* Center Medical Orb (White/Cyan with Deep Navy Stroke) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[543.5px] not-italic text-[#e6fbfe] text-[256px] text-center top-[884px] w-[225px] overflow-visible"
              style={{
                fontFamily: "'Ephesis', cursive",
                WebkitTextStroke: '4px #0d3862',
                paintOrder: 'stroke fill',
                textShadow: '6px 1px 0px rgba(0,0,0,0.25)',
                lineHeight: 1,
              }}
            >
              <span>{energy}</span>
            </div>

            {/* Title ("Revival" with Deep Navy Stroke) */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[544px] not-italic text-[#e6fbfe] text-[128px] text-center top-[1145px] w-[760px] overflow-visible"
              style={{
                fontFamily: "'Ephesis', cursive",
                WebkitTextStroke: '3.5px #0d3862',
                paintOrder: 'stroke fill',
                textShadow: '6px 1px 0px rgba(0,0,0,0.25)',
                lineHeight: 1.1,
              }}
            >
              <span>{name || 'Revival'}</span>
            </div>
          </>
        )}

        {/* --- F. LOGICAL FALLACY TEMPLATE (Template-Logical-Fallacy) --- */}
        {templateType === 'logical_fallacy' && (
          <>
            {/* Title */}
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[548px] not-italic text-[96px] text-black text-center top-[900px] w-[750px] overflow-visible"
              style={{
                fontFamily: "'Jolly Lodger', cursive",
                textShadow: '4px 2px 0px rgba(0,0,0,0.37)',
                lineHeight: 1.1,
              }}
            >
              <span>{name}</span>
            </div>

            {/* Description (Topped at top-[960px]) */}
            <div
              className="-translate-x-1/2 absolute left-[548px] not-italic text-[40px] text-black text-center top-[960px] w-[750px] overflow-visible"
              style={{
                fontFamily: "'Jolly Lodger', cursive",
                lineHeight: 1.12,
                textShadow: '4px 4px 0px rgba(0,0,0,0.24)',
              }}
            >
              <p>{description}</p>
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
