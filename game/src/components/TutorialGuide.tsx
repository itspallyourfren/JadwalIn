// src/components/TutorialGuide.tsx - Comprehensive Interactive UI Tour & Guided Sandbox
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
  isRestSelected?: boolean
  isSidebarOpen?: boolean
  isTurnInModalOpen?: boolean
  onSetSidebarOpen?: (open: boolean) => void
  onStartNewRun: () => void
  onQuit: () => void
}

export type TutorialInteractiveStep =
  | 'TOUR'
  | 'PRACTICE_PIN_TASK'
  | 'PRACTICE_ACTIVATE_TASK'
  | 'PRACTICE_REROLL'
  | 'PRACTICE_REST'
  | 'PRACTICE_EXECUTE_REST'
  | 'PRACTICE_REST_OUTCOME'
  | 'SELECT_POMODORO'
  | 'EXECUTE_POMODORO'
  | 'CLICK_TURN_IN'
  | 'CONFIRM_TURN_IN'
  | 'COMPLETED'

type StepDef = {
  element: string
  title: string
  description: string
  side: 'top' | 'bottom' | 'left' | 'right'
  align: 'start' | 'center' | 'end'
  badge?: string
  bannerTitle?: string
  instruction?: string
  tip?: string
}

export const TutorialGuide: React.FC<TutorialGuideProps> = ({
  activeTasks,
  selectedCardId = null,
  isRestSelected = false,
  isSidebarOpen = false,
  isTurnInModalOpen = false,
  onSetSidebarOpen,
  onStartNewRun,
  onQuit,
}) => {
  const currentRun = useGameStore((s) => s.currentRun)
  const finishTutorialRun = useGameStore((s) => s.finishTutorialRun)
  const quitTutorialRun = useGameStore((s) => s.quitTutorialRun)

  const [tourCompleted, setTourCompleted] = useState(false)
  const [showLecturePreview, setShowLecturePreview] = useState(false)
  const [isCompletedModalOpen, setIsCompletedModalOpen] = useState(false)
  const [hasPracticedActivateTask, setHasPracticedActivateTask] = useState(false)
  const [hasPracticedRest, setHasPracticedRest] = useState(false)
  const prevRestResultRef = useRef<boolean>(false)

  const driverInstanceRef = useRef<Driver | null>(null)
  const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const currentModalViewRef = useRef<TutorialModalView>('NONE')

  // Zero-scroll lock to prevent any element or window from shifting horizontally
  useEffect(() => {
    const lockScroll = () => {
      if (window.scrollX !== 0 || window.scrollY !== 0) window.scrollTo(0, 0)
      if (document.documentElement.scrollLeft !== 0) document.documentElement.scrollLeft = 0
      if (document.body.scrollLeft !== 0) document.body.scrollLeft = 0
      const container = document.getElementById('stage-viewport-container')
      if (container && container.scrollLeft !== 0) container.scrollLeft = 0
      const wrapper = document.getElementById('stage-viewport-wrapper')
      if (wrapper && wrapper.scrollLeft !== 0) wrapper.scrollLeft = 0
      const stage = document.getElementById('game-stage')
      if (stage && stage.scrollLeft !== 0) stage.scrollLeft = 0
    }
    window.addEventListener('scroll', lockScroll, { capture: true, passive: true })
    return () => window.removeEventListener('scroll', lockScroll, { capture: true })
  }, [])

  useEffect(() => {
    const hasResult = Boolean(currentRun?.lastRestResult)
    if (prevRestResultRef.current && !hasResult) setHasPracticedRest(true)
    prevRestResultRef.current = hasResult
  }, [currentRun?.lastRestResult])

  useEffect(() => {
    if (tourCompleted) document.body.classList.add('driver-interactive-sandbox')
    else document.body.classList.remove('driver-interactive-sandbox')
    return () => document.body.classList.remove('driver-interactive-sandbox')
  }, [tourCompleted])

  const applyModalView = useCallback((view: TutorialModalView) => {
    window.scrollTo(0, 0)
    currentModalViewRef.current = view
    window.dispatchEvent(new CustomEvent('jadwalin:tutorial-char-modal', { detail: view === 'CHAR_MODAL' }))
    setShowLecturePreview(view === 'LECTURE_PREVIEW')
    onSetSidebarOpen?.(view === 'DOSSIER')
  }, [onSetSidebarOpen])

  const isTask3Pinned = (currentRun?.pinnedTaskIds ?? []).includes('TSK-0103')
  const hasRerolled = (currentRun?.rerollsLeft ?? 2) < 2
  const journalTask = activeTasks.find((t) => t.id === 'TSK-0101')
  const isJournalCompleted = !journalTask || journalTask.status === 'COMPLETED'
  const isJournalReady = journalTask && journalTask.progress >= journalTask.targetProgress

  useEffect(() => {
    if (tourCompleted && isTask3Pinned && isSidebarOpen) {
      const timer = setTimeout(() => { onSetSidebarOpen?.(false); window.scrollTo(0, 0) }, 350)
      return () => clearTimeout(timer)
    }
  }, [tourCompleted, isTask3Pinned, isSidebarOpen, onSetSidebarOpen])

  const currentStep: TutorialInteractiveStep = !tourCompleted
    ? 'TOUR'
    : isJournalCompleted
    ? 'COMPLETED'
    : isTurnInModalOpen
    ? 'CONFIRM_TURN_IN'
    : isJournalReady
    ? 'CLICK_TURN_IN'
    : !isTask3Pinned
    ? 'PRACTICE_PIN_TASK'
    : !hasPracticedActivateTask
    ? 'PRACTICE_ACTIVATE_TASK'
    : !hasRerolled
    ? 'PRACTICE_REROLL'
    : currentRun?.lastRestResult
    ? 'PRACTICE_REST_OUTCOME'
    : !hasPracticedRest
    ? isRestSelected ? 'PRACTICE_EXECUTE_REST' : 'PRACTICE_REST'
    : selectedCardId === 'TEK_01'
    ? 'EXECUTE_POMODORO'
    : 'SELECT_POMODORO'

  // Click listener for PRACTICE_ACTIVATE_TASK step
  useEffect(() => {
    if (currentStep !== 'PRACTICE_ACTIVATE_TASK') return
    const handleCardClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('#tutorial-task-card-TSK-0101') || target.closest('#tutorial-pin-slots')) {
        soundManager.playSfx('card')
        useGameStore.getState().setSelectedTaskId('TSK-0101')
        setHasPracticedActivateTask(true)
      }
    }
    window.addEventListener('click', handleCardClick, true)
    return () => window.removeEventListener('click', handleCardClick, true)
  }, [currentStep])

  // 1. Comprehensive 25-Step Driver.js UI Walkthrough on mount
  useEffect(() => {
    let isCancelled = false
    const navigateToStep = (targetIdx: number) => {
      window.scrollTo(0, 0)
      if (isCancelled || !driverInstanceRef.current) return
      if (stepTimerRef.current) clearTimeout(stepTimerRef.current)
      if (targetIdx < 0) return
      if (targetIdx >= INTERACTIVE_TUTORIAL_STEPS.length) {
        applyModalView('NONE'); setTourCompleted(true); driverInstanceRef.current.destroy(); return
      }
      const targetDef = INTERACTIVE_TUTORIAL_STEPS[targetIdx]
      const prevView = currentModalViewRef.current
      const nextView = targetDef.modalView
      if (prevView !== nextView) {
        applyModalView(nextView)
        const waitMs = nextView === 'DOSSIER' ? 280 : prevView === 'DOSSIER' ? 220 : 90
        stepTimerRef.current = setTimeout(() => {
          window.scrollTo(0, 0)
          if (!isCancelled && driverInstanceRef.current) driverInstanceRef.current.moveTo(targetIdx)
        }, waitMs)
      } else {
        driverInstanceRef.current.moveTo(targetIdx)
      }
    }

    const driveSteps: DriveStep[] = INTERACTIVE_TUTORIAL_STEPS.map((s) => ({
      element: s.element,
      popover: { title: s.title, description: s.description, side: s.side, align: s.align },
    }))

    const timer = setTimeout(() => {
      if (isCancelled) return
      window.scrollTo(0, 0)
      const driverObj = driver({
        animate: true, allowClose: false, allowKeyboardControl: false, allowScroll: false, smoothScroll: false,
        overlayOpacity: 0.72, overlayClickBehavior: 'none', stagePadding: 8, stageRadius: 12,
        popoverClass: 'crystal-driver-popover', nextBtnText: 'Lanjut ▶', prevBtnText: '◀ Kembali',
        doneBtnText: 'Mulai Praktik! ⚡', showProgress: true, progressText: 'Tahap {{current}} dari {{total}}',
        onPopoverRender: () => { window.scrollTo(0, 0); soundManager.playSfx('open') },
        onNextClick: (_el, _step, { state }) => navigateToStep((state.activeIndex ?? 0) + 1),
        onPrevClick: (_el, _step, { state }) => navigateToStep((state.activeIndex ?? 0) - 1),
        onDoneClick: () => { applyModalView('NONE'); setTourCompleted(true); driverObj.destroy() },
        onDestroyed: () => { if (!isCancelled) { applyModalView('NONE'); setTourCompleted(true) } },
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
        try { driverInstanceRef.current.destroy() } catch { /* ignore */ }
        driverInstanceRef.current = null
      }
      document.body.classList.remove('driver-active', 'driver-fade', 'driver-simple', 'driver-no-scroll')
      document.querySelectorAll('.driver-overlay, .driver-popover').forEach((el) => el.remove())
    }
  }, [applyModalView])

  const getStepDefinition = (): StepDef | null => {
    switch (currentStep) {
      case 'PRACTICE_PIN_TASK':
        return isSidebarOpen
          ? {
              element: '#task-pin-button-TSK-0103', title: 'Praktik 1/7: Sematkan Tugas ke Meja',
              description: 'Klik tombol [+ PIN KE MEJA] pada tugas TSK-0103 agar tugas ini dipasang di slot mejamu!',
              side: 'left', align: 'center', badge: 'PRAKTIK 1/7 · PIN TUGAS', bannerTitle: 'Sematkan Tugas ke Slot Meja',
              instruction: 'Klik [+ PIN KE MEJA] pada tugas TSK-0103 di Dossier.', tip: 'Meja dapat menampung maksimal 3 tugas aktif sekaligus.',
            }
          : {
              element: document.querySelector('#tutorial-empty-pin-slot-2') ? '#tutorial-empty-pin-slot-2' : '#tutorial-pin-slots',
              title: 'Praktik 1/7: Sematkan Tugas Baru',
              description: 'Meja belajarmu memiliki 3 slot tugas, dan slot ke-3 masih kosong! Klik slot [+ PIN TUGAS] atau buka DOSSIER [TAB] untuk memilih tugas.',
              side: 'bottom', align: 'center', badge: 'PRAKTIK 1/7 · PIN TUGAS', bannerTitle: 'Sematkan Tugas ke Slot Meja',
              instruction: 'Klik slot kosong [+ PIN TUGAS [3]] atau buka Dossier.', tip: 'Meja dapat menampung maksimal 3 tugas aktif sekaligus.',
            }
      case 'PRACTICE_ACTIVATE_TASK':
        return {
          element: document.querySelector('#tutorial-task-card-TSK-0101') ? '#tutorial-task-card-TSK-0101' : '#tutorial-pin-slots',
          title: 'Praktik 2/7: Aktifkan Tugas sebagai Target',
          description: 'TANDA TUGAS AKTIF: (1) Border emas tebal, (2) Strip emas di atas kartu, dan (3) Badge [TARGET AKTIF]! Klik kartu Review Jurnal (TSK-0101) di meja untuk memastikannya terpilih sebagai target belajar.',
          side: 'bottom', align: 'start', badge: 'PRAKTIK 2/7 · TARGET TUGAS', bannerTitle: 'Tanda & Cara Aktifkan Tugas',
          instruction: 'Klik kartu tugas Review Jurnal (TSK-0101) di meja belajar.', tip: 'Tugas yang aktif ditandai strip & border emas serta badge TARGET AKTIF.',
        }
      case 'PRACTICE_REROLL':
        return {
          element: '#tutorial-reroll', title: 'Praktik 3/7: Reroll Kartu Tangan',
          description: 'Jika kartu di tanganmu kurang cocok atau biaya energinya berat, kamu punya kuota 2x Reroll per cycle! Klik tombol Reroll [R] sekarang.',
          side: 'top', align: 'center', badge: 'PRAKTIK 3/7 · REROLL KARTU', bannerTitle: 'Kocok Ulang Kartu Tangan',
          instruction: 'Klik tombol Reroll [R] di bawah tangan kartu.', tip: 'Kuota 2x Reroll di-reset kembali setiap awal Pagi.',
        }
      case 'PRACTICE_REST':
        return {
          element: '#tutorial-rest-button', title: 'Praktik 4/7: Pilih Rehat Cepat',
          description: 'Aksi instan tanpa kartu: memulihkan +3 Energi dan -2 Stres. Klik tombol Rehat Cepat di sebelah tombol eksekusi!',
          side: 'top', align: 'center', badge: 'PRAKTIK 4/7 · REHAT MAHASISWA', bannerTitle: 'Pemulihan Energi & Stres Instan',
          instruction: 'Pilih tombol Rehat Cepat di sebelah tombol eksekusi.', tip: 'Rehat memulihkan +3 Energi dan membuang -2 Stres.',
        }
      case 'PRACTICE_EXECUTE_REST':
        return {
          element: '#tutorial-execute-button', title: 'Praktik 4/7: Eksekusi Rehat Mahasiswa',
          description: 'Tombol tengah kini berubah menjadi REHAT MAHASISWA! Klik untuk mengeksekusi rehat dan melihat pop-up hasil istirahatmu.',
          side: 'top', align: 'center', badge: 'PRAKTIK 4/7 · REHAT MAHASISWA', bannerTitle: 'Jalankan Rehat Mahasiswa',
          instruction: 'Tekan tombol REHAT MAHASISWA di tengah meja.', tip: 'Rehat menuntaskan babak dan menghasilkan catatan rehat santai.',
        }
      case 'PRACTICE_REST_OUTCOME':
        return {
          element: '#tutorial-rest-outcome-card', title: 'Praktik 5/7: Pop-up Hasil Rehat Mahasiswa',
          description: 'Inilah pop-up hasil rehat! Setiap rehat memulihkan vitalitas sekaligus memicu event istirahat ringan khas mahasiswa. Klik pop-up ini (atau tekan ESC) untuk menutupnya.',
          side: 'bottom', align: 'center', badge: 'PRAKTIK 5/7 · HASIL REHAT', bannerTitle: 'Notifikasi Hasil Rehat',
          instruction: 'Klik pop-up hasil rehat atau tekan [ESC] untuk menutup.', tip: 'Informasi hasil rehat mencatat stat vitalitas yang diperoleh.',
        }
      case 'SELECT_POMODORO':
        return {
          element: '#tutorial-card-TEK_01', title: 'Praktik 6/7: Pilih Kartu Pomodoro',
          description: 'Sekarang saatnya mengerjakan tugas! Klik kartu Pomodoro Technique (TEK_01) di tanganmu (-1 Energi, +3 Progres Dasar) untuk menguncinya di meja belajar.',
          side: 'top', align: 'center', badge: 'PRAKTIK 6/7 · PILIH KARTU', bannerTitle: 'Tugas Pertama: Fokus Pomodoro',
          instruction: 'Pilih kartu Teknik Pomodoro (TEK_01) di tangan bawah.', tip: 'Rumus Progres = Progres Dasar × (1 + Pemahaman/100) × Pengali Stres.',
        }
      case 'EXECUTE_POMODORO':
        return {
          element: '#tutorial-execute-button', title: 'Praktik 6/7: Eksekusi Kartu (AKSI TERPILIH)',
          description: 'Klik tombol eksekusi yang kini menyala untuk menerapkan Pomodoro ke tugas Review Jurnal Media Massa dan menuntaskan progresnya hingga 100%!',
          side: 'top', align: 'center', badge: 'PRAKTIK 6/7 · EKSEKUSI TEKNIK', bannerTitle: 'Jalankan Teknik Belajar',
          instruction: 'Tekan tombol Eksekusi di tengah untuk menerapkan Pomodoro.', tip: 'Aksi ini langsung menuntaskan progres tugas Review Jurnal hingga 100%.',
        }
      case 'CLICK_TURN_IN':
        return {
          element: '#tutorial-turnin-button', title: 'Praktik 7/7: Kumpulkan Tugas 100%!',
          description: 'Tugas Review Jurnal telah mencapai progres 100%! Klik tombol "Kumpulkan Sekarang" pada pop-up notifikasi di pojok kanan atas untuk menyerahkannya ke dosen.',
          side: 'left', align: 'start',
        }
      case 'CONFIRM_TURN_IN':
        return {
          element: '#tutorial-confirm-turnin', title: 'Praktik 7/7: Kunci Pemahaman & Nilai',
          description: 'Saat dikumpulkan, poin pemahaman mata kuliah saat ini akan dikunci untuk penentuan Nilai Huruf (A–E) dan beban mental tugas ini langsung terangkat dari pundakmu. Klik "Kumpulkan Tugas"!',
          side: 'top', align: 'center',
        }
      default:
        return null
    }
  }

  const stepDef = getStepDefinition()

  // 2. Interactive Phase Step Spotlight via Driver.js
  useEffect(() => {
    if (!tourCompleted) return
    if (currentStep === 'COMPLETED') {
      if (driverInstanceRef.current?.isActive()) { driverInstanceRef.current.destroy(); driverInstanceRef.current = null }
      setIsCompletedModalOpen(true); return
    }
    if (!stepDef) return

    let attempts = 0
    let retryTimer: ReturnType<typeof setTimeout> | null = null

    const highlightStep = () => {
      window.scrollTo(0, 0)
      const el = document.querySelector(stepDef.element)
      if (!el) {
        if (attempts < 6) { attempts++; retryTimer = setTimeout(highlightStep, 80) }
        return
      }

      if (driverInstanceRef.current?.isActive()) driverInstanceRef.current.destroy()
      const interactiveDriver = driver({
        animate: true, allowClose: false, allowKeyboardControl: false, allowScroll: false, smoothScroll: false,
        overlayOpacity: 0.65, overlayClickBehavior: 'none', stagePadding: 8, stageRadius: 12,
        popoverClass: 'crystal-driver-popover interactive-step-popover', showButtons: [],
        onPopoverRender: () => {
          window.scrollTo(0, 0)
          const c = document.getElementById('stage-viewport-container')
          if (c && c.scrollLeft !== 0) c.scrollLeft = 0
          const w = document.getElementById('stage-viewport-wrapper')
          if (w && w.scrollLeft !== 0) w.scrollLeft = 0
          const s = document.getElementById('game-stage')
          if (s && s.scrollLeft !== 0) s.scrollLeft = 0
          soundManager.playSfx('open')
        },
      })

      driverInstanceRef.current = interactiveDriver
      interactiveDriver.highlight({
        element: stepDef.element,
        popover: { title: stepDef.title, description: stepDef.description, side: stepDef.side, align: stepDef.align, showButtons: [] },
      })
    }

    const delay = isSidebarOpen && currentStep === 'PRACTICE_PIN_TASK' ? 350 : 100
    const timer = setTimeout(highlightStep, delay)
    return () => { clearTimeout(timer); if (retryTimer) clearTimeout(retryTimer) }
  }, [tourCompleted, currentStep, isSidebarOpen])

  const exitTour = (action: () => void) => {
    window.scrollTo(0, 0)
    soundManager.playSfx('click')
    applyModalView('NONE')
    if (driverInstanceRef.current?.isActive()) { driverInstanceRef.current.destroy(); driverInstanceRef.current = null }
    action()
  }

  return (
    <>
      {showLecturePreview && (
        <div className="pointer-events-none">
          <LectureSlot onAttend={() => {}} onSkip={() => {}} absenceCount={0} />
        </div>
      )}

      {/* Top Floating Skip Button */}
      <div className="absolute top-3 right-6 z-[1000000001] flex items-center gap-3 pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => exitTour(() => { quitTutorialRun(); onQuit() })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6EE] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#991B1B] text-xs font-black tracking-wide shadow-sm cursor-pointer transition-all select-none relative overflow-hidden flat-sheen"
          title="Keluar dari tutorial dan kembali ke menu utama"
        >
          <LogOut size={13} />
          <span>LEWATI TUTORIAL</span>
        </motion.button>
      </div>

      {/* Floating Quest Helper Banner */}
      <AnimatePresence>
        {tourCompleted && stepDef?.bannerTitle && !isCompletedModalOpen && (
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
                      {stepDef.badge}
                    </span>
                    <h4 className="text-xs font-black text-[#3D2614]">{stepDef.bannerTitle}</h4>
                  </div>
                  <p className="text-xs text-[#5C3D24] font-medium mt-1 leading-snug">{stepDef.instruction}</p>
                  <p className="text-[11px] text-[#8C6D52] font-bold mt-1">💡 {stepDef.tip}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completion Modal with Win Standards & Formulas */}
      <TutorialCompletionModal
        isOpen={isCompletedModalOpen}
        onStartNewRun={() => exitTour(() => { finishTutorialRun(); onStartNewRun() })}
        onReturnToMainMenu={() => exitTour(() => { quitTutorialRun(); onQuit() })}
      />
    </>
  )
}
