// src/screens/CharacterSelectScreen.tsx - PG-02 Hero Character Selection with Integrated Podium Dock
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Check, X, ShieldAlert, Award } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { GlassPanel, shapeToClipPath } from '../components/GlassPanel';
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
    <div className="relative w-full h-full flex flex-col justify-between px-12 py-8 bg-[var(--color-blue-abyss)] overflow-hidden select-none">
      {/* Dynamic Crystal Backdrop based on Selected Character with Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
        >
          <CrystalBackdrop src={currentAsset.bg} />
        </motion.div>
      </AnimatePresence>

      {/* Depth Vignette on the Right Side (Stage Spotlight & Background Separation) */}
      <div className="absolute inset-y-0 right-0 w-[65%] bg-gradient-to-l from-[var(--color-blue-abyss)]/55 via-[var(--color-blue-abyss)]/30 to-transparent pointer-events-none z-10" />

      {/* A. Top Header */}
      <div className="relative z-30 flex items-center justify-between pb-2 shrink-0">
        <div className="flex items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.03, x: -3 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              soundManager.playSfx('click');
              onBack();
            }}
            className="cursor-pointer"
          >
            <GlassPanel
              shape="cutTR"
              tone="glass"
              className="w-52 h-11"
              innerClassName="flex items-center justify-center gap-2 px-3 text-xs font-bold text-[var(--color-ink)]"
            >
              <ArrowLeft size={16} />
              <span>KEMBALI KE MENU</span>
            </GlassPanel>
          </motion.button>

          <div>
            <h2 className="text-2xl font-black text-[var(--color-ink)] tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
              PILIH KARAKTER MAHASISWA
            </h2>
            <span className="text-xs text-[var(--color-ink-muted)] font-bold tracking-wider">
              FASE PERSIAPAN SEMESTER AKHIR
            </span>
          </div>
        </div>
      </div>

      {/* Main Content: Left Column Roster + Right Column Showcase & Integrated Podium Dock */}
      <div className="relative z-20 flex-1 flex gap-10 items-stretch min-h-0 my-auto">
        {/* B. Kolom Kiri: Roster Mahasiswa (3 Kolom × 2 Baris Parallelogram Hero Grid) */}
        <div className="w-[590px] shrink-0 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-5 px-1">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-3.5 bg-cyan-400 rounded-xs shadow-[0_0_8px_#38bdf8]" />
              <span className="text-xs font-black tracking-wider text-cyan-300 uppercase">
                ROSTER MAHASISWA
              </span>
            </div>
            <span className="text-[11px] font-bold text-[var(--color-ink-muted)]">
              6 PILIHAN
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3.5">
            {characters.map((c, i) => {
              const isSelected = i === selectedIdx;
              const asset = getCharacterAsset(c.id);

              return (
                <motion.div
                  key={c.id}
                  whileHover={{ scale: isSelected ? 1.05 : 1.025 }}
                  whileTap={{ scale: 0.98 }}
                  onMouseEnter={() => {
                    if (!isSelected) soundManager.playSfx('hover');
                  }}
                  onClick={() => handleSelect(i)}
                  animate={{
                    scale: isSelected ? 1.05 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`relative h-[255px] w-full cursor-pointer transition-all duration-200 ${
                    isSelected ? 'z-30' : 'z-10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <GlassPanel
                    shape="parallelogram"
                    tone={isSelected ? 'glass-strong' : 'glass'}
                    strokeColor={isSelected ? '#38bdf8' : undefined}
                    className={`w-full h-full transition-shadow duration-300 ${
                      isSelected ? 'shadow-[0_0_24px_rgba(56,189,248,0.45)]' : ''
                    }`}
                    innerClassName="flex flex-col justify-between overflow-hidden relative"
                  >
                    {/* Selected Bold Cyan Border Overlay following Parallelogram */}
                    {isSelected && (
                      <div
                        className="absolute inset-0 border-2 border-cyan-400/90 pointer-events-none z-30"
                        style={{
                          clipPath: 'polygon(6% 0, 100% 0, 94% 100%, 0 100%)',
                        }}
                      />
                    )}

                    {/* Selected Highlight Overlay */}
                    {isSelected && (
                      <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/20 via-transparent to-black/40 pointer-events-none z-10" />
                    )}

                    {/* Character Theme Color Subtle Tint */}
                    <div
                      className="absolute inset-0 opacity-15 pointer-events-none"
                      style={{ backgroundColor: asset.themeColor }}
                    />

                    {/* Active Geometric Badge "SELECTED" in top right corner */}
                    {isSelected && (
                      <div
                        className="absolute top-0 right-2 z-30 bg-cyan-400 text-[var(--color-blue-abyss)] px-2.5 py-0.5 text-[11px] font-black tracking-widest uppercase shadow-md flex items-center gap-1"
                        style={{ clipPath: 'polygon(0 0, 100% 0, 90% 100%, 10% 100%)' }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-950 animate-ping inline-block" />
                        <span>SELECTED</span>
                      </div>
                    )}

                    {/* Zoom Agresif Sprite (1.5x - 1.65x, fokus dada & wajah) */}
                    <div className="relative z-10 w-full h-[190px] overflow-hidden flex items-start justify-center pt-2">
                      <motion.img
                        src={asset.sprite}
                        alt={c.name}
                        animate={{
                          scale: isSelected ? 1.65 : 1.5,
                          y: isSelected ? -2 : 4,
                        }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        style={{ transformOrigin: 'top center' }}
                        className={`h-full w-auto max-w-none object-contain object-top pointer-events-none transition-all ${
                          isSelected
                            ? 'drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]'
                            : 'drop-shadow-md'
                        }`}
                      />
                    </div>

                    {/* Bottom: Gradient Plate with Name & Major */}
                    <div className="absolute inset-x-0 bottom-0 z-20 px-3.5 py-2.5 bg-gradient-to-t from-[var(--color-blue-abyss)]/95 via-[var(--color-blue-abyss)]/80 to-transparent">
                      {/* Active Cyan Accent Bar */}
                      {isSelected && (
                        <div className="absolute top-0 inset-x-3 h-0.5 bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />
                      )}
                      <h4 className="font-black text-base truncate leading-tight text-[var(--color-ink)] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                        {c.name}
                      </h4>
                      <p className="text-[11px] font-bold text-[var(--color-ink-muted)] truncate mt-0.5">
                        {c.major}
                      </p>
                    </div>
                  </GlassPanel>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* C & D. Kolom Kanan: Panggung Hero Showcase Masif + Integrated Podium Dock */}
        <div className="relative flex-1 flex flex-col justify-end h-full min-h-0">
          {/* C. Dedicated 1:1 Splash Art Stage */}
          {/* 1. Radial Stage Halo behind Splash Art */}
          <div
            className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-[100px] pointer-events-none transition-colors duration-500 z-0"
            style={{
              backgroundColor: currentAsset.themeColor,
              opacity: 0.35,
            }}
          />

          {/* 2. Holographic Floor Pod / Stage Disc below character feet */}
          <div className="absolute bottom-[115px] left-1/2 -translate-x-1/2 w-[620px] h-[70px] rounded-[100%] border-t-2 border-cyan-400/40 bg-gradient-to-b from-cyan-400/20 via-blue-500/10 to-transparent blur-[0.5px] shadow-[0_0_35px_rgba(56,189,248,0.25)] pointer-events-none z-10" />

          {/* Massive 1:1 Hero Splash Art */}
          <div className="absolute inset-x-0 bottom-4 top-0 flex items-center justify-center pointer-events-none z-10">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={currentAsset.splash}
                alt={current.name}
                initial={{ opacity: 0, scale: 0.96, x: 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.96, x: -24 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="h-[900px] max-h-[92%] w-auto aspect-square object-contain filter drop-shadow-[0_30px_60px_rgba(6,22,56,0.8)]"
              />
            </AnimatePresence>
          </div>

          {/* D. Integrated Hero Podium Dock (One-Piece Console at z-20) */}
          <div className="relative z-20 w-full mb-1">
            <GlassPanel
              shape="cutBoth"
              tone="glass-strong"
              className="w-full h-[126px]"
              innerClassName="flex items-stretch overflow-hidden p-0"
              style={{ clipPath: shapeToClipPath('cutBoth') }}
            >
              {/* KOLOM 1: IDENTITAS UTAMA (KIRI) */}
              <div className="flex-1 flex flex-col justify-center px-8 py-2.5 min-w-0 border-r border-white/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="min-w-0"
                  >
                    <div className="font-mono text-xs font-bold text-cyan-400 tracking-wider mb-1 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      <span>[{current.id}] · {current.mbti} · {current.totalSks} SKS</span>
                    </div>
                    <h3 className="text-3xl font-black text-white tracking-tight leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]">
                      {current.name}
                    </h3>
                    <p className="text-xs text-white/80 font-semibold truncate max-w-[340px] mt-0.5">
                      {current.faculty} — {current.major}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* KOLOM 2: 3 GAUGE VITALITAS TERUKUR (TENGAH) */}
              <div className="w-[360px] shrink-0 flex flex-col justify-center px-6 py-2.5 border-r border-white/10">
                <div className="space-y-1.5">
                  {/* Energi */}
                  <div className="flex items-center gap-2 text-[11px] font-black">
                    <span className="w-16 flex items-center gap-1 text-[var(--color-energy)]">
                      <span>⚡</span>
                      <span>ENERGI</span>
                    </span>
                    <div className="flex-1 h-2.5 bg-black/60 border border-white/10 rounded-full overflow-hidden p-0.5 shadow-inner">
                      <motion.div
                        className="h-full bg-[var(--color-energy)] rounded-full shadow-[0_0_8px_rgba(79,182,255,0.4)]"
                        initial={false}
                        animate={{ width: `${(current.initialEnergy / 10) * 100}%` }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                      />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${current.id}-energy`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="w-7 text-right text-white font-black text-xs"
                      >
                        {current.initialEnergy}/10
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Joy */}
                  <div className="flex items-center gap-2 text-[11px] font-black">
                    <span className="w-16 flex items-center gap-1 text-[var(--color-joy)]">
                      <span>✨</span>
                      <span>JOY</span>
                    </span>
                    <div className="flex-1 h-2.5 bg-black/60 border border-white/10 rounded-full overflow-hidden p-0.5 shadow-inner">
                      <motion.div
                        className="h-full bg-[var(--color-joy)] rounded-full shadow-[0_0_8px_rgba(255,201,58,0.4)]"
                        initial={false}
                        animate={{ width: `${(current.initialJoy / 10) * 100}%` }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                      />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${current.id}-joy`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="w-7 text-right text-white font-black text-xs"
                      >
                        {current.initialJoy}/10
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Stres */}
                  <div className="flex items-center gap-2 text-[11px] font-black">
                    <span className="w-16 flex items-center gap-1 text-[var(--color-stress)]">
                      <span>🔥</span>
                      <span>STRES</span>
                    </span>
                    <div className="flex-1 h-2.5 bg-black/60 border border-white/10 rounded-full overflow-hidden p-0.5 shadow-inner">
                      <motion.div
                        className="h-full bg-[var(--color-stress)] rounded-full shadow-[0_0_8px_rgba(255,90,110,0.4)]"
                        initial={false}
                        animate={{ width: `${(current.initialStress / 10) * 100}%` }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                      />
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={`${current.id}-stress`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="w-7 text-right text-white font-black text-xs"
                      >
                        {current.initialStress}/10
                      </motion.span>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Pemicu Modal Trait */}
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowTraitModal(true);
                  }}
                  className="inline-flex items-center gap-1.5 text-[11px] text-cyan-300 hover:text-white font-bold transition-colors cursor-pointer mt-1.5 group w-fit"
                >
                  <Sparkles size={13} className="text-cyan-400 group-hover:text-cyan-200 animate-pulse" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${current.id}-trait`}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 4 }}
                      transition={{ duration: 0.25 }}
                      className="truncate max-w-[280px]"
                    >
                      Lihat Efek Trait & Skripsi ({current.traitName})
                    </motion.span>
                  </AnimatePresence>
                  <span className="text-cyan-400 group-hover:translate-x-0.5 transition-transform text-xs">▶</span>
                </button>
              </div>

              {/* KOLOM 3: INTEGRATED CTA BUTTON (KANAN) */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleConfirm}
                className="relative shrink-0 min-w-[240px] h-full glass-primary sheen flex items-center justify-center gap-2.5 px-8 font-black text-white text-sm tracking-wider cursor-pointer border-l border-white/20 hover:brightness-110 active:brightness-95 transition-all"
              >
                <span>MASUK SEMESTER</span>
                <Play size={18} fill="currentColor" />
              </motion.button>
            </GlassPanel>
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
          >
            <GlassPanel
              shape="cutBoth"
              tone="glass-strong"
              className="w-[640px]"
              innerClassName="p-6 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-3">
                <div>
                  <span className="text-[11px] text-cyan-300 font-bold uppercase tracking-wider">
                    TRAIT MAHASISWA · {current.id}
                  </span>
                  <h3 className="font-black text-lg text-[var(--color-ink)]">
                    {current.name} — {current.traitName}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowTraitModal(false);
                  }}
                  className="p-1 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                <div className="p-3 bg-[var(--color-understanding)]/15 border border-[var(--color-understanding)]/40 rounded-lg">
                  <span className="text-[var(--color-understanding)] font-black flex items-center gap-1.5 mb-1">
                    <Check size={14} />
                    <span>TRAIT POSITIF</span>
                  </span>
                  <p className="text-[var(--color-ink)]">{current.positiveTrait}</p>
                </div>

                <div className="p-3 bg-[var(--color-stress)]/15 border border-[var(--color-stress)]/40 rounded-lg">
                  <span className="text-[var(--color-stress)] font-black flex items-center gap-1.5 mb-1">
                    <ShieldAlert size={14} />
                    <span>TRAIT NEGATIF</span>
                  </span>
                  <p className="text-[var(--color-ink)]">{current.negativeTrait}</p>
                </div>

                <div className="p-3 bg-[var(--color-accent-amber)]/15 border border-[var(--color-accent-amber)]/40 rounded-lg">
                  <span className="text-[var(--color-accent-amber)] font-black flex items-center gap-1.5 mb-1">
                    <Award size={14} />
                    <span>KEMUNCULAN TUGAS AKHIR (SKRIPSI)</span>
                  </span>
                  <p className="text-[var(--color-ink)]">{current.finalProjectSpawn}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-[var(--color-glass-edge-soft)] flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowTraitModal(false);
                  }}
                  className="cursor-pointer"
                >
                  <GlassPanel
                    shape="cutTR"
                    tone="glass-primary"
                    className="w-32 h-10"
                    innerClassName="flex items-center justify-center font-bold text-xs text-white"
                  >
                    Tutup Info
                  </GlassPanel>
                </motion.button>
              </div>
            </GlassPanel>
          </motion.div>
        </ModalBackdrop>
      )}
    </div>
  );
};
