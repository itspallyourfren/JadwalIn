// src/components/TaskTargetSelectorModal.tsx - Task Target Selector Modal with GlassPanel
import React from 'react';
import { Target, X, Check } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import type { TaskId, TaskRunState } from '../data/types';

interface TaskTargetSelectorModalProps {
  isOpen: boolean;
  activeTasks: TaskRunState[];
  selectedTaskId: TaskId | null;
  onSelectTask: (id: TaskId) => void;
  onClose?: () => void;
}

export const TaskTargetSelectorModal: React.FC<TaskTargetSelectorModalProps> = ({
  isOpen,
  activeTasks,
  selectedTaskId,
  onSelectTask,
  onClose,
}) => {
  if (!isOpen) return null;

  const selectableTasks = activeTasks.filter((t) => t.status === 'ACTIVE');

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <div className="relative w-full max-w-2xl">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-8 flex flex-col gap-5 text-[var(--color-ink)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3">
              <Target size={26} className="text-[var(--color-blue-sky)]" />
              <div>
                <span className="text-xs font-bold text-[var(--color-blue-sky)] tracking-wider uppercase">
                  TARGET MEJA BELAJAR
                </span>
                <h2 className="text-2xl font-black text-[var(--color-ink)] mt-0.5">
                  Pilih Tugas Fokus Pengerjaan
                </h2>
              </div>
            </div>
            {onClose && (
              <button
                onClick={onClose}
                className="p-2 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <X size={24} />
              </button>
            )}
          </div>

          <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed">
            Tentukan tugas aktif yang menjadi sasaran efek kartu teknik belajar pada babak ini.
          </p>

          {/* Task List */}
          <div className="flex flex-col gap-3 max-h-96 overflow-y-auto pr-2">
            {selectableTasks.length === 0 ? (
              <div className="p-8 text-center text-sm text-[var(--color-ink-muted)] bg-white/5 rounded-2xl border border-white/10">
                Tidak ada tugas aktif yang tersedia saat ini.
              </div>
            ) : (
              selectableTasks.map((task) => {
                const isSelected = selectedTaskId === task.id;
                return (
                  <button
                    key={task.id}
                    onClick={() => onSelectTask(task.id)}
                    className={`w-full p-4.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--color-blue-sky)]/20 border-[var(--color-accent-amber)] shadow-lg'
                        : 'bg-white/5 hover:bg-white/10 border-white/10'
                    }`}
                  >
                    <div className="flex flex-col gap-1 truncate mr-3">
                      <span className="text-sm text-[var(--color-accent-amber)] font-black uppercase tracking-wider">
                        {task.course} · Skala {task.scale}
                      </span>
                      <span className="text-lg font-black text-[var(--color-ink)] truncate">
                        {task.name}
                      </span>
                      <span className="text-sm text-[var(--color-ink-muted)] font-bold">
                        Progres:{' '}
                        <strong className="text-base font-black text-[var(--color-blue-sky)]">
                          {task.progress}
                        </strong>
                        /{task.targetProgress} Poin
                      </span>
                    </div>

                    <span
                      className={`px-4 py-2 rounded-xl text-sm font-black uppercase flex items-center gap-1.5 shrink-0 ${
                        isSelected
                          ? 'bg-[var(--color-accent-amber)] text-[var(--color-blue-abyss)]'
                          : 'bg-white/10 text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {isSelected && <Check size={16} strokeWidth={3} />}
                      <span>{isSelected ? 'FOKUS' : 'PILIH'}</span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
