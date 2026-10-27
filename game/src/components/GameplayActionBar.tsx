// src/components/GameplayActionBar.tsx - Bottom Action Bar & Turn Execution HUD with GlassPanel
import React from 'react';

interface GameplayActionBarProps {
  isRestSelected: boolean;
  onToggleRest: () => void;
  rerollsLeft: number;
  onReroll: () => void;
  onOpenSidebar: () => void;
  onOpenDeck: () => void;
  drawCount?: number;
  discardCount?: number;
  onOpenLog: () => void;
  executeLabel: string;
  hasSelection: boolean;
  onCancelSelection?: () => void;
  onExecute: () => void;
}

export const GameplayActionBar: React.FC<GameplayActionBarProps> = ({
  isRestSelected,
  onToggleRest,
  rerollsLeft,
  onReroll,
  onOpenSidebar,
  onOpenDeck,
  drawCount,
  discardCount,
  onOpenLog,
  executeLabel,
  hasSelection,
  onCancelSelection,
  onExecute,
}) => {
  return (
    <div className="pt-3 border-t border-[var(--color-coffee-roast)]/20 flex items-center justify-between select-none">
      <div className="flex items-center gap-2.5">
        <button
          onClick={onToggleRest}
          className={`h-11 px-4 rounded-xl border-1.5 transition-colors cursor-pointer font-extrabold text-xs flex items-center justify-center gap-1.5 flat-sheen ${
            isRestSelected
              ? 'bg-[var(--color-peanut-tan)] border-[var(--color-coffee-umber)] text-[var(--color-coffee-dark)]'
              : 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-[var(--color-coffee-roast)]/40 text-[var(--color-ink)]'
          }`}
        >
          <span>☕ ISTIRAHAT SEJENAK</span>
          {isRestSelected && <span className="font-black">✓</span>}
        </button>

        <button
          onClick={onReroll}
          disabled={rerollsLeft <= 0}
          className={`h-11 px-4 rounded-xl border-1.5 transition-colors font-extrabold text-xs flex items-center justify-center gap-1.5 flat-sheen ${
            rerollsLeft > 0
              ? 'bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-[var(--color-coffee-roast)]/40 text-[var(--color-ink)] cursor-pointer'
              : 'bg-[var(--color-paper-card)] border-[var(--color-coffee-roast)]/20 text-[var(--color-ink-subtle)] cursor-not-allowed opacity-60'
          }`}
        >
          🎲 CARI IDE LAIN ({rerollsLeft}/2)
        </button>

        <button
          onClick={onOpenDeck}
          className="h-11 px-4 rounded-xl bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-1.5 border-[var(--color-coffee-roast)]/40 text-[var(--color-ink)] transition-colors cursor-pointer font-extrabold text-xs flex items-center justify-center gap-1.5 flat-sheen"
          title="Buka Rencana Belajar (D)"
        >
          <span>🃏 RENCANA (D)</span>
          {drawCount !== undefined && discardCount !== undefined && (
            <span className="text-[11px] text-[var(--color-ink-muted)] font-bold">
              [{drawCount}/{discardCount}]
            </span>
          )}
        </button>

        <button
          onClick={onOpenLog}
          className="h-11 px-4 rounded-xl bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-1.5 border-[var(--color-coffee-roast)]/40 text-[var(--color-ink)] transition-colors cursor-pointer font-extrabold text-xs flex items-center justify-center gap-1.5 flat-sheen"
        >
          📜 CATATAN (L)
        </button>

        <button
          onClick={onOpenSidebar}
          className="h-11 px-4 rounded-xl bg-[var(--color-paper-cream)] hover:bg-[var(--color-paper-warm)] border-1.5 border-[var(--color-coffee-roast)]/40 text-[var(--color-ink)] transition-colors cursor-pointer font-extrabold text-xs flex items-center justify-center gap-1.5 flat-sheen"
        >
          📋 LACI TUGAS (TAB)
        </button>
      </div>

      <div className="flex items-center gap-2.5">
        {hasSelection && onCancelSelection && (
          <button
            onClick={onCancelSelection}
            className="h-12 px-5 rounded-xl bg-rose-50 hover:bg-rose-100 border-1.5 border-rose-300 text-rose-800 font-extrabold text-xs transition-colors cursor-pointer flat-sheen"
          >
            ✕ BATAL
          </button>
        )}

        <button
          onClick={onExecute}
          className={`h-12 px-8 rounded-xl font-black text-xs tracking-wider transition-colors cursor-pointer flat-sheen ${
            hasSelection
              ? 'bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-[var(--color-paper-cream)] border-2 border-[var(--color-coffee-umber)]'
              : 'bg-[var(--color-paper-card)] border-1.5 border-[var(--color-coffee-roast)]/40 text-[var(--color-ink-muted)]'
          }`}
        >
          <span>{executeLabel}</span>
        </button>
      </div>
    </div>
  );
};
