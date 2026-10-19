// src/components/GameplayBottomControls.tsx - Desk Bottom Controls: Reroll, Execute, and Rest
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Coffee, Play, Check } from 'lucide-react';
import type { TechniqueData } from '../data/types';

export interface GameplayBottomControlsProps {
  rerollsLeft: number;
  isTutorialMode: boolean;
  selectedCard: TechniqueData | null;
  selectedCardId: string | null;
  isRestSelected: boolean;
  isTimeBlocking: boolean;
  onReroll: () => void;
  onExecute: () => void;
  onCancelSelection: () => void;
  onToggleRest: () => void;
}

const GameplayBottomControlsComponent: React.FC<GameplayBottomControlsProps> = ({
  rerollsLeft,
  isTutorialMode,
  selectedCard,
  selectedCardId,
  isRestSelected,
  isTimeBlocking,
  onReroll,
  onExecute,
  onCancelSelection,
  onToggleRest,
}) => {
  const isRestDisabled = isTutorialMode;

  return (
    <div className="w-full flex items-center justify-center gap-12 mt-2 select-none relative z-20">
      {/* 1. REROLL (Circular Button) */}
      <div id="tutorial-reroll" className="flex flex-col items-center">
        <motion.button
          whileHover={rerollsLeft > 0 && !isTutorialMode ? { scale: 1.1 } : {}}
          whileTap={rerollsLeft > 0 && !isTutorialMode ? { scale: 0.92 } : {}}
          disabled={rerollsLeft <= 0 || isTutorialMode}
          onClick={onReroll}
          className={`w-18 h-18 rounded-full flex items-center justify-center transition-all select-none shadow-xl ${
            rerollsLeft <= 0 || isTutorialMode
              ? 'bg-slate-900 border-2 border-slate-700/60 opacity-40 grayscale cursor-not-allowed text-slate-500'
              : 'bg-gradient-to-b from-[#0e2c54] to-[#081836] border-2 border-sky-400 hover:border-amber-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] text-sky-300 cursor-pointer'
          }`}
          title={isTutorialMode ? 'Reroll dinonaktifkan dalam tutorial' : 'Kocok ulang kartu di tangan'}
        >
          <RotateCcw size={26} className="text-sky-300" />
        </motion.button>
        <span className="text-sm font-black uppercase tracking-wider text-white mt-1.5 leading-none">
          Reroll
        </span>
        <span className="text-sm font-black text-sky-300 leading-none mt-1">
          {rerollsLeft}/2 Kuota
        </span>
      </div>

      {/* 2. EXECUTE (Center Hero) */}
      <div id="tutorial-execute-button" className="flex flex-col items-center">
        <motion.button
          whileHover={!(isTutorialMode && selectedCardId !== 'TEK_01') ? { scale: 1.03 } : {}}
          whileTap={!(isTutorialMode && selectedCardId !== 'TEK_01') ? { scale: 0.97 } : {}}
          onClick={onExecute}
          disabled={isTutorialMode && selectedCardId !== 'TEK_01'}
          className={`w-96 h-18 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 border-2 border-amber-200/80 shadow-[0_8px_30px_rgba(255,166,43,0.4)] text-slate-950 font-black flex flex-col justify-center px-7 transition-all select-none relative overflow-hidden ${
            isTutorialMode && selectedCardId !== 'TEK_01'
              ? 'opacity-40 grayscale cursor-not-allowed'
              : 'hover:from-amber-400 hover:to-orange-400 cursor-pointer'
          }`}
        >
          {/* Specular Sheen Top Line */}
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />

          <span className="text-sm uppercase tracking-widest font-black text-amber-950/90 leading-tight">
            {selectedCard || isRestSelected ? 'AKSI TERPILIH' : 'AKSI DEFAULT'}
          </span>
          <span className="text-lg font-black text-slate-950 truncate max-w-[280px] leading-tight mt-0.5">
            {selectedCard
              ? selectedCard.name.toUpperCase()
              : isRestSelected
              ? 'ISTIRAHAT CEPAT'
              : 'LEWATI BABAK INI'}
          </span>
          <div className="absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/20 border border-amber-950/20 flex items-center justify-center text-slate-950">
            {selectedCard || isRestSelected ? (
              <Check size={22} className="stroke-[3]" />
            ) : (
              <Play size={20} fill="currentColor" />
            )}
          </div>
        </motion.button>

        {/* Secondary cancel shortcut below execute button when action is selected */}
        <div className="h-[26px] flex items-center justify-center mt-1">
          <AnimatePresence>
            {!isTutorialMode && (selectedCard || isRestSelected) && (
              <motion.button
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                onClick={onCancelSelection}
                className="flex items-center gap-1.5 text-sm font-black text-rose-300 hover:text-rose-100 cursor-pointer transition-all px-3 py-1 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 hover:border-rose-400 select-none shadow-sm"
                title="Batalkan pilihan aksi ini (ESC)"
              >
                <RotateCcw size={14} className="stroke-[3]" />
                <span>Batal Pilih (Esc)</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 3. REST (Circular Button) */}
      <div className="flex flex-col items-center">
        <motion.button
          whileHover={!isRestDisabled ? { scale: 1.1 } : {}}
          whileTap={!isRestDisabled ? { scale: 0.92 } : {}}
          disabled={isRestDisabled}
          onClick={onToggleRest}
          className={`w-18 h-18 rounded-full flex items-center justify-center transition-all select-none shadow-xl ${
            isRestDisabled
              ? 'bg-slate-900 border-2 border-slate-700/60 opacity-40 grayscale cursor-not-allowed text-slate-500'
              : isRestSelected
              ? 'bg-gradient-to-b from-[#4a300a] to-[#261503] border-2 border-amber-400 ring-4 ring-amber-400/40 shadow-[0_0_25px_rgba(251,191,36,0.4)] text-amber-300 cursor-pointer'
              : 'bg-gradient-to-b from-[#0a2f26] to-[#071928] border-2 border-emerald-400/70 hover:border-emerald-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] text-emerald-300 cursor-pointer'
          }`}
          title={isTimeBlocking ? 'Time Blocking aktif: istirahat di siang hari berhadiah pemahaman' : 'Ambil istirahat cepat'}
        >
          <Coffee
            size={26}
            className={isRestSelected && !isRestDisabled ? 'text-amber-300 scale-110' : 'text-emerald-300'}
          />
        </motion.button>
        <span
          className={`text-sm font-black uppercase tracking-wider mt-1.5 leading-none ${
            isRestDisabled ? 'text-slate-500' : isRestSelected ? 'text-amber-300' : 'text-white'
          }`}
        >
          Istirahat
        </span>
        <div className="h-[14px]" />
      </div>
    </div>
  );
};

export const GameplayBottomControls = React.memo(GameplayBottomControlsComponent);
