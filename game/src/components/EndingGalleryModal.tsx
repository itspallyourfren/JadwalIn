// src/components/EndingGalleryModal.tsx - Student Notebook Ending Codex & 10 Endings Showcase
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Lock, CheckCircle2, X, Sparkles, AlertCircle } from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { soundManager } from './AudioPlayer';
import endingJson from '../data/ending.json';
import type { EndingData, EndingId } from '../data/types';
import { useGameStore } from '../store/useGameStore';

interface EndingGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIER_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  S: {
    bg: 'bg-[#FEF3C7]',
    text: 'text-[#92400E]',
    border: 'border-[#FDE68A]',
  },
  A: {
    bg: 'bg-[#E0F2FE]',
    text: 'text-[#075985]',
    border: 'border-[#BAE6FD]',
  },
  B: {
    bg: 'bg-[#E8F5E9]',
    text: 'text-[#2D5A27]',
    border: 'border-[#C8E6C9]',
  },
  C: {
    bg: 'bg-[#EADBCE]',
    text: 'text-[#5C3D24]',
    border: 'border-[#CBB59D]',
  },
  F: {
    bg: 'bg-[#FEE2E2]',
    text: 'text-[#991B1B]',
    border: 'border-[#FECACA]',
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
      <div className="relative w-[1280px] max-w-[95%] h-[880px] max-h-[920px] select-none bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl shadow-2xl p-7 flex flex-col gap-4 text-[#3D2614]">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#B45309]">
              <Trophy size={22} />
            </div>
            <div>
              <span className="text-xs font-black text-[#8C6D52] tracking-wider uppercase">
                ENSIKLOPEDIA CAPAIAN MAHASISWA
              </span>
              <h2 className="text-2xl font-black text-[#3D2614] mt-0.5 flex items-center gap-2.5">
                <span>Galeri 10 Ending Semester</span>
                <span className="text-sm font-extrabold text-[#5C3D24] px-2.5 py-0.5 rounded-lg bg-[#EADBCE] border border-[#CBB59D]">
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
            className="p-1.5 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D24] hover:text-[#3D2614] cursor-pointer transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Main 2-Column Body */}
        <div className="grid grid-cols-12 gap-6 flex-1 min-h-0 overflow-hidden">
          {/* Left Column: 10 Endings List (5 Cols) */}
          <div className="col-span-5 flex flex-col gap-2.5 overflow-y-auto pr-2 h-full">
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
                      ? 'bg-[#FAF6EE] border-2 border-[#3D2614] shadow-sm'
                      : isUnlocked
                      ? 'bg-[#F4EBE1] border border-[#D4C3A3] hover:border-[#8C6D52]'
                      : 'bg-[#EADBCE]/50 border border-[#D4C3A3]/60 opacity-60 hover:opacity-80'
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
                        <span className="text-xs font-bold text-[#8C6D52]">
                          Ending {parseInt(ending.id.replace('END_', ''), 10)}
                        </span>
                        <span
                          className={`text-[10px] font-black uppercase px-1.5 py-0.2 rounded border ${
                            ending.category === 'Victory'
                              ? 'bg-[#E8F5E9] text-[#2D5A27] border border-[#C8E6C9]'
                              : 'bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]'
                          }`}
                        >
                          {ending.category === 'Victory' ? 'Lulus' : 'Gugur'}
                        </span>
                      </div>
                      <h4 className="text-sm font-extrabold text-[#3D2614] truncate mt-0.5">
                        {isUnlocked ? ending.title : '??? (Terkunci)'}
                      </h4>
                    </div>
                  </div>

                  {/* Status Icon */}
                  <div className="shrink-0">
                    {isUnlocked ? (
                      <CheckCircle2 size={18} className="text-[#2D5A27]" />
                    ) : (
                      <Lock size={16} className="text-[#8C6D52]" />
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Detail Panel (7 Cols) */}
          <div className="col-span-7 flex flex-col justify-between p-6 bg-[#F4EBE1] border border-[#D4C3A3] rounded-2xl overflow-y-auto h-full relative">
            <div className="space-y-4 relative z-10">
              {/* Header Detail: Ending Title & Tier */}
              <div className="flex items-start justify-between gap-4 border-b border-[#D4C3A3] pb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-black text-[#5C3D24] px-2 py-0.5 rounded bg-[#EADBCE] border border-[#CBB59D]">
                      Ending {parseInt(selectedEnding.id.replace('END_', ''), 10)}
                    </span>
                    <span
                      className={`text-xs font-black uppercase px-2.5 py-0.5 rounded-md border ${
                        selectedEnding.category === 'Victory'
                          ? 'bg-[#E8F5E9] text-[#2D5A27] border border-[#C8E6C9]'
                          : 'bg-[#FEE2E2] text-[#991B1B] border border-[#FECACA]'
                      }`}
                    >
                      {selectedEnding.category === 'Victory' ? 'SEMESTER LULUS' : 'SEMESTER GUGUR'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#3D2614] leading-tight">
                    {isSelectedUnlocked ? selectedEnding.title : 'CAPAIAN TERKUNCI'}
                  </h3>
                </div>

                {/* Tier Rank Box */}
                <div
                  className={`w-16 h-16 rounded-xl border-2 flex flex-col items-center justify-center shrink-0 ${selectedTier.bg} ${selectedTier.border}`}
                >
                  <span className={`text-2xl font-black leading-none ${selectedTier.text}`}>
                    {selectedEnding.tierRank}
                  </span>
                  <span className="text-[9px] font-black tracking-widest uppercase text-[#8C6D52] mt-0.5">
                    TIER
                  </span>
                </div>
              </div>

              {/* Requirements Card */}
              <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-2.5">
                <span className="text-xs font-black text-[#5C3D24] uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles size={14} />
                  <span>SYARAT KETENTUAN KELULUSAN</span>
                </span>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 rounded-lg bg-[#F4EBE1] border border-[#D4C3A3] flex justify-between">
                    <span className="text-[#8C6D52]">Target TA:</span>
                    <strong className="text-[#3D2614]">
                      {String(selectedEnding.finalProjectReq) === '1'
                        ? '100% Tuntas'
                        : String(selectedEnding.finalProjectReq)}
                    </strong>
                  </div>
                  <div className="p-2 rounded-lg bg-[#F4EBE1] border border-[#D4C3A3] flex justify-between">
                    <span className="text-[#8C6D52]">Target IPK:</span>
                    <strong className="text-[#3D2614]">{selectedEnding.gpaReq}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-[#F4EBE1] border border-[#D4C3A3] flex justify-between">
                    <span className="text-[#8C6D52]">Target Joy:</span>
                    <strong className="text-[#3D2614]">{selectedEnding.joyReq}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-[#F4EBE1] border border-[#D4C3A3] flex justify-between">
                    <span className="text-[#8C6D52]">Batas Stres:</span>
                    <strong className="text-[#3D2614]">{selectedEnding.stressReq}</strong>
                  </div>
                </div>

                {selectedEnding.specialReq !== '-' && (
                  <div className="p-2.5 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-xs text-[#92400E]">
                    <strong className="text-[#92400E] mr-1.5 font-bold">Kondisi Khusus:</strong>
                    {selectedEnding.specialReq}
                  </div>
                )}
              </div>

              {/* Epilogue Story (Unlocked vs Locked) */}
              {isSelectedUnlocked ? (
                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] max-h-40 overflow-y-auto">
                    <span className="text-xs font-black text-[#8C6D52] uppercase tracking-wider block mb-1">
                      Kilas Balik Narasi
                    </span>
                    <p className="text-sm text-[#3D2614] leading-relaxed font-medium italic">
                      "{selectedEnding.epilogue}"
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] text-xs text-[#075985]">
                    <strong className="text-[#075985] mr-1.5 font-bold">Refleksi:</strong>
                    {selectedEnding.reflection}
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-xl bg-[#FAF6EE] border-2 border-dashed border-[#D4C3A3] text-center flex flex-col items-center justify-center gap-2">
                  <Lock size={28} className="text-[#8C6D52] mb-1" />
                  <h5 className="text-sm font-bold text-[#3D2614]">
                    Dokumen Ending Ini Belum Terbuka
                  </h5>
                  <p className="text-xs text-[#5C3D24] max-w-md">
                    Selesaikan semester dengan memenuhi parameter di atas untuk membuka kilas balik epilog narasi dan refleksi resmi di galeri ini.
                  </p>
                </div>
              )}
            </div>

            {/* Footer Note */}
            <div className="pt-3 border-t border-[#D4C3A3] flex items-center justify-between text-xs text-[#8C6D52] relative z-10">
              <span className="flex items-center gap-1.5">
                <AlertCircle size={14} className="text-[#5C3D24]" />
                <span>Koleksi otomatis tersimpan permanen di arsip browser.</span>
              </span>
              <span className="font-bold text-[#5C3D24]">
                {isSelectedUnlocked ? 'STATUS: TERBUKA' : 'STATUS: TERKUNCI'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
};
