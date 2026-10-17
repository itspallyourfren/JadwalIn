// src/screens/CardDraftModal.tsx - PG-05 Card Drafting Modal with GlassPanel
import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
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
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full shadow-2xl"
          innerClassName="p-8 flex flex-col items-center gap-6"
        >
          {/* Header */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-1.5">
              <Sparkles size={20} className="text-[var(--color-accent-amber)]" />
              <span className="text-sm font-black text-[var(--color-accent-amber)] uppercase tracking-widest">
                EVALUASI SIKLUS GENAP · DRAFT KARTU
              </span>
            </div>
            <h2 className="text-4xl font-black text-[var(--color-ink)]">
              PILIH 1 TEKNIK BELAJAR BARU
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)] mt-1 font-medium">
              Perkuat rotasi deck teknikmu untuk menghadapi babak-babak mendatang.
            </p>
          </div>

          {/* 3 Card Options */}
          <div className="flex gap-10 items-center justify-center my-2">
            {draftOptions.map((card) => {
              const cardImg = getCardAsset(card.id);

              return (
                <div key={card.id} className="flex flex-col items-center gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05, y: -6 }}
                    className="w-64 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/20 hover:border-[var(--color-accent-amber)] cursor-pointer transition-all"
                    onClick={() => handlePickCard(card.id)}
                  >
                    <img
                      src={cardImg}
                      alt={card.name}
                      className="w-full h-full object-contain"
                    />
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handlePickCard(card.id)}
                    className="cursor-pointer"
                  >
                    <GlassPanel
                      shape="chevron"
                      tone="glass-accent"
                      className="w-56 h-13 sheen"
                      innerClassName="flex items-center justify-center text-sm font-black text-[var(--color-blue-abyss)] tracking-wider"
                    >
                      AMBIL KARTU
                    </GlassPanel>
                  </motion.div>
                </div>
              );
            })}
          </div>

          {/* Skip Button */}
          <div className="pt-3 border-t border-[var(--color-glass-edge-soft)] w-full flex justify-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSkip}
              className="cursor-pointer"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass"
                className="w-64 h-12"
                innerClassName="flex items-center justify-center text-sm font-black text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              >
                LEWATI DRAFT (SKIP)
              </GlassPanel>
            </motion.div>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
