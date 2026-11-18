// src/prototype/AnnaBubblePreviewScreen.tsx - Interactive Preview of Anna Bubble Chat Variants & Police-Line Hazard Border
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, AlertTriangle, ShieldAlert, Lightbulb, MessageCircle } from 'lucide-react';
import { ANNA_SQUARE_SPRITES, type AnnaCompanionPose } from '../data/annaCompanionData';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { TutorialModal } from '../components/TutorialModal';
import type { GuidebookChapterId } from '../data/locales/guidebookTypes';

type BubbleTone = 'normal' | 'tip' | 'warning' | 'danger';

interface PreviewPreset {
  tone: BubbleTone;
  pose: AnnaCompanionPose;
  badgeText: string;
  speakerLabel: string;
  message: string;
  actionLabel?: string;
  targetChapter?: GuidebookChapterId;
}

const PREVIEW_PRESETS: PreviewPreset[] = [
  {
    tone: 'normal',
    pose: 'biasa',
    badgeText: 'SAPAAN HARIAN',
    speakerLabel: 'Anna',
    message:
      'Semangat kuliah hari ini! Jangan lupa cek target Pemahaman matkulmu di laci tugas biar IPK tetap aman.',
  },
  {
    tone: 'tip',
    pose: 'ngomong',
    badgeText: '💡 TIPS KAMPUS · BARU PERTAMA',
    speakerLabel: 'Anna · Tips',
    message:
      'Tugas di mejamu sudah 100%! Klik tombol "Kumpulkan Sekarang!" di samping kartu tugas agar Beban Pikiran langsung turun.',
    actionLabel: 'Buka Panduan Tugas',
    targetChapter: 'tasks',
  },
  {
    tone: 'warning',
    pose: 'hmm',
    badgeText: '⚠️ WASPADA VITALITAS',
    speakerLabel: 'Anna · Peringatan',
    message:
      'Stresmu sudah menyentuh 8/10 dan Energi tinggal 2! Sebaiknya klik Kopi Istirahat sekarang sebelum kartu belajar terkunci atau malam nanti kena beban pikiran.',
    actionLabel: 'Cek Syarat Kalah',
    targetChapter: 'vitals',
  },
  {
    tone: 'danger',
    pose: 'hmm',
    badgeText: '🚨 BAHAYA BURNOUT · 2/3 BABAK',
    speakerLabel: 'Anna · DARURAT',
    message:
      'AWAS! Stresmu sudah 10 selama 2 babak berturut-turut. Jika 1 babak lagi tetap 10, kamu langsung KOLAPS (Burnout)! Segera Istirahat atau pakai kartu penurun Stres sekarang!',
    actionLabel: 'Solusi Darurat',
    targetChapter: 'vitals',
  },
];

const TONE_STYLES: Record<
  BubbleTone,
  {
    container: string;
    headerBar: string;
    badge: string;
    speakerText: string;
    closeText: string;
    bodyText: string;
    tailOuter: string;
    tailInner: string;
    avatarRing: string;
    actionBtn: string;
  }
> = {
  normal: {
    container: 'bg-[#FFFDF9] border-2 border-[#8C6D53] shadow-[0_4px_12px_rgba(36,23,17,0.18)]',
    headerBar: 'border-b border-[#D4C3A3]/60 pb-1.5 mb-2',
    badge: 'bg-[#EADBCE] text-[#5C3D24] border border-[#CBB59D]',
    speakerText: 'text-[#8C6D53]',
    closeText: 'text-[#A38262]',
    bodyText: 'text-[#3D2614]',
    tailOuter: 'border-l-[#8C6D53]',
    tailInner: 'border-l-[#FFFDF9]',
    avatarRing: 'border-[#8C6D53] bg-[#FFFDF9]',
    actionBtn: 'bg-[#F5EFE6] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]',
  },
  tip: {
    container: 'bg-[#EFF6FF] border-[2.5px] border-[#2563EB] shadow-[0_4px_12px_rgba(29,78,216,0.20)]',
    headerBar: 'bg-[#1D4ED8] -mx-3.5 -mt-3.5 px-3.5 py-1.5 rounded-t-[13px] mb-2.5',
    badge: 'bg-[#DBEAFE] text-[#1E3A8A] border border-[#93C5FD]',
    speakerText: 'text-[#FAF6EE]',
    closeText: 'text-[#BFDBFE]',
    bodyText: 'text-[#1E293B]',
    tailOuter: 'border-l-[#2563EB]',
    tailInner: 'border-l-[#EFF6FF]',
    avatarRing: 'border-[#2563EB] bg-[#EFF6FF]',
    actionBtn: 'bg-[#DBEAFE] text-[#1E40AF] border-[#93C5FD] hover:bg-[#BFDBFE]',
  },
  warning: {
    container: 'bg-[#FFFBEB] border-[3px] border-[#D97706] shadow-[0_4px_12px_rgba(180,83,9,0.22)]',
    headerBar: 'bg-[#D97706] -mx-3.5 -mt-3.5 px-3.5 py-1.5 rounded-t-[13px] mb-2.5',
    badge: 'bg-[#FEF3C7] text-[#92400E] border border-[#FCD34D]',
    speakerText: 'text-[#FFFBEB]',
    closeText: 'text-[#FDE68A]',
    bodyText: 'text-[#451A03]',
    tailOuter: 'border-l-[#D97706]',
    tailInner: 'border-l-[#FFFBEB]',
    avatarRing: 'border-[#D97706] bg-[#FFFBEB]',
    actionBtn: 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B] hover:bg-[#FDE68A]',
  },
  danger: {
    container: 'bg-[#FEF2F2] border-[3px] border-[#DC2626] shadow-[0_6px_16px_rgba(185,28,28,0.28)]',
    headerBar: 'bg-[#DC2626] -mx-3.5 -mt-3.5 px-3.5 py-1.5 rounded-t-[13px] mb-2.5',
    badge: 'bg-[#FEF08A] text-[#991B1B] border border-[#FACC15]',
    speakerText: 'text-[#FEF08A]',
    closeText: 'text-[#FECACA]',
    bodyText: 'text-[#450A0A]',
    tailOuter: 'border-l-[#DC2626]',
    tailInner: 'border-l-[#FEF2F2]',
    avatarRing: 'border-[#DC2626] bg-[#FEF2F2]',
    actionBtn: 'bg-[#FEE2E2] text-[#991B1B] border-[#F87171] hover:bg-[#FECACA]',
  },
};

export const AnnaBubblePreviewScreen: React.FC<{ onReturnToMainMenu: () => void }> = ({
  onReturnToMainMenu,
}) => {
  const [selectedTone, setSelectedTone] = useState<BubbleTone>('danger');
  const [showHazardBorder, setShowHazardBorder] = useState(true);
  const [guideChapter, setGuideChapter] = useState<GuidebookChapterId | null>(null);

  const activePreset = PREVIEW_PRESETS.find((p) => p.tone === selectedTone) ?? PREVIEW_PRESETS[0];
  const style = TONE_STYLES[activePreset.tone];

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 bg-[var(--color-blue-abyss)] overflow-hidden select-none">
      <CrystalBackdrop src="/assets/bg/tabletop_game.webp" />

      {/* Preview Police-Line / Caution Border */}
      {showHazardBorder && selectedTone === 'danger' && (
        <div className="absolute inset-0 pointer-events-none z-10 animate-pulse" style={{ animationDuration: '1.1s' }}>
          <div className="absolute top-0 left-0 right-0 h-2.5 hazard-police-stripe border-b-2 border-[#7F1D1D]" />
          <div className="absolute bottom-0 left-0 right-0 h-2.5 hazard-police-stripe border-t-2 border-[#7F1D1D]" />
          <div className="absolute top-2.5 bottom-2.5 left-0 w-2.5 hazard-police-stripe border-r-2 border-[#7F1D1D]" />
          <div className="absolute top-2.5 bottom-2.5 right-0 w-2.5 hazard-police-stripe border-l-2 border-[#7F1D1D]" />
        </div>
      )}

      {showHazardBorder && selectedTone === 'warning' && (
        <div className="absolute inset-0 pointer-events-none z-10 border-[5px] border-[#D97706]">
          <span className="absolute top-0 left-0 w-7 h-7 border-t-[6px] border-l-[6px] border-[#991B1B]" />
          <span className="absolute top-0 right-0 w-7 h-7 border-t-[6px] border-r-[6px] border-[#991B1B]" />
          <span className="absolute bottom-0 left-0 w-7 h-7 border-b-[6px] border-l-[6px] border-[#991B1B]" />
          <span className="absolute bottom-0 right-0 w-7 h-7 border-b-[6px] border-r-[6px] border-[#991B1B]" />
        </div>
      )}

      {/* Top Controls */}
      <div className="relative z-30 flex items-center justify-between bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl px-6 py-4 shadow-md">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onReturnToMainMenu}
            className="px-4 py-2 rounded-xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] font-black text-sm flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft size={16} />
            Kembali ke Menu
          </button>
          <div>
            <h1 className="text-xl font-black text-[#3D2614]">
              PREVIEW: Varian Bubble Chat Anna & Bingkai Hazard
            </h1>
            <p className="text-sm font-semibold text-[#7A583A]">
              Mode sandbox preview (belum disambungkan ke engine utama)
            </p>
          </div>
        </div>

        <label className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] cursor-pointer font-bold text-sm text-[#3D2614]">
          <input
            type="checkbox"
            checked={showHazardBorder}
            onChange={(e) => setShowHazardBorder(e.target.checked)}
            className="w-4 h-4 accent-[#DC2626]"
          />
          Tampilkan Bingkai Layar Hazard
        </label>
      </div>

      {/* Live Anna Bubble Positioned as In-Game (Top Right) */}
      <div className="absolute right-8 top-[140px] z-35 flex items-start gap-3.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePreset.tone}
            initial={
              activePreset.tone === 'danger'
                ? { opacity: 0, x: 16, scale: 0.94 }
                : { opacity: 0, y: -8, scale: 0.95 }
            }
            animate={
              activePreset.tone === 'danger'
                ? { opacity: 1, x: [0, -6, 6, -4, 4, 0], scale: 1 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: activePreset.tone === 'danger' ? 0.35 : 0.22 }}
            className="flex items-start gap-3.5"
          >
            <div className={`relative w-88 rounded-2xl p-3.5 transition-colors ${style.container}`}>
              <div className={`flex items-center justify-between ${style.headerBar}`}>
                <span className={`text-sm font-black tracking-wide ${style.speakerText}`}>
                  {activePreset.speakerLabel}
                </span>
                <span className={`text-xs font-bold ${style.closeText}`}>Klik untuk tutup ✕</span>
              </div>

              <div className="mb-2">
                <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-black uppercase tracking-wider ${style.badge}`}>
                  {activePreset.badgeText}
                </span>
              </div>

              <p className={`text-sm font-bold leading-relaxed ${style.bodyText}`}>
                {activePreset.message}
              </p>

              {activePreset.actionLabel && (
                <div className="mt-2.5 pt-2 border-t border-black/10 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setGuideChapter(activePreset.targetChapter ?? 'vitals')}
                    className={`px-3 py-1 rounded-lg border text-xs font-black flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 ${style.actionBtn}`}
                  >
                    <BookOpen size={13} />
                    {activePreset.actionLabel}
                  </button>
                </div>
              )}

              <div
                className={`absolute top-5 -right-2 w-0 h-0 border-solid border-l-8 border-y-6 border-y-transparent ${style.tailOuter}`}
              />
              <div
                className={`absolute top-5 -right-[6px] w-0 h-0 border-solid border-l-7 border-y-5 border-y-transparent ${style.tailInner}`}
              />
            </div>

            <div className={`w-20 h-20 rounded-full border-[3px] shadow-md overflow-hidden shrink-0 ${style.avatarRing}`}>
              <img
                src={ANNA_SQUARE_SPRITES[activePreset.pose]}
                alt="Anna"
                className="w-full h-full object-cover"
                draggable={false}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Selector Bar */}
      <div className="relative z-30 mx-auto bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md flex items-center gap-3">
        <button
          type="button"
          onClick={() => setSelectedTone('normal')}
          className={`px-4 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 border-2 cursor-pointer transition-all ${
            selectedTone === 'normal'
              ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]'
              : 'bg-[#F5EFE6] text-[#3D2614] border-[#D4C3A3]'
          }`}
        >
          <MessageCircle size={16} />
          1. Normal (Santai)
        </button>

        <button
          type="button"
          onClick={() => setSelectedTone('tip')}
          className={`px-4 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 border-2 cursor-pointer transition-all ${
            selectedTone === 'tip'
              ? 'bg-[#1D4ED8] text-white border-[#1E40AF]'
              : 'bg-[#EFF6FF] text-[#1E40AF] border-[#93C5FD]'
          }`}
        >
          <Lightbulb size={16} />
          2. Tip (Learn-by-Playing)
        </button>

        <button
          type="button"
          onClick={() => setSelectedTone('warning')}
          className={`px-4 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 border-2 cursor-pointer transition-all ${
            selectedTone === 'warning'
              ? 'bg-[#D97706] text-white border-[#B45309]'
              : 'bg-[#FFFBEB] text-[#92400E] border-[#FCD34D]'
          }`}
        >
          <AlertTriangle size={16} />
          3. Warning (Waspada Vitalitas)
        </button>

        <button
          type="button"
          onClick={() => setSelectedTone('danger')}
          className={`px-4 py-2.5 rounded-xl font-black text-sm flex items-center gap-2 border-2 cursor-pointer transition-all ${
            selectedTone === 'danger'
              ? 'bg-[#DC2626] text-[#FEF08A] border-[#991B1B]'
              : 'bg-[#FEF2F2] text-[#991B1B] border-[#FCA5A5]'
          }`}
        >
          <ShieldAlert size={16} />
          4. Danger (Ambang Kalah)
        </button>
      </div>

      {/* Preview Isi Tombol: Membuka Guidebook tepat di Bab terkait */}
      <TutorialModal
        isOpen={guideChapter !== null}
        onClose={() => setGuideChapter(null)}
        initialChapter={guideChapter ?? 'vitals'}
      />
    </div>
  );
};
