import React, { useState } from 'react';
import { BookOpen, RotateCcw, Check, X, Trophy } from 'lucide-react';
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
        <div className="w-[1100px] max-w-[95vw] max-h-[760px] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-8 flex flex-col justify-between shadow-lg">
          {/* Header */}
          <div className="flex justify-between items-center border-b-2 border-[#EADBCE] pb-4">
            <div>
              <h3 className="font-black text-2xl text-[#3D2614]">
                GALERI KELULUSAN & ARSIP SESI
              </h3>
              <p className="text-sm text-[#6F5643] mt-1 font-semibold">
                Daftar seluruh semester yang telah kamu tempuh & evaluasi regulasi diri
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] border border-[#D4C3A3] text-[#3D2614] transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          {/* Action Buttons Top Bar */}
          <div className="flex items-center justify-between gap-3 my-4">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowEndingGallery(true)}
                className="flat-sheen px-4 py-2.5 rounded-xl text-xs font-black tracking-wider bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] flex items-center gap-2 transition-colors cursor-pointer shadow-sm border border-[#8C6D53]"
              >
                <Trophy size={16} />
                <span>GALERI 10 ENDING</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCatalog('CATALOG')}
                className="flat-sheen px-4 py-2.5 rounded-xl text-xs font-black tracking-wider bg-[#FAF6EE] hover:bg-[#F5EFE6] text-[#3D2614] border-2 border-[#D4C3A3] flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <BookOpen size={16} />
                <span>KATALOG GAME (35)</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenCatalog('REAL_WORLD')}
                className="flat-sheen px-4 py-2.5 rounded-xl text-xs font-black tracking-wider bg-[#F5EFE6] hover:bg-[#EADBCE] text-[#5C3D28] border-2 border-[#D4C3A3] flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <BookOpen size={16} />
                <span>TEORI DUNIA NYATA (33)</span>
              </button>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className={`flat-sheen px-4 py-2.5 rounded-xl text-xs font-black tracking-wider flex items-center gap-2 transition-colors cursor-pointer border-2 ${
                confirmReset
                  ? 'bg-[#B91C1C] text-white border-[#7F1D1D] animate-pulse'
                  : 'bg-[#FAF6EE] text-[#B91C1C] border-[#B91C1C] hover:bg-[#FEE2E2]'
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
                <p className="text-[#8C6D53] italic text-sm">
                  Belum ada riwayat run yang selesai pada sesi ini. Selesaikan semester pertamamu!
                </p>
              </div>
            ) : (
              (archive?.completedRuns ?? []).map((r, i) => (
                <div
                  key={i}
                  className="p-4 bg-[#FAF6EE] border border-[#D4C3A3] rounded-2xl flex justify-between items-center text-sm shadow-xs"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-extrabold text-[#5C3D28] text-sm">
                        {r.characterId}
                      </span>
                      <span className="font-black text-[#3D2614] text-base">{r.endingId}</span>
                      <span className="text-xs text-[#8C6D53]">({r.date})</span>
                    </div>
                    {r.maps15 && (
                      <div className="flex gap-3 text-xs text-[#6F5643] mt-1.5 font-semibold">
                        <span>Inisiasi: <strong className="text-[#2D6A4F]">{r.maps15.initiation.score}</strong></span>
                        <span>• Waktu: <strong className="text-[#B45309]">{r.maps15.timeManagement.score}</strong></span>
                        <span>• Fokus: <strong className="text-[#1D4ED8]">{r.maps15.focusPersistence.score}</strong></span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="text-xs text-[#6F5643] font-bold">
                      IPK:{' '}
                      <strong className="text-[#2D6A4F] text-base font-black">
                        {r.finalGpa.toFixed(2)}
                      </strong>
                    </span>
                    <span className="text-xs text-[#6F5643] font-bold">
                      Skor:{' '}
                      <strong className="text-[#B45309] text-base font-black">
                        {r.finalScore}
                      </strong>
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t-2 border-[#EADBCE] flex justify-between items-center text-xs text-[#6F5643]">
            <span>*Riwayat permainan tersimpan di browser ini. Gunakan reset jika ingin mengulang dari awal.</span>
            <span className="font-black text-[#3D2614]">
              Total Run Selesai: {archive?.completedRuns?.length ?? 0}
            </span>
          </div>
        </div>
    </ModalBackdrop>

    <EndingGalleryModal
      isOpen={showEndingGallery}
      onClose={() => setShowEndingGallery(false)}
    />
  </>
  );
};
