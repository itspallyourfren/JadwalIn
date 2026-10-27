// src/screens/CardDraftModal.tsx - PG-05 Card Drafting Modal with GlassPanel
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import { getCardAsset } from '../data/assetMap';
import type { TechniqueData, TechniqueId } from '../data/types';
import { generateDraftOptions } from '../engine/deck';
import { getChapter } from '../engine/formula';
import { createRng } from '../engine/rng';
import { useGameStore } from '../store/useGameStore';

type CardDraftModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const CardDraftModal: React.FC<CardDraftModalProps> = ({ isOpen, onClose }) => {
  const currentRun = useGameStore((s) => s.currentRun);

  const draftOptions = useMemo<TechniqueData[]>(() => {
    if (!currentRun) return [];
    const rng = createRng(currentRun.seed + currentRun.cycle * 999);
    const chapter = getChapter(currentRun.cycle);
    return generateDraftOptions(currentRun.deck, rng, undefined, chapter);
  }, [currentRun?.seed, currentRun?.cycle, currentRun?.deck]);

  if (!isOpen || !currentRun) return null;

  const handlePickCard = (cardId: TechniqueId) => {
    soundManager.playSfx('success');
    useGameStore.setState((s) => {
      if (!s.currentRun) return s;
      return {
        currentRun: {
          ...s.currentRun,
          deck: [...s.currentRun.deck, cardId],
          drawPile: [...s.currentRun.drawPile, cardId],
          lastDraftCycle: s.currentRun.cycle,
          decisionStartedAt: Date.now(),
        },
      };
    });
    onClose();
  };

  const handleSkip = () => {
    soundManager.playSfx('click');
    useGameStore.setState((s) => {
      if (!s.currentRun) return s;
      return {
        currentRun: {
          ...s.currentRun,
          lastDraftCycle: s.currentRun.cycle,
          decisionStartedAt: Date.now(),
        },
      };
    });
    onClose();
  };

  return (
    <ModalBackdrop zIndex="z-[100]">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[1180px] max-w-[95vw] select-none"
      >
        <div className="w-full rounded-2xl bg-[var(--color-paper-cream)] border-2 border-[var(--color-coffee-roast)] p-8 flex flex-col items-center gap-6 shadow-xl">
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <Sparkles size={20} className="text-[var(--color-leather-cedar)]" />
              <span className="text-xs font-black text-[var(--color-leather-cedar)] uppercase tracking-widest">
                EVALUASI HARI GENAP · PILIH IDE BELAJAR BARU
              </span>
            </div>
            <h2 className="text-3xl font-black text-[var(--color-ink)]">
              PILIH 1 IDE / METODE BELAJAR BARU
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1 font-medium">
              Tambah pilihan caramu belajar untuk mempermudah pengerjaan tugas.
            </p>
          </div>

          {/* 3 Card Options */}
          <div className="flex gap-8 items-center justify-center my-2">
            {draftOptions.map((card) => {
              const cardImg = getCardAsset(card.id);

              return (
                <div key={card.id} className="flex flex-col items-center gap-3">
                  <motion.div
                    whileHover={{ scale: 1.04, y: -4 }}
                    className="w-64 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[var(--color-coffee-roast)]/40 hover:border-[var(--color-coffee-roast)] cursor-pointer transition-all bg-[var(--color-paper-white)]"
                    onClick={() => handlePickCard(card.id)}
                  >
                    <img
                      src={cardImg}
                      alt={card.name}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handlePickCard(card.id)}
                    className="w-56 h-11 rounded-xl bg-[var(--color-coffee-roast)] hover:bg-[var(--color-coffee-umber)] text-[var(--color-paper-cream)] font-black text-xs tracking-wider flex items-center justify-center cursor-pointer transition-colors flat-sheen"
                  >
                    SIMPAN KE CATATAN
                  </motion.button>
                </div>
              );
            })}
          </div>

          {/* Skip Button */}
          <div className="pt-3 border-t border-[var(--color-coffee-roast)]/20 w-full flex justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSkip}
              className="px-8 py-2.5 rounded-xl bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-warm)] border border-[var(--color-coffee-roast)]/40 text-xs font-black text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors flat-sheen"
            >
              LEWATI PILIHAN (NANTI SAJA)
            </motion.button>
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};
