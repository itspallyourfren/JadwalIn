// src/components/TutorialGuide.tsx - Driver.js 8-Step UI Tour & 1 Cycle Interactive Guided Sandbox
import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { driver, type Driver } from 'driver.js'
import 'driver.js/dist/driver.css'
import { LogOut, Sparkles } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { TutorialCompletionModal } from './TutorialCompletionModal'
import type { Phase, TaskRunState } from '../data/types'
import { useGameStore } from '../store/useGameStore'

interface TutorialGuideProps {
  phase: Phase
  cycle: number
  activeTasks: TaskRunState[]
  onStartNewRun: () => void
  onQuit: () => void
}

export const TutorialGuide: React.FC<TutorialGuideProps> = ({
  phase,
  cycle,
  activeTasks,
  onStartNewRun,
  onQuit,
}) => {
  const [tourCompleted, setTourCompleted] = useState(false)
  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false)
  const driverInstanceRef = useRef<Driver | null>(null)

  const finishTutorialRun = useGameStore((s) => s.finishTutorialRun)
  const quitTutorialRun = useGameStore((s) => s.quitTutorialRun)

  // 1. Initialize & launch 8-Step Driver.js UI Walkthrough on mount (React 19 / StrictMode safe)
  useEffect(() => {
    let isCancelled = false

    const timer = setTimeout(() => {
      if (isCancelled) return

      const driverObj = driver({
        animate: true,
        allowClose: false,
        overlayOpacity: 0.75,
        overlayClickBehavior: 'none',
        stagePadding: 8,
        stageRadius: 12,
        popoverClass: 'crystal-driver-popover',
        nextBtnText: 'Lanjut ▶',
        prevBtnText: '◀ Kembali',
        doneBtnText: 'Mulai Praktik! ⚡',
        showProgress: true,
        progressText: '{{current}} dari {{total}}',
        onPopoverRender: () => {
          soundManager.playSfx('open')
        },
        onDoneClick: () => {
          setTourCompleted(true)
          driverObj.destroy()
        },
        onDestroyed: () => {
          if (!isCancelled) {
            setTourCompleted(true)
          }
        },
        steps: [
          {
            element: '#tutorial-vitals',
            popover: {
              title: 'Indikator Vital Mahasiswa',
              description:
                'Menampilkan Energi (stamina aksi), Joy (kebahagiaan & motivasi), Stres (tekanan mental), dan Beban Mental (akumulasi beban tugas). Jaga agar Stres tidak mencapai 10 (Burnout) dan Joy tidak menyentuh 0 (Apatis)!',
              side: 'bottom',
              align: 'end',
            },
          },
          {
            element: '#tutorial-cycle-phase',
            popover: {
              title: 'Kalender & Jam Kampus',
              description:
                'Satu semester berlangsung selama 16 Hari (Cycle). Setiap hari terbagi menjadi 4 babak berurutan: Pagi, Siang, Sore, dan Malam.',
              side: 'bottom',
              align: 'center',
            },
          },
          {
            element: '#tutorial-active-tasks',
            popover: {
              title: 'Daftar Tugas & Quick-Dock',
              description:
                'Daftar tugas perkuliahan aktif di meja belajarmu. Tiap tugas memiliki target progres dan tenggat babak waktu. Selesaikan progres hingga 100% untuk mengumpulkan tugas dan meraih nilai!',
              side: 'bottom',
              align: 'start',
            },
          },
          {
            element: '#tutorial-hand-cards',
            popover: {
              title: 'Tangan Kartu Teknik Belajar',
              description:
                'Kamu menarik kartu teknik dari deck di setiap babak. Kartu memerlukan Energi dan memberikan progres tugas, relaksasi stres, atau peningkatan pemahaman matkul.',
              side: 'top',
              align: 'center',
            },
          },
          {
            element: '#tutorial-card-inspector',
            popover: {
              title: 'Panel Detail Efek Teknik',
              description:
                'Saat sebuah kartu teknik dipilih, panel ini menunjukkan rincian biaya energi, syarat babak pengerjaan (Pagi/Siang/Sore/Malam/Bebas), serta efek pasif/aktifnya.',
              side: 'left',
              align: 'center',
            },
          },
          {
            element: '#tutorial-quick-actions',
            popover: {
              title: 'Istirahat Cepat & Reroll',
              description:
                'Opsi Istirahat Cepat untuk memulihkan energi & joy tanpa kartu, serta kuota Reroll (2x per hari) jika tangan kartu yang ditarik kurang menguntungkan.',
              side: 'top',
              align: 'center',
            },
          },
          {
            element: '#tutorial-execute-button',
            popover: {
              title: 'Tombol "Kerjakan!" (Eksekusi)',
              description:
                'Setelah memilih kartu teknik dan tugas tujuan (atau memilih istirahat cepat), tekan tombol ini untuk mengeksekusi aksimu dan memajukan waktu ke babak berikutnya.',
              side: 'top',
              align: 'center',
            },
          },
          {
            element: '#tutorial-edge-dock',
            popover: {
              title: 'Terminal Samping & [Tab]',
              description:
                'Dock kanan menyediakan Deck Tracker, Log Riwayat, Pengaturan, dan shortcut [Tab] untuk membuka Transkrip Nilai Akademik kapan saja.',
              side: 'left',
              align: 'center',
            },
          },
        ],
      })

      driverInstanceRef.current = driverObj
      driverObj.drive()
    }, 80)

    return () => {
      isCancelled = true
      clearTimeout(timer)
      if (driverInstanceRef.current?.isActive()) {
        driverInstanceRef.current.destroy()
        driverInstanceRef.current = null
      }
    }
  }, [])

  // 2. Track 1-Cycle Completion (Cycle advances to 2 or Malam finishes)
  useEffect(() => {
    if (cycle > 1) {
      setIsCompletedModalOpen(true)
    }
  }, [cycle])

  // Handler for early exit / skip tutorial
  const handleSkipTutorial = () => {
    soundManager.playSfx('click')
    if (driverInstanceRef.current?.isActive()) {
      driverInstanceRef.current.destroy()
    }
    quitTutorialRun()
    onQuit()
  }

  const handleFinishToCharacterSelect = () => {
    soundManager.playSfx('click')
    finishTutorialRun()
    onStartNewRun()
  }

  const handleFinishToMainMenu = () => {
    soundManager.playSfx('click')
    finishTutorialRun()
    onQuit()
  }

  // Objective contents for Phase 2: Guided Interactive Demo
  const getPhaseGuideContent = () => {
    const journalTask = activeTasks.find((t) => t.id === 'TSK-0101')
    const isJournalCompleted = journalTask && journalTask.progress >= journalTask.targetProgress

    switch (phase) {
      case 'Pagi':
        return {
          stepBadge: 'PRAKTIK 1/4 · BABAK PAGI',
          title: 'Tugas Pertama: Fokus Pomodoro',
          instruction:
            'Pilih kartu Teknik Pomodoro (TEK_01) di tangan bawah, pastikan target tugas Review Jurnal terpilih, lalu klik tombol "Kerjakan!".',
          tip: 'Efek Pomodoro: -1 Energi, +3 Progres Tugas.',
          colorTone: 'from-amber-400 to-orange-500',
        }
      case 'Siang':
        return {
          stepBadge: 'PRAKTIK 2/4 · BABAK SIANG',
          title: 'Manajemen Stamina Siang Hari',
          instruction:
            'Energi mulai terkuras setelah beraktivitas. Kamu bisa memilih Istirahat Cepat (ikon cangkir) untuk memulihkan tenaga, atau memainkan kartu teknik keduamu.',
          tip: 'Jaga energi agar tidak drop ke 0 saat kuliah atau deadline tiba.',
          colorTone: 'from-sky-400 to-blue-500',
        }
      case 'Sore':
        return {
          stepBadge: 'PRAKTIK 3/4 · BABAK SORE',
          title: 'Tuntaskan & Kumpulkan Tugas!',
          instruction: isJournalCompleted
            ? 'Hebat! Progres tugas Review Jurnal sudah 100%! Klik tombol "KUMPULKAN" pada tugas tersebut di bar atas untuk mengumpulkan tugas.'
            : 'Mainkan kartu teknik lagi pada Review Jurnal hingga progres mencapai 4/4 (100%), lalu kumpulkan tugasmu!',
          tip: 'Tugas yang dikumpulkan tepat waktu akan mendapatkan nilai grade maksimal di akhir semester.',
          colorTone: 'from-emerald-400 to-teal-500',
        }
      case 'Malam':
        return {
          stepBadge: 'PRAKTIK 4/4 · BABAK MALAM',
          title: 'Evaluasi Harian & Istirahat Kos',
          instruction:
            'Malam hari adalah waktu evaluasi dan tidur kos. Pilih aksi Istirahat Malam atau lewati babak ini untuk menutup siklus hari pertama!',
          tip: 'Tidur kos malam memulihkan penuh energimu dan meredam stres untuk hari esok.',
          colorTone: 'from-purple-400 to-indigo-500',
        }
      default:
        return null
    }
  }

  const guide = getPhaseGuideContent()

  return (
    <>
      {/* Top Floating Controls Bar during Tutorial */}
      <div className="absolute top-3 right-6 z-40 flex items-center gap-3 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSkipTutorial}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-950/70 hover:bg-rose-900/90 border border-rose-500/50 hover:border-rose-400 text-rose-200 text-xs font-black tracking-wide shadow-lg cursor-pointer transition-all select-none backdrop-blur-md"
          title="Keluar dari tutorial dan kembali ke menu utama"
        >
          <LogOut size={13} />
          <span>LEWATI TUTORIAL</span>
        </motion.button>
      </div>

      {/* Phase 2: Guided Interactive Demo Floating Quest Helper */}
      <AnimatePresence>
        {tourCompleted && guide && !isCompletedModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-30 pointer-events-none select-none w-[680px] max-w-[92vw]"
          >
            <div className="rounded-xl bg-gradient-to-r from-[#0a2048]/95 via-[#061638]/95 to-[#082250]/95 border-2 border-amber-400/60 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md p-3 px-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
                  <Sparkles size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black tracking-widest text-amber-300 uppercase px-2 py-0.5 rounded bg-amber-400/20 border border-amber-300/40">
                      {guide.stepBadge}
                    </span>
                    <h4 className="text-xs font-black text-white">{guide.title}</h4>
                  </div>
                  <p className="text-xs text-slate-200 font-semibold mt-1 leading-snug">
                    {guide.instruction}
                  </p>
                  <p className="text-[11px] text-sky-300/90 font-bold mt-1">
                    💡 {guide.tip}
                  </p>
                </div>
              </div>

              {/* Malam quick finish button to trigger completion modal manually if desired */}
              {phase === 'Malam' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsCompletedModalOpen(true)}
                  className="pointer-events-auto shrink-0 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-black text-[11px] shadow-md cursor-pointer transition-all"
                >
                  Selesaikan ➔
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Modal */}
      <TutorialCompletionModal
        isOpen={isCompletedModalOpen}
        onStartNewRun={handleFinishToCharacterSelect}
        onReturnToMainMenu={handleFinishToMainMenu}
      />
    </>
  )
}
