import React, { useState } from 'react';
import { BookOpen, RotateCcw, Check, X, Trophy } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { EndingGalleryModal } from './EndingGalleryModal';
import { useGameStore } from '../store/useGameStore';

interface ArchiveGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCatalog: (initialTab?: 'CATALOG' | 'REAL_WORLD') => void;
}

export const ArchiveGalleryModal: React.FC<ArchiveGalleryModalProps> = ({
  isOpen,
  onClose,
  onOpenCatalog,
}) => {
  const archive = useGameStore((s) => s.archive);
  const clearArchive = useGameStore((s) => s.clearArchive);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showEndingGallery, setShowEndingGallery] = useState(false);

  if (!isOpen) return null;

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    clearArchive();
    setConfirmReset(false);
  };

  return (
    <>
      <ModalBackdrop zIndex="z-50" onClose={onClose}>
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-[1100px] max-w-[95vw] max-h-[760px]"
          innerClassName="p-8 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div>
              <h3 className="font-black text-2xl text-[var(--color-accent-amber)]">
                GALERI KELULUSAN & ARSIP SESI
              </h3>
              <p className="text-sm text-[var(--color-ink-muted)] mt-1">
                Daftar seluruh semester yang telah kamu tempuh & evaluasi regulasi diri
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            >
              <X size={26} />
            </button>
          </div>

          {/* Action Buttons Top Bar */}
          <div className="flex items-center justify-between gap-3 my-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowEndingGallery(true)}
                className="px-4 py-2.5 rounded-xl text-xs font-black tracking-wider bg-gradient-to-r from-amber-500 to-orange-500 text-[var(--color-blue-abyss)] flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer shadow-md border border-amber-300"
              >
                <Trophy size={16} />
                <span>GALERI 10 ENDING</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCatalog('CATALOG')}
                className="px-4 py-2.5 rounded-xl text-xs font-black tracking-wider bg-[var(--color-blue-sky)] text-[var(--color-blue-abyss)] flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer shadow-md"
              >
                <BookOpen size={16} />
                <span>KATALOG GAME (35)</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCatalog('REAL_WORLD')}
                className="px-4 py-2.5 rounded-xl text-xs font-black tracking-wider bg-white/10 text-amber-300 flex items-center gap-2 hover:scale-[1.02] transition-all cursor-pointer shadow-md border border-amber-300/40"
              >
                <BookOpen size={16} />
                <span>TEORI DUNIA NYATA (33)</span>
              </button>
            </div>

          <button
            type="button"
            onClick={handleReset}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold tracking-wider flex items-center gap-2 transition-all cursor-pointer border ${
              confirmReset
                ? 'bg-rose-600 text-white border-rose-400 animate-pulse font-black'
                : 'bg-white/5 text-rose-300 border-rose-500/30 hover:bg-rose-950/40'
            }`}
          >
            {confirmReset ? (
              <>
                <Check size={16} />
                <span>Yakin Reset? Klik Lagi untuk Konfirmasi</span>
              </>
            ) : (
              <>
                <RotateCcw size={16} />
                <span>Reset Arsip Sesi</span>
              </>
            )}
          </button>
        </div>

        {/* Completed Runs List */}
        <div className="overflow-y-auto my-2 flex-1 space-y-3 pr-2 max-h-[440px]">
          {(archive?.completedRuns?.length ?? 0) === 0 ? (
            <div className="text-center py-20 space-y-2">
              <p className="text-[var(--color-ink-muted)] italic text-sm">
                Belum ada riwayat run yang selesai pada sesi ini. Selesaikan semester pertamamu!
              </p>
            </div>
          ) : (
            (archive?.completedRuns ?? []).map((r, i) => (
              <div
                key={i}
                className="p-4 bg-white/5 border border-white/10 rounded-2xl flex justify-between items-center text-sm"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-extrabold text-[var(--color-accent-amber)] text-sm">
                      {r.characterId}
                    </span>
                    <span className="font-bold text-[var(--color-ink)] text-base">{r.endingId}</span>
                    <span className="text-xs text-[var(--color-ink-muted)]">({r.date})</span>
                  </div>
                  {r.maps15 && (
                    <div className="flex gap-3 text-xs text-[var(--color-ink-muted)] mt-1.5 font-semibold">
                      <span>Inisiasi: <strong className="text-sky-300">{r.maps15.initiation.score}</strong></span>
                      <span>• Waktu: <strong className="text-amber-300">{r.maps15.timeManagement.score}</strong></span>
                      <span>• Fokus: <strong className="text-emerald-300">{r.maps15.focusPersistence.score}</strong></span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-5">
                  <span className="text-sm">
                    IPK:{' '}
                    <strong className="text-[var(--color-blue-sky)] text-base font-black">
                      {r.finalGpa.toFixed(2)}
                    </strong>
                  </span>
                  <span className="text-sm">
                    Skor:{' '}
                    <strong className="text-[var(--color-accent-amber)] text-base font-black">
                      {r.finalScore}
                    </strong>
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Note */}
        <div className="pt-4 border-t border-[var(--color-glass-edge-soft)] flex justify-between items-center text-xs text-[var(--color-ink-muted)]">
          <span>*Riwayat permainan tersimpan di browser ini. Gunakan reset jika ingin mengulang dari awal.</span>
          <span className="font-bold text-[var(--color-accent-amber)]">
            Total Run Selesai: {archive?.completedRuns?.length ?? 0}
          </span>
        </div>
      </GlassPanel>
    </ModalBackdrop>

    <EndingGalleryModal
      isOpen={showEndingGallery}
      onClose={() => setShowEndingGallery(false)}
    />
  </>
  );
};
