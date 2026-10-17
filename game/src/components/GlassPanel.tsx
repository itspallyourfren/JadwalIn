import React, { useId } from 'react';

export type GlassShape =
  | 'rect'
  | 'cutTR'
  | 'cutBL'
  | 'cutBoth'
  | 'parallelogram'
  | 'chevron'
  | 'hexagon'
  | 'diamond'
  | 'shard';

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: GlassShape;
  tone?: 'glass' | 'glass-strong' | 'glass-accent' | 'glass-primary';
  children?: React.ReactNode;
  innerClassName?: string;
  shadowOffset?: string;
  strokeColor?: string;
}

export const SHAPE_POINTS: Record<GlassShape, string> = {
  rect: '0,0 100,0 100,100 0,100',
  cutTR: '0,0 98,0 100,3.2 100,100 0,100',
  cutBL: '0,0 100,0 100,100 2,100 0,96.8',
  cutBoth: '0,0 98,0 100,3.2 100,100 2,100 0,96.8',
  parallelogram: '6,0 100,0 94,100 0,100',
  chevron: '0,0 90,0 100,50 90,100 0,100 6,50',
  hexagon: '25,0 75,0 100,50 75,100 25,100 0,50',
  diamond: '50,0 100,50 50,100 0,50',
  shard: '10,0 100,8 88,100 0,78',
};

export function shapeToClipPath(shape: GlassShape): string {
  const points = SHAPE_POINTS[shape];
  const polyStr = points
    .trim()
    .split(/\s+/)
    .map((coord) => {
      const [x, y] = coord.split(',');
      return `${x}% ${y}%`;
    })
    .join(', ');
  return `polygon(${polyStr})`;
}

export function GlassPanel({
  shape = 'cutBoth',
  tone = 'glass',
  className = '',
  innerClassName = '',
  shadowOffset = 'translate-y-2',
  strokeColor,
  children,
  ...rest
}: GlassPanelProps) {
  const uniqueId = useId().replace(/:/g, '');
  const gradId = `glass-edge-${uniqueId}`;
  const points = SHAPE_POINTS[shape];
  const clipPath = shapeToClipPath(shape);

  return (
    <div className={`relative ${className}`} {...rest}>
      {/* Sibling Shadow Layer: soft blue-abyss shadow */}
      <div
        className={`absolute inset-0 ${shadowOffset} bg-[var(--color-blue-abyss)]/20 blur-md -z-10 pointer-events-none`}
        style={{ clipPath }}
      />

      {/* Glass Body with Backdrop Filter (Clipped to Polygon) */}
      <div
        className={`absolute inset-0 ${tone} pointer-events-none`}
        style={{ clipPath }}
      />

      {/* Content Layer (allows tooltips/popovers without clipping) */}
      <div className={`relative w-full h-full z-10 ${innerClassName}`}>
        {children}
      </div>

      {/* Crisp Crystal Edge SVG Overlay */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full pointer-events-none z-20 overflow-visible"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            {tone === 'glass-primary' ? (
              <>
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.95)" />
                <stop offset="50%" stopColor="rgba(56, 189, 248, 0.85)" />
                <stop offset="100%" stopColor="rgba(90, 168, 255, 0.9)" />
              </>
            ) : tone === 'glass-accent' ? (
              <>
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)" />
                <stop offset="50%" stopColor="rgba(255, 210, 63, 0.7)" />
                <stop offset="100%" stopColor="rgba(255, 122, 26, 0.85)" />
              </>
            ) : (
              <>
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.75)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.25)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.55)" />
              </>
            )}
          </linearGradient>
        </defs>
        <polygon
          points={points}
          fill="none"
          stroke={strokeColor || `url(#${gradId})`}
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
