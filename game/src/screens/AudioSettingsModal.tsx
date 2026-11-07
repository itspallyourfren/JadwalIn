// src/screens/AudioSettingsModal.tsx - PG-09 Audio Settings Modal with GlassPanel
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, RotateCcw, Settings, Maximize, Minimize } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import type { AmbiencePreset } from '../data/types';
import { toggleFullscreen, isFullscreenActive, addFullscreenChangeListener, isFullscreenSupported } from '../engine/fullscreen';
import { useSettingsStore } from '../store/useSettingsStore';

interface AudioSettingsModalProps {
  onClose: () => void;
}

const PRESETS: AmbiencePreset[] = [
  'Lo-Fi Cozy Study',
  'Kafe Kampus Ramai',
  'Hujan & Perpustakaan',
  'Hening Malam Kamar Kos',
];

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({ onClose }) => {
  const {
    masterVolume,
    bgmVolume,
    sfxVolume,
    isMuted,
    ambiencePreset,
    isFocusDucking,
    isStoryEnabled,
    setMasterVolume,
    setBgmVolume,
    setSfxVolume,
    toggleMute,
    setAmbiencePreset,
    toggleFocusDucking,
    toggleStoryEnabled,
    resetToDefaults,
  } = useSettingsStore();

  const [isFullscreen, setIsFullscreen] = useState(() => isFullscreenActive());

  useEffect(() => {
    return addFullscreenChangeListener((active) => setIsFullscreen(active));
  }, []);

  const handleSliderChange = (setter: (v: number) => void, val: number) => {
    setter(val);
    soundManager.playVolumeFeedback();
  };

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[780px] max-w-[95vw]"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-8 flex flex-col gap-6"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div className="flex items-center gap-3">
              <Settings size={24} className="text-[var(--color-coffee-roast)]" />
              <h3 className="font-black text-2xl text-[var(--color-coffee-roast)] tracking-wide">
                PENGATURAN GAME & SUARA
              </h3>
            </div>
            <button
              onClick={() => {
                soundManager.playCue('close');
                onClose();
              }}
              className="p-2 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] cursor-pointer transition-colors border border-[var(--color-coffee-umber)]/20"
            >
              <X size={20} />
            </button>
          </div>

          {/* Volume Sliders */}
          <div className="flex flex-col gap-5 text-sm font-extrabold text-[var(--color-coffee-roast)]">
            <div>
              <div className="flex justify-between mb-1.5">
                <span>VOLUME MASTER</span>
                <span className="text-[var(--color-energy)] text-base font-black">
                  {Math.round(masterVolume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={masterVolume}
                onChange={(e) =>
                  handleSliderChange(setMasterVolume, parseFloat(e.target.value))
                }
                className="w-full accent-[var(--color-energy)] cursor-pointer h-2.5 bg-[var(--color-peanut-tan)]/40 rounded-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <span>BGM (MUSIK LATAR)</span>
                <span className="text-[var(--color-accent-amber)] text-base font-black">
                  {Math.round(bgmVolume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={bgmVolume}
                onChange={(e) =>
                  handleSliderChange(setBgmVolume, parseFloat(e.target.value))
                }
                className="w-full accent-[var(--color-accent-amber)] cursor-pointer h-2.5 bg-[var(--color-peanut-tan)]/40 rounded-full"
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <span>SFX (EFEK SUARA KARTU)</span>
                <span className="text-[var(--color-understanding)] text-base font-black">
                  {Math.round(sfxVolume * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={sfxVolume}
                onChange={(e) =>
                  handleSliderChange(setSfxVolume, parseFloat(e.target.value))
                }
                className="w-full accent-[var(--color-understanding)] cursor-pointer h-2.5 bg-[var(--color-peanut-tan)]/40 rounded-full"
              />
            </div>
          </div>

          {/* Ambience Preset Selector */}
          <div>
            <label className="text-xs font-black text-[var(--color-coffee-umber)] mb-2.5 block uppercase tracking-wider">
              PRESET SUASANA NUGAS (AMBIENCE)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    soundManager.playCue('select');
                    setAmbiencePreset(p);
                  }}
                  className={`p-3.5 rounded-xl text-sm font-bold text-left border transition-all cursor-pointer relative overflow-hidden flat-sheen ${
                    ambiencePreset === p
                      ? 'bg-[var(--color-coffee-roast)] text-white border-[var(--color-coffee-roast)] font-black'
                      : 'bg-[var(--color-paper-card)] border-[var(--color-coffee-umber)]/25 text-[var(--color-coffee-roast)] hover:border-[var(--color-coffee-roast)]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Opsi Cerita & Dialog Visual Novel */}
          <div className="p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 flex items-center justify-between shadow-xs">
            <div>
              <span className="text-xs font-black text-[var(--color-coffee-roast)] uppercase tracking-wider block">
                CERITA & DIALOG VISUAL NOVEL
              </span>
              <span className="text-[11px] font-bold text-[var(--color-coffee-umber)] block mt-0.5">
                {isStoryEnabled
                  ? 'Aktif: Prolog awal, transisi babak, dan epilog cerita akan selalu ditayangkan.'
                  : 'Dilewati: Langsung masuk ke meja belajar tanpa jeda adegan cerita.'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                soundManager.playCue(isStoryEnabled ? 'toggle-off' : 'toggle-on');
                toggleStoryEnabled();
              }}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border transition-all cursor-pointer shadow-xs active:scale-95 ${
                isStoryEnabled
                  ? 'bg-[#2D6A4F] text-[#FAF6EE] border-[#81C784]'
                  : 'bg-[#991B1B] text-[#FAF6EE] border-[#F87171]'
              }`}
            >
              {isStoryEnabled ? 'Cerita Aktif' : 'Lewati Cerita'}
            </button>
          </div>

          {/* Opsi Tampilan & Layar Penuh (Fullscreen) */}
          <div className="p-4 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 flex items-center justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[var(--color-coffee-roast)] uppercase tracking-wider block">
                  TAMPILAN & LAYAR PENUH (FULLSCREEN)
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-[#EADBCE] text-[#3D2614] border border-[#CBB59D]">
                  {isFullscreen ? 'Aktif' : 'Nonaktif'}
                </span>
              </div>
              <span className="text-[11px] font-bold text-[var(--color-coffee-umber)] block mt-0.5">
                {isFullscreen
                  ? 'Layar penuh sedang aktif. Browser chrome dan address bar disembunyikan.'
                  : 'Aktifkan untuk menyembunyikan bilah peramban dan memaksimalkan ruang meja belajar.'}
              </span>
              {!isFullscreenSupported() && (
                <span className="text-[10px] font-bold text-amber-800 block mt-1 italic">
                  * Catatan iOS Safari (iPhone): Tambahkan web ke Home Screen ('Add to Home Screen') untuk mode layar penuh tanpa navigasi Safari.
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={async () => {
                soundManager.playCue(isFullscreen ? 'toggle-off' : 'toggle-on');
                await toggleFullscreen();
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-black uppercase tracking-wider border transition-all cursor-pointer shadow-xs active:scale-95 flex items-center gap-1.5 shrink-0 ml-3 ${
                isFullscreen
                  ? 'bg-[#2D6A4F] text-[#FAF6EE] border-[#81C784]'
                  : 'bg-[var(--color-coffee-roast)] text-[#FAF6EE] border-[var(--color-coffee-umber)]'
              }`}
            >
              {isFullscreen ? <Minimize size={14} /> : <Maximize size={14} />}
              <span>{isFullscreen ? 'Keluar Fullscreen' : 'Masuk Fullscreen'}</span>
            </button>
          </div>

          {/* Toggles & Reset */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--color-coffee-umber)]/20 text-sm font-bold">
            <div className="flex gap-5">
              <label className="flex items-center gap-2.5 cursor-pointer text-[var(--color-coffee-roast)]">
                <input
                  type="checkbox"
                  checked={isMuted}
                  onChange={() => {
                    if (isMuted) soundManager.playCue('toggle-on');
                    else soundManager.playCue('toggle-off');
                    toggleMute();
                  }}
                  className="w-4 h-4 accent-[var(--color-stress)]"
                />
                Bisukan Suara (Mute)
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer text-[var(--color-coffee-roast)]">
                <input
                  type="checkbox"
                  checked={isFocusDucking}
                  onChange={() => {
                    soundManager.playCue(!isFocusDucking ? 'toggle-on' : 'toggle-off');
                    toggleFocusDucking();
                  }}
                  className="w-4 h-4 accent-[var(--color-energy)]"
                />
                Focus Ducking
              </label>
            </div>
            <button
              onClick={() => {
                soundManager.playCue('undo');
                resetToDefaults();
              }}
              className="text-xs font-bold text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw size={15} />
              <span>Reset Default</span>
            </button>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
