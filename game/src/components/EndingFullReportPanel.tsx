// src/components/EndingFullReportPanel.tsx - Full In-Depth Semester Report for Ending Screen
import React, { useState, useMemo } from 'react';
import {
  FileText,
  Layers,
  ScrollText,
  Trophy,
  Star,
  CheckCircle2,
  XCircle,
  Timer,
  Archive,
} from 'lucide-react';
import type {
  ActiveRunState,
  RunSummary,
  TechniqueData,
  TechniqueId,
  CardTier,
  Grade,
} from '../data/types';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';
import { getCardAsset } from '../data/assetMap';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';
import { calcRunActionTiming } from '../engine/mapsReflection';
import { ArchiveRunActionLog } from './ArchiveRunActionLog';
import teknikJson from '../data/teknik.json';
import jadwalKuliahJson from '../data/jadwal_kuliah.json';

interface EndingFullReportPanelProps {
  currentRun: ActiveRunState;
  summary: RunSummary;
}

type ReportTab = 'KHS_AND_TASKS' | 'FINAL_DECK' | 'DECISION_TIMING' | 'ACTION_LOG';

const GRADE_STYLE_MAP: Record<string, string> = {
  A: 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]',
  'A-': 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]',
  'B+': 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  B: 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  'B-': 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  'C+': 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  C: 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  'C-': 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  D: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]',
  E: 'bg-[#FEE2E2] text-[#991B1B] border-[#EF4444]',
};

const allTeknik = teknikJson as TechniqueData[];
const teknikMap: Record<string, TechniqueData> = Object.fromEntries(allTeknik.map((t) => [t.id, t]));

export const EndingFullReportPanel: React.FC<EndingFullReportPanelProps> = ({
  currentRun,
  summary,
}) => {
  const [activeTab, setActiveTab] = useState<ReportTab>('KHS_AND_TASKS');
  const [tierFilter, setTierFilter] = useState<'ALL' | CardTier>('ALL');

  const history = useMemo(() => {
    return summary.actionHistory ?? currentRun.actionHistory ?? [];
  }, [summary.actionHistory, currentRun.actionHistory]);

  const timingStats = useMemo(() => {
    const computed = calcRunActionTiming(history, undefined, undefined, summary.maps15);
    const avgCardSec = computed.avgCardDecisionMs ? (computed.avgCardDecisionMs / 1000).toFixed(1) : '-';
    const avgRestSec = computed.avgRestDecisionMs ? (computed.avgRestDecisionMs / 1000).toFixed(1) : '-';
    const durationText = computed.runDurationMs
      ? `${Math.floor(computed.runDurationMs / 60000)}m ${Math.floor((computed.runDurationMs % 60000) / 1000)}s`
      : '-';
    return { avgCardSec, avgRestSec, durationText };
  }, [summary.maps15, history]);

  // Top 3 Cards
  const { top3Cards, top3Map } = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of history) {
      if (a.type === 'CARD' && a.techniqueId) {
        counts[a.techniqueId] = (counts[a.techniqueId] ?? 0) + 1;
      }
    }
    const sorted = Object.entries(counts)
      .map(([id, count]) => ({
        id,
        count,
        data: teknikMap[id],
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    const map = new Map<string, { rank: number; count: number }>();
    sorted.forEach((item, index) => {
      map.set(item.id, { rank: index + 1, count: item.count });
    });

    return { top3Cards: sorted, top3Map: map };
  }, [history]);

  // Deck
  const finalDeck = useMemo(() => {
    return summary.finalDeck ?? currentRun.deck ?? [];
  }, [summary.finalDeck, currentRun.deck]);

  const filteredFinalDeck = useMemo(() => {
    return finalDeck.filter((cardId) => {
      if (tierFilter === 'ALL') return true;
      const card = teknikMap[cardId];
      const tier = card ? getCardTier(card.rarity) : 'Biasa';
      return tier === tierFilter;
    });
  }, [finalDeck, tierFilter]);

  // Courses KHS
  const characterCourses = useMemo(() => {
    const matched = (
      jadwalKuliahJson as {
        characterId: string;
        course: string;
        sks: number;
        sessionType?: string;
        totalActiveSessions?: number;
      }[]
    ).filter((j) => j.characterId === currentRun.characterId && j.course);
    const uniqueCourseNames = Array.from(new Set(matched.map((j) => j.course)));

    return uniqueCourseNames.map((courseName) => {
      const matchedCourse = matched.find((j) => j.course === courseName);
      const sks = matchedCourse?.sks ?? 3;
      const val =
        summary.courseUnderstanding?.[courseName] ??
        currentRun.courseUnderstanding[courseName] ??
        0;
      const grade: Grade =
        summary.courseGrades?.[courseName] ??
        currentRun.courseGrades?.[courseName] ??
        'A';

      return {
        name: courseName,
        sks,
        understanding: val,
        grade,
      };
    });
  }, [currentRun.characterId, summary.courseUnderstanding, currentRun.courseUnderstanding, summary.courseGrades, currentRun.courseGrades]);

  // Tasks
  const rawTasks = useMemo(() => {
    return summary.activeTasks ?? currentRun.activeTasks ?? [];
  }, [summary.activeTasks, currentRun.activeTasks]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 my-2 select-none text-[#3D2614] shadow-sm">
      {/* Sub-Tabs Navigation & Archive Info Notice */}
      <div className="flex items-center justify-between pb-3 border-b-2 border-[#D4C3A3] shrink-0 gap-3">
        <div className="flex items-center gap-1.5 bg-[#EADBCE] p-1.5 rounded-xl border border-[#D4C3A3]">
          <button
            type="button"
            onClick={() => setActiveTab('KHS_AND_TASKS')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'KHS_AND_TASKS'
                ? 'bg-[#3D2614] text-[#FAF6EE]'
                : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
            }`}
          >
            <FileText size={14} />
            <span>KHS &amp; TUGAS</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('FINAL_DECK')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'FINAL_DECK'
                ? 'bg-[#3D2614] text-[#FAF6EE]'
                : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
            }`}
          >
            <Layers size={14} />
            <span>DEK AKHIR ({finalDeck.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('DECISION_TIMING')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'DECISION_TIMING'
                ? 'bg-[#3D2614] text-[#FAF6EE]'
                : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
            }`}
          >
            <Timer size={14} />
            <span>TEMPO KEPUTUSAN</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('ACTION_LOG')}
            className={`px-3 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'ACTION_LOG'
                ? 'bg-[#3D2614] text-[#FAF6EE]'
                : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
            }`}
          >
            <ScrollText size={14} />
            <span>CATATAN BABAK ({history.length})</span>
          </button>
        </div>

        {/* Notice Info: Tersimpan di Arsip */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold shadow-2xs">
          <Archive size={14} className="text-amber-700 shrink-0" />
          <span>Seluruh laporan ini tersimpan otomatis &amp; bisa dilihat kembali di menu <strong>Arsip Galeri</strong>.</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden pt-3.5">
        {/* TAB 1: KHS & TASKS */}
        {activeTab === 'KHS_AND_TASKS' && (
          <div className="h-full grid grid-cols-12 gap-4 overflow-hidden">
            {/* Left 6 Cols: KHS Mata Kuliah */}
            <div className="col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col overflow-hidden">
              <div className="border-b-2 border-[#D4C3A3] pb-2.5 mb-3 shrink-0 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                    <FileText size={18} className="text-[#5C3D28]" />
                    <span>NILAI AKHIR MATA KULIAH</span>
                  </h4>
                  <p className="text-xs font-semibold text-[#7A583A]">
                    Hasil evaluasi pemahaman materi kuliah semester ini
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2.5">
                {characterCourses.map((c) => (
                  <div
                    key={c.name}
                    className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs"
                  >
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-black text-[#3D2614] truncate">{c.name}</span>
                        <span className="text-xs font-black text-[#7A583A] bg-[#EADBCE] px-2 py-0.5 rounded border border-[#CBB59D]">
                          {c.sks} SKS · {c.understanding} pt
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-[#EADBCE] rounded-full overflow-hidden border border-[#CBB59D]">
                        <div
                          className="h-full bg-[#FF976A]"
                          style={{ width: `${Math.min(100, Math.round((c.understanding / 120) * 100))}%` }}
                        />
                      </div>
                    </div>
                    <div
                      className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center text-lg font-black shrink-0 ${
                        GRADE_STYLE_MAP[c.grade] ?? 'bg-[#EADBCE] text-[#3D2614] border-[#CBB59D]'
                      }`}
                    >
                      {c.grade}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Cols: Tasks Summary */}
            <div className="col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col overflow-hidden">
              <div className="border-b-2 border-[#D4C3A3] pb-2.5 mb-3 shrink-0 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                    <CheckCircle2 size={18} className="text-[#2D6A4F]" />
                    <span>PENYELESAIAN TUGAS AKADEMIK</span>
                  </h4>
                  <p className="text-xs font-semibold text-[#7A583A]">
                    Tuntas: <strong>{summary.completedTasksCount}</strong> dari {rawTasks.length} tugas
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2.5">
                {rawTasks.map((t) => {
                  const isDone = t.status === 'COMPLETED';
                  const pct = t.targetProgress > 0 ? Math.min(100, Math.round((t.progress / t.targetProgress) * 100)) : 0;
                  return (
                    <div
                      key={t.id}
                      className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          {isDone ? (
                            <CheckCircle2 size={16} className="text-emerald-700 shrink-0" />
                          ) : (
                            <XCircle size={16} className="text-rose-700 shrink-0" />
                          )}
                          <span className="text-sm font-black text-[#3D2614] truncate">{t.name}</span>
                          <span className="px-2 py-0.5 rounded bg-[#EADBCE] text-[#5C3D24] text-[10px] font-black uppercase">
                            {t.scale}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-xs font-bold text-[#7A583A]">
                          <span>{t.course}</span>
                          <span className={isDone ? 'text-emerald-700' : 'text-rose-700'}>
                            {isDone ? 'Tuntas Dikumpulkan' : `${t.progress}/${t.targetProgress} (${pct}%)`}
                          </span>
                        </div>
                      </div>
                      {t.finalGrade && (
                        <div
                          className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center text-sm font-black shrink-0 ${
                            GRADE_STYLE_MAP[t.finalGrade] ?? 'bg-[#EADBCE] text-[#3D2614] border-[#CBB59D]'
                          }`}
                        >
                          {t.finalGrade}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: FINAL DECK */}
        {activeTab === 'FINAL_DECK' && (
          <div className="h-full bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2.5 mb-3 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-[#7A583A] uppercase tracking-wider">
                  Filter Tingkat:
                </span>
                {(['ALL', 'Biasa', 'Langka', 'Epik', 'Paripurna'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setTierFilter(tier)}
                    className={`px-2.5 py-0.5 rounded-lg text-xs font-black uppercase transition-colors cursor-pointer border ${
                      tierFilter === tier
                        ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#5C3D24]'
                        : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                    }`}
                  >
                    {tier === 'ALL' ? 'Semua' : tier}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar grid grid-cols-2 gap-3 content-start">
              {filteredFinalDeck.map((cardId, index) => {
                const card = teknikMap[cardId];
                const tier = card ? getCardTier(card.rarity) : 'Biasa';
                const tierStyle = getCardTierBadgeStyle(tier);
                const topInfo = top3Map.get(cardId);

                return (
                  <div
                    key={`${cardId}-${index}`}
                    className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-center gap-3 shadow-2xs"
                  >
                    <div className="w-18 aspect-[3/4] rounded-lg overflow-hidden border border-[#D4C3A3] bg-[#F5EFE6] shrink-0 flex items-center justify-center">
                      {card ? (
                        <div className="pointer-events-none scale-75 origin-center">
                          <FigmaCardView card={card} width={90} />
                        </div>
                      ) : (
                        <img src={getCardAsset(cardId as TechniqueId)} alt={cardId} className="w-full h-full object-contain" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border ${tierStyle}`}>
                          {tier}
                        </span>
                        {topInfo && (
                          <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] text-[10px] font-black flex items-center gap-1">
                            <Star size={10} className="fill-[#F59E0B]" />
                            <span>TOP #{topInfo.rank} ({topInfo.count}x)</span>
                          </span>
                        )}
                      </div>
                      <h5 className="text-sm font-black text-[#3D2614] truncate">
                        {card?.name ?? 'Kartu Teknik'}
                      </h5>
                      <p className="text-xs font-medium text-[#5C3D24] line-clamp-2">
                        {card?.specialEffect || card?.description || '-'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: DECISION TIMING & TOP 3 CARDS */}
        {activeTab === 'DECISION_TIMING' && (
          <div className="h-full grid grid-cols-12 gap-4 overflow-hidden">
            {/* Left 6 Cols: Top 3 Cards */}
            <div className="col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col overflow-hidden">
              <div className="border-b-2 border-[#D4C3A3] pb-2.5 mb-3 shrink-0">
                <h4 className="text-base font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                  <Trophy size={18} className="text-[#B45309]" />
                  <span>TOP 3 KARTU TEKNIK TERFAVORIT</span>
                </h4>
                <p className="text-xs font-semibold text-[#7A583A]">
                  Kartu yang paling sering dimainkan selama semester
                </p>
              </div>

              <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar grid grid-cols-3 gap-2.5 content-start">
                {top3Cards.map((item, idx) => (
                  <div
                    key={item.id}
                    className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-2.5 flex flex-col items-center text-center gap-1.5 shadow-2xs"
                  >
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        idx === 0 ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]' : 'bg-[#3D2614] text-[#FAF6EE]'
                      }`}
                    >
                      #{idx + 1} · {item.count}x Pakai
                    </span>
                    <div className="w-20 aspect-[3/4] rounded-lg overflow-hidden border border-[#D4C3A3] bg-[#F5EFE6] flex items-center justify-center">
                      {item.data ? (
                        <div className="pointer-events-none scale-75 origin-center">
                          <FigmaCardView card={item.data} width={90} />
                        </div>
                      ) : (
                        <img src={getCardAsset(item.id as TechniqueId)} alt={item.id} className="w-full h-full object-contain" />
                      )}
                    </div>
                    <h5 className="text-xs font-black text-[#3D2614] truncate w-full">
                      {item.data?.name ?? 'Kartu Teknik'}
                    </h5>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 6 Cols: Decision Timing Meters */}
            <div className="col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col gap-3 overflow-y-auto custom-scrollbar">
              <div className="border-b-2 border-[#D4C3A3] pb-2.5 shrink-0 flex items-center justify-between">
                <div>
                  <h4 className="text-base font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                    <Timer size={18} className="text-[#2D6A4F]" />
                    <span>ANALISIS TEMPO KEPUTUSAN</span>
                  </h4>
                  <p className="text-xs font-semibold text-[#7A583A]">
                    Kecepatan dan gaya mental saat memilih aksi
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-xs font-black">
                  {summary.maps15?.latency?.tempoLabel ?? 'Deliberatif-Seimbang'}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-2.5 text-center shadow-2xs">
                  <span className="block text-[10px] font-black uppercase text-[#7A583A] mb-0.5">
                    Total Durasi
                  </span>
                  <strong className="text-lg font-black text-[#075985]">
                    {timingStats.durationText}
                  </strong>
                </div>
                <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-2.5 text-center shadow-2xs">
                  <span className="block text-[10px] font-black uppercase text-[#7A583A] mb-0.5">
                    Pilih Kartu
                  </span>
                  <strong className="text-lg font-black text-[#3D2614]">
                    {timingStats.avgCardSec}s
                  </strong>
                </div>
                <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-2.5 text-center shadow-2xs">
                  <span className="block text-[10px] font-black uppercase text-[#7A583A] mb-0.5">
                    Pilih Rehat
                  </span>
                  <strong className="text-lg font-black text-[#B45309]">
                    {timingStats.avgRestSec}s
                  </strong>
                </div>
              </div>

              {/* Impulsive vs Hesitation Counts */}
              {summary.maps15?.latency && (
                <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
                  <div className="bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-2.5 flex items-center justify-between">
                    <span className="text-[#7A583A]">Aksi Spontan (&lt; 2s):</span>
                    <strong className="text-emerald-700 font-black">{summary.maps15.latency.impulsiveCount}x</strong>
                  </div>
                  <div className="bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-2.5 flex items-center justify-between">
                    <span className="text-[#7A583A]">Ragu / Pikir Lama (&gt; 8s):</span>
                    <strong className="text-rose-700 font-black">{summary.maps15.latency.hesitationCount}x</strong>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: FULL ACTION LOG */}
        {activeTab === 'ACTION_LOG' && (
          <div className="h-full overflow-hidden">
            <ArchiveRunActionLog history={history} />
          </div>
        )}
      </div>
    </div>
  );
};
