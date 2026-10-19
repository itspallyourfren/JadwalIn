// src/components/TutorialGuide.tsx - Comprehensive Interactive UI Tour (with Live Pop-ups) & Guided Sandbox
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { driver, type Driver, type DriveStep } from 'driver.js'
import 'driver.js/dist/driver.css'
import { LogOut, Sparkles } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { INTERACTIVE_TUTORIAL_STEPS, type TutorialModalView } from './GameplayHelpTour'
import { LectureSlot } from './LectureSlot'
import { TutorialCompletionModal } from './TutorialCompletionModal'
import type { Phase, TaskRunState, TechniqueId } from '../data/types'
import { useGameStore } from '../store/useGameStore'

export interface TutorialGuideProps {
  phase: Phase
  cycle: number
  activeTasks: TaskRunState[]
  selectedCardId?: TechniqueId | null
  isTurnInModalOpen?: boolean
  onSetSidebarOpen?: (open: boolean) => void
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
  onSetSidebarOpen,
  onStartNewRun,
  onQuit,
}) => {
  const [tourCompleted, setTourCompleted] = useState(false)
  const [showLecturePreview, setShowLecturePreview] = useState(false)
  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false)
  const driverInstanceRef = useRef<Driver | null>(null)
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const currentModalViewRef = useRef<TutorialModalView>('NONE')

  const finishTutorialRun = useGameStore((s) => s.finishTutorialRun)
  const quitTutorialRun = useGameStore((s) => s.quitTutorialRun)

  const applyModalView = useCallback(
    (view: TutorialModalView) => {
      currentModalViewRef.current = view
      window.dispatchEvent(
        new CustomEvent('jadwalin:tutorial-char-modal', {
          detail: view === 'CHAR_MODAL',
        })
      )
      setShowLecturePreview(view === 'LECTURE_PREVIEW')
      onSetSidebarOpen?.(view === 'DOSSIER')
    },
    [onSetSidebarOpen]
  )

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

  // 1. Comprehensive 22-Step Driver.js UI & Live Pop-up Walkthrough on mount
  useEffect(() => {
    let isCancelled = false

    const navigateToStep = (targetIdx: number) => {
      if (isCancelled || !driverInstanceRef.current) return
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current)

      if (targetIdx < 0) return
      if (targetIdx >= INTERACTIVE_TUTORIAL_STEPS.length) {
        applyModalView('NONE')
        setTourCompleted(true)
        driverInstanceRef.current.destroy()
        return
      }

      const targetDef = INTERACTIVE_TUTORIAL_STEPS[targetIdx]
      const prevView = currentModalViewRef.current
      const nextView = targetDef.modalView

      if (prevView !== nextView) {
        applyModalView(nextView)
        const waitMs = nextView === 'DOSSIER' ? 280 : prevView === 'DOSSIER' ? 220 : 90
        stepTimerRef.current = setTimeout(() => {
          if (!isCancelled && driverInstanceRef.current) {
            driverInstanceRef.current.moveTo(targetIdx)
          }
        }, waitMs)
      } else {
        driverInstanceRef.current.moveTo(targetIdx)
      }
    }

    const driveSteps: DriveStep[] = INTERACTIVE_TUTORIAL_STEPS.map((step) => ({
      element: step.element,
      popover: {
        title: step.title,
        description: step.description,
        side: step.side,
        align: step.align,
      },
    }))

    const timer = setTimeout(() => {
      if (isCancelled) return

      const driverObj = driver({
        animate: true,
        allowClose: false,
        allowKeyboardControl: false,
        overlayOpacity: 0.72,
        overlayClickBehavior: 'none',
        stagePadding: 8,
        stageRadius: 12,
        popoverClass: 'crystal-driver-popover',
        nextBtnText: 'Lanjut ▶',
        prevBtnText: '◀ Kembali',
        doneBtnText: 'Mulai Praktik! ⚡',
        showProgress: true,
        progressText: 'Tahap {{current}} dari {{total}}',
        onPopoverRender: () => {
          soundManager.playSfx('open')
        },
        onNextClick: (_el, _step, { state }) => {
          const idx = state.activeIndex ?? 0
          navigateToStep(idx + 1)
        },
        onPrevClick: (_el, _step, { state }) => {
          const idx = state.activeIndex ?? 0
          navigateToStep(idx - 1)
        },
        onDoneClick: () => {
          applyModalView('NONE')
          setTourCompleted(true)
          driverObj.destroy()
        },
        onDestroyed: () => {
          if (!isCancelled) {
            applyModalView('NONE')
            setTourCompleted(true)
          }
        },
        steps: driveSteps,
      })

      driverInstanceRef.current = driverObj
      driverObj.drive(0)
    }, 80)

    return () => {
      isCancelled = true
      clearTimeout(timer)
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current)
      applyModalView('NONE')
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
  }, [applyModalView])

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
        title = 'Praktik 1/4: Pilih Kartu Pomodoro'
        description =
          'Klik kartu Pomodoro Technique (TEK_01) di tanganmu (-1 Energi, +3 Progres Dasar). Perhatikan Kotak Detail di kanan berubah menjadi TERKUNCI DI MEJA dan tombol eksekusi di tengah langsung menyala!'
        side = 'top'
        align = 'center'
        break

      case 'EXECUTE_POMODORO':
        targetElement = '#tutorial-execute-button'
        title = 'Praktik 2/4: Eksekusi Kartu (AKSI TERPILIH)'
        description =
          'Klik tombol eksekusi yang kini menyala untuk menerapkan Pomodoro ke tugas Review Jurnal Media Massa dan menuntaskan progresnya hingga 100%!'
        side = 'top'
        align = 'center'
        break

      case 'CLICK_TURN_IN':
        targetElement = '#tutorial-turnin-button'
        title = 'Praktik 3/4: Kumpulkan Tugas 100%!'
        description =
          'Tugas Review Jurnal telah mencapai progres 100%! Klik tombol "Kumpulkan Sekarang" pada pop-up notifikasi di pojok kanan atas untuk menyerahkannya ke dosen.'
        side = 'left'
        align = 'start'
        break

      case 'CONFIRM_TURN_IN':
        targetElement = '#tutorial-confirm-turnin'
        title = 'Praktik 4/4: Kunci Pemahaman & Nilai'
        description =
          'Saat dikumpulkan, poin pemahaman mata kuliah saat ini akan dikunci untuk penentuan Nilai Huruf (A–E) dan beban mental tugas ini langsung terangkat dari pundakmu. Klik "Kumpulkan Tugas"!'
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
    applyModalView('NONE')
    if (driverInstanceRef.current?.isActive()) {
      driverInstanceRef.current.destroy()
      driverInstanceRef.current = null
    }
    quitTutorialRun()
    onQuit()
  }

  const handleFinishToCharacterSelect = () => {
    soundManager.playSfx('click')
    applyModalView('NONE')
    if (driverInstanceRef.current?.isActive()) {
      driverInstanceRef.current.destroy()
      driverInstanceRef.current = null
    }
    finishTutorialRun()
    onStartNewRun()
  }

  const handleFinishToMainMenu = () => {
    soundManager.playSfx('click')
    applyModalView('NONE')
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
          stepBadge: 'PRAKTIK 1/4 · PILIH KARTU',
          title: 'Tugas Pertama: Fokus Pomodoro',
          instruction: 'Pilih kartu Teknik Pomodoro (TEK_01) di tangan bawah.',
          tip: 'Rumus Progres = Progres Dasar × (1 + Pemahaman/100) × Pengali Stres.',
        }
      case 'EXECUTE_POMODORO':
        return {
          stepBadge: 'PRAKTIK 2/4 · EKSEKUSI TEKNIK',
          title: 'Jalankan Teknik Belajar',
          instruction: 'Tekan tombol Eksekusi di tengah untuk menerapkan kartu Pomodoro.',
          tip: 'Aksi ini langsung menuntaskan progres tugas Review Jurnal hingga 100%.',
        }
      case 'CLICK_TURN_IN':
      case 'CONFIRM_TURN_IN':
        return null
      default:
        return null
    }
  }

  const banner = getStepBannerContent()

  return (
    <>
      {/* Simulated Mandatory Lecture Pop-up during Tutorial Tour Step 9 */}
      {showLecturePreview && (
        <div className="pointer-events-none">
          <LectureSlot onAttend={() => {}} onSkip={() => {}} absenceCount={0} />
        </div>
      )}

      {/* Top Floating Controls Bar during Tutorial */}
      <div className="absolute top-3 right-6 z-[1000000001] flex items-center gap-3 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSkipTutorial}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6EE] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#991B1B] text-xs font-black tracking-wide shadow-sm cursor-pointer transition-all select-none relative overflow-hidden flat-sheen"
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
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-[1000000001] pointer-events-none select-none w-[680px] max-w-[92vw]"
          >
            <div className="rounded-xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xl p-3 px-4 flex items-center justify-between gap-4 text-[#3D2614]">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#B45309] shrink-0 mt-0.5">
                  <Sparkles size={16} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black tracking-widest text-[#B45309] uppercase px-2 py-0.5 rounded bg-[#FEF3C7] border border-[#FDE68A]">
                      {banner.stepBadge}
                    </span>
                    <h4 className="text-xs font-black text-[#3D2614]">{banner.title}</h4>
                  </div>
                  <p className="text-xs text-[#5C3D24] font-medium mt-1 leading-snug">
                    {banner.instruction}
                  </p>
                  <p className="text-[11px] text-[#8C6D52] font-bold mt-1">
                    💡 {banner.tip}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Modal with Win Standards & Formulas */}
      <TutorialCompletionModal
        isOpen={isCompletedModalOpen}
        onStartNewRun={handleFinishToCharacterSelect}
        onReturnToMainMenu={handleFinishToMainMenu}
      />
    </>
  )
}
