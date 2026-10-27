import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Sparkles, X, Clock, BookOpen } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import type { TaskRunState } from '../data/types';

interface TaskReadyPopupProps {
  task: TaskRunState | null;
  isCelyn?: boolean;
  isTutorialMode?: boolean;
  onClose: () => void;
  onTurnIn: (task: TaskRunState) => void;
}

export const TaskReadyPopup: React.FC<TaskReadyPopupProps> = ({
  task,
  isCelyn = false,
  isTutorialMode = false,
  onClose,
  onTurnIn,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(6);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!task) return;
    soundManager.playSfx('success');
    setSecondsLeft(6);

    // In tutorial mode, avoid auto-dismissing so player has time to learn
    if (isTutorialMode) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onCloseRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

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
      className={`fixed top-8 right-8 ${
        isTutorialMode ? 'z-[50000]' : 'z-[110]'
      } w-full max-w-xl px-2 pointer-events-none select-none`}
    >
      <AnimatePresence>
        <motion.div
          key={task.id}
          initial={{ opacity: 0, x: 24, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 16, scale: 0.98 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="pointer-events-auto"
        >
          <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl shadow-xl overflow-hidden p-6 flex flex-col gap-3.5 relative select-none">
            {/* Top Row: Icon, Badges, Title & Close Button */}
            <div className="flex items-center justify-between gap-4 relative z-10">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#2D5A27] relative shrink-0">
                  <div className="absolute -top-1.5 -right-1.5">
                    <Sparkles size={14} className="text-[#B45309]" />
                  </div>
                  <CheckCircle2 size={22} />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#2D5A27] bg-[#E8F5E9] px-2.5 py-0.5 rounded border border-[#C8E6C9]">
                      TUGAS SIAP DIKUMPULKAN
                    </span>
                    <span className="text-xs text-[#5C3D24] font-extrabold">
                      {isClutch ? '★ Aturan 85% (Kumpul Nekat)' : '✓ Target Selesai'}
                    </span>
                  </div>
                  <h3 className="text-xl font-black text-[#3D2614] tracking-wide mt-0.5 leading-snug">
                    {task.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                {!isTutorialMode && (
                  <span
                    className="px-2.5 py-1 rounded-md bg-[#EADBCE] border border-[#CBB59D] text-xs font-bold text-[#5C3D24] tracking-wider"
                    title="Waktu hitung mundur otomatis menutup"
                  >
                    {secondsLeft}s
                  </span>
                )}
                {!isTutorialMode && (
                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#5C3D24] flex items-center justify-center cursor-pointer transition-colors"
                    title="Tutup notifikasi (Esc)"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Meta Row: Course, Scale, Progress */}
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#F4EBE1] border border-[#D4C3A3] text-sm relative z-10">
              <div className="flex items-center gap-2.5">
                <BookOpen size={16} className="text-[#5C3D24]" />
                <span className="text-[#3D2614] font-extrabold text-sm">{task.course}</span>
                <span className="text-[#8C6D52]">·</span>
                <span className="text-[#8C6D52] font-bold text-xs">Skala {task.scale}</span>
              </div>
              <div className="flex items-center gap-2 font-black text-[#2D5A27] text-sm">
                <Clock size={16} />
                <span>
                  Progres: {task.progress}/{task.targetProgress} ({percent}%)
                </span>
              </div>
            </div>

            {/* Actions Bar */}
            <div className="flex items-center justify-between gap-3 pt-1 relative z-10">
              <span className="text-xs text-[#5C3D24] font-medium leading-relaxed">
                Bisa dikumpulkan sekarang atau nanti lewat Laci Tugas / Meja Belajar.
              </span>

              <div className="flex items-center gap-2.5 shrink-0">
                {!isTutorialMode && (
                  <button
                    onClick={onClose}
                    className="px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider text-[#5C3D24] hover:text-[#3D2614] bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] transition-colors cursor-pointer relative overflow-hidden flat-sheen"
                  >
                    Nanti Dulu
                  </button>
                )}
                <button
                  id="tutorial-turnin-button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    onTurnIn(task);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#2D5A27] hover:bg-[#23471F] text-[#FAF6EE] font-black text-xs uppercase tracking-wider shadow-sm flex items-center gap-1.5 transition-transform hover:scale-105 active:scale-95 cursor-pointer relative overflow-hidden flat-sheen"
                >
                  <Sparkles size={15} />
                  <span>Kumpulkan Sekarang!</span>
                </button>
              </div>
            </div>

            {/* Auto-Dismiss Notice Footer */}
            {!isTutorialMode && (
              <div className="flex items-center justify-between text-xs text-[#8C6D52] font-medium pt-2 border-t border-[#D4C3A3] relative z-10">
                <span>Otomatis tersimpan di daftar tugas aktif</span>
                <span className="flex items-center gap-1.5">
                  <span>Menutup dalam</span>
                  <strong className="text-[#3D2614] font-bold">{secondsLeft}s</strong>
                  <span className="opacity-70">· Esc untuk tutup</span>
                </span>
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
