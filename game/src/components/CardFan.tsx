import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { AnimeCardView } from './AnimeCardView';
import { isTechniquePlayable } from '../engine/deck';
import teknikJson from '../data/teknik.json';
import type { Phase, TechniqueData, TechniqueId } from '../data/types';

export type CardFanProps = {
  hand: TechniqueId[];
  selectedCardId: TechniqueId | null;
  currentEnergy: number;
  currentPhase?: Phase;
  hasActiveFinalProject?: boolean;
  allowedCardId?: TechniqueId | null;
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
  currentEnergy,
  currentPhase,
  hasActiveFinalProject,
  allowedCardId,
  onPlayCard,
  onCancelCard,
  onHoverCard,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const pileTransforms = useRef(new Map<string, PileTransform>());
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const allTeknik = teknikJson as TechniqueData[];

  useEffect(() => {
    for (const id of pileTransforms.current.keys()) {
      if (id !== selectedCardId) pileTransforms.current.delete(id);
    }
    // Bersihkan hover state saat status kartu terpilih berubah (dipilih, dibatalkan, atau berganti)
    setHoveredId(null);
    onHoverCard?.(null);
  }, [selectedCardId, onHoverCard]);

  useEffect(() => {
    if (hoveredId && !hand.includes(hoveredId as TechniqueId)) {
      setHoveredId(null);
      onHoverCard?.(null);
    }
  }, [hand, hoveredId, onHoverCard]);

  const handCards = hand.filter((id) => id !== selectedCardId);
  const hoveredIndex = hoveredId ? handCards.indexOf(hoveredId as TechniqueId) : -1;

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
      onMouseLeave={() => {
        setHoveredId(null);
        onHoverCard?.(null);
      }}
      onPointerLeave={() => {
        setHoveredId(null);
        onHoverCard?.(null);
      }}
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
        const handIndex = handCards.indexOf(cardId);
        const isHovered = cardId === hoveredId;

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
                setHoveredId(null);
                onHoverCard?.(null);
                if (
                  info.offset.y < playThresholdY ||
                  info.velocity.y < playThresholdVelocity
                ) {
                  onPlayCard(cardId);
                }
              }}
              onTap={() => {
                setHoveredId(null);
                onHoverCard?.(null);
                if (isPlayed) onCancelCard();
                else if (isPlayable) onPlayCard(cardId);
              }}
              onMouseEnter={() => {
                if (!isPlayed) {
                  setHoveredId(cardId);
                  onHoverCard?.(cardId);
                }
              }}
              onMouseLeave={() => {
                setHoveredId((current) => {
                  if (current === cardId) {
                    onHoverCard?.(null);
                    return null;
                  }
                  return current;
                });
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
                    setHoveredId(null);
                    onHoverCard?.(null);
                    onCancelCard();
                  }}
                  className="group relative h-13 px-6 rounded-2xl bg-gradient-to-r from-[#220c18]/95 via-[#0c162e]/95 to-[#220c18]/95 border-2 border-rose-400/90 hover:border-rose-300 shadow-[0_0_25px_rgba(244,63,94,0.45)] hover:shadow-[0_0_35px_rgba(244,63,94,0.7)] text-white cursor-pointer transition-all flex items-center gap-3.5 select-none overflow-hidden"
                  title="Batalkan pilihan kartu ini (bisa tekan tombol ini, tombol ESC, atau klik kartu langsung)"
                >
                  {/* Top Specular Sheen Highlight Line */}
                  <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />

                  {/* Glowing Crimson Emblem Icon */}
                  <div className="w-8 h-8 rounded-full bg-rose-500/25 border border-rose-400/80 flex items-center justify-center text-rose-300 group-hover:bg-rose-500 group-hover:text-white group-hover:border-rose-200 transition-all shadow-[0_0_12px_rgba(244,63,94,0.4)]">
                    <RotateCcw size={18} className="stroke-[2.5]" />
                  </div>

                  {/* Label & Shortcut Badge */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm uppercase tracking-wider font-black text-rose-100 group-hover:text-white drop-shadow">
                      Batal Pilih Kartu
                    </span>
                    <span className="text-xs font-black px-2 py-0.5 rounded bg-rose-500/30 text-rose-200 border border-rose-400/50 group-hover:bg-rose-500/50">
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
