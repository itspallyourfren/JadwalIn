// src/components/EndingDecisionTimingPanel.tsx - Decision Latency & Favorite Cards Analysis for Ending Screen
import React, { useMemo } from 'react';
import {
  Timer,
  Trophy,
  Zap,
  HelpCircle,
  Clock,
  Sparkles,
  Archive,
} from 'lucide-react';
import type {
  ActiveRunState,
  RunSummary,
  TechniqueData,
  TechniqueId,
} from '../data/types';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';
import { getCardAsset } from '../data/assetMap';
import { calcRunActionTiming } from '../engine/mapsReflection';
import teknikJson from '../data/teknik.json';

interface EndingDecisionTimingPanelProps {
  currentRun: ActiveRunState;
  summary: RunSummary;
}

const allTeknik = teknikJson as TechniqueData[];
const teknikMap: Record<string, TechniqueData> = Object.fromEntries(allTeknik.map((t) => [t.id, t]));

export const EndingDecisionTimingPanel: React.FC<EndingDecisionTimingPanelProps> = ({
  currentRun,
  summary,
}) => {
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

  // Top 3 Favorite Cards
  const top3Cards = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of history) {
      if (a.type === 'CARD' && a.techniqueId) {
        counts[a.techniqueId] = (counts[a.techniqueId] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .map(([id, count]) => ({
        id,
        count,
        data: teknikMap[id],
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
  }, [history]);

  const tempoLabel = summary.maps15?.latency?.tempoLabel ?? 'Deliberatif-Seimbang';

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 my-2 select-none text-[#3D2614] shadow-sm">
      {/* Sub-Header & Controls */}
      <div className="flex items-center justify-between pb-3 border-b-2 border-[#D4C3A3] shrink-0 gap-3">
        <div className="flex items-center gap-2">
          <Timer size={18} className="text-[#5C3D28]" />
          <h4 className="text-base font-black text-[#3D2614] uppercase tracking-wide">
            ANALISIS TEMPO &amp; KARTU ANDALAN
          </h4>
        </div>

        {/* Notice Info: Tersimpan di Arsip */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E] text-xs font-bold shadow-2xs">
          <Archive size={14} className="text-[#B45309] shrink-0" />
          <span>
            Seluruh laporan ini tersimpan otomatis &amp; bisa dilihat kembali di menu <strong>Arsip Galeri</strong>.
          </span>
        </div>
      </div>

      {/* Main Grid: 2 Columns */}
      <div className="flex-1 grid grid-cols-12 gap-4 overflow-hidden pt-3.5">
        {/* Kolom Kiri (Cols 6): Top 3 Kartu Favorit */}
        <div className="col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col overflow-hidden">
          <div className="border-b-2 border-[#D4C3A3] pb-2 mb-3 shrink-0 flex items-center justify-between">
            <div>
              <h5 className="text-sm font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                <Trophy size={16} className="text-[#B45309]" />
                <span>TOP 3 KARTU TERFAVORIT</span>
              </h5>
              <p className="text-xs font-semibold text-[#7A583A]">
                Kartu teknik belajar yang paling sering kamu andalkan semester ini
              </p>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-3 gap-3 overflow-y-auto custom-scrollbar content-start">
            {top3Cards.length === 0 ? (
              <div className="col-span-3 h-48 flex items-center justify-center text-center text-xs font-bold text-[#8C6D53]">
                Belum ada data kartu yang dimainkan.
              </div>
            ) : (
              top3Cards.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 flex flex-col items-center text-center gap-2 shadow-2xs"
                >
                  <span
                    className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase border ${
                      idx === 0
                        ? 'bg-[#FEF3C7] text-[#92400E] border-[#F59E0B]'
                        : 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]'
                    }`}
                  >
                    #{idx + 1} · {item.count}x Pakai
                  </span>
                  <div className="w-22 aspect-[3/4] rounded-lg overflow-hidden border border-[#D4C3A3] bg-[#F5EFE6] flex items-center justify-center">
                    {item.data ? (
                      <div className="pointer-events-none scale-80 origin-center">
                        <FigmaCardView card={item.data} width={95} />
                      </div>
                    ) : (
                      <img
                        src={getCardAsset(item.id as TechniqueId)}
                        alt={item.id}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <h6 className="text-xs font-black text-[#3D2614] truncate w-full">
                    {item.data?.name ?? 'Kartu Teknik'}
                  </h6>
                  <p className="text-[11px] font-medium text-[#7A583A] line-clamp-2 leading-tight">
                    {item.data?.specialEffect || item.data?.description || '-'}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Kolom Kanan (Cols 6): Analisis Tempo Keputusan */}
        <div className="col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col gap-3.5 overflow-y-auto custom-scrollbar">
          <div className="border-b-2 border-[#D4C3A3] pb-2 shrink-0 flex items-center justify-between">
            <div>
              <h5 className="text-sm font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                <Clock size={16} className="text-[#2D6A4F]" />
                <span>KECEPATAN BERPIKIR &amp; TEMPO BELAJAR</span>
              </h5>
              <p className="text-xs font-semibold text-[#7A583A]">
                Profil ketenangan dan gaya pengambilan keputusanmu
              </p>
            </div>
            <span className="px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-xs font-black">
              {tempoLabel}
            </span>
          </div>

          {/* 3 Kotak Stat Utama */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 text-center shadow-2xs">
              <span className="block text-[10px] font-black uppercase text-[#7A583A] mb-1">
                Total Waktu Run
              </span>
              <strong className="text-xl font-black text-[#075985]">
                {timingStats.durationText}
              </strong>
            </div>
            <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 text-center shadow-2xs">
              <span className="block text-[10px] font-black uppercase text-[#7A583A] mb-1">
                Pilih Kartu
              </span>
              <strong className="text-xl font-black text-[#3D2614]">
                {timingStats.avgCardSec}s
              </strong>
            </div>
            <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 text-center shadow-2xs">
              <span className="block text-[10px] font-black uppercase text-[#7A583A] mb-1">
                Pilih Rehat
              </span>
              <strong className="text-xl font-black text-[#B45309]">
                {timingStats.avgRestSec}s
              </strong>
            </div>
          </div>

          {/* Spontan vs Ragu Count */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-lg bg-[#E8F5E9] text-[#2D6A4F] border border-[#81C784] flex items-center justify-center shrink-0">
                <Zap size={20} />
              </div>
              <div>
                <span className="block text-[10px] font-black uppercase text-[#7A583A]">
                  Aksi Spontan (&lt; 2s)
                </span>
                <strong className="text-base font-black text-[#2D6A4F]">
                  {summary.maps15?.latency?.impulsiveCount ?? 0} kali
                </strong>
              </div>
            </div>

            <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-center gap-3 shadow-2xs">
              <div className="w-10 h-10 rounded-lg bg-[#FEE2E2] text-[#B91C1C] border border-[#F87171] flex items-center justify-center shrink-0">
                <HelpCircle size={20} />
              </div>
              <div>
                <span className="block text-[10px] font-black uppercase text-[#7A583A]">
                  Berpikir Lama (&gt; 8s)
                </span>
                <strong className="text-base font-black text-[#B91C1C]">
                  {summary.maps15?.latency?.hesitationCount ?? 0} kali
                </strong>
              </div>
            </div>
          </div>

          {/* Evaluasi Singkat */}
          <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3.5 flex flex-col gap-1.5 shadow-2xs">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#3D2614] uppercase">
              <Sparkles size={14} className="text-[#B45309]" />
              <span>Catatan Gaya Regulasi Diri</span>
            </div>
            <p className="text-xs text-[#5C3D24] font-medium leading-relaxed">
              {timingStats.avgCardSec !== '-' && Number(timingStats.avgCardSec) < 3.5
                ? 'Kamu memiliki kecenderungan mengeksekusi aksi secara cepat dan intuitif. Strategi ini sangat efisien saat tugas menumpuk, tetapi pastikan tetap mempertimbangkan kebutuhan energi dan stres di babak mendatang.'
                : 'Kamu mengambil waktu berpikir yang cukup sebelum menentukan kartu belajar atau istirahat. Sikap penuh pertimbangan ini membantumu menghemat energi dan meminimalkan risiko burnout.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
