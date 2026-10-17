// src/components/GameplayActionBar.tsx - Bottom Action Bar & Turn Execution HUD with GlassPanel
import React from 'react';
import { GlassPanel } from './GlassPanel';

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
    <div className="pt-3 border-t border-[var(--color-glass-edge-soft)] flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleRest}
          className="cursor-pointer"
        >
          <GlassPanel
            shape="cutTR"
            tone={isRestSelected ? 'glass-accent' : 'glass'}
            className="w-40 h-11"
            innerClassName="flex items-center justify-center font-extrabold text-xs text-[var(--color-ink)]"
          >
            ☕ ISTIRAHAT {isRestSelected ? '✓' : ''}
          </GlassPanel>
        </button>

        <button
          onClick={onReroll}
          disabled={rerollsLeft <= 0}
          className={rerollsLeft > 0 ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'}
        >
          <GlassPanel
            shape="cutTR"
            tone="glass"
            className="w-36 h-11"
            innerClassName="flex items-center justify-center font-extrabold text-xs text-[var(--color-accent-amber)]"
          >
            🎲 REROLL ({rerollsLeft}/2)
          </GlassPanel>
        </button>

        <button onClick={onOpenDeck} className="cursor-pointer" title="Buka Grimoire & Status Dek (D)">
          <GlassPanel
            shape="cutTR"
            tone="glass"
            className="w-38 h-11"
            innerClassName="flex items-center justify-center gap-1.5 font-extrabold text-xs text-[var(--color-blue-sky)]"
          >
            <span>🃏 DECK (D)</span>
            {drawCount !== undefined && discardCount !== undefined && (
              <span className="text-[10px] text-white/50 font-mono">
                [{drawCount}/{discardCount}]
              </span>
            )}
          </GlassPanel>
        </button>

        <button onClick={onOpenLog} className="cursor-pointer">
          <GlassPanel
            shape="cutTR"
            tone="glass"
            className="w-32 h-11"
            innerClassName="flex items-center justify-center font-extrabold text-xs text-[var(--color-accent-amber)]"
          >
            📜 LOG (L)
          </GlassPanel>
        </button>

        <button onClick={onOpenSidebar} className="cursor-pointer">
          <GlassPanel
            shape="cutTR"
            tone="glass"
            className="w-32 h-11"
            innerClassName="flex items-center justify-center font-extrabold text-xs text-[var(--color-ink)]"
          >
            📋 PANEL (TAB)
          </GlassPanel>
        </button>
      </div>

      <div className="flex items-center gap-3">
        {hasSelection && onCancelSelection && (
          <button
            onClick={onCancelSelection}
            className="cursor-pointer"
          >
            <GlassPanel
              shape="cutTR"
              tone="glass"
              className="w-28 h-12"
              innerClassName="flex items-center justify-center font-extrabold text-xs text-[var(--color-stress)]"
            >
              ✕ BATAL
            </GlassPanel>
          </button>
        )}

        <button onClick={onExecute} className="cursor-pointer">
          <GlassPanel
            shape="chevron"
            tone={hasSelection ? 'glass-accent' : 'glass'}
            className="w-72 h-12 sheen"
            innerClassName="flex items-center justify-center font-black text-xs tracking-wider text-[var(--color-blue-abyss)]"
          >
            <span>{executeLabel}</span>
          </GlassPanel>
        </button>
      </div>
    </div>
  );
};
