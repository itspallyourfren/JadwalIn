// src/components/TurnInModal.tsx - Anime RPG Crystal Confirmation Modal for Turn In
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertTriangle, X, Sparkles } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import type { TaskId, TaskRunState } from '../data/types';

interface TurnInModalProps {
  task: TaskRunState | null;
  currentUnderstanding?: number;
  isOpen: boolean;
  isCelyn?: boolean;
  isTutorialMode?: boolean;
  onClose: () => void;
  onConfirm: (taskId: TaskId) => void;
}

export const TurnInModal: React.FC<TurnInModalProps> = ({
  task,
  currentUnderstanding = 0,
  isOpen,
  isCelyn = false,
  isTutorialMode = false,
  onClose,
  onConfirm,
}) => {
  if (!isOpen || !task) return null;

  const isTA = task.scale === 'Tugas Akhir';
  const isClutch = isTA && !isCelyn && task.progress >= 85 && task.progress < task.targetProgress;
  const isReady = task.progress >= task.targetProgress || isClutch;
  const percent = Math.min(100, Math.round((task.progress / task.targetProgress) * 100));

  return (
    <AnimatePresence>
      <ModalBackdrop zIndex={isTutorialMode ? 'z-[50000]' : 'z-[130]'} onClose={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 12 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-lg select-none"
        >
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className={`border-2 ${
              isReady ? 'border-emerald-400/80 shadow-[0_0_35px_rgba(52,211,153,0.35)]' : 'border-rose-400/80 shadow-[0_0_35px_rgba(244,63,94,0.35)]'
            }`}
            innerClassName="p-6 flex flex-col gap-4 text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                {isReady ? (
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300">
                    <CheckCircle2 size={18} />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-400 flex items-center justify-center text-rose-300">
                    <AlertTriangle size={18} />
                  </div>
                )}
                <div>
                  <h3 className="font-black text-sm tracking-wide text-white uppercase">
                    {isReady ? 'Konfirmasi Pengumpulan Tugas' : 'Peringatan: Kumpulkan Tugas Belum Selesai?'}
                  </h3>
                  <span className="text-[11px] font-bold text-sky-200/80">
                    {task.course} · Skala {task.scale}
                  </span>
                </div>
              </div>
              {!isTutorialMode && (
                <button
                  onClick={onClose}
                  className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Task Card Info */}
            <div className={`p-4 rounded-lg border ${
              isReady ? 'bg-emerald-950/40 border-emerald-500/30' : 'bg-rose-950/40 border-rose-500/30'
            }`}>
              <div className="flex justify-between items-start mb-2">
                <span className="font-extrabold text-sm text-white">{task.name}</span>
                <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded ${
                  isReady ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'bg-rose-500/20 text-rose-300 border border-rose-400/40'
                }`}>
                  {isReady ? (isClutch ? '85% Clutch' : '100% Selesai') : `${percent}% Selesai`}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-white/10">
                <div>
                  <span className="text-[11px] text-white/70 block font-bold">Progres Pengerjaan</span>
                  <span className="font-extrabold text-white">
                    {task.progress} / {task.targetProgress} ({percent}%)
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-white/70 block font-bold">Pemahaman Matkul Saat Ini</span>
                  <span className="font-extrabold text-sky-300">
                    {currentUnderstanding} Poin
                  </span>
                </div>
              </div>
            </div>

            {/* Detailed Explanation */}
            <div className="text-xs leading-relaxed text-white/80">
              {isReady ? (
                <p>
                  Tugas ini telah memenuhi syarat dan siap diserahkan ke dosen. Setelah dikumpulkan,{' '}
                  <strong className="text-emerald-300">progres dan poin pemahaman tugas akan dikunci</strong>.
                  Nilai akhir (Grade) akan dievaluasi saat masa ujian akhir semester.
                </p>
              ) : (
                <div className="space-y-1.5 text-rose-200">
                  <p className="font-bold">
                    PERINGATAN: Tugas ini belum selesai! Jika dikumpulkan sekarang:
                  </p>
                  <ul className="list-disc list-inside text-[11px] space-y-0.5 text-rose-300/90 pl-1">
                    <li>Tugas akan berstatus <strong className="text-rose-400">DITOLAK / INVALID</strong>.</li>
                    <li>Nilai tugas ini otomatis menjadi <strong className="text-rose-400">E (0.0)</strong>.</li>
                    <li>Kamu tidak dapat mengerjakan atau memperbaiki tugas ini lagi.</li>
                  </ul>
                  <p className="text-[11px] text-white/70 pt-1 italic">
                    Gunakan opsi ini hanya jika kamu terpaksa melepas tugas untuk mengurangi beban mental.
                  </p>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
              {!isTutorialMode && (
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    onClose();
                  }}
                  className="px-4 py-2 text-xs font-black uppercase tracking-wider text-white/70 hover:text-white rounded bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                id="tutorial-confirm-turnin"
                onClick={() => {
                  if (isReady) soundManager.playSfx('success');
                  else soundManager.playSfx('rest');
                  onConfirm(task.id);
                  onClose();
                }}
                className={`px-5 py-2 text-xs font-black uppercase tracking-wider rounded flex items-center gap-1.5 shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
                  isReady
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 shadow-emerald-500/20'
                    : 'bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white shadow-rose-600/30'
                }`}
              >
                {isReady ? (
                  <>
                    <Sparkles size={14} />
                    <span>Kumpulkan Tugas</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle size={14} />
                    <span>Tetap Kumpulkan (Ditolak)</span>
                  </>
                )}
              </button>
            </div>
          </GlassPanel>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  );
};
