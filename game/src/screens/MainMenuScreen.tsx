// src/screens/MainMenuScreen.tsx - PG-01 Main Menu Screen with Crystal Glass Geometric UI
import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { TutorialModal } from '../components/TutorialModal';
import { TutorialChoiceModal } from '../components/TutorialChoiceModal';
import { ArchiveGalleryModal } from '../components/ArchiveGalleryModal';
import { DeckViewerModal } from '../components/DeckViewerModal';
import { EndingGalleryModal } from '../components/EndingGalleryModal';
import { useGameStore } from '../store/useGameStore';
import { AudioSettingsModal } from './AudioSettingsModal';

interface MainMenuScreenProps {
  onStartNewRun: () => void;
  onResumeRun: () => void;
  onStartInteractiveTutorial?: () => void;
}

type PuzzleTheme = 'amber' | 'cyan' | 'emerald' | 'purple';

interface PuzzleCardButtonProps {
  index: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  theme: PuzzleTheme;
  isHero?: boolean;
  className?: string;
  onClick: () => void;
}

type ThemeConfig = {
  tint: string;
  hoverTint: string;
  border: string;
  hoverBorder: string;
  indexBadge: string;
  subtitleColor: string;
  glow: string;
};

const THEME_STYLES: Record<PuzzleTheme, ThemeConfig> = {
  amber: {
    tint: 'bg-gradient-to-br from-amber-500/25 via-orange-500/18 to-amber-400/12',
    hoverTint: 'group-hover:from-amber-500/60 group-hover:via-orange-500/45 group-hover:to-amber-400/35',
    border: 'border-2 border-white/65',
    hoverBorder: 'group-hover:border-amber-200 group-hover:shadow-[0_8px_25px_rgba(245,158,11,0.35)]',
    indexBadge: 'bg-amber-400/25 border-amber-300/60 text-amber-100',
    subtitleColor: 'text-amber-100/90',
    glow: 'shadow-[0_6px_18px_rgba(245,158,11,0.18)]',
  },
  cyan: {
    tint: 'bg-gradient-to-br from-cyan-500/20 via-blue-500/14 to-sky-400/10',
    hoverTint: 'group-hover:from-cyan-500/50 group-hover:via-blue-500/40 group-hover:to-sky-400/30',
    border: 'border-2 border-white/65',
    hoverBorder: 'group-hover:border-cyan-200 group-hover:shadow-[0_8px_22px_rgba(6,182,212,0.3)]',
    indexBadge: 'bg-cyan-400/20 border-cyan-300/50 text-cyan-100',
    subtitleColor: 'text-cyan-100/85',
    glow: 'shadow-[0_6px_16px_rgba(6,182,212,0.15)]',
  },
  emerald: {
    tint: 'bg-gradient-to-br from-emerald-500/20 via-teal-500/14 to-teal-400/10',
    hoverTint: 'group-hover:from-emerald-500/50 group-hover:via-teal-500/40 group-hover:to-teal-400/30',
    border: 'border-2 border-white/65',
    hoverBorder: 'group-hover:border-emerald-200 group-hover:shadow-[0_8px_22px_rgba(16,185,129,0.3)]',
    indexBadge: 'bg-emerald-400/20 border-emerald-300/50 text-emerald-100',
    subtitleColor: 'text-emerald-100/85',
    glow: 'shadow-[0_6px_16px_rgba(16,185,129,0.15)]',
  },
  purple: {
    tint: 'bg-gradient-to-br from-purple-500/20 via-indigo-500/14 to-violet-400/10',
    hoverTint: 'group-hover:from-purple-500/50 group-hover:via-indigo-500/40 group-hover:to-violet-400/30',
    border: 'border-2 border-white/65',
    hoverBorder: 'group-hover:border-purple-200 group-hover:shadow-[0_8px_22px_rgba(168,85,247,0.3)]',
    indexBadge: 'bg-purple-400/20 border-purple-300/50 text-purple-100',
    subtitleColor: 'text-purple-100/85',
    glow: 'shadow-[0_6px_16px_rgba(168,85,247,0.15)]',
  },
};

const PuzzleCardButton: React.FC<PuzzleCardButtonProps> = ({
  index,
  title,
  subtitle,
  imageSrc,
  theme,
  isHero = false,
  className = '',
  onClick,
}) => {
  const t = THEME_STYLES[theme];

  return (
    <motion.button
      type="button"
      onClick={() => {
        soundManager.playSfx('click');
        onClick();
      }}
      whileHover="hover"
      whileTap="tap"
      initial="initial"
      variants={{
        initial: { scale: 1, y: 0, zIndex: 10 },
        hover: {
          scale: 1.025,
          y: -3,
          zIndex: 30,
          transition: { type: 'spring', stiffness: 450, damping: 25 },
        },
        tap: { scale: 0.98, y: 0 },
      }}
      className={`relative text-left select-none cursor-pointer group focus:outline-none block overflow-visible opacity-95 group-hover/cluster:opacity-90 hover:!opacity-100 transition-opacity duration-200 ${className}`}
    >
      {/* 1. Low-Blur Glass Frame Card with Increased Opacity on Hover */}
      <div
        className={`absolute inset-0 rounded-2xl ${t.tint} ${t.hoverTint} backdrop-blur-sm ${t.border} ${t.hoverBorder} ${t.glow} transition-all duration-200 overflow-hidden`}
      >
        {/* Subtle Glass Reflection Gradient */}
        <div
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background:
              'linear-gradient(135deg, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0.05) 45%, transparent 100%)',
          }}
        />

        {/* Diagonal Sheen Sweep Effect */}
        <div
          className="absolute inset-0 -translate-x-[130%] group-hover:translate-x-[130%] transition-transform duration-700 ease-out pointer-events-none bg-gradient-to-r from-transparent via-white/35 to-transparent -skew-x-12"
        />

        {/* Anime Tech Decors */}
        <div className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-white/60 pointer-events-none" />
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1 opacity-35 pointer-events-none">
          <div className="w-1 h-1 rounded-full bg-white" />
          <div className="w-3 h-0.5 bg-white" />
        </div>
      </div>

      {/* 2. Text Content Area */}
      <div
        className={`relative z-10 h-full flex flex-col justify-between pointer-events-none ${isHero
            ? 'p-6 pr-36'
            : theme === 'cyan'
              ? 'p-4.5 pr-22'
              : 'p-5 pr-26'
          }`}
      >
        <div>
          {/* Index & Badge */}
          <div className="flex items-center gap-2 mb-1.5">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 text-xs font-black tracking-widest rounded border backdrop-blur-sm ${t.indexBadge}`}
            >
              [{index}]
            </span>
            {isHero && (
              <span className="text-xs font-extrabold tracking-wider px-2 py-0.5 rounded bg-amber-400/25 text-amber-200 border border-amber-300/40 uppercase">
                HERO CTA
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            className={`font-black tracking-wide leading-tight text-white ${isHero ? 'text-xl' : 'text-base'
              } drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]`}
          >
            {title}
          </h3>

          {/* Subtitle */}
          <p
            className={`text-sm font-semibold tracking-normal mt-1.5 leading-snug ${t.subtitleColor}`}
          >
            {subtitle}
          </p>
        </div>

        {/* Action Prompt */}
        <div className="flex items-center gap-1.5 text-xs font-bold text-white/70 group-hover:text-white transition-colors">
          <span className="text-xs">▶</span>
          <span className="tracking-wider uppercase text-xs">
            {isHero ? 'Mulai Sekarang' : 'Akses'}
          </span>
        </div>
      </div>

      {/* 3. Pop-out Character Illustration (Kepala nembus atas frame) */}
      <motion.img
        src={imageSrc}
        alt={title}
        variants={{
          initial: { scale: 1, y: 0 },
          hover: {
            scale: 1.06,
            y: -5,
            transition: { type: 'spring', stiffness: 400, damping: 20 },
          },
          tap: { scale: 0.98, y: 0 },
        }}
        className={`absolute bottom-0 pointer-events-none z-20 object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.4)] ${isHero
            ? 'right-2 h-[235px]'
            : 'right-[-2px] h-[215px]'
          }`}
      />
    </motion.button>
  );
};

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onStartNewRun,
  onResumeRun,
  onStartInteractiveTutorial,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const currentRun = useGameStore((s) => s.currentRun);
  const archive = useGameStore((s) => s.archive);

  const [showSettings, setShowSettings] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showEndingGallery, setShowEndingGallery] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showGuideChoice, setShowGuideChoice] = useState(false);
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [catalogInitialTab, setCatalogInitialTab] = useState<'CATALOG' | 'REAL_WORLD'>('CATALOG');

  // 3D Mouse Parallax Coordinates
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { damping: 10, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 10, stiffness: 100 });

  // Parallax layers transform
  const logoX = useTransform(smoothX, [-1, 1], [-6, 6]);
  const logoY = useTransform(smoothY, [-1, 1], [-6, 6]);

  const mascotX = useTransform(smoothX, [-1, 1], [-10, 10]);
  const mascotY = useTransform(smoothY, [-1, 1], [-8, 8]);

  const [mouseCoords, setMouseCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const xNorm = (e.clientX / innerWidth) * 2 - 1;
      const yNorm = (e.clientY / innerHeight) * 2 - 1;
      mouseX.set(xNorm);
      mouseY.set(yNorm);
      setMouseCoords({ x: xNorm * 40, y: yNorm * 40 });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const hasActiveRun =
    currentRun &&
    currentRun.gameState !== 'STATE_RUN_COMPLETE' &&
    currentRun.gameState !== 'STATE_GAME_OVER';

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[var(--color-blue-abyss)]">
      {/* LAYER 0: Crystal Backdrop with Lighter Grading & Floating Crystals */}
      <CrystalBackdrop
        src="/assets/bg/bg_main_menu.webp"
        mousePosition={mouseCoords}
      />

      {/* LAYER 1: 3D Parallax Game Logo with Looping White-to-Cyan Gleam */}
      <motion.div
        style={{ x: logoX, y: logoY }}
        className="absolute top-[-15%] left-[0%] z-10 pointer-events-none"
      >
        <div className="relative inline-block">
          <img
            src="/assets/logo/logo_jadwalin.webp"
            alt="Jadwal-In! Logo"
            className="w-[1300px] drop-shadow-[0_16px_36px_rgba(6,22,56,0.9)]"
          />

          {/* Looping Light Sheen / Kilasan Cahaya (Putih ke Cyan) */}
          {!shouldReduceMotion && (
            <div
              className="absolute inset-0 pointer-events-none overflow-hidden"
              style={{
                maskImage: 'url(/assets/logo/logo_jadwalin.webp)',
                WebkitMaskImage: 'url(/assets/logo/logo_jadwalin.webp)',
                maskSize: 'contain',
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                WebkitMaskRepeat: 'no-repeat',
              }}
            >
              <motion.div
                className="absolute inset-y-0 w-72 pointer-events-none mix-blend-screen"
                style={{
                  background:
                    'linear-gradient(110deg, transparent 15%, rgba(255, 255, 255, 0.9) 48%, rgba(90, 220, 255, 0.85) 58%, transparent 85%)',
                  filter: 'blur(3px)',
                }}
                animate={{
                  x: ['-350px', '1450px'],
                }}
                transition={{
                  duration: 1.5,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatDelay: 4.5,
                }}
              />
            </div>
          )}
        </div>
      </motion.div>

      {/* LAYER 2: Foreground Mascot Anna */}
      <motion.div
        style={{ x: mascotX, y: mascotY }}
        className="absolute bottom-[-120%] left-[30%] md:left-[-170px] h-[220%] z-20 pointer-events-none flex items-end"
      >
        <img
          src="/assets/char/mascot_anna.webp"
          alt="Mascot Anna"
          className="h-full object-contain drop-shadow-[0_25px_45px_rgba(6,22,56,0.85)] filter brightness-105"
        />
      </motion.div>

      {/* LAYER 3: Manga/Polaroid Puzzle Collage Menu Cluster (Right Side) */}
      <div className="absolute right-10 top-0 bottom-0 z-30 flex flex-col justify-center items-end pointer-events-auto">
        <div className="relative z-20 flex flex-col gap-3.5 w-[640px] select-none group/cluster">
          {/* Header Label Menu (Kecil & Bersih ala Anime) */}
          <div className="flex items-center gap-2.5 pl-2 mb-0.5">
            <span className="text-base font-black tracking-widest text-cyan-300 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]">
              ACADEMIC TERMINAL
            </span>
            <div className="h-0.5 flex-1 bg-gradient-to-r from-cyan-400/60 to-transparent" />
          </div>

          {/* BARIS ATAS: [01] Mulai Semester (Hero) & [02] Arsip & Galeri */}
          <div className="flex gap-3.5 items-end">
            {hasActiveRun ? (
              <PuzzleCardButton
                index="01"
                title="LANJUTKAN RUN"
                subtitle={`Semester Hari ${currentRun.cycle} · ${currentRun.phase.toUpperCase()}`}
                imageSrc="/assets/menu/btn_continue.webp"
                theme="amber"
                isHero={true}
                className="w-[380px] h-[200px] -rotate-[1deg]"
                onClick={onResumeRun}
              />
            ) : (
              <PuzzleCardButton
                index="01"
                title="MULAI SEMESTER"
                subtitle="Pilih Mahasiswa & Tempur"
                imageSrc="/assets/menu/btn_start.webp"
                theme="amber"
                isHero={true}
                className="w-[380px] h-[200px] -rotate-[1deg]"
                onClick={onStartNewRun}
              />
            )}

            <PuzzleCardButton
              index="02"
              title="ARSIP & GALERI"
              subtitle="Transkrip & Riwayat"
              imageSrc="/assets/menu/btn_archive.webp"
              theme="cyan"
              className="w-[245px] h-[200px] rotate-[1.2deg]"
              onClick={() => setShowGallery(true)}
            />
          </div>

          {/* BARIS BAWAH: [03] Cara Bermain & [04] Pengaturan */}
          <div className="flex gap-3.5 items-start mt-1">
            <PuzzleCardButton
              index="03"
              title="CARA BERMAIN"
              subtitle="Panduan Mahasiswa"
              imageSrc="/assets/menu/btn_tutorial.webp"
              theme="emerald"
              className="w-[314px] h-[190px] rotate-[1deg]"
              onClick={() => setShowGuideChoice(true)}
            />

            <PuzzleCardButton
              index="04"
              title="PENGATURAN"
              subtitle="Audio & Ambience"
              imageSrc="/assets/menu/btn_setting.webp"
              theme="purple"
              className="w-[314px] h-[190px] -rotate-[1.2deg]"
              onClick={() => setShowSettings(true)}
            />
          </div>
        </div>
      </div>

      {/* Pojok Bawah Kanan: Info Ending Terbuka (Interactive Button with Trophy) */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          soundManager.playSfx('click');
          setShowEndingGallery(true);
        }}
        className="absolute right-14 bottom-6 z-30 pointer-events-auto flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-amber-400/50 text-sm text-[var(--color-ink-muted)] hover:text-white font-bold cursor-pointer transition-all shadow-md group"
        title="Klik untuk membuka Galeri 10 Ending Mahasiswa"
      >
        <span className="text-amber-400 group-hover:scale-110 transition-transform">🏆</span>
        <span>Ending Terbuka:</span>
        <span className="text-base font-black text-[var(--color-accent-amber)]">
          {archive?.unlockedEndings?.length ?? 0} / 10
        </span>
      </motion.button>

      {/* Modal Galeri 10 Ending Mahasiswa */}
      <EndingGalleryModal
        isOpen={showEndingGallery}
        onClose={() => setShowEndingGallery(false)}
      />

      {/* Modal Galeri Kelulusan & Arsip Sesi */}
      <ArchiveGalleryModal
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
        onOpenCatalog={(tab = 'CATALOG') => {
          setCatalogInitialTab(tab);
          setShowGallery(false);
          setShowCatalogModal(true);
        }}
      />

      {/* Modal Katalog 35 Teknik (Ensiklopedia & Realita) */}
      <DeckViewerModal
        isOpen={showCatalogModal}
        onClose={() => setShowCatalogModal(false)}
        deck={[]}
        drawPile={[]}
        hand={[]}
        discardPile={[]}
        exhaustPile={[]}
        initialTab={catalogInitialTab}
        allowRealWorldCatalog={true}
      />

      {/* Audio Settings Modal */}
      {showSettings && <AudioSettingsModal onClose={() => setShowSettings(false)} />}

      {/* Guide Format Choice Modal */}
      <TutorialChoiceModal
        isOpen={showGuideChoice}
        onClose={() => setShowGuideChoice(false)}
        onSelectQuickGuide={() => {
          setShowGuideChoice(false);
          setShowTutorial(true);
        }}
        onSelectInteractive={() => {
          setShowGuideChoice(false);
          useGameStore.getState().startTutorialRun();
          onStartInteractiveTutorial?.();
        }}
      />

      {/* Tutorial Manual Modal */}
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
    </div>
  );
};
