// src/screens/CampusEventModal.tsx - Anime Visual Novel Story Prompt with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, Sun, AlertTriangle, BookOpen, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { GlassPanel } from '../components/GlassPanel';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { modalVariants } from '../components/motion';
import { getCharacterAsset } from '../data/assetMap';
import eventJson from '../data/event_kampus.json';
import type { CampusEventChoice, CampusEventData, EventId } from '../data/types';
import { useGameStore } from '../store/useGameStore';

export interface CampusEventModalProps {
  eventId: EventId | null;
  onClose: () => void;
}

export const CampusEventModal: React.FC<CampusEventModalProps> = ({ eventId, onClose }) => {
  const currentRun = useGameStore((s) => s.currentRun);
  const resolveCampusEvent = useGameStore((s) => s.resolveCampusEvent);
  if (!eventId || !currentRun) return null;

  const campusEvents = eventJson as unknown as CampusEventData[];
  const event = campusEvents.find((e) => e.id === eventId) ?? campusEvents[0];
  const charAsset = getCharacterAsset(currentRun.characterId);

  const handleApplyChoice = (choice: CampusEventChoice) => {
    soundManager.playSfx('success');
    resolveCampusEvent(choice, event.title);
    onClose();
  };

  const renderDeltaBadges = (choice: CampusEventChoice) => {
    const indicators: React.ReactNode[] = [];

    if (choice.progress > 0 || choice.understanding > 0) {
      indicators.push(
        <span
          key="academic"
          className="px-2 py-0.5 rounded text-[11px] font-black border bg-[var(--color-understanding)]/15 text-[var(--color-understanding)] border-[var(--color-understanding)]/30 flex items-center gap-1"
        >
          <BookOpen size={12} />
          <span>Fokus Akademik</span>
        </span>
      );
    }

    if (choice.joy > 0 || choice.energy > 0) {
      indicators.push(
        <span
          key="recovery"
          className="px-2 py-0.5 rounded text-[11px] font-black border bg-[var(--color-joy)]/15 text-[var(--color-coffee-roast)] border-[var(--color-joy)]/40 flex items-center gap-1"
        >
          <Sun size={12} />
          <span>Pemulihan</span>
        </span>
      );
    }

    if (choice.stress > 2 || choice.energy <= -4) {
      indicators.push(
        <span
          key="drain"
          className="px-2 py-0.5 rounded text-[11px] font-black border bg-[var(--color-stress)]/15 text-[var(--color-stress)] border-[var(--color-stress)]/30 flex items-center gap-1"
        >
          <AlertTriangle size={12} />
          <span>Beban Berat</span>
        </span>
      );
    }

    if (choice.targetScope && choice.targetScope !== 'Tidak Ada') {
      indicators.push(
        <span
          key="scope"
          className="px-2 py-0.5 rounded text-[11px] font-black border bg-[var(--color-energy)]/15 text-[var(--color-energy)] border-[var(--color-energy)]/30 flex items-center gap-1"
        >
          <span>🎯 {choice.targetScope}</span>
        </span>
      );
    }

    return (
      <div className="flex flex-wrap gap-1.5 mt-2">
        {indicators.length > 0 ? (
          indicators
        ) : (
          <span className="text-[11px] text-[var(--color-coffee-umber)] font-bold italic">Keputusan Spontan</span>
        )}
      </div>
    );
  };

  return (
    <ModalBackdrop zIndex="z-[120]">
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[1080px] max-w-[95vw] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-7 flex flex-col gap-5 text-[var(--color-coffee-roast)]"
        >
          {/* 1. Header Banner */}
          <div className="flex items-center justify-between border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded bg-[var(--color-accent-amber)]/20 border border-[var(--color-accent-amber)]/40 text-xs font-black tracking-widest text-[var(--color-coffee-roast)] uppercase">
                  DILEMA KAMPUS · {event.id}
                </span>
                <span className="text-[var(--color-coffee-umber)]/50 text-xs">·</span>
                <span className="text-xs text-[var(--color-coffee-umber)] font-extrabold">
                  Siklus {currentRun.cycle}/16
                </span>
              </div>
              <h2 className="text-2xl font-black text-[var(--color-coffee-roast)] tracking-wide">
                {event.title}
              </h2>
            </div>

            <div className="text-right">
              <span className="px-3.5 py-1.5 rounded-lg bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/30 text-xs font-black text-[var(--color-coffee-roast)] uppercase tracking-wider block">
                Fase: {currentRun.phase.toUpperCase()}
              </span>
            </div>
          </div>

          {/* 2. Visual Novel Dialogue Area */}
          <div className="flex items-center gap-5 bg-[var(--color-paper-card)] border border-[var(--color-coffee-umber)]/25 rounded-2xl p-5 relative">
            {/* Character Avatar Portrait */}
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[var(--color-coffee-umber)]/40 bg-white">
                <img
                  src={charAsset.avatar}
                  alt={charAsset.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border border-[var(--color-coffee-roast)] flex items-center justify-center text-[10px] font-bold text-white shadow"
                style={{ backgroundColor: charAsset.themeColor }}
              >
                ★
              </span>
            </div>

            {/* Narrative Text */}
            <div className="flex-1 pr-8 flex flex-col justify-center min-h-[80px]">
              <span className="text-xs font-black text-[var(--color-burden)] uppercase tracking-widest block mb-1">
                {charAsset.name} mencatat:
              </span>
              <p className="text-base text-[var(--color-coffee-roast)] font-medium leading-relaxed italic">
                "{event.narrative}"
              </p>
            </div>

            {/* Decorative Quote Icon */}
            <MessageSquareQuote size={26} className="text-[var(--color-coffee-umber)]/25 absolute top-4 right-4 pointer-events-none" />
          </div>

          {/* 3. Decision Choices (Two Flat Cards) */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            {/* OPSI A */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleApplyChoice(event.choiceA)}
              className="cursor-pointer group flex flex-col"
            >
              <div className="h-full p-5 rounded-2xl border-2 border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] bg-[var(--color-paper-card)] transition-colors flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-1 rounded bg-[var(--color-accent-amber)] text-[var(--color-coffee-roast)] font-black text-xs uppercase tracking-wider">
                      OPSI A
                    </span>
                    <span className="text-xs text-[var(--color-coffee-umber)] font-bold">
                      Pilihan Tindakan
                    </span>
                  </div>
                  <h4 className="font-black text-base text-[var(--color-coffee-roast)] mt-2 leading-snug">
                    {event.choiceA.label || event.choiceA.text}
                  </h4>
                </div>

                <div>
                  {renderDeltaBadges(event.choiceA)}
                  <div className="relative overflow-hidden mt-4 pt-3 border-t border-[var(--color-coffee-umber)]/20 flex items-center justify-between text-xs font-black text-[var(--color-coffee-roast)] group-hover:text-[var(--color-burden)]">
                    <span>PILIH OPSI INI</span>
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* OPSI B */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleApplyChoice(event.choiceB)}
              className="cursor-pointer group flex flex-col"
            >
              <div className="h-full p-5 rounded-2xl border-2 border-[var(--color-coffee-umber)]/30 hover:border-[var(--color-coffee-roast)] bg-[var(--color-paper-card)] transition-colors flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-1 rounded bg-[var(--color-energy)] text-white font-black text-xs uppercase tracking-wider">
                      OPSI B
                    </span>
                    <span className="text-xs text-[var(--color-coffee-umber)] font-bold">
                      Pilihan Tindakan
                    </span>
                  </div>
                  <h4 className="font-black text-base text-[var(--color-coffee-roast)] mt-2 leading-snug">
                    {event.choiceB.label || event.choiceB.text}
                  </h4>
                </div>

                <div>
                  {renderDeltaBadges(event.choiceB)}
                  <div className="relative overflow-hidden mt-4 pt-3 border-t border-[var(--color-coffee-umber)]/20 flex items-center justify-between text-xs font-black text-[var(--color-coffee-roast)] group-hover:text-[var(--color-burden)]">
                    <span>PILIH OPSI INI</span>
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
