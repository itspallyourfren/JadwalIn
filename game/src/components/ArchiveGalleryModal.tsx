import React, { useState } from 'react';
import { RotateCcw, Check, X, Trophy, GraduationCap } from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { EndingGalleryModal } from './EndingGalleryModal';
import { useGameStore } from '../store/useGameStore';
import charactersData from '../data/karakter.json';
import endingsData from '../data/ending.json';

interface ArchiveGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TIER_BADGES: Record<string, { bg: string; text: string; border: string }> = {
  S: { bg: 'bg-[#FEF3C7]', text: 'text-[#92400E]', border: 'border-[#FDE68A]' },
  A: { bg: 'bg-[#E0F2FE]', text: 'text-[#075985]', border: 'border-[#BAE6FD]' },
  B: { bg: 'bg-[#E8F5E9]', text: 'text-[#2D5A27]', border: 'border-[#C8E6C9]' },
  C: { bg: 'bg-[#EADBCE]', text: 'text-[#5C3D24]', border: 'border-[#CBB59D]' },
  F: { bg: 'bg-[#FEE2E2]', text: 'text-[#991B1B]', border: 'border-[#FECACA]' },
};

const charMap: Record<string, { name: string; major: string }> = Object.fromEntries(
  (charactersData as Array<{ id: string; name: string; major: string }>).map((c) => [c.id, c])
);

const endingMap: Record<string, { title: string; tierRank: string; category: string }> = Object.fromEntries(
  (endingsData as Array<{ id: string; title: string; tierRank: string; category: string }>).map((e) => [e.id, e])
);

export const ArchiveGalleryModal: React.FC<ArchiveGalleryModalProps> = ({
  isOpen,
  onClose,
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

  const completedRunsCount = archive?.completedRuns?.length ?? 0;

  return (
    <>
      <ModalBackdrop zIndex="z-50" onClose={onClose}>
        <div className="w-[1140px] max-w-[95%] h-[840px] max-h-[860px] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-8 flex flex-col justify-between shadow-lg">
          {/* Header */}
          <div className="flex justify-between items-center border-b-2 border-[#EADBCE] pb-4">
            <div>
              <h3 className="font-black text-2xl text-[#3D2614] tracking-tight">
                ARSIP PERMAINAN
              </h3>
              <p className="text-sm text-[#6F5643] mt-1 font-semibold">
                Riwayat seluruh semester yang telah kamu tempuh, transkrip KHS, dan evaluasi regulasi diri
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] border border-[#D4C3A3] text-[#3D2614] transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          {/* Action Buttons Top Bar (Gameplay History Only) */}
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

              <div className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#EADBCE] text-[#5C3D28] border border-[#CBB59D]">
                Total Semester Selesai: <span className="font-black text-[#3D2614]">{completedRunsCount}</span>
              </div>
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
            {completedRunsCount === 0 ? (
              <div className="text-center py-16 space-y-3 bg-[#F5EFE6] rounded-2xl border-2 border-dashed border-[#D4C3A3] p-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#8C6D53]">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#3D2614]">
                    Belum Ada Riwayat Semester
                  </p>
                  <p className="text-xs text-[#8C6D53] mt-1 max-w-md mx-auto">
                    Semester yang telah kamu selesaikan (lulus maupun DO) beserta transkrip KHS dan evaluasi regulasi diri MAPS-15 akan otomatis tercatat rapi di sini.
                  </p>
                </div>
              </div>
            ) : (
              (archive?.completedRuns ?? []).map((r, i) => {
                const charInfo = charMap[r.characterId];
                const endingInfo = endingMap[r.endingId];
                const tier = endingInfo ? TIER_BADGES[endingInfo.tierRank] : undefined;

                return (
                  <div
                    key={r.runId || i}
                    className="p-4 bg-[#FAF6EE] border border-[#D4C3A3] rounded-2xl flex justify-between items-center text-sm shadow-xs hover:border-[#8C6D53] transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <span className="font-extrabold text-[#5C3D28] text-xs bg-[#EADBCE] px-2.5 py-0.5 rounded-lg border border-[#CBB59D]">
                          {charInfo ? charInfo.name : 'Mahasiswa'}
                        </span>
                        <span className="font-black text-[#3D2614] text-sm">
                          {endingInfo ? `Ending ${parseInt(r.endingId.replace('END_', ''), 10)}: ${endingInfo.title}` : 'Capaian Semester'}
                        </span>
                        {endingInfo && (
                          <span
                            className={`text-[10px] font-black uppercase px-2 py-0.5 rounded border ${
                              tier?.bg ?? 'bg-[#EADBCE]'
                            } ${tier?.text ?? 'text-[#5C3D24]'} ${tier?.border ?? 'border-[#CBB59D]'}`}
                          >
                            Tier {endingInfo.tierRank} · {endingInfo.category}
                          </span>
                        )}
                        <span className="text-xs text-[#8C6D53]">({r.date})</span>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-[#6F5643] font-semibold flex-wrap">
                        {typeof r.completedTasksCount === 'number' && (
                          <span>
                            Tugas Selesai: <strong className="text-[#3D2614]">{r.completedTasksCount}</strong>
                          </span>
                        )}
                        {r.trainingGroupCode && r.trainingRunNumber && (
                          <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] font-black text-[10px] uppercase">
                            KEL. {r.trainingGroupCode} · RUN #{r.trainingRunNumber}
                          </span>
                        )}
                        {r.trainingGroupCode && r.maps15 && (
                          <>
                            <span>
                              Inisiasi: <strong className="text-[#2D6A4F]">{r.maps15.initiation.score}</strong>
                            </span>
                            <span>•</span>
                            <span>
                              Waktu: <strong className="text-[#B45309]">{r.maps15.timeManagement.score}</strong>
                            </span>
                            <span>•</span>
                            <span>
                              Fokus: <strong className="text-[#1D4ED8]">{r.maps15.focusPersistence.score}</strong>
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-5 shrink-0 pl-4 border-l border-[#EADBCE]">
                      <div className="text-right">
                        <span className="block text-[10px] uppercase font-bold text-[#8C6D53]">Indeks Prestasi</span>
                        <strong className="text-[#2D6A4F] text-lg font-black leading-tight">
                          {r.finalGpa.toFixed(2)}
                        </strong>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] uppercase font-bold text-[#8C6D53]">Skor Akhir</span>
                        <strong className="text-[#B45309] text-lg font-black leading-tight">
                          {r.finalScore}
                        </strong>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t-2 border-[#EADBCE] flex justify-between items-center text-xs text-[#6F5643]">
            <span>*Riwayat permainan tersimpan di browser ini. Gunakan reset jika ingin mengulang dari awal.</span>
            <span className="font-black text-[#3D2614]">
              Total Run Selesai: {completedRunsCount}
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
