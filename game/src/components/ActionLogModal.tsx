// src/components/ActionLogModal.tsx - Chronological Action History & Fluctuation Log Modal
import React, { useState } from 'react';
import {
  ScrollText,
  X,
  BookOpen,
  Target,
  Sparkles,
  Zap,
  Heart,
  AlertTriangle,
  Layers,
  Coffee,
  GraduationCap,
  FileText,
  CheckCircle2,
  Moon,
  CalendarDays,
} from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import type { ActionLogEntry } from '../data/types';

type ActionLogModalProps = {
  isOpen: boolean;
  onClose: () => void;
  actionHistory: ActionLogEntry[];
};

type FilterCategory = 'ALL' | 'CARD' | 'REST' | 'LECTURE' | 'EVENT' | 'TASK' | 'NIGHT';

const TYPE_CONFIG: Record<
  string,
  { label: string; text: string; bg: string; border: string; icon: React.FC<{ size?: number; className?: string }> }
> = {
  CARD: {
    label: 'KARTU TEKNIK',
    text: 'text-sky-300',
    bg: 'bg-sky-950/50',
    border: 'border-sky-500/40',
    icon: Layers,
  },
  REST: {
    label: 'REHAT',
    text: 'text-emerald-300',
    bg: 'bg-emerald-950/50',
    border: 'border-emerald-500/40',
    icon: Coffee,
  },
  LECTURE: {
    label: 'KULIAH',
    text: 'text-amber-300',
    bg: 'bg-amber-950/50',
    border: 'border-amber-500/40',
    icon: GraduationCap,
  },
  TASK: {
    label: 'TUGAS MASUK',
    text: 'text-indigo-300',
    bg: 'bg-indigo-950/50',
    border: 'border-indigo-500/40',
    icon: FileText,
  },
  TURN_IN: {
    label: 'KUMPUL TUGAS',
    text: 'text-teal-300',
    bg: 'bg-teal-950/50',
    border: 'border-teal-500/40',
    icon: CheckCircle2,
  },
  EVENT: {
    label: 'EVENT KAMPUS',
    text: 'text-purple-300',
    bg: 'bg-purple-950/50',
    border: 'border-purple-500/40',
    icon: Sparkles,
  },
  NIGHT: {
    label: 'TRANSISI MALAM',
    text: 'text-violet-300',
    bg: 'bg-violet-950/50',
    border: 'border-violet-500/40',
    icon: Moon,
  },
};

const getUnderstandingTier = (val: number): { label: string; color: string } => {
  if (val >= 80) return { label: 'Grade A (Unggul)', color: 'text-amber-300' };
  if (val >= 60) return { label: 'Grade B (Kompeten)', color: 'text-sky-300' };
  return { label: 'Grade C (Dasar)', color: 'text-slate-400' };
};

export const ActionLogModal: React.FC<ActionLogModalProps> = ({
  isOpen,
  onClose,
  actionHistory,
}) => {
  const [filter, setFilter] = useState<FilterCategory>('ALL');
  const [selectedCycle, setSelectedCycle] = useState<number | 'ALL'>('ALL');

  if (!isOpen) return null;

  const availableCycles = Array.from(new Set(actionHistory.map((item) => item.cycle))).sort((a, b) => a - b);

  const cycleHistory = selectedCycle === 'ALL'
    ? actionHistory
    : actionHistory.filter((i) => i.cycle === selectedCycle);

  const filteredHistory = cycleHistory.filter((item) => {
    if (filter === 'ALL') return true;
    if (filter === 'TASK') return item.type === 'TASK' || item.type === 'TURN_IN';
    return item.type === filter;
  });

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <div className="relative w-full max-w-6xl w-[1200px] max-h-[90vh] select-none">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full shadow-[0_24px_70px_rgba(0,0,0,0.8)] border border-amber-500/30"
          innerClassName="p-7 flex flex-col gap-4 max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3.5">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-500/35 to-amber-600/15 border border-amber-400/50 flex items-center justify-center text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] shrink-0">
                <ScrollText size={24} />
              </div>
              <div>
                <span className="text-xs font-black text-amber-400 tracking-widest uppercase">
                  JURNAL AKADEMIK MAHASISWA
                </span>
                <h2 className="text-2xl font-black text-[var(--color-ink)] mt-0.5">
                  Riwayat & Fluktuasi Semester ({actionHistory.length} Catatan)
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] flex items-center justify-center cursor-pointer transition-colors"
              title="Tutup (Esc)"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cycle Selector & Filter Tabs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center">
            {/* Filter Tabs */}
            <div className="flex gap-1.5 overflow-x-auto pb-1 text-sm">
              {(
                [
                  { id: 'ALL', label: `Semua (${cycleHistory.length})` },
                  { id: 'CARD', label: `Kartu (${cycleHistory.filter((i) => i.type === 'CARD').length})` },
                  { id: 'REST', label: `Rehat (${cycleHistory.filter((i) => i.type === 'REST').length})` },
                  { id: 'LECTURE', label: `Kuliah (${cycleHistory.filter((i) => i.type === 'LECTURE').length})` },
                  { id: 'TASK', label: `Tugas (${cycleHistory.filter((i) => i.type === 'TASK' || i.type === 'TURN_IN').length})` },
                  { id: 'EVENT', label: `Event (${cycleHistory.filter((i) => i.type === 'EVENT').length})` },
                  { id: 'NIGHT', label: `Malam (${cycleHistory.filter((i) => i.type === 'NIGHT').length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3.5 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all cursor-pointer ${
                    filter === tab.id
                      ? 'bg-amber-400/25 border border-amber-400/60 text-amber-300 shadow-md'
                      : 'bg-white/5 hover:bg-white/10 border border-white/5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Cycle / Hari Filter Selector */}
            <div className="flex items-center gap-1.5 shrink-0 bg-black/40 border border-white/15 rounded-xl p-1.5 self-end sm:self-auto">
              <button
                type="button"
                disabled={selectedCycle === 'ALL' || (availableCycles.length > 0 && selectedCycle <= availableCycles[0])}
                onClick={() => {
                  if (selectedCycle === 'ALL') return;
                  const idx = availableCycles.indexOf(selectedCycle);
                  if (idx > 0) setSelectedCycle(availableCycles[idx - 1]);
                }}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-amber-300 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed hover:bg-white/10 text-sm font-black transition-colors cursor-pointer"
                title="Hari Sebelumnya"
              >
                ‹
              </button>
              <div className="flex items-center gap-2 px-2">
                <CalendarDays size={15} className="text-amber-400 shrink-0" />
                <select
                  value={selectedCycle}
                  onChange={(e) => setSelectedCycle(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
                  className="bg-transparent text-amber-300 font-black text-sm outline-none cursor-pointer"
                >
                  <option value="ALL" className="bg-slate-900 text-white">Semua Hari</option>
                  {availableCycles.map((c) => (
                    <option key={c} value={c} className="bg-slate-900 text-amber-300">
                      Hari {c} ({actionHistory.filter((i) => i.cycle === c).length} Aksi)
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                disabled={selectedCycle === 'ALL' || (availableCycles.length > 0 && selectedCycle >= availableCycles[availableCycles.length - 1])}
                onClick={() => {
                  if (selectedCycle === 'ALL') {
                    if (availableCycles.length > 0) setSelectedCycle(availableCycles[0]);
                    return;
                  }
                  const idx = availableCycles.indexOf(selectedCycle);
                  if (idx < availableCycles.length - 1) setSelectedCycle(availableCycles[idx + 1]);
                }}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-amber-300 hover:text-white disabled:opacity-25 disabled:cursor-not-allowed hover:bg-white/10 text-sm font-black transition-colors cursor-pointer"
                title="Hari Berikutnya"
              >
                ›
              </button>
            </div>
          </div>

          {/* History Entries List */}
          <div className="flex-1 overflow-y-auto pr-2 pb-4 flex flex-col gap-3.5">
            {filteredHistory.length === 0 ? (
              <div className="p-14 text-center text-sm text-[var(--color-ink-muted)] bg-white/5 rounded-2xl border border-white/10 flex flex-col items-center gap-3">
                <ScrollText size={32} className="opacity-40 text-amber-300" />
                <span>
                  {selectedCycle !== 'ALL'
                    ? `Belum ada tindakan pada Hari ${selectedCycle} untuk kategori ini.`
                    : 'Belum ada tindakan dalam kategori ini pada semester aktif.'}
                </span>
              </div>
            ) : (
              filteredHistory.map((item) => {
                const config = TYPE_CONFIG[item.type] ?? TYPE_CONFIG.CARD;
                const IconComponent = config.icon;

                return (
                  <div
                    key={item.id}
                    className="bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl p-4.5 flex flex-col gap-3 transition-all text-sm relative overflow-hidden shadow-sm shrink-0"
                  >
                    {/* Entry Top Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex items-center gap-1.5 text-xs font-black uppercase px-3 py-1 rounded-md border ${config.bg} ${config.text} ${config.border}`}
                        >
                          <IconComponent size={14} />
                          <span>{config.label}</span>
                        </span>
                        <h4 className="font-extrabold text-[var(--color-ink)] text-base tracking-wide">
                          {item.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.decisionTimeMs !== undefined && item.decisionTimeMs > 0 && (
                          <span className="text-xs font-black text-sky-300 bg-sky-950/70 px-2.5 py-1 rounded border border-sky-400/40 whitespace-nowrap">
                            ⏱ {(item.decisionTimeMs / 1000).toFixed(1)} dtk
                          </span>
                        )}
                        <span className="text-xs font-black text-amber-300 bg-black/40 px-3 py-1 rounded border border-white/10 whitespace-nowrap">
                          HARI {item.cycle} · {item.phase.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Narrative Description */}
                    <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed font-medium">
                      {item.description}
                    </p>

                    {/* Section 1: Base Stat Deltas */}
                    {item.deltaStats && (
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        {item.deltaStats.energy !== undefined && item.deltaStats.energy !== 0 && (
                          <span
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md border font-extrabold text-[11px] ${
                              item.deltaStats.energy > 0
                                ? 'bg-amber-950/50 text-amber-300 border-amber-500/40'
                                : 'bg-slate-900/60 text-slate-300 border-slate-700/40'
                            }`}
                          >
                            <Zap size={12} fill="currentColor" />
                            <span>
                              {item.deltaStats.energy > 0 ? `+${item.deltaStats.energy}` : item.deltaStats.energy} Energi
                            </span>
                          </span>
                        )}

                        {item.deltaStats.joy !== undefined && item.deltaStats.joy !== 0 && (
                          <span
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md border font-extrabold text-[11px] ${
                              item.deltaStats.joy > 0
                                ? 'bg-pink-950/50 text-pink-300 border-pink-500/40'
                                : 'bg-slate-900/60 text-slate-300 border-slate-700/40'
                            }`}
                          >
                            <Heart size={12} fill="currentColor" />
                            <span>
                              {item.deltaStats.joy > 0 ? `+${item.deltaStats.joy}` : item.deltaStats.joy} Joy
                            </span>
                          </span>
                        )}

                        {item.deltaStats.stress !== undefined && item.deltaStats.stress !== 0 && (
                          <span
                            className={`flex items-center gap-1 px-2.5 py-1 rounded-md border font-extrabold text-[11px] ${
                              item.deltaStats.stress < 0
                                ? 'bg-teal-950/50 text-teal-300 border-teal-500/40'
                                : 'bg-rose-950/50 text-rose-300 border-rose-500/40'
                            }`}
                          >
                            <AlertTriangle size={12} />
                            <span>
                              {item.deltaStats.stress > 0 ? `+${item.deltaStats.stress}` : item.deltaStats.stress} Stres
                            </span>
                          </span>
                        )}
                      </div>
                    )}

                    {/* Section 2: Progress Fluctuations */}
                    {item.deltaProgress && item.deltaProgress.length > 0 && (
                      <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                        <span className="text-[11px] font-black uppercase tracking-wider text-indigo-400">
                          Fluktuasi Progres Pengerjaan Tugas:
                        </span>
                        {item.deltaProgress.map((p, idx) => {
                          const prevPct = Math.min(100, (p.prevProgress / p.targetProgress) * 100);
                          const newPct = Math.min(100, (p.newProgress / p.targetProgress) * 100);
                          const isComplete = p.newProgress >= p.targetProgress;

                          return (
                            <div
                              key={idx}
                              className="flex flex-col gap-1.5 px-3 py-2 rounded-xl bg-indigo-950/30 border border-indigo-500/25 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-indigo-200 font-bold truncate">
                                  <Target size={13} className="text-indigo-400 shrink-0" />
                                  <span className="truncate">{p.taskName}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="font-black text-indigo-300">
                                    {p.delta > 0 ? `▲ +${p.delta}%` : p.delta < 0 ? `▼ ${p.delta}%` : '0%'}
                                  </span>
                                  <span className="text-[11px] text-indigo-200/70">
                                    ({p.prevProgress}% → {p.newProgress}% / {p.targetProgress}%)
                                  </span>
                                </div>
                              </div>

                              {/* Dual-layer Visual Progress Bar */}
                              <div className="w-full h-2 rounded-full bg-slate-900/80 overflow-hidden relative border border-white/5">
                                {/* Previous progress base */}
                                <div
                                  className="h-full bg-indigo-600/60 absolute left-0 top-0 transition-all duration-300"
                                  style={{ width: `${prevPct}%` }}
                                />
                                {/* New progress layer */}
                                <div
                                  className="h-full bg-gradient-to-r from-indigo-500 to-sky-400 absolute left-0 top-0 transition-all duration-300"
                                  style={{ width: `${newPct}%` }}
                                />
                              </div>

                              {isComplete && (
                                <div className="flex items-center gap-1 text-[11px] font-extrabold text-emerald-300">
                                  <CheckCircle2 size={12} />
                                  <span>Target Tercapai (100%) · Siap Dikumpulkan!</span>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Section 3: Understanding Fluctuations */}
                    {item.deltaUnderstanding && item.deltaUnderstanding.length > 0 && (
                      <div className="flex flex-col gap-2 pt-2 border-t border-white/5">
                        <span className="text-[11px] font-black uppercase tracking-wider text-sky-400">
                          Fluktuasi Poin Pemahaman Mata Kuliah:
                        </span>
                        {item.deltaUnderstanding.map((u, idx) => {
                          const pct = Math.min(100, (u.newUnderstanding / 120) * 100);
                          const tier = getUnderstandingTier(u.newUnderstanding);

                          return (
                            <div
                              key={idx}
                              className="flex flex-col gap-1.5 px-3 py-2 rounded-xl bg-sky-950/30 border border-sky-500/25 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-sky-200 font-bold truncate">
                                  <BookOpen size={13} className="text-sky-400 shrink-0" />
                                  <span className="truncate">{u.course}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="font-black text-sky-300">
                                    {u.delta > 0 ? `▲ +${u.delta}` : u.delta < 0 ? `▼ ${u.delta}` : '0'} Paham
                                  </span>
                                  <span className="text-[11px] text-sky-200/70">
                                    ({u.prevUnderstanding} → {u.newUnderstanding}/120)
                                  </span>
                                  <span className={`text-[11px] font-extrabold ${tier.color}`}>
                                    [{tier.label}]
                                  </span>
                                </div>
                              </div>

                              {/* Visual Mastery Bar */}
                              <div className="w-full h-2 rounded-full bg-slate-900/80 overflow-hidden relative border border-white/5">
                                <div
                                  className="h-full bg-gradient-to-r from-sky-500 via-teal-400 to-emerald-400 transition-all duration-300"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Section 4: Special Effects & Buff/Debuff Explanations */}
                    {item.specialEffects && item.specialEffects.length > 0 && (
                      <div className="flex flex-col gap-1.5 pt-2 border-t border-white/5">
                        <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                          Efek Khusus & Kondisi Terpicu:
                        </span>
                        <div className="flex flex-col gap-1">
                          {item.specialEffects.map((eff, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-950/30 border border-emerald-400/20 text-[11px] text-emerald-200 font-semibold"
                            >
                              <Sparkles size={12} className="text-emerald-400 shrink-0" />
                              <span className="leading-tight">{eff}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
