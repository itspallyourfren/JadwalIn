import React from 'react';
import { Clock, Zap, X, Pin } from 'lucide-react';
import type { TaskRunState } from '../data/types';
import { calcProgressPercent, getTaskEffectiveRemainingBabak } from '../engine/formula';
import { useGameStore } from '../store/useGameStore';

interface TaskSidebarItemProps {
  task: TaskRunState;
  currentUnderstanding?: number;
  isSelected: boolean;
  isCelyn: boolean;
  isPinned?: boolean;
  onSelect: () => void;
  onTurnIn: () => void;
  onClutch: () => void;
  onTogglePin?: () => void;
}

export const TaskSidebarItem: React.FC<TaskSidebarItemProps> = ({
  task,
  currentUnderstanding = 0,
  isSelected,
  isCelyn,
  isPinned = false,
  onSelect,
  onTurnIn,
  onClutch,
  onTogglePin,
}) => {
  const isTA = task.scale === 'Tugas Akhir';
  const isExpired = task.status === 'EXPIRED';
  const isCompleted = task.status === 'COMPLETED';
  const isDropped = task.status === 'DROPPED' || !!task.isSubmittedInvalid;

  const cycle = useGameStore((s) => s.currentRun?.cycle ?? 1);
  const phase = useGameStore((s) => s.currentRun?.phase ?? 'Pagi');
  const remainingBabak = getTaskEffectiveRemainingBabak(task, cycle, phase);

  // Use frozen snapshots if already turned in
  const effectiveProgress = task.submittedProgress ?? task.progress;
  const effectiveUnderstanding = task.submittedUnderstanding ?? currentUnderstanding;

  const canClutch = isTA && effectiveProgress >= 85 && !isCompleted && !isExpired && !isDropped;

  // Dual Objectives calculations
  const targetUnd = task.targetUnderstanding || 1;
  const undPct = Math.min(100, Math.round((effectiveUnderstanding / targetUnd) * 100));
  const isUndMet = effectiveUnderstanding >= targetUnd;

  const progPct = calcProgressPercent(effectiveProgress, task.targetProgress);
  const isProgMet = effectiveProgress >= task.targetProgress;

  const isAvailable = task.status === 'ACTIVE';
  const canPin = isAvailable && !isPinned;
  const canUnpin = isPinned;

  if (isExpired) {
    return (
      <div className="p-3.5 rounded-none border border-[var(--color-stress)]/30 bg-[var(--color-stress)]/10 text-xs select-none">
        <div className="flex items-center justify-between">
          <span className="font-extrabold text-[var(--color-ink-muted)] line-through truncate max-w-[240px]">
            {task.name}
          </span>
          <span className="text-xs font-black text-[var(--color-stress)]">
            GUGUR
          </span>
        </div>
        <div className="text-[11px] text-[var(--color-stress)]/90 mt-1 font-bold">
          {task.course} · Batas waktu habis (Nilai E)
        </div>
        {isPinned && onTogglePin && (
          <div className="mt-2.5 pt-2 border-t border-[var(--color-stress)]/20 flex justify-between items-center">
            <span className="text-[11px] text-[var(--color-stress)]/80 italic">Tugas telah gugur</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTogglePin();
              }}
              className="px-2 py-0.5 text-[11px] font-black flex items-center gap-1 cursor-pointer transition-all border border-rose-400 bg-rose-500/20 text-rose-200 hover:bg-rose-500/40"
            >
              <X size={12} />
              <span>LEPAS PIN</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      onClick={isAvailable ? onSelect : undefined}
      className={`p-3.5 rounded-none border text-xs transition-all ${
        !isAvailable
          ? 'opacity-75 bg-[#040d22]/80 border-slate-700/40 cursor-default'
          : isSelected
          ? 'bg-[#0a2355]/95 border-2 border-amber-400 ring-1 ring-amber-400/50 shadow-lg cursor-pointer'
          : isProgMet || (canClutch && !isCelyn)
          ? 'bg-[#06241a]/95 border-2 border-emerald-400/80 shadow-[0_0_15px_rgba(52,211,153,0.25)] cursor-pointer'
          : 'bg-[#061430]/90 border-sky-400/30 hover:border-sky-400/60 hover:bg-[#081a40] cursor-pointer'
      }`}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="font-black text-white text-xs truncate max-w-[260px]">
          {task.name}
        </span>
        <span
          className={`text-[11px] font-black uppercase tracking-wider px-2 py-0.5 rounded-none ${
            isCompleted
              ? 'text-emerald-300 bg-emerald-500/20 border border-emerald-400/40'
              : isDropped
              ? 'text-rose-300 bg-rose-500/20 border border-rose-400/40'
              : task.status === 'ACTIVE'
              ? (isProgMet ? 'text-amber-300 bg-amber-500/20 border border-amber-400/50 animate-pulse' : 'text-sky-300 bg-sky-500/20 border border-sky-400/40')
              : 'text-slate-400 bg-white/5 border border-white/10'
          }`}
        >
          {isCompleted
            ? '✓ DITERIMA'
            : isDropped
            ? '✕ DITOLAK (INVALID)'
            : isProgMet
            ? 'SIAP KUMPUL'
            : task.status}
        </span>
      </div>

      <div className="flex justify-between text-xs text-sky-200/90 font-bold mb-2">
        <span>
          {task.course} · Skala {task.scale}
        </span>
        <span className="flex items-center gap-1 text-amber-300 font-extrabold">
          <Clock size={13} />
          <span>Sisa {remainingBabak} babak</span>
        </span>
      </div>

      {/* Dual Objectives (Atas-Bawah): 1. Pemahaman Matkul, 2. Progres Tugas */}
      <div className="space-y-2 my-2.5">
        {/* Row 1 (Atas): Pemahaman Matkul */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[11px] font-bold">
            <span className="text-sky-200/90 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 inline-block" />
              <span>Target Pemahaman ({task.course}):</span>
            </span>
            <span className={isUndMet ? 'text-emerald-300 font-black' : 'text-sky-300 font-extrabold'}>
              {effectiveUnderstanding}/{task.targetUnderstanding} pt ({undPct}%) {isUndMet && '✓'}
            </span>
          </div>
          <div className="w-full h-1.5 bg-black/60 rounded-none overflow-hidden border border-white/10">
            <div
              className={`h-full transition-all duration-300 ${
                isUndMet ? 'bg-emerald-400' : 'bg-sky-400'
              }`}
              style={{ width: `${undPct}%` }}
            />
          </div>
        </div>

        {/* Row 2 (Bawah): Progres Pengerjaan Tugas */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[11px] font-bold">
            <span className="text-amber-200/90 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 inline-block" />
              <span>Progres Pengerjaan:</span>
            </span>
            <span className={isProgMet ? 'text-emerald-300 font-black' : isTA ? 'text-amber-300 font-black' : 'text-white font-black'}>
              {effectiveProgress}/{task.targetProgress} ({progPct}%) {isProgMet && '✓'}
            </span>
          </div>
          <div className="w-full h-1.5 bg-black/60 rounded-none overflow-hidden border border-white/10">
            <div
              className={`h-full transition-all duration-300 ${
                isProgMet
                  ? 'bg-emerald-400'
                  : isTA
                  ? 'bg-amber-400'
                  : 'bg-gradient-to-r from-sky-400 to-amber-400'
              }`}
              style={{ width: `${Math.min(100, progPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Actions (Pin, Drop, Clutch) */}
      <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between shrink-0">
        {onTogglePin && (canPin || canUnpin) ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePin();
            }}
            className={`px-2.5 py-1 text-[11px] font-black flex items-center gap-1.5 cursor-pointer transition-all border rounded-none ${
              isPinned
                ? 'border-amber-400/70 bg-gradient-to-r from-amber-500/25 to-yellow-500/20 text-amber-300 hover:bg-rose-500/25 hover:border-rose-400 hover:text-rose-200 group'
                : 'border-sky-400/40 bg-sky-500/10 text-sky-200 hover:bg-sky-500/25 hover:border-sky-300 hover:text-white'
            }`}
            title={isPinned ? 'Klik untuk melepas sematan tugas ini dari HUD meja belajar' : 'Sematkan tugas ini ke HUD meja belajar'}
          >
            {isPinned ? (
              <>
                <Pin size={12} className="fill-current text-amber-400 group-hover:hidden" />
                <X size={12} className="hidden group-hover:inline text-rose-300" />
                <span className="group-hover:hidden tracking-wider">TERSEMAT</span>
                <span className="hidden group-hover:inline tracking-wider">LEPAS PIN</span>
              </>
            ) : (
              <>
                <Pin size={12} className="text-sky-300" />
                <span className="tracking-wider">+ PIN KE MEJA</span>
              </>
            )}
          </button>
        ) : (
          <div className="text-[11px] font-bold italic">
            {isCompleted ? (
              <span className="text-emerald-400">✓ Tugas telah diterima</span>
            ) : isDropped ? (
              <span className="text-rose-400">✕ Tugas invalid (Nilai E)</span>
            ) : (
              ''
            )}
          </div>
        )}

        <div className="flex items-center gap-2">
          {task.status === 'ACTIVE' && (
            <>
              {isProgMet ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTurnIn();
                  }}
                  className="px-3 py-1 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black rounded-none text-[11px] flex items-center gap-1 shadow-md cursor-pointer animate-pulse"
                >
                  <Zap size={12} />
                  <span>KUMPULKAN TUGAS</span>
                </button>
              ) : canClutch && !isCelyn ? (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onClutch();
                  }}
                  className="px-3 py-1 bg-[var(--color-accent-amber)] hover:bg-[var(--color-accent-yellow)] text-[var(--color-blue-abyss)] font-black rounded-none text-[11px] flex items-center gap-1 shadow-md cursor-pointer"
                >
                  <Zap size={12} />
                  <span>85% CLUTCH KUMPUL</span>
                </button>
              ) : (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTurnIn();
                  }}
                  className="px-2.5 py-1 bg-rose-950/30 hover:bg-rose-900/40 border border-rose-500/40 hover:border-rose-400 text-rose-300 rounded-none text-[11px] flex items-center gap-1 cursor-pointer font-bold"
                  title="Kumpulkan tugas sebelum selesai (Tugas akan berstatus Ditolak / Nilai E)"
                >
                  <X size={12} />
                  <span>Kumpulkan (Dini)</span>
                </button>
              )}
            </>
          )}
          {canClutch && isCelyn && (
            <span className="text-[11px] text-[var(--color-stress)] font-bold italic">
              [Trait Celyn: Tolak 85%]
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
