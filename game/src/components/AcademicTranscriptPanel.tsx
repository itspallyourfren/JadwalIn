// src/components/AcademicTranscriptPanel.tsx - Official Academic Transcript (KHS) & Task Completion Panel
import React, { useMemo } from 'react';
import { CheckCircle, XCircle, GraduationCap } from 'lucide-react';
import jadwalKuliahJson from '../data/jadwal_kuliah.json';
import type { ActiveRunState, Grade } from '../data/types';
import { calcPartialGrade, getProjectedGrade } from '../engine/grade';

interface AcademicTranscriptPanelProps {
  currentRun: ActiveRunState;
}

const GRADE_COLOR_MAP: Record<string, string> = {
  A: 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]',
  'A-': 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]',
  'B+': 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  B: 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  'B-': 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  'C+': 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  C: 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  'C-': 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  D: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]',
  E: 'bg-[#FEE2E2] text-[#991B1B] border-[#EF4444]',
  L: 'bg-[#EDE9FE] text-[#6D28D9] border-[#C4B5FD]',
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
      <div className="w-full h-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col justify-between shadow-md">
        <div className="space-y-4">
          <div className="border-b-2 border-[#EADBCE] pb-3 flex items-center justify-between">
            <div>
              <h4 className="font-black text-sm tracking-widest text-[#3D2614] uppercase">
                KARTU HASIL STUDI (KHS) RESMI
              </h4>
              <p className="text-xs text-[#6F5643] font-bold mt-0.5">
                Jadwal-In University of Arts & Tech
              </p>
            </div>
            <span className="text-[10px] font-black text-[#6F5643] uppercase bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#D4C3A3]">
              DOC: KHS-2026/S1
            </span>
          </div>

          {/* GPA & Score Display Box */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3]">
            <div>
              <span className="text-[10px] font-black text-[#8C6D53] block uppercase tracking-wider">
                INDEKS PRESTASI KUMULATIF
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-5xl font-black tracking-tight text-[#2D6A4F] leading-none">
                  {currentRun.finalGpa.toFixed(2)}
                </span>
                <span className="text-xs text-[#8C6D53] font-black">
                  / 4.00
                </span>
              </div>
            </div>

            <div>
              <span className="text-[10px] font-black text-[#8C6D53] block uppercase tracking-wider">
                TOTAL SKOR AKADEMIK
              </span>
              <div className="flex items-baseline gap-1.5 mt-1">
                <span className="text-5xl font-black tracking-tight text-[#B45309] leading-none">
                  {currentRun.finalScore}
                </span>
                <span className="text-xs text-[#8C6D53] font-black">
                  pts
                </span>
              </div>
            </div>
          </div>

          {/* Course Breakdown Table */}
          <div>
            <span className="text-[11px] font-black text-[#6F5643] block mb-2 uppercase tracking-wider">
              TRANSKRIP NILAI MATA KULIAH:
            </span>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {characterCourses.map((c, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl flex items-center justify-between"
                >
                  <div className="truncate mr-3">
                    <h5 className="font-black text-sm text-[#3D2614] truncate">
                      {c.name}
                    </h5>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-[#6F5643] font-semibold">
                      <span>{c.grade === 'L' ? `${c.sks} SKS (Bebas / Non-GPA)` : `${c.sks} SKS`}</span>
                      <span>•</span>
                      <span>
                        {c.grade === 'L' ? 'Ekuivalensi Mandiri' : `Pemahaman: ${c.understanding}/120`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div
                      className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center font-black text-sm shadow-sm ${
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

        <div className="pt-2 text-[11px] text-[#8C6D53] italic border-t-2 border-[#EADBCE]">
          *Penilaian menggabungkan pemahaman materi &amp; tugas. Predikat &apos;L&apos; (Lulus Bebas SKS) diberikan pada matkul literasi mandiri tanpa penugasan dan tidak membebani pembagi IPK.
        </div>
      </div>

      {/* KOLOM KANAN: Status Ketuntasan Tugas & Skripsi */}
      <div className="w-full h-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col justify-between shadow-md">
        <div className="space-y-4">
          <div className="border-b-2 border-[#EADBCE] pb-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-[#5C3D28]">
              <GraduationCap size={20} />
              <h4 className="font-black text-sm tracking-widest uppercase">
                STATUS KETUNTASAN TUGAS & SKRIPSI
              </h4>
            </div>
            <span className="text-[10px] font-black text-[#6F5643] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#D4C3A3]">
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
                    className="p-3 bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl flex items-center justify-between text-sm"
                  >
                    <div className="truncate mr-3 flex-1">
                      <div className="flex items-center gap-2 truncate">
                        {isCompleted ? (
                          <CheckCircle
                            size={16}
                            className="text-[#2D6A4F] shrink-0"
                          />
                        ) : (
                          <XCircle
                            size={16}
                            className="text-[#B91C1C] shrink-0"
                          />
                        )}
                        <span className="font-black text-[#3D2614] truncate text-sm">
                          {t.name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-0.5 text-xs text-[#6F5643] font-semibold">
                        <span>{t.course}</span>
                        <span>•</span>
                        <span>Skala: {t.scale}</span>
                      </div>

                      {/* Mini Progress Bar */}
                      <div className="w-full h-1.5 rounded-full bg-[#EADBCE] overflow-hidden border border-[#D4C3A3] mt-2">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isCompleted
                              ? 'bg-[#2D6A4F]'
                              : 'bg-[#B45309]'
                          }`}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-bold text-[#6F5643]">
                        {t.progress}/{t.targetProgress}
                      </span>
                      <div
                        className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center font-black text-sm shadow-sm ${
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

        <div className="pt-2 text-[11px] text-[#8C6D53] italic border-t-2 border-[#EADBCE]">
          *Tugas yang tidak terselesaikan (expired/dropped) menurunkan rerata mutu akademik.
        </div>
      </div>
    </div>
  );
};
