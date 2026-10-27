// src/components/MapsReflectionPanel.tsx - Cermin Regulasi Diri MAPS-15 & Telemetry Panel
import React, { useMemo, useState } from 'react';
import {
  Compass,
  Clock,
  ShieldCheck,
  Flame,
  Lightbulb,
  TrendingUp,
  TrendingDown,
  Minus,
  Copy,
  Check,
  ScrollText,
  Timer,
} from 'lucide-react';
import { ActionLogModal } from './ActionLogModal';
import { soundManager } from './AudioPlayer';
import { getCardAsset } from '../data/assetMap';
import teknikJson from '../data/teknik.json';
import type { ActiveRunState, Maps15Evaluation, RunSummary, TechniqueData, TechniqueId } from '../data/types';
import { evaluateMaps15, generateTelemetryCode } from '../engine/mapsReflection';

type MapsReflectionPanelProps = {
  currentRun: ActiveRunState;
  completedRuns: RunSummary[];
};

export const MapsReflectionPanel: React.FC<MapsReflectionPanelProps> = ({ currentRun, completedRuns }) => {
  const allTeknik = teknikJson as TechniqueData[];
  const [groupCode, setGroupCode] = useState<string>('01');
  const [copiedCode, setCopiedCode] = useState(false);
  const [isLogOpen, setIsLogOpen] = useState(false);

  const evaluation: Maps15Evaluation = useMemo(() => {
    return evaluateMaps15(currentRun);
  }, [currentRun]);

  // Run saat ini berada di indeks [0], sehingga Run sebelumnya berada di indeks [1]
  const previousRun = useMemo(() => {
    return completedRuns.length >= 2 ? completedRuns[1] : undefined;
  }, [completedRuns]);

  const prevEvaluation = previousRun?.maps15;
  const runNumber = Math.max(1, completedRuns.length);

  const topPlayedCards = useMemo(() => {
    return evaluation.topCards.map(({ id, count }) => {
      const card = allTeknik.find((t) => t.id === id);
      return {
        id: id as TechniqueId,
        name: card?.name ?? id,
        count,
        img: getCardAsset(id as TechniqueId),
      };
    });
  }, [evaluation.topCards, allTeknik]);

  const telemetryCode = useMemo(() => {
    return generateTelemetryCode(currentRun, evaluation, groupCode, runNumber);
  }, [currentRun, evaluation, groupCode, runNumber]);

  const handleCopyCode = () => {
    soundManager.playSfx('click');
    const setSuccess = () => {
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(telemetryCode).then(setSuccess).catch(() => {
        fallbackCopy();
      });
      return;
    }
    fallbackCopy();

    function fallbackCopy() {
      try {
        const ta = document.createElement('textarea');
        ta.value = telemetryCode;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        setSuccess();
      } catch {
        // Silent catch
      }
    }
  };

  const renderDeltaBadge = (currentScore: number, prevScore?: number) => {
    if (prevScore === undefined) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase bg-[#FEF3C7] text-[#B45309] border border-[#FCD34D]">
          SESI PERDANA
        </span>
      );
    }
    const diff = currentScore - prevScore;
    if (diff > 0) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider flex items-center gap-1 bg-[#E8F5E9] text-[#2D6A4F] border border-[#81C784]">
          <TrendingUp size={12} />
          <span>+{diff} pt vs Run Lalu</span>
        </span>
      );
    }
    if (diff < 0) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider flex items-center gap-1 bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]">
          <TrendingDown size={12} />
          <span>{diff} pt vs Run Lalu</span>
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider flex items-center gap-1 bg-[#EADBCE] text-[#6F5643] border border-[#D4C3A3]">
        <Minus size={12} />
        <span>Tetap</span>
      </span>
    );
  };

  const getStatusColor = (label: string) => {
    if (label === 'Manajemen Diri Paripurna' || label === 'Regulasi Optimal') return 'text-[#2D6A4F] border-[#81C784] bg-[#E8F5E9]';
    if (label === 'Stabil & Adaptif' || label === 'Cukup Terkendali') return 'text-[#B45309] border-[#FCD34D] bg-[#FEF3C7]';
    return 'text-[#B91C1C] border-[#FCA5A5] bg-[#FEE2E2]';
  };

  const dimensions = [
    {
      title: '1. Inisiasi Tugas (Anti-Penundaan)',
      icon: <Compass size={18} className="text-[#5C3D28] shrink-0" />,
      sub: 'Strategi Inisiasi & Memulai Tugas',
      data: evaluation.initiation,
      prevScore: prevEvaluation?.initiation.score,
    },
    {
      title: '2. Manajemen Waktu & Beban',
      icon: <Clock size={18} className="text-[#B45309] shrink-0" />,
      sub: 'Alokasi Waktu & Pengendalian Beban',
      data: evaluation.timeManagement,
      prevScore: prevEvaluation?.timeManagement.score,
    },
    {
      title: '3. Ketahanan Fokus & Perisai Distraksi',
      icon: <ShieldCheck size={18} className="text-[#2D6A4F] shrink-0" />,
      sub: 'Konsistensi Fokus & Perisai Distraksi',
      data: evaluation.focusPersistence,
      prevScore: prevEvaluation?.focusPersistence.score,
    },
  ];

  const { latency, actionCounts, archetype, taskSwitchCount } = evaluation;

  return (
    <>
      <div className="relative z-10 grid grid-cols-2 gap-7 my-2.5 flex-1 min-h-0 items-stretch">
        {/* KOLOM KIRI: 3 Dimensi Regulasi Diri & Kecepatan Kognitif */}
        <div className="w-full h-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col justify-between shadow-md overflow-y-auto custom-scrollbar">
          <div className="space-y-3">
            {/* Header: Bersih */}
            <div className="border-b-2 border-[#EADBCE] pb-3 flex items-center justify-between">
              <div>
                <h4 className="font-black text-sm tracking-widest text-[#3D2614] uppercase">
                  CERMIN REGULASI DIRI · EVALUASI PERILAKU
                </h4>
                <p className="text-xs text-[#6F5643] font-bold mt-0.5">
                  Refleksi Gaya Belajar & Pola Kebiasaan Mahasiswa
                </p>
              </div>
              <div className="text-right flex items-center gap-2.5">
                {renderDeltaBadge(evaluation.overallSelfRegulation, prevEvaluation?.overallSelfRegulation)}
                <div className="bg-[#EADBCE] border border-[#D4C3A3] rounded-xl px-3 py-1 text-right">
                  <span className="text-[9px] text-[#8C6D53] block font-black uppercase tracking-wider">
                    INDEKS REGULASI
                  </span>
                  <span className="text-xl font-black text-[#2D6A4F] leading-none">
                    {evaluation.overallSelfRegulation}{' '}
                    <span className="text-xs text-[#8C6D53] font-bold">/ 100</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Kartu Dimensi MAPS-15 */}
            <div className="space-y-2.5">
              {dimensions.map((dim, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {dim.icon}
                      <div>
                        <h5 className="font-black text-sm text-[#3D2614] leading-none">
                          {dim.title}
                        </h5>
                        <span className="text-xs text-[#6F5643] font-bold mt-0.5 block">
                          {dim.sub}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-xs font-black border ${getStatusColor(
                          dim.data.label
                        )}`}
                      >
                        {dim.data.label}
                      </span>
                      {renderDeltaBadge(dim.data.score, dim.prevScore)}
                      <span className="text-lg font-black text-[#3D2614] min-w-[28px] text-right">
                        {dim.data.score}
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#EADBCE] overflow-hidden border border-[#D4C3A3]">
                    <div
                      className="h-full rounded-full transition-all duration-500 bg-[#3D2614]"
                      style={{ width: `${Math.min(100, Math.max(0, dim.data.score))}%` }}
                    />
                  </div>

                  <div className="space-y-1 text-xs text-[#4A321F] bg-[#F5EFE6] p-2.5 rounded-xl border border-[#D4C3A3] font-medium">
                    <p className="leading-relaxed">
                      <strong className="text-[#8C6D53] mr-1">•</strong>
                      {dim.data.primaryFact}
                    </p>
                    <p className="leading-relaxed">
                      <strong className="text-[#8C6D53] mr-1">•</strong>
                      {dim.data.secondaryFact}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Panel Telemetri Latensi Keputusan & Rasio Aksi */}
            <div className="p-3 bg-[#F5EFE6] border border-[#D4C3A3] rounded-xl space-y-2">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-black uppercase tracking-wider text-[#5C3D28] flex items-center gap-1.5">
                  <Timer size={14} />
                  <span>TELEMETRI KECEPATAN KEPUTUSAN & RASIO AKSI</span>
                </span>
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded bg-[#EADBCE] text-[#3D2614] border border-[#D4C3A3]">
                  {latency.tempoLabel}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-[#FAF6EE] p-2 rounded-xl border border-[#D4C3A3]">
                  <span className="text-[#8C6D53] block font-bold text-[10px]">RATA-RATA</span>
                  <span className="text-sm font-black text-[#3D2614]">{latency.avgDecisionSeconds.toFixed(1)} dtk</span>
                </div>
                <div className="bg-[#FAF6EE] p-2 rounded-xl border border-[#D4C3A3]">
                  <span className="text-[#8C6D53] block font-bold text-[10px]">IMPULSIF (&lt;2.5s)</span>
                  <span className="text-sm font-black text-[#B45309]">{latency.impulsiveRate}% ({latency.impulsiveCount}x)</span>
                </div>
                <div className="bg-[#FAF6EE] p-2 rounded-xl border border-[#D4C3A3]">
                  <span className="text-[#8C6D53] block font-bold text-[10px]">RAGU (&gt;15s)</span>
                  <span className="text-sm font-black text-[#B91C1C]">{latency.hesitationRate}% ({latency.hesitationCount}x)</span>
                </div>
                <div className="bg-[#FAF6EE] p-2 rounded-xl border border-[#D4C3A3]">
                  <span className="text-[#8C6D53] block font-bold text-[10px]">RASIO & PINDAH</span>
                  <span className="text-sm font-black text-[#2D6A4F]">
                    {actionCounts.card}C/{actionCounts.rest}R/{actionCounts.lecture}L · {taskSwitchCount}x
                  </span>
                </div>
              </div>

              {/* Baris Chapter */}
              <div className="flex items-center justify-between text-xs text-[#6F5643] pt-0.5 px-2">
                <span className="font-bold">Latensi per Chapter:</span>
                <span className="font-black text-[#3D2614]">
                  Ch1: {latency.chapterAvgSeconds[0].toFixed(1)}s · Ch2: {latency.chapterAvgSeconds[1].toFixed(1)}s · Ch3:{' '}
                  {latency.chapterAvgSeconds[2].toFixed(1)}s · Ch4: {latency.chapterAvgSeconds[3].toFixed(1)}s
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN: Arketipe Prokrastinasi, Top Kartu, Diskusi, & Kode Rapor */}
        <div className="w-full h-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col justify-between shadow-md overflow-y-auto custom-scrollbar">
          <div className="space-y-3">
            {/* Kartu Arketipe Dominan */}
            <div className="p-3.5 bg-[#F5EFE6] border-2 border-[#8C6D53] rounded-xl space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#5C3D28]">
                  <Flame size={17} />
                  <span className="text-xs font-black tracking-widest uppercase">
                    ARKETIPE GAYA BELAJAR: {archetype.shortCode}
                  </span>
                </div>
                <span className="text-xs font-bold text-[#5C3D28] bg-[#EADBCE] px-2.5 py-0.5 rounded border border-[#D4C3A3]">
                  {archetype.subtitle}
                </span>
              </div>
              <h5 className="text-base font-black text-[#3D2614] leading-tight">{archetype.title}</h5>
              <p className="text-xs text-[#6F5643] font-bold">
                Akar Perilaku: {archetype.psychologicalRoot}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs font-medium">
                <div className="p-2.5 rounded-xl bg-[#E8F5E9] border border-[#81C784] text-[#2D6A4F]">
                  <strong className="block text-[#1B4332] text-[10px] uppercase font-black tracking-wider mb-1">
                    Kekuatan Utama:
                  </strong>
                  <p className="leading-snug text-[#2D6A4F]">{archetype.strengthFact}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-[#B91C1C]">
                  <strong className="block text-[#7F1D1D] text-[10px] uppercase font-black tracking-wider mb-1">
                    Titik Buta (Blind Spot):
                  </strong>
                  <p className="leading-snug text-[#B91C1C]">{archetype.blindSpotFact}</p>
                </div>
              </div>
            </div>

            {/* 3 Kartu Teknik Terbanyak Dimainkan */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-black text-[#3D2614] uppercase tracking-wider">
                  3 KARTU TEKNIK TERFAVORIT:
                </span>
                <span className="text-[10px] font-bold text-[#6F5643] bg-[#EADBCE] px-2 py-0.5 rounded border border-[#D4C3A3]">
                  Tag: Inisiasi {evaluation.categoryCounts.init}x · Rencana {evaluation.categoryCounts.plan}x · Perisai{' '}
                  {evaluation.categoryCounts.shield}x
                </span>
              </div>
              {topPlayedCards.length === 0 ? (
                <p className="text-xs text-[#8C6D53] italic p-3 bg-[#F5EFE6] rounded-xl border border-[#D4C3A3]">
                  Belum ada kartu teknik yang dimainkan pada run ini.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-2.5">
                  {topPlayedCards.map((c) => (
                    <div
                      key={c.id}
                      className="p-2 bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl flex items-center gap-2.5 hover:border-[#8C6D53] transition-colors"
                    >
                      <div className="w-10 aspect-[3/4] rounded-md overflow-hidden shrink-0 border border-[#D4C3A3]">
                        <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs font-black text-[#3D2614] truncate block">
                          {c.name}
                        </span>
                        <span className="text-xs font-black text-[#B45309] block mt-0.5">
                          {c.count}x Main
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Catatan Refleksi Mahasiswa */}
            <div className="p-3 bg-[#EFE6D8] border border-[#C5B294] rounded-xl">
              <div className="flex items-center gap-2 text-[#5C3D28] mb-1">
                <Lightbulb size={15} />
                <h5 className="font-black text-xs uppercase tracking-wider">
                  CATATAN REFLEKSI & STRATEGI MAHASISWA
                </h5>
              </div>
              <p className="text-xs text-[#4A321F] leading-relaxed italic font-medium">
                "{archetype.discussionPrompt}"
              </p>
            </div>
          </div>

          {/* Panel Kode Rapor Tunggal & Tombol Rekaman 64 Babak */}
          <div className="pt-3 border-t-2 border-[#EADBCE] space-y-2.5">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 bg-[#EADBCE] border border-[#D4C3A3] rounded-xl px-3 py-1.5 shrink-0">
                <span className="text-[10px] font-black text-[#6F5643] uppercase">ID SESI:</span>
                <input
                  type="text"
                  value={groupCode}
                  onChange={(e) => setGroupCode(e.target.value)}
                  maxLength={8}
                  placeholder="01"
                  className="w-12 bg-transparent text-xs font-black text-[#3D2614] outline-none text-center border-b border-[#8C6D53]"
                />
              </div>
              <div className="flex-1 bg-[#F5EFE6] border border-[#D4C3A3] rounded-xl px-3 py-1.5 overflow-hidden">
                <p className="text-xs font-mono text-[#5C3D28] font-bold truncate select-all" title={telemetryCode}>
                  {telemetryCode}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyCode}
                className="flat-sheen px-4 py-2.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] font-black text-xs tracking-wider flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer border border-[#8C6D53]"
              >
                {copiedCode ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedCode ? 'KODE EVALUASI TERSALIN!' : 'SALIN KODE EVALUASI'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setIsLogOpen(true);
                }}
                className="flat-sheen px-4 py-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] text-[#3D2614] font-black text-xs tracking-wider flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <ScrollText size={15} />
                <span>BUKA REKAMAN 64 BABAK</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <ActionLogModal
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
        actionHistory={currentRun.actionHistory ?? []}
      />
    </>
  );
};
