// src/components/TaskArrivalModal.tsx - Task Arrival Notification Modal with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { BellRing, Check } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import type { TaskRunState } from '../data/types';

interface TaskArrivalModalProps {
  task: TaskRunState | null;
  onAccept: () => void;
}

export const TaskArrivalModal: React.FC<TaskArrivalModalProps> = ({ task, onAccept }) => {
  if (!task) return null;

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onAccept}>
      <div className="relative w-full max-w-md">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-6 flex flex-col gap-4 text-[var(--color-ink)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-3">
            <div className="flex items-center gap-2">
              <BellRing size={16} className="text-[var(--color-accent-amber)]" />
              <span className="text-[11px] font-bold text-[var(--color-accent-amber)] tracking-wider uppercase">
                TUGAS BARU TIBA DARI DOSEN
              </span>
            </div>
            <span className="text-[11px] font-extrabold text-[var(--color-blue-sky)] uppercase">
              SKALA {task.scale}
            </span>
          </div>

          {/* Task Title & Course */}
          <div>
            <span className="text-[11px] text-[var(--color-blue-sky)] uppercase font-extrabold tracking-wider">
              {task.course}
            </span>
            <h2 className="text-xl font-black text-[var(--color-ink)] mt-0.5 leading-snug">
              {task.name}
            </h2>
          </div>

          {/* Requirements Grid */}
          <div className="grid grid-cols-3 gap-2 bg-white/5 border border-white/10 rounded-xl p-3 text-center">
            <div>
              <span className="block text-[11px] text-[var(--color-ink-muted)] uppercase font-bold">
                Target Progres
              </span>
              <span className="text-xs font-black text-[var(--color-blue-sky)]">
                {task.targetProgress} pt
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[var(--color-ink-muted)] uppercase font-bold">
                Syarat Paham
              </span>
              <span className="text-xs font-black text-[var(--color-understanding)]">
                {task.targetUnderstanding} pt
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[var(--color-ink-muted)] uppercase font-bold">
                Batas Waktu
              </span>
              <span className="text-xs font-black text-[var(--color-accent-amber)]">
                {task.lifespanBabak} Babak
              </span>
            </div>
          </div>

          <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
            Tugas baru otomatis dimasukkan ke dalam daftar tugas aktif semestermu.
          </p>

          {/* Accept Button */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onAccept}
            className="cursor-pointer mt-1"
          >
            <GlassPanel
              shape="chevron"
              tone="glass-accent"
              className="w-full h-12 sheen"
              innerClassName="flex items-center justify-center gap-2 text-xs font-black tracking-wider text-[var(--color-blue-abyss)]"
            >
              <Check size={16} />
              <span>TERIMA TUGAS INI</span>
            </GlassPanel>
          </motion.div>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
