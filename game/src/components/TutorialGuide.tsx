// src/components/TutorialGuide.tsx - Driver.js 8-Step UI Tour & Interactive Guided Sandbox
import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { driver, type Driver } from 'driver.js'
import 'driver.js/dist/driver.css'
import { LogOut, Sparkles } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { TutorialCompletionModal } from './TutorialCompletionModal'
import type { Phase, TaskRunState, TechniqueId } from '../data/types'
import { useGameStore } from '../store/useGameStore'

export interface TutorialGuideProps {
  phase: Phase
  cycle: number
  activeTasks: TaskRunState[]
  selectedCardId?: TechniqueId | null
  isTurnInModalOpen?: boolean
  onStartNewRun: () => void
  onQuit: () => void
}

export type TutorialInteractiveStep =
  | 'TOUR'
  | 'SELECT_POMODORO'
  | 'EXECUTE_POMODORO'
  | 'CLICK_TURN_IN'
  | 'CONFIRM_TURN_IN'
  | 'COMPLETED'

export const TutorialGuide: React.FC<TutorialGuideProps> = ({
  activeTasks,
  selectedCardId = null,
  isTurnInModalOpen = false,
  onStartNewRun,
  onQuit,
}) => {
  const [tourCompleted, setTourCompleted] = useState(false)
  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false)
  const driverInstanceRef = useRef<Driver | null>(null)

  const finishTutorialRun = useGameStore((s) => s.finishTutorialRun)
  const quitTutorialRun = useGameStore((s) => s.quitTutorialRun)

  const journalTask = activeTasks.find((t) => t.id === 'TSK-0101')
  const isJournalCompleted = !journalTask || journalTask.status === 'COMPLETED'
  const isJournalReady = journalTask && journalTask.progress >= journalTask.targetProgress

  const currentStep: TutorialInteractiveStep = !tourCompleted
    ? 'TOUR'
    : isJournalCompleted
    ? 'COMPLETED'
    : isTurnInModalOpen
    ? 'CONFIRM_TURN_IN'
    : isJournalReady
    ? 'CLICK_TURN_IN'
    : selectedCardId === 'TEK_01'
    ? 'EXECUTE_POMODORO'
    : 'SELECT_POMODORO'

  // 1. Initial 8-Step Driver.js UI Walkthrough on mount
  useEffect(() => {
    let isCancelled = false

    const timer = setTimeout(() => {
      if (isCancelled) return

      const driverObj = driver({
        animate: true,
        allowClose: false,
        allowKeyboardControl: false,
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
              title: 'Tombol Eksekusi Aksi (Anti-Skip)',
              description:
                'Tombol utama untuk menjalankan aksi. Tombol otomatis terkunci redup (PILIH AKSI DULU) agar babak tidak sengaja terlewat. Tombol baru menyala aktif (AKSI TERPILIH) setelah kartu atau istirahat dipilih!',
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
      if (driverInstanceRef.current) {
        try {
          driverInstanceRef.current.destroy()
        } catch {
          // ignore
        }
        driverInstanceRef.current = null
      }
      document.body.classList.remove('driver-active', 'driver-fade', 'driver-simple', 'driver-no-scroll')
      document.querySelectorAll('.driver-overlay, .driver-popover').forEach((el) => el.remove())
    }
  }, [])

  // 2. Interactive Phase Step Spotlight via Driver.js
  useEffect(() => {
    if (!tourCompleted) return

    if (currentStep === 'COMPLETED') {
      if (driverInstanceRef.current?.isActive()) {
        driverInstanceRef.current.destroy()
        driverInstanceRef.current = null
      }
      setIsCompletedModalOpen(true)
      return
    }

    let targetElement = ''
    let title = ''
    let description = ''
    let side: 'top' | 'bottom' | 'left' | 'right' = 'top'
    let align: 'start' | 'center' | 'end' = 'center'

    switch (currentStep) {
      case 'SELECT_POMODORO':
        targetElement = '#tutorial-card-TEK_01'
        title = '1. Pilih Kartu Pomodoro'
        description =
          'Klik kartu Pomodoro Technique (TEK_01) di tanganmu (-3 Energi, +9 Progres). Perhatikan tombol eksekusi di tengah yang awalnya redup (PILIH AKSI DULU) langsung aktif menyala (AKSI TERPILIH)!'
        side = 'top'
        align = 'center'
        break

      case 'EXECUTE_POMODORO':
        targetElement = '#tutorial-execute-button'
        title = '2. Eksekusi Kartu (AKSI TERPILIH)'
        description =
          'Tombol eksekusi kini telah aktif menyala. Tekan tombol ini untuk menjalankan Pomodoro Technique dan menuntaskan tugas Review Jurnal!'
        side = 'top'
        align = 'center'
        break

      case 'CLICK_TURN_IN':
        targetElement = '#tutorial-turnin-button'
        title = '3. Kumpulkan Tugas Selesai!'
        description =
          'Hebat! Tugas Review Jurnal telah mencapai target 100%! Klik tombol "Kumpulkan Sekarang" pada notifikasi di pojok kanan atas untuk menyerahkan tugas ke dosen.'
        side = 'left'
        align = 'start'
        break

      case 'CONFIRM_TURN_IN':
        targetElement = '#tutorial-confirm-turnin'
        title = '4. Konfirmasi Pengumpulan'
        description =
          'Klik tombol "Kumpulkan Tugas" untuk menyerahkan tugas secara resmi, mengunci nilai, dan menuntaskan tugas pertamamu!'
        side = 'top'
        align = 'center'
        break
    }

    if (!targetElement) return

    let attempts = 0
    let retryTimer: ReturnType<typeof setTimeout> | null = null

    const highlightStep = () => {
      const el = document.querySelector(targetElement)
      if (!el) {
        if (attempts < 5) {
          attempts++
          retryTimer = setTimeout(highlightStep, 60)
        }
        return
      }

      if (driverInstanceRef.current?.isActive()) {
        driverInstanceRef.current.destroy()
      }

      const interactiveDriver = driver({
        animate: true,
        allowClose: false,
        allowKeyboardControl: false,
        overlayOpacity: 0.65,
        overlayClickBehavior: 'none',
        stagePadding: 8,
        stageRadius: 12,
        popoverClass: 'crystal-driver-popover interactive-step-popover',
        showButtons: [],
        onPopoverRender: () => {
          soundManager.playSfx('open')
        },
      })

      driverInstanceRef.current = interactiveDriver
      interactiveDriver.highlight({
        element: targetElement,
        popover: {
          title,
          description,
          side,
          align,
          showButtons: [],
        },
      })
    }

    const timer = setTimeout(highlightStep, 100)

    return () => {
      clearTimeout(timer)
      if (retryTimer) clearTimeout(retryTimer)
    }
  }, [tourCompleted, currentStep])

  const handleSkipTutorial = () => {
    soundManager.playSfx('click')
    if (driverInstanceRef.current?.isActive()) {
      driverInstanceRef.current.destroy()
      driverInstanceRef.current = null
    }
    quitTutorialRun()
    onQuit()
  }

  const handleFinishToCharacterSelect = () => {
    soundManager.playSfx('click')
    if (driverInstanceRef.current?.isActive()) {
      driverInstanceRef.current.destroy()
      driverInstanceRef.current = null
    }
    finishTutorialRun()
    onStartNewRun()
  }

  const handleFinishToMainMenu = () => {
    soundManager.playSfx('click')
    if (driverInstanceRef.current?.isActive()) {
      driverInstanceRef.current.destroy()
      driverInstanceRef.current = null
    }
    quitTutorialRun()
    onQuit()
  }

  const getStepBannerContent = () => {
    switch (currentStep) {
      case 'SELECT_POMODORO':
        return {
          stepBadge: 'PRAKTIK 1/3 · PILIH KARTU',
          title: 'Tugas Pertama: Fokus Pomodoro',
          instruction: 'Pilih kartu Teknik Pomodoro (TEK_01) di tangan bawah.',
          tip: 'Efek Pomodoro: -1 Energi, +3 Progres Tugas.',
        }
      case 'EXECUTE_POMODORO':
        return {
          stepBadge: 'PRAKTIK 2/3 · EKSEKUSI TEKNIK',
          title: 'Jalankan Teknik Belajar',
          instruction: 'Tekan tombol "Kerjakan!" untuk menerapkan kartu Pomodoro.',
          tip: 'Aksi ini akan meningkatkan progres tugas Review Jurnal secara instan.',
        }
      case 'CLICK_TURN_IN':
      case 'CONFIRM_TURN_IN':
        // TaskReadyPopup and TurnInModal already present focused UI; avoid overlapping top banner
        return null
      default:
        return null
    }
  }

  const banner = getStepBannerContent()

  return (
    <>
      {/* Top Floating Controls Bar during Tutorial */}
      <div className="absolute top-3 right-6 z-[1000000001] flex items-center gap-3 pointer-events-auto">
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

      {/* Floating Quest Helper Banner */}
      <AnimatePresence>
        {tourCompleted && banner && !isCompletedModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-[1000000001] pointer-events-none select-none w-[680px] max-w-[92vw]"
          >
            <div className="rounded-xl bg-gradient-to-r from-[#0a2048]/95 via-[#061638]/95 to-[#082250]/95 border-2 border-amber-400/60 shadow-[0_8px_30px_rgba(0,0,0,0.6)] backdrop-blur-md p-3 px-4 flex items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 shrink-0 mt-0.5">
                  <Sparkles size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-black tracking-widest text-amber-300 uppercase px-2 py-0.5 rounded bg-amber-400/20 border border-amber-300/40">
                      {banner.stepBadge}
                    </span>
                    <h4 className="text-xs font-black text-white">{banner.title}</h4>
                  </div>
                  <p className="text-xs text-slate-200 font-semibold mt-1 leading-snug">
                    {banner.instruction}
                  </p>
                  <p className="text-[11px] text-sky-300/90 font-bold mt-1">
                    💡 {banner.tip}
                  </p>
                </div>
              </div>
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
