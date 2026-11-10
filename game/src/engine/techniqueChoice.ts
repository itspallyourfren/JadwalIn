// src/engine/techniqueChoice.ts - Modal Choice State Factory for Card V2
import type {
  ActiveRunState,
  TaskId,
  TechniqueChoiceState,
  TechniqueId,
} from '../data/types'

export const createTechniqueChoiceState = (
  techniqueId: TechniqueId,
  run: ActiveRunState,
  targetTaskId: TaskId | null,
  handIndex?: number
): TechniqueChoiceState => {
  switch (techniqueId) {
    case 'TEK_47': // Practice Test
      return {
        techniqueId,
        handIndex,
        targetTaskId,
        title: 'Uji Mandiri (Practice Test)',
        prompt: 'Tentukan tingkat kesulitan simulasi ujian mandiri:',
        options: [
          {
            id: 'Mudah',
            label: 'Tingkat Mudah (Target 50% Pemahaman)',
            description: 'Simulasi dasar dengan tingkat keberhasilan tinggi (+8 Progres, +6 Pemahaman).',
            riskProfile: 'Aman',
          },
          {
            id: 'Sedang',
            label: 'Tingkat Sedang (Target 65% Pemahaman)',
            description: 'Ujian standar kurikulum (+14 Progres, +10 Pemahaman).',
            riskProfile: 'Seimbang',
          },
          {
            id: 'Sulit',
            label: 'Tingkat Sulit (Target 80% Pemahaman)',
            description: 'Tantangan mendalam (+20 Progres, +15 Pemahaman). Berisiko +2 Stres jika gagal.',
            riskProfile: 'Taruhan',
          },
        ],
      }
    case 'TEK_48': // Judgment of Learning
      return {
        techniqueId,
        handIndex,
        targetTaskId,
        title: 'Kalibrasi Metakognisi (Judgment of Learning)',
        prompt: 'Seberapa yakin kamu menguasai materi mata kuliah ini sekarang?',
        options: [
          {
            id: 'Belum',
            label: 'Belum Paham (< 30%)',
            description: 'Mengakui kelemahan awal secara objektif untuk pondasi belajar yang kokoh.',
            riskProfile: 'Aman',
          },
          {
            id: 'Ragu',
            label: 'Cukup Paham (30% – 59%)',
            description: 'Memahami gambaran besar namun masih perlu pembuktian lewat soal.',
            riskProfile: 'Seimbang',
          },
          {
            id: 'Yakin',
            label: 'Sangat Menguasai (≥ 60%)',
            description: 'Percaya diri siap menembus ujian. Berisiko Stres jika tebakan meleset (overconfident).',
            riskProfile: 'Taruhan',
          },
        ],
      }
    case 'TEK_49': // If-Then Plan
      return {
        techniqueId,
        handIndex,
        targetTaskId,
        title: 'Rencana Niat Belajar (If-Then Plan)',
        prompt: 'Pilih pemicu komitmen otomatis untuk 2 siklus ke depan:',
        options: [
          {
            id: 'study_after_lecture',
            label: 'Jika kuliah selesai, maka kerjakan tugas',
            description: 'Memanfaatkan momentum kelas untuk menggarap tugas di meja belajar.',
            riskProfile: 'Aman',
          },
          {
            id: 'pomodoro_morning',
            label: 'Jika pagi tiba, maka selesaikan 1 sesi Pomodoro',
            description: 'Membangun disiplin pagi hari sebelum distraksi bermunculan.',
            riskProfile: 'Aman',
          },
          {
            id: 'review_evening',
            label: 'Jika sore tiba, maka rapikan catatan materi',
            description: 'Mengkonsolidasikan pemahaman sebelum masuk ke malam hari.',
            riskProfile: 'Aman',
          },
        ],
      }
    case 'TEK_55': { // Desirable Difficulty
      const task = targetTaskId ? run.activeTasks.find((t) => t.id === targetTaskId) : run.activeTasks[0]
      const course = task?.course ?? 'Kognisi'
      return {
        techniqueId,
        handIndex,
        targetTaskId,
        title: 'Tantangan Terencana (Desirable Difficulty)',
        prompt: `Siap menghadapi konsep rumit pada mata kuliah ${course}?`,
        options: [
          {
            id: 'standard_difficulty',
            label: 'Hadapi Kesulitan Terencana',
            description: 'Melatih materi di batas kemampuan (+10 Pemahaman, Joy -3). Peluang menembus konsep sulit.',
            riskProfile: 'Taruhan',
          },
        ],
      }
    }
    case 'TEK_57': // Elaborative Interrogation
      return {
        techniqueId,
        handIndex,
        targetTaskId,
        title: 'Penyelidikan Kritis (Elaborative Interrogation)',
        prompt: 'Pilih sudut penyelidikan fakta yang ingin kamu eksplorasi:',
        options: [
          {
            id: 'why_true',
            label: 'Mengapa fakta atau prinsip ini benar?',
            description: 'Mencari hubungan kausal di balik teori (+10 Pemahaman).',
            riskProfile: 'Aman',
          },
          {
            id: 'why_difference',
            label: 'Bagaimana konsep ini membedakan mata kuliah lain?',
            description: 'Membandingkan konsep lintas mata kuliah (+11 Pemahaman jika berbeda matkul).',
            riskProfile: 'Seimbang',
          },
          {
            id: 'when_invalid',
            label: 'Dalam kondisi apa asumsi konsep ini gugur?',
            description: 'Menganalisis anomali dan batas teori (+14 Pemahaman, Stres +3).',
            riskProfile: 'Taruhan',
          },
        ],
      }
    default:
      return {
        techniqueId,
        handIndex,
        targetTaskId,
        title: 'Pilihan Tindakan Kartu',
        prompt: 'Pilih opsi yang ingin diterapkan:',
        options: [{ id: 'default', label: 'Lanjutkan', description: 'Lanjutkan dengan efek standar.', riskProfile: 'Aman' }],
      }
  }
}
