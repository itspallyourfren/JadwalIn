import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

interface InitialPreloaderProps {
  onComplete: () => void
  freeze?: boolean
}

const CRITICAL_ASSETS = [
  '/assets/bg/bg_main_menu.webp',
  '/assets/bg/tabletop_game.webp',
  '/assets/logo/logo_jadwalin.webp',
  '/assets/char/mascot_anna.webp',
  '/assets/char/splash/splash_chr_01_raden.webp',
  '/assets/char/splash/splash_chr_02_nirmala.webp',
  '/assets/char/splash/splash_chr_03_celyn.webp',
  '/assets/char/splash/splash_chr_04_fabian.webp',
  '/assets/char/splash/splash_chr_05_divan.webp',
  '/assets/char/splash/splash_chr_06_sheva.webp',
  '/assets/cards/tek_01_pomodoro.webp',
  '/assets/cards/tek_02_task_chunking.webp',
  '/assets/cards/tek_03_temptation_bundling.webp',
  '/assets/cards/tek_04_zeigarnik.webp',
  '/assets/cards/tek_05_seinfeld.webp',
  '/assets/cards/tek_06_85_rule.webp',
  '/assets/cards/tek_07_ulysses.webp',
]

export function InitialPreloader({ onComplete, freeze = false }: InitialPreloaderProps) {
  const [progress, setProgress] = useState(freeze ? 68 : 0)
  const [statusText, setStatusText] = useState(
    freeze ? 'Menyiapkan Meja Belajar & Kartu Teknik...' : 'Menginisialisasi Modul Semester...'
  )

  useEffect(() => {
    // 1. Kick off parallel network asset pre-warming
    for (const src of CRITICAL_ASSETS) {
      const img = new Image()
      img.src = src
    }

    if (freeze) return

    // 2. Controlled 2.0s progress animation
    const startTime = performance.now()
    const duration = 2000 // 2.0 seconds

    let frameId: number

    const tick = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const ratio = Math.min(1, elapsed / duration)
      // Ease-out cubic curve for natural snappy loading feel
      const eased = 1 - Math.pow(1 - ratio, 3)
      const currentPct = Math.floor(eased * 100)

      setProgress(currentPct)

      if (currentPct < 35) {
        setStatusText('Menginisialisasi Modul Semester...')
      } else if (currentPct < 70) {
        setStatusText('Menyiapkan Meja Belajar & Kartu Teknik...')
      } else if (currentPct < 95) {
        setStatusText('Memuat Suasana Kampus & Musik Lo-Fi...')
      } else {
        setStatusText('Siap Memulai Perkuliahan!')
      }

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        // Complete loading: write session flag & fire callback after short breath
        try {
          sessionStorage.setItem('jadwalin_initial_loaded', '1')
        } catch {
          // ignore private browsing error
        }
        setTimeout(() => {
          onComplete()
        }, 180)
      }
    }

    frameId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(frameId)
    }
  }, [onComplete])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#2A1810] overflow-hidden select-none"
    >
      {/* Main Center Card */}
      <div className="relative z-10 flex flex-col items-center max-w-xl w-full px-8">
        {/* Mascot & Logo */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center mb-8"
        >
          <div className="relative mb-3">
            <img
              src="/assets/char/mascot_anna.webp"
              alt="Mascot Jadwal-In!"
              className="relative w-28 h-28 object-contain"
            />
          </div>

          <img
            src="/assets/logo/logo_jadwalin.webp"
            alt="Logo Jadwal-In!"
            className="w-56 h-auto object-contain"
          />
        </motion.div>

        {/* Flat Paper Progress Card */}
        <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col gap-4 shadow-md">
          {/* Status Label & Percentage */}
          <div className="flex items-center justify-between text-xs font-bold tracking-wider">
            <span className="text-[#5C3D28] flex items-center gap-2 font-black">
              <span className="inline-block w-2 h-2 rounded-full bg-[#2D6A4F]" />
              {statusText}
            </span>
            <span className="text-[#3D2614] font-black text-sm tracking-widest font-mono">
              {progress}%
            </span>
          </div>

          {/* Progress Bar Track */}
          <div className="relative w-full h-3 bg-[#EADBCE] rounded-full overflow-hidden border border-[#D4C3A3]">
            <motion.div
              className="h-full rounded-full bg-[#3D2614]"
              style={{ width: `${progress}%` }}
              transition={{ ease: 'linear', duration: 0.05 }}
            />
          </div>

          {/* Subtitle / Tip */}
          <div className="flex items-center justify-between text-[11px] text-[#8C6D53] pt-2 border-t-2 border-[#EADBCE] font-semibold">
            <span>Deckbuilding · Roguelike RPG Mahasiswa</span>
            <span>Memuat Aset v0.2.2.5</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
