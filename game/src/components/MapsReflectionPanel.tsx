// src/components/MapsReflectionPanel.tsx - Cermin Regulasi Diri MAPS-15 Panel with Crystal Glass UI
import React, { useMemo } from 'react';
import { Compass, Clock, ShieldCheck, Flame, Users, Sparkles, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { GlassPanel, shapeToClipPath } from './GlassPanel';
import { getCardAsset } from '../data/assetMap';
import teknikJson from '../data/teknik.json';
import type { ActiveRunState, Maps15Evaluation, RunSummary, TechniqueData, TechniqueId } from '../data/types';
import { evaluateMaps15 } from '../engine/mapsReflection';

interface MapsReflectionPanelProps {
  currentRun: ActiveRunState;
  completedRuns: RunSummary[];
}

export const MapsReflectionPanel: React.FC<MapsReflectionPanelProps> = ({ currentRun, completedRuns }) => {
  const allTeknik = teknikJson as TechniqueData[];

  const evaluation: Maps15Evaluation = useMemo(() => {
    return evaluateMaps15(currentRun);
  }, [currentRun]);

  // Cari run sebelumnya yang memiliki data evaluasi MAPS-15
  const previousRun = useMemo(() => {
    return completedRuns.find((r) => r.maps15 && r.runId !== currentRun.seed.toString());
  }, [completedRuns, currentRun.seed]);

  const prevEvaluation = previousRun?.maps15;

  // Analisis 3 kartu paling sering dimainkan pada run ini
  const topPlayedCards = useMemo(() => {
    const cardCounts: Record<TechniqueId, number> = {} as Record<TechniqueId, number>;
    for (const e of currentRun.actionHistory ?? []) {
      if (e.type === 'CARD' && e.techniqueId) {
        cardCounts[e.techniqueId] = (cardCounts[e.techniqueId] ?? 0) + 1;
      }
    }
    const sorted = Object.entries(cardCounts).sort((a, b) => b[1] - a[1]);
    return sorted.slice(0, 3).map(([id, count]) => {
      const card = allTeknik.find((t) => t.id === id);
      return {
        id: id as TechniqueId,
        name: card?.name ?? id,
        count,
        img: getCardAsset(id as TechniqueId),
      };
    });
  }, [currentRun.actionHistory, allTeknik]);

  // Tentukan dimensi dengan skor terendah untuk memunculkan prompt diskusi yang tepat
  const lowestDimension = useMemo(() => {
    const scores = [
      { key: 'initiation', name: 'Inisiasi Tugas', score: evaluation.initiation.score },
      { key: 'timeManagement', name: 'Manajemen Waktu & Beban', score: evaluation.timeManagement.score },
      { key: 'focusPersistence', name: 'Ketahanan Fokus', score: evaluation.focusPersistence.score },
    ];
    scores.sort((a, b) => a.score - b.score);
    return scores[0];
  }, [evaluation]);

  const discussionPrompt = useMemo(() => {
    switch (lowestDimension.key) {
      case 'initiation':
        return 'Diskusikan bersama kelompokmu: Mengapa banyak tugas baru yang kalian biarkan 0% di awal? Buka [Katalog 35 Teknik] di Menu Utama dan temukan kartu yang memberi keuntungan khusus saat progres tugas masih di bawah 10%–20%!';
      case 'timeManagement':
        return 'Diskusikan bersama kelompokmu: Bagaimana pola beban mental kalian saat mendekati batas tenggat waktu? Temukan teknik di katalog yang membantu memecah tugas atau menyusun prioritas sebelum malam tiba!';
      case 'focusPersistence':
      default:
        return 'Diskusikan bersama kelompokmu: Apa yang paling sering memecah konsentrasi kalian di tengah jalan? Cari tahu teknik komitmen dan perisai fokus di katalog untuk menahan godaan distraksi kampus!';
    }
  }, [lowestDimension.key]);

  const renderDeltaBadge = (currentScore: number, prevScore?: number) => {
    if (prevScore === undefined) {
      return (
        <span className="px-2.5 py-1 rounded-md text-[11px] font-black tracking-wider uppercase bg-amber-400/20 text-amber-300 border border-amber-400/40">
          BASELINE RUN #1
        </span>
      );
    }
    const diff = currentScore - prevScore;
    if (diff > 0) {
      return (
        <span className="px-2.5 py-1 rounded-md text-[11px] font-black tracking-wider flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
          <TrendingUp size={13} />
          <span>+{diff} pt vs Run Lalu</span>
        </span>
      );
    }
    if (diff < 0) {
      return (
        <span className="px-2.5 py-1 rounded-md text-[11px] font-black tracking-wider flex items-center gap-1.5 bg-rose-500/20 text-rose-300 border border-rose-400/40">
          <TrendingDown size={13} />
          <span>{diff} pt vs Run Lalu</span>
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-md text-[11px] font-black tracking-wider flex items-center gap-1.5 bg-sky-500/20 text-sky-300 border border-sky-400/40">
        <Minus size={13} />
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
      icon: <Compass size={20} className="text-[var(--color-blue-sky)] shrink-0" />,
      sub: 'Mengatasi Core Procrastination (LO 1)',
      data: evaluation.initiation,
      prevScore: prevEvaluation?.initiation.score,
    },
    {
      title: '2. Manajemen Waktu & Beban',
      icon: <Clock size={20} className="text-[var(--color-accent-amber)] shrink-0" />,
      sub: 'Mengatasi Poor Time Management (LO 2)',
      data: evaluation.timeManagement,
      prevScore: prevEvaluation?.timeManagement.score,
    },
    {
      title: '3. Ketahanan Fokus & Perisai Distraksi',
      icon: <ShieldCheck size={20} className="text-[var(--color-understanding)] shrink-0" />,
      sub: 'Mengatasi Work Disconnection (LO 3)',
      data: evaluation.focusPersistence,
      prevScore: prevEvaluation?.focusPersistence.score,
    },
  ];

  return (
    <div className="relative z-10 grid grid-cols-2 gap-7 my-auto h-[530px] items-stretch">
      {/* KOLOM KIRI: 3 Dimensi MAPS-15 */}
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-full h-full"
        innerClassName="p-5 flex flex-col justify-between bg-[#061638]/90"
        style={{ clipPath: shapeToClipPath('cutBoth') }}
      >
        <div className="space-y-3">
          <div className="border-b border-white/10 pb-2.5 flex items-center justify-between">
            <div>
              <h4 className="font-black text-xs tracking-widest text-[var(--color-blue-sky)] uppercase">
                CERMIN REGULASI DIRI (MAPS-15)
              </h4>
              <p className="text-xs text-[var(--color-ink-muted)] font-bold mt-0.5">
                Stealth Behavioral Assessment Hasil Run Ini
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-[var(--color-ink-muted)] block font-bold uppercase tracking-wider">
                INDEKS REGULASI DIRI
              </span>
              <span className="text-2xl font-black text-[var(--color-accent-amber)]">
                {evaluation.overallSelfRegulation}{' '}
                <span className="text-xs text-[var(--color-ink-muted)] font-bold">/ 100</span>
              </span>
            </div>
          </div>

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
                      <h5 className="font-extrabold text-sm text-[var(--color-ink)] leading-none">
                        {dim.title}
                      </h5>
                      <span className="text-[11px] text-[var(--color-ink-muted)] font-semibold mt-0.5 block">
                        {dim.sub}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {renderDeltaBadge(dim.data.score, dim.prevScore)}
                    <span className="text-xl font-black text-[var(--color-ink)] min-w-[28px] text-right">
                      {dim.data.score}
                    </span>
                  </div>
                </div>

                {/* Progress bar visualizer */}
                <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-[var(--color-blue-sky)] to-[var(--color-accent-amber)]"
                    style={{ width: `${Math.min(100, Math.max(0, dim.data.score))}%` }}
                  />
                </div>

                <div className="flex items-center justify-between mt-0.5">
                  <span
                    className={`px-2.5 py-0.5 rounded text-[11px] font-black border ${getStatusColor(
                      dim.data.label
                    )}`}
                  >
                    {dim.data.label}
                  </span>
                </div>

                <div className="space-y-1 text-xs text-[var(--color-ink-muted)] bg-black/25 p-2 rounded-lg border border-white/5">
                  <p className="leading-snug">
                    <strong className="text-white/90">•</strong> {dim.data.primaryFact}
                  </p>
                  <p className="leading-snug">
                    <strong className="text-white/90">•</strong> {dim.data.secondaryFact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 text-[11px] text-[var(--color-ink-muted)] italic border-t border-white/10">
          *Skor dihitung dari rekaman aksi pengerjaan, inisiasi, tumpukan beban malam, dan respon dilema kampus.
        </div>
      </GlassPanel>

      {/* KOLOM KANAN: Kartu Favorit & Prompt Diskusi Kelompok */}
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-full h-full"
        innerClassName="p-5 flex flex-col justify-between bg-[#061638]/90"
        style={{ clipPath: shapeToClipPath('cutBoth') }}
      >
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-2.5 flex items-center gap-2 text-[var(--color-accent-amber)]">
            <Flame size={18} />
            <span className="text-xs font-black tracking-wider uppercase">
              STRATEGI & POLA PERILAKU KELOMPOK
            </span>
          </div>

          {/* Kartu Paling Sering Dimainkan */}
          <div>
            <span className="text-xs font-bold text-[var(--color-ink-muted)] block mb-2 uppercase tracking-wider">
              3 KARTU TEKNIK TERBANYAK DIMAINKAN:
            </span>
            {topPlayedCards.length === 0 ? (
              <p className="text-xs text-[var(--color-ink-muted)] italic p-3 bg-white/5 rounded-lg border border-white/10">
                Belum ada kartu teknik yang dimainkan pada run ini.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {topPlayedCards.map((c) => (
                  <div
                    key={c.id}
                    className="p-2.5 bg-white/5 border border-white/10 rounded-xl flex flex-col items-center text-center hover:border-amber-400/30 transition-colors"
                  >
                    <div className="w-20 aspect-[3/4] rounded-md overflow-hidden mb-2 shadow-md border border-white/10">
                      <img src={c.img} alt={c.name} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-xs font-bold text-[var(--color-ink)] truncate w-full">
                      {c.name}
                    </span>
                    <span className="text-xs font-black text-[var(--color-accent-amber)] mt-1">
                      {c.count}x Dimainkan
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Dynamic Group Reflection Prompt */}
          <div className="p-4 bg-[var(--color-blue-core)]/20 border border-[var(--color-blue-sky)]/30 rounded-xl shadow-lg">
            <div className="flex items-center gap-2 text-[var(--color-accent-yellow)] mb-2">
              <Users size={18} />
              <h5 className="font-black text-xs uppercase tracking-wider">
                BAHAN DISKUSI KELOMPOK (15 MENIT)
              </h5>
            </div>
            <p className="text-sm text-[var(--color-ink)] leading-relaxed italic font-medium">
              "{discussionPrompt}"
            </p>
            <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center gap-2 text-xs text-[var(--color-blue-sky)] font-bold">
              <Sparkles size={14} className="shrink-0" />
              <span>Gunakan jeda diskusi ini untuk menyusun strategi dek sebelum memulai Run #2!</span>
            </div>
          </div>
        </div>

        <div className="pt-2 text-[11px] text-[var(--color-ink-muted)] italic border-t border-white/10">
          *Pola regulasi diri kelompok Anda dapat diasah kembali melalui pemilihan teknik yang tepat di Run berikutnya.
        </div>
      </GlassPanel>
    </div>
  );
};
