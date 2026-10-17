// src/components/MapsReflectionPanel.tsx - Cermin Regulasi Diri MAPS-15 & Telemetry Panel
import React, { useMemo, useState } from 'react';
import {
  Compass,
  Clock,
  ShieldCheck,
  Flame,
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
  Copy,
  Check,
  ScrollText,
  Timer,
} from 'lucide-react';
import { GlassPanel } from './GlassPanel';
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
        <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase bg-amber-400/20 text-amber-300 border border-amber-400/40">
          BASELINE RUN #1
        </span>
      );
    }
    const diff = currentScore - prevScore;
    if (diff > 0) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider flex items-center gap-1 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
          <TrendingUp size={12} />
          <span>+{diff} pt vs Run Lalu</span>
        </span>
      );
    }
    if (diff < 0) {
      return (
        <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider flex items-center gap-1 bg-rose-500/20 text-rose-300 border border-rose-400/40">
          <TrendingDown size={12} />
          <span>{diff} pt vs Run Lalu</span>
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-[10px] font-black tracking-wider flex items-center gap-1 bg-sky-500/20 text-sky-300 border border-sky-400/40">
        <Minus size={12} />
        <span>Tetap</span>
      </span>
    );
  };

  const getStatusColor = (label: string) => {
    if (label === 'Regulasi Optimal') return 'text-[var(--color-understanding)] border-[var(--color-understanding)]/50 bg-[var(--color-understanding)]/15';
    if (label === 'Cukup Terkendali') return 'text-[var(--color-accent-amber)] border-[var(--color-accent-amber)]/50 bg-[var(--color-accent-amber)]/15';
    return 'text-[var(--color-stress)] border-[var(--color-stress)]/50 bg-[var(--color-stress)]/15';
  };

  const dimensions = [
    {
      title: '1. Inisiasi Tugas (Anti-Penundaan)',
      icon: <Compass size={18} className="text-[var(--color-blue-sky)] shrink-0" />,
      sub: 'Mengatasi Core Procrastination (LO 1)',
      data: evaluation.initiation,
      prevScore: prevEvaluation?.initiation.score,
    },
    {
      title: '2. Manajemen Waktu & Beban',
      icon: <Clock size={18} className="text-[var(--color-accent-amber)] shrink-0" />,
      sub: 'Mengatasi Poor Time Management (LO 2)',
      data: evaluation.timeManagement,
      prevScore: prevEvaluation?.timeManagement.score,
    },
    {
      title: '3. Ketahanan Fokus & Perisai Distraksi',
      icon: <ShieldCheck size={18} className="text-[var(--color-understanding)] shrink-0" />,
      sub: 'Mengatasi Work Disconnection (LO 3)',
      data: evaluation.focusPersistence,
      prevScore: prevEvaluation?.focusPersistence.score,
    },
  ];

  const { latency, actionCounts, archetype, taskSwitchCount } = evaluation;

  return (
    <>
      <div className="relative z-10 grid grid-cols-2 gap-7 my-auto h-[580px] items-stretch">
        {/* KOLOM KIRI: 3 Dimensi MAPS-15 & Kecepatan Kognitif */}
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full"
          innerClassName="p-6 flex flex-col justify-between overflow-y-auto"
        >
          <div className="space-y-3">
            {/* Header: Bersih dengan margin aman dari sudut miring */}
            <div className="border-b border-white/15 pb-3 flex items-center justify-between pr-7">
              <div>
                <h4 className="font-black text-sm tracking-widest text-[var(--color-blue-sky)] uppercase">
                  CERMIN REGULASI DIRI (MAPS-15) · RUN #{runNumber}
                </h4>
                <p className="text-xs text-[var(--color-ink-muted)] font-bold mt-0.5">
                  Stealth Behavioral & Decision Latency Assessment
                </p>
              </div>
              <div className="text-right flex items-center gap-2.5">
                {renderDeltaBadge(evaluation.overallSelfRegulation, prevEvaluation?.overallSelfRegulation)}
                <div className="bg-black/50 border border-white/15 rounded-xl px-3 py-1.5 text-right">
                  <span className="text-[10px] text-[var(--color-ink-muted)] block font-black uppercase tracking-wider">
                    INDEKS REGULASI
                  </span>
                  <span className="text-2xl font-black text-[var(--color-accent-amber)] leading-none">
                    {evaluation.overallSelfRegulation}{' '}
                    <span className="text-xs text-[var(--color-ink-muted)] font-bold">/ 100</span>
                  </span>
                </div>
              </div>
            </div>

            {/* 3 Kartu Dimensi MAPS-15 dengan teks jelas dan kontras tinggi */}
            <div className="space-y-2.5">
              {dimensions.map((dim, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white/5 border border-white/10 rounded-xl flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      {dim.icon}
                      <div>
                        <h5 className="font-black text-sm text-white leading-none">
                          {dim.title}
                        </h5>
                        <span className="text-xs text-sky-200/90 font-bold mt-1 block">
                          {dim.sub}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-black border ${getStatusColor(
                          dim.data.label
                        )}`}
                      >
                        {dim.data.label}
                      </span>
                      {renderDeltaBadge(dim.data.score, dim.prevScore)}
                      <span className="text-xl font-black text-white min-w-[30px] text-right">
                        {dim.data.score}
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-2.5 rounded-full bg-black/50 overflow-hidden border border-white/15">
                    <div
                      className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-[var(--color-blue-sky)] to-[var(--color-accent-amber)]"
                      style={{ width: `${Math.min(100, Math.max(0, dim.data.score))}%` }}
                    />
                  </div>

                  <div className="space-y-1 text-sm text-slate-100 bg-black/50 p-2.5 rounded-xl border border-white/10 font-medium">
                    <p className="leading-relaxed">
                      <strong className="text-[var(--color-blue-sky)] mr-1">•</strong>
                      {dim.data.primaryFact}
                    </p>
                    <p className="leading-relaxed">
                      <strong className="text-[var(--color-blue-sky)] mr-1">•</strong>
                      {dim.data.secondaryFact}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Panel Telemetri Latensi Keputusan & Rasio Aksi */}
            <div className="p-3 bg-sky-950/70 border border-sky-400/40 rounded-xl space-y-2 ml-0.5 mr-0.5 mb-0.5">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-black uppercase tracking-wider text-sky-300 flex items-center gap-1.5">
                  <Timer size={15} />
                  <span>TELEMETRI KECEPATAN KEPUTUSAN & RASIO AKSI</span>
                </span>
                <span className="text-xs font-black px-2.5 py-0.5 rounded bg-sky-500/25 text-sky-100 border border-sky-400/40">
                  {latency.tempoLabel}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-black/60 p-2 rounded-xl border border-white/15">
                  <span className="text-slate-300 block font-bold text-[11px]">RATA-RATA</span>
                  <span className="text-sm font-black text-white">{latency.avgDecisionSeconds.toFixed(1)} dtk</span>
                </div>
                <div className="bg-black/60 p-2 rounded-xl border border-white/15">
                  <span className="text-slate-300 block font-bold text-[11px]">IMPULSIF (&lt;2.5s)</span>
                  <span className="text-sm font-black text-amber-300">{latency.impulsiveRate}% ({latency.impulsiveCount}x)</span>
                </div>
                <div className="bg-black/60 p-2 rounded-xl border border-white/15">
                  <span className="text-slate-300 block font-bold text-[11px]">RAGU (&gt;15s)</span>
                  <span className="text-sm font-black text-rose-300">{latency.hesitationRate}% ({latency.hesitationCount}x)</span>
                </div>
                <div className="bg-black/60 p-2 rounded-xl border border-white/15">
                  <span className="text-slate-300 block font-bold text-[11px]">RASIO & PINDAH</span>
                  <span className="text-sm font-black text-emerald-300">
                    {actionCounts.card}C/{actionCounts.rest}R/{actionCounts.lecture}L · {taskSwitchCount}x
                  </span>
                </div>
              </div>

              {/* Baris Chapter: Diberi indent aman agar tidak terpotong sudut miring */}
              <div className="flex items-center justify-between text-xs text-slate-200 pt-0.5 pl-4 pr-3">
                <span className="font-bold">Latensi per Chapter:</span>
                <span className="font-black text-sky-200">
                  Ch1: {latency.chapterAvgSeconds[0].toFixed(1)}s · Ch2: {latency.chapterAvgSeconds[1].toFixed(1)}s · Ch3:{' '}
                  {latency.chapterAvgSeconds[2].toFixed(1)}s · Ch4: {latency.chapterAvgSeconds[3].toFixed(1)}s
                </span>
              </div>
            </div>
          </div>
        </GlassPanel>

        {/* KOLOM KANAN: Arketipe Prokrastinasi, Top Kartu, Diskusi, & Kode Rapor */}
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full"
          innerClassName="p-6 flex flex-col justify-between overflow-y-auto"
        >
          <div className="space-y-3">
            {/* Kartu Arketipe Dominan Kelompok */}
            <div className="p-3.5 bg-gradient-to-r from-amber-500/15 via-blue-900/40 to-sky-500/15 border border-amber-400/40 rounded-xl space-y-2 mr-0.5">
              <div className="flex items-center justify-between pr-7">
                <div className="flex items-center gap-2 text-[var(--color-accent-amber)]">
                  <Flame size={18} />
                  <span className="text-xs font-black tracking-widest uppercase">
                    ARKETIPE REGULASI TIM: {archetype.shortCode}
                  </span>
                </div>
                <span className="text-xs font-bold text-sky-200 bg-sky-950/70 px-2.5 py-0.5 rounded border border-sky-400/30">
                  {archetype.subtitle}
                </span>
              </div>
              <h5 className="text-base font-black text-white leading-tight">{archetype.title}</h5>
              <p className="text-sm text-amber-200 font-semibold">
                Akar Psikologis: {archetype.psychologicalRoot}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-1 text-sm font-medium">
                <div className="p-2.5 rounded-xl bg-emerald-950/70 border border-emerald-400/40 text-emerald-100">
                  <strong className="block text-emerald-300 text-xs uppercase font-black tracking-wider mb-1">
                    Kekuatan Tim:
                  </strong>
                  <p className="leading-snug text-slate-100">{archetype.strengthFact}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-rose-950/70 border border-rose-400/40 text-rose-100">
                  <strong className="block text-rose-300 text-xs uppercase font-black tracking-wider mb-1">
                    Titik Buta (Blind Spot):
                  </strong>
                  <p className="leading-snug text-slate-100">{archetype.blindSpotFact}</p>
                </div>
              </div>
            </div>

            {/* 3 Kartu Teknik Terbanyak Dimainkan */}
            <div>
              <div className="flex items-center justify-between mb-2 pr-4">
                <span className="text-sm font-black text-white uppercase tracking-wider">
                  3 KARTU TEKNIK TERFAVORIT:
                </span>
                <span className="text-xs font-bold text-sky-200 bg-black/40 px-2.5 py-1 rounded border border-white/10">
                  Tag: Inisiasi {evaluation.categoryCounts.init}x · Rencana {evaluation.categoryCounts.plan}x · Perisai{' '}
                  {evaluation.categoryCounts.shield}x
                </span>
              </div>
              {topPlayedCards.length === 0 ? (
                <p className="text-sm text-slate-200 italic p-3 bg-black/40 rounded-xl border border-white/10">
                  Belum ada kartu teknik yang dimainkan pada run ini.
                </p>
              ) : (
                <div className="grid grid-cols-3 gap-3">
                  {topPlayedCards.map((c) => (
                    <div
                      key={c.id}
                      className="p-2.5 bg-black/50 border border-white/15 rounded-xl flex items-center gap-3 hover:border-amber-400/40 transition-colors"
                    >
                      <div className="w-12 aspect-[3/4] rounded-md overflow-hidden shrink-0 border border-white/20 shadow-md">
                        <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-sm font-black text-white truncate block">
                          {c.name}
                        </span>
                        <span className="text-sm font-black text-[var(--color-accent-amber)] block mt-0.5">
                          {c.count}x Main
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bahan Diskusi Kelompok */}
            <div className="p-3 bg-[var(--color-blue-core)]/25 border border-[var(--color-blue-sky)]/40 rounded-xl">
              <div className="flex items-center gap-2 text-[var(--color-accent-yellow)] mb-1">
                <Users size={16} />
                <h5 className="font-black text-xs uppercase tracking-wider">
                  PANDUAN DISKUSI & AUDIT KELOMPOK (LK-01 / LK-02)
                </h5>
              </div>
              <p className="text-sm text-slate-100 leading-relaxed italic font-medium">
                "{archetype.discussionPrompt}"
              </p>
            </div>
          </div>

          {/* Panel Kode Rapor Tunggal & Tombol Rekaman 64 Babak */}
          <div className="pt-3 border-t border-white/15 space-y-2.5 pl-4 pr-3 pb-1">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center gap-2 bg-black/60 border border-white/25 rounded-xl px-3 py-2 shrink-0">
                <span className="text-xs font-black text-slate-300 uppercase">KELOMPOK:</span>
                <input
                  type="text"
                  value={groupCode}
                  onChange={(e) => setGroupCode(e.target.value)}
                  maxLength={8}
                  placeholder="01"
                  className="w-14 bg-transparent text-sm font-black text-amber-300 outline-none text-center border-b border-amber-400/50"
                />
              </div>
              <div className="flex-1 bg-black/70 border border-sky-400/40 rounded-xl px-3 py-2 overflow-hidden">
                <p className="text-xs font-mono text-sky-200 font-bold truncate select-all" title={telemetryCode}>
                  {telemetryCode}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleCopyCode}
                className="px-4 py-3 rounded-xl bg-[var(--color-accent-amber)] hover:brightness-110 text-[var(--color-blue-abyss)] font-black text-xs tracking-wider flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                {copiedCode ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedCode ? 'KODE RAPOR TERSALIN!' : 'SALIN KODE RAPOR (GOOGLE FORM)'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setIsLogOpen(true);
                }}
                className="px-4 py-3 rounded-xl bg-sky-950/70 hover:bg-sky-900/80 border border-sky-400/50 text-sky-200 font-black text-xs tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <ScrollText size={16} />
                <span>BUKA REKAMAN 64 BABAK</span>
              </button>
            </div>
          </div>
        </GlassPanel>
      </div>

      <ActionLogModal
        isOpen={isLogOpen}
        onClose={() => setIsLogOpen(false)}
        actionHistory={currentRun.actionHistory ?? []}
      />
    </>
  );
};
