// src/screens/MainMenuScreen.tsx - PG-01 Main Menu Screen with Crystal Glass Geometric UI
import React, { useState } from 'react';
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
  bg: string;
  hoverBg: string;
  border: string;
  hoverBorder: string;
  indexBadge: string;
  titleColor: string;
  subtitleColor: string;
  actionColor: string;
};

const THEME_STYLES: Record<PuzzleTheme, ThemeConfig> = {
  amber: {
    bg: 'bg-[var(--color-coffee-roast)]',
    hoverBg: 'hover:bg-[var(--color-coffee-umber)]',
    border: 'border-2 border-[var(--color-leather-cedar)]',
    hoverBorder: 'hover:border-[var(--color-accent-amber)]',
    indexBadge: 'bg-[var(--color-accent-amber)] text-[var(--color-coffee-roast)] border-[var(--color-accent-amber)]',
    titleColor: 'text-white',
    subtitleColor: 'text-[var(--color-peanut-tan)]',
    actionColor: 'text-[var(--color-accent-amber)]',
  },
  cyan: {
    bg: 'bg-[var(--color-paper-card)]',
    hoverBg: 'hover:bg-[var(--color-paper-light)]',
    border: 'border-2 border-[var(--color-coffee-umber)]/35',
    hoverBorder: 'hover:border-[var(--color-coffee-roast)]',
    indexBadge: 'bg-[var(--color-peanut-tan)]/40 text-[var(--color-coffee-roast)] border-[var(--color-coffee-umber)]/30',
    titleColor: 'text-[var(--color-coffee-roast)]',
    subtitleColor: 'text-[var(--color-coffee-umber)]',
    actionColor: 'text-[var(--color-coffee-roast)]',
  },
  emerald: {
    bg: 'bg-[var(--color-paper-card)]',
    hoverBg: 'hover:bg-[var(--color-paper-light)]',
    border: 'border-2 border-[var(--color-coffee-umber)]/35',
    hoverBorder: 'hover:border-[var(--color-coffee-roast)]',
    indexBadge: 'bg-[var(--color-understanding)]/20 text-[var(--color-coffee-roast)] border-[var(--color-understanding)]/40',
    titleColor: 'text-[var(--color-coffee-roast)]',
    subtitleColor: 'text-[var(--color-coffee-umber)]',
    actionColor: 'text-[var(--color-understanding)]',
  },
  purple: {
    bg: 'bg-[var(--color-paper-card)]',
    hoverBg: 'hover:bg-[var(--color-paper-light)]',
    border: 'border-2 border-[var(--color-coffee-umber)]/35',
    hoverBorder: 'hover:border-[var(--color-coffee-roast)]',
    indexBadge: 'bg-[var(--color-burden)]/20 text-[var(--color-coffee-roast)] border-[var(--color-burden)]/40',
    titleColor: 'text-[var(--color-coffee-roast)]',
    subtitleColor: 'text-[var(--color-coffee-umber)]',
    actionColor: 'text-[var(--color-burden)]',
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
    <button
      type="button"
      onClick={() => {
        soundManager.playSfx('click');
        onClick();
      }}
      className={`relative text-left select-none cursor-pointer group focus:outline-none block overflow-hidden rounded-2xl ${t.bg} ${t.hoverBg} ${t.border} ${t.hoverBorder} transition-colors duration-150 will-change-transform z-10 hover:z-30 flat-sheen ${className}`}
    >
      {/* Text Content Area */}
      <div
        className={`relative z-10 h-full flex flex-col justify-between pointer-events-none ${
          isHero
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
              className={`inline-flex items-center px-2 py-0.5 text-xs font-black tracking-widest rounded border ${t.indexBadge}`}
            >
              [{index}]
            </span>
            {isHero && (
              <span className="text-xs font-black tracking-wider px-2 py-0.5 rounded bg-[var(--color-accent-amber)] text-[var(--color-coffee-roast)] uppercase">
                UTAMA
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            className={`font-black tracking-wide leading-tight ${t.titleColor} ${
              isHero ? 'text-2xl' : 'text-lg'
            }`}
          >
            {title}
          </h3>

          {/* Subtitle */}
          <p
            className={`text-sm font-semibold tracking-normal mt-1 leading-snug ${t.subtitleColor}`}
          >
            {subtitle}
          </p>
        </div>

        {/* Action Prompt */}
        <div className={`flex items-center gap-2 text-xs font-black uppercase ${t.actionColor} mt-2`}>
          <span>▶</span>
          <span className="tracking-wider">
            {isHero ? 'Mulai Sekarang' : 'Buka'}
          </span>
        </div>
      </div>

      {/* Pop-out Character Illustration */}
      <img
        src={imageSrc}
        alt={title}
        className={`absolute bottom-0 pointer-events-none z-20 object-contain group-hover:-translate-y-1 group-hover:scale-105 transition-transform duration-200 ease-out will-change-transform ${
          isHero ? 'right-2 h-[235px]' : 'right-[-2px] h-[215px]'
        }`}
      />
    </button>
  );
};

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onStartNewRun,
  onResumeRun,
  onStartInteractiveTutorial,
}) => {
  const currentRun = useGameStore((s) => s.currentRun);
  const archive = useGameStore((s) => s.archive);

  const [showSettings, setShowSettings] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showEndingGallery, setShowEndingGallery] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showGuideChoice, setShowGuideChoice] = useState(false);
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [catalogInitialTab, setCatalogInitialTab] = useState<'CATALOG' | 'REAL_WORLD'>('CATALOG');

  const hasActiveRun =
    currentRun &&
    currentRun.gameState !== 'STATE_RUN_COMPLETE' &&
    currentRun.gameState !== 'STATE_GAME_OVER';

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[var(--color-blue-abyss)]">
      {/* LAYER 0: Crystal Backdrop with Lighter Grading & Floating Crystals */}
      <CrystalBackdrop src="/assets/bg/bg_main_menu.webp" />

      {/* LAYER 1: Game Logo with Gentle Float & Flashy Light Gleam */}
      <div className="absolute top-[-15%] left-[0%] z-10 pointer-events-none logo-floating">
        <div className="relative inline-block">
          <img
            src="/assets/logo/logo_jadwalin.webp"
            alt="Jadwal-In! Logo"
            className="w-[1300px] drop-shadow-[0_12px_28px_rgba(6,22,56,0.85)]"
          />

          {/* Flashy Light Sheen / Kilasan Cahaya Putih-ke-Cyan (Pure GPU Compositor) */}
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
            <div
              className="absolute inset-y-0 w-96 pointer-events-none mix-blend-screen logo-sheen-sweep"
              style={{
                background:
                  'linear-gradient(110deg, transparent 10%, rgba(255, 255, 255, 0.15) 30%, rgba(255, 255, 255, 0.95) 50%, rgba(90, 220, 255, 0.9) 65%, transparent 90%)',
              }}
            />
          </div>
        </div>
      </div>

      {/* LAYER 2: Foreground Mascot Anna with Gentle Floating Idle */}
      <div className="absolute bottom-[-120%] left-[30%] md:left-[-170px] h-[220%] z-20 pointer-events-none flex items-end mascot-floating">
        <img
          src="/assets/char/mascot_anna.webp"
          alt="Mascot Anna"
          className="h-full object-contain filter brightness-105"
        />
      </div>

      {/* LAYER 3: Manga/Polaroid Puzzle Collage Menu Cluster (Right Side) */}
      <div className="absolute right-10 top-0 bottom-0 z-30 flex flex-col justify-center items-end pointer-events-auto">
        <div className="relative z-20 flex flex-col gap-3.5 w-[640px] select-none">
          {/* Header Label Menu */}
          <div className="flex items-center gap-2.5 pl-2 mb-0.5">
            <span className="text-xs font-black tracking-widest text-[var(--color-burden)] uppercase">
              BUKU AGENDA SEMESTER
            </span>
            <div className="h-0.5 flex-1 bg-[var(--color-coffee-umber)]/30" />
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

      {/* Pojok Bawah Kanan: Info Ending Terbuka */}
      <button
        type="button"
        onClick={() => {
          soundManager.playSfx('click');
          setShowEndingGallery(true);
        }}
        className="absolute right-14 bottom-6 z-30 pointer-events-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-light)] border border-[var(--color-coffee-umber)]/30 text-xs text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] font-bold cursor-pointer transition-colors flat-sheen"
        title="Buka Galeri 10 Ending Mahasiswa"
      >
        <span>🏆</span>
        <span>Ending Terbuka:</span>
        <span className="text-xs font-black text-[var(--color-coffee-roast)]">
          {archive?.unlockedEndings?.length ?? 0} / 10
        </span>
      </button>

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
