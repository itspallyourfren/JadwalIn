// src/components/TutorialGuide.tsx - Comprehensive Interactive UI Tour & Guided Sandbox
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { driver, type Driver, type DriveStep } from 'driver.js'
import 'driver.js/dist/driver.css'
import { LogOut, Sparkles } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import {
  INTERACTIVE_TUTORIAL_STEPS,
  getInteractiveTutorialSteps,
  getInteractiveTutorialLabels,
  type TutorialModalView,
} from './GameplayHelpTour'
import { LectureSlot } from './LectureSlot'
import { TutorialCompletionModal } from './TutorialCompletionModal'
import type { Phase, TaskRunState, TechniqueId } from '../data/types'
import { useGameStore } from '../store/useGameStore'
import { useSettingsStore } from '../store/useSettingsStore'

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
  const locale = useSettingsStore((s) => s.locale)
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

  // Click & key listener for PRACTICE_REST_OUTCOME step
  useEffect(() => {
    if (currentStep !== 'PRACTICE_REST_OUTCOME') return
    let dismissed = false

    const handleOutcomeDismiss = () => {
      if (dismissed) return
      dismissed = true
      soundManager.playSfx('click')
      useGameStore.getState().clearLastRestResult()
      setHasPracticedRest(true)
      if (driverInstanceRef.current?.isActive()) {
        driverInstanceRef.current.destroy()
        driverInstanceRef.current = null
      }
    }

    const handleClick = (e: MouseEvent | PointerEvent) => {
      const target = e.target as HTMLElement | null
      // Do not dismiss if the player is clicking the skip tour button
      if (target && (target.closest('#skip-tutorial-btn') || target.closest('button')?.textContent?.includes('TUTORIAL') || target.closest('button')?.textContent?.includes('教学') || target.closest('button')?.textContent?.includes('チュートリアル'))) {
        return
      }
      e.stopPropagation()
      handleOutcomeDismiss()
    }

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.stopPropagation()
        handleOutcomeDismiss()
      }
    }

    window.addEventListener('click', handleClick, true)
    window.addEventListener('pointerdown', handleClick, true)
    window.addEventListener('keydown', handleKey, true)
    return () => {
      window.removeEventListener('click', handleClick, true)
      window.removeEventListener('pointerdown', handleClick, true)
      window.removeEventListener('keydown', handleKey, true)
    }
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

    const stepsDef = getInteractiveTutorialSteps(locale)
    const labels = getInteractiveTutorialLabels(locale)
    const driveSteps: DriveStep[] = stepsDef.map((s) => ({
      element: s.element,
      popover: { title: s.title, description: s.description, side: s.side, align: s.align },
    }))

    const timer = setTimeout(() => {
      if (isCancelled) return
      window.scrollTo(0, 0)
      const driverObj = driver({
        animate: true, allowClose: false, allowKeyboardControl: false, allowScroll: false, smoothScroll: false,
        overlayOpacity: 0.72, overlayClickBehavior: 'none', stagePadding: 8, stageRadius: 12,
        popoverClass: 'crystal-driver-popover', nextBtnText: labels.next, prevBtnText: labels.prev,
        doneBtnText: labels.done, showProgress: true, progressText: labels.progress,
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
              element: '#task-pin-button-TSK-0103', title: 'Praktik 1/7: Taruh Tugas ke Meja',
              description: 'Klik tombol [+ TARUH DI MEJA] pada tugas Riset Audiens Digital agar tugas ini dipasang di slot mejamu!',
              side: 'left', align: 'center', badge: 'PRAKTIK 1/7 · TARUH TUGAS', bannerTitle: 'Taruh Tugas ke Slot Meja',
              instruction: 'Klik [+ TARUH DI MEJA] pada tugas Riset Audiens Digital di Laci Tugas.', tip: 'Meja dapat menampung maksimal 3 tugas aktif sekaligus agar fokus pikiranmu tidak terpecah.',
            }
          : {
              element: document.querySelector('#tutorial-empty-pin-slot-2') ? '#tutorial-empty-pin-slot-2' : '#tutorial-pin-slots',
              title: 'Praktik 1/7: Taruh Tugas Baru',
              description: 'Meja belajarmu memiliki 3 slot tugas, dan slot ke-3 masih kosong! Klik slot [+ AMBIL TUGAS] atau buka LACI TUGAS [TAB] untuk memilih tugas.',
              side: 'bottom', align: 'center', badge: 'PRAKTIK 1/7 · TARUH TUGAS', bannerTitle: 'Taruh Tugas ke Slot Meja',
              instruction: 'Klik slot kosong [+ AMBIL TUGAS [3]] atau buka Laci Tugas.', tip: 'Meja dapat menampung maksimal 3 tugas aktif sekaligus agar fokus pikiranmu tidak terpecah.',
            }
      case 'PRACTICE_ACTIVATE_TASK':
        return {
          element: document.querySelector('#tutorial-task-card-TSK-0101') ? '#tutorial-task-card-TSK-0101' : '#tutorial-pin-slots',
          title: 'Praktik 2/7: Aktifkan Tugas sebagai Target',
          description: 'Klik kartu tugas Review Jurnal di meja belajar untuk menjadikannya sasaran aksi belajarmu (ditandai border tembaga dan sticky note [SEDANG DIKERJAKAN]).',
          side: 'bottom', align: 'start', badge: 'PRAKTIK 2/7 · TARGET TUGAS', bannerTitle: 'Tanda & Cara Aktifkan Tugas',
          instruction: 'Klik kartu tugas Review Jurnal di meja belajar.', tip: 'Tugas yang aktif ditandai border tembaga serta sticky note [SEDANG DIKERJAKAN].',
        }
      case 'PRACTICE_REROLL':
        return {
          element: '#tutorial-reroll', title: 'Praktik 3/7: Cari Ide Lain [R]',
          description: 'Jika kartu di tanganmu kurang cocok atau biaya energinya berat, kamu punya kuota 2x sehari untuk mencari ide lain! Klik tombol Cari Ide Lain [R] sekarang.',
          side: 'top', align: 'center', badge: 'PRAKTIK 3/7 · CARI IDE LAIN', bannerTitle: 'Kocok Ulang Kartu di Tangan',
          instruction: 'Klik tombol Cari Ide Lain [R] di bawah tangan kartu.', tip: 'Kuota 2x Cari Ide Lain diisi ulang otomatis setiap awal waktu Pagi.',
        }
      case 'PRACTICE_REST':
        return {
          element: '#tutorial-rest-button', title: 'Praktik 4/7: Pilih Istirahat Sejenak',
          description: 'Aksi jeda santai tanpa kartu: memulihkan +3 Energi dan meredakan -2 Stres. Klik tombol Istirahat Sejenak di sebelah tombol eksekusi!',
          side: 'top', align: 'center', badge: 'PRAKTIK 4/7 · ISTIRAHAT SEJENAK', bannerTitle: 'Pemulihan Energi & Meredakan Stres',
          instruction: 'Pilih tombol Istirahat Sejenak di sebelah tombol eksekusi.', tip: 'Istirahat sejenak memulihkan +3 Energi dan membuang -2 Stres.',
        }
      case 'PRACTICE_EXECUTE_REST':
        return {
          element: '#tutorial-execute-button', title: 'Praktik 4/7: Jalankan Istirahat Sejenak',
          description: 'Tombol tengah kini berubah menjadi ISTIRAHAT SEJENAK! Klik untuk menikmati istirahat dan melihat catatan santai karaktermu.',
          side: 'top', align: 'center', badge: 'PRAKTIK 4/7 · ISTIRAHAT SEJENAK', bannerTitle: 'Jalankan Istirahat Sejenak',
          instruction: 'Tekan tombol ISTIRAHAT SEJENAK di tengah meja.', tip: 'Istirahat yang cukup adalah kunci agar kamu tidak tumbang (burnout) di tengah jalan.',
        }
      case 'PRACTICE_REST_OUTCOME':
        return {
          element: '#tutorial-rest-outcome-card', title: 'Praktik 5/7: Catatan Hasil Istirahat',
          description: 'Inilah pop-up hasil istirahatmu! Setiap istirahat memulihkan Energi sekaligus memicu cerita santai ringan khas mahasiswa. Klik pop-up ini (atau tekan ESC) untuk menutupnya.',
          side: 'bottom', align: 'center', badge: 'PRAKTIK 5/7 · HASIL ISTIRAHAT', bannerTitle: 'Catatan Hasil Istirahat',
          instruction: 'Klik pop-up hasil istirahat atau tekan [ESC] untuk menutup.', tip: 'Energimu kini sudah terisi kembali untuk sesi nugas berikutnya.',
        }
      case 'SELECT_POMODORO':
        return {
          element: document.querySelector('#tutorial-card-TEK_01')
            ? '#tutorial-card-TEK_01'
            : document.querySelector('[id^="tutorial-card-TEK_01"]')
            ? '[id^="tutorial-card-TEK_01"]'
            : '#tutorial-hand-cards',
          title: 'Praktik 6/7: Pilih Kartu Pomodoro',
          description: 'Saatnya nugas! Klik kartu Pomodoro Technique di tanganmu untuk menguncinya di meja belajar sebagai rencana aksi giliran ini.',
          side: 'top', align: 'center', badge: 'PRAKTIK 6/7 · PILIH KARTU', bannerTitle: 'Tugas Pertama: Fokus Pomodoro',
          instruction: 'Pilih kartu Pomodoro Technique di tangan bawah.', tip: 'Makin tinggi tabungan pemahaman materimu, makin cepat persentase tugasmu merayap naik!',
        }
      case 'EXECUTE_POMODORO':
        return {
          element: '#tutorial-execute-button', title: 'Praktik 6/7: Jalankan Rencana Belajar',
          description: 'Klik tombol jalankan rencana yang kini menyala untuk menerapkan Pomodoro ke tugas Review Jurnal dan menuntaskan progresnya hingga 100%!',
          side: 'top', align: 'center', badge: 'PRAKTIK 6/7 · JALANKAN RENCANA', bannerTitle: 'Jalankan Rencana Belajar',
          instruction: 'Tekan tombol JALANKAN RENCANA di tengah meja.', tip: 'Aksi ini langsung menuntaskan progres tugas Review Jurnal hingga 100% tuntas siap kumpul.',
        }
      case 'CLICK_TURN_IN':
        return {
          element: '#tutorial-turnin-button', title: 'Praktik 7/7: Kumpulkan Tugas 100%!',
          description: 'Tugas Review Jurnal telah mencapai progres 100%! Klik tombol "Kumpulkan Sekarang!" pada notifikasi di pojok kanan atas untuk menyerahkannya ke dosen.',
          side: 'left', align: 'start',
        }
      case 'CONFIRM_TURN_IN':
        return {
          element: '#tutorial-confirm-turnin', title: 'Praktik 7/7: Kunci Nilai & Pemahaman',
          description: 'Saat dikumpulkan, poin pemahaman mata kuliah akan dikunci untuk penentuan Nilai Huruf (A–E) dan beban pikiran tugas ini langsung terangkat dari mejamu. Klik "Kumpulkan Sekarang!"!',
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
          id="skip-tutorial-btn"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => exitTour(() => { quitTutorialRun(); onQuit() })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF6EE] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#991B1B] text-xs font-black tracking-wide shadow-sm cursor-pointer transition-all select-none relative overflow-hidden flat-sheen"
          title={locale === 'id' ? 'Keluar dari tutorial dan kembali ke menu utama' : 'Exit tutorial and return to main menu'}
        >
          <LogOut size={13} />
          <span>
            {locale === 'id' ? 'LEWATI TUTORIAL' :
             locale === 'en-slang' ? 'SKIP TUTORIAL' :
             locale === 'zh' ? '跳过教学' :
             locale === 'ja' ? 'チュートリアルをスキップ' :
             locale === 'es-MX' ? 'SALTAR TUTORIAL' :
             'SKIP TUTORIAL'}
          </span>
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
            className="absolute top-20 left-1/2 -translate-x-1/2 z-[1000000001] pointer-events-none select-none w-[680px] max-w-[90%]"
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
