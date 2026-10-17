// src/components/GameplayTopBar.tsx - Floating Asymmetric RPG HUD & 3 Pinned Quick-Dock
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, ListChecks, X, Sparkles, Pin } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ConditionTray } from './ConditionTray';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { StatGauge } from './StatGauge';
import { getCharacterAsset } from '../data/assetMap';
import karakterJson from '../data/karakter.json';
import type { ActiveRunState, CharacterData, TaskId, TaskRunState } from '../data/types';
import { getTaskEffectiveRemainingBabak } from '../engine/formula';
import { useGameStore } from '../store/useGameStore';

interface GameplayTopBarProps {
  run: ActiveRunState;
  targetTask: TaskRunState | undefined;
  chapter: number;
  mentalBurden: number;
  isTutorialMode?: boolean;
  onSelectTaskId: (taskId: TaskId) => void;
  onOpenSidebar: () => void;
  onOpenPause: () => void;
  onTurnInClick?: (task: TaskRunState) => void;
}

export const GameplayTopBar: React.FC<GameplayTopBarProps> = ({
  run,
  targetTask: _targetTask,
  chapter,
  mentalBurden,
  isTutorialMode = false,
  onSelectTaskId,
  onOpenSidebar,
  onOpenPause: _onOpenPause,
  onTurnInClick,
}) => {
  const [showCharModal, setShowCharModal] = useState(false);
  const charAsset = getCharacterAsset(run.characterId);
  const charData = (karakterJson as CharacterData[]).find((c) => c.id === run.characterId);

  const readyTasks = run.activeTasks.filter((t) => {
    if (t.status !== 'ACTIVE') return false;
    const isTA = t.scale === 'Tugas Akhir';
    const isClutch = isTA && run.characterId !== 'CHR-03' && t.progress >= 85;
    return t.progress >= t.targetProgress || isClutch;
  });

  // Derive 3 pinned tasks strictly based on player selection (empty slots remain empty)
  const pinnedTaskIds = (run.pinnedTaskIds ?? []).filter((id) => {
    const t = run.activeTasks.find((task) => task.id === id);
    return t && t.status !== 'DROPPED' && t.status !== 'EXPIRED';
  });
  const pinnedTasks: (TaskRunState | null)[] = [0, 1, 2].map((slotIdx) => {
    const id = pinnedTaskIds[slotIdx];
    if (!id) return null;
    return run.activeTasks.find((t) => t.id === id) ?? null;
  });

  return (
    <div className="relative z-30 w-full mb-2 flex flex-col gap-2 pointer-events-none">
      {/* 1. Floating Asymmetric RPG HUD: Left Character Crest & Right Vitality Cluster */}
      <div className="flex items-center justify-between w-full">
        {/* Kluster Kiri: Character Crest */}
        <div className="pointer-events-auto">
          <GlassPanel
            shape="cutTR"
            tone="glass-strong"
            className="h-14"
            innerClassName="px-4 py-2 flex items-center gap-3.5"
          >
            {/* Avatar Heksagonal Tajam */}
            <div className="relative group cursor-pointer" onClick={() => setShowCharModal(true)}>
              <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-sky-400/60 shadow-md group-hover:border-amber-400 transition-colors">
                <img
                  src={charAsset.avatar}
                  alt={charAsset.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-black flex items-center justify-center text-[9px] font-bold text-white shadow"
                style={{ backgroundColor: charAsset.themeColor }}
              >
                ★
              </span>
            </div>

            {/* Nama & Fakultas */}
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-1.5">
                <h3 className="font-black text-sm text-[var(--color-ink)] leading-none">
                  {charAsset.name}
                </h3>
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowCharModal(true);
                  }}
                  className="p-0.5 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-sky-300 transition-colors cursor-pointer"
                  title="Detail Karakter & Trait"
                >
                  <Info size={13} />
                </button>
              </div>
              <p className="text-[11px] text-sky-200/90 font-extrabold tracking-wide mt-1 leading-none">
                {charData?.major ?? 'Mahasiswa'} · <span className="text-amber-300">Chapter {chapter}</span>
              </p>
            </div>

            {/* Mini Condition Tray */}
            <div className="ml-2 pl-3 border-l border-white/10">
              <ConditionTray
                conditions={run.activeConditions}
                characterId={run.characterId}
                mentalBurden={mentalBurden}
              />
            </div>
          </GlassPanel>
        </div>

        {/* Kluster Kanan: Vitality Gauges */}
        <div id="tutorial-vitals" className="pointer-events-auto">
          <GlassPanel
            shape="cutBL"
            tone="glass-strong"
            className="h-14"
            innerClassName="px-4 py-1.5 flex items-center gap-3"
          >
            <div className="w-28">
              <StatGauge label="Energi" value={run.stats.energy} type="energy" />
            </div>
            <div className="w-28">
              <StatGauge label="Joy" value={run.stats.joy} type="joy" />
            </div>
            <div className="w-28">
              <StatGauge label="Stres" value={run.stats.stress} type="stress" />
            </div>
            <div className="w-28">
              <StatGauge label="Beban" value={mentalBurden} max={6} type="burden" />
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* 2. Desk Pinned Tasks Quick-Dock: 3 Sleek Angle Cards + Dossier Launcher */}
      <div id="tutorial-active-tasks" className="flex items-center justify-between gap-3 w-full pointer-events-auto">
        <div className="grid grid-cols-3 gap-3 flex-1">
          {pinnedTasks.map((task, slotIndex) => {
            if (!task) {
              return (
                <motion.button
                  key={`empty-slot-${slotIndex}`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundManager.playSfx('click');
                    onOpenSidebar();
                  }}
                  className="h-[88px] rounded-none border border-dashed border-sky-400/40 bg-[#061638]/70 hover:bg-[#061638]/95 hover:border-amber-400/70 flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group select-none"
                  title="Klik untuk memilih tugas yang ingin disematkan"
                >
                  <Pin size={16} className="text-sky-300 group-hover:text-amber-400 transition-colors" />
                  <span className="text-[11px] font-black tracking-wider text-sky-200 group-hover:text-white uppercase">
                    + PIN TUGAS [{slotIndex + 1}]
                  </span>
                  <span className="text-[11px] font-bold text-sky-300/80">PILIH DARI DOSSIER [TAB]</span>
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
            const maxProgCap = isCelyn ? 1.2 : 1.0;
            const progressPercent = Math.min(
              100 * maxProgCap,
              Math.round((task.progress / task.targetProgress) * 100)
            );

            return (
              <motion.div
                key={task.id}
                whileHover={{ scale: isSelected ? 1.02 : 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (isTutorialMode) return;
                  soundManager.playSfx('card');
                  onSelectTaskId(task.id);
                }}
                className={`h-[88px] rounded-none p-2.5 flex flex-col justify-between transition-all duration-200 select-none ${
                  isTutorialMode ? 'cursor-default' : 'cursor-pointer'
                } relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[#0e2554]/95 border-2 border-amber-400 shadow-[0_0_20px_rgba(251,191,36,0.35)]'
                    : task.scale === 'Tugas Akhir'
                    ? 'bg-[#0d1a38]/90 border border-amber-400/40 hover:border-amber-400/80 shadow-md'
                    : 'bg-[#081530]/90 border border-sky-400/35 hover:border-sky-400/70 shadow-md'
                }`}
              >
                {/* Active Indicator Strip */}
                {isSelected && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500" />
                )}

                {/* Top Row: Scale Tag, Active Marker, Direct Unpin & Countdown */}
                <div className="flex items-center justify-between gap-1 leading-none">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      className={`text-[11px] font-black uppercase tracking-wider ${
                        task.scale === 'Tugas Akhir' ? 'text-amber-400' : 'text-sky-300'
                      }`}
                    >
                      {task.scale === 'Tugas Akhir' ? '★ SKRIPSI' : `◆ ${task.scale.toUpperCase()}`}
                    </span>
                    {isSelected && (
                      <span className="px-1.5 py-0.5 rounded-none bg-amber-400 text-slate-950 text-[11px] font-black uppercase">
                        AKTIF
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {!isTutorialMode && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          soundManager.playSfx('click');
                          useGameStore.getState().unpinTask(task.id);
                        }}
                        className="p-0.5 text-slate-400/80 hover:text-rose-300 hover:bg-rose-500/30 rounded-none cursor-pointer transition-colors"
                        title="Lepas sematan tugas ini dari HUD meja belajar"
                      >
                        <X size={12} className="stroke-[2.5]" />
                      </button>
                    )}
                    {(() => {
                      const rem = getTaskEffectiveRemainingBabak(task, run.cycle, run.phase);
                      if (rem <= 2) {
                        return (
                          <span className="px-1.5 py-0.5 bg-rose-500/40 text-rose-200 border border-rose-400 text-[11px] font-black animate-pulse shrink-0">
                            ⏱ {rem} babak (KRITIS)
                          </span>
                        );
                      }
                      if (rem <= 4) {
                        return (
                          <span className="px-1.5 py-0.5 bg-amber-500/30 text-amber-200 border border-amber-400 text-[11px] font-black shrink-0">
                            ⏱ {rem} babak (SEGERA)
                          </span>
                        );
                      }
                      return (
                        <span className="text-[11px] font-extrabold text-sky-200/80 shrink-0">
                          ⏱ {rem} babak
                        </span>
                      );
                    })()}
                  </div>
                </div>

                {/* Mid: Task Name */}
                <h4
                  className="font-black text-xs text-white truncate leading-tight mt-0.5"
                  title={task.name}
                >
                  {task.name}
                </h4>

                {/* Dual Objectives (Atas-Bawah): 1. Pemahaman Matkul, 2. Progres Tugas */}
                <div className="space-y-1 mt-0.5">
                  {/* Row 1 (Atas): Pemahaman Matkul */}
                  <div className="space-y-0.5">
                    <div className="flex justify-between items-center text-[11px] font-bold leading-none">
                      <span className="text-sky-200/80 truncate max-w-[130px]">
                        Paham {task.course}:
                      </span>
                      <span className={isUnderstandingMet ? 'text-emerald-300 font-black' : 'text-sky-300 font-extrabold'}>
                        {currentUnderstanding}/{task.targetUnderstanding} pt ({understandingPercent}%) {isUnderstandingMet && '✓'}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-black/60 rounded-none overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isUnderstandingMet ? 'bg-emerald-400' : 'bg-sky-400'
                        }`}
                        style={{ width: `${understandingPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Row 2 (Bawah): Progres Pengerjaan */}
                  <div className="space-y-0.5">
                    <div className="flex justify-between items-center text-[11px] font-bold leading-none">
                      <span className="text-amber-200/80">
                        Progres Tugas:
                      </span>
                      <span className={progressPercent >= 100 ? 'text-emerald-300 font-black' : task.scale === 'Tugas Akhir' ? 'text-amber-300 font-black' : 'text-white font-extrabold'}>
                        {task.progress}/{task.targetProgress} ({progressPercent}%) {progressPercent >= 100 && '✓'}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-black/60 rounded-none overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          progressPercent >= 100
                            ? 'bg-emerald-400'
                            : task.scale === 'Tugas Akhir'
                            ? 'bg-amber-400'
                            : 'bg-gradient-to-r from-sky-400 to-amber-400'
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

        {/* Far Right: Academic Dossier Quick Launcher */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            soundManager.playSfx('click');
            onOpenSidebar();
          }}
          className="shrink-0 w-24 h-[88px] rounded-none bg-[#081530]/90 border border-sky-400/40 hover:border-amber-400/80 shadow-lg flex flex-col items-center justify-center gap-1 transition-all cursor-pointer select-none group"
          title="Buka Academic Dossier Lengkap (Shortcut: TAB)"
        >
          <ListChecks size={20} className="text-amber-400 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-black tracking-wider text-white leading-tight">
            DOSSIER
          </span>
          <span className="text-[11px] font-black text-sky-300 px-1.5 py-0.5 bg-sky-950/90 rounded-none border border-sky-400/40">
            [TAB]
          </span>
        </motion.button>
      </div>

      {/* 3. Notification Banner: Tugas Siap Dikumpulkan */}
      {readyTasks.length > 0 && (
        <div className="w-full flex items-center justify-between px-4 py-2 bg-gradient-to-r from-emerald-950/95 via-[#06241d]/95 to-emerald-950/95 border-2 border-emerald-400/80 shadow-[0_0_25px_rgba(52,211,153,0.3)] pointer-events-auto select-none mt-1">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-emerald-500/25 border border-emerald-400 flex items-center justify-center text-emerald-300 animate-pulse shrink-0">
              <Sparkles size={13} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-white tracking-wide flex items-center gap-2">
                <span>TUGAS SIAP DIKUMPULKAN:</span>
                <span className="text-emerald-300">{readyTasks[0].name}</span>
                <span className="text-[11px] text-white/80">
                  ({readyTasks[0].progress}/{readyTasks[0].targetProgress})
                </span>
                {readyTasks.length > 1 && (
                  <span className="text-[11px] px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 rounded">
                    +{readyTasks.length - 1} lainnya
                  </span>
                )}
              </span>
              <span className="text-[11px] text-emerald-200/90 font-bold">
                Klik kumpulkan untuk menyerahkan tugas ke dosen dan mengunci nilai progres.
              </span>
            </div>
          </div>

          <button
            id="tutorial-turnin-button"
            onClick={() => {
              soundManager.playSfx('click');
              onTurnInClick?.(readyTasks[0]);
            }}
            className="px-4 py-1.5 bg-gradient-to-r from-emerald-400 to-teal-300 hover:from-emerald-300 hover:to-teal-200 text-slate-950 font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-1.5 shrink-0"
          >
            <Sparkles size={13} />
            <span>Kumpulkan Sekarang</span>
          </button>
        </div>
      )}

      {/* Character Profile Modal Pop-up (ModalBackdrop tanpa blur) */}
      {showCharModal && (
        <div className="pointer-events-auto">
          <ModalBackdrop zIndex="z-50" onClose={() => setShowCharModal(false)}>
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className="w-[560px]"
            innerClassName="p-6 space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-3">
              <div className="flex items-center gap-3">
                <img
                  src={charAsset.avatar}
                  alt={charAsset.name}
                  className="w-12 h-12 rounded-full border border-white/20"
                />
                <div>
                  <h3 className="font-black text-lg text-[var(--color-ink)]">
                    {charAsset.name} ({charData?.mbti})
                  </h3>
                  <p className="text-xs text-[var(--color-blue-sky)] font-bold">
                    {charData?.faculty} — {charData?.major}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCharModal(false)}
                className="p-1 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-3 bg-white/5 rounded-lg text-xs text-[var(--color-ink)] leading-relaxed border border-white/10">
              {charData?.description}
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg bg-[var(--color-understanding)]/15 border border-[var(--color-understanding)]/30">
                <span className="font-bold text-[var(--color-understanding)] flex items-center gap-1">
                  <Sparkles size={12} /> Trait Positif:
                </span>
                <p className="text-[var(--color-ink)] mt-0.5">{charData?.positiveTrait}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--color-stress)]/15 border border-[var(--color-stress)]/30">
                <span className="font-bold text-[var(--color-stress)]">Trait Negatif:</span>
                <p className="text-[var(--color-ink)] mt-0.5">{charData?.negativeTrait}</p>
              </div>
              <div className="p-2.5 rounded-lg bg-[var(--color-accent-amber)]/15 border border-[var(--color-accent-amber)]/30">
                <span className="font-bold text-[var(--color-accent-amber)]">
                  Kemunculan Skripsi (Tugas Akhir):
                </span>
                <p className="text-[var(--color-ink)] mt-0.5">{charData?.finalProjectSpawn}</p>
              </div>
            </div>

            <div className="pt-2 border-t border-[var(--color-glass-edge-soft)] flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowCharModal(false)}
                className="cursor-pointer"
              >
                <GlassPanel
                  shape="cutTR"
                  tone="glass-accent"
                  className="w-24 h-9"
                  innerClassName="flex items-center justify-center font-bold text-xs text-[var(--color-blue-abyss)]"
                >
                  Tutup
                </GlassPanel>
              </motion.button>
            </div>
          </GlassPanel>
        </ModalBackdrop>
        </div>
      )}
    </div>
  );
};
