// src/prototypes/PrototypeShowcaseScreen.tsx - Dedicated Interactive Sandbox & Prototype Showcase
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, BookOpen, FlaskConical, ShieldAlert } from 'lucide-react'
import { DailyPlannerPrototype } from './DailyPlannerPrototype'
import { HazardStreakPrototype } from './HazardStreakPrototype'

export interface PrototypeShowcaseScreenProps {
  onBack: () => void
}

export const PrototypeShowcaseScreen: React.FC<PrototypeShowcaseScreenProps> = ({ onBack }) => {
  const [selectedPrototype, setSelectedPrototype] = useState<'PLANNER' | 'HAZARD'>('PLANNER')

  return (
    <div className="w-full h-full relative overflow-hidden bg-[#1A0F0A] flex flex-col justify-between font-sans select-none">
      {/* Top Navigation & Showcase Switcher Bar */}
      <div className="h-16 bg-[#26150B] border-b-2 border-[#8C6D53] px-6 flex items-center justify-between shrink-0 z-50 text-[#FAF6EE] shadow-md">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] border border-[#8C6D53] text-xs font-black cursor-pointer transition-all active:scale-95 flat-sheen"
            title="Kembali ke Menu Utama"
          >
            <ArrowLeft size={16} />
            <span>MENU UTAMA</span>
          </button>

          <div className="h-6 w-[1.5px] bg-[#5C3D24]" />

          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded-lg bg-[#D4AF37] text-[#26150B] flex items-center justify-center font-black">
              <FlaskConical size={16} />
            </span>
            <div>
              <h2 className="text-sm font-black tracking-wider uppercase text-[#FAF6EE]">
                LABORATORIUM PROTOTIPE FITUR JADWAL-IN
              </h2>
              <p className="text-[10px] text-[#D4C3A3]">
                Ruang uji interaktif independen tanpa memengaruhi data sesi game aktif
              </p>
            </div>
          </div>
        </div>

        {/* Prototype Switcher Tabs */}
        <div className="flex items-center gap-2 bg-[#1A0F0A] p-1 rounded-xl border border-[#5C3D24]">
          <button
            onClick={() => setSelectedPrototype('PLANNER')}
            className={`px-4 py-2 rounded-lg text-xs font-black tracking-wide cursor-pointer transition-all flex items-center gap-2 ${
              selectedPrototype === 'PLANNER'
                ? 'bg-[#8C6D53] text-[#FAF6EE] shadow-sm'
                : 'text-[#D4C3A3] hover:text-white hover:bg-[#3D2614]'
            }`}
          >
            <BookOpen size={14} className={selectedPrototype === 'PLANNER' ? 'text-[#D4AF37]' : ''} />
            <span>1. Agenda Pagi Terpadu (Daily Planner)</span>
          </button>

          <button
            onClick={() => setSelectedPrototype('HAZARD')}
            className={`px-4 py-2 rounded-lg text-xs font-black tracking-wide cursor-pointer transition-all flex items-center gap-2 ${
              selectedPrototype === 'HAZARD'
                ? 'bg-[#991B1B] text-white shadow-sm'
                : 'text-[#D4C3A3] hover:text-white hover:bg-[#3D2614]'
            }`}
          >
            <ShieldAlert size={14} className={selectedPrototype === 'HAZARD' ? 'text-amber-300' : ''} />
            <span>2. Indikator Bahaya Streak (3-Tier)</span>
          </button>
        </div>
      </div>

      {/* Main Sandbox Stage Area */}
      <div className="flex-1 w-full h-[calc(100%-4rem)] relative overflow-hidden">
        <AnimatePresence mode="wait">
          {selectedPrototype === 'PLANNER' ? (
            <motion.div
              key="proto-planner"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <DailyPlannerPrototype onClose={onBack} />
            </motion.div>
          ) : (
            <motion.div
              key="proto-hazard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <HazardStreakPrototype onClose={onBack} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
