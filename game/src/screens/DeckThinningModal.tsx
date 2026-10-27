// src/screens/DeckThinningModal.tsx - PG-06 Deck Thinning Modal with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, X } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import { getCardAsset } from '../data/assetMap';
import teknikJson from '../data/teknik.json';
import type { TechniqueData, TechniqueId } from '../data/types';
import { drawCards } from '../engine/deck';
import { createRng } from '../engine/rng';
import { useGameStore } from '../store/useGameStore';

type DeckThinningModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const DeckThinningModal: React.FC<DeckThinningModalProps> = ({ isOpen, onClose }) => {
  const currentRun = useGameStore((s) => s.currentRun);
  if (!isOpen || !currentRun) return null;

  const deckCards: TechniqueData[] = currentRun.deck
    .map((id) => (teknikJson as TechniqueData[]).find((t) => t.id === id)!)
    .filter(Boolean);

  const handleRemoveCard = (cardId: TechniqueId) => {
    if (currentRun.deck.length <= 3) return;
    soundManager.playSfx('rest');
    useGameStore.setState((s) => {
      if (!s.currentRun) return s;
      const nextDeck = [...s.currentRun.deck];
      const idx = nextDeck.indexOf(cardId);
      if (idx !== -1) nextDeck.splice(idx, 1);

      let nextDraw = [...s.currentRun.drawPile];
      const drawIdx = nextDraw.indexOf(cardId);
      if (drawIdx !== -1) nextDraw.splice(drawIdx, 1);

      let nextDiscard = [...s.currentRun.discardPile];
      const discardIdx = nextDiscard.indexOf(cardId);
      if (discardIdx !== -1) nextDiscard.splice(discardIdx, 1);

      const nextHand = [...s.currentRun.hand];
      const handIdx = nextHand.indexOf(cardId);
      let nextRngState = s.currentRun.rngState;

      if (handIdx !== -1) {
        nextHand.splice(handIdx, 1);
        nextRngState = ((s.currentRun.rngState ?? s.currentRun.seed) + 31) >>> 0;
        const rng = createRng(nextRngState);
        let replacement = drawCards(nextDraw, nextDiscard, 1, rng, s.currentRun.phase);
        if (replacement.drawn.length === 0 && (nextDraw.length > 0 || nextDiscard.length > 0)) {
          replacement = drawCards(nextDraw, nextDiscard, 1, rng, undefined);
        }
        if (replacement.drawn.length > 0) {
          nextHand.push(...replacement.drawn);
          nextDraw = replacement.drawPile;
          nextDiscard = replacement.discardPile;
        }
      }

      return {
        currentRun: {
          ...s.currentRun,
          rngState: nextRngState,
          deck: nextDeck,
          drawPile: nextDraw,
          discardPile: nextDiscard,
          hand: nextHand,
          thinningUsed: true,
          decisionStartedAt: Date.now(),
        },
      };
    });
    onClose();
  };

  return (
    <ModalBackdrop zIndex="z-[120]">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[1180px] max-h-[760px] max-w-[95vw] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full"
          innerClassName="p-8 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div>
              <span className="text-xs font-black text-[var(--color-burden)] tracking-widest uppercase">
                TRANSISI CHAPTER · RAPIKAN CATATAN BELAJAR
              </span>
              <h2 className="text-2xl font-black text-[var(--color-coffee-roast)] mt-1">
                HAPUS 1 METODE LAMA DARI CATATAN BELAJAR (1X PER CHAPTER)
              </h2>
            </div>
            <button
              onClick={() => {
                soundManager.playSfx('click');
                useGameStore.setState((s) => ({
                  currentRun: s.currentRun ? { ...s.currentRun, thinningUsed: true, decisionStartedAt: Date.now() } : null,
                }));
                onClose();
              }}
              className="p-2 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] cursor-pointer transition-colors border border-[var(--color-coffee-umber)]/20"
            >
              <X size={20} />
            </button>
          </div>

          {/* Deck Cards Grid */}
          <div className="my-4 overflow-y-auto max-h-[480px] grid grid-cols-4 gap-4 pr-2">
            {deckCards.map((card, idx) => {
              const cardImg = getCardAsset(card.id);

              return (
                <div
                  key={`${card.id}-${idx}`}
                  className="p-3.5 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 hover:border-[var(--color-coffee-roast)] rounded-2xl flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2.5 border border-[var(--color-coffee-umber)]/15 bg-white">
                      <img
                        src={cardImg}
                        alt={card.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h4 className="font-black text-sm text-[var(--color-coffee-roast)] truncate">
                      {card.name}
                    </h4>
                    <div className="flex justify-between text-xs text-[var(--color-coffee-umber)] font-extrabold mt-1">
                      <span>⚡ {card.energy} Energi</span>
                      <span className="text-[var(--color-accent-amber)] font-black">{card.rarity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveCard(card.id)}
                    className="relative overflow-hidden mt-3 py-2 bg-[var(--color-stress)] hover:bg-[var(--color-stress)]/90 text-white text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer flat-sheen"
                  >
                    <Trash2 size={14} />
                    <span>HAPUS METODE INI</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-[var(--color-coffee-umber)]/20 flex justify-between items-center text-sm text-[var(--color-coffee-umber)]">
            <span className="font-bold">
              Total Kartu Tersimpan:{' '}
              <strong className="text-[var(--color-coffee-roast)] font-black">{currentRun.deck.length}</strong>
            </span>
            <button
              onClick={() => {
                soundManager.playSfx('click');
                useGameStore.setState((s) => ({
                  currentRun: s.currentRun ? { ...s.currentRun, decisionStartedAt: Date.now() } : null,
                }));
                onClose();
              }}
              className="relative overflow-hidden px-8 h-12 bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-white text-sm font-black rounded-xl flex items-center justify-center cursor-pointer transition-colors flat-sheen"
            >
              Simpan & Lanjutkan
            </button>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
