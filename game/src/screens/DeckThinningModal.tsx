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

      const nextDraw = [...s.currentRun.drawPile];
      const drawIdx = nextDraw.indexOf(cardId);
      if (drawIdx !== -1) nextDraw.splice(drawIdx, 1);

      const nextDiscard = [...s.currentRun.discardPile];
      const discardIdx = nextDiscard.indexOf(cardId);
      if (discardIdx !== -1) nextDiscard.splice(discardIdx, 1);

      const nextHand = [...s.currentRun.hand];
      const handIdx = nextHand.indexOf(cardId);
      if (handIdx !== -1) nextHand.splice(handIdx, 1);

      return {
        currentRun: {
          ...s.currentRun,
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
          className="w-full h-full shadow-2xl"
          innerClassName="p-8 flex flex-col justify-between"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div>
              <span className="text-sm font-black text-[var(--color-burden)] tracking-widest uppercase">
                TRANSISI CHAPTER · DECK THINNING
              </span>
              <h2 className="text-2xl font-black text-[var(--color-ink)] mt-1">
                BUANG 1 KARTU DARI DECK (MAKSIMAL 1X PER CHAPTER)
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
              className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          {/* Deck Cards Grid */}
          <div className="my-4 overflow-y-auto max-h-[500px] grid grid-cols-4 gap-5 pr-2">
            {deckCards.map((card, idx) => {
              const cardImg = getCardAsset(card.id);

              return (
                <div
                  key={`${card.id}-${idx}`}
                  className="p-4 bg-white/5 border border-white/10 hover:border-[var(--color-stress)]/60 rounded-2xl flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2.5 shadow-md">
                      <img
                        src={cardImg}
                        alt={card.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <h4 className="font-black text-sm text-[var(--color-ink)] truncate">
                      {card.name}
                    </h4>
                    <div className="flex justify-between text-xs text-[var(--color-ink-muted)] font-extrabold mt-1">
                      <span>⚡{card.energy} Energi</span>
                      <span className="text-[var(--color-accent-amber)]">{card.rarity}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveCard(card.id)}
                    className="mt-3 py-2 bg-[var(--color-stress)]/20 hover:bg-[var(--color-stress)]/30 border border-[var(--color-stress)]/40 text-[var(--color-stress)] text-xs font-black rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Trash2 size={15} />
                    <span>BUANG PERMANEN</span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-[var(--color-glass-edge-soft)] flex justify-between items-center text-sm text-[var(--color-ink-muted)]">
            <span>
              Total Kartu di Deck:{' '}
              <strong className="text-[var(--color-ink)]">{currentRun.deck.length}</strong>
            </span>
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundManager.playSfx('click');
                useGameStore.setState((s) => ({
                  currentRun: s.currentRun ? { ...s.currentRun, decisionStartedAt: Date.now() } : null,
                }));
                onClose();
              }}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass-accent"
                className="w-56 h-12 sheen"
                innerClassName="flex items-center justify-center text-sm font-black text-[var(--color-blue-abyss)]"
              >
                Simpan & Lanjutkan
              </GlassPanel>
            </motion.div>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
