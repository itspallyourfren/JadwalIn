// src/components/ArchiveRunActionLog.tsx - Dedicated Action History Log Inspector Tab
import React, { useState, useMemo } from 'react';
import { Timer, Sparkles } from 'lucide-react';
import type { ActionLogEntry, ProgressChange, UnderstandingChange } from '../data/types';

export type LogFilterType = 'ALL' | 'CARD' | 'REST' | 'LECTURE' | 'EVENT' | 'TASK' | 'TURN_IN' | 'NIGHT';

const LOG_TYPE_BADGE: Record<string, { label: string; bg: string; text: string; border: string }> = {
  CARD: { label: 'KARTU TEKNIK', bg: 'bg-[#F5EFE6]', text: 'text-[#3D2614]', border: 'border-[#CBB59D]' },
  REST: { label: 'ISTIRAHAT', bg: 'bg-[#FFF7ED]', text: 'text-[#C2410C]', border: 'border-[#FDBA74]' },
  LECTURE: { label: 'KULIAH', bg: 'bg-[#EFF6FF]', text: 'text-[#1D4ED8]', border: 'border-[#93C5FD]' },
  EVENT: { label: 'EVENT KAMPUS', bg: 'bg-[#FEF3C7]', text: 'text-[#92400E]', border: 'border-[#FDE68A]' },
  TASK: { label: 'TUGAS MASUK', bg: 'bg-[#F3E8FF]', text: 'text-[#6B21A8]', border: 'border-[#D8B4FE]' },
  TURN_IN: { label: 'KUMPUL TUGAS', bg: 'bg-[#E8F5E9]', text: 'text-[#2D6A4F]', border: 'border-[#81C784]' },
  NIGHT: { label: 'MALAM HARI', bg: 'bg-[#EADBCE]', text: 'text-[#5C3D24]', border: 'border-[#CBB59D]' },
};

interface ArchiveRunActionLogProps {
  history: ActionLogEntry[];
}

export const ArchiveRunActionLog: React.FC<ArchiveRunActionLogProps> = ({ history }) => {
  const [logFilter, setLogFilter] = useState<LogFilterType>('ALL');
  const [selectedCycle, setSelectedCycle] = useState<number | 'ALL'>('ALL');

  const availableCycles = useMemo(() => {
    const set = new Set<number>();
    history.forEach((h) => {
      if (typeof h.cycle === 'number') set.add(h.cycle);
    });
    return Array.from(set).sort((a, b) => a - b);
  }, [history]);

  const filteredLogs = useMemo(() => {
    return history.filter((entry) => {
      if (selectedCycle !== 'ALL' && entry.cycle !== selectedCycle) return false;
      if (logFilter === 'ALL') return true;
      return entry.type === logFilter;
    });
  }, [history, selectedCycle, logFilter]);

  return (
    <div className="h-full bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden">
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-2 border-[#D4C3A3] pb-3 shrink-0">
        {/* Action Type Filter Pills */}
        <div className="flex items-center gap-1.5 flex-wrap">
          {(
            [
              { id: 'ALL', label: 'Semua' },
              { id: 'CARD', label: 'Kartu Teknik' },
              { id: 'REST', label: 'Istirahat' },
              { id: 'LECTURE', label: 'Kuliah' },
              { id: 'EVENT', label: 'Event Kampus' },
              { id: 'TASK', label: 'Tugas Masuk' },
              { id: 'TURN_IN', label: 'Kumpul Tugas' },
              { id: 'NIGHT', label: 'Malam Hari' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setLogFilter(f.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase cursor-pointer border transition-colors ${
                logFilter === f.id
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]'
                  : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Cycle (Day) Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
          <button
            type="button"
            onClick={() => setSelectedCycle('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-black cursor-pointer border ${
              selectedCycle === 'ALL'
                ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#5C3D24]'
                : 'bg-[#FAF6EE] text-[#7A583A] border-[#D4C3A3]'
            }`}
          >
            Semua Hari
          </button>
          {availableCycles.map((cyc) => (
            <button
              key={cyc}
              type="button"
              onClick={() => setSelectedCycle(cyc)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-black cursor-pointer border shrink-0 ${
                selectedCycle === cyc
                  ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#5C3D24]'
                  : 'bg-[#FAF6EE] text-[#7A583A] border-[#D4C3A3]'
              }`}
            >
              H-{cyc}
            </button>
          ))}
        </div>
      </div>

      {/* Log List */}
      {filteredLogs.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center p-8">
          <p className="text-base font-bold text-[#7A583A]">
            {history.length === 0
              ? 'Run ini berasal dari arsip lama sebelum seluruh log babak disimpan penuh.'
              : 'Tidak ada catatan log untuk filter yang dipilih.'}
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar space-y-3">
          {filteredLogs.map((entry) => {
            const badge = LOG_TYPE_BADGE[entry.type] ?? LOG_TYPE_BADGE.CARD;
            return (
              <div
                key={entry.id}
                className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col sm:flex-row items-start justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="px-2.5 py-1 rounded-lg bg-[#3D2614] text-[#FAF6EE] text-xs font-black">
                      Hari {entry.cycle} · {entry.phase}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg border text-xs font-black ${badge.bg} ${badge.text} ${badge.border}`}
                    >
                      {badge.label}
                    </span>
                    {typeof entry.decisionTimeMs === 'number' && entry.decisionTimeMs > 0 && (
                      <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-xs font-black flex items-center gap-1">
                        <Timer size={14} />
                        <span>Pilih {(entry.decisionTimeMs / 1000).toFixed(1)} dtk</span>
                      </span>
                    )}
                    <strong className="text-base sm:text-lg font-black text-[#3D2614]">{entry.title}</strong>
                  </div>

                  <p className="text-base font-medium text-[#5C3D24] leading-relaxed">
                    {entry.description}
                  </p>

                  {entry.specialEffects && entry.specialEffects.length > 0 && (
                    <div className="flex items-center gap-2 flex-wrap pt-1">
                      {entry.specialEffects.map((fx: string, i: number) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-[#F5EFE6] border border-[#D4C3A3] text-sm font-bold text-[#7A583A]"
                        >
                          <Sparkles size={13} className="inline mr-1 text-[#F59E0B]" />
                          {fx}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Deltas */}
                <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
                  {entry.deltaStats && (
                    <div className="flex items-center gap-2 text-sm font-black flex-wrap">
                      {Boolean(entry.deltaStats.energy) && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] text-[#5170FF] border border-[#BFDBFE]">
                          Energi {entry.deltaStats.energy! > 0 ? `+${entry.deltaStats.energy}` : entry.deltaStats.energy}
                        </span>
                      )}
                      {Boolean(entry.deltaStats.joy) && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#FEFCE8] text-[#B45309] border border-[#FEF08A]">
                          Joy {entry.deltaStats.joy! > 0 ? `+${entry.deltaStats.joy}` : entry.deltaStats.joy}
                        </span>
                      )}
                      {Boolean(entry.deltaStats.stress) && (
                        <span className="px-2.5 py-1 rounded-lg bg-[#FEF2F2] text-[#FF3600] border border-[#FECACA]">
                          Stres {entry.deltaStats.stress! > 0 ? `+${entry.deltaStats.stress}` : entry.deltaStats.stress}
                        </span>
                      )}
                    </div>
                  )}
                  {entry.deltaProgress && entry.deltaProgress.length > 0 && (
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {entry.deltaProgress.map((p: ProgressChange, i: number) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-[#FDF4FF] text-[#A21CAF] border border-[#F5D0FE] text-sm font-black"
                        >
                          {p.taskName}: {p.delta > 0 ? `+${p.delta}` : p.delta} Progres ({p.newProgress}/{p.targetProgress})
                        </span>
                      ))}
                    </div>
                  )}
                  {entry.deltaUnderstanding && entry.deltaUnderstanding.length > 0 && (
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {entry.deltaUnderstanding.map((u: UnderstandingChange, i: number) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-lg bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA] text-sm font-black"
                        >
                          {u.course}: {u.delta > 0 ? `+${u.delta}` : u.delta} Pemahaman ({u.newUnderstanding})
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
