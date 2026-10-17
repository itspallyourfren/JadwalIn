// src/screens/GameplayScreen.tsx - PG-03 Core Gameplay Focused Study Desk HUD with Crystal Glass UI
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, Coffee, Play, Check } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CardFan } from '../components/CardFan';
import { CardInspectorPanel } from '../components/CardInspectorPanel';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { CrystalEdgeDock } from '../components/CrystalEdgeDock';
import { startGameplayHelpTour } from '../components/GameplayHelpTour';
import { GameplayModals } from '../components/GameplayModals';
import { GameplayTopBar } from '../components/GameplayTopBar';
import { LectureSlot } from '../components/LectureSlot';
import { TurnInModal } from '../components/TurnInModal';
import { TutorialGuide } from '../components/TutorialGuide';
import teknikJson from '../data/teknik.json';
import type { TaskId, TaskRunState, TechniqueData, TechniqueId } from '../data/types';
import { calcMentalBurden, getChapter } from '../engine/formula';
import { useGameStore } from '../store/useGameStore';

export const GameplayScreen: React.FC<{ onQuit: () => void; onStartNewRun?: () => void }> = ({
  onQuit,
  onStartNewRun,
}) => {
  const run = useGameStore((s) => s.currentRun);
  const isTutorialMode = useGameStore((s) => s.isTutorialMode);
  const executePlayCard = useGameStore((s) => s.executePlayCard);
  const executeQuickRest = useGameStore((s) => s.executeQuickRest);
  const rerollHand = useGameStore((s) => s.rerollHandAction);
  const handleLecture = useGameStore((s) => s.handleLectureAction);
  const advancePhase = useGameStore((s) => s.advancePhase);
  const acceptArrivalTask = useGameStore((s) => s.acceptArrivalTask);
  const setSelectedTaskIdStore = useGameStore((s) => s.setSelectedTaskId);
  const turnInTask = useGameStore((s) => s.turnInTask);

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isPauseOpen, setPauseOpen] = useState(false);
  const [isDraftOpen, setDraftOpen] = useState(false);
  const [isThinningOpen, setThinningOpen] = useState(false);
  const [isDeckOpen, setDeckOpen] = useState(false);
  const [isLogOpen, setLogOpen] = useState(false);
  const [isTargetModalOpen, setTargetModalOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<TechniqueId | null>(null);
  const [isRestSelected, setIsRestSelected] = useState(false);
  const [turnInTaskTarget, setTurnInTaskTarget] = useState<TaskRunState | null>(null);

  const runRef = useRef(run);
  const selectedCardIdRef = useRef(selectedCardId);
  const isRestSelectedRef = useRef(isRestSelected);
  const isSidebarOpenRef = useRef(isSidebarOpen);
  const isDeckOpenRef = useRef(isDeckOpen);
  const isLogOpenRef = useRef(isLogOpen);
  const isTargetModalOpenRef = useRef(isTargetModalOpen);
  const turnInTaskTargetRef = useRef(turnInTaskTarget);

  useEffect(() => {
    runRef.current = run;
    selectedCardIdRef.current = selectedCardId;
    isRestSelectedRef.current = isRestSelected;
    isSidebarOpenRef.current = isSidebarOpen;
    isDeckOpenRef.current = isDeckOpen;
    isLogOpenRef.current = isLogOpen;
    isTargetModalOpenRef.current = isTargetModalOpen;
    turnInTaskTargetRef.current = turnInTaskTarget;
  }, [run, selectedCardId, isRestSelected, isSidebarOpen, isDeckOpen, isLogOpen, isTargetModalOpen, turnInTaskTarget]);

  const selectedTaskId = run?.selectedTaskId ?? null;

  useEffect(() => {
    setSelectedCardId(null);
    setHoveredCardId(null);
    setIsRestSelected(false);
  }, [run?.phase, run?.cycle]);

  useEffect(() => {
    if (!run) return;
    if (run.cycle % 2 === 0 && run.lastDraftCycle !== run.cycle && !isDraftOpen) {
      setDraftOpen(true);
    }
  }, [run?.cycle, run?.lastDraftCycle, isDraftOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTutorialMode) return;
      if (e.key === 'Tab' || e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setSidebarOpen((v) => !v);
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        if (runRef.current?.lastRestResult) {
          useGameStore.getState().clearLastRestResult();
          return;
        }
        if (selectedCardIdRef.current !== null || isRestSelectedRef.current) {
          soundManager.playSfx('click');
          setSelectedCardId(null);
          setIsRestSelected(false);
          return;
        }
        if (isSidebarOpenRef.current) {
          setSidebarOpen(false);
          return;
        }
        if (isDeckOpenRef.current) {
          setDeckOpen(false);
          return;
        }
        if (isLogOpenRef.current) {
          setLogOpen(false);
          return;
        }
        if (isTargetModalOpenRef.current) {
          setTargetModalOpen(false);
          return;
        }
        if (turnInTaskTargetRef.current !== null) {
          setTurnInTaskTarget(null);
          return;
        }
        setPauseOpen((v) => !v);
      }
      if (e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setDeckOpen((v) => !v);
      }
      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setLogOpen((v) => !v);
      }
      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        startGameplayHelpTour();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!run) return null;

  const targetTask = selectedTaskId
    ? run.activeTasks.find((t) => t.id === selectedTaskId && t.status === 'ACTIVE')
    : undefined;

  const chapter = getChapter(run.cycle);
  const mentalBurden = calcMentalBurden(run.activeTasks, run.activeConditions);
  const selectedCard =
    (teknikJson as TechniqueData[]).find((t) => t.id === selectedCardId) ?? null;
  const validHoveredCardId =
    hoveredCardId && run.hand.includes(hoveredCardId) ? hoveredCardId : null;
  const validSelectedCardId =
    selectedCardId && run.hand.includes(selectedCardId) ? selectedCardId : null;
  const inspectedCardId =
    validHoveredCardId ?? validSelectedCardId ?? (isTutorialMode ? 'TEK_01' : null);
  const inspectedCard =
    (teknikJson as TechniqueData[]).find((t) => t.id === inspectedCardId) ?? null;

  const handleSelectTask = (id: TaskId) => {
    soundManager.playSfx('click');
    setSelectedTaskIdStore(id);
    setTargetModalOpen(false);
  };

  const handleCloseDraft = () => {
    setDraftOpen(false);
    if (!run) return;
    if ([4, 8, 12].includes(run.cycle) && !run.thinningUsed) {
      setTimeout(() => setThinningOpen(true), 200);
    }
  };

  const handleCardPlayInitiate = (id: TechniqueId) => {
    if (!targetTask) {
      setTargetModalOpen(true);
      return;
    }
    soundManager.playSfx('card');
    setSelectedCardId(id);
    setIsRestSelected(false);
  };

  const handleExecute = () => {
    if (selectedCardId) {
      soundManager.playSfx('card');
      executePlayCard(selectedCardId, selectedTaskId ?? undefined);
      setSelectedCardId(null);
      setHoveredCardId(null);
    } else if (isRestSelected) {
      soundManager.playSfx('rest');
      executeQuickRest();
      setIsRestSelected(false);
      setHoveredCardId(null);
    } else {
      soundManager.playSfx('click');
      advancePhase();
      setSelectedCardId(null);
      setHoveredCardId(null);
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 bg-[var(--color-blue-abyss)] overflow-hidden select-none">
      {/* 0. Layer Latar: CrystalBackdrop dengan tabletop_game.webp + Blue Color Grading */}
      <CrystalBackdrop src="/assets/bg/tabletop_game.webp" />

      {/* 1. Watermark di Tengah Layar (Vertikal 3 Baris di Belakang Meja Belajar) */}
      <div id="tutorial-cycle-phase" className="absolute top-[40%] left-0 right-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 leading-tight">
        <span className="text-4xl font-black text-white/30 tracking-[0.28em]">
          HARI {run.cycle}/16
        </span>
        <span className="text-8xl font-black text-white/40 tracking-[0.25em] my-0.5">
          {run.phase.toUpperCase()}
        </span>
        <span className="text-3xl font-black text-white/30 tracking-[0.35em]">
          CHAPTER {chapter}
        </span>
      </div>

      {/* 2. TopBar & 3 Pinned Tasks Sub-Header */}
      <GameplayTopBar
        run={run}
        targetTask={targetTask}
        chapter={chapter}
        mentalBurden={mentalBurden}
        isTutorialMode={isTutorialMode}
        onSelectTaskId={handleSelectTask}
        onOpenSidebar={() => setSidebarOpen(true)}
        onOpenPause={() => setPauseOpen(true)}
        onTurnInClick={(task) => setTurnInTaskTarget(task)}
      />

      {/* 4. Center Desk: Tabletop Study Space & Card Fan */}
      <div className="flex-1 flex flex-col items-center justify-end relative z-10 pb-1">
        {/* Top Emergency SKS Alert Banner if active */}
        <div className="text-center flex flex-col items-center pb-2 min-h-[32px]">
          {run.hand.includes('TEK_24') && (
            <div className="px-6 py-1.5 rounded-full bg-rose-950/90 border border-rose-500/50 shadow-lg flex items-center gap-2.5 text-xs font-black text-rose-300 select-none">
              <span>🚨</span>
              <span>KARTU DARURAT AKTIF: SISTEM KEBUT SEMALAM (SKS)</span>
            </div>
          )}
        </div>

        {/* 3 Playing Cards Fan */}
        <div id="tutorial-hand-cards" className="w-full flex justify-center items-end relative">
          <CardFan
            hand={run.hand}
            selectedCardId={selectedCardId}
            currentEnergy={run.stats.energy}
            currentPhase={run.phase}
            allowedCardId={isTutorialMode ? (selectedCardId === 'TEK_01' ? null : 'TEK_01') : undefined}
            hasActiveFinalProject={run.activeTasks.some(
              (t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE'
            )}
            onPlayCard={handleCardPlayInitiate}
            onCancelCard={() => {
              if (isTutorialMode) return;
              soundManager.playSfx('click');
              setSelectedCardId(null);
            }}
            onHoverCard={setHoveredCardId}
          />
        </div>

        {/* Action Controls: Tactile Anime Game Controls (Circle Reroll, Hero Execute, Circle Rest) */}
        <div id="tutorial-quick-actions" className="z-20 flex items-center justify-center gap-6 pt-2 pb-1">
          {/* REROLL (Circular Button with text outside) */}
          <div className="flex flex-col items-center">
            <motion.button
              whileHover={!isTutorialMode && run.rerollsLeft > 0 ? { scale: 1.1, rotate: -15 } : {}}
              whileTap={!isTutorialMode && run.rerollsLeft > 0 ? { scale: 0.92 } : {}}
              onClick={() => {
                if (!isTutorialMode && run.rerollsLeft > 0) {
                  soundManager.playSfx('card');
                  rerollHand();
                }
              }}
              disabled={isTutorialMode || run.rerollsLeft <= 0}
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all select-none shadow-xl ${!isTutorialMode && run.rerollsLeft > 0
                ? 'bg-gradient-to-b from-[#133374] to-[#071638] border-2 border-sky-400/70 hover:border-sky-300 text-sky-300 hover:shadow-[0_0_20px_rgba(56,189,248,0.5)] cursor-pointer active:brightness-95'
                : 'bg-[#0a1428] border-2 border-slate-700/60 opacity-40 grayscale cursor-not-allowed text-slate-500'
                }`}
              title={isTutorialMode ? 'Reroll dinonaktifkan dalam tutorial' : 'Kocok ulang kartu di tangan'}
            >
              <RotateCcw size={22} className="text-sky-300" />
            </motion.button>
            <span className="text-[11px] font-black uppercase tracking-wider text-white mt-1.5 leading-none">
              Reroll
            </span>
            <span className="text-[11px] font-extrabold text-sky-300 leading-none mt-1">
              {run.rerollsLeft}/2 Kuota
            </span>
          </div>

          {/* EXECUTE (Center Hero: Fixed w-80 h-14 with 2-line layout & absolute icon) */}
          <div id="tutorial-execute-button" className="flex flex-col items-center">
            <motion.button
              whileHover={!(isTutorialMode && selectedCardId !== 'TEK_01') ? { scale: 1.03 } : {}}
              whileTap={!(isTutorialMode && selectedCardId !== 'TEK_01') ? { scale: 0.97 } : {}}
              onClick={handleExecute}
              disabled={isTutorialMode && selectedCardId !== 'TEK_01'}
              className={`w-80 h-14 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500 border-2 border-amber-200/80 shadow-[0_8px_30px_rgba(255,166,43,0.4)] text-slate-950 font-black flex flex-col justify-center px-6 transition-all select-none relative overflow-hidden ${isTutorialMode && selectedCardId !== 'TEK_01'
                ? 'opacity-40 grayscale cursor-not-allowed'
                : 'hover:from-amber-400 hover:to-orange-400 cursor-pointer'
                }`}
            >
              {/* Specular Sheen Top Line */}
              <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-white/80 to-transparent pointer-events-none" />

              <span className="text-[11px] uppercase tracking-widest font-black text-amber-950/80 leading-tight">
                {selectedCard || isRestSelected ? 'AKSI TERPILIH' : 'AKSI DEFAULT'}
              </span>
              <span className="text-sm font-black text-slate-950 truncate max-w-[210px] leading-tight mt-0.5">
                {selectedCard
                  ? selectedCard.name.toUpperCase()
                  : isRestSelected
                    ? 'ISTIRAHAT CEPAT'
                    : 'LEWATI BABAK INI'}
              </span>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-950/20 border border-amber-950/20 flex items-center justify-center text-slate-950">
                {selectedCard || isRestSelected ? (
                  <Check size={18} className="stroke-[3]" />
                ) : (
                  <Play size={16} fill="currentColor" />
                )}
              </div>
            </motion.button>
            {/* Secondary cancel shortcut below execute button when action is selected */}
            <div className="h-[26px] flex items-center justify-center mt-1">
              <AnimatePresence>
                {!isTutorialMode && (selectedCard || isRestSelected) && (
                  <motion.button
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    onClick={() => {
                      soundManager.playSfx('click');
                      setSelectedCardId(null);
                      setIsRestSelected(false);
                    }}
                    className="flex items-center gap-1.5 text-xs font-black text-rose-300 hover:text-rose-100 cursor-pointer transition-all px-2.5 py-0.5 rounded-lg bg-rose-950/40 hover:bg-rose-900/60 border border-rose-500/40 hover:border-rose-400 select-none shadow-sm"
                    title="Batalkan pilihan aksi ini (ESC)"
                  >
                    <RotateCcw size={12} className="stroke-[3]" />
                    <span>Batal Pilih (Esc)</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* REST (Circular Button with text outside) */}
          <div className="flex flex-col items-center">
            {(() => {
              const isTimeBlocking = run.activeConditions?.some((c) => c.key === 'buff_time_blocking');
              const isRestDisabled = isTutorialMode;
              return (
                <>
                  <motion.button
                    whileHover={!isRestDisabled ? { scale: 1.1 } : {}}
                    whileTap={!isRestDisabled ? { scale: 0.92 } : {}}
                    disabled={isRestDisabled}
                    onClick={() => {
                      if (isRestDisabled) return;
                      soundManager.playSfx('click');
                      setIsRestSelected(!isRestSelected);
                      setSelectedCardId(null);
                    }}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all select-none shadow-xl ${isRestDisabled
                      ? 'bg-slate-900 border-2 border-slate-700/60 opacity-40 grayscale cursor-not-allowed text-slate-500'
                      : isRestSelected
                        ? 'bg-gradient-to-b from-[#4a300a] to-[#261503] border-2 border-amber-400 ring-4 ring-amber-400/40 shadow-[0_0_25px_rgba(251,191,36,0.4)] text-amber-300 cursor-pointer'
                        : 'bg-gradient-to-b from-[#0a2f26] to-[#071928] border-2 border-emerald-400/70 hover:border-emerald-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.4)] text-emerald-300 cursor-pointer'
                      }`}
                    title={isTutorialMode ? 'Istirahat dinonaktifkan dalam tutorial' : isTimeBlocking ? 'Istirahat cepat (Time Blocking aktif: efisiensi pemulihan -50%)' : 'Istirahat cepat untuk memulihkan energi dan joy'}
                  >
                    <Coffee
                      size={22}
                      className={isRestSelected && !isRestDisabled ? 'text-amber-300 scale-110' : 'text-emerald-300'}
                    />
                  </motion.button>
                  <span
                    className={`text-[11px] font-black uppercase tracking-wider mt-1.5 leading-none ${isRestDisabled ? 'text-slate-500' : isRestSelected ? 'text-amber-300' : 'text-white'
                      }`}
                  >
                    Istirahat
                  </span>
                </>
              );
            })()}
            <div className="h-[14px]" />
          </div>
        </div>
      </div>

      {/* 5. Companion Index Note: Floating beside hand cards in tabletop study area */}
      <div id="tutorial-card-inspector" className="absolute left-[60%] md:left-[65%] bottom-80 z-30 pointer-events-auto">
        <AnimatePresence mode="wait">
          {inspectedCard && (
            <CardInspectorPanel
              key={inspectedCard.id}
              card={inspectedCard}
              isLocked={selectedCardId === inspectedCard.id}
            />
          )}
        </AnimatePresence>
      </div>

      {/* 6. Right Side Vertical Utility Toolbar (CrystalEdgeDock) */}
      <div className={isTutorialMode ? 'pointer-events-none opacity-30' : ''}>
        <CrystalEdgeDock
          id="tutorial-edge-dock"
          onOpenDossier={() => setSidebarOpen(true)}
          onOpenDeck={() => setDeckOpen(true)}
          onOpenLog={() => setLogOpen(true)}
          onOpenHelp={() => startGameplayHelpTour()}
          onOpenPause={() => setPauseOpen(true)}
        />
      </div>

      {/* 6. Lecture Pop-up if Active */}
      {run.lectureActive && (
        <div id="tutorial-lecture">
          <LectureSlot
            onAttend={() => handleLecture(true)}
            onSkip={() => handleLecture(false)}
            absenceCount={run.absenceCount}
          />
        </div>
      )}

      {/* 7. Modals & Overlays Container */}
      <GameplayModals
        run={run}
        isSidebarOpen={isSidebarOpen}
        onCloseSidebar={() => setSidebarOpen(false)}
        onSelectTask={handleSelectTask}
        isPauseOpen={isPauseOpen}
        onResumePause={() => setPauseOpen(false)}
        onQuit={onQuit}
        isDraftOpen={isDraftOpen}
        onCloseDraft={handleCloseDraft}
        isThinningOpen={isThinningOpen}
        onCloseThinning={() => setThinningOpen(false)}
        isDeckOpen={isDeckOpen}
        onCloseDeck={() => setDeckOpen(false)}
        isLogOpen={isLogOpen}
        onCloseLog={() => setLogOpen(false)}
        isTargetModalOpen={isTargetModalOpen}
        onCloseTargetModal={() => setTargetModalOpen(false)}
        onAcceptArrivalTask={acceptArrivalTask}
        onTurnInTask={(task) => setTurnInTaskTarget(task)}
        isTutorialMode={isTutorialMode}
      />

      <TurnInModal
        task={turnInTaskTarget}
        currentUnderstanding={turnInTaskTarget ? (run.courseUnderstanding[turnInTaskTarget.course] ?? 0) : 0}
        isOpen={!!turnInTaskTarget}
        isCelyn={run.characterId === 'CHR-03'}
        isTutorialMode={isTutorialMode}
        onClose={() => {
          if (isTutorialMode) return;
          setTurnInTaskTarget(null);
        }}
        onConfirm={(id) => {
          turnInTask(id);
          setTurnInTaskTarget(null);
        }}
      />

      {/* 8. Interactive Tutorial Guide & 1-Cycle Sandbox Controller */}
      {isTutorialMode && (
        <TutorialGuide
          phase={run.phase}
          cycle={run.cycle}
          activeTasks={run.activeTasks}
          selectedCardId={selectedCardId}
          isTurnInModalOpen={!!turnInTaskTarget}
          onStartNewRun={() => {
            if (onStartNewRun) onStartNewRun();
            else onQuit();
          }}
          onQuit={onQuit}
        />
      )}
    </div>
  );
};
