// src/screens/MainMenuScreen.tsx - PG-01 Main Menu Screen with School Utility & Student Notebook UI
import React, { useState } from 'react';
import { Play, BookMarked, Layers, HelpCircle, Settings, Trophy } from 'lucide-react';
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

interface MenuActionButtonProps {
  index: string;
  badgeText: string;
  badgeStyle: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  cardBg?: string;
  hoverBorder?: string;
  onClick: () => void;
}

const MenuActionButton: React.FC<MenuActionButtonProps> = ({
  index,
  badgeText,
  badgeStyle,
  title,
  subtitle,
  icon,
  cardBg = 'bg-[#FAF6EE]',
  hoverBorder = 'hover:border-[#8C6D53]',
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={() => {
        soundManager.playSfx('click');
        onClick();
      }}
      className={`relative text-left select-none cursor-pointer group focus:outline-none block overflow-hidden rounded-2xl ${cardBg} border-2 border-[#D4C3A3] ${hoverBorder} p-4.5 transition-all duration-150 shadow-xs hover:shadow-md will-change-transform flat-sheen w-full h-[96px] flex flex-col justify-between`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] font-black tracking-widest text-[#8C6D53] bg-[#EADBCE] px-1.5 py-0.5 rounded border border-[#CBB59D]">
            [{index}]
          </span>
          <span className={`text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded border ${badgeStyle}`}>
            {badgeText}
          </span>
        </div>
        <div className="shrink-0 transition-transform group-hover:scale-110 duration-150">
          {icon}
        </div>
      </div>

      <div>
        <h4 className="font-black text-base text-[#3D2614] group-hover:text-[#5C3D28] transition-colors leading-tight">
          {title}
        </h4>
        <p className="text-xs font-semibold text-[#6F5643] mt-0.5 truncate">
          {subtitle}
        </p>
      </div>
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
    <div className="relative w-full h-full overflow-hidden select-none bg-[#1A0F0A]">
      {/* LAYER 0: Backdrop */}
      <CrystalBackdrop src="/assets/bg/bg_main_menu.webp" />

      {/* LAYER 1: Game Logo with Gentle Float */}
      <div className="absolute top-[-15%] left-[0%] z-10 pointer-events-none logo-floating">
        <div className="relative inline-block">
          <img
            src="/assets/logo/logo_jadwalin.webp"
            alt="Jadwal-In! Logo"
            className="w-[1300px] drop-shadow-[0_12px_28px_rgba(26,15,10,0.85)]"
          />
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

      {/* LAYER 3: Clean Notebook Action Buttons Cluster (Right Side) */}
      <div className="absolute right-12 top-0 bottom-0 z-30 flex flex-col justify-center items-end pointer-events-auto">
        <div className="relative z-20 flex flex-col gap-3.5 w-[580px] select-none">
          {/* Header Label Menu */}
          <div className="flex items-center gap-2.5 pl-1 mb-0.5">
            <span className="text-xs font-black tracking-widest text-[#8C6D53] uppercase">
              AGENDA SEMESTER MAHASISWA
            </span>
            <div className="h-0.5 flex-1 bg-[#D4C3A3]" />
          </div>

          {/* BARIS 1: Tombol Utama (Persegi Panjang Penuh / Full Width Rectangle) */}
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              if (hasActiveRun) {
                onResumeRun();
              } else {
                onStartNewRun();
              }
            }}
            className="relative text-left select-none cursor-pointer group focus:outline-none block overflow-hidden rounded-2xl bg-[#3D2614] hover:bg-[#4F321B] border-2 border-[#8C6D53] hover:border-[#D4A373] p-5 px-6 transition-all duration-150 shadow-md hover:shadow-lg flat-sheen w-full h-[94px]"
          >
            <div className="flex items-center justify-between h-full">
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black tracking-widest text-[#FAF6EE] bg-[#B45309] px-2 py-0.5 rounded uppercase">
                    [01] UTAMA
                  </span>
                  <span className="text-xs text-[#D4C3A3] font-bold">
                    {hasActiveRun ? 'Sesi Tersimpan' : 'Semester Baru'}
                  </span>
                </div>

                <h3 className="font-black text-xl text-[#FAF6EE] tracking-wide leading-tight group-hover:text-white transition-colors">
                  {hasActiveRun ? 'LANJUTKAN RUN AKTIF' : 'MULAI SEMESTER BARU'}
                </h3>
                <p className="text-xs text-[#D4C3A3] font-semibold mt-0.5">
                  {hasActiveRun
                    ? `Semester Hari Ke-${currentRun.cycle} · Babak ${currentRun.phase.toUpperCase()}`
                    : 'Pilih Mahasiswa & Tempur di Meja Belajar'}
                </p>
              </div>

              <div className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-[#FAF6EE] font-black text-xs uppercase tracking-wider shadow-sm transition-transform group-hover:scale-105 shrink-0">
                <Play size={15} fill="currentColor" />
                <span>{hasActiveRun ? 'Lanjutkan' : 'Mulai Sekarang'}</span>
              </div>
            </div>
          </button>

          {/* BARIS 2: [02] Arsip Permainan & [03] Galeri Kartu */}
          <div className="grid grid-cols-2 gap-3.5">
            <MenuActionButton
              index="02"
              badgeText="HISTORI"
              badgeStyle="bg-[#EADBCE] text-[#5C3D28] border-[#CBB59D]"
              title="ARSIP PERMAINAN"
              subtitle="Riwayat & Transkrip KHS"
              icon={<BookMarked size={20} className="text-[#5C3D28]" />}
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#5C3D28]"
              onClick={() => setShowGallery(true)}
            />

            <MenuActionButton
              index="03"
              badgeText="GRIMOIRE"
              badgeStyle="bg-[#EADBCE] text-[#8B5235] border-[#CBB59D]"
              title="GALERI KARTU"
              subtitle="35 Teknik & Riset Nyata"
              icon={<Layers size={20} className="text-[#8B5235]" />}
              cardBg="bg-[#F5EFE6]"
              hoverBorder="hover:border-[#8B5235]"
              onClick={() => {
                setCatalogInitialTab('CATALOG');
                setShowCatalogModal(true);
              }}
            />
          </div>

          {/* BARIS 3: [04] Cara Bermain & [05] Pengaturan */}
          <div className="grid grid-cols-2 gap-3.5">
            <MenuActionButton
              index="04"
              badgeText="PANDUAN"
              badgeStyle="bg-[#E8F5E9] text-[#2D6A4F] border-[#C8E6C9]"
              title="CARA BERMAIN"
              subtitle="Pedoman & Simulasi Praktik"
              icon={<HelpCircle size={20} className="text-[#2D6A4F]" />}
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#2D6A4F]"
              onClick={() => setShowGuideChoice(true)}
            />

            <MenuActionButton
              index="05"
              badgeText="SISTEM"
              badgeStyle="bg-[#F3E8FF] text-[#6B21A8] border-[#E9D5FF]"
              title="PENGATURAN"
              subtitle="Audio & Suasana Belajar"
              icon={<Settings size={20} className="text-[#6B21A8]" />}
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#6B21A8]"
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
        className="absolute right-12 bottom-6 z-30 pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-xs text-[#5C3D28] font-bold cursor-pointer transition-all shadow-xs hover:shadow-sm flat-sheen"
        title="Buka Ensiklopedia 10 Ending Mahasiswa"
      >
        <Trophy size={16} className="text-[#B45309]" />
        <span>Ending Terbuka:</span>
        <span className="text-xs font-black text-[#3D2614] bg-[#EADBCE] px-2 py-0.5 rounded border border-[#CBB59D]">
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
