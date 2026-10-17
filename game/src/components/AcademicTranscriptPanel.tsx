// src/components/AcademicTranscriptPanel.tsx - Official Academic Transcript (KHS) & Task Completion Panel
import React, { useMemo } from 'react';
import { CheckCircle, XCircle, GraduationCap } from 'lucide-react';
import { GlassPanel, shapeToClipPath } from './GlassPanel';
import jadwalKuliahJson from '../data/jadwal_kuliah.json';
import type { ActiveRunState, Grade } from '../data/types';
import { calcPartialGrade, getProjectedGrade } from '../engine/grade';

interface AcademicTranscriptPanelProps {
  currentRun: ActiveRunState;
}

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
};

export const AcademicTranscriptPanel: React.FC<AcademicTranscriptPanelProps> = ({ currentRun }) => {
  // Extract Course Transcript Data
  const characterCourses = useMemo(() => {
    const matched = (jadwalKuliahJson as { characterId: string; course: string; sks: number }[])
      .filter((j) => j.characterId === currentRun.characterId && j.course);
    const uniqueCourseNames = Array.from(new Set(matched.map((j) => j.course)));

    return uniqueCourseNames.map((courseName) => {
      const sks = matched.find((j) => j.course === courseName)?.sks ?? 3;
      const val = currentRun.courseUnderstanding[courseName] ?? 0;
      const tasksForCourse = currentRun.activeTasks.filter(
        (t) => t.course === courseName && t.status !== 'QUEUED'
      );
      const completedTasks = tasksForCourse.filter((t) => t.status === 'COMPLETED');

      let grade: Grade = getProjectedGrade(val);
      if (completedTasks.length > 0 && completedTasks[0].finalGrade) {
        grade = completedTasks[0].finalGrade;
      } else if (tasksForCourse.length > 0) {
        const topTask = tasksForCourse[0];
        grade = topTask.finalGrade ?? calcPartialGrade(topTask.progress, topTask.targetProgress, val, topTask.targetUnderstanding);
      }


      return {
        name: courseName,
        sks,
        understanding: val,
        grade,
        taskCount: tasksForCourse.length,
        completedCount: completedTasks.length,
      };
    });
  }, [currentRun.characterId, currentRun.courseUnderstanding, currentRun.activeTasks]);

  return (
    <div className="relative z-10 grid grid-cols-2 gap-7 my-auto h-[530px] items-stretch">
      {/* KOLOM KIRI: Transkrip Mata Kuliah & Skor */}
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-full h-full"
        innerClassName="p-5 flex flex-col justify-between bg-[#061638]/90"
        style={{ clipPath: shapeToClipPath('cutBoth') }}
      >
        <div className="space-y-3">
          <div className="border-b border-white/10 pb-2.5 flex items-center justify-between">
            <div>
              <h4 className="font-black text-xs tracking-widest text-[var(--color-ink)] uppercase">
                KARTU HASIL STUDI (KHS) RESMI
              </h4>
              <p className="text-xs text-[var(--color-ink-muted)] font-bold mt-0.5">
                Jadwal-In University of Arts & Tech
              </p>
            </div>
            <span className="text-[11px] font-bold text-[var(--color-ink-muted)] uppercase">
              DOC: KHS-2026/S1
            </span>
          </div>

          {/* GPA & Score Display Box */}
          <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
            <div>
              <span className="text-[11px] font-bold text-[var(--color-ink-muted)] block uppercase tracking-wider">
                INDEKS PRESTASI KUMULATIF
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-black tracking-tight text-[var(--color-blue-sky)] leading-none">
                  {currentRun.finalGpa.toFixed(2)}
                </span>
                <span className="text-xs text-[var(--color-ink-muted)] font-bold">
                  / 4.00
                </span>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold text-[var(--color-ink-muted)] block uppercase tracking-wider">
                TOTAL SKOR AKADEMIK
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-4xl font-black tracking-tight text-[var(--color-accent-amber)] leading-none">
                  {currentRun.finalScore}
                </span>
                <span className="text-xs text-[var(--color-ink-muted)] font-bold">
                  pts
                </span>
              </div>
            </div>
          </div>

          {/* Course Breakdown Table */}
          <div>
            <span className="text-xs font-bold text-[var(--color-ink-muted)] block mb-2 uppercase tracking-wider">
              TRANSKRIP NILAI MATA KULIAH:
            </span>
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {characterCourses.map((c, idx) => (
                <div
                  key={idx}
                  className="p-2.5 bg-white/5 border border-white/10 rounded-lg flex items-center justify-between"
                >
                  <div className="truncate mr-3">
                    <h5 className="font-extrabold text-xs text-white truncate">
                      {c.name}
                    </h5>
                    <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[var(--color-ink-muted)]">
                      <span>{c.sks} SKS</span>
                      <span>•</span>
                      <span>Pemahaman: {c.understanding}/120</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div
                      className={`w-8 h-8 rounded-lg border-2 flex items-center justify-center font-black text-xs shadow-md ${
                        GRADE_COLOR_MAP[c.grade] ?? GRADE_COLOR_MAP.C
                      }`}
                    >
                      {c.grade}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2 text-[11px] text-[var(--color-ink-muted)] italic border-t border-white/10">
          *Penilaian mata kuliah menggabungkan pemahaman materi dan penuntasan tugas terkait.
        </div>
      </GlassPanel>

      {/* KOLOM KANAN: Status Ketuntasan Tugas & Skripsi */}
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-full h-full"
        innerClassName="p-5 flex flex-col justify-between bg-[#061638]/90"
        style={{ clipPath: shapeToClipPath('cutBoth') }}
      >
        <div className="space-y-3">
          <div className="border-b border-white/10 pb-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[var(--color-accent-amber)]">
              <GraduationCap size={18} />
              <h4 className="font-black text-xs tracking-widest uppercase">
                STATUS KETUNTASAN TUGAS & SKRIPSI
              </h4>
            </div>
            <span className="text-xs font-bold text-[var(--color-ink-muted)]">
              {currentRun.activeTasks.filter((t) => t.status === 'COMPLETED').length}/
              {currentRun.activeTasks.filter((t) => t.status !== 'QUEUED').length} Tuntas
            </span>
          </div>

          {/* Task List with Progress Bars & Grade Badges */}
          <div className="max-h-[380px] overflow-y-auto space-y-2 pr-1">
            {currentRun.activeTasks
              .filter((t) => t.status !== 'QUEUED')
              .map((t) => {
                const isCompleted = t.status === 'COMPLETED';
                const grade =
                  t.finalGrade ??
                  (isCompleted
                    ? 'A'
                    : calcPartialGrade(
                        t.progress,
                        t.targetProgress,
                        currentRun.courseUnderstanding[t.course] ?? 0,
                        t.targetUnderstanding
                      ));
                const progressPct = Math.min(
                  100,
                  Math.round((t.progress / t.targetProgress) * 100)
                );

                return (
                  <div
                    key={t.id}
                    className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-xs"
                  >
                    <div className="truncate mr-3 flex-1">
                      <div className="flex items-center gap-2 truncate">
                        {isCompleted ? (
                          <CheckCircle
                            size={16}
                            className="text-[var(--color-understanding)] shrink-0"
                          />
                        ) : (
                          <XCircle
                            size={16}
                            className="text-[var(--color-stress)] shrink-0"
                          />
                        )}
                        <span className="font-extrabold text-white truncate text-xs">
                          {t.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-[11px] text-[var(--color-ink-muted)] font-medium">
                        <span>{t.course}</span>
                        <span>•</span>
                        <span>Skala: {t.scale}</span>
                      </div>

                      {/* Mini Progress Bar */}
                      <div className="w-full h-1.5 rounded-full bg-black/40 overflow-hidden border border-white/10 mt-1.5">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isCompleted
                              ? 'bg-[var(--color-understanding)]'
                              : 'bg-[var(--color-accent-amber)]'
                          }`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-[11px] font-bold text-[var(--color-ink-muted)]">
                        {t.progress}/{t.targetProgress}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center font-black text-xs shadow-md ${
                          GRADE_COLOR_MAP[grade] ?? GRADE_COLOR_MAP.E
                        }`}
                      >
                        {grade}
                      </div>
                    </div>
                  </div>
                );

              })}
          </div>
        </div>

        <div className="pt-2 text-[11px] text-[var(--color-ink-muted)] italic border-t border-white/10">
          *Tugas yang tidak terselesaikan (expired/dropped) menurunkan rerata mutu akademik.
        </div>
      </GlassPanel>
    </div>
  );
};
