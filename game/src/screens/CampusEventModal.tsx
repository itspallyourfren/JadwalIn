// src/screens/CampusEventModal.tsx - Anime Visual Novel Story Prompt with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, Sparkles, Zap, Sun, AlertTriangle, BookOpen, CheckCircle2 } from 'lucide-react';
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
    const badges: React.ReactNode[] = [];

    if (choice.energy !== 0) {
      const isPositive = choice.energy > 0;
      badges.push(
        <span
          key="energy"
          className={`px-2.5 py-0.5 rounded text-[11px] font-black border flex items-center gap-1 ${
            isPositive
              ? 'bg-sky-500/20 text-sky-300 border-sky-400/40'
              : 'bg-rose-950/40 text-rose-300 border-rose-500/40'
          }`}
        >
          <Zap size={12} />
          <span>{isPositive ? `+${choice.energy}` : choice.energy} Energi</span>
        </span>
      );
    }

    if (choice.joy !== 0) {
      const isPositive = choice.joy > 0;
      badges.push(
        <span
          key="joy"
          className={`px-2.5 py-0.5 rounded text-[11px] font-black border flex items-center gap-1 ${
            isPositive
              ? 'bg-amber-500/20 text-amber-300 border-amber-400/40'
              : 'bg-rose-950/40 text-rose-300 border-rose-500/40'
          }`}
        >
          <Sun size={12} />
          <span>{isPositive ? `+${choice.joy}` : choice.joy} Joy</span>
        </span>
      );
    }

    if (choice.stress !== 0) {
      const isRelief = choice.stress < 0;
      badges.push(
        <span
          key="stress"
          className={`px-2.5 py-0.5 rounded text-[11px] font-black border flex items-center gap-1 ${
            isRelief
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
              : 'bg-rose-950/40 text-rose-300 border-rose-500/40'
          }`}
        >
          <AlertTriangle size={12} />
          <span>{choice.stress > 0 ? `+${choice.stress}` : choice.stress} Stres</span>
        </span>
      );
    }

    if (choice.understanding !== 0) {
      badges.push(
        <span
          key="und"
          className="px-2.5 py-0.5 rounded text-[11px] font-black border bg-emerald-500/20 text-emerald-300 border-emerald-400/40 flex items-center gap-1"
        >
          <BookOpen size={12} />
          <span>+{choice.understanding} Pemahaman</span>
        </span>
      );
    }

    if (choice.progress !== 0) {
      badges.push(
        <span
          key="prog"
          className="px-2.5 py-0.5 rounded text-[11px] font-black border bg-sky-500/20 text-sky-300 border-sky-400/40 flex items-center gap-1"
        >
          <Sparkles size={12} />
          <span>+{choice.progress} Progres Tugas</span>
        </span>
      );
    }

    if (choice.targetScope && choice.targetScope !== 'Tidak Ada') {
      badges.push(
        <span
          key="scope"
          className="px-2.5 py-0.5 rounded text-[11px] font-black border bg-indigo-500/20 text-indigo-300 border-indigo-400/40 flex items-center gap-1"
        >
          <span>🎯 {choice.targetScope}</span>
        </span>
      );
    }

    return (
      <div className="flex flex-col gap-1.5 mt-2">
        <div className="flex flex-wrap gap-1.5">
          {badges.length > 0 ? (
            badges
          ) : (
            <span className="text-[11px] text-slate-400 font-bold italic">Tanpa perubahan stat langsung</span>
          )}
        </div>
        {choice.specialStatus && choice.specialStatus !== 'Tidak Ada' && (
          <div className="text-[11px] text-amber-200/90 bg-amber-950/40 border border-amber-500/30 rounded p-1.5 leading-relaxed font-medium">
            <span className="font-bold text-amber-300">Status Khusus:</span> {choice.specialStatus}
          </div>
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
        className="w-[880px] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full shadow-2xl"
          innerClassName="p-7 flex flex-col gap-5 text-white"
        >
          {/* 1. Header Banner */}
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded bg-amber-400/20 border border-amber-400/40 text-[11px] font-black tracking-widest text-amber-300 uppercase">
                  DILEMA KEHIDUPAN KAMPUS · {event.id}
                </span>
                <span className="text-slate-400 text-xs">·</span>
                <span className="text-[11px] text-sky-300 font-bold">
                  Siklus {currentRun.cycle}/16
                </span>
              </div>
              <h2 className="text-2xl font-black text-white tracking-wide">
                {event.title}
              </h2>
            </div>

            <div className="text-right">
              <span className="px-3 py-1 rounded-lg bg-sky-950/80 border border-sky-400/40 text-[11px] font-black text-sky-300 uppercase tracking-wider block">
                Fase: {currentRun.phase.toUpperCase()}
              </span>
            </div>
          </div>

          {/* 2. Visual Novel Dialogue Area */}
          <div className="flex items-start gap-4 bg-[#030d24]/85 border border-sky-400/30 rounded-2xl p-4 shadow-inner relative">
            {/* Character Avatar Portrait */}
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-xl overflow-hidden border-2 border-sky-400/50 shadow-md">
                <img
                  src={charAsset.avatar}
                  alt={charAsset.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border border-black flex items-center justify-center text-[9px] font-bold text-white shadow"
                style={{ backgroundColor: charAsset.themeColor }}
              >
                ★
              </span>
            </div>

            {/* Narrative Text */}
            <div className="flex-1 pr-6 flex flex-col justify-center min-h-[80px]">
              <span className="text-[11px] font-black text-amber-300 uppercase tracking-widest block mb-1">
                {charAsset.name} berkata:
              </span>
              <p className="text-xs text-sky-100/90 leading-relaxed italic font-medium">
                "{event.narrative}"
              </p>
            </div>

            {/* Decorative Quote Icon */}
            <MessageSquareQuote size={24} className="text-sky-400/25 absolute top-3 right-3 pointer-events-none" />
          </div>

          {/* 3. Decision Choices (Two Large Tactile Crystal Cards) */}
          <div className="grid grid-cols-2 gap-4 pt-1">
            {/* OPSI A */}
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleApplyChoice(event.choiceA)}
              className="cursor-pointer group flex flex-col"
            >
              <GlassPanel
                shape="cutTR"
                tone="glass"
                className="h-full group-hover:border-amber-400/80 transition-all duration-200"
                innerClassName="p-4 flex flex-col justify-between gap-3 h-full bg-[#051330]/90 group-hover:bg-[#092254]/95 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2 py-0.5 rounded bg-amber-400 text-slate-950 font-black text-[11px] uppercase tracking-wider">
                      OPSI A
                    </span>
                    <span className="text-[11px] text-slate-400 font-bold group-hover:text-amber-200 transition-colors">
                      Pilihan Keputusan
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-white group-hover:text-amber-200 transition-colors mt-1.5 leading-snug">
                    {event.choiceA.label || event.choiceA.text}
                  </h4>
                </div>

                <div>
                  {renderDeltaBadges(event.choiceA)}
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-black text-amber-300 group-hover:text-amber-200">
                    <span>PILIH OPSI INI</span>
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </GlassPanel>
            </motion.div>

            {/* OPSI B */}
            <motion.div
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleApplyChoice(event.choiceB)}
              className="cursor-pointer group flex flex-col"
            >
              <GlassPanel
                shape="cutBoth"
                tone="glass"
                className="h-full group-hover:border-sky-400/80 transition-all duration-200"
                innerClassName="p-4 flex flex-col justify-between gap-3 h-full bg-[#051330]/90 group-hover:bg-[#092254]/95 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="px-2 py-0.5 rounded bg-sky-400 text-slate-950 font-black text-[11px] uppercase tracking-wider">
                      OPSI B
                    </span>
                    <span className="text-[11px] text-slate-400 font-bold group-hover:text-sky-200 transition-colors">
                      Pilihan Keputusan
                    </span>
                  </div>
                  <h4 className="font-black text-sm text-white group-hover:text-sky-200 transition-colors mt-1.5 leading-snug">
                    {event.choiceB.label || event.choiceB.text}
                  </h4>
                </div>

                <div>
                  {renderDeltaBadges(event.choiceB)}
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-xs font-black text-sky-300 group-hover:text-sky-200">
                    <span>PILIH OPSI INI</span>
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              </GlassPanel>
            </motion.div>
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
