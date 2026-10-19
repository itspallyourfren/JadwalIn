// src/screens/AcademicSidebar.tsx - Unified Student Academic Dossier [TAB / M]
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Brain, GraduationCap, Award, BookOpen, Layers } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { drawerVariants } from '../components/motion';
import { TaskSidebarItem } from '../components/TaskSidebarItem';
import { TurnInModal } from '../components/TurnInModal';
import { MENTAL_BURDEN_THRESHOLD } from '../data/constants';
import jadwalKuliahJson from '../data/jadwal_kuliah.json';
import karakterJson from '../data/karakter.json';
import type { TaskId, TaskRunState, TaskScale } from '../data/types';
import { calcMentalBurden } from '../engine/formula';
import { getProjectedGrade } from '../engine/grade';
import { useGameStore } from '../store/useGameStore';

export interface AcademicSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTask: (taskId: TaskId) => void;
  selectedTaskId: TaskId | null;
}

const SCALE_WEIGHT: Record<TaskScale, number> = {
  'Tugas Akhir': 4,
  Besar: 3,
  Sedang: 2,
  Kecil: 1,
};

const GRADE_COLOR_MAP: Record<string, string> = {
  A: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50',
  'A-': 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50',
  'B+': 'bg-sky-500/20 text-sky-300 border-sky-400/50',
  B: 'bg-sky-500/20 text-sky-300 border-sky-400/50',
  'B-': 'bg-sky-500/20 text-sky-300 border-sky-400/50',
  'C+': 'bg-amber-500/20 text-amber-300 border-amber-400/50',
  C: 'bg-amber-500/20 text-amber-300 border-amber-400/50',
  'C-': 'bg-amber-500/20 text-amber-300 border-amber-400/50',
  D: 'bg-rose-500/20 text-rose-300 border-rose-400/50',
  E: 'bg-rose-950/40 text-rose-400 border-rose-500/50',
  L: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/50',
};

export const AcademicSidebar: React.FC<AcademicSidebarProps> = ({
  isOpen,
  onClose,
  onSelectTask,
  selectedTaskId,
}) => {
  const currentRun = useGameStore((s) => s.currentRun);
  const turnInTask = useGameStore((s) => s.turnInTask);
  const pinTask = useGameStore((s) => s.pinTask);
  const unpinTask = useGameStore((s) => s.unpinTask);

  const [filterScale, setFilterScale] = useState<TaskScale | 'ALL'>('ALL');
  const [turnInTarget, setTurnInTarget] = useState<TaskRunState | null>(null);

  const charInfo = useMemo(() => {
    if (!currentRun) return null;
    return (karakterJson as any[]).find((c) => c.id === currentRun.characterId) ?? null;
  }, [currentRun?.characterId]);

  // Specific courses for the active character
  const characterCourses = useMemo(() => {
    if (!currentRun) return [];
    const matched = (
      jadwalKuliahJson as {
        characterId: string;
        course: string;
        sks: number;
        sessionType?: string;
        totalActiveSessions?: number;
      }[]
    ).filter((j) => j.characterId === currentRun.characterId && j.course);
    const uniqueCourseNames = Array.from(new Set(matched.map((j) => j.course)));
    return uniqueCourseNames.map((courseName) => {
      const matchedCourse = matched.find((j) => j.course === courseName);
      const sks = matchedCourse?.sks ?? 3;
      const isPassive =
        matchedCourse?.totalActiveSessions === 0 ||
        Boolean(matchedCourse?.sessionType && matchedCourse.sessionType.includes('Story-Through'));
      const val = currentRun.courseUnderstanding[courseName] ?? 0;
      const tasksForCourse = currentRun.activeTasks.filter(
        (t) => t.course === courseName && t.status !== 'QUEUED'
      );
      return {
        name: courseName,
        sks,
        understanding: val,
        projectedGrade: getProjectedGrade(
          val,
          isPassive,
          tasksForCourse.length,
          tasksForCourse[0]?.targetUnderstanding
        ),
        taskCount: tasksForCourse.length,
        completedCount: tasksForCourse.filter((t) => t.status === 'COMPLETED').length,
      };
    });
  }, [currentRun?.characterId, currentRun?.courseUnderstanding, currentRun?.activeTasks]);

  if (!currentRun) return null;
  const mentalBurden = calcMentalBurden(currentRun.activeTasks);
  const isCelyn = currentRun.characterId === 'CHR-03';
  const pinnedIds = (currentRun.pinnedTaskIds ?? []).filter((id) =>
    currentRun.activeTasks.some((t) => t.id === id && t.status === 'ACTIVE')
  );

  const filteredTasks = currentRun.activeTasks.filter((t) => {
    if (t.status === 'QUEUED') return false;
    if (filterScale !== 'ALL' && t.scale !== filterScale) return false;
    return true;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.status === 'EXPIRED' && b.status !== 'EXPIRED') return 1;
    if (a.status !== 'EXPIRED' && b.status === 'EXPIRED') return -1;
    return (SCALE_WEIGHT[b.scale] ?? 0) - (SCALE_WEIGHT[a.scale] ?? 0);
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Zero-Blur Radial Vignette Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 pointer-events-auto"
            style={{
              background: 'radial-gradient(circle at 50% 50%, rgba(6, 22, 56, 0.82) 0%, rgba(2, 8, 22, 0.95) 100%)',
            }}
          />

          {/* Right Sliding Drawer */}
          <motion.div
            variants={drawerVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="absolute top-0 right-0 w-[760px] max-w-[95vw] h-full z-[100] p-4 select-none pointer-events-auto flex flex-col"
          >
            <GlassPanel
              shape="rect"
              tone="glass-strong"
              className="w-full h-full shadow-2xl flex-1 flex flex-col"
              innerClassName="p-6 flex flex-col h-full text-white overflow-hidden"
            >
              {/* 1. Header with Character Info & Close button */}
              <div className="flex items-center justify-between border-b border-white/15 pb-4 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-none bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                    <BookOpen size={22} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white leading-tight">
                      DOSSIER AKADEMIK MAHASISWA
                    </h3>
                    <span className="text-xs text-sky-300 font-extrabold tracking-wider">
                      {charInfo?.name ?? 'Mahasiswa'} · {charInfo?.faculty ?? 'Akademik'} ({charInfo?.major ?? 'Semester 1'})
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    onClose();
                  }}
                  className="p-2 rounded-none bg-white/10 hover:bg-rose-500/25 border border-white/20 hover:border-rose-400 text-white hover:text-rose-300 transition-colors cursor-pointer"
                  title="Tutup (Shortcut: Tab / M)"
                >
                  <X size={22} />
                </button>
              </div>

              {/* 2. Top Section: 2 Columns of Character Course Progress */}
              <div className="mt-4 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-black text-amber-300 uppercase tracking-wider flex items-center gap-2">
                    <GraduationCap size={18} />
                    <span>MATA KULIAH ({characterCourses.length}) · PROGRES PEMAHAMAN</span>
                  </span>
                  <span className="text-sm text-sky-300/80 font-bold">
                    Target Nilai Akhir
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {characterCourses.map((course) => {
                    const visualPercent = Math.min(100, Math.round((course.understanding / 120) * 100));
                    const isOvercap = course.understanding > 100;
                    const gradeStyle = GRADE_COLOR_MAP[course.projectedGrade] ?? 'bg-white/10 text-white border-white/20';

                    return (
                      <div
                        key={course.name}
                        className="p-3.5 rounded-none bg-[#061430]/90 border border-sky-400/30 hover:border-amber-400/60 transition-all flex flex-col justify-between shadow-sm"
                      >
                        {/* Top: Course Name & SKS */}
                        <div className="flex items-start justify-between gap-1 mb-1.5">
                          <div className="min-w-0 flex-1">
                            <h4
                              className="font-black text-base text-white truncate leading-tight"
                              title={course.name}
                            >
                              {course.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="px-2.5 py-0.5 bg-sky-950 border border-sky-400/40 text-sm font-black text-sky-300">
                                {course.sks} SKS
                              </span>
                              <span className="text-sm text-sky-200/90 font-bold">
                                {course.projectedGrade === 'L'
                                  ? 'Ekuivalensi Mandiri'
                                  : course.taskCount > 0
                                    ? `${course.completedCount}/${course.taskCount} tugas`
                                    : 'Belum ada tugas'}
                              </span>
                            </div>
                          </div>

                          <span className={`px-2.5 py-1 border text-sm font-black uppercase tracking-wider shrink-0 flex items-center gap-1.5 ${gradeStyle}`}>
                            <Award size={15} />
                            <span>{course.projectedGrade}</span>
                          </span>
                        </div>

                        {/* Bottom: Mini Gauge */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm font-extrabold leading-none">
                            <span className="text-slate-400">
                              {course.projectedGrade === 'L' ? 'Status' : 'Poin'}
                            </span>
                            <span className={course.projectedGrade === 'L' ? 'text-indigo-300 font-black' : isOvercap ? 'text-amber-300 font-black' : 'text-emerald-400 font-black'}>
                              {course.projectedGrade === 'L'
                                ? 'Bebas SKS (Non-GPA)'
                                : `${course.understanding}/120 pt ${isOvercap ? '★' : ''}`}
                            </span>
                          </div>
                          <div className="w-full h-2.5 bg-black/60 rounded-none overflow-hidden border border-white/10">
                            <div
                              className={`h-full transition-all duration-300 ${
                                isOvercap
                                   ? 'bg-gradient-to-r from-emerald-400 via-yellow-400 to-amber-400'
                                   : 'bg-emerald-400'
                              }`}
                              style={{ width: `${visualPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. Middle Section: Tasks Header, Mental Burden & Scale Filters */}
              <div className="mt-4 shrink-0 border-t border-white/15 pt-3">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="flex items-center gap-2">
                    <Layers size={18} className="text-sky-400" />
                    <span className="text-sm font-black text-white uppercase tracking-wider">
                      DAFTAR TUGAS ({currentRun.activeTasks.filter((t) => t.status === 'ACTIVE').length} Aktif)
                    </span>
                  </div>

                  {/* Compact Mental Burden Chip */}
                  <div
                    className={`px-3.5 py-1 text-sm font-black flex items-center gap-2 border ${
                      mentalBurden > MENTAL_BURDEN_THRESHOLD
                        ? 'bg-rose-950/80 border-rose-500/70 text-rose-300'
                        : 'bg-[#181a4a]/80 border-purple-400/50 text-purple-200'
                    }`}
                  >
                    <Brain size={16} />
                    <span>
                      Beban: {mentalBurden}/{MENTAL_BURDEN_THRESHOLD} pt{' '}
                      {mentalBurden > MENTAL_BURDEN_THRESHOLD && '(OVER!)'}
                    </span>
                  </div>
                </div>

                {/* Scale Filters */}
                <div className="flex items-center gap-2 pb-2 overflow-x-auto">
                  {(['ALL', 'Kecil', 'Sedang', 'Besar', 'Tugas Akhir'] as const).map(
                    (sc) => (
                      <button
                        key={sc}
                        onClick={() => setFilterScale(sc)}
                        className={`px-3.5 py-1.5 text-sm font-black uppercase transition-all whitespace-nowrap cursor-pointer rounded-none border ${
                          filterScale === sc
                            ? 'bg-sky-400 text-slate-950 border-sky-300 shadow-md'
                            : 'bg-white/5 border-white/10 text-sky-200 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        {sc === 'ALL' ? 'Semua Skala' : sc}
                      </button>
                    ))}
                </div>
              </div>

              {/* 4. Bottom Section: Tasks List - Fills All Remaining Vertical Height down to footer! */}
              <div className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-1.5 mt-1">
                {sortedTasks.length === 0 ? (
                  <div className="py-14 px-4 rounded-none border border-dashed border-sky-400/30 bg-[#040e24]/60 flex flex-col items-center justify-center text-center select-none">
                    <BookOpen size={32} className="text-sky-400/40 mb-2.5" />
                    <span className="text-xs font-black uppercase tracking-wider text-sky-200">
                      Belum Ada Tugas Diterima
                    </span>
                    <span className="text-[11px] text-sky-300/70 font-semibold mt-1 max-w-[280px] leading-relaxed">
                      Tugas diberikan secara acak oleh dosen pengampu di awal cycle perkuliahan atau setelah tugas sebelumnya selesai dikumpulkan.
                    </span>
                  </div>
                ) : (
                  sortedTasks.map((t) => (
                    <TaskSidebarItem
                      key={t.id}
                      task={t}
                      currentUnderstanding={currentRun.courseUnderstanding[t.course] ?? 0}
                      isSelected={selectedTaskId === t.id}
                      isCelyn={isCelyn}
                      isPinned={pinnedIds.includes(t.id)}
                      onSelect={() => {
                        if (t.status === 'ACTIVE') {
                          soundManager.playSfx('click');
                          onSelectTask(t.id);
                        }
                      }}
                      onTurnIn={() => {
                        setTurnInTarget(t);
                      }}
                      onClutch={() => {
                        setTurnInTarget(t);
                      }}
                      onTogglePin={() => {
                        soundManager.playSfx('click');
                        if (pinnedIds.includes(t.id)) {
                          unpinTask(t.id);
                        } else {
                          pinTask(t.id);
                        }
                      }}
                    />
                  ))
                )}
              </div>

              {/* 5. Bottom Footer Bar */}
              <div className="pt-2 border-t border-white/15 text-center text-[11px] text-sky-300/80 font-bold shrink-0 mt-2">
                Klik kartu tugas untuk target babak · Gunakan [PIN KE MEJA] untuk pasang ke HUD meja belajar
              </div>
            </GlassPanel>
          </motion.div>

          <TurnInModal
            task={turnInTarget}
            currentUnderstanding={turnInTarget ? (currentRun.courseUnderstanding[turnInTarget.course] ?? 0) : 0}
            isOpen={!!turnInTarget}
            isCelyn={isCelyn}
            onClose={() => setTurnInTarget(null)}
            onConfirm={(id) => {
              turnInTask(id);
              setTurnInTarget(null);
            }}
          />
        </>
      )}
    </AnimatePresence>
  );
};
