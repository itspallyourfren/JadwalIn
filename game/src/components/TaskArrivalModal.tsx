// src/components/TaskArrivalModal.tsx - Task Arrival Notification Modal with GlassPanel
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, Pin, FolderOpen, Clock, Target, Brain } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { modalVariants } from './motion';
import { MENTAL_BURDEN_BY_SCALE } from '../data/constants';
import type { TaskRunState } from '../data/types';

interface TaskArrivalModalProps {
  task: TaskRunState | null;
  onAccept: (pinToDesk: boolean) => void;
  canPinToDesk?: boolean;
}

export const TaskArrivalModal: React.FC<TaskArrivalModalProps> = ({
  task,
  onAccept,
  canPinToDesk = true,
}) => {
  useEffect(() => {
    if (task) {
      soundManager.playSfx('card');
    }
  }, [task?.id]);

  if (!task) return null;

  const burden = MENTAL_BURDEN_BY_SCALE[task.scale] ?? 1;

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={() => onAccept(false)}>
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[660px] max-w-[95vw] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-8 flex flex-col gap-5 text-[var(--color-coffee-roast)]"
        >
          {/* 1. Header Pengumuman Tugas */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-burden)]/10 text-[var(--color-burden)] flex items-center justify-center">
                <ClipboardList size={18} />
              </div>
              <div>
                <span className="text-[10px] font-black text-[var(--color-burden)] tracking-widest uppercase block">
                  PEMBERITAHUAN TUGAS BARU
                </span>
                <span className="text-xs font-bold text-[var(--color-coffee-umber)]">
                  Dosen Pengampu telah membagikan tugas perkuliahan
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--color-peanut-tan)]/30 border border-[var(--color-coffee-umber)]/25 text-xs font-black text-[var(--color-coffee-roast)]">
              <Brain size={14} className="text-[var(--color-burden)]" />
              <span>Skala {task.scale} (+{burden} Beban)</span>
            </div>
          </div>

          {/* 2. Informasi Mata Kuliah & Judul Tugas */}
          <div className="bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-2xl p-5 flex flex-col gap-1.5 relative overflow-hidden">
            <span className="text-[11px] font-black uppercase tracking-wider text-[var(--color-coffee-umber)]">
              Mata Kuliah: {task.course}
            </span>
            <h2 className="text-2xl font-black text-[var(--color-coffee-roast)] leading-snug">
              {task.name}
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)] mt-1">
              Tugas ini perlu kamu selesaikan dengan belajar dan memainkan kartu teknik sebelum batas waktu babak berakhir.
            </p>
          </div>

          {/* 3. Grid 3 Indikator Target Tugas */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/20 flex flex-col items-center gap-1">
              <span className="text-[10px] text-[var(--color-ink-muted)] uppercase font-black flex items-center gap-1">
                <Target size={12} className="text-[var(--color-coffee-roast)]" /> Target Progres
              </span>
              <span className="text-lg font-black text-[var(--color-coffee-roast)]">
                {task.targetProgress} pt
              </span>
              <span className="text-[10px] text-[var(--color-ink-subtle)] font-semibold">Progres pengerjaan</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/20 flex flex-col items-center gap-1">
              <span className="text-[10px] text-[var(--color-ink-muted)] uppercase font-black flex items-center gap-1">
                <Brain size={12} className="text-[var(--color-understanding)]" /> Syarat Paham
              </span>
              <span className="text-lg font-black text-[var(--color-understanding)]">
                {task.targetUnderstanding} pt
              </span>
              <span className="text-[10px] text-[var(--color-ink-subtle)] font-semibold">Kunci nilai huruf</span>
            </div>

            <div className="p-3.5 rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/20 flex flex-col items-center gap-1">
              <span className="text-[10px] text-[var(--color-ink-muted)] uppercase font-black flex items-center gap-1">
                <Clock size={12} className="text-[var(--color-accent-amber)]" /> Batas Waktu
              </span>
              <span className="text-lg font-black text-[var(--color-accent-amber)]">
                {task.remainingBabak ?? task.lifespanBabak} Babak
              </span>
              <span className="text-[10px] text-[var(--color-ink-subtle)] font-semibold">Sebelum kedaluwarsa</span>
            </div>
          </div>

          {/* 4. Pilihan Aksi: Taruh di Meja vs Simpan di Laci */}
          <div className="flex flex-col gap-2.5 pt-2 border-t border-[var(--color-coffee-umber)]/20">
            {canPinToDesk ? (
              <div className="grid grid-cols-2 gap-3 w-full">
                {/* Opsi 1: Pasang Langsung di Meja */}
                <button
                  onClick={() => onAccept(true)}
                  className="relative overflow-hidden py-3 px-4 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white rounded-xl flex items-center justify-center gap-2.5 cursor-pointer transition-all shadow-md active:scale-[0.98] flat-sheen"
                >
                  <Pin size={16} className="shrink-0" />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-black tracking-wider uppercase">TARUH DI MEJA BELAJAR</span>
                    <span className="text-[10px] text-white/80 font-normal">Langsung siap dikerjakan</span>
                  </div>
                </button>

                {/* Opsi 2: Simpan di Laci Tugas */}
                <button
                  onClick={() => onAccept(false)}
                  className="relative overflow-hidden py-3 px-4 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] text-[var(--color-coffee-roast)] rounded-xl flex items-center justify-center gap-2.5 cursor-pointer transition-colors active:scale-[0.98] flat-sheen"
                >
                  <FolderOpen size={16} className="text-[var(--color-coffee-umber)] shrink-0" />
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-black tracking-wider uppercase">SIMPAN DI LACI TUGAS</span>
                    <span className="text-[10px] text-[var(--color-ink-muted)] font-normal">Pasang nanti via [TAB]</span>
                  </div>
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2 w-full">
                <button
                  onClick={() => onAccept(false)}
                  className="relative overflow-hidden w-full py-3.5 px-5 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white rounded-xl flex items-center justify-between cursor-pointer transition-all shadow-md active:scale-[0.99] flat-sheen"
                >
                  <div className="flex items-center gap-2.5">
                    <FolderOpen size={18} className="shrink-0" />
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-black tracking-wider uppercase">SIMPAN KE LACI TUGAS [TAB]</span>
                      <span className="text-[10px] text-white/80 font-normal">
                        Meja belajarmu saat ini penuh (3/3). Tugas disimpan aman di laci.
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-white/20 px-2 py-0.5 rounded">TERIMA ↗</span>
                </button>
              </div>
            )}
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
