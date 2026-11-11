// src/components/AnnaAdvisorMemo.tsx - Contextual mini-advisor note on the desk
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { pickAnnaAdvice } from '../engine/annaAdvice';
import { ANNA_SPRITES } from '../data/annaSprites';
import { soundManager } from './AudioPlayer';

export const AnnaAdvisorMemo: React.FC = () => {
  const currentRun = useGameStore((s) => s.currentRun);
  const [isOpen, setIsOpen] = useState(false);

  if (!currentRun) return null;

  const advice = pickAnnaAdvice(currentRun);
  const mascotSrc = ANNA_SPRITES[advice.pose] || ANNA_SPRITES.default;

  return (
    <div className="relative pointer-events-auto select-none">
      {/* Sticky Note on Desk / Pin Badge */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          soundManager.playCue(isOpen ? 'close' : 'open');
          setIsOpen(!isOpen);
        }}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-md hover:border-[#8C6D53] transition-colors group cursor-pointer"
        title="Catatan Anna (Klik untuk saran belajar)"
      >
        <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#D4C3A3] bg-[#EADBCE]/50 shrink-0">
          <img src={mascotSrc} alt="Anna" className="w-full h-full object-cover object-top" />
        </div>
        <div className="flex flex-col text-left">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#A38262] leading-none flex items-center gap-1">
            <Sparkles size={11} className="text-amber-600" />
            <span>CATATAN ANNA</span>
          </span>
          <span className="text-xs font-black text-[#3D2614] leading-tight truncate max-w-[120px]">
            {advice.title}
          </span>
        </div>
        <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse ml-1" />
      </motion.button>

      {/* Pop-up Balloon Card */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.18 }}
            className="absolute bottom-full mb-2 left-0 w-80 p-3.5 rounded-2xl bg-[#FAF6EE] border-2 border-[#8C6D53] shadow-xl z-50 text-[#3D2614]"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#D4C3A3]/60 mb-2">
              <div className="flex items-center gap-2">
                <img
                  src={mascotSrc}
                  alt="Anna"
                  className="w-8 h-8 rounded-full border border-[#8C6D53] object-cover object-top bg-[#EADBCE]"
                />
                <div>
                  <h4 className="text-sm font-black leading-tight text-[#3D2614]">Anna</h4>
                  <span className="text-[11px] font-bold text-[#8C6D53] leading-none">
                    Teman Belajar
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  soundManager.playCue('close');
                  setIsOpen(false);
                }}
                className="p-1 rounded-lg hover:bg-[#EADBCE] text-[#8C6D53] cursor-pointer transition-colors"
                title="Tutup catatan"
              >
                <X size={16} />
              </button>
            </div>

            {/* Advice Content */}
            <div className="space-y-1">
              <h5 className="text-sm font-black text-amber-900 leading-snug">
                {advice.title}
              </h5>
              <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
                {advice.text}
              </p>
            </div>

            {/* Little pointer notch at bottom */}
            <div className="absolute top-full left-6 -mt-0.5 border-solid border-t-[#8C6D53] border-t-8 border-x-transparent border-x-8 border-b-0 w-0 h-0" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
