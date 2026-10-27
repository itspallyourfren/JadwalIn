// src/prototypes/HazardStreakPrototype.tsx - Prototype 2: 3-Tier Danger Communication System
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertOctagon,
  AlertTriangle,
  ShieldAlert,
  Sparkles,
  Zap,
  Coffee,
} from 'lucide-react'
import { StatGauge } from '../components/StatGauge'

export interface HazardStreakPrototypeProps {
  onClose?: () => void
}

export const HazardStreakPrototype: React.FC<HazardStreakPrototypeProps> = () => {
  // Simulator Knobs State
  const [joy, setJoy] = useState(0)
  const [apathyStreak, setApathyStreak] = useState(3) // 3 out of 4 (1 step from Game Over!)
  const [stress, setStress] = useState(9)
  const [burnoutStreak, setBurnoutStreak] = useState(0)
  const [hoveredCardType, setHoveredCardType] = useState<'RESCUE' | 'REGULAR' | null>(null)
  const [showBlunderWarning, setShowBlunderWarning] = useState(false)

  // Determine Tiers
  const isApathyCritical = joy === 0 && apathyStreak >= 3 // Tier 3 (1 babak tersisa!)
  const isApathyDanger = joy === 0 && apathyStreak >= 1 // Tier 2 (Waspada!)
  const isBurnoutCritical = stress >= 10 && burnoutStreak >= 2

  const isExtremeDanger = isApathyCritical || isBurnoutCritical

  return (
    <div className="w-full h-full flex flex-col p-6 select-none relative font-sans overflow-hidden bg-[#1A0F0A] text-[#FAF6EE]">
      {/* 1. Control Panel Simulator Bar (Knobs & Sliders) */}
      <div className="w-full bg-[#26150B] border-2 border-[#8C6D53] rounded-2xl p-4 mb-4 flex items-center justify-between shrink-0 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#991B1B] text-white flex items-center justify-center font-black">
            <ShieldAlert size={20} />
          </div>
          <div>
            <h4 className="text-sm font-black uppercase text-[#D4AF37] tracking-wider">
              PANEL KONTROL SIMULATOR BAHAYA MAUT (3-TIER SYSTEM)
            </h4>
            <p className="text-[11px] text-[#D4C3A3]">
              Geser nilai untuk menguji visual bahaya pada HUD, panggung meja, dan proteksi anti-blunder
            </p>
          </div>
        </div>

        {/* Sliders Cluster */}
        <div className="flex items-center gap-6">
          {/* Joy & Streak Knob */}
          <div className="flex items-center gap-3 bg-[#1A0F0A] px-3.5 py-1.5 rounded-xl border border-[#5C3D24]">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-rose-300">JOY: {joy}/10</span>
              <input
                type="range"
                min="0"
                max="10"
                value={joy}
                onChange={(e) => {
                  const val = Number(e.target.value)
                  setJoy(val)
                  if (val > 0) setApathyStreak(0)
                  else if (apathyStreak === 0) setApathyStreak(1)
                }}
                className="w-24 accent-rose-500 cursor-pointer"
              />
            </div>
            {joy === 0 && (
              <div className="flex flex-col border-l border-[#5C3D24] pl-3">
                <span className="text-[10px] font-black text-amber-300">STREAK: {apathyStreak}/4</span>
                <input
                  type="range"
                  min="1"
                  max="4"
                  value={apathyStreak}
                  onChange={(e) => setApathyStreak(Number(e.target.value))}
                  className="w-20 accent-amber-500 cursor-pointer"
                />
              </div>
            )}
          </div>

          {/* Stress & Streak Knob */}
          <div className="flex items-center gap-3 bg-[#1A0F0A] px-3.5 py-1.5 rounded-xl border border-[#5C3D24]">
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-indigo-300">STRES: {stress}/10</span>
              <input
                type="range"
                min="0"
                max="10"
                value={stress}
                onChange={(e) => {
                  const val = Number(e.target.value)
                  setStress(val)
                  if (val < 10) setBurnoutStreak(0)
                  else if (burnoutStreak === 0) setBurnoutStreak(1)
                }}
                className="w-24 accent-indigo-500 cursor-pointer"
              />
            </div>
            {stress >= 10 && (
              <div className="flex flex-col border-l border-[#5C3D24] pl-3">
                <span className="text-[10px] font-black text-rose-400">STREAK: {burnoutStreak}/3</span>
                <input
                  type="range"
                  min="1"
                  max="3"
                  value={burnoutStreak}
                  onChange={(e) => setBurnoutStreak(Number(e.target.value))}
                  className="w-20 accent-rose-500 cursor-pointer"
                />
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setJoy(0)
              setApathyStreak(3)
              setStress(9)
              setBurnoutStreak(0)
            }}
            className="px-3 py-1.5 rounded-lg bg-[#5C3D24] hover:bg-[#8C6D53] text-[#FAF6EE] text-xs font-black cursor-pointer"
          >
            Reset Simulasi
          </button>
        </div>
      </div>

      {/* 2. Live Simulated Stage Tabletop */}
      <div className="flex-1 rounded-3xl bg-[#FAF6EE] border-4 border-[#8C6D53] relative overflow-hidden flex flex-col justify-between p-6 shadow-2xl text-[#3D2614]">
        {/* Tier 3: Pulsing Perimeter Warning Frame */}
        {isExtremeDanger && (
          <div className="absolute inset-0 border-6 border-dashed border-[#991B1B] animate-pulse pointer-events-none z-30" />
        )}

        {/* TopBar HUD Row */}
        <div className="w-full flex items-center justify-between pb-4 border-b-2 border-[#D4C3A3] shrink-0">
          {/* Avatar Mahasiswa with Stress/Apathy Status Marker */}
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-[#3D2614] bg-[#EADBCE]">
                <img src="/assets/char/chr_01_anna.webp" alt="Anna" className="w-full h-full object-cover" />
              </div>
              {isExtremeDanger && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-600 text-white font-black text-xs flex items-center justify-center animate-bounce">
                  !
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-black text-lg text-[#3D2614]">Anna Arisanti</h4>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#EADBCE] text-[#5C3D24]">
                  Ilmu Komunikasi
                </span>
              </div>
              <p className="text-xs text-[#8C6D52] font-semibold">
                Status Mental:{' '}
                {isApathyCritical
                  ? '🚨 AMBANG DROP OUT (APATIS AKUT)'
                  : isApathyDanger
                  ? '⚠️ KEHILANGAN MOTIVASI'
                  : 'Stabil & Siap Nugas'}
              </p>
            </div>
          </div>

          {/* Vitals Cluster */}
          <div className="flex items-center gap-4">
            <div className="w-36">
              <StatGauge label="Energi" value={7} type="energy" />
            </div>
            <div className="w-36">
              <StatGauge
                label="Joy"
                value={joy}
                type="joy"
                dangerBadge={
                  joy === 0
                    ? isApathyCritical
                      ? `🚨 KRITIS: [Babak ${apathyStreak}/4]`
                      : `⚠️ BAHAYA: [Babak ${apathyStreak}/4]`
                    : undefined
                }
              />
            </div>
            <div className="w-36">
              <StatGauge
                label="Stres"
                value={stress}
                type="stress"
                dangerBadge={
                  stress >= 10
                    ? isBurnoutCritical
                      ? `🚨 BURNOUT: [Babak ${burnoutStreak}/3]`
                      : `🔥 STRES: [Babak ${burnoutStreak}/3]`
                    : undefined
                }
              />
            </div>
            <div className="w-32">
              <StatGauge label="Beban" value={4} max={6} type="burden" />
            </div>
          </div>
        </div>

        {/* Center Study Desk Space */}
        <div className="flex-1 flex flex-col items-center justify-center relative my-2">
          {/* TIER 3: Sticky Emergency Alert Strip */}
          <AnimatePresence>
            {isExtremeDanger && (
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.95 }}
                className="w-full max-w-2xl bg-[#991B1B] text-white p-3.5 px-6 rounded-2xl shadow-xl border-2 border-rose-300 flex items-center justify-between gap-4 mb-4"
              >
                <div className="flex items-center gap-3">
                  <AlertOctagon size={26} className="text-amber-300 animate-pulse shrink-0" />
                  <div>
                    <h5 className="text-sm font-black tracking-wide uppercase">
                      PERINGATAN REKTORAT: SISA 1 BABAK SEBELUM DROP OUT!
                    </h5>
                    <p className="text-xs text-rose-100 font-medium leading-snug">
                      Joy berada di angka 0 selama 3 babak berturut-turut. Pulihkan Joy di babak ini atau semestermu resmi berakhir!
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-white text-[#991B1B] font-black text-xs shrink-0 shadow-sm">
                  AMBANG MAUT
                </span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Interactive Card Fan Simulator */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs font-black uppercase text-[#8C6D53] tracking-wider">
              Arahkan kursor ke kartu untuk melihat deteksi otomatis kartu penyelamat:
            </span>

            <div className="flex items-center justify-center gap-5 mt-2">
              {/* Kartu 1: Temptation Bundling (Kartu Penyelamat Joy) */}
              <div
                onMouseEnter={() => setHoveredCardType('RESCUE')}
                onMouseLeave={() => setHoveredCardType(null)}
                className={`w-52 p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  hoveredCardType === 'RESCUE'
                    ? 'bg-[#E8F5E9] border-[#2D6A4F] shadow-xl scale-105 ring-4 ring-[#2D6A4F]/30'
                    : 'bg-[#FAF6EE] border-[#D4C3A3] hover:border-[#2D6A4F]'
                }`}
              >
                {hoveredCardType === 'RESCUE' && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#2D6A4F] text-white font-black text-[10px] tracking-wider uppercase shadow-md flex items-center gap-1">
                    <Sparkles size={11} />
                    <span>AKSI PENYELAMAT!</span>
                  </div>
                )}
                <h5 className="font-black text-sm text-[#3D2614]">Temptation Bundling</h5>
                <p className="text-[11px] text-[#5C3D24] mt-1">Belajar sambil dengar podcast favorit.</p>
                <div className="mt-4 pt-2 border-t border-[#D4C3A3] flex items-center justify-between text-xs font-black">
                  <span className="text-[#2D6A4F] font-black text-sm">+2 Joy (Penyelamat)</span>
                  <span className="text-rose-700">-3 Energi</span>
                </div>
              </div>

              {/* Kartu 2: Pomodoro (Kartu Biasa - Tanpa Joy) */}
              <div
                onMouseEnter={() => setHoveredCardType('REGULAR')}
                onMouseLeave={() => setHoveredCardType(null)}
                className={`w-52 p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  hoveredCardType === 'REGULAR'
                    ? 'bg-[#FEE2E2] border-[#B91C1C] shadow-lg scale-105'
                    : 'bg-[#FAF6EE] border-[#D4C3A3] hover:border-[#8C6D53]'
                }`}
              >
                {hoveredCardType === 'REGULAR' && isExtremeDanger && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#B91C1C] text-white font-black text-[10px] tracking-wider uppercase shadow-md flex items-center gap-1">
                    <AlertTriangle size={11} />
                    <span>TIDAK MENAMBAH JOY</span>
                  </div>
                )}
                <h5 className="font-black text-sm text-[#3D2614]">Pomodoro Technique</h5>
                <p className="text-[11px] text-[#5C3D24] mt-1">Fokus nugas tanpa istirahat.</p>
                <div className="mt-4 pt-2 border-t border-[#D4C3A3] flex items-center justify-between text-xs font-black">
                  <span className="text-[#5C3D24]">0 Joy (Netral)</span>
                  <span className="text-emerald-700">+3 Progres</span>
                </div>
              </div>

              {/* Opsi 3: Tombol Kopi (Aksi Netral Selalu Aman) */}
              <div
                onClick={() => {
                  setJoy(3)
                  setApathyStreak(0)
                }}
                className="w-52 p-4 rounded-2xl border-2 border-[#D4AF37] bg-[#FEF3C7] hover:bg-[#FDE68A] transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#B45309]">
                    <Coffee size={18} />
                    <h5 className="font-black text-sm">Tombol Istirahat Kopi</h5>
                  </div>
                  <p className="text-[11px] text-[#5C3D24] mt-1">Aksi rehat santai di meja belajar.</p>
                </div>
                <div className="mt-4 pt-2 border-t border-[#FDE68A] text-xs font-black text-[#B45309]">
                  +3 Energi, -2 Stres (Aman)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Execution Bar with Safety Net Guard */}
        <div className="w-full pt-4 border-t-2 border-[#D4C3A3] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2 text-xs font-bold text-[#5C3D24]">
            <span>Status Aksi:</span>
            {hoveredCardType === 'RESCUE' ? (
              <span className="text-emerald-700 font-black">Aksi ini akan menyelamatkanmu dari bahaya Apatis!</span>
            ) : hoveredCardType === 'REGULAR' && isExtremeDanger ? (
              <span className="text-rose-700 font-black">Aksi ini tidak menaikkan Joy dan berisiko Game Over!</span>
            ) : (
              <span>Pilih kartu belajar atau istirahat di atas.</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (isExtremeDanger && hoveredCardType !== 'RESCUE') {
                  setShowBlunderWarning(true)
                } else {
                  alert('Aksi aman berhasil dieksekusi!')
                }
              }}
              className={`px-8 py-3.5 rounded-xl font-black text-sm cursor-pointer shadow-md flex items-center gap-2 transition-all ${
                hoveredCardType === 'RESCUE'
                  ? 'bg-[#2D6A4F] text-white hover:bg-[#1B4332]'
                  : isExtremeDanger
                  ? 'bg-[#991B1B] text-white hover:bg-rose-900 animate-pulse'
                  : 'bg-[#3D2614] text-[#FAF6EE] hover:bg-[#5C3D24]'
              }`}
            >
              <Zap size={18} />
              <span>
                {hoveredCardType === 'RESCUE'
                  ? 'EKSEKUSI AKSI PENYELAMAT'
                  : isExtremeDanger
                  ? 'EKSEKUSI AKSI BERISIKO'
                  : 'EKSEKUSI GILIRAN'}
              </span>
            </button>
          </div>
        </div>

        {/* Safety Net Blunder Warning Modal */}
        {showBlunderWarning && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center p-6 z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-[520px] max-w-full bg-[#FAF6EE] border-4 border-[#991B1B] rounded-3xl p-7 text-center shadow-2xl text-[#3D2614]"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-100 border border-rose-300 text-rose-700 flex items-center justify-center mx-auto mb-3">
                <AlertOctagon size={32} />
              </div>
              <h4 className="text-xl font-black text-[#991B1B] mb-2">TUNGGU! YAKIN TETAP EKSEKUSI?</h4>
              <p className="text-xs text-[#5C3D24] leading-relaxed mb-6">
                Kartu yang kamu pilih <strong>tidak memulihkan Joy</strong>. Karena Joy sudah bernilai 0 selama 3 babak berturut-turut, menyelesaikan giliran ini akan langsung memicu <strong>GAME OVER: Apathy Drop-Out (END_08)</strong>!
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setShowBlunderWarning(false)}
                  className="px-6 py-2.5 rounded-xl bg-[#2D6A4F] text-white font-black text-xs hover:bg-[#1B4332] cursor-pointer"
                >
                  ◀ Batal & Pilih Kartu Penyelamat
                </button>
                <button
                  onClick={() => {
                    setShowBlunderWarning(false)
                    alert('Game Over! Pemain resmi Drop Out karena Apatis.')
                  }}
                  className="px-4 py-2.5 rounded-xl border border-rose-300 bg-rose-50 text-rose-800 font-bold text-xs hover:bg-rose-100 cursor-pointer"
                >
                  Tetap Eksekusi (Menyerah)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
