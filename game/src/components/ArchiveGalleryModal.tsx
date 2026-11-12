import React, { useMemo, useState } from 'react';
import {
  RotateCcw,
  Check,
  X,
  Trophy,
  GraduationCap,
  Pin,
  Layers,
  Timer,
  Clock,
  ScrollText,
  Eye,
  Sparkles,
} from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { ArchiveRunDetailModal } from './ArchiveRunDetailModal';
import { soundManager } from './AudioPlayer';
import { ARCHIVE_PINNED_LIMIT, ARCHIVE_RECENT_LIMIT } from '../data/constants';
import { calcRunActionTiming, formatRunDuration, pruneArchiveRuns } from '../engine/mapsReflection';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';
import { t, localizeEnding, localizeCharacter, localizeTechnique } from '../engine/i18n';
import charactersData from '../data/karakter.json';
import endingsData from '../data/ending.json';
import teknikJson from '../data/teknik.json';
import type { TechniqueData } from '../data/types';

interface ArchiveGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ArchiveCategoryTab = 'ALL' | 'RECENT' | 'BEST' | 'PINNED';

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

const teknikMap: Record<string, TechniqueData> = Object.fromEntries(
  (teknikJson as TechniqueData[]).map((t) => [t.id, t])
);

export const ArchiveGalleryModal: React.FC<ArchiveGalleryModalProps> = ({
  isOpen,
  onClose,
}) => {
  const locale = useSettingsStore((s) => s.locale);
  const archive = useGameStore((s) => s.archive);
  const clearArchive = useGameStore((s) => s.clearArchive);
  const togglePinRun = useGameStore((s) => s.togglePinRun);

  const [confirmReset, setConfirmReset] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ArchiveCategoryTab>('ALL');
  const [selectedRunId, setSelectedRunId] = useState<string | null>(null);
  const [pinNotice, setPinNotice] = useState<string | null>(null);

  const normalizedRuns = useMemo(
    () => pruneArchiveRuns(archive?.completedRuns ?? []),
    [archive?.completedRuns]
  );

  const pinnedRunsCount = useMemo(
    () => normalizedRuns.filter((r) => r.isPinned).length,
    [normalizedRuns]
  );

  const bestRunCount = useMemo(
    () => normalizedRuns.filter((r) => r.isBestRun).length,
    [normalizedRuns]
  );

  const filteredRuns = useMemo(() => {
    if (activeCategory === 'BEST') {
      return normalizedRuns.filter((r) => r.isBestRun);
    }
    if (activeCategory === 'PINNED') {
      return normalizedRuns.filter((r) => r.isPinned);
    }
    if (activeCategory === 'RECENT') {
      return normalizedRuns.slice(0, ARCHIVE_RECENT_LIMIT);
    }
    return normalizedRuns;
  }, [normalizedRuns, activeCategory]);

  const selectedRun = useMemo(
    () => normalizedRuns.find((r) => r.runId === selectedRunId) ?? null,
    [normalizedRuns, selectedRunId]
  );

  if (!isOpen) return null;

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    clearArchive();
    setConfirmReset(false);
    setSelectedRunId(null);
  };

  const handleTogglePin = (runId: string) => {
    const status = togglePinRun(runId);
    if (status === 'LIMIT_REACHED') {
      setPinNotice(`Maksimal ${ARCHIVE_PINNED_LIMIT} run yang bisa disematkan! Lepas sematan lain terlebih dahulu.`);
      setTimeout(() => setPinNotice(null), 4000);
    } else {
      setPinNotice(null);
    }
  };

  const completedRunsCount = normalizedRuns.length;

  return (
    <>
      <ModalBackdrop zIndex="z-50" onClose={onClose}>
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-[1260px] max-w-[95%] h-[860px] max-h-[860px] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-8 flex flex-col justify-between shadow-lg"
        >
          {/* Header */}
          <div className="flex justify-between items-center border-b-2 border-[#EADBCE] pb-4 shrink-0">
            <div>
              <h3 className="font-black text-2xl text-[#3D2614] tracking-tight">
                {locale === 'id' ? 'ARSIP PERMAINAN & REKAMAN LENGKAP SEMESTER' : 'SEMESTER ARCHIVE & ACADEMIC TRANSCRIPTS'}
              </h3>
              <p className="text-sm text-[#6F5643] mt-1 font-semibold">
                {locale === 'id'
                  ? `Otomatis menyimpan 1 Best Run terbaik, hingga ${ARCHIVE_PINNED_LIMIT} run yang disematkan, dan ${ARCHIVE_RECENT_LIMIT} log run terakhir beserta deck final, top kartu, waktu pilih, & seluruh log babak`
                  : `Tracks 1 Best Run, up to ${ARCHIVE_PINNED_LIMIT} pinned runs, and the latest ${ARCHIVE_RECENT_LIMIT} semester logs with final decks, decision speed, and phase logs`}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              title={t('common.close', undefined, locale)}
              className="p-2.5 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] border border-[#D4C3A3] text-[#3D2614] transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>

          {/* Action Buttons & Category Tabs Top Bar */}
          <div className="flex items-center justify-between gap-3 my-3.5 flex-wrap shrink-0">
            <div className="flex items-center gap-2 flex-wrap">
              {(
                [
                  { id: 'ALL', label: `${locale === 'id' ? 'Semua Tersimpan' : 'All Runs'} (${completedRunsCount})` },
                  { id: 'BEST', label: `Best Run (${bestRunCount}/1)` },
                  { id: 'PINNED', label: `${locale === 'id' ? 'Disematkan' : 'Pinned'} (${pinnedRunsCount}/${ARCHIVE_PINNED_LIMIT})` },
                  { id: 'RECENT', label: locale === 'id' ? `${ARCHIVE_RECENT_LIMIT} Log Terakhir` : `Recent ${ARCHIVE_RECENT_LIMIT}` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveCategory(tab.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black tracking-wider uppercase cursor-pointer border transition-colors ${
                    activeCategory === tab.id
                      ? 'bg-[#5C3D28] text-[#FAF6EE] border-[#3D2614]'
                      : 'bg-[#F5EFE6] text-[#5C3D28] border-[#CBB59D] hover:bg-[#EADBCE]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5">
              {pinNotice && (
                <span className="px-3 py-2 rounded-xl bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] text-xs font-black">
                  {pinNotice}
                </span>
              )}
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
                    <span>{locale === 'id' ? 'Yakin Reset? Klik Lagi' : 'Confirm Reset? Click Again'}</span>
                  </>
                ) : (
                  <>
                    <RotateCcw size={16} />
                    <span>{locale === 'id' ? 'Reset Arsip Sesi' : 'Reset Archive'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Completed Runs List */}
          <div className="overflow-y-auto my-1 flex-1 space-y-3 pr-2 custom-scrollbar">
            {filteredRuns.length === 0 ? (
              <div className="text-center py-16 space-y-3 bg-[#F5EFE6] rounded-2xl border-2 border-dashed border-[#D4C3A3] p-6">
                <div className="w-12 h-12 mx-auto rounded-full bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#8C6D53]">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <p className="text-base font-extrabold text-[#3D2614]">
                    {completedRunsCount === 0
                      ? 'Belum Ada Riwayat Semester'
                      : 'Belum Ada Run di Kategori Ini'}
                  </p>
                  <p className="text-sm text-[#8C6D53] mt-1 max-w-lg mx-auto font-semibold">
                    {completedRunsCount === 0
                      ? 'Semester yang telah kamu selesaikan beserta transkrip KHS, deck final, top 3 kartu, rata-rata waktu pilih kartu, dan seluruh log babak akan tercatat lengkap di sini.'
                      : 'Klik ikon Sematkan (Pin) pada salah satu kartu riwayat semester untuk menyimpannya di kategori Disematkan.'}
                  </p>
                </div>
              </div>
            ) : (
              filteredRuns.map((r, i) => {
                const charInfo = charMap[r.characterId];
                const endingInfo = endingMap[r.endingId];
                const tier = endingInfo ? TIER_BADGES[endingInfo.tierRank] : undefined;
                const timing = calcRunActionTiming(r.actionHistory ?? [], undefined, undefined, r.maps15);
                const avgCardMs = r.avgCardDecisionMs ?? timing.avgCardDecisionMs;
                const runDurationMs = r.runDurationMs ?? timing.runDurationMs;
                const avgCardSec =
                  avgCardMs > 0
                    ? (avgCardMs / 1000).toFixed(1)
                    : r.maps15?.latency?.avgDecisionSeconds
                    ? r.maps15.latency.avgDecisionSeconds.toFixed(1)
                    : null;

                const topCardEntry = r.maps15?.topCards?.[0];
                const topCardData = topCardEntry ? teknikMap[topCardEntry.id] : undefined;
                const deckCount = r.finalDeck?.length ?? 0;
                const logCount = r.actionHistory?.length ?? 0;

                return (
                  <div
                    key={r.runId || i}
                    onClick={() => {
                      soundManager.playSfx('click');
                      setSelectedRunId(r.runId);
                    }}
                    className={`p-4 rounded-2xl flex justify-between items-center text-sm transition-colors cursor-pointer border-2 ${
                      r.isBestRun
                        ? 'bg-[#FFFBEB] border-[#F59E0B] hover:border-[#B45309]'
                        : r.isPinned
                        ? 'bg-[#F0F9FF] border-[#38BDF8] hover:border-[#0284C7]'
                        : 'bg-[#FAF6EE] border-[#D4C3A3] hover:border-[#8C6D53]'
                    }`}
                  >
                    <div className="space-y-2 flex-1 min-w-0 pr-4">
                      {/* Row 1: Badges, Character, Ending, Date */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {r.isBestRun && (
                          <span className="px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] text-xs font-black uppercase flex items-center gap-1">
                            <Trophy size={13} />
                            <span>BEST RUN</span>
                          </span>
                        )}
                        {r.isPinned && (
                          <span className="px-2.5 py-0.5 rounded-lg bg-[#E0F2FE] text-[#075985] border border-[#38BDF8] text-xs font-black uppercase flex items-center gap-1">
                            <Pin size={13} />
                            <span>{locale === 'id' ? 'DISEMATKAN' : 'PINNED'}</span>
                          </span>
                        )}
                        <span className="font-extrabold text-[#5C3D28] text-xs bg-[#EADBCE] px-2.5 py-0.5 rounded-lg border border-[#CBB59D]">
                          {charInfo ? localizeCharacter(charInfo as any, locale).name : 'Mahasiswa'}
                        </span>
                        <span className="font-black text-[#3D2614] text-base">
                          {endingInfo
                            ? `Ending ${parseInt(r.endingId.replace('END_', ''), 10)}: ${localizeEnding({ id: r.endingId, title: endingInfo.title } as any, locale).title}`
                            : (locale === 'id' ? 'Capaian Semester' : 'Semester Outcome')}
                        </span>
                        {endingInfo && (
                          <span
                            className={`text-xs font-black uppercase px-2.5 py-0.5 rounded border ${
                              tier?.bg ?? 'bg-[#EADBCE]'
                            } ${tier?.text ?? 'text-[#5C3D24]'} ${tier?.border ?? 'border-[#CBB59D]'}`}
                          >
                            Tier {endingInfo.tierRank} · {endingInfo.category}
                          </span>
                        )}
                        <span className="text-xs font-bold text-[#8C6D53]">({r.date})</span>
                      </div>

                      {/* Row 2: Rich Analytics Summary Pills */}
                      <div className="flex items-center gap-3 text-xs text-[#5C3D28] font-bold flex-wrap">
                        <span className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3]">
                          {locale === 'id' ? 'Tugas Selesai' : 'Tasks Completed'}: <strong className="text-[#3D2614]">{r.completedTasksCount}</strong>
                        </span>

                        {runDurationMs > 0 && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3] flex items-center gap-1">
                            <Clock size={13} className="text-[#075985]" />
                            <span>
                              {locale === 'id' ? 'Durasi Run' : 'Duration'}: <strong className="text-[#3D2614]">{formatRunDuration(runDurationMs)}</strong>
                            </span>
                          </span>
                        )}

                        {avgCardSec && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3] flex items-center gap-1">
                            <Timer size={13} className="text-[#B45309]" />
                            <span>
                              {locale === 'id' ? 'Rata-rata Pilih' : 'Avg Decision'}: <strong className="text-[#3D2614]">{avgCardSec} {locale === 'id' ? 'dtk' : 's'}</strong>
                            </span>
                          </span>
                        )}

                        {topCardData && topCardEntry && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3] flex items-center gap-1">
                            <Sparkles size={13} className="text-[#2D6A4F]" />
                            <span>
                              {locale === 'id' ? 'Kartu Favorit' : 'Top Card'}: <strong className="text-[#3D2614]">{localizeTechnique(topCardData, locale).name}</strong> ({topCardEntry.count}x)
                            </span>
                          </span>
                        )}

                        {deckCount > 0 && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3] flex items-center gap-1">
                            <Layers size={13} className="text-[#5C3D24]" />
                            <span>
                              {locale === 'id' ? 'Deck Akhir' : 'Final Deck'}: <strong className="text-[#3D2614]">{deckCount} {locale === 'id' ? 'Kartu' : 'Cards'}</strong>
                            </span>
                          </span>
                        )}

                        {logCount > 0 && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3] flex items-center gap-1">
                            <ScrollText size={13} className="text-[#5C3D24]" />
                            <span>
                              Log: <strong className="text-[#3D2614]">{logCount} {locale === 'id' ? 'Aksi' : 'Actions'}</strong>
                            </span>
                          </span>
                        )}

                        {r.trainingGroupCode && r.trainingRunNumber && (
                          <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] font-black uppercase">
                            KEL. {r.trainingGroupCode} · RUN #{r.trainingRunNumber}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right Side: GPA, Score, Pin & Inspect Buttons */}
                    <div className="flex items-center gap-4 shrink-0 pl-4 border-l-2 border-[#EADBCE]">
                      <div className="text-right">
                        <span className="block text-xs uppercase font-bold text-[#8C6D53]">IPK</span>
                        <strong className="text-[#2D6A4F] text-xl font-black leading-tight">
                          {r.finalGpa.toFixed(2)}
                        </strong>
                      </div>
                      <div className="text-right min-w-[68px]">
                        <span className="block text-xs uppercase font-bold text-[#8C6D53]">{locale === 'id' ? 'Skor' : 'Score'}</span>
                        <strong className="text-[#B45309] text-xl font-black leading-tight">
                          {r.finalScore}
                        </strong>
                      </div>

                      <button
                        type="button"
                        title={r.isPinned ? (locale === 'id' ? 'Lepas Sematan Run' : 'Unpin Run') : (locale === 'id' ? `Sematkan Run (Maks ${ARCHIVE_PINNED_LIMIT})` : `Pin Run (Max ${ARCHIVE_PINNED_LIMIT})`)}
                        onClick={(e) => {
                          e.stopPropagation();
                          soundManager.playSfx('click');
                          handleTogglePin(r.runId);
                        }}
                        className={`p-2.5 rounded-xl border-2 transition-colors cursor-pointer ${
                          r.isPinned
                            ? 'bg-[#075985] text-[#FAF6EE] border-[#075985] hover:bg-[#0369A1]'
                            : 'bg-[#F5EFE6] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                        }`}
                      >
                        <Pin size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          soundManager.playSfx('click');
                          setSelectedRunId(r.runId);
                        }}
                        className="flat-sheen px-3.5 py-2.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye size={15} />
                        <span>{locale === 'id' ? 'Rincian' : 'Details'}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer Note */}
          <div className="pt-4 border-t-2 border-[#EADBCE] flex justify-between items-center text-xs text-[#6F5643] font-semibold shrink-0">
            <span>
              *Klik pada baris semester untuk membuka buku rincian lengkap (Transkrip KHS, Deck Final, Top 3 Kartu, Waktu Pilih, &amp; Log Babak).
            </span>
            <span className="font-black text-[#3D2614]">
              Kuota Sematan: {pinnedRunsCount}/{ARCHIVE_PINNED_LIMIT} · Best Run: {bestRunCount}/1 · Log Terakhir: Maks {ARCHIVE_RECENT_LIMIT}
            </span>
          </div>
        </div>
      </ModalBackdrop>

      <ArchiveRunDetailModal
        run={selectedRun}
        onClose={() => setSelectedRunId(null)}
        onTogglePin={handleTogglePin}
        pinNotice={pinNotice}
      />
    </>
  );
};
