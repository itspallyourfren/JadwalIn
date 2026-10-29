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
          className="relative z-10 w-full max-w-2xl select-none"
        >
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className={`border-2 ${
              isReady ? 'border-[var(--color-understanding)]' : 'border-[var(--color-stress)]'
            }`}
            innerClassName="p-7 flex flex-col gap-5 text-[var(--color-coffee-roast)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[var(--color-coffee-umber)]/20">
              <div className="flex items-center gap-3.5">
                {isReady ? (
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-understanding)]/15 border border-[var(--color-understanding)]/40 flex items-center justify-center text-[var(--color-understanding)] shrink-0">
                    <CheckCircle2 size={22} />
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-[var(--color-stress)]/15 border border-[var(--color-stress)]/40 flex items-center justify-center text-[var(--color-stress)] shrink-0">
                    <AlertTriangle size={22} />
                  </div>
                )}
                <div>
                  <h3 className="font-black text-xl tracking-wide text-[var(--color-coffee-roast)] uppercase">
                    {isReady ? 'Konfirmasi Pengumpulan Tugas' : 'Peringatan: Kumpulkan Belum Selesai?'}
                  </h3>
                  <span className="text-xs font-bold text-[var(--color-coffee-umber)] mt-0.5 block">
                    {task.course} · Skala {task.scale}
                  </span>
                </div>
              </div>
              {!isTutorialMode && (
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] border border-[var(--color-coffee-umber)]/20 transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Task Card Info */}
            <div className="p-4 rounded-xl border border-[var(--color-coffee-umber)]/25 bg-[var(--color-paper-card)]">
              <div className="flex justify-between items-start mb-2.5">
                <span className="font-black text-base text-[var(--color-coffee-roast)]">{task.name}</span>
                <span className={`text-xs font-black uppercase px-2.5 py-1 rounded border ${
                  isReady ? 'bg-[var(--color-understanding)]/15 text-[var(--color-understanding)] border-[var(--color-understanding)]/30' : 'bg-[var(--color-stress)]/15 text-[var(--color-stress)] border-[var(--color-stress)]/30'
                }`}>
                  {isReady ? (isClutch ? 'Aturan 85% (Kumpul Nekat)' : '100% Selesai') : `${percent}% Selesai`}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2.5 border-t border-[var(--color-coffee-umber)]/15">
                <div>
                  <span className="text-[var(--color-coffee-umber)] block font-bold">Progres Pengerjaan</span>
                  <span className="font-black text-[var(--color-coffee-roast)] text-base">
                    {task.progress} / {task.targetProgress} ({percent}%)
                  </span>
                </div>
                <div>
                  <span className="text-[var(--color-coffee-umber)] block font-bold">Pemahaman Matkul Saat Ini</span>
                  <span className="font-black text-[var(--color-understanding)] text-base">
                    {currentUnderstanding} Poin
                  </span>
                </div>
              </div>
            </div>

            {/* Detailed Explanation */}
            <div className="text-xs leading-relaxed text-[var(--color-coffee-umber)]">
              {isReady ? (
                <p>
                  Tugas ini telah memenuhi syarat dan siap diserahkan ke dosen.{' '}
                  <strong className="text-[var(--color-coffee-roast)] font-black">Progres dan poin pemahaman tugas akan dikunci</strong>.
                  Nilai akhir (Grade) akan dievaluasi saat masa ujian akhir semester.
                </p>
              ) : (
                <div className="space-y-1.5 p-3 rounded-xl bg-[var(--color-stress)]/10 border border-[var(--color-stress)]/25 text-[var(--color-coffee-roast)]">
                  <p className="font-black text-xs text-[var(--color-stress)] uppercase">
                    Peringatan: Tugas ini belum selesai! Jika dikumpulkan sekarang:
                  </p>
                  <ul className="list-disc list-inside text-xs space-y-0.5 text-[var(--color-coffee-umber)] pl-1">
                    <li>Tugas akan berstatus <strong className="text-[var(--color-stress)]">Ditolak / Invalid</strong>.</li>
                    <li>Nilai tugas ini otomatis menjadi <strong className="text-[var(--color-stress)]">E (0.0)</strong>.</li>
                    <li>Kamu tidak dapat mengerjakan atau memperbaiki tugas ini lagi.</li>
                  </ul>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--color-coffee-umber)]/20">
              {!isTutorialMode && (
                <button
                  onClick={() => {
                    soundManager.playCue('cancel');
                    onClose();
                  }}
                  className="px-5 py-2.5 text-xs font-black uppercase tracking-wider text-[var(--color-coffee-umber)] hover:text-[var(--color-coffee-roast)] rounded-xl bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 hover:border-[var(--color-coffee-roast)] transition-colors cursor-pointer"
                >
                  Batal
                </button>
              )}
              <button
                id="tutorial-confirm-turnin"
                onClick={() => {
                  if (isReady) soundManager.playCue('complete');
                  else soundManager.playCue('warning');
                  onConfirm(task.id);
                  onClose();
                }}
                className={`relative overflow-hidden px-6 py-2.5 text-xs font-black uppercase tracking-wider rounded-xl flex items-center gap-2 cursor-pointer transition-colors flat-sheen ${
                  isReady
                    ? 'bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white'
                    : 'bg-[var(--color-stress)] hover:bg-[var(--color-stress)]/90 text-white'
                }`}
              >
                {isReady ? (
                  <>
                    <Sparkles size={15} />
                    <span>Kumpulkan Tugas</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle size={15} />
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
