import { motion, useReducedMotion } from 'framer-motion';
import { GlassShape, SHAPE_POINTS, shapeToClipPath } from './GlassPanel';

interface FloatingCrystalConfig {
  id: number;
  shape: GlassShape;
  left: string;
  top: string;
  width: number;
  height: number;
  baseRotate: number;
  duration: number;
  delay: number;
  yDelta: number;
  rotDelta: number;
  parallaxFactor: number;
}

// 4 subtle crystals placed strictly at far edges/corners to keep main desk/viewing area clear
const SEEDED_CRYSTALS: FloatingCrystalConfig[] = [
  {
    id: 1,
    shape: 'hexagon',
    left: '2%',
    top: '5%',
    width: 110,
    height: 95,
    baseRotate: -15,
    duration: 8.5,
    delay: 0,
    yDelta: 8,
    rotDelta: 4,
    parallaxFactor: 0.02,
  },
  {
    id: 2,
    shape: 'cutTR',
    left: '88%',
    top: '6%',
    width: 120,
    height: 90,
    baseRotate: 18,
    duration: 9.0,
    delay: 1.5,
    yDelta: 9,
    rotDelta: -4,
    parallaxFactor: 0.025,
  },
  {
    id: 3,
    shape: 'cutBoth',
    left: '2%',
    top: '84%',
    width: 95,
    height: 80,
    baseRotate: -8,
    duration: 7.5,
    delay: 0.8,
    yDelta: 7,
    rotDelta: 3,
    parallaxFactor: 0.03,
  },
  {
    id: 4,
    shape: 'diamond',
    left: '90%',
    top: '82%',
    width: 85,
    height: 95,
    baseRotate: 25,
    duration: 8.0,
    delay: 2.1,
    yDelta: 8,
    rotDelta: -5,
    parallaxFactor: 0.03,
  },
];

export interface CrystalBackdropProps {
  src?: string;
  srcClassName?: string;
  mousePosition?: { x: number; y: number };
  children?: React.ReactNode;
}

export function CrystalBackdrop({
  src,
  srcClassName = '',
  mousePosition,
  children,
}: CrystalBackdropProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = mousePosition?.x ?? 0;
  const mouseY = mousePosition?.y ?? 0;

  return (
    <div className="absolute inset-0 -z-0 pointer-events-none overflow-hidden select-none">
      {/* Lapisan 1: Art Latar */}
      {src && (
        <img
          src={src}
          alt=""
          className={`absolute inset-0 w-full h-full object-cover ${srcClassName}`}
          loading="eager"
        />
      )}

      {/* Lapisan 2: Color grading biru kristal jernih (menjaga kehangatan art latar) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, rgba(11, 44, 120, 0.35) 0%, rgba(31, 95, 255, 0.15) 50%, rgba(6, 22, 56, 0.45) 100%)',
        }}
      />

      {/* Lapisan 3: Blob cahaya tergradasi halus (Biru-langit, Oranye-kuning, Biru-core) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Blob Biru-langit top-left */}
        <div
          className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(144, 194, 255, 0.22) 0%, rgba(144, 194, 255, 0) 70%)',
          }}
        />
        {/* Blob Oranye-kuning bottom-right */}
        <div
          className="absolute -bottom-[15%] -right-[10%] w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255, 179, 71, 0.20) 0%, rgba(255, 179, 71, 0) 70%)',
          }}
        />
        {/* Blob Biru-core tengah-kanan */}
        <div
          className="absolute top-[35%] right-[20%] w-[450px] h-[450px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(31, 95, 255, 0.16) 0%, rgba(31, 95, 255, 0) 70%)',
          }}
        />
      </div>

      {/* Lapisan 4: 4 Kristal Geometris Sudut Melayang (Halus & Transparan) */}
      <div className="absolute inset-0">
        {SEEDED_CRYSTALS.map((crystal) => {
          const points = SHAPE_POINTS[crystal.shape];
          const clipPath = shapeToClipPath(crystal.shape);
          const pxOffset = mouseX * crystal.parallaxFactor;
          const pyOffset = mouseY * crystal.parallaxFactor;

          return (
            <motion.div
              key={crystal.id}
              className="absolute"
              style={{
                left: crystal.left,
                top: crystal.top,
                width: crystal.width,
                height: crystal.height,
                x: pxOffset,
                y: pyOffset,
              }}
              animate={
                shouldReduceMotion
                  ? { rotate: crystal.baseRotate }
                  : {
                      y: [pyOffset, pyOffset - crystal.yDelta, pyOffset, pyOffset + crystal.yDelta, pyOffset],
                      rotate: [
                        crystal.baseRotate,
                        crystal.baseRotate + crystal.rotDelta,
                        crystal.baseRotate,
                        crystal.baseRotate - crystal.rotDelta,
                        crystal.baseRotate,
                      ],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: crystal.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: crystal.delay,
                    }
              }
            >
              {/* Sibling Shadow */}
              <div
                className="absolute inset-0 translate-y-1 bg-[var(--color-blue-abyss)]/15 blur-sm -z-10"
                style={{ clipPath }}
              />

              {/* Crystal Glass Body (Opacity tipis 0.14) */}
              <div
                className="relative w-full h-full glass opacity-15"
                style={{ clipPath }}
              />

              {/* Crystal Edge SVG Stroke */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <polygon
                  points={points}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.25)"
                  strokeWidth="0.9"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </motion.div>
          );
        })}
      </div>

      {/* Lapisan 5: Ornamen Blueprint / Penggaris & Pola Grid Halus */}
      <svg
        className="absolute inset-0 w-full h-full opacity-6 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="blueprint-grid"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.8"
            />
          </pattern>
          <pattern
            id="diagonal-stripes"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="120"
              stroke="#ffffff"
              strokeWidth="0.6"
              strokeDasharray="6 14"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
        <rect width="100%" height="100%" fill="url(#diagonal-stripes)" opacity="0.5" />
      </svg>

      {/* Optional custom children */}
      {children}
    </div>
  );
}
