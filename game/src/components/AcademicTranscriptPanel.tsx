// src/components/AcademicTranscriptPanel.tsx - Official Academic Transcript (KHS) & Task Completion Panel
import React, { useMemo } from 'react';
import { CheckCircle, XCircle, GraduationCap } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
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
  L: 'bg-indigo-500/20 text-indigo-300 border-indigo-400/50',
};

export const AcademicTranscriptPanel: React.FC<AcademicTranscriptPanelProps> = ({ currentRun }) => {
  // Extract Course Transcript Data
  const characterCourses = useMemo(() => {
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
      const completedTasks = tasksForCourse.filter((t) => t.status === 'COMPLETED');

      let grade: Grade = getProjectedGrade(
        val,
        isPassive,
        tasksForCourse.length,
        tasksForCourse[0]?.targetUnderstanding
      );
      if (completedTasks.length > 0 && completedTasks[0].finalGrade) {
        grade = completedTasks[0].finalGrade;
      } else if (tasksForCourse.length > 0) {
        const topTask = tasksForCourse[0];
        grade =
          topTask.finalGrade ??
          calcPartialGrade(topTask.progress, topTask.targetProgress, val, topTask.targetUnderstanding);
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
    <div className="relative z-10 grid grid-cols-2 gap-8 my-2.5 flex-1 min-h-0 items-stretch">
      {/* KOLOM KIRI: Transkrip Mata Kuliah & Skor */}
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-full h-full"
        innerClassName="p-6 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-3 flex items-center justify-between pr-6">
            <div>
              <h4 className="font-black text-sm tracking-widest text-[var(--color-ink)] uppercase">
                KARTU HASIL STUDI (KHS) RESMI
              </h4>
              <p className="text-sm text-[var(--color-ink-muted)] font-bold mt-0.5">
                Jadwal-In University of Arts & Tech
              </p>
            </div>
            <span className="text-xs font-bold text-[var(--color-ink-muted)] uppercase bg-black/40 px-2.5 py-1 rounded border border-white/10">
              DOC: KHS-2026/S1
            </span>
          </div>

          {/* GPA & Score Display Box */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
            <div>
              <span className="text-xs font-bold text-[var(--color-ink-muted)] block uppercase tracking-wider">
                INDEKS PRESTASI KUMULATIF
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-6xl font-black tracking-tight text-[var(--color-blue-sky)] leading-none">
                  {currentRun.finalGpa.toFixed(2)}
                </span>
                <span className="text-sm text-[var(--color-ink-muted)] font-black">
                  / 4.00
                </span>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-[var(--color-ink-muted)] block uppercase tracking-wider">
                TOTAL SKOR AKADEMIK
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-5xl font-black tracking-tight text-[var(--color-accent-amber)] leading-none">
                  {currentRun.finalScore}
                </span>
                <span className="text-sm text-[var(--color-ink-muted)] font-black">
                  pts
                </span>
              </div>
            </div>
          </div>

          {/* Course Breakdown Table */}
          <div>
            <span className="text-xs font-black text-[var(--color-ink-muted)] block mb-2.5 uppercase tracking-wider">
              TRANSKRIP NILAI MATA KULIAH:
            </span>
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {characterCourses.map((c, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between"
                >
                  <div className="truncate mr-3">
                    <h5 className="font-black text-sm text-white truncate">
                      {c.name}
                    </h5>
                    <div className="flex items-center gap-2 mt-1 text-xs text-[var(--color-ink-muted)] font-medium">
                      <span>{c.grade === 'L' ? `${c.sks} SKS (Bebas / Non-GPA)` : `${c.sks} SKS`}</span>
                      <span>•</span>
                      <span>
                        {c.grade === 'L' ? 'Ekuivalensi Mandiri' : `Pemahaman: ${c.understanding}/120`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div
                      className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center font-black text-sm shadow-md ${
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

        <div className="pt-2.5 text-xs text-[var(--color-ink-muted)] italic border-t border-white/10 pl-5">
          *Penilaian menggabungkan pemahaman materi &amp; tugas. Predikat &apos;L&apos; (Lulus Bebas SKS) diberikan pada matkul literasi mandiri tanpa penugasan dan tidak membebani pembagi IPK.
        </div>
      </GlassPanel>

      {/* KOLOM KANAN: Status Ketuntasan Tugas & Skripsi */}
      <GlassPanel
        shape="cutBoth"
        tone="glass-strong"
        className="w-full h-full"
        innerClassName="p-6 flex flex-col justify-between"
      >
        <div className="space-y-4">
          <div className="border-b border-white/10 pb-3 flex items-center justify-between pr-6">
            <div className="flex items-center gap-2.5 text-[var(--color-accent-amber)]">
              <GraduationCap size={22} />
              <h4 className="font-black text-sm tracking-widest uppercase">
                STATUS KETUNTASAN TUGAS & SKRIPSI
              </h4>
            </div>
            <span className="text-xs font-black text-[var(--color-ink-muted)] bg-black/40 px-2.5 py-1 rounded border border-white/10">
              {currentRun.activeTasks.filter((t) => t.status === 'COMPLETED').length}/
              {currentRun.activeTasks.filter((t) => t.status !== 'QUEUED').length} Tuntas
            </span>
          </div>

          {/* Task List with Progress Bars & Grade Badges */}
          <div className="max-h-[400px] overflow-y-auto space-y-2.5 pr-1">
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
                    className="p-3.5 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between text-sm"
                  >
                    <div className="truncate mr-3 flex-1">
                      <div className="flex items-center gap-2 truncate">
                        {isCompleted ? (
                          <CheckCircle
                            size={18}
                            className="text-[var(--color-understanding)] shrink-0"
                          />
                        ) : (
                          <XCircle
                            size={18}
                            className="text-[var(--color-stress)] shrink-0"
                          />
                        )}
                        <span className="font-black text-white truncate text-sm">
                          {t.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-xs text-[var(--color-ink-muted)] font-medium">
                        <span>{t.course}</span>
                        <span>•</span>
                        <span>Skala: {t.scale}</span>
                      </div>

                      {/* Mini Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden border border-white/10 mt-2">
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
                      <span className="text-xs font-bold text-[var(--color-ink-muted)]">
                        {t.progress}/{t.targetProgress}
                      </span>
                      <div
                        className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center font-black text-sm shadow-md ${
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

        <div className="pt-2.5 text-xs text-[var(--color-ink-muted)] italic border-t border-white/10">
          *Tugas yang tidak terselesaikan (expired/dropped) menurunkan rerata mutu akademik.
        </div>
      </GlassPanel>
    </div>
  );
};
