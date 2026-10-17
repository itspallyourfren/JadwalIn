// src/components/EndingGalleryModal.tsx - Anime RPG Ending Codex & 10 Endings Showcase
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Lock, CheckCircle2, X, Sparkles, AlertCircle } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { soundManager } from './AudioPlayer';
import endingJson from '../data/ending.json';
import type { EndingData, EndingId } from '../data/types';
import { useGameStore } from '../store/useGameStore';

interface EndingGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIER_COLORS: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  S: {
    bg: 'bg-amber-400/25',
    text: 'text-amber-300',
    border: 'border-amber-400/70',
    glow: 'shadow-[0_0_18px_rgba(251,191,36,0.35)]',
  },
  A: {
    bg: 'bg-sky-400/25',
    text: 'text-sky-300',
    border: 'border-sky-400/70',
    glow: 'shadow-[0_0_15px_rgba(56,189,248,0.3)]',
  },
  B: {
    bg: 'bg-emerald-400/25',
    text: 'text-emerald-300',
    border: 'border-emerald-400/70',
    glow: 'shadow-[0_0_12px_rgba(52,211,153,0.25)]',
  },
  C: {
    bg: 'bg-slate-400/25',
    text: 'text-slate-300',
    border: 'border-slate-400/60',
    glow: 'shadow-[0_0_10px_rgba(148,163,184,0.2)]',
  },
  F: {
    bg: 'bg-rose-500/25',
    text: 'text-rose-400',
    border: 'border-rose-500/70',
    glow: 'shadow-[0_0_14px_rgba(244,63,94,0.3)]',
  },
};

export const EndingGalleryModal: React.FC<EndingGalleryModalProps> = ({ isOpen, onClose }) => {
  const archive = useGameStore((s) => s.archive);
  const [selectedEndingId, setSelectedEndingId] = useState<EndingId>('END_01');

  if (!isOpen) return null;

  const allEndings = endingJson as EndingData[];

  // Set of unlocked ending IDs from player's archive
  const unlockedEndingIds = new Set<string>(
    (archive?.completedRuns ?? []).map((r) => r.endingId)
  );

  const selectedEnding =
    allEndings.find((e) => e.id === selectedEndingId) ?? allEndings[0];
  const isSelectedUnlocked = unlockedEndingIds.has(selectedEnding.id);
  const selectedTier = TIER_COLORS[selectedEnding.tierRank] ?? TIER_COLORS.C;

  const totalUnlocked = allEndings.filter((e) => unlockedEndingIds.has(e.id)).length;

  return (
    <ModalBackdrop zIndex="z-[130]" onClose={onClose}>
      <div className="relative w-[1240px] max-w-[96vw] max-h-[92vh] select-none">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full shadow-2xl"
          innerClassName="p-7 flex flex-col gap-4 max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-sm">
                <Trophy size={22} />
              </div>
              <div>
                <span className="text-xs font-black text-amber-300 tracking-wider uppercase">
                  ENSIKLOPEDIA CAPAIAN MAHASISWA
                </span>
                <h2 className="text-2xl font-black text-white mt-0.5 flex items-center gap-2.5">
                  <span>Galeri 10 Ending Semester</span>
                  <span className="text-sm font-extrabold text-[var(--color-blue-sky)] px-2.5 py-0.5 rounded-lg bg-[var(--color-blue-core)]/40 border border-[var(--color-blue-sky)]/30">
                    {totalUnlocked}/10 Terbuka
                  </span>
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                soundManager.playSfx('close');
                onClose();
              }}
              className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-white cursor-pointer transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          {/* Main 2-Column Body */}
          <div className="grid grid-cols-12 gap-5 flex-1 min-h-[480px] overflow-hidden">
            {/* Left Column: 10 Endings List (5 Cols) */}
            <div className="col-span-5 flex flex-col gap-2 overflow-y-auto pr-1.5 max-h-[510px]">
              {allEndings.map((ending) => {
                const isUnlocked = unlockedEndingIds.has(ending.id);
                const isSelected = ending.id === selectedEndingId;
                const tier = TIER_COLORS[ending.tierRank] ?? TIER_COLORS.C;

                return (
                  <motion.button
                    key={ending.id}
                    type="button"
                    whileHover={{ scale: 1.01, x: 2 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => {
                      soundManager.playSfx('hover');
                      setSelectedEndingId(ending.id as EndingId);
                    }}
                    className={`w-full p-3 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[var(--color-blue-core)]/60 border-amber-400 shadow-[0_0_16px_rgba(251,191,36,0.25)]'
                        : isUnlocked
                        ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                        : 'bg-black/30 border-white/5 opacity-60 hover:opacity-80'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Tier Badge */}
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center font-black text-sm shrink-0 ${tier.bg} ${tier.border} ${tier.text}`}
                      >
                        {ending.tierRank}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-white/50">
                            {ending.id}
                          </span>
                          <span
                            className={`text-[10px] font-black uppercase px-1.5 py-0.2 rounded border ${
                              ending.category === 'Victory'
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                                : 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                            }`}
                          >
                            {ending.category === 'Victory' ? 'Lulus' : 'Gugur'}
                          </span>
                        </div>
                        <h4 className="text-sm font-extrabold text-white truncate mt-0.5">
                          {isUnlocked ? ending.title : '??? (Terkunci)'}
                        </h4>
                      </div>
                    </div>

                    {/* Status Icon */}
                    <div className="shrink-0">
                      {isUnlocked ? (
                        <CheckCircle2 size={18} className="text-emerald-400" />
                      ) : (
                        <Lock size={16} className="text-white/40" />
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Column: Detail Panel (7 Cols) */}
            <div className="col-span-7 flex flex-col justify-between p-6 bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden relative">
              {/* Subtle Ambient Radial Glow */}
              <div
                className={`absolute -top-16 -right-16 w-60 h-60 rounded-full blur-[70px] pointer-events-none opacity-25 ${
                  selectedEnding.category === 'Victory' ? 'bg-amber-400' : 'bg-rose-500'
                }`}
              />

              <div className="space-y-4 relative z-10">
                {/* Header Detail: Ending Title & Tier */}
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-mono font-black text-amber-300 px-2 py-0.5 rounded bg-amber-400/15 border border-amber-400/30">
                        {selectedEnding.id}
                      </span>
                      <span
                        className={`text-xs font-black uppercase px-2.5 py-0.5 rounded-md border ${
                          selectedEnding.category === 'Victory'
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                            : 'bg-rose-500/20 text-rose-300 border-rose-400/40'
                        }`}
                      >
                        {selectedEnding.category === 'Victory' ? 'SEMESTER LULUS' : 'SEMESTER GUGUR'}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black text-white leading-tight">
                      {isSelectedUnlocked ? selectedEnding.title : 'ENDING TERKUNCI'}
                    </h3>
                  </div>

                  {/* Tier Rank Hexagon */}
                  <div
                    className={`w-16 h-16 rounded-2xl border-2 flex flex-col items-center justify-center shrink-0 ${selectedTier.bg} ${selectedTier.border} ${selectedTier.glow}`}
                  >
                    <span className={`text-2xl font-black leading-none ${selectedTier.text}`}>
                      {selectedEnding.tierRank}
                    </span>
                    <span className="text-[9px] font-black tracking-widest uppercase text-white/70 mt-0.5">
                      TIER
                    </span>
                  </div>
                </div>

                {/* Requirements Card */}
                <div className="p-4 rounded-2xl bg-black/25 border border-white/10 space-y-2.5">
                  <span className="text-xs font-black text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={14} />
                    <span>SYARAT KETENTUAN KELULUSAN</span>
                  </span>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex justify-between">
                      <span className="text-white/60">Target TA:</span>
                      <strong className="text-white">
                        {String(selectedEnding.finalProjectReq) === '1'
                          ? '100% Tuntas'
                          : String(selectedEnding.finalProjectReq)}
                      </strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex justify-between">
                      <span className="text-white/60">Target IPK:</span>
                      <strong className="text-white">{selectedEnding.gpaReq}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex justify-between">
                      <span className="text-white/60">Target Joy:</span>
                      <strong className="text-white">{selectedEnding.joyReq}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 flex justify-between">
                      <span className="text-white/60">Batas Stres:</span>
                      <strong className="text-white">{selectedEnding.stressReq}</strong>
                    </div>
                  </div>

                  {selectedEnding.specialReq !== '-' && (
                    <div className="p-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-xs text-amber-200">
                      <strong className="text-amber-300 mr-1.5">Kondisi Khusus:</strong>
                      {selectedEnding.specialReq}
                    </div>
                  )}
                </div>

                {/* Epilogue Story (Unlocked vs Locked) */}
                {isSelectedUnlocked ? (
                  <div className="space-y-3">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 max-h-40 overflow-y-auto">
                      <span className="text-xs font-black text-white/50 uppercase tracking-wider block mb-1">
                        Kilas Balik Narasi
                      </span>
                      <p className="text-sm text-slate-200 leading-relaxed font-medium">
                        "{selectedEnding.epilogue}"
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-sky-950/40 border border-sky-400/30 text-xs text-sky-200">
                      <strong className="text-sky-300 mr-1.5">Refleksi:</strong>
                      {selectedEnding.reflection}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl bg-black/40 border border-dashed border-white/15 text-center flex flex-col items-center justify-center gap-2">
                    <Lock size={28} className="text-amber-400/70 mb-1" />
                    <h5 className="text-sm font-bold text-white">
                      Dokumen Ending Ini Belum Terbuka
                    </h5>
                    <p className="text-xs text-white/60 max-w-md">
                      Selesaikan semester dengan memenuhi parameter di atas untuk membuka kilas balik epilog narasi dan refleksi resmi di galeri ini.
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Note */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/50 relative z-10">
                <span className="flex items-center gap-1.5">
                  <AlertCircle size={14} className="text-sky-300" />
                  <span>Koleksi otomatis tersimpan permanen di arsip browser.</span>
                </span>
                <span className="font-bold text-amber-300">
                  {isSelectedUnlocked ? 'STATUS: TERBUKA' : 'STATUS: TERKUNCI'}
                </span>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
