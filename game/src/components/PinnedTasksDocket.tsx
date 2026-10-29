// src/components/PinnedTasksDocket.tsx - Left Desk Vertical Academic Docket (Pinned Tasks & Dossier Launcher)
import React from 'react';
import { motion } from 'framer-motion';
import { Pin, X, Sparkles, FolderOpen, Clock, CheckCircle2 } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import type { ActiveRunState, TaskId, TaskRunState } from '../data/types';
import { getTaskEffectiveRemainingBabak, calcTaskDeadlineInfo } from '../engine/formula';
import { useGameStore } from '../store/useGameStore';
import { TaskScaleBadge } from './TaskScaleBadge';

export interface PinnedTasksDocketProps {
  run: ActiveRunState;
  isTutorialMode?: boolean;
  onSelectTaskId: (taskId: TaskId) => void;
  onOpenSidebar: () => void;
  onTurnInClick?: (task: TaskRunState) => void;
}

export const PinnedTasksDocket: React.FC<PinnedTasksDocketProps> = ({
  run,
  isTutorialMode = false,
  onSelectTaskId,
  onOpenSidebar,
  onTurnInClick,
}) => {
  const pinnedTaskIds = (run.pinnedTaskIds ?? []).filter((id) => {
    const t = run.activeTasks.find((task) => task.id === id);
    return t && t.status !== 'DROPPED' && t.status !== 'EXPIRED';
  });

  const pinnedTasks: (TaskRunState | null)[] = [0, 1, 2].map((slotIdx) => {
    const id = pinnedTaskIds[slotIdx];
    if (!id) return null;
    return run.activeTasks.find((t) => t.id === id) ?? null;
  });

  const activePinnedCount = pinnedTasks.filter(Boolean).length;

  return (
    <div
      id="tutorial-active-tasks"
      className="absolute left-6 top-28 z-20 w-[304px] flex flex-col gap-2.5 pointer-events-auto select-none"
    >
      {/* Header Docket Papan Tugas */}
      <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#FAF6EE]/85 border border-[#D4C3A3] rounded-lg shadow-xs">
        <span className="flex items-center gap-1.5 text-xs font-black tracking-wider text-[#3D2614] uppercase">
          <Pin size={13} className="text-[#B45309]" />
          <span>Papan Tugas Kuliah</span>
        </span>
        <span className="text-[10px] font-black text-[#5C3D28] bg-[#EADBCE] px-1.5 py-0.5 rounded border border-[#CBB59D]">
          {activePinnedCount}/3 AKTIF
        </span>
      </div>

      {/* 3 Slot Tugas Tersemat (Vertikal) */}
      <div id="tutorial-pin-slots" className="flex flex-col gap-2.5">
        {pinnedTasks.map((task, slotIndex) => {
          if (!task) {
            return (
              <motion.button
                key={`empty-slot-${slotIndex}`}
                id={`tutorial-empty-pin-slot-${slotIndex}`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundManager.playCue('open');
                  onOpenSidebar();
                }}
                className="h-[84px] rounded-xl border-2 border-dashed border-[#8C6D53]/40 bg-[#FAF6EE]/60 hover:bg-[#FAF6EE] hover:border-[#8C6D53] flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group select-none shadow-xs flat-sheen"
                title="Klik untuk memilih tugas yang ingin disematkan"
              >
                <div className="flex items-center gap-1.5 text-xs font-black tracking-wider text-[#3D2614] uppercase">
                  <Pin size={14} className="text-[#8C6D53] group-hover:text-[#B45309] transition-colors" />
                  <span>+ AMBIL TUGAS [{slotIndex + 1}]</span>
                </div>
                <span className="text-[10px] font-bold text-[#7A583A]">
                  PILIH DARI LACI TUGAS <span className="px-1 py-0.2 bg-[#EADBCE] rounded border border-[#CBB59D] font-black">[TAB]</span>
                </span>
              </motion.button>
            );
          }

          const isSelected = run.selectedTaskId === task.id;
          const currentUnderstanding = run.courseUnderstanding[task.course] ?? 0;
          const reqUnderstanding = task.targetUnderstanding || 1;
          const understandingPercent = Math.min(
            100,
            Math.round((currentUnderstanding / reqUnderstanding) * 100)
          );
          const isUnderstandingMet = currentUnderstanding >= reqUnderstanding;

          const isCelyn = run.characterId === 'CHR-03';
          const isTA = task.scale === 'Tugas Akhir';
          const isClutch = isTA && !isCelyn && task.progress >= 85 && task.progress < task.targetProgress;
          const isReady = task.progress >= task.targetProgress || isClutch;
          const maxProgCap = isCelyn ? 1.2 : 1.0;
          const progressPercent = Math.min(
            100 * maxProgCap,
            Math.round((task.progress / task.targetProgress) * 100)
          );
          const rem = getTaskEffectiveRemainingBabak(task, run.cycle, run.phase);
          const deadlineInfo = calcTaskDeadlineInfo(task, run.cycle, run.phase);

          return (
            <motion.div
              key={task.id}
              id={`tutorial-task-card-${task.id}`}
              whileHover={{ scale: isSelected ? 1.015 : 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playCue('select');
                onSelectTaskId(task.id);
              }}
              className={`rounded-xl p-3 flex flex-col justify-between transition-all duration-150 select-none cursor-pointer relative group border-2 ${
                isSelected
                  ? 'bg-[var(--color-paper-white)] border-[#B45309] shadow-md ring-2 ring-[#B45309]/25 translate-x-1'
                  : isReady
                  ? isClutch
                    ? 'bg-amber-50 border-amber-600 shadow-xs'
                    : 'bg-emerald-50 border-emerald-600 shadow-xs'
                  : isTA
                  ? 'bg-[var(--color-paper-warm)] border-[var(--color-accent-amber)]/60 shadow-xs'
                  : 'bg-[var(--color-paper-cream)] border-[#D4C3A3] hover:border-[#8C6D53] shadow-xs'
              }`}
            >
              {/* Sticky Note Penanda Fokus (Menonjol di tepi atas kartu) */}
              {isSelected && (
                <div
                  className={`absolute -top-2.5 left-4 z-20 px-2 py-0.5 rounded-t-md text-[9px] font-black tracking-wider uppercase flex items-center gap-1 shadow-xs pointer-events-none select-none border-t-2 border-x-2 ${
                    isReady
                      ? isClutch
                        ? 'bg-amber-100 border-amber-600 text-amber-800'
                        : 'bg-emerald-100 border-emerald-600 text-emerald-800'
                      : 'bg-[#FEF3C7] border-[#B45309] text-[#92400E]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                      isReady ? (isClutch ? 'bg-amber-600' : 'bg-emerald-600') : 'bg-[#B45309]'
                    }`}
                  />
                  <span>
                    {isReady
                      ? isClutch
                        ? 'SIAP DARURAT 85%'
                        : 'SIAP DIKUMPULKAN'
                      : 'SEDANG DIKERJAKAN'}
                  </span>
                </div>
              )}

              {/* Klip Pembatas Binder di Kanan (Index Tab / Bookmark Clip untuk Kumpul Tugas) */}
              {isReady && (
                <motion.button
                  whileHover={{ x: 4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    soundManager.playCue('open');
                    onTurnInClick?.(task);
                  }}
                  className={`absolute left-full -ml-1.5 top-3.5 z-30 flex items-center gap-1.5 px-3 py-1.5 rounded-r-xl border-y-2 border-r-2 shadow-md cursor-pointer select-none transition-colors flat-sheen ${
                    isClutch
                      ? 'bg-amber-600 hover:bg-amber-500 text-white border-amber-400 shadow-amber-950/20'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 shadow-emerald-950/20'
                  }`}
                  title={isClutch ? 'Aturan 85%: Kumpul Darurat Sekarang' : 'Target Tercapai! Kumpulkan Tugas Sekarang'}
                >
                  <Sparkles size={13} className="shrink-0 text-white" />
                  <div className="flex flex-col items-start leading-none gap-0.5">
                    <span className="text-[8px] font-bold tracking-wider uppercase opacity-85">
                      {isClutch ? 'DARURAT 85%' : 'TARGET 100%'}
                    </span>
                    <span className="text-[10px] font-black tracking-wider uppercase flex items-center gap-1">
                      <span>KUMPUL</span>
                      <span className="text-[11px] leading-none">➔</span>
                    </span>
                  </div>
                </motion.button>
              )}

              {/* Top Row: Scale Tag di Kiri, Deadline & Unpin di Kanan (Lega & Tidak Terpotong) */}
              <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase mb-1.5 leading-none">
                <div className="flex items-center gap-1.5 min-w-0">
                  <TaskScaleBadge scale={task.scale} />
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span
                    title={`Tenggat: ${deadlineInfo.label} (Sisa ${rem} babak)`}
                    className={`flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-black shrink-0 ${
                      rem <= 2
                        ? 'bg-rose-100 text-rose-700 border border-rose-300'
                        : rem <= 4
                        ? 'bg-amber-100 text-amber-800 border border-amber-300'
                        : 'text-[#5C3D24] bg-[#FAF6EE] border border-[#D4C3A3]'
                    }`}
                  >
                    <Clock size={10} /> {deadlineInfo.shortLabel} · {rem}b
                  </span>
                  {!isTutorialMode && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        soundManager.playCue('collapse');
                        useGameStore.getState().unpinTask(task.id);
                      }}
                      className="w-5 h-5 rounded hover:bg-rose-100 text-stone-500 hover:text-rose-700 flex items-center justify-center transition-colors cursor-pointer"
                      title="Kembalikan ke Laci Tugas"
                    >
                      <X size={12} className="stroke-[2.5]" />
                    </button>
                  )}
                </div>
              </div>

              {/* Judul Tugas */}
              <h4
                className="font-black text-sm text-[var(--color-ink)] truncate leading-snug mb-2"
                title={task.name}
              >
                {task.name}
              </h4>

              {/* Dual Objectives: Pemahaman Matkul & Progres Tugas */}
              <div className="space-y-1.5">
                {/* 1. Pemahaman Matkul */}
                <div className="space-y-0.5">
                  <div className="flex justify-between items-center text-[11px] font-bold leading-none">
                    <span className="text-[var(--color-ink-muted)] truncate max-w-[170px] flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${isUnderstandingMet ? 'bg-emerald-600' : 'bg-[#FF976A]'}`} />
                      <span>Paham {task.course}</span>
                    </span>
                    <span className={isUnderstandingMet ? 'text-emerald-700 font-black flex items-center gap-0.5' : 'text-[#C2410C] font-black'}>
                      {currentUnderstanding}/{task.targetUnderstanding} pt ({understandingPercent}%) {isUnderstandingMet && <CheckCircle2 size={11} className="text-emerald-600 inline" />}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EADBCE] border border-[#CBB59D] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all rounded-full ${
                        isUnderstandingMet ? 'bg-emerald-600' : 'bg-[#FF976A]'
                      }`}
                      style={{ width: `${understandingPercent}%` }}
                    />
                  </div>
                </div>

                {/* 2. Progres Tugas */}
                <div className="space-y-0.5">
                  <div className="flex justify-between items-center text-[11px] font-bold leading-none">
                    <span className="text-[var(--color-ink-muted)] flex items-center gap-1">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${progressPercent >= 100 ? 'bg-emerald-600' : 'bg-[#FF73FE]'}`} />
                      <span>Progres Pengerjaan</span>
                    </span>
                    <span className={progressPercent >= 100 ? 'text-emerald-700 font-black' : 'text-[#C026D3] font-black'}>
                      {task.progress}/{task.targetProgress} ({progressPercent}%) {progressPercent >= 100 && '✓'}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-[#EADBCE] border border-[#CBB59D] rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all rounded-full ${
                        progressPercent >= 100
                          ? 'bg-emerald-600'
                          : 'bg-[#FF73FE]'
                      }`}
                      style={{ width: `${Math.min(100, progressPercent)}%` }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Tombol Terintegrasi Laci Tugas di Dasar Papan Tugas */}
      <motion.button
        id="tutorial-dossier-launcher"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => {
          soundManager.playCue('open');
          onOpenSidebar();
        }}
        className="w-full py-2.5 px-3 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] flex items-center justify-center gap-2 text-xs font-black text-[#3D2614] shadow-xs cursor-pointer transition-all flat-sheen"
        title="Buka Laci Tugas & Lembar Akademik (Shortcut: TAB)"
      >
        <FolderOpen size={16} className="text-[#B45309]" />
        <span>BUKA LACI TUGAS</span>
        <span className="px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE] text-[9px] font-black tracking-wider leading-none">
          TAB
        </span>
      </motion.button>
    </div>
  );
};
