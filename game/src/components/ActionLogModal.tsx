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
  Bot,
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
    text: 'text-[var(--color-coffee-roast)]',
    bg: 'bg-[var(--color-peanut-tan)]/30',
    border: 'border-[var(--color-coffee-umber)]/30',
    icon: Layers,
  },
  REST: {
    label: 'ISTIRAHAT',
    text: 'text-[var(--color-understanding)]',
    bg: 'bg-[var(--color-understanding)]/15',
    border: 'border-[var(--color-understanding)]/30',
    icon: Coffee,
  },
  LECTURE: {
    label: 'KULIAH',
    text: 'text-[var(--color-energy)]',
    bg: 'bg-[var(--color-energy)]/15',
    border: 'border-[var(--color-energy)]/30',
    icon: GraduationCap,
  },
  TASK: {
    label: 'TUGAS MASUK',
    text: 'text-[var(--color-burden)]',
    bg: 'bg-[var(--color-burden)]/15',
    border: 'border-[var(--color-burden)]/30',
    icon: FileText,
  },
  TURN_IN: {
    label: 'KUMPUL TUGAS',
    text: 'text-[var(--color-coffee-roast)]',
    bg: 'bg-[var(--color-accent-amber)]/20',
    border: 'border-[var(--color-accent-amber)]/40',
    icon: CheckCircle2,
  },
  EVENT: {
    label: 'EVENT KAMPUS',
    text: 'text-[var(--color-coffee-umber)]',
    bg: 'bg-[var(--color-coffee-umber)]/15',
    border: 'border-[var(--color-coffee-umber)]/30',
    icon: Sparkles,
  },
  NIGHT: {
    label: 'TRANSISI MALAM',
    text: 'text-[var(--color-leather-cedar)]',
    bg: 'bg-[var(--color-leather-cedar)]/15',
    border: 'border-[var(--color-leather-cedar)]/30',
    icon: Moon,
  },
};

const getUnderstandingTier = (val: number): { label: string; color: string } => {
  if (val >= 80) return { label: 'Grade A (Unggul)', color: 'text-[var(--color-coffee-roast)]' };
  if (val >= 60) return { label: 'Grade B (Kompeten)', color: 'text-[var(--color-coffee-umber)]' };
  return { label: 'Grade C (Dasar)', color: 'text-[var(--color-coffee-umber)]/70' };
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
          className="w-full h-full"
          innerClassName="p-7 flex flex-col gap-4 max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[var(--color-accent-amber)]/20 border border-[var(--color-accent-amber)]/40 flex items-center justify-center text-[var(--color-coffee-roast)] shrink-0">
                <ScrollText size={22} />
              </div>
              <div>
                <span className="text-xs font-black text-[var(--color-burden)] tracking-widest uppercase">
                  JURNAL AKADEMIK MAHASISWA
                </span>
                <h2 className="text-2xl font-black text-[var(--color-coffee-roast)] mt-0.5">
                  Riwayat Semester ({actionHistory.length} Catatan)
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 border border-[var(--color-coffee-umber)]/20 text-[var(--color-coffee-umber)] flex items-center justify-center cursor-pointer transition-colors"
              title="Tutup (Esc)"
            >
              <X size={18} />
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
                  { id: 'REST', label: `Istirahat (${cycleHistory.filter((i) => i.type === 'REST').length})` },
                  { id: 'LECTURE', label: `Kuliah (${cycleHistory.filter((i) => i.type === 'LECTURE').length})` },
                  { id: 'TASK', label: `Tugas (${cycleHistory.filter((i) => i.type === 'TASK' || i.type === 'TURN_IN').length})` },
                  { id: 'EVENT', label: `Event (${cycleHistory.filter((i) => i.type === 'EVENT').length})` },
                  { id: 'NIGHT', label: `Malam (${cycleHistory.filter((i) => i.type === 'NIGHT').length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-colors cursor-pointer relative overflow-hidden flat-sheen ${
                    filter === tab.id
                      ? 'bg-[var(--color-coffee-roast)] text-white'
                      : 'bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/20 text-[var(--color-coffee-umber)] hover:border-[var(--color-coffee-roast)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Cycle / Hari Filter Selector */}
            <div className="flex items-center gap-1.5 shrink-0 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-xl p-1.5 self-end sm:self-auto">
              <button
                type="button"
                disabled={selectedCycle === 'ALL' || (availableCycles.length > 0 && selectedCycle <= availableCycles[0])}
                onClick={() => {
                  if (selectedCycle === 'ALL') return;
                  const idx = availableCycles.indexOf(selectedCycle);
                  if (idx > 0) setSelectedCycle(availableCycles[idx - 1]);
                }}
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-coffee-roast)] disabled:opacity-25 disabled:cursor-not-allowed hover:bg-[var(--color-peanut-tan)]/30 text-sm font-black transition-colors cursor-pointer"
                title="Hari Sebelumnya"
              >
                ‹
              </button>
              <div className="flex items-center gap-2 px-2">
                <CalendarDays size={15} className="text-[var(--color-coffee-roast)] shrink-0" />
                <select
                  value={selectedCycle}
                  onChange={(e) => setSelectedCycle(e.target.value === 'ALL' ? 'ALL' : Number(e.target.value))}
                  className="bg-transparent text-[var(--color-coffee-roast)] font-black text-xs outline-none cursor-pointer"
                >
                  <option value="ALL" className="bg-[var(--color-paper-cream)] text-[var(--color-coffee-roast)]">Semua Hari</option>
                  {availableCycles.map((c) => (
                    <option key={c} value={c} className="bg-[var(--color-paper-cream)] text-[var(--color-coffee-roast)]">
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
                className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--color-coffee-roast)] disabled:opacity-25 disabled:cursor-not-allowed hover:bg-[var(--color-peanut-tan)]/30 text-sm font-black transition-colors cursor-pointer"
                title="Hari Berikutnya"
              >
                ›
              </button>
            </div>
          </div>

          {/* History Entries List */}
          <div className="flex-1 overflow-y-auto pr-2 pb-4 flex flex-col gap-3.5">
            {filteredHistory.length === 0 ? (
              <div className="p-12 text-center text-xs text-[var(--color-coffee-umber)] bg-[var(--color-paper-card)] rounded-2xl border border-[var(--color-coffee-umber)]/20 flex flex-col items-center gap-2.5">
                <ScrollText size={28} className="opacity-40 text-[var(--color-coffee-umber)]" />
                <span>
                  {selectedCycle !== 'ALL'
                    ? `Belum ada tindakan pada Hari ${selectedCycle} untuk kategori ini.`
                    : 'Belum ada tindakan dalam kategori ini pada semester aktif.'}
                </span>
              </div>
            ) : (
              filteredHistory.map((item) => {
                const isAiEntry = item.title.includes('AI Co-Pilot');
                const config = isAiEntry
                  ? { label: 'AI CO-PILOT', text: 'text-[#0369A1]', bg: 'bg-[#E0F2FE]', border: 'border-[#0284C7]', icon: Bot }
                  : (TYPE_CONFIG[item.type] ?? TYPE_CONFIG.CARD);
                const IconComponent = config.icon;

                return (
                  <div
                    key={item.id}
                    className={`bg-[var(--color-paper-card)] border ${
                      isAiEntry
                        ? 'border-[#0284C7]/50 border-l-4 border-l-[#0284C7] bg-[#F0F9FF]/80'
                        : 'border-[var(--color-coffee-umber)]/20'
                    } hover:border-[var(--color-coffee-roast)] rounded-2xl p-4 flex flex-col gap-2.5 transition-colors text-xs relative overflow-hidden shrink-0`}
                  >
                    {/* Entry Top Header */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex items-center gap-1.5 text-[11px] font-black uppercase px-2.5 py-0.5 rounded-md border ${config.bg} ${config.text} ${config.border}`}
                        >
                          <IconComponent size={13} />
                          <span>{config.label}</span>
                        </span>
                        <h4 className="font-black text-[var(--color-coffee-roast)] text-sm tracking-wide">
                          {item.title}
                        </h4>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.decisionTimeMs !== undefined && item.decisionTimeMs > 0 && (
                          <span className="text-[11px] font-bold text-[var(--color-coffee-umber)] bg-[var(--color-paper-light)] px-2 py-0.5 rounded border border-[var(--color-coffee-umber)]/20 whitespace-nowrap">
                            ⏱ {(item.decisionTimeMs / 1000).toFixed(1)} dtk
                          </span>
                        )}
                        <span className="text-[11px] font-black text-[var(--color-coffee-roast)] bg-[var(--color-peanut-tan)]/35 px-2.5 py-0.5 rounded border border-[var(--color-coffee-umber)]/20 whitespace-nowrap">
                          HARI {item.cycle} · {item.phase.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {/* Narrative Description */}
                    <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed font-medium whitespace-pre-line">
                      {item.description}
                    </p>

                    {/* Section 1: Base Stat Deltas */}
                    {item.deltaStats && (
                      <div className="flex flex-wrap items-center gap-2 pt-0.5">
                        {item.deltaStats.energy !== undefined && item.deltaStats.energy !== 0 && (
                          <span
                            className="flex items-center gap-1 px-2 py-0.5 rounded-md border font-black text-[11px] bg-[var(--color-energy)]/15 text-[var(--color-energy)] border-[var(--color-energy)]/30"
                          >
                            <Zap size={12} fill="currentColor" />
                            <span>
                              {item.deltaStats.energy > 0 ? `+${item.deltaStats.energy}` : item.deltaStats.energy} Energi
                            </span>
                          </span>
                        )}

                        {item.deltaStats.joy !== undefined && item.deltaStats.joy !== 0 && (
                          <span
                            className="flex items-center gap-1 px-2 py-0.5 rounded-md border font-black text-[11px] bg-[var(--color-joy)]/15 text-[var(--color-coffee-roast)] border-[var(--color-joy)]/40"
                          >
                            <Heart size={12} fill="currentColor" />
                            <span>
                              {item.deltaStats.joy > 0 ? `+${item.deltaStats.joy}` : item.deltaStats.joy} Joy
                            </span>
                          </span>
                        )}

                        {item.deltaStats.stress !== undefined && item.deltaStats.stress !== 0 && (
                          <span
                            className="flex items-center gap-1 px-2 py-0.5 rounded-md border font-black text-[11px] bg-[var(--color-stress)]/15 text-[var(--color-stress)] border-[var(--color-stress)]/30"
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
                      <div className="flex flex-col gap-1.5 pt-1.5 border-t border-[var(--color-coffee-umber)]/15">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[var(--color-coffee-roast)]">
                          Fluktuasi Progres Pengerjaan Tugas:
                        </span>
                        {item.deltaProgress.map((p, idx) => {
                          const newPct = Math.min(100, (p.newProgress / p.targetProgress) * 100);
                          const isComplete = p.newProgress >= p.targetProgress;

                          return (
                            <div
                              key={idx}
                              className="flex flex-col gap-1 px-3 py-1.5 rounded-xl bg-[var(--color-paper-light)] border border-[var(--color-coffee-umber)]/20 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-[var(--color-coffee-roast)] font-bold truncate">
                                  <Target size={12} className={isComplete ? "text-emerald-600 shrink-0" : "text-[#FF73FE] shrink-0"} />
                                  <span className="truncate">{p.taskName}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className={`font-black ${isComplete ? 'text-emerald-700' : 'text-[#FF73FE]'}`}>
                                    {p.delta > 0 ? `▲ +${p.delta}%` : p.delta < 0 ? `▼ ${p.delta}%` : '0%'}
                                  </span>
                                  <span className="text-[11px] text-[var(--color-coffee-umber)]">
                                    ({p.prevProgress}% → {p.newProgress}% / {p.targetProgress}%)
                                  </span>
                                </div>
                              </div>

                              {/* Flat Progress Bar */}
                              <div className="w-full h-1.5 rounded-full bg-[var(--color-peanut-tan)]/40 overflow-hidden relative">
                                <div
                                  className={`h-full transition-all duration-300 ${isComplete ? 'bg-emerald-600' : 'bg-[#FF73FE]'}`}
                                  style={{ width: `${newPct}%` }}
                                />
                              </div>

                              {isComplete && (
                                <div className="flex items-center gap-1 text-[11px] font-black text-emerald-700">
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
                      <div className="flex flex-col gap-1.5 pt-1.5 border-t border-[var(--color-coffee-umber)]/15">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[var(--color-coffee-roast)]">
                          Fluktuasi Poin Pemahaman Mata Kuliah:
                        </span>
                        {item.deltaUnderstanding.map((u, idx) => {
                          const pct = Math.min(100, (u.newUnderstanding / 120) * 100);
                          const isComplete = u.newUnderstanding >= 120;
                          const tier = getUnderstandingTier(u.newUnderstanding);

                          return (
                            <div
                              key={idx}
                              className="flex flex-col gap-1 px-3 py-1.5 rounded-xl bg-[var(--color-paper-light)] border border-[var(--color-coffee-umber)]/20 text-[11px]"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 text-[var(--color-coffee-roast)] font-bold truncate">
                                  <BookOpen size={12} className={isComplete ? "text-emerald-600 shrink-0" : "text-[#FF976A] shrink-0"} />
                                  <span className="truncate">{u.course}</span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className={`font-black ${isComplete ? 'text-emerald-700' : 'text-[#FF976A]'}`}>
                                    {u.delta > 0 ? `▲ +${u.delta}` : u.delta < 0 ? `▼ ${u.delta}` : '0'} Paham
                                  </span>
                                  <span className="text-[11px] text-[var(--color-coffee-umber)]">
                                    ({u.prevUnderstanding} → {u.newUnderstanding}/120)
                                  </span>
                                  <span className={`text-[11px] font-bold ${tier.color}`}>
                                    [{tier.label}]
                                  </span>
                                </div>
                              </div>

                              {/* Flat Mastery Bar */}
                              <div className="w-full h-1.5 rounded-full bg-[var(--color-peanut-tan)]/40 overflow-hidden relative">
                                <div
                                  className={`h-full transition-all duration-300 ${isComplete ? 'bg-emerald-600' : 'bg-[#FF976A]'}`}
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
                      <div className="flex flex-col gap-1 pt-1.5 border-t border-[var(--color-coffee-umber)]/15">
                        <span className="text-[11px] font-black uppercase tracking-wider text-[var(--color-coffee-roast)]">
                          Efek Khusus & Kondisi Terpicu:
                        </span>
                        <div className="flex flex-col gap-1">
                          {item.specialEffects.map((eff, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[var(--color-paper-light)] border border-[var(--color-coffee-umber)]/20 text-[11px] text-[var(--color-coffee-roast)] font-medium"
                            >
                              <Sparkles size={11} className="text-[var(--color-accent-amber)] shrink-0" />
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
