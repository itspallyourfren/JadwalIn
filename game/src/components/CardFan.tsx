import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { AnimeCardView } from './AnimeCardView';
import { getTechniqueDisabledReason, isTechniquePlayable } from '../engine/deck';
import teknikJson from '../data/teknik.json';
import type { Phase, TechniqueData, TechniqueId } from '../data/types';

export type CardFanProps = {
  hand: TechniqueId[];
  selectedCardId: TechniqueId | null;
  hoveredCardId?: TechniqueId | null;
  currentEnergy: number;
  currentPhase?: Phase;
  hasActiveFinalProject?: boolean;
  allowedCardId?: TechniqueId | null;
  isApathyHazard?: boolean;
  isBurnoutHazard?: boolean;
  onPlayCard: (id: TechniqueId) => void;
  onCancelCard: () => void;
  onHoverCard?: (id: TechniqueId | null) => void;
};

type PileTransform = { rotate: number; x: number; y: number };

const cardWidth = 285;
const hoverLift = 80;
const pileLift = -270;
const playThresholdY = -80;
const playThresholdVelocity = -500;
const fanSpacing = 180;

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function fanTransform(index: number, count: number, spacing: number) {
  const offset = index - (count - 1) / 2;
  const stepDeg = count > 1 ? 12 : 0;
  const rotate = offset * stepDeg;
  return { rotate, x: offset * spacing, y: Math.abs(rotate) * 2.2 };
}

export const CardFan: React.FC<CardFanProps> = ({
  hand,
  selectedCardId,
  hoveredCardId,
  currentEnergy,
  currentPhase,
  hasActiveFinalProject,
  allowedCardId,
  isApathyHazard = false,
  isBurnoutHazard = false,
  onPlayCard,
  onCancelCard,
  onHoverCard,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const pileTransforms = useRef(new Map<string, PileTransform>());
  const [internalHoveredId, setInternalHoveredId] = useState<TechniqueId | null>(null);
  const allTeknik = teknikJson as TechniqueData[];

  const activeHoveredId = hoveredCardId !== undefined ? hoveredCardId : internalHoveredId;
  const activeHoveredRef = useRef<TechniqueId | null>(activeHoveredId);
  activeHoveredRef.current = activeHoveredId;

  const updateHover = (id: TechniqueId | null) => {
    activeHoveredRef.current = id;
    setInternalHoveredId(id);
    onHoverCard?.(id);
  };

  useEffect(() => {
    for (const id of pileTransforms.current.keys()) {
      if (id !== selectedCardId) pileTransforms.current.delete(id);
    }
    updateHover(null);
  }, [selectedCardId]);

  useEffect(() => {
    if (activeHoveredId && !hand.includes(activeHoveredId as TechniqueId)) {
      updateHover(null);
    }
  }, [hand, activeHoveredId]);

  useEffect(() => {
    if (hoveredCardId === null && internalHoveredId !== null) {
      setInternalHoveredId(null);
      activeHoveredRef.current = null;
    }
  }, [hoveredCardId, internalHoveredId]);

  const handCards = hand.filter((id) => id !== selectedCardId);
  const hoveredIndex = activeHoveredId ? handCards.indexOf(activeHoveredId as TechniqueId) : -1;

  const cardTransition = shouldReduceMotion
    ? { duration: 0.16, ease: 'easeOut' as const }
    : { damping: 28, mass: 0.9, stiffness: 320, type: 'spring' as const };

  const getPileTransform = (id: string): PileTransform => {
    const existing = pileTransforms.current.get(id);
    if (existing) return existing;
    const created = {
      rotate: randomBetween(-7, 7),
      x: randomBetween(-12, 12),
      y: pileLift + randomBetween(-6, 6),
    };
    pileTransforms.current.set(id, created);
    return created;
  };

  return (
    <div
      className="relative h-[460px] w-full flex items-end justify-center select-none"
      onMouseLeave={() => updateHover(null)}
      onPointerLeave={() => updateHover(null)}
    >
      {hand.map((cardId) => {
        const card = allTeknik.find((t) => t.id === cardId);
        if (!card) return null;

        const isPlayed = cardId === selectedCardId;
        const isCardAllowed = allowedCardId === undefined || allowedCardId === null || cardId === allowedCardId;
        const isPlayable = isTechniquePlayable(
          card,
          currentEnergy,
          currentPhase ?? 'Pagi',
          !!hasActiveFinalProject,
          allowedCardId
        );
        const disabledReason = !isPlayable
          ? getTechniqueDisabledReason(
              card,
              currentEnergy,
              currentPhase ?? 'Pagi',
              !!hasActiveFinalProject,
              allowedCardId
            )
          : null;
        const isRescue = (isApathyHazard && card.joy > 0) || (isBurnoutHazard && card.stress < 0);
        const handIndex = handCards.indexOf(cardId);
        const isHovered = cardId === activeHoveredId;

        let target: { rotate: number; scale: number; x: number; y: number };
        let zIndex: number;

        if (isPlayed) {
          const pile = getPileTransform(cardId);
          target = { rotate: pile.rotate, scale: 1.05, x: pile.x, y: pile.y };
          // Played card always commands highest z-index
          zIndex = 50;
        } else {
          const fan = fanTransform(handIndex, handCards.length, fanSpacing);
          const neighborShift =
            hoveredIndex !== -1 && !isHovered
              ? (Math.sign(handIndex - hoveredIndex) * 20) /
                Math.max(1, Math.abs(handIndex - hoveredIndex))
              : 0;

          // When a card is placed on table, suppress extreme hover lifts on remaining hand cards
          const currentLift = selectedCardId ? (isHovered ? 14 : 0) : (isHovered ? hoverLift : 0);

          target = {
            rotate: isHovered ? fan.rotate * 0.25 : fan.rotate,
            scale: isHovered ? (selectedCardId ? 1.03 : 1.08) : 1,
            x: fan.x + neighborShift,
            y: fan.y - currentLift,
          };
          zIndex = selectedCardId
            ? (isHovered ? 20 : 10 + handIndex)
            : (isHovered ? 30 : 10 + handIndex);
        }

        return (
          <motion.div
            key={cardId}
            id={`tutorial-card-${cardId}`}
            animate={target}
            transition={cardTransition}
            style={{ bottom: isPlayed ? 12 : -30, marginLeft: -cardWidth / 2, zIndex, willChange: 'transform' }}
            className={`absolute left-1/2 transform-gpu ${!isCardAllowed && !isPlayed ? 'opacity-30 pointer-events-none' : ''}`}
          >
            <motion.div
              drag={isPlayed || !isPlayable ? false : 'y'}
              dragConstraints={{ bottom: 0, top: -380 }}
              dragElastic={0.15}
              dragSnapToOrigin
              style={{ willChange: isPlayed ? 'auto' : 'transform' }}
              onDragEnd={(_e, info) => {
                updateHover(null);
                if (
                  info.offset.y < playThresholdY ||
                  info.velocity.y < playThresholdVelocity
                ) {
                  onPlayCard(cardId);
                }
              }}
              onTap={() => {
                updateHover(null);
                if (isPlayed) onCancelCard();
                else if (isPlayable) onPlayCard(cardId);
              }}
              onMouseEnter={() => {
                if (!isPlayed) updateHover(cardId);
              }}
              onPointerEnter={() => {
                if (!isPlayed) updateHover(cardId);
              }}
              onMouseLeave={() => {
                if (activeHoveredRef.current === cardId) {
                  updateHover(null);
                }
              }}
              onPointerLeave={() => {
                if (activeHoveredRef.current === cardId) {
                  updateHover(null);
                }
              }}
              className={`transform-gpu ${
                isPlayed
                  ? 'cursor-pointer'
                  : isPlayable
                  ? 'cursor-grab active:cursor-grabbing'
                  : 'cursor-not-allowed'
              }`}
            >
              <AnimeCardView
                card={card}
                isPlayable={isPlayable}
                isPlayed={isPlayed}
                isHovered={isHovered}
                width={cardWidth}
                disabledReason={disabledReason}
                isRescue={isRescue}
              />
            </motion.div>

            {/* Tactical Anime RPG Cancel Selection Banner: Positioned safely at TOP of played card */}
            {isPlayed && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="absolute -top-14 left-1/2 -translate-x-1/2 flex items-center justify-center whitespace-nowrap z-50 pointer-events-auto"
              >
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    updateHover(null);
                    onCancelCard();
                  }}
                  className="flat-sheen relative h-12 px-5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#B91C1C] text-[#B91C1C] cursor-pointer transition-colors flex items-center gap-3 select-none shadow-sm"
                  title="Batalkan pilihan kartu ini (bisa tekan tombol ini, tombol ESC, atau klik kartu langsung)"
                >
                  {/* Emblem Icon */}
                  <div className="w-7 h-7 rounded-lg bg-[#FEE2E2] border border-[#FCA5A5] flex items-center justify-center text-[#B91C1C]">
                    <RotateCcw size={16} className="stroke-[2.5]" />
                  </div>

                  {/* Label & Shortcut Badge */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs uppercase tracking-wider font-black text-[#B91C1C]">
                      Batal Pilih Kartu
                    </span>
                    <span className="keyboard-shortcut-badge text-[10px] font-black px-1.5 py-0.5 rounded bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5]">
                      ESC
                    </span>
                  </div>
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};
