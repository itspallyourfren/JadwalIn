// src/screens/CharacterSelectScreen.tsx - PG-02 Hero Character Selection with Integrated Podium Dock
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Check, X, ShieldAlert, Award } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { getCharacterAsset } from '../data/assetMap';
import karakterJson from '../data/karakter.json';
import type { CharacterData, CharacterId } from '../data/types';

interface CharacterSelectScreenProps {
  onSelectCharacter: (charId: CharacterId) => void;
  onBack: () => void;
}

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  onSelectCharacter,
  onBack,
}) => {
  const characters = karakterJson as CharacterData[];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showTraitModal, setShowTraitModal] = useState(false);

  const current = characters[selectedIdx];
  const currentAsset = getCharacterAsset(current.id);

  const handleSelect = (idx: number) => {
    soundManager.playSfx('click');
    setSelectedIdx(idx);
  };

  const handleConfirm = () => {
    soundManager.playSfx('success');
    onSelectCharacter(current.id);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-12 py-8 bg-[var(--color-paper-cream)] overflow-hidden select-none">
      {/* Dynamic Backdrop based on Selected Character */}
      <div className="absolute inset-0 pointer-events-none">
        <CrystalBackdrop src={currentAsset.bg} />
      </div>

      {/* A. Top Header */}
      <div className="relative z-30 flex items-center justify-between pb-2 shrink-0">
        <div className="flex items-center gap-6">
          <button
            onClick={() => {
              soundManager.playSfx('click');
              onBack();
            }}
            className="px-5 h-11 rounded-xl bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-light)] border border-[var(--color-coffee-umber)]/30 text-[var(--color-coffee-roast)] text-xs font-black flex items-center gap-2 cursor-pointer transition-colors flat-sheen"
          >
            <ArrowLeft size={16} />
            <span>KEMBALI KE MENU</span>
          </button>

          <div>
            <h2 className="text-2xl font-black text-[var(--color-coffee-roast)] tracking-wide">
              PILIH KARAKTER MAHASISWA
            </h2>
            <span className="text-xs text-[var(--color-coffee-umber)] font-bold tracking-wider">
              FASE PERSIAPAN SEMESTER AKHIR
            </span>
          </div>
        </div>
      </div>

      {/* Main Content: Left Column Roster + Right Column Showcase & Integrated Podium Dock */}
      <div className="relative z-20 flex-1 flex gap-8 items-stretch min-h-0 my-auto">
        {/* B. Kolom Kiri: Roster Mahasiswa (3 Kolom × 2 Baris Grid) */}
        <div className="w-[560px] shrink-0 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-3 px-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black tracking-wider text-[var(--color-burden)] uppercase">
                ROSTER MAHASISWA
              </span>
            </div>
            <span className="text-xs font-bold text-[var(--color-coffee-umber)]">
              6 PILIHAN
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {characters.map((c, i) => {
              const isSelected = i === selectedIdx;
              const asset = getCharacterAsset(c.id);

              return (
                <div
                  key={c.id}
                  onMouseEnter={() => {
                    if (!isSelected) soundManager.playSfx('hover');
                  }}
                  onClick={() => handleSelect(i)}
                  className={`relative h-[240px] w-full cursor-pointer transition-all duration-150 rounded-2xl overflow-hidden border-2 flex flex-col justify-between ${
                    isSelected
                      ? 'border-[var(--color-coffee-roast)] bg-[var(--color-paper-light)] z-20 shadow-md'
                      : 'border-[var(--color-coffee-umber)]/25 bg-[var(--color-paper-card)] hover:border-[var(--color-coffee-umber)]/50 z-10'
                  }`}
                >
                  {/* Active Selected Badge */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 z-30 bg-[var(--color-coffee-roast)] text-white px-2 py-0.5 text-[10px] font-black tracking-widest uppercase rounded">
                      PILIHAN
                    </div>
                  )}

                  {/* Sprite */}
                  <div className="relative z-10 w-full h-[175px] overflow-hidden flex items-start justify-center pt-2">
                    <img
                      src={asset.sprite}
                      alt={c.name}
                      className="h-full w-auto max-w-none object-contain object-top pointer-events-none scale-125"
                    />
                  </div>

                  {/* Bottom: Name & Major Card */}
                  <div className="relative z-20 px-3 py-2 bg-[var(--color-paper-card)] border-t border-[var(--color-coffee-umber)]/15">
                    <h4 className="font-black text-sm truncate leading-tight text-[var(--color-coffee-roast)]">
                      {c.name}
                    </h4>
                    <p className="text-[11px] font-bold text-[var(--color-coffee-umber)] truncate mt-0.5">
                      {c.major}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        {/* C & D. Kolom Kanan: Panggung Hero Showcase + Integrated Podium Dock */}
        <div className="relative flex-1 flex flex-col justify-end h-full min-h-0">
          {/* Massive 1:1 Hero Splash Art */}
          <div className="absolute inset-x-0 bottom-4 top-0 flex items-center justify-center pointer-events-none z-10">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={currentAsset.splash}
                alt={current.name}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="h-[900px] max-h-[92%] w-auto aspect-square object-contain"
              />
            </AnimatePresence>
          </div>

          {/* D. Integrated Hero Podium Dock */}
          <div className="relative z-20 w-full mb-1">
            <div className="w-full h-[135px] bg-[var(--color-paper-card)] border-2 border-[var(--color-coffee-umber)]/30 rounded-2xl flex items-stretch overflow-hidden">
              {/* KOLOM 1: IDENTITAS UTAMA (KIRI) */}
              <div className="flex-1 flex flex-col justify-center px-7 py-3 min-w-0 border-r border-[var(--color-coffee-umber)]/20">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="min-w-0"
                  >
                    <div className="text-xs font-black text-[var(--color-burden)] tracking-wider mb-0.5 flex items-center gap-1.5 uppercase">
                      <span>[{current.id}] · {current.mbti} · {current.totalSks} SKS</span>
                    </div>
                    <h3 className="text-3xl font-black text-[var(--color-coffee-roast)] tracking-tight leading-tight">
                      {current.name}
                    </h3>
                    <p className="text-xs text-[var(--color-coffee-umber)] font-bold truncate max-w-[340px] mt-0.5">
                      {current.faculty} — {current.major}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* KOLOM 2: 3 GAUGE VITALITAS TERUKUR (TENGAH) */}
              <div className="w-[360px] shrink-0 flex flex-col justify-center px-5 py-3 border-r border-[var(--color-coffee-umber)]/20">
                <div className="space-y-1.5">
                  {/* Energi */}
                  <div className="flex items-center gap-2 text-xs font-black">
                    <span className="w-16 flex items-center gap-1 text-[var(--color-energy)]">
                      <span>⚡</span>
                      <span>ENERGI</span>
                    </span>
                    <div className="flex-1 h-2.5 bg-[var(--color-peanut-tan)]/40 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-energy)] rounded-full transition-all duration-300"
                        style={{ width: `${(current.initialEnergy / 10) * 100}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[var(--color-coffee-roast)] font-black text-xs">
                      {current.initialEnergy}/10
                    </span>
                  </div>

                  {/* Joy */}
                  <div className="flex items-center gap-2 text-xs font-black">
                    <span className="w-16 flex items-center gap-1 text-[var(--color-joy)]">
                      <span>★</span>
                      <span>JOY</span>
                    </span>
                    <div className="flex-1 h-2.5 bg-[var(--color-peanut-tan)]/40 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-joy)] rounded-full transition-all duration-300"
                        style={{ width: `${(current.initialJoy / 10) * 100}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[var(--color-coffee-roast)] font-black text-xs">
                      {current.initialJoy}/10
                    </span>
                  </div>

                  {/* Stres */}
                  <div className="flex items-center gap-2 text-xs font-black">
                    <span className="w-16 flex items-center gap-1 text-[var(--color-stress)]">
                      <span>⚠</span>
                      <span>STRES</span>
                    </span>
                    <div className="flex-1 h-2.5 bg-[var(--color-peanut-tan)]/40 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[var(--color-stress)] rounded-full transition-all duration-300"
                        style={{ width: `${(current.initialStress / 10) * 100}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-[var(--color-coffee-roast)] font-black text-xs">
                      {current.initialStress}/10
                    </span>
                  </div>
                </div>

                {/* Pemicu Modal Trait */}
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowTraitModal(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] font-bold transition-colors cursor-pointer mt-1.5 w-fit"
                >
                  <Sparkles size={14} className="text-[var(--color-burden)]" />
                  <span className="truncate max-w-[280px]">
                    Lihat Efek Trait & Skripsi ({current.traitName})
                  </span>
                  <span className="text-[var(--color-coffee-umber)] text-xs">▶</span>
                </button>
              </div>

              {/* KOLOM 3: INTEGRATED CTA BUTTON (KANAN) */}
              <button
                onClick={handleConfirm}
                className="relative shrink-0 min-w-[220px] h-full bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] flex items-center justify-center gap-2.5 px-6 font-black text-white text-base tracking-wider cursor-pointer transition-colors flat-sheen"
              >
                <span>MASUK SEMESTER</span>
                <Play size={18} fill="currentColor" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* E. Trait & Skripsi Pop-Up Modal */}
      {showTraitModal && (
        <ModalBackdrop zIndex="z-50" onClose={() => setShowTraitModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-[720px]"
          >
            <GlassPanel
              shape="cutBoth"
              tone="glass-strong"
              className="w-full"
              innerClassName="p-7 flex flex-col gap-4 text-[var(--color-coffee-roast)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-3">
                <div>
                  <span className="text-xs text-[var(--color-burden)] font-black uppercase tracking-wider">
                    TRAIT MAHASISWA · {current.id}
                  </span>
                  <h3 className="font-black text-2xl text-[var(--color-coffee-roast)]">
                    {current.name} — {current.traitName}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowTraitModal(false);
                  }}
                  className="p-1.5 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] border border-[var(--color-coffee-umber)]/20 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-understanding)]/30 rounded-xl">
                  <span className="text-[var(--color-understanding)] font-black flex items-center gap-1.5 mb-1 text-xs">
                    <Check size={14} />
                    <span>TRAIT POSITIF</span>
                  </span>
                  <p className="text-[var(--color-coffee-roast)] font-medium">{current.positiveTrait}</p>
                </div>

                <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-stress)]/30 rounded-xl">
                  <span className="text-[var(--color-stress)] font-black flex items-center gap-1.5 mb-1 text-xs">
                    <ShieldAlert size={14} />
                    <span>TRAIT NEGATIF</span>
                  </span>
                  <p className="text-[var(--color-coffee-roast)] font-medium">{current.negativeTrait}</p>
                </div>

                <div className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-accent-amber)]/40 rounded-xl">
                  <span className="text-[var(--color-accent-amber)] font-black flex items-center gap-1.5 mb-1 text-xs">
                    <Award size={14} />
                    <span>KEMUNCULAN TUGAS AKHIR (SKRIPSI)</span>
                  </span>
                  <p className="text-[var(--color-coffee-roast)] font-medium">{current.finalProjectSpawn}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--color-coffee-umber)]/20 flex justify-end">
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowTraitModal(false);
                  }}
                  className="px-6 h-11 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white text-xs font-black rounded-xl cursor-pointer transition-colors flat-sheen"
                >
                  Tutup Info
                </button>
              </div>
            </GlassPanel>
          </motion.div>
        </ModalBackdrop>
      )}
    </div>
  );
};
