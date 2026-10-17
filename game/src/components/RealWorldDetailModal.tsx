// src/components/RealWorldDetailModal.tsx - Pop-up Detail Terpusat Sains & Teori Dunia Nyata
import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, BookOpen, Brain, GraduationCap, Gamepad2, User } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { getCardAsset } from '../data/assetMap';
import type { RealWorldTechnique } from '../data/types';

interface RealWorldDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  technique: RealWorldTechnique | null;
  onNext: () => void;
  onPrev: () => void;
  currentIndex: number;
  totalCount: number;
}

export const RealWorldDetailModal: React.FC<RealWorldDetailModalProps> = ({
  isOpen,
  onClose,
  technique,
  onNext,
  onPrev,
  currentIndex,
  totalCount,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        onNext();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onNext, onPrev, onClose]);

  if (!isOpen || !technique) return null;

  const cardImg = getCardAsset(technique.id);

  return (
    <ModalBackdrop zIndex="z-[140]" onClose={onClose}>
      <div className="relative w-full w-[1200px] max-w-[96vw] max-h-[92vh] select-none">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full shadow-[0_25px_60px_rgba(3,10,28,0.95)]"
          innerClassName="p-7 flex flex-col gap-4 max-h-[92vh]"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30">
                <BookOpen size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-white/10 text-cyan-300 border border-cyan-400/20">
                    {technique.id}
                  </span>
                  <span className="text-xs font-black tracking-wider uppercase px-2.5 py-0.5 rounded-md bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    {technique.category}
                  </span>
                </div>
                <h2 className="text-2xl font-black text-white mt-1">
                  {technique.name}
                </h2>
              </div>
            </div>

            {/* Navigation & Controls */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 rounded-xl p-1">
                <button
                  type="button"
                  onClick={onPrev}
                  className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                  title="Kartu Sebelumnya (Panah Kiri)"
                >
                  <ChevronLeft size={18} />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <span className="px-2 text-xs font-black text-amber-300 tracking-wider">
                  {currentIndex + 1} / {totalCount}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  className="p-1.5 rounded-lg hover:bg-white/15 text-white/80 hover:text-white transition-all cursor-pointer flex items-center gap-1 text-xs font-bold"
                  title="Kartu Berikutnya (Panah Kanan)"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight size={18} />
                </button>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-white transition-colors cursor-pointer border border-transparent hover:border-white/10"
                title="Tutup (Esc)"
              >
                <X size={24} />
              </button>
            </div>
          </div>

          {/* Body Content: 2-Column Split */}
          <div className="flex-1 overflow-hidden flex gap-7">
            {/* Left Column: Visual Card & Origin Card */}
            <div className="w-[330px] shrink-0 flex flex-col gap-3.5">
              <div className="w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 bg-black/40 relative group">
                <img
                  src={cardImg}
                  alt={technique.name}
                  className="w-full h-full object-contain filter brightness-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent text-center">
                  <span className="text-xs font-bold text-slate-300 tracking-wide">
                    Teknik Orisinal #{technique.id}
                  </span>
                </div>
              </div>

              {/* Creator & Literature Box */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-black uppercase text-amber-300 tracking-wider">
                  <User size={15} />
                  <span>Pencetus & Referensi</span>
                </div>

                <div>
                  <span className="text-xs text-[var(--color-ink-muted)] block font-medium">Tokoh / Penemu</span>
                  <span className="text-sm font-black text-white">{technique.creator}</span>
                  <span className="text-xs text-sky-300 block font-bold mt-0.5">({technique.originYear})</span>
                </div>

                <div className="border-t border-white/10 pt-2">
                  <span className="text-xs text-[var(--color-ink-muted)] block font-medium">Karya / Publikasi</span>
                  <span className="text-xs font-bold text-slate-200 italic leading-snug block">
                    {technique.sourceBookOrPaper}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Deep Explanation Scrollable Panel */}
            <div className="flex-1 overflow-y-auto pr-3 space-y-4 max-h-[70vh]">
              {/* Section 1: Real-World Definition */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-sky-300">
                  <BookOpen size={18} />
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    Definisi Asli di Dunia Nyata
                  </h3>
                </div>
                <p className="text-base text-slate-100 font-medium leading-relaxed">
                  {technique.realDefinition}
                </p>
              </div>

              {/* Section 2: Cognitive Mechanism */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-emerald-300">
                  <Brain size={18} />
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    Mekanisme Sains & Psikologi Kognitif
                  </h3>
                </div>
                <p className="text-base text-slate-200 font-normal leading-relaxed">
                  {technique.cognitiveMechanism}
                </p>
              </div>

              {/* Section 3: Practical Student Application */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4.5 space-y-2">
                <div className="flex items-center gap-2 text-amber-300">
                  <GraduationCap size={18} />
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    Penerapan Praktis Mahasiswa
                  </h3>
                </div>
                <p className="text-base text-amber-100/90 font-medium leading-relaxed bg-amber-400/10 p-3.5 rounded-xl border border-amber-400/20">
                  {technique.practicalApplication}
                </p>
              </div>

              {/* Section 4: Game Adaptation Context */}
              <div className="bg-cyan-950/30 border border-cyan-400/25 rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Gamepad2 size={17} />
                  <h3 className="text-xs font-black uppercase tracking-wider">
                    Adaptasi Mekanik di Jadwal-In!
                  </h3>
                </div>
                <p className="text-sm text-cyan-100/90 font-medium leading-relaxed">
                  {technique.gameplayContext}
                </p>
              </div>
            </div>
          </div>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
