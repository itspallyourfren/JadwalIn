# SPEC: Sistem Penilaian Rata-Rata Tugas & Interpolasi Rentang Matkul Kosong

## 1. Latar Belakang & Masalah
Sistem sebelumnya menggunakan predikat kelulusan netral `'L'` (Non-GPA) untuk mata kuliah pasif (*Story-Through*) yang tidak memiliki tugas. Pendekatan ini memiliki kelemahan:
1. Menghilangkan bobot SKS riil dari total SKS semester yang sudah tertera di KRS (misal 22 SKS terpotong menjadi 15 SKS).
2. Tampilan KHS memiliki nilai huruf yang tidak seragam (campuran antara A–E dan L).
3. Jika tugas pasif selesai dikerjakan namun pemahaman rendah, tugas tersebut bisa jatuh ke nilai rendah (D) yang langsung merusak nilai matkul tersebut.

## 2. Solusi Arsitektur (3 Tingkat)

### Tingkat 1: Penilaian Tugas (Task-Level)
- Setiap tugas yang tuntas 100% (`COMPLETED`) dievaluasi nilainya berdasarkan tabel probabilitas pemahaman master sheet (`GRADE_TABLE` / `rollGrade` Tier 1 s.d. Tier 6).
- Setiap tugas yang tidak tuntas / expired / dropped dinilai parsial secara adil lewat `calcPartialGrade`.

### Tingkat 2: Agregasi Nilai Mata Kuliah (Course-Level)
- **Jika matkul memiliki > 1 tugas**: Nilai mata kuliah adalah rata-rata bobot poin dari seluruh tugas di matkul tersebut.
- **Jika matkul memiliki 1 tugas**: Nilai mata kuliah mengikuti nilai tugas satu-satunya tersebut.
- **Jika matkul aktif (ada jam kuliah) tanpa tugas**: Dinilai dari akumulasi pemahaman kuliah tatap muka (`baseUndPts`).

### Tingkat 3: Interpolasi Rentang Dinamis untuk Matkul Kosong (Empty Course Dynamic Range)
- Untuk mata kuliah pasif tanpa jam kuliah aktif DAN tanpa penugasan yang muncul di run tersebut:
  1. Kumpulkan seluruh nilai mata kuliah lain yang sudah terhitung (`evaluatedCourses`).
  2. Cari nilai terendah (`minGrade`) dan nilai tertinggi (`maxGrade`) dalam hierarki grade `['A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D', 'E']`.
  3. Kumpulkan seluruh kandidat grade di antara `minGrade` dan `maxGrade` (inklusif).
  4. Undi nilai mata kuliah kosong dari daftar kandidat tersebut menggunakan seeded RNG run.
  5. **Kasus Konsisten**: Jika semua matkul lain bernilai A (`minGrade === 'A' && maxGrade === 'A'`), matkul kosong otomatis 100% bernilai **A**.
  6. Nilai hasil interpolasi ini menjadi nilai resmi mata kuliah tersebut, dikalikan SKS-nya, dan dihitung penuh ke dalam IPK akhir.

## 3. Kontrak & Fungsi

### `evaluateCourseGradesAndGpa` di `src/engine/grade.ts`
```ts
export const evaluateCourseGradesAndGpa = (
  tasks: TaskRunState[],
  courseSks: Record<CourseName, number>,
  courseUnderstanding?: Record<CourseName, number>,
  passiveCourses?: CourseName[],
  rng: () => number = () => 0.5
): { gpa: number; courseGrades: Record<CourseName, Grade> }
```

### `calcGpa` di `src/engine/grade.ts`
Tetap dipertahankan untuk backward compatibility:
```ts
export const calcGpa = (
  tasks: TaskRunState[],
  courseSks: Record<CourseName, number>,
  courseUnderstanding?: Record<CourseName, number>,
  passiveCourses?: CourseName[],
  rng: () => number = () => 0.5
): number => {
  return evaluateCourseGradesAndGpa(tasks, courseSks, courseUnderstanding, passiveCourses, rng).gpa
}
```

## 4. Rencana Pengujian
1. Unit tests di `src/engine/grade.test.ts`:
   - Matkul dengan 1 tugas mengadopsi grade tugasnya.
   - Matkul dengan banyak tugas mengadopsi rata-rata nilai tugasnya.
   - Matkul kosong mendapatkan interpolasi di antara rentang min-max matkul lain.
   - Matkul kosong otomatis A jika semua matkul lain A (IPK 4.00 sempurna).
2. Integration test di `src/store/endingFlow.test.ts`.
3. Simulasi headless 150x playthrough untuk memverifikasi distribusi IPK baru.
