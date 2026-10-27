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
  hasPlayableCard?: boolean;
  isRestDisabled?: boolean;
  isBurnoutHazard?: boolean;
  onReroll: () => void;
  onExecute: () => void;
  onCancelSelection: () => void;
  onToggleRest: () => void;
}

const GameplayBottomControlsComponent: React.FC<GameplayBottomControlsProps> = ({
  rerollsLeft,
  isTutorialMode,
  selectedCard,
  selectedCardId: _selectedCardId,
  isRestSelected,
  isTimeBlocking,
  hasPlayableCard = true,
  isRestDisabled: isRestDisabledProp,
  isBurnoutHazard = false,
  onReroll,
  onExecute,
  onCancelSelection,
  onToggleRest,
}) => {
  const isRestDisabled = isRestDisabledProp ?? false;
  const canRest = !isRestDisabled;
  const hasSelectedAction = Boolean(selectedCard || isRestSelected);
  const hasAnyActionAvailable = hasPlayableCard || canRest;

  // Execution is allowed if player selected an action, OR emergency skip if no actions are available
  const isActionPickPending = !hasSelectedAction && hasAnyActionAvailable;
  const isEmergencySkip = !hasSelectedAction && !hasAnyActionAvailable;
  const canExecute = hasSelectedAction || isEmergencySkip;

  return (
    <div className="w-full flex items-center justify-center gap-12 mt-2 select-none relative z-20">
      {/* 1. REROLL (Circular Button) */}
      <div id="tutorial-reroll" className="flex flex-col items-center">
        <motion.button
          whileHover={rerollsLeft > 0 ? { scale: 1.08 } : {}}
          whileTap={rerollsLeft > 0 ? { scale: 0.94 } : {}}
          disabled={rerollsLeft <= 0}
          onClick={onReroll}
          className={`w-18 h-18 rounded-full flex items-center justify-center transition-all select-none border-2 flat-sheen ${
            rerollsLeft <= 0
              ? 'bg-[var(--color-paper-card)] border-[var(--color-coffee-roast)]/30 opacity-40 cursor-not-allowed text-[var(--color-ink-subtle)]'
              : 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-[var(--color-coffee-roast)] text-[var(--color-ink)] cursor-pointer'
          }`}
          title="Kocok ulang kartu di tangan"
        >
          <RotateCcw size={26} className="text-[var(--color-coffee-roast)]" />
        </motion.button>
        <span className="text-sm font-black uppercase tracking-wider text-[var(--color-paper-cream)] mt-1.5 leading-none">
          Cari Ide
        </span>
        <span className="text-xs font-black text-[var(--color-peanut-light)] leading-none mt-1">
          {rerollsLeft}/2 Kuota
        </span>
      </div>

      {/* 2. EXECUTE (Center Hero) */}
      <div id="tutorial-execute-button" className="flex flex-col items-center">
        <motion.button
          whileHover={canExecute ? { scale: 1.02 } : {}}
          whileTap={canExecute ? { scale: 0.98 } : {}}
          onClick={canExecute ? onExecute : undefined}
          disabled={!canExecute}
          className={`w-96 h-18 rounded-2xl border-2 flex flex-col justify-center px-7 transition-all select-none relative overflow-hidden flat-sheen ${
            hasSelectedAction
              ? 'bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] border-[var(--color-coffee-umber)] text-[var(--color-paper-cream)] font-black cursor-pointer'
              : isEmergencySkip
              ? 'bg-[var(--color-peanut-tan)] hover:bg-[var(--color-peanut-light)] border-[var(--color-coffee-umber)] text-[var(--color-coffee-dark)] font-black cursor-pointer'
              : 'bg-[var(--color-paper-card)] border-[var(--color-coffee-roast)]/40 opacity-70 cursor-not-allowed text-[var(--color-ink-muted)] font-black'
          }`}
          title={
            hasSelectedAction
              ? 'Klik untuk mengeksekusi aksi terpilih'
              : isEmergencySkip
              ? 'Tidak ada kartu yang dapat dimainkan dan istirahat tidak tersedia. Klik untuk melewati babak ini.'
              : 'Pilih salah satu kartu di tangan atau tombol istirahat terlebih dahulu'
          }
        >
          <span
            className={`text-xs uppercase tracking-widest font-black leading-tight ${
              hasSelectedAction
                ? 'text-[var(--color-peanut-light)]'
                : isEmergencySkip
                ? 'text-[var(--color-coffee-dark)]'
                : 'text-[var(--color-ink-subtle)]'
            }`}
          >
            {hasSelectedAction
              ? 'AKSI TERPILIH'
              : isEmergencySkip
              ? 'TIDAK ADA AKSI TERSEDIA'
              : 'PILIH AKSI DULU'}
          </span>
          <span
            className={`font-black truncate max-w-[280px] leading-tight mt-0.5 ${
              hasSelectedAction
                ? 'text-[var(--color-paper-cream)] text-lg'
                : isEmergencySkip
                ? 'text-[var(--color-coffee-dark)] text-lg'
                : 'text-[var(--color-ink-muted)] text-base'
            }`}
          >
            {selectedCard
              ? selectedCard.name.toUpperCase()
              : isRestSelected
              ? 'ISTIRAHAT SEJENAK'
              : isEmergencySkip
              ? 'LEWATI BABAK INI'
              : 'PILIH KARTU / ISTIRAHAT'}
          </span>
          <div
            className={`absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center ${
              hasSelectedAction
                ? 'bg-white/10 border-white/20 text-[var(--color-paper-cream)]'
                : isEmergencySkip
                ? 'bg-[var(--color-coffee-dark)]/15 border-[var(--color-coffee-dark)]/30 text-[var(--color-coffee-dark)]'
                : 'bg-[var(--color-coffee-roast)]/10 border-[var(--color-coffee-roast)]/20 text-[var(--color-ink-muted)]'
            }`}
          >
            {hasSelectedAction ? (
              <Check size={22} className="stroke-[3]" />
            ) : (
              <Play size={20} fill="currentColor" className={isActionPickPending ? 'opacity-30' : ''} />
            )}
          </div>
        </motion.button>

        {/* Secondary cancel shortcut or hint below execute button */}
        <div className="h-[26px] flex items-center justify-center mt-1">
          <AnimatePresence mode="wait">
            {!isTutorialMode && (selectedCard || isRestSelected) ? (
              <motion.button
                key="cancel-btn"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                onClick={onCancelSelection}
                className="flex items-center gap-1.5 text-xs font-black text-rose-700 hover:text-rose-900 cursor-pointer transition-colors px-3 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-300 select-none flat-sheen"
                title="Batalkan pilihan aksi ini (ESC)"
              >
                <RotateCcw size={13} className="stroke-[3]" />
                <span>Batal Pilih <span className="keyboard-shortcut-badge">(Esc)</span></span>
              </motion.button>
            ) : isEmergencySkip ? (
              <motion.span
                key="emergency-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs font-bold text-[var(--color-peanut-light)] select-none"
              >
                Energi habis / kartu tidak dapat dimainkan
              </motion.span>
            ) : (
              <motion.span
                key="dimmed-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-xs font-bold text-[var(--color-paper-card)]/90 select-none animate-pulse"
              >
                Sentuh kartu belajar di bawah, atau tombol Kopi untuk istirahat
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 3. REST (Circular Button) */}
      <div id="tutorial-rest-button" className="flex flex-col items-center">
        <motion.button
          whileHover={!isRestDisabled ? { scale: 1.08 } : {}}
          whileTap={!isRestDisabled ? { scale: 0.94 } : {}}
          disabled={isRestDisabled}
          onClick={onToggleRest}
          className={`w-18 h-18 rounded-full flex items-center justify-center transition-all select-none border-2 flat-sheen relative ${
            isRestDisabled
              ? 'bg-[var(--color-paper-card)] border-[var(--color-coffee-roast)]/30 opacity-40 cursor-not-allowed text-[var(--color-ink-subtle)]'
              : isRestSelected
              ? 'bg-[var(--color-peanut-tan)] border-[var(--color-coffee-umber)] text-[var(--color-coffee-dark)] cursor-pointer'
              : isBurnoutHazard
              ? 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-emerald-600 ring-2 ring-emerald-500/50 text-[var(--color-ink)] cursor-pointer'
              : 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-[var(--color-coffee-roast)] text-[var(--color-ink)] cursor-pointer'
          }`}
          title={isTimeBlocking ? 'Time Blocking aktif: istirahat di siang hari berhadiah pemahaman' : 'Ambil istirahat cepat (-2 Stres)'}
        >
          <Coffee
            size={26}
            className={isRestSelected && !isRestDisabled ? 'text-[var(--color-coffee-dark)]' : 'text-[var(--color-coffee-roast)]'}
          />
        </motion.button>
        <span
          className={`text-sm font-black uppercase tracking-wider mt-1.5 leading-none ${
            isRestDisabled ? 'text-[var(--color-paper-card)]/60' : isRestSelected ? 'text-[var(--color-peanut-light)]' : 'text-[var(--color-paper-cream)]'
          }`}
        >
          Istirahat
        </span>
        {isBurnoutHazard && !isRestDisabled ? (
          <span className="text-[10px] font-black text-emerald-400 uppercase tracking-tight mt-0.5">
            ✨ -2 Stres
          </span>
        ) : (
          <div className="h-[14px]" />
        )}
      </div>
    </div>
  );
};

export const GameplayBottomControls = React.memo(GameplayBottomControlsComponent);
