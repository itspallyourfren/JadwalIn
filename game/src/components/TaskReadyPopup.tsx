// src/components/TaskReadyPopup.tsx - Floating Anime RPG Crystal Popup for Ready-to-Submit Tasks
import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, X, Clock, BookOpen } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { soundManager } from './AudioPlayer';
import type { TaskRunState } from '../data/types';

interface TaskReadyPopupProps {
  task: TaskRunState | null;
  isCelyn?: boolean;
  isTutorialMode?: boolean;
  onClose: () => void;
  onTurnIn: (task: TaskRunState) => void;
}

const AUTO_DISMISS_DURATION_MS = 7000;

export const TaskReadyPopup: React.FC<TaskReadyPopupProps> = ({
  task,
  isCelyn = false,
  isTutorialMode = false,
  onClose,
  onTurnIn,
}) => {
  const [progress, setProgress] = useState(100);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!task) return;
    soundManager.playSfx('success');
    setProgress(100);

    // In tutorial mode, avoid auto-dismissing so player has time to learn
    if (isTutorialMode) return;

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remainingPct = Math.max(0, 100 - (elapsed / AUTO_DISMISS_DURATION_MS) * 100);
      setProgress(remainingPct);
      if (remainingPct <= 0) {
        clearInterval(interval);
        onCloseRef.current();
      }
    }, 50);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [task, isTutorialMode]);

  if (!task) return null;

  const isTA = task.scale === 'Tugas Akhir';
  const isClutch = isTA && !isCelyn && task.progress >= 85 && task.progress < task.targetProgress;
  const percent = Math.min(100, Math.round((task.progress / task.targetProgress) * 100));

  return (
    <div
      id="tutorial-task-ready-popup"
      className={`fixed top-6 left-1/2 -translate-x-1/2 ${
        isTutorialMode ? 'z-[50000]' : 'z-[110]'
      } w-full max-w-lg px-4 pointer-events-none select-none`}
    >
      <AnimatePresence>
        <motion.div
          key={task.id}
          initial={{ opacity: 0, y: -24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -16, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          className="pointer-events-auto"
        >
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className="w-full shadow-[0_16px_50px_rgba(0,0,0,0.7),0_0_35px_rgba(16,185,129,0.35)] border border-emerald-400/50 relative overflow-hidden"
            innerClassName="p-4 flex flex-col gap-2.5 relative text-white"
          >
            {/* Ambient Aura Background */}
            <div className="absolute -top-12 -right-12 w-36 h-36 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 rounded-full bg-teal-500/15 blur-2xl pointer-events-none" />

            {/* Top Row: Icon, Badges, Title & Close Button */}
            <div className="flex items-center justify-between gap-3 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/30 via-teal-600/20 to-sky-500/10 border border-emerald-400/50 shadow-[0_0_15px_rgba(52,211,153,0.3)] flex items-center justify-center text-emerald-300 relative shrink-0">
                  <div className="absolute -top-1 -right-1">
                    <Sparkles size={13} className="text-amber-300 animate-pulse" />
                  </div>
                  <CheckCircle2 size={20} />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black uppercase tracking-[0.2em] text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-500/40">
                      TUGAS SIAP DIKUMPULKAN
                    </span>
                    <span className="text-[11px] text-emerald-200/80 font-bold">
                      {isClutch ? '★ 85% Clutch' : '✓ Target Selesai'}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-white tracking-wide mt-0.5 leading-snug">
                    {task.name}
                  </h3>
                </div>
              </div>

              {!isTutorialMode && (
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-white/70 hover:text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  title="Tutup notifikasi (Esc)"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Meta Row: Course, Scale, Progress */}
            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-[#041624]/70 border border-emerald-500/30 text-xs relative z-10">
              <div className="flex items-center gap-2">
                <BookOpen size={13} className="text-sky-300" />
                <span className="text-sky-200 font-extrabold">{task.course}</span>
                <span className="text-slate-400">·</span>
                <span className="text-amber-300 font-bold">Skala {task.scale}</span>
              </div>
              <div className="flex items-center gap-1.5 font-black text-emerald-300">
                <Clock size={13} />
                <span>
                  Progres: {task.progress}/{task.targetProgress} ({percent}%)
                </span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between gap-2.5 pt-1 relative z-10">
              <span className="text-[11px] text-slate-300 font-semibold leading-tight">
                Bisa dikumpulkan sekarang atau nanti lewat Dossier/Pinned.
              </span>

              <div className="flex items-center gap-2 shrink-0">
                {!isTutorialMode && (
                  <button
                    onClick={onClose}
                    className="px-3 py-1.5 rounded text-xs font-black uppercase tracking-wider text-white/70 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  >
                    Nanti Saja
                  </button>
                )}
                <button
                  id="tutorial-turnin-button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    onTurnIn(task);
                  }}
                  className="px-4 py-1.5 rounded bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Sparkles size={13} />
                  <span>Kumpulkan Sekarang</span>
                </button>
              </div>
            </div>

            {/* Auto-Dismiss Progress Bar (hidden in tutorial mode) */}
            {!isTutorialMode && (
              <div className="flex flex-col gap-1 relative z-10 pt-1 mt-0.5">
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-75 ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                  <span>Otomatis ditutup dalam beberapa detik</span>
                  <span>Tekan Esc / Nanti Saja untuk menutup</span>
                </div>
              </div>
            )}
          </GlassPanel>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
