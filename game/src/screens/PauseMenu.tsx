// src/screens/PauseMenu.tsx - PG-10 Quick Pause Menu with GlassPanel (Desk Organizer Grid)
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  BookOpen,
  AlertOctagon,
  Save,
  Trash2,
  FileX,
  User,
  CheckCircle2,
  X,
  Settings,
  BookMarked,
  Maximize,
  Minimize,
} from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import { TutorialModal } from '../components/TutorialModal';
import charactersData from '../data/karakter.json';
import { EXPERT_CHARACTERS } from '../data/expertCharacters';
import { getChapter } from '../engine/formula';
import { toggleFullscreen, isFullscreenActive, addFullscreenChangeListener } from '../engine/fullscreen';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { t, tPhase } from '../engine/i18n';
import { AudioSettingsModal } from './AudioSettingsModal';

interface PauseMenuProps {
  isOpen: boolean;
  onResume: () => void;
  onQuit: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({ isOpen, onResume, onQuit }) => {
  const [showSettings, setShowSettings] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'none' | 'discard' | 'surrender'>('none');
  const [isFullscreen, setIsFullscreen] = useState(() => isFullscreenActive());
  const locale = useSettingsStore((s) => s.locale);

  useEffect(() => {
    return addFullscreenChangeListener((active) => setIsFullscreen(active));
  }, []);

  const resolveFinalRun = useGameStore((s) => s.resolveFinalRun);
  const abandonCurrentRun = useGameStore((s) => s.abandonCurrentRun);
  const currentRun = useGameStore((s) => s.currentRun);
  const isStoryEnabled = useSettingsStore((s) => s.isStoryEnabled);
  const toggleStoryEnabled = useSettingsStore((s) => s.toggleStoryEnabled);
  const characterId = currentRun?.characterId;
  const cycle = currentRun?.cycle ?? 1;
  const phase = currentRun?.phase ?? 'Pagi';

  if (!isOpen) return null;

  const chapter = getChapter(cycle);
  const character =
    charactersData.find((c) => c.id === characterId) ??
    EXPERT_CHARACTERS.find((c) => c.id === characterId);
  const characterName = character ? character.name : 'Mahasiswa';

  const handleSaveAndQuit = () => {
    soundManager.playCue('checkpoint');
    onQuit();
  };

  const handleDiscardAndQuit = () => {
    soundManager.playCue('delete');
    abandonCurrentRun();
    onQuit();
  };

  const handleSurrender = () => {
    soundManager.playCue('warning');
    resolveFinalRun();
  };

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onResume}>
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[680px] max-w-[95%]"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full relative"
          innerClassName="p-8 flex flex-col items-center gap-5 relative"
        >
          {/* Tombol Tutup / Lanjutkan (X Button) */}
          <button
            onClick={() => {
              soundManager.playCue('close');
              onResume();
            }}
            title="Tutup Menu Jeda (ESC)"
            aria-label="Tutup Menu Jeda"
            className="absolute top-6 right-6 w-10 h-10 rounded-xl bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-warm)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] text-[var(--color-coffee-roast)] flex items-center justify-center cursor-pointer transition-all active:scale-[0.95] flat-sheen group"
          >
            <X size={20} className="group-hover:rotate-90 transition-transform duration-200" />
          </button>

          {/* Header Judul */}
          <div className="flex flex-col items-center text-center gap-1">
            <span className="text-xs font-black text-[var(--color-burden)] tracking-widest uppercase">
              {t('pauseMenu.banner', undefined, locale)}
            </span>
            <h3 className="text-3xl font-black text-[var(--color-coffee-roast)] tracking-tight">
              {t('pauseMenu.title', undefined, locale)}
            </h3>
          </div>

          {/* Status Snapshot Banner */}
          <div className="w-full bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-xl px-4 py-3 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2 font-bold text-[var(--color-coffee-roast)]">
              <User size={18} className="text-[var(--color-coffee-umber)]" />
              <span>{characterName}</span>
              <span className="text-[var(--color-coffee-umber)]/50">·</span>
              <span className="text-[var(--color-coffee-umber)]">{t('common.chapter', { chapter }, locale)}</span>
              <span className="text-[var(--color-coffee-umber)]/50">·</span>
              <span className="text-[var(--color-coffee-umber)]">{t('academicDrawer.day', { cycle }, locale)} ({tPhase(phase, locale)})</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-black text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shrink-0">
              <CheckCircle2 size={15} className="text-emerald-600" />
              <span>{t('settingsModal.autoSavedHint', undefined, locale).replace(/^\*\s*/, '')}</span>
            </div>
          </div>

          {/* Hero Button: Lanjutkan Permainan (Fitts's Law Target) */}
          <button
            onClick={() => {
              soundManager.playCue('close');
              onResume();
            }}
            className="relative overflow-hidden w-full py-4 px-5 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white rounded-2xl flex items-center justify-between cursor-pointer transition-all shadow-md active:scale-[0.99] flat-sheen"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Play size={22} fill="currentColor" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-lg font-black tracking-wider uppercase">{t('pauseMenu.resumeBtn', undefined, locale)}</span>
                <span className="text-sm text-white/85 font-medium">
                  {t('mainMenu.descActive', { cycle, phase: tPhase(phase, locale) }, locale)}
                </span>
              </div>
            </div>
            <span className="text-xs font-black tracking-wider bg-white/20 px-3 py-1.5 rounded-lg">
              ESC
            </span>
          </button>

          {/* Quick Story Toggle Strip (In-Game Visual Novel Setting) */}
          <div className="w-full p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-coffee-roast)]/10 text-[var(--color-coffee-roast)] flex items-center justify-center shrink-0">
                <BookMarked size={20} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-black text-[var(--color-coffee-roast)] uppercase tracking-wide">
                  {t('settingsModal.vnStoryTitle', undefined, locale)}
                </span>
                <span className="text-sm text-[var(--color-ink-muted)] font-medium">
                  {isStoryEnabled
                    ? t('settingsModal.vnStoryActiveDesc', undefined, locale)
                    : t('settingsModal.vnStorySkippedDesc', undefined, locale)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                soundManager.playCue(isStoryEnabled ? 'toggle-off' : 'toggle-on');
                toggleStoryEnabled();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-black uppercase tracking-wider border transition-all cursor-pointer shadow-xs active:scale-95 ${
                isStoryEnabled
                  ? 'bg-[#2D6A4F] text-[#FAF6EE] border-[#81C784]'
                  : 'bg-[#991B1B] text-[#FAF6EE] border-[#F87171]'
              }`}
            >
              {isStoryEnabled ? t('settingsModal.vnStoryActiveBtn', undefined, locale) : t('settingsModal.vnStorySkippedBtn', undefined, locale)}
            </button>
          </div>

          {/* Quick Fullscreen Toggle Strip */}
          <div className="w-full p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 flex items-center justify-between shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-coffee-roast)]/10 text-[var(--color-coffee-roast)] flex items-center justify-center shrink-0">
                {isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-black text-[var(--color-coffee-roast)] uppercase tracking-wide">
                  {t('settingsModal.fullscreenTitle', undefined, locale)}
                </span>
                <span className="text-sm text-[var(--color-ink-muted)] font-medium">
                  {isFullscreen
                    ? t('settingsModal.fullscreenActiveDesc', undefined, locale)
                    : t('settingsModal.fullscreenInactiveDesc', undefined, locale)}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                soundManager.playCue(isFullscreen ? 'toggle-off' : 'toggle-on');
                await toggleFullscreen();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-black uppercase tracking-wider border transition-all cursor-pointer shadow-xs active:scale-95 ${
                isFullscreen
                  ? 'bg-[#2D6A4F] text-[#FAF6EE] border-[#81C784]'
                  : 'bg-[var(--color-coffee-roast)] text-[#FAF6EE] border-[var(--color-coffee-umber)]'
              }`}
            >
              {isFullscreen ? t('settingsModal.fullscreenExitBtn', undefined, locale) : t('settingsModal.fullscreenEnterBtn', undefined, locale)}
            </button>
          </div>

          {/* 2-Column Grid: Pengaturan Lengkap & Panduan Kampus */}
          <div className="grid grid-cols-2 gap-3.5 w-full">
            {/* Pengaturan Game & Suara */}
            <button
              onClick={() => {
                soundManager.playCue('open');
                setShowSettings(true);
              }}
              className="relative overflow-hidden p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] flex flex-col text-left gap-2.5 cursor-pointer transition-all active:scale-[0.99] flat-sheen group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-coffee-roast)]/10 text-[var(--color-coffee-roast)] flex items-center justify-center">
                  <Settings size={20} />
                </div>
                <span className="text-xs font-black text-[var(--color-coffee-umber)] group-hover:text-[var(--color-coffee-roast)] transition-colors">
                  {t('common.next', undefined, locale)} ↗
                </span>
              </div>
              <div>
                <h4 className="text-base font-black text-[var(--color-coffee-roast)] tracking-wide">
                  {t('mainMenu.settingsTitle', undefined, locale)}
                </h4>
                <p className="text-sm text-[var(--color-ink-muted)] font-medium mt-0.5 line-clamp-1">
                  {t('mainMenu.settingsSub', undefined, locale)}
                </p>
              </div>
            </button>

            {/* Panduan Mekanik */}
            <button
              onClick={() => {
                soundManager.playCue('open');
                setShowTutorial(true);
              }}
              className="relative overflow-hidden p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] flex flex-col text-left gap-2.5 cursor-pointer transition-all active:scale-[0.99] flat-sheen group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-coffee-roast)]/10 text-[var(--color-coffee-roast)] flex items-center justify-center">
                  <BookOpen size={20} />
                </div>
                <span className="text-xs font-black text-[var(--color-coffee-umber)] group-hover:text-[var(--color-coffee-roast)] transition-colors">
                  {t('common.next', undefined, locale)} ↗
                </span>
              </div>
              <div>
                <h4 className="text-base font-black text-[var(--color-coffee-roast)] tracking-wide">
                  {t('mainMenu.tutorialTitle', undefined, locale)}
                </h4>
                <p className="text-sm text-[var(--color-ink-muted)] font-medium mt-0.5 line-clamp-1">
                  {t('mainMenu.tutorialSub', undefined, locale)}
                </p>
              </div>
            </button>
          </div>

          {/* Area Aksi Keluar: Simpan & Keluar atau Keluar Tanpa Simpan */}
          <div className="w-full pt-1 border-t border-[var(--color-coffee-umber)]/20">
            {confirmAction === 'discard' ? (
              <div className="w-full p-4 bg-amber-50 border border-amber-300 rounded-xl flex flex-col gap-2.5 text-left">
                <div className="flex items-center gap-2 text-base font-black text-amber-900">
                  <FileX size={18} className="text-amber-700 shrink-0" />
                  <span>{t('pauseMenu.surrenderTitle', undefined, locale)}</span>
                </div>
                <p className="text-sm text-amber-800 font-medium leading-relaxed">
                  {t('pauseMenu.surrenderDesc', undefined, locale)}
                </p>
                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    onClick={() => setConfirmAction('none')}
                    className="px-4 py-2 text-sm font-bold text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] cursor-pointer"
                  >
                    {t('common.cancel', undefined, locale)}
                  </button>
                  <button
                    onClick={handleDiscardAndQuit}
                    className="px-4 py-2 bg-amber-700 hover:bg-amber-800 text-white text-sm font-black rounded-lg cursor-pointer flat-sheen active:scale-[0.98]"
                  >
                    {t('pauseMenu.confirmSurrender', undefined, locale)}
                  </button>
                </div>
              </div>
            ) : confirmAction === 'surrender' ? (
              <div className="w-full p-4 bg-red-50 border border-red-300 rounded-xl flex flex-col gap-2.5 text-left">
                <div className="flex items-center gap-2 text-base font-black text-red-900">
                  <AlertOctagon size={18} className="text-red-700 shrink-0" />
                  <span>{t('pauseMenu.surrenderTitle', undefined, locale)}</span>
                </div>
                <p className="text-sm text-red-800 font-medium leading-relaxed">
                  {t('pauseMenu.surrenderDesc', undefined, locale)}
                </p>
                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    onClick={() => setConfirmAction('none')}
                    className="px-4 py-2 text-sm font-bold text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] cursor-pointer"
                  >
                    {t('common.cancel', undefined, locale)}
                  </button>
                  <button
                    onClick={handleSurrender}
                    className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white text-sm font-black rounded-lg cursor-pointer flat-sheen active:scale-[0.98]"
                  >
                    {t('pauseMenu.confirmSurrender', undefined, locale)}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3 w-full">
                {/* Tombol Utama: Simpan & Keluar ke Menu */}
                <button
                  onClick={handleSaveAndQuit}
                  className="relative overflow-hidden w-full py-3.5 px-4 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/35 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] text-[var(--color-coffee-roast)] rounded-xl flex items-center justify-between cursor-pointer transition-colors flat-sheen active:scale-[0.99]"
                >
                  <div className="flex items-center gap-3">
                    <Save size={20} className="text-[var(--color-coffee-umber)] shrink-0" />
                    <div className="flex flex-col text-left">
                      <span className="text-base font-black tracking-wide uppercase">
                        {t('common.save', undefined, locale)} &amp; {t('characterSelect.backToMenu', undefined, locale)}
                      </span>
                      <span className="text-sm text-[var(--color-ink-muted)] font-medium">
                        {t('settingsModal.autoSavedHint', undefined, locale).replace(/^\*\s*/, '')}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-black text-[var(--color-coffee-umber)] shrink-0">
                    {t('common.save', undefined, locale).toUpperCase()} ↗
                  </span>
                </button>

                {/* Baris Opsi Sekunder: Keluar Tanpa Simpan & Menyerah Cuti/DO */}
                <div className="flex items-center justify-between w-full px-1 text-sm">
                  <button
                    onClick={() => {
                      soundManager.playSfx('click');
                      setConfirmAction('discard');
                    }}
                    className="flex items-center gap-1.5 text-[var(--color-ink-muted)] hover:text-amber-800 transition-colors cursor-pointer py-1 font-bold"
                  >
                    <Trash2 size={16} />
                    <span>{t('mainMenu.resetRun', undefined, locale)}</span>
                  </button>

                  <button
                    onClick={() => {
                      soundManager.playSfx('click');
                      setConfirmAction('surrender');
                    }}
                    className="flex items-center gap-1.5 text-[var(--color-stress)] hover:text-red-800 transition-colors cursor-pointer py-1 font-bold"
                  >
                    <AlertOctagon size={16} />
                    <span>{t('pauseMenu.quitBtn', undefined, locale)}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </GlassPanel>
      </motion.div>

      {/* Mechanics Tutorial Modal */}
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />

      {/* Settings Modal */}
      {showSettings && <AudioSettingsModal onClose={() => setShowSettings(false)} />}
    </ModalBackdrop>
  );
};
