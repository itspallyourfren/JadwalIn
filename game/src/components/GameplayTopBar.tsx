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

export interface GameplayTopBarProps {
  run: ActiveRunState;
  targetTask: TaskRunState | undefined;
  chapter: number;
  mentalBurden: number;
  isTutorialMode?: boolean;
  previewDeltas?: { energy?: number; joy?: number; stress?: number };
  onSelectTaskId: (taskId: TaskId) => void;
  onOpenSidebar: () => void;
  onOpenPause: () => void;
  onTurnInClick?: (task: TaskRunState) => void;
}

const GameplayTopBarComponent: React.FC<GameplayTopBarProps> = ({
  run,
  targetTask: _targetTask,
  chapter,
  mentalBurden,
  isTutorialMode = false,
  previewDeltas,
  onSelectTaskId,
  onOpenSidebar,
  onOpenPause: _onOpenPause,
  onTurnInClick,
}) => {
  const [showCharModal, setShowCharModal] = useState(false);
  const charAsset = getCharacterAsset(run.characterId);
  const charData = (karakterJson as CharacterData[]).find((c) => c.id === run.characterId);

  React.useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<boolean>).detail;
      setShowCharModal(Boolean(detail));
    };
    window.addEventListener('jadwalin:tutorial-char-modal', handler);
    return () => window.removeEventListener('jadwalin:tutorial-char-modal', handler);
  }, []);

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

  const isCriticalDanger = (run.stats.stress >= 10 && run.burnoutStreak >= 2) || (run.stats.joy === 0 && run.apathyStreak >= 3);

  return (
    <div className="relative z-30 w-full mb-2 flex flex-col gap-2 pointer-events-none">
      {/* 1. Floating Asymmetric RPG HUD: Left Character Crest & Right Vitality Cluster */}
      <div className="flex items-center justify-between w-full">
        {/* Kluster Kiri: Character Crest */}
        <div className="pointer-events-auto">
          <GlassPanel
            shape="cutTR"
            tone="glass-strong"
            className="h-18"
            innerClassName="px-5 py-2.5 flex items-center gap-4"
          >
            {/* Avatar & Nama Karakter */}
            <div id="tutorial-char-crest" className="flex items-center gap-4">
              <div className="relative group cursor-pointer" onClick={() => setShowCharModal(true)}>
                <div className="w-13 h-13 rounded-xl overflow-hidden border-2 border-[var(--color-coffee-roast)] shadow-xs group-hover:border-[var(--color-accent-amber)] transition-colors">
                  <img
                    src={charAsset.avatar}
                    alt={charAsset.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border border-[var(--color-coffee-dark)] flex items-center justify-center text-xs font-bold text-white shadow-xs"
                  style={{ backgroundColor: charAsset.themeColor }}
                >
                  ★
                </span>
                {isCriticalDanger && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 border border-white text-white font-black text-xs flex items-center justify-center animate-bounce z-10 shadow-sm">
                    !
                  </span>
                )}
              </div>

              {/* Nama & Fakultas */}
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-lg text-[var(--color-ink)] leading-none">
                    {charAsset.name}
                  </h3>
                  <button
                    onClick={() => {
                      soundManager.playSfx('click');
                      setShowCharModal(true);
                    }}
                    className="p-1 rounded hover:bg-[var(--color-paper-card)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                    title="Detail Karakter & Trait"
                  >
                    <Info size={16} />
                  </button>
                </div>
                <p className="text-sm text-[var(--color-ink-muted)] font-black tracking-wide mt-1.5 leading-none">
                  {charData?.major ?? 'Mahasiswa'} · <span className="text-[var(--color-leather-cedar)] font-black">Chapter {chapter}</span>
                </p>
              </div>
            </div>

            {/* Mini Condition Tray */}
            <div id="tutorial-condition-tray" className="ml-3 pl-3.5 border-l border-[var(--color-coffee-roast)]/20">
              <ConditionTray
                conditions={run.activeConditions}
                characterId={run.characterId}
                mentalBurden={mentalBurden}
                stress={run.stats.stress}
                burnoutStreak={run.burnoutStreak}
                joy={run.stats.joy}
                apathyStreak={run.apathyStreak}
              />
            </div>
          </GlassPanel>
        </div>

        {/* Kluster Kanan: Vitality Gauges */}
        <div id="tutorial-vitals" className="pointer-events-auto">
          <GlassPanel
            shape="cutBL"
            tone="glass-strong"
            className="min-h-18 h-auto"
            innerClassName="px-5 py-2 flex items-center gap-3.5"
          >
            <div id="tutorial-stat-energy" className="w-36">
              <StatGauge
                label="Energi"
                value={run.stats.energy}
                type="energy"
                delta={previewDeltas?.energy}
              />
            </div>
            <div id="tutorial-stat-joy" className="w-36">
              <StatGauge
                label="Joy"
                value={run.stats.joy}
                type="joy"
                delta={previewDeltas?.joy}
                dangerBadge={run.stats.joy === 0 ? `⚠️ HILANG SEMANGAT: [Babak ${Math.min(run.apathyStreak + 1, 4)}/4]` : undefined}
              />
            </div>
            <div id="tutorial-stat-stress" className="w-36">
              <StatGauge
                label="Stres"
                value={run.stats.stress}
                type="stress"
                delta={previewDeltas?.stress}
                dangerBadge={run.stats.stress >= 10 ? `🔥 HAMPIR TUMBANG: [Babak ${Math.min(run.burnoutStreak + 1, 3)}/3]` : undefined}
              />
            </div>
            <div id="tutorial-stat-burden" className="w-36">
              <StatGauge label="Beban" value={mentalBurden} max={6} type="burden" />
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* 2. Desk Pinned Tasks Quick-Dock: 3 Sleek Angle Cards + Dossier Launcher */}
      <div id="tutorial-active-tasks" className="flex items-center justify-between gap-3.5 w-full pointer-events-auto">
        <div id="tutorial-pin-slots" className="grid grid-cols-3 gap-3.5 flex-1">
          {pinnedTasks.map((task, slotIndex) => {
            if (!task) {
              return (
                <motion.button
                  key={`empty-slot-${slotIndex}`}
                  id={`tutorial-empty-pin-slot-${slotIndex}`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundManager.playSfx('click');
                    onOpenSidebar();
                  }}
                  className="h-[128px] rounded-xl border-2 border-dashed border-[var(--color-coffee-roast)]/40 bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] hover:border-[var(--color-coffee-roast)] flex flex-col items-center justify-center gap-2 transition-all cursor-pointer group select-none flat-sheen"
                  title="Klik untuk memilih tugas yang ingin disematkan"
                >
                  <Pin size={22} className="text-[var(--color-coffee-roast)] group-hover:text-[var(--color-accent-amber)] transition-colors" />
                  <span className="text-sm font-black tracking-wider text-[var(--color-ink)] uppercase">
                    + AMBIL TUGAS [{slotIndex + 1}]
                  </span>
                  <span className="text-xs font-bold text-[var(--color-ink-muted)]">
                    PILIH DARI LACI TUGAS <span className="keyboard-shortcut-badge">[TAB]</span>
                  </span>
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
            const isTA = task.scale === 'Tugas Akhir';
            const isClutch = isTA && !isCelyn && task.progress >= 85 && task.progress < task.targetProgress;
            const isReady = task.progress >= task.targetProgress || isClutch;
            const maxProgCap = isCelyn ? 1.2 : 1.0;
            const progressPercent = Math.min(
              100 * maxProgCap,
              Math.round((task.progress / task.targetProgress) * 100)
            );

            return (
              <motion.div
                key={task.id}
                id={`tutorial-task-card-${task.id}`}
                whileHover={{ scale: isSelected ? 1.02 : 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundManager.playSfx('card');
                  onSelectTaskId(task.id);
                }}
                className={`h-[128px] rounded-xl p-3.5 flex flex-col justify-between transition-all duration-150 select-none flat-sheen cursor-pointer relative overflow-hidden group ${
                  isSelected
                    ? 'bg-[var(--color-paper-white)] border-2 border-[var(--color-accent-amber)] shadow-md'
                    : isReady
                    ? 'bg-emerald-50 border-2 border-emerald-600'
                    : task.scale === 'Tugas Akhir'
                    ? 'bg-[var(--color-paper-warm)] border-2 border-[var(--color-accent-amber)]/60'
                    : 'bg-[var(--color-paper-cream)] border-1.5 border-[var(--color-coffee-roast)]/40 hover:border-[var(--color-coffee-roast)]'
                }`}
              >
                {/* Active Indicator Top Strip */}
                {isSelected && (
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-[var(--color-accent-amber)]" />
                )}

                {/* Top Row: Scale Tag, Active Marker, Direct Unpin & Countdown */}
                <div className="flex items-center justify-between gap-1 leading-none">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`text-xs font-black uppercase tracking-wider ${
                        task.scale === 'Tugas Akhir' ? 'text-[var(--color-accent-orange)]' : isReady ? 'text-emerald-700' : 'text-[var(--color-leather-cedar)]'
                      }`}
                    >
                      {task.scale === 'Tugas Akhir' ? '★ SKRIPSI' : `◆ ${task.scale.toUpperCase()}`}
                    </span>
                    {isSelected && (
                      <span className="px-2 py-0.5 rounded bg-[var(--color-accent-amber)] text-[var(--color-coffee-dark)] text-xs font-black uppercase flex items-center gap-1 shadow-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#3D2614] animate-pulse" />
                        TARGET AKTIF
                      </span>
                    )}
                    {isReady && !isSelected && (
                      <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-black uppercase">
                        {isClutch ? 'KUMPUL DARURAT (85%)' : 'SELESAI'}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isReady && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          soundManager.playSfx('click');
                          onTurnInClick?.(task);
                        }}
                        className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                        title={isClutch ? '85% Kumpul Darurat: Kumpulkan Skripsi sekarang' : 'Kumpulkan tugas ini sekarang'}
                      >
                        <Sparkles size={13} />
                        <span>KUMPULKAN</span>
                      </button>
                    )}
                    {!isTutorialMode && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          soundManager.playSfx('click');
                          useGameStore.getState().unpinTask(task.id);
                        }}
                        className="w-11 h-11 -m-2 flex items-center justify-center text-[var(--color-ink-muted)] hover:text-rose-600 hover:bg-rose-50/50 rounded cursor-pointer transition-colors"
                        title="Lepas sematan tugas ini dari HUD meja belajar"
                      >
                        <X size={15} className="stroke-[2.5]" />
                      </button>
                    )}
                    {(() => {
                      const rem = getTaskEffectiveRemainingBabak(task, run.cycle, run.phase);
                      if (rem <= 2) {
                        return (
                          <span className="px-1.5 py-0.5 bg-rose-100 text-rose-700 border border-rose-300 rounded text-xs font-black shrink-0">
                            ⏱ {rem} babak
                          </span>
                        );
                      }
                      if (rem <= 4) {
                        return (
                          <span className="px-1.5 py-0.5 bg-amber-100 text-amber-800 border border-amber-300 rounded text-xs font-black shrink-0">
                            ⏱ {rem} babak
                          </span>
                        );
                      }
                      return (
                        <span className="text-xs font-extrabold text-[var(--color-ink-muted)] shrink-0">
                          ⏱ {rem} babak
                        </span>
                      );
                    })()}
                  </div>
                </div>

                {/* Mid: Task Name */}
                <h4
                  className="font-black text-base text-[var(--color-ink)] truncate leading-snug my-1"
                  title={task.name}
                >
                  {task.name}
                </h4>

                {/* Dual Objectives (Atas-Bawah): 1. Pemahaman Matkul, 2. Progres Tugas */}
                <div className="space-y-1.5">
                  {/* Row 1 (Atas): Pemahaman Matkul */}
                  <div className="space-y-0.5">
                    <div className="flex justify-between items-center text-xs font-bold leading-none">
                      <span className="text-[var(--color-ink-muted)] truncate max-w-[220px]">
                        Paham {task.course}:
                      </span>
                      <span className={isUnderstandingMet ? 'text-emerald-700 font-black' : 'text-[var(--color-ink)] font-extrabold'}>
                        {currentUnderstanding}/{task.targetUnderstanding} pt ({understandingPercent}%) {isUnderstandingMet && '✓'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--color-paper-card)] border border-[var(--color-coffee-roast)]/20 rounded overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isUnderstandingMet ? 'bg-emerald-600' : 'bg-blue-600'
                        }`}
                        style={{ width: `${understandingPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Row 2 (Bawah): Progres Pengerjaan */}
                  <div className="space-y-0.5">
                    <div className="flex justify-between items-center text-xs font-bold leading-none">
                      <span className="text-[var(--color-ink-muted)]">
                        Progres Tugas:
                      </span>
                      <span className={progressPercent >= 100 ? 'text-emerald-700 font-black' : task.scale === 'Tugas Akhir' ? 'text-[var(--color-accent-orange)] font-black' : 'text-[var(--color-ink)] font-extrabold'}>
                        {task.progress}/{task.targetProgress} ({progressPercent}%) {progressPercent >= 100 && '✓'}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-[var(--color-paper-card)] border border-[var(--color-coffee-roast)]/20 rounded overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          progressPercent >= 100
                            ? 'bg-emerald-600'
                            : task.scale === 'Tugas Akhir'
                            ? 'bg-[var(--color-accent-amber)]'
                            : 'bg-[var(--color-leather-cedar)]'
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
          id="tutorial-dossier-launcher"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            soundManager.playSfx('click');
            onOpenSidebar();
          }}
          className="shrink-0 w-28 h-[128px] rounded-xl bg-[var(--color-paper-cream)] border-2 border-[var(--color-coffee-roast)] hover:bg-[var(--color-paper-warm)] flex flex-col items-center justify-center gap-1.5 transition-colors cursor-pointer select-none group flat-sheen"
          title="Buka Laci Tugas & Lembar Akademik (Shortcut: TAB)"
        >
          <ListChecks size={24} className="text-[var(--color-coffee-roast)] group-hover:text-[var(--color-accent-amber)] transition-colors" />
          <span className="text-xs font-black tracking-wider text-[var(--color-ink)] leading-tight">
            LACI TUGAS
          </span>
        </motion.button>
      </div>

      {/* Character Profile Modal Pop-up (Flat School Dossier) */}
      {showCharModal && (
        <div className="pointer-events-auto">
          <ModalBackdrop zIndex="z-50" onClose={() => setShowCharModal(false)}>
            <div id="tutorial-char-modal-card" className="w-[720px] max-w-[95vw] rounded-2xl bg-[var(--color-paper-cream)] border-2 border-[var(--color-coffee-roast)] p-8 space-y-5 select-none text-left">
              <div className="flex items-center justify-between border-b border-[var(--color-coffee-roast)]/20 pb-4">
                <div className="flex items-center gap-3.5">
                  <img
                    src={charAsset.avatar}
                    alt={charAsset.name}
                    className="w-16 h-16 rounded-xl border-2 border-[var(--color-coffee-roast)] object-cover shadow-xs"
                  />
                  <div>
                    <h3 className="font-black text-2xl text-[var(--color-ink)]">
                      {charAsset.name} ({charData?.mbti})
                    </h3>
                    <p className="text-sm text-[var(--color-leather-cedar)] font-black mt-0.5">
                      {charData?.faculty} — {charData?.major}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowCharModal(false)}
                  className="p-2 rounded hover:bg-[var(--color-paper-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-4 bg-[var(--color-paper-card)] rounded-xl text-sm text-[var(--color-ink)] leading-relaxed border border-[var(--color-coffee-roast)]/20 font-medium">
                {charData?.description}
              </div>

              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300">
                  <span className="font-black text-emerald-800 flex items-center gap-1.5">
                    <Sparkles size={16} /> Trait Positif:
                  </span>
                  <p className="text-[var(--color-ink)] mt-1 font-medium">{charData?.positiveTrait}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-300">
                  <span className="font-black text-rose-800">Trait Negatif:</span>
                  <p className="text-[var(--color-ink)] mt-1 font-medium">{charData?.negativeTrait}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300">
                  <span className="font-black text-amber-800">
                    Kemunculan Skripsi (Tugas Akhir):
                  </span>
                  <p className="text-[var(--color-ink)] mt-1 font-medium">{charData?.finalProjectSpawn}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-[var(--color-coffee-roast)]/20 flex justify-end">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowCharModal(false)}
                  className="px-6 py-2.5 rounded-xl bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-[var(--color-paper-cream)] font-black text-sm cursor-pointer transition-colors flat-sheen"
                >
                  Tutup
                </motion.button>
              </div>
            </div>
          </ModalBackdrop>
        </div>
      )}
    </div>
  );
};

export const GameplayTopBar = React.memo(GameplayTopBarComponent);
