// src/components/PinReplaceModal.tsx - Slot Replacement Modal for Desk Pinned Tasks
import React from 'react';
import { motion } from 'framer-motion';
import { Pin, ArrowRightLeft, X } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import type { TaskId, TaskRunState } from '../data/types';
import { getTaskEffectiveRemainingBabak } from '../engine/formula';
import { useGameStore } from '../store/useGameStore';

export interface PinReplaceModalProps {
  isOpen: boolean;
  newTaskId: TaskId | null;
  pinnedTaskIds: TaskId[];
  activeTasks: TaskRunState[];
  onSwapSlot: (slotIndex: number, newTaskId: TaskId) => void;
  onCancel: () => void;
}

export const PinReplaceModal: React.FC<PinReplaceModalProps> = ({
  isOpen,
  newTaskId,
  pinnedTaskIds,
  activeTasks,
  onSwapSlot,
  onCancel,
}) => {
  const cycle = useGameStore((s) => s.currentRun?.cycle ?? 1);
  const phase = useGameStore((s) => s.currentRun?.phase ?? 'Pagi');

  if (!isOpen || !newTaskId) return null;

  const newTask = activeTasks.find((t) => t.id === newTaskId);
  if (!newTask) return null;

  const newTaskRemaining = getTaskEffectiveRemainingBabak(newTask, cycle, phase);

  const currentPinnedTasks = pinnedTaskIds.map((id) => activeTasks.find((t) => t.id === id) ?? null);

  const handleSelectSlot = (slotIdx: number) => {
    soundManager.playSfx('click');
    onSwapSlot(slotIdx, newTaskId);
  };

  return (
    <ModalBackdrop zIndex="z-[130]" onClose={onCancel}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className="w-[960px] max-w-[95vw] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-7 flex flex-col gap-4 text-[var(--color-coffee-roast)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-accent-amber)]/20 border border-[var(--color-accent-amber)]/40 flex items-center justify-center text-[var(--color-coffee-roast)]">
                <Pin size={22} />
              </div>
              <div>
                <span className="text-xs font-black tracking-widest text-[var(--color-burden)] uppercase">
                  MEJA BELAJAR PENUH (3/3 TUGAS)
                </span>
                <h3 className="text-2xl font-black text-[var(--color-coffee-roast)] leading-tight">
                  Pilih Slot Meja yang Ingin Digantikan
                </h3>
              </div>
            </div>
            <button
              onClick={onCancel}
              className="p-1.5 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] border border-[var(--color-coffee-umber)]/20 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* New Task Banner */}
          <div className="p-4 rounded-xl bg-[var(--color-peanut-tan)]/30 border border-[var(--color-coffee-umber)]/25 flex items-center justify-between">
            <div>
              <span className="text-xs font-black text-[var(--color-burden)] tracking-wider uppercase block">
                TUGAS DARI LACI YANG AKAN DITARUH:
              </span>
              <h4 className="text-base font-black text-[var(--color-coffee-roast)] mt-0.5">{newTask.name}</h4>
              <p className="text-xs text-[var(--color-coffee-umber)] font-bold mt-0.5">
                {newTask.course} · Skala {newTask.scale} · Sisa {newTaskRemaining} babak
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 flex items-center justify-center text-[var(--color-coffee-roast)]">
              <ArrowRightLeft size={18} />
            </div>
          </div>

          <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed font-medium">
            Pilih salah satu slot tugas di bawah untuk digantikan dengan tugas baru:
          </p>

          {/* 3 Existing Slots to Replace */}
          <div className="grid grid-cols-3 gap-3 my-1">
            {currentPinnedTasks.map((task, idx) => {
              if (!task) {
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectSlot(idx)}
                    className="h-32 rounded-xl border-2 border-dashed border-[var(--color-coffee-umber)]/30 bg-[var(--color-paper-card)] hover:border-[var(--color-coffee-roast)] p-4 flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-black text-[var(--color-coffee-umber)] uppercase">SLOT {idx + 1} (KOSONG)</span>
                    <span className="text-xs font-black text-[var(--color-coffee-roast)]">Gunakan Slot Ini ▶</span>
                  </button>
                );
              }

              const taskRemaining = getTaskEffectiveRemainingBabak(task, cycle, phase);

              return (
                <div
                  key={task.id}
                  onClick={() => handleSelectSlot(idx)}
                  className="rounded-xl border border-[var(--color-coffee-umber)]/25 hover:border-[var(--color-coffee-roast)] bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-light)] p-4 flex flex-col justify-between transition-colors cursor-pointer min-h-[150px] relative overflow-hidden flat-sheen"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-black text-[var(--color-coffee-umber)] mb-1">
                      <span>SLOT {idx + 1}</span>
                      <span className="text-[var(--color-burden)] font-bold">{task.scale}</span>
                    </div>
                    <h5 className="font-black text-sm text-[var(--color-coffee-roast)] line-clamp-2 leading-snug">
                      {task.name}
                    </h5>
                    <span className="text-xs text-[var(--color-coffee-umber)] mt-1.5 block font-semibold">
                      ⏱ {taskRemaining} babak tersisa
                    </span>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-[var(--color-coffee-umber)]/15 flex items-center justify-center text-xs font-black text-[var(--color-coffee-roast)]">
                    GANTIKAN SLOT INI ▶
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-[var(--color-coffee-umber)]/20 flex justify-end">
            <button
              onClick={onCancel}
              className="px-5 py-2.5 rounded-xl bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-light)] border border-[var(--color-coffee-umber)]/25 text-xs font-black text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] transition-colors cursor-pointer"
            >
              Batal (Biarkan Tugas di Meja Saat Ini)
            </button>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
