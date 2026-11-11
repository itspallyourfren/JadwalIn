// src/engine/gradeProjection.ts - Real-time Mid-Run Grade & GPA Projection
import { GRADE_POINT_MAP } from '../data/constants';
import type { CourseName, Grade, TaskRunState } from '../data/types';
import { getProjectedGrade } from './grade';

export interface CourseGradeProjection {
  courseName: CourseName;
  understanding: number;
  projectedGrade: Grade;
  pointsToNextGrade: number | null;
  nextGrade: Grade | null;
  isMaxGrade: boolean;
}

export interface ProjectedGpaRange {
  minGpa: number;
  projectedGpa: number;
  maxGpa: number;
}

// Batas minimum poin pemahaman untuk mencapai tier berikutnya secara deterministik/prediktif
// Disesuaikan dengan rentang GRADE_TABLE di src/engine/grade.ts:
// [0-10: E], [11-25: D/C-], [26-45: C/C+], [46-70: B/B+], [71-90: B+/A-], [91-100: A-/A], [101-119: A-/A], [120: A]
const THRESHOLDS: { minUnd: number; grade: Grade }[] = [
  { minUnd: 11, grade: 'D' },
  { minUnd: 26, grade: 'C' },
  { minUnd: 46, grade: 'B' },
  { minUnd: 71, grade: 'A-' },
  { minUnd: 91, grade: 'A' },
  { minUnd: 120, grade: 'A' },
];

/**
 * Menghitung selisih poin pemahaman untuk naik ke grade berikutnya.
 * Mengembalikan null jika sudah mencapai target pemahaman maksimal / Grade A.
 */
export const getPointsToNextGrade = (
  understanding: number,
  isPassive = false,
  taskCount = 1,
  passiveTargetUnderstanding?: number
): { pointsNeeded: number; nextGrade: Grade } | null => {
  if (isPassive && taskCount === 0) {
    // Matkul pasif tanpa tugas otomatis diproyeksikan A-
    const diff = Math.max(0, 100 - understanding);
    if (diff === 0) return null;
    return { pointsNeeded: diff, nextGrade: 'A' };
  }

  const effectiveUnd =
    isPassive && passiveTargetUnderstanding && passiveTargetUnderstanding > 0
      ? Math.min(120, Math.round((Math.max(0, understanding) / passiveTargetUnderstanding) * 100))
      : Math.max(0, Math.min(120, understanding));

  if (effectiveUnd >= 120) {
    return null; // Sudah di puncak
  }

  // Cari threshold berikutnya yang lebih tinggi dari effectiveUnd
  for (const t of THRESHOLDS) {
    if (t.minUnd > effectiveUnd) {
      const ptsNeeded = t.minUnd - effectiveUnd;
      return {
        pointsNeeded: ptsNeeded,
        nextGrade: t.grade,
      };
    }
  }

  return null;
};

/**
 * Memproyeksikan rentang IPK berdasarkan kondisi pemahaman matkul saat ini.
 * Memperhitungkan sks tiap mata kuliah.
 */
export const getProjectedGpaRange = (
  courses: { name: CourseName; sks: number; isPassive?: boolean; targetUnderstanding?: number }[],
  courseUnderstanding: Record<CourseName, number>,
  tasks: TaskRunState[] = []
): ProjectedGpaRange => {
  if (!courses || courses.length === 0) {
    return { minGpa: 0, projectedGpa: 0, maxGpa: 4.0 };
  }

  let totalSks = 0;
  let totalProjectedWeightedPts = 0;
  let totalMinWeightedPts = 0;
  let totalMaxWeightedPts = 0;

  for (const c of courses) {
    const sks = c.sks || 3;
    totalSks += sks;
    const und = courseUnderstanding[c.name] ?? 0;
    const courseTasks = tasks.filter((t) => t.course === c.name);
    const projGrade = getProjectedGrade(
      und,
      c.isPassive,
      courseTasks.length,
      c.targetUnderstanding ?? courseTasks[0]?.targetUnderstanding
    );

    const projectedPoint = GRADE_POINT_MAP[projGrade] ?? 0;
    totalProjectedWeightedPts += projectedPoint * sks;

    // Minimum & maximum variance range (+/- 1 sub-grade variance jika belum 120)
    const minPoint = Math.max(0, projectedPoint - (und >= 120 ? 0 : 0.35));
    const maxPoint = Math.min(4.0, projectedPoint + (und >= 120 ? 0 : 0.35));

    totalMinWeightedPts += minPoint * sks;
    totalMaxWeightedPts += maxPoint * sks;
  }

  const projectedGpa = totalSks > 0 ? Number((totalProjectedWeightedPts / totalSks).toFixed(2)) : 0;
  const minGpa = totalSks > 0 ? Number((totalMinWeightedPts / totalSks).toFixed(2)) : 0;
  const maxGpa = totalSks > 0 ? Number((totalMaxWeightedPts / totalSks).toFixed(2)) : 4.0;

  return {
    minGpa: Math.min(minGpa, projectedGpa),
    projectedGpa,
    maxGpa: Math.max(maxGpa, projectedGpa),
  };
};
