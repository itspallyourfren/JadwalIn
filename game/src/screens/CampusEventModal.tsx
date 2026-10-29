// src/screens/CampusEventModal.tsx - Anime Visual Novel Story Prompt with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, CheckCircle2, Paperclip, Pin } from 'lucide-react';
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
  const [selectedOption, setSelectedOption] = React.useState<'A' | 'B' | null>(null);

  if (!eventId || !currentRun) return null;

  const campusEvents = eventJson as unknown as CampusEventData[];
  const event = campusEvents.find((e) => e.id === eventId) ?? campusEvents[0];
  const charAsset = getCharacterAsset(currentRun.characterId);

  const handleChoiceClick = (option: 'A' | 'B', choice: CampusEventChoice) => {
    if (selectedOption === option) {
      // Second click: confirm & execute action
      soundManager.playSfx('success');
      resolveCampusEvent(choice, event.title);
      onClose();
    } else {
      // First click: select and enter hold-hover confirmation state
      soundManager.playSfx('click');
      setSelectedOption(option);
    }
  };

  const isSelectedA = selectedOption === 'A';
  const isSelectedB = selectedOption === 'B';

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
                  DILEMA KAMPUS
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

          {/* 2. Visual Novel Dialogue Area (Narrative) */}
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

          {/* 3. Decision Choices (Two Stylized Notebook Memo Cards) */}
          <div className="grid grid-cols-2 gap-5 pt-1">
            {/* OPSI A - Warm Amber Coffee Tone with Tape & Clip */}
            <motion.div
              whileHover={{ scale: 1.015, y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleChoiceClick('A', event.choiceA)}
              className="cursor-pointer group flex flex-col relative"
            >
              <div
                className={`h-full p-5 pt-6 rounded-2xl border-2 transition-all flex flex-col justify-between gap-4 relative overflow-hidden shadow-sm ${
                  isSelectedA
                    ? 'border-[var(--color-accent-amber)] bg-[#FFF9F0] ring-2 ring-[var(--color-accent-amber)] shadow-md -translate-y-1'
                    : 'border-[var(--color-accent-amber)]/40 hover:border-[var(--color-accent-amber)] bg-[#FAF4EA]'
                }`}
              >
                {/* Visual Accessory: Top Washi Tape (Amber Tan) */}
                <div className="absolute top-0 left-6 w-24 h-3 bg-[#E4C59E]/75 border-b border-[#CFA877]/60 rotate-[-1deg] rounded-b pointer-events-none" />

                {/* Visual Accessory: Metallic Paperclip Top Right */}
                <div className="absolute -top-1.5 right-6 z-20 text-[var(--color-accent-amber)] pointer-events-none drop-shadow-sm rotate-[12deg]">
                  <Paperclip size={24} className="stroke-[2.5]" />
                </div>

                {/* Translucent Watermark Letter A */}
                <span
                  className={`absolute -bottom-7 -right-2 text-[125px] font-black pointer-events-none select-none leading-none z-0 transition-opacity ${
                    isSelectedA ? 'text-[var(--color-accent-amber)]/[0.22]' : 'text-[var(--color-accent-amber)]/[0.12]'
                  }`}
                >
                  A
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3 border-b border-[var(--color-accent-amber)]/25 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform ${
                          isSelectedA ? 'bg-[var(--color-accent-amber)] scale-125' : 'bg-[var(--color-accent-amber)]/70'
                        }`}
                      />
                      <h3 className="font-black text-lg text-[var(--color-coffee-roast)] leading-snug">
                        {event.choiceA.label || event.choiceA.text}
                      </h3>
                    </div>
                  </div>

                  {event.choiceA.thought && (
                    <div
                      className={`p-4 rounded-xl border transition-colors shadow-inner ${
                        isSelectedA
                          ? 'bg-[#FBEEDC] border-[var(--color-accent-amber)]/35'
                          : 'bg-[#F3E8D7]/80 border-[var(--color-accent-amber)]/20'
                      }`}
                    >
                      <p className="text-sm text-[var(--color-coffee-roast)] italic font-semibold leading-relaxed">
                        "{event.choiceA.thought}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Action Bar with Confirmation State */}
                <div
                  className={`relative z-10 overflow-hidden pt-3 border-t flex items-center justify-between text-xs font-black transition-colors ${
                    isSelectedA
                      ? 'border-[var(--color-accent-amber)]/40 text-[var(--color-coffee-dark)] bg-[var(--color-accent-amber)]/15 -mx-5 -mb-5 px-5 py-3'
                      : 'border-[var(--color-accent-amber)]/25 text-[var(--color-accent-amber)] group-hover:text-[var(--color-coffee-dark)]'
                  }`}
                >
                  {isSelectedA ? (
                    <>
                      <span className="tracking-wide flex items-center gap-1.5 font-extrabold text-[var(--color-coffee-roast)]">
                        <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent-amber)] animate-pulse" />
                        KLIK SEKALI LAGI UNTUK MEMASTIKAN
                      </span>
                      <CheckCircle2 size={18} className="text-[var(--color-accent-amber)]" />
                    </>
                  ) : (
                    <>
                      <span className="tracking-wide">PILIH KEPUTUSAN INI</span>
                      <CheckCircle2 size={16} />
                    </>
                  )}
                </div>
              </div>
            </motion.div>

            {/* OPSI B - Slate Academic Tan Tone with Pushpin */}
            <motion.div
              whileHover={{ scale: 1.015, y: -2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => handleChoiceClick('B', event.choiceB)}
              className="cursor-pointer group flex flex-col relative"
            >
              <div
                className={`h-full p-5 pt-6 rounded-2xl border-2 transition-all flex flex-col justify-between gap-4 relative overflow-hidden shadow-sm ${
                  isSelectedB
                    ? 'border-[var(--color-coffee-roast)] bg-[#FAF5EE] ring-2 ring-[var(--color-coffee-roast)] shadow-md -translate-y-1'
                    : 'border-[var(--color-coffee-roast)]/35 hover:border-[var(--color-coffee-roast)] bg-[#F5EFE7]'
                }`}
              >
                {/* Visual Accessory: Top Washi Tape (Cedar Kraft) */}
                <div className="absolute top-0 left-6 w-24 h-3 bg-[#D9C7B5]/85 border-b border-[#B8A28E]/60 rotate-[1deg] rounded-b pointer-events-none" />

                {/* Visual Accessory: Pushpin Top Right */}
                <div className="absolute top-1.5 right-6 z-20 text-[var(--color-leather-cedar)] pointer-events-none drop-shadow-sm rotate-[-15deg]">
                  <Pin size={20} className="fill-[var(--color-leather-cedar)]" />
                </div>

                {/* Translucent Watermark Letter B */}
                <span
                  className={`absolute -bottom-7 -right-2 text-[125px] font-black pointer-events-none select-none leading-none z-0 transition-opacity ${
                    isSelectedB ? 'text-[var(--color-coffee-umber)]/[0.22]' : 'text-[var(--color-coffee-umber)]/[0.12]'
                  }`}
                >
                  B
                </span>

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3 border-b border-[var(--color-coffee-roast)]/20 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2.5 h-2.5 rounded-full shrink-0 transition-transform ${
                          isSelectedB ? 'bg-[var(--color-coffee-roast)] scale-125' : 'bg-[var(--color-coffee-roast)]/70'
                        }`}
                      />
                      <h3 className="font-black text-lg text-[var(--color-coffee-roast)] leading-snug">
                        {event.choiceB.label || event.choiceB.text}
                      </h3>
                    </div>
                  </div>

                  {event.choiceB.thought && (
                    <div
                      className={`p-4 rounded-xl border transition-colors shadow-inner ${
                        isSelectedB
                          ? 'bg-[#EFE4D7] border-[var(--color-coffee-roast)]/30'
                          : 'bg-[#E8DDD0]/80 border-[var(--color-coffee-roast)]/15'
                      }`}
                    >
                      <p className="text-sm text-[var(--color-coffee-roast)] italic font-semibold leading-relaxed">
                        "{event.choiceB.thought}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer Action Bar with Confirmation State */}
                <div
                  className={`relative z-10 overflow-hidden pt-3 border-t flex items-center justify-between text-xs font-black transition-colors ${
                    isSelectedB
                      ? 'border-[var(--color-coffee-roast)]/40 text-[var(--color-coffee-dark)] bg-[var(--color-coffee-roast)]/15 -mx-5 -mb-5 px-5 py-3'
                      : 'border-[var(--color-coffee-roast)]/20 text-[var(--color-coffee-roast)] group-hover:text-[var(--color-leather-cedar)]'
                  }`}
                >
                  {isSelectedB ? (
                    <>
                      <span className="tracking-wide flex items-center gap-1.5 font-extrabold text-[var(--color-coffee-roast)]">
                        <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-coffee-roast)] animate-pulse" />
                        KLIK SEKALI LAGI UNTUK MEMASTIKAN
                      </span>
                      <CheckCircle2 size={18} className="text-[var(--color-coffee-roast)]" />
                    </>
                  ) : (
                    <>
                      <span className="tracking-wide">PILIH KEPUTUSAN INI</span>
                      <CheckCircle2 size={16} />
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
