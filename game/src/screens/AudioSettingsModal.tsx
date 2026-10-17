// src/screens/AudioSettingsModal.tsx - PG-09 Audio Settings Modal with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, X, RotateCcw } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import type { AmbiencePreset } from '../data/types';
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
    setMasterVolume,
    setBgmVolume,
    setSfxVolume,
    toggleMute,
    setAmbiencePreset,
    toggleFocusDucking,
    resetToDefaults,
  } = useSettingsStore();

  const handleSliderChange = (setter: (v: number) => void, val: number) => {
    setter(val);
    soundManager.playSfx('click');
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
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3">
              <Volume2 size={26} className="text-[var(--color-blue-sky)]" />
              <h3 className="font-black text-2xl text-[var(--color-ink)] tracking-wide">
                PENGATURAN SUARA & SUASANA
              </h3>
            </div>
            <button
              onClick={() => {
                soundManager.playSfx('click');
                onClose();
              }}
              className="p-2 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              <X size={24} />
            </button>
          </div>

          {/* Volume Sliders */}
          <div className="flex flex-col gap-5 text-sm font-extrabold text-[var(--color-ink)]">
            <div>
              <div className="flex justify-between mb-1.5">
                <span>VOLUME MASTER</span>
                <span className="text-[var(--color-blue-sky)] text-base font-black">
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
                className="w-full accent-[var(--color-blue-sky)] cursor-pointer h-3 bg-black/40 rounded-full"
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
                className="w-full accent-[var(--color-accent-amber)] cursor-pointer h-3 bg-black/40 rounded-full"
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
                className="w-full accent-[var(--color-understanding)] cursor-pointer h-3 bg-black/40 rounded-full"
              />
            </div>
          </div>

          {/* Ambience Preset Selector */}
          <div>
            <label className="text-xs font-black text-[var(--color-ink-muted)] mb-2.5 block uppercase tracking-wider">
              PRESET SUASANA NUGAS (AMBIENCE)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    soundManager.playSfx('click');
                    setAmbiencePreset(p);
                  }}
                  className={`p-4 rounded-xl text-sm font-bold text-left border transition-all cursor-pointer ${
                    ambiencePreset === p
                      ? 'bg-[var(--color-blue-sky)]/20 border-[var(--color-blue-sky)] text-[var(--color-blue-sky)] font-black'
                      : 'bg-white/5 border-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles & Reset */}
          <div className="flex items-center justify-between pt-4 border-t border-[var(--color-glass-edge-soft)] text-sm font-bold">
            <div className="flex gap-5">
              <label className="flex items-center gap-2.5 cursor-pointer text-[var(--color-ink)]">
                <input
                  type="checkbox"
                  checked={isMuted}
                  onChange={() => {
                    soundManager.playSfx('click');
                    toggleMute();
                  }}
                  className="w-4 h-4 accent-[var(--color-stress)]"
                />
                Bisukan Suara (Mute)
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer text-[var(--color-ink)]">
                <input
                  type="checkbox"
                  checked={isFocusDucking}
                  onChange={() => {
                    soundManager.playSfx('click');
                    toggleFocusDucking();
                  }}
                  className="w-4 h-4 accent-[var(--color-blue-sky)]"
                />
                Focus Ducking
              </label>
            </div>
            <button
              onClick={() => {
                soundManager.playSfx('click');
                resetToDefaults();
              }}
              className="text-xs font-bold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw size={16} />
              <span>Reset Default</span>
            </button>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
