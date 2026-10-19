// src/components/TaskArrivalModal.tsx - Task Arrival Notification Modal with GlassPanel
import React from 'react';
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
      <div className="relative w-full max-w-2xl select-none">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-7 flex flex-col gap-5 text-[var(--color-coffee-roast)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div className="flex items-center gap-2.5">
              <BellRing size={20} className="text-[var(--color-burden)]" />
              <span className="text-xs font-black text-[var(--color-burden)] tracking-wider uppercase">
                TUGAS BARU DIBERIKAN DOSEN
              </span>
            </div>
            <span className="text-xs font-black text-[var(--color-coffee-roast)] uppercase bg-[var(--color-peanut-tan)]/35 border border-[var(--color-coffee-umber)]/25 px-2.5 py-1 rounded">
              SKALA {task.scale}
            </span>
          </div>

          {/* Task Title & Course */}
          <div>
            <span className="text-xs text-[var(--color-coffee-umber)] uppercase font-extrabold tracking-wider block">
              {task.course}
            </span>
            <h2 className="text-2xl font-black text-[var(--color-coffee-roast)] mt-0.5 leading-snug">
              {task.name}
            </h2>
          </div>

          {/* Requirements Grid */}
          <div className="grid grid-cols-3 gap-3 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-2xl p-4 text-center">
            <div>
              <span className="block text-[11px] text-[var(--color-coffee-umber)] uppercase font-bold mb-0.5">
                Target Progres
              </span>
              <span className="text-base font-black text-[var(--color-coffee-roast)]">
                {task.targetProgress} pt
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[var(--color-coffee-umber)] uppercase font-bold mb-0.5">
                Syarat Paham
              </span>
              <span className="text-base font-black text-[var(--color-understanding)]">
                {task.targetUnderstanding} pt
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[var(--color-coffee-umber)] uppercase font-bold mb-0.5">
                Batas Waktu
              </span>
              <span className="text-base font-black text-[var(--color-accent-amber)]">
                {task.lifespanBabak} Babak
              </span>
            </div>
          </div>

          <p className="text-xs text-[var(--color-coffee-umber)] leading-relaxed">
            Tugas baru otomatis dimasukkan ke dalam daftar tugas aktif semestermu.
          </p>

          {/* Accept Button */}
          <button
            onClick={onAccept}
            className="relative overflow-hidden w-full h-12 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white text-xs font-black rounded-xl flex items-center justify-center gap-2 tracking-wider cursor-pointer transition-colors flat-sheen mt-1"
          >
            <Check size={18} className="stroke-[3]" />
            <span>TERIMA TUGAS INI</span>
          </button>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
