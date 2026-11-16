// src/screens/GameplayScreen.tsx - PG-03 Core Gameplay Focused Study Desk HUD with Crystal Glass UI
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CardFan } from '../components/CardFan';
import { CardInspectorPanel } from '../components/CardInspectorPanel';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { CrystalEdgeDock } from '../components/CrystalEdgeDock';
import { FloatingNumbersFx, type FloatingItem } from '../components/FloatingNumbersFx';
import { startGameplayHelpTour } from '../components/GameplayHelpTour';
import { GameplayBottomControls } from '../components/GameplayBottomControls';
import { GameplayModals } from '../components/GameplayModals';
import { GameplayTopBar } from '../components/GameplayTopBar';
import { AnnaFloatingCompanion } from '../components/AnnaFloatingCompanion';
import { PinnedTasksDocket } from '../components/PinnedTasksDocket';
import { LectureSlot } from '../components/LectureSlot';
import { TutorialGuide } from '../components/TutorialGuide';
import type { TabType } from '../components/DeckViewerModal';
import { getClosingPhaseCard } from '../data/closingPhaseCards';
import { getFallacyCard } from '../data/fallacyCards';
import teknikJson from '../data/teknik.json';
import type { ActiveRunState, Phase, TaskId, TaskRunState, TechniqueData, TechniqueId } from '../data/types';
import { calcMentalBurden, calcTensionMetrics, getChapter, getSkippedPhasesBetween, getTaskEffectiveRemainingBabak } from '../engine/formula';
import { isTechniquePlayable, sanitizeDeckPiles } from '../engine/deck';
import { calcEffectiveCardStats, checkIsPreviousActionStudy } from '../engine/technique';
import { t, tPhase, tCourse } from '../engine/i18n';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';

export const GameplayScreen: React.FC<{ onQuit: () => void; onStartNewRun?: () => void; run?: ActiveRunState }> = ({
  onQuit,
  onStartNewRun,
  run: propRun,
}) => {
  const locale = useSettingsStore((s) => s.locale);
  const storeRun = useGameStore((s) => s.currentRun);
  const lastRunRef = useRef(storeRun);
  if (storeRun) lastRunRef.current = storeRun;
  const run = propRun ?? storeRun ?? lastRunRef.current;
  const isTutorialMode = useGameStore((s) => s.isTutorialMode);
  const executePlayCard = useGameStore((s) => s.executePlayCard);
  const executeQuickRest = useGameStore((s) => s.executeQuickRest);
  const rerollHand = useGameStore((s) => s.rerollHandAction);
  const handleLecture = useGameStore((s) => s.handleLectureAction);
  const advancePhase = useGameStore((s) => s.advancePhase);
  const acceptArrivalTask = useGameStore((s) => s.acceptArrivalTask);
  const pinTask = useGameStore((s) => s.pinTask);
  const setSelectedTaskIdStore = useGameStore((s) => s.setSelectedTaskId);
  const turnInTask = useGameStore((s) => s.turnInTask);
  const submitClutchFinalProject = useGameStore((s) => s.submitClutchFinalProject);

  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isPauseOpen, setPauseOpen] = useState(false);
  const [isDraftOpen, setDraftOpen] = useState(false);
  const [isThinningOpen, setThinningOpen] = useState(false);
  const [isDeckOpen, setDeckOpen] = useState(false);
  const [deckInitialTab, setDeckInitialTab] = useState<TabType>('ALL');
  const [isLogOpen, setLogOpen] = useState(false);
  const [isTargetModalOpen, setTargetModalOpen] = useState(false);
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId | null>(null);
  const [selectedCardIndex, setSelectedCardIndex] = useState<number | null>(null);
  const [pendingCardIdToPlay, setPendingCardIdToPlay] = useState<TechniqueId | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<TechniqueId | null>(null);
  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const [isRestSelected, setIsRestSelected] = useState(false);
  const [turnInTaskTarget, setTurnInTaskTarget] = useState<TaskRunState | null>(null);
  const [floatingItems, setFloatingItems] = useState<FloatingItem[]>([]);
  const [isLectureTransitioning, setIsLectureTransitioning] = useState(false);
  const [interludeMessage, setInterludeMessage] = useState<string | null>(null);

  // Auto-dismiss interlude toast banner after 3.5 seconds
  useEffect(() => {
    if (!interludeMessage) return;
    const timer = setTimeout(() => {
      setInterludeMessage(null);
    }, 3500);
    return () => clearTimeout(timer);
  }, [interludeMessage]);

  const stateRef = useRef({ run, selectedCardId, selectedCardIndex, isRestSelected, isSidebarOpen, isDeckOpen, isLogOpen, isTargetModalOpen, turnInTaskTarget });
  useEffect(() => {
    stateRef.current = { run, selectedCardId, selectedCardIndex, isRestSelected, isSidebarOpen, isDeckOpen, isLogOpen, isTargetModalOpen, turnInTaskTarget };
  });

  const selectedTaskId = run?.selectedTaskId ?? null;
  const rasheedExtraBurden = Boolean(run && run.characterId === 'CHR-10' && !run.isAiCatastrophicCrash)
    ? Math.floor((run?.aiDriftRisk ?? 0) / 25)
    : 0;
  const mentalBurden = run ? calcMentalBurden(run.activeTasks, run.activeConditions, run.pinnedTaskIds, run.characterId === 'CHR-10' ? run.aiSlotTaskId : null, rasheedExtraBurden) : 0;
  const minActiveTaskRemaining = run
    ? run.activeTasks.filter((t) => t.status === 'ACTIVE').reduce((min, t) => Math.min(min, getTaskEffectiveRemainingBabak(t, run.cycle, run.phase)), Infinity)
    : Infinity;
  const tension = run
    ? calcTensionMetrics(run.stats.stress, mentalBurden, minActiveTaskRemaining)
    : { tensionIndex: 0, dimOpacity: 0, vignetteSpread: 60, vignetteOpacity: 0, heartbeatIntervalMs: 1150 };

  const isApathyCritical = Boolean(run && run.stats.joy === 0 && run.apathyStreak >= 3);
  const isBurnoutCritical = Boolean(run && run.stats.stress >= 10 && run.burnoutStreak >= 2);
  const isCriticalDanger = isApathyCritical || isBurnoutCritical;

  const hasTa = Boolean(run?.activeTasks?.some((t) => t.scale === 'Tugas Akhir'));
  const isStudyPrevAction = Boolean(run && checkIsPreviousActionStudy(run));
  const hasAnyLowProgressTask = Boolean(
    run?.activeTasks?.some((t) => t.status === 'ACTIVE' && t.targetProgress > 0 && t.progress / t.targetProgress < 0.25)
  );
  const hasPlayableCard = useMemo(() => {
    if (!run?.hand) return false;
    const allTek = teknikJson as TechniqueData[];
    const allowed = isTutorialMode ? 'TEK_01' : null;
    return run.hand.some((id) => {
      const c = allTek.find((t) => t.id === id) ?? getFallacyCard(id) ?? getClosingPhaseCard(id);
      const isFree =
        (id === 'TEK_32' && isStudyPrevAction) ||
        (id === 'TEK_31' && hasAnyLowProgressTask) ||
        (run.characterId === 'CHR-09' && id === 'TEK_38') ||
        id === 'TEK_36';
      const selectedTask = run.activeTasks.find((t) => t.id === run.selectedTaskId) ?? run.activeTasks.find((t) => t.status === 'ACTIVE');
      const targetCourseUnderstanding = selectedTask ? (run.courseUnderstanding[selectedTask.course] ?? 0) : undefined;
      const cardContext = {
        targetTaskScale: selectedTask?.scale,
        targetCourseUnderstanding,
      };
      return c ? isTechniquePlayable(c, run.stats.energy, run.phase, hasTa, allowed, run.characterId, isFree, undefined, cardContext) : false;
    });
  }, [run, hasTa, isTutorialMode, isStudyPrevAction, hasAnyLowProgressTask]);

  useEffect(() => {
    setSelectedCardId(null);
    setSelectedCardIndex(null);
    setHoveredCardId(null);
    setHoveredCardIndex(null);
    setIsRestSelected(false);
  }, [run?.phase, run?.cycle]);

  const draftTriggeredCycleRef = useRef<number | null>(null);
  useEffect(() => {
    if (!run || run.endgamePhase?.isActive) return;
    if (run.cycle % 2 === 0 && run.lastDraftCycle !== run.cycle && draftTriggeredCycleRef.current !== run.cycle && !isDraftOpen) {
      draftTriggeredCycleRef.current = run.cycle;
      setDraftOpen(true);
    }
  }, [run?.cycle, run?.lastDraftCycle, run?.endgamePhase?.isActive, isDraftOpen]);

  // Audio Tension: Dynamic Heartbeat driven by cumulative tension
  useEffect(() => {
    if (!run || tension.tensionIndex < 0.25 || isPauseOpen) return;
    soundManager.playHeartbeat();
    const interval = setInterval(() => {
      soundManager.playHeartbeat();
    }, tension.heartbeatIntervalMs);
    return () => clearInterval(interval);
  }, [tension.tensionIndex, tension.heartbeatIntervalMs, isPauseOpen, run]);

  // Auto-heal duplicate cards in hand or deck desync (instant fix for active runs)
  useEffect(() => {
    if (!run || run.characterId === 'CHR-09') return;
    const isHandDuplicated = new Set(run.hand).size < run.hand.length;
    const isDeckDuplicated = new Set(run.deck).size < run.deck.length;
    if (isHandDuplicated || isDeckDuplicated) {
      const sanitized = sanitizeDeckPiles(
        run.deck,
        run.hand,
        run.drawPile,
        run.discardPile,
        run.exhaustPile,
        run.characterId,
        false
      );
      useGameStore.setState((s) => {
        if (!s.currentRun) return s;
        return {
          currentRun: {
            ...s.currentRun,
            deck: sanitized.deck,
            hand: sanitized.hand,
            drawPile: sanitized.drawPile,
            discardPile: sanitized.discardPile,
          },
        };
      });
    }
  }, [run?.hand, run?.deck, run?.characterId]);

  useEffect(() => {
    const handleBlur = () => setHoveredCardId(null);
    const handleDocMouseLeave = (e: MouseEvent) => {
      if (!e.relatedTarget && !(e as { toElement?: Element }).toElement) setHoveredCardId(null);
    };
    window.addEventListener('blur', handleBlur);
    document.addEventListener('mouseleave', handleDocMouseLeave);
    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('mouseleave', handleDocMouseLeave);
    };
  }, []);

  const targetTask = selectedTaskId && run ? run.activeTasks.find((t) => t.id === selectedTaskId && t.status === 'ACTIVE') : undefined;
  const isTargetTaskLowProgress = Boolean(targetTask && targetTask.targetProgress > 0 && targetTask.progress / targetTask.targetProgress < 0.25);
  const isTek31Free = targetTask ? isTargetTaskLowProgress : hasAnyLowProgressTask;
  const chapter = run ? getChapter(run.cycle) : 1;
  const selectedCard = (teknikJson as TechniqueData[]).find((t) => t.id === selectedCardId) ?? getFallacyCard(selectedCardId) ?? getClosingPhaseCard(selectedCardId) ?? null;
  const isOverlayOpen = Boolean(
    isSidebarOpen || isPauseOpen || isDraftOpen || isThinningOpen ||
    isDeckOpen || isLogOpen || isTargetModalOpen || turnInTaskTarget ||
    run?.lectureActive || run?.pendingEventId || run?.pendingPinSwapTaskId ||
    run?.pendingTaskArrival || run?.pendingOptionalTaskOffer || run?.pendingCompetitionContinue || run?.pendingEndgameChoice
  );
  useEffect(() => { if (isOverlayOpen) setHoveredCardId(null); }, [isOverlayOpen]);
  const validHoveredCardId = !isOverlayOpen && hoveredCardId && run?.hand.includes(hoveredCardId) ? hoveredCardId : null;
  const validSelectedCardId = !isOverlayOpen && selectedCardId && run?.hand.includes(selectedCardId) ? selectedCardId : null;
  const inspectedCardId = validHoveredCardId ?? validSelectedCardId ?? (isTutorialMode && !isOverlayOpen ? 'TEK_01' : null);
  const inspectedCard = (teknikJson as TechniqueData[]).find((t) => t.id === inspectedCardId) ?? getFallacyCard(inspectedCardId) ?? getClosingPhaseCard(inspectedCardId) ?? null;

  const handleSelectTask = useCallback((id: TaskId) => {
    soundManager.playSfx('click');
    setSelectedTaskIdStore(id);
    setTargetModalOpen(false);
    if (pendingCardIdToPlay) {
      setSelectedCardId(pendingCardIdToPlay);
      setPendingCardIdToPlay(null);
    }
  }, [setSelectedTaskIdStore, pendingCardIdToPlay]);

  const handleOpenSidebar = useCallback(() => { setHoveredCardId(null); setSidebarOpen(true); }, []);
  const handleOpenPause = useCallback(() => { setHoveredCardId(null); setPauseOpen(true); }, []);
  const handleTurnInClick = useCallback((task: TaskRunState) => { setHoveredCardId(null); setTurnInTaskTarget(task); }, []);
  const handleOpenDeck = useCallback(() => { setHoveredCardId(null); setDeckInitialTab('ALL'); setDeckOpen(true); }, []);
  const handleOpenLog = useCallback(() => { setHoveredCardId(null); setLogOpen(true); }, []);
  const handleOpenHelp = useCallback(() => { setHoveredCardId(null); startGameplayHelpTour(undefined, locale); }, [locale]);

  const handleCloseDraft = useCallback(() => {
    setDraftOpen(false);
    const cur = useGameStore.getState().currentRun;
    if (cur && !cur.endgamePhase?.isActive && [4, 8, 12].includes(cur.cycle) && !cur.thinningUsed) {
      setTimeout(() => setThinningOpen(true), 200);
    }
  }, []);

  const handleCardPlayInitiate = useCallback((id: TechniqueId, handIndex?: number) => {
    if (id === 'TEK_38' || id === 'TEK_59' || id === 'TEK_60') {
      soundManager.playSfx('card');
      setSelectedCardId(id);
      setSelectedCardIndex(handIndex ?? null);
      setHoveredCardId(null);
      setHoveredCardIndex(null);
      setIsRestSelected(false);
      return;
    }
    let sTaskId = useGameStore.getState().currentRun?.selectedTaskId;
    const isTaskActive = sTaskId && run?.activeTasks.some((t) => t.id === sTaskId && t.status === 'ACTIVE');
    if (!isTaskActive && run) {
      const activePinned = (run.pinnedTaskIds ?? [])
        .map((pId) => run.activeTasks.find((t) => t.id === pId && t.status === 'ACTIVE'))
        .filter((t): t is TaskRunState => Boolean(t))
        .sort((a, b) => getTaskEffectiveRemainingBabak(a, run.cycle, run.phase) - getTaskEffectiveRemainingBabak(b, run.cycle, run.phase));
      sTaskId = activePinned[0]?.id ?? null;
      if (sTaskId) setSelectedTaskIdStore(sTaskId);
    }
    if (!sTaskId) {
      setPendingCardIdToPlay(id);
      setTargetModalOpen(true);
      return;
    }
    soundManager.playSfx('card');
    setSelectedCardId(id);
    setSelectedCardIndex(handIndex ?? null);
    setHoveredCardId(null);
    setHoveredCardIndex(null);
    setIsRestSelected(false);
  }, [run, setSelectedTaskIdStore]);

  const handleCancelCard = useCallback(() => {
    if (isTutorialMode) return;
    soundManager.playCue('cancel');
    setSelectedCardId(null);
    setSelectedCardIndex(null);
    setHoveredCardId(null);
    setHoveredCardIndex(null);
  }, [isTutorialMode]);

  const handleReroll = useCallback(() => {
    if ((stateRef.current.run?.rerollsLeft ?? 0) > 0) {
      soundManager.playCue('retry');
      setSelectedCardId(null);
      setSelectedCardIndex(null);
      setHoveredCardId(null);
      setHoveredCardIndex(null);
      rerollHand();
    }
  }, [rerollHand]);

  const handleCancelSelection = useCallback(() => {
    soundManager.playCue('cancel');
    setSelectedCardId(null);
    setSelectedCardIndex(null);
    setHoveredCardId(null);
    setHoveredCardIndex(null);
    setIsRestSelected(false);
  }, []);

  const handleToggleRest = useCallback(() => {
    soundManager.playCue('select');
    setIsRestSelected((prev) => !prev);
    setSelectedCardId(null);
    setHoveredCardId(null);
  }, []);

  // Preview Task Objectives (Understanding & Progress) for PinnedTasksDocket
  const previewTaskDeltas = useMemo(() => {
    if (!selectedCard || !run) return { understanding: undefined, progress: undefined };
    const isFree = (selectedCard.id === 'TEK_32' && isStudyPrevAction) ||
      (selectedCard.id === 'TEK_31' && isTek31Free) ||
      (run.characterId === 'CHR-09' && selectedCard.id === 'TEK_38') ||
      selectedCard.id === 'TEK_36';
    const effective = calcEffectiveCardStats(selectedCard, run, run.selectedTaskId, isFree);
    return {
      understanding: effective.understanding > 0 ? effective.understanding : undefined,
      progress: effective.progress > 0 ? effective.progress : undefined,
    };
  }, [selectedCard, run, isStudyPrevAction, isTek31Free]);
  const previewDeltas = useMemo(() => {
    if (selectedCard) {
      if (selectedCard.id === 'TEK_32' && isStudyPrevAction) {
        return { energy: 2, joy: 2, stress: -3 };
      }
      if (selectedCard.id === 'TEK_31' && hasAnyLowProgressTask) {
        return {
          energy: 0,
          joy: selectedCard.joy !== 0 ? selectedCard.joy : undefined,
          stress: selectedCard.stress !== 0 ? selectedCard.stress : undefined,
        };
      }
      if (selectedCard.id === 'TEK_33') {
        if (run?.phase === 'Pagi') return { joy: 5 };
        if (run?.phase === 'Sore') return { energy: 6, stress: -4 };
        if (run?.phase === 'Malam') return { energy: 6, joy: -5, stress: -10 };
        return undefined;
      }
      const isFreeCard =
        (selectedCard.id === 'TEK_32' && isStudyPrevAction) ||
        (selectedCard.id === 'TEK_31' && hasAnyLowProgressTask) ||
        (run?.characterId === 'CHR-09' && selectedCard.id === 'TEK_38') ||
        selectedCard.id === 'TEK_36';
      const effectiveEnergy = run
        ? calcEffectiveCardStats(selectedCard, run, run.selectedTaskId, isFreeCard).energy
        : selectedCard.energy;
      return {
        energy: effectiveEnergy !== 0 ? effectiveEnergy : undefined,
        joy: selectedCard.joy !== 0 ? selectedCard.joy : undefined,
        stress: selectedCard.stress !== 0 ? selectedCard.stress : undefined,
      };
    }
    if (isRestSelected && run) {
      let restEng = 3;
      if (run.activeConditions?.some((c) => c.key === 'buff_135_rule')) restEng = 6;
      else if (run.activeConditions?.some((c) => c.key === 'buff_time_blocking')) restEng = 2;
      return { energy: Math.min(restEng, 10 - run.stats.energy), stress: -2 };
    }
    return undefined;
  }, [selectedCard, isRestSelected, run?.stats.energy, run?.activeConditions, run?.phase, isStudyPrevAction, hasAnyLowProgressTask]);

  const triggerFloatingNotification = useCallback((newItems: Omit<FloatingItem, 'id' | 'batchId'>[]) => {
    const batchId = `b-${Date.now()}`;
    const itemsWithId: FloatingItem[] = newItems.map((item, idx) => ({ ...item, id: `${batchId}-${idx}`, batchId }));
    setFloatingItems((prev) => [...prev, ...itemsWithId]);
  }, []);

  // Track phase advancement and notify when phases are skipped (e.g. sleep, cards, or Sudoku repair)
  const prevRunSeedRef = useRef<number | null>(null);
  const prevPhaseTrackRef = useRef<{ cycle: number; phase: Phase } | null>(null);

  useEffect(() => {
    if (!run) return;
    const current = { cycle: run.cycle, phase: run.phase };

    // Reset reference if switching runs
    if (prevRunSeedRef.current !== run.seed) {
      prevRunSeedRef.current = run.seed;
      prevPhaseTrackRef.current = current;
      return;
    }

    if (prevPhaseTrackRef.current) {
      const skipped = getSkippedPhasesBetween(prevPhaseTrackRef.current, current);
      if (skipped.length > 0) {
        soundManager.playCue('warning');
        const notifItems: Omit<FloatingItem, 'id' | 'batchId'>[] = skipped.map((s) => ({
          text: `⏳ ${t('common.phase', undefined, locale)} ${tPhase(s.phase, locale)} (${t('common.cycle', { cycle: s.cycle }, locale)}) ${locale === 'id' ? 'Terlewati!' : 'Skipped!'}`,
          type: 'info',
        }));
        triggerFloatingNotification(notifItems);
      }
    }
    prevPhaseTrackRef.current = current;
  }, [run?.cycle, run?.phase, run?.seed, locale, triggerFloatingNotification]);

  // Consume pending floating alerts (Logical Fallacy deck inflow, pop-up choices, delayed phase payouts)
  useEffect(() => {
    const alerts = run?.pendingFloatingAlerts;
    if (alerts && alerts.length > 0) {
      triggerFloatingNotification(alerts);
      useGameStore.getState().clearPendingFloatingAlerts();
    }
  }, [run?.pendingFloatingAlerts, triggerFloatingNotification]);

  const triggerAiFloatingFeedback = useCallback(() => {
    const nextRun = useGameStore.getState().currentRun;
    if (nextRun?.characterId !== 'CHR-10') return;
    const aiLog = nextRun.actionHistory?.[0];
    if (!aiLog || !aiLog.title.includes('AI Co-Pilot')) return;
    const aiItems: Omit<FloatingItem, 'id'>[] = [];
    aiLog.deltaUnderstanding?.forEach((u) => {
      aiItems.push({ text: `🤖 ${locale === 'id' ? 'Riset AI' : 'AI Research'}: +${u.delta} ${t('common.understanding', undefined, locale)} (${tCourse(u.course, locale)})`, type: 'gain' });
    });
    aiLog.deltaProgress?.forEach((p) => {
      aiItems.push({ text: `🤖 AI Slot 2: +${p.delta} ${t('common.progress', undefined, locale)}`, type: 'progress' });
    });
    if (aiItems.length > 0) setTimeout(() => triggerFloatingNotification(aiItems), 350);
  }, [locale, triggerFloatingNotification]);

  // Lecture sequential transition handler (450ms interlude gap)
  const handleLectureWithInterlude = useCallback((attended: boolean) => {
    if (!run) return;
    const currentCourse = run.scheduledLectureCourse || 'Kuliah';
    const currentPhase = run.phase;

    // 1. Trigger exit animation on modal immediately
    setIsLectureTransitioning(true);

    // 2. Trigger floating notification if attended
    if (attended) {
      const bonusPemahaman = run.characterId === 'CHR-03' ? 25 : 20;
      triggerFloatingNotification([
        { text: `+${bonusPemahaman} ${t('common.understanding', undefined, locale)}`, type: 'gain' },
        { text: `-3 ${t('common.energy', undefined, locale)}`, type: 'loss' },
        { text: `+1 ${t('common.stress', undefined, locale)}`, type: 'stress' }
      ]);
      setInterludeMessage(locale === 'id'
        ? `✓ Sesi Kuliah ${currentCourse} (${currentPhase}) selesai dihadiri!`
        : `✓ Attended ${tCourse(currentCourse, locale)} (${tPhase(currentPhase, locale)})!`);
    } else {
      triggerFloatingNotification([{ text: `+1 ${locale === 'id' ? 'Bolos Kuliah' : 'Class Absence'}`, type: 'loss' }]);
      setInterludeMessage(locale === 'id'
        ? `Membolos sesi ${currentCourse} (${currentPhase}). Waktu babak ini bebas kamu pakai untuk beraktivitas di meja!`
        : `Skipped ${tCourse(currentCourse, locale)} (${tPhase(currentPhase, locale)}). You can now study freely at your desk!`);
    }

    // 3. Dispatch store action to record attendance & advance phase (only if attended)
    handleLecture(attended);

    // 4. Interlude desk pause (450ms) before allowing next sequential modal to mount
    setTimeout(() => {
      setIsLectureTransitioning(false);
      setTimeout(() => setInterludeMessage(null), 3000);
    }, 450);
  }, [run, locale, handleLecture, triggerFloatingNotification]);

  // Task arrival destination & feedback handler
  const handleAcceptArrivalTask = useCallback((pinToDesk = false) => {
    if (!run?.pendingTaskArrival) return;
    const taskName = run.pendingTaskArrival.name;
    const taskId = run.pendingTaskArrival.id;

    // 1. Terima tugas ke list aktif
    acceptArrivalTask();

    // 2. Jika pilih pasang di meja & slot meja tersedia
    if (pinToDesk) {
      const pinned = pinTask(taskId);
      if (pinned) {
        soundManager.playCue('snap');
        setSelectedTaskIdStore(taskId);
        setInterludeMessage(locale === 'id'
          ? `📌 Tugas '${taskName}' langsung dipasang di Meja Belajar!`
          : `📌 Task '${taskName}' pinned to your Study Desk!`);
      } else {
        soundManager.playCue('select');
        setInterludeMessage(locale === 'id'
          ? `📁 Meja penuh! Tugas '${taskName}' tersimpan di Laci Tugas.`
          : `📁 Desk full! Task '${taskName}' saved to Task Drawer.`);
      }
    } else {
      soundManager.playCue('select');
      setInterludeMessage(locale === 'id'
        ? `📁 Tugas '${taskName}' berhasil disimpan di Laci Tugas [TAB]!`
        : `📁 Task '${taskName}' safely stored in Task Drawer [TAB]!`);
    }

    setTimeout(() => {
      setInterludeMessage(null);
    }, 3000);
  }, [run, acceptArrivalTask, pinTask, setSelectedTaskIdStore]);

  const handleExecute = useCallback(() => {
    const s = stateRef.current;
    if (s.selectedCardId) {
      const card = (teknikJson as TechniqueData[]).find((t) => t.id === s.selectedCardId);
      if (!card) return;
      soundManager.playCue('snap');

      if (s.selectedCardId === 'TEK_36') {
        executePlayCard(s.selectedCardId, s.run?.selectedTaskId ?? undefined, s.selectedCardIndex ?? undefined);
        const updatedRun = useGameStore.getState().currentRun;
        const outcome = updatedRun?.adaptOutcome;
        if (outcome) {
          const stressDiff = outcome.finalStress - outcome.initialStress;
          const items: Omit<FloatingItem, 'id'>[] = [
            stressDiff !== 0 ? { text: `${stressDiff > 0 ? '+' : ''}${stressDiff} Stres`, type: stressDiff < 0 ? 'gain' as const : 'stress' as const } : { text: '0 Stres (Tertahan)', type: 'gain' as const },
            outcome.energyGained > 0 && { text: `+${outcome.energyGained} Energi`, type: 'gain' as const },
            outcome.reserveGained > 0 && { text: `+${outcome.reserveGained} Cadangan`, type: 'gain' as const },
            outcome.joyGained > 0 && { text: `+${outcome.joyGained} Joy`, type: 'gain' as const },
            outcome.burdenAdded > 0 && { text: `+${outcome.burdenAdded} Beban`, type: 'loss' as const },
            outcome.subconsciousBuff && { text: '✨ Subconscious (+20%)', type: 'gain' as const },
            outcome.consciousBuff && { text: '💡 Conscious (+15%)', type: 'gain' as const },
          ].filter(Boolean) as Omit<FloatingItem, 'id'>[];

          if (items.length > 0) triggerFloatingNotification(items);
        }
        setSelectedCardId(null); setSelectedCardIndex(null); setHoveredCardId(null); setHoveredCardIndex(null);
        return;
      }

      if (s.selectedCardId === 'TEK_38') {
        executePlayCard(s.selectedCardId, s.run?.selectedTaskId ?? undefined, s.selectedCardIndex ?? undefined);
        const updatedRun = useGameStore.getState().currentRun;
        const outcome = updatedRun?.lastDevilOutcome;
        if (outcome) {
          if (outcome.isTheCourt) {
            const isCd = outcome.courtOutcome === 'CARPE_DIEM';
            const isJm = outcome.courtOutcome === 'JUDGEMENT';
            setInterludeMessage(
              isCd
                ? `⚖️ Putusan Sidang: CARPE DIEM (${outcome.multiplier ?? 2}×)! Berkah Akademik Bebas Beban Mental!`
                : isJm
                ? `⚖️ Putusan Sidang: JUDGEMENT (${outcome.multiplier ?? 2}×)! ${outcome.devilDesc ?? 'Hukuman Mahkamah Malam Ditetapkan!'}`
                : `⚖️ Putusan Sidang: ${outcome.devilDesc ?? 'Efek Netral'} (${outcome.multiplier ?? 1}×)`
            );
            const statItems: Omit<FloatingItem, 'id'>[] = [
              outcome.deltaStats.energy !== 0 && { text: `${outcome.deltaStats.energy > 0 ? '+' : ''}${outcome.deltaStats.energy} Energi`, type: outcome.deltaStats.energy > 0 ? 'gain' as const : 'loss' as const },
              outcome.deltaStats.joy !== 0 && { text: `${outcome.deltaStats.joy > 0 ? '+' : ''}${outcome.deltaStats.joy} Joy`, type: outcome.deltaStats.joy > 0 ? 'gain' as const : 'loss' as const },
              outcome.deltaStats.stress !== 0 && { text: `${outcome.deltaStats.stress > 0 ? '+' : ''}${outcome.deltaStats.stress} Stres`, type: 'stress' as const },
              (outcome.deltaUnderstanding ?? 0) !== 0 && { text: `${outcome.deltaUnderstanding! > 0 ? '+' : ''}${outcome.deltaUnderstanding} Pemahaman`, type: 'gain' as const },
              isCd && { text: '✨ Carpe Diem (Bebas Beban Mental)', type: 'gain' as const },
              isJm && { text: '⚠️ Judgement (Penalti Belajar)', type: 'loss' as const },
            ].filter(Boolean) as Omit<FloatingItem, 'id'>[];
            if (statItems.length > 0) triggerFloatingNotification(statItems);
          } else if (outcome.isDisguised) {
            setInterludeMessage(`🎭 Penyamaran Terbongkar: The Devil ternyata kartu '${outcome.originalTechniqueName}'! (Bebas Biaya Energi)`);
            const statItems: Omit<FloatingItem, 'id'>[] = [
              (outcome.deltaProgress ?? 0) > 0 && { text: `+${outcome.deltaProgress} Progres`, type: 'progress' as const },
              (outcome.deltaUnderstanding ?? 0) > 0 && { text: `+${outcome.deltaUnderstanding} Pemahaman`, type: 'gain' as const },
              outcome.deltaStats.energy !== 0 && { text: `${outcome.deltaStats.energy > 0 ? '+' : ''}${outcome.deltaStats.energy} Energi`, type: outcome.deltaStats.energy > 0 ? 'gain' as const : 'loss' as const },
              outcome.deltaStats.joy !== 0 && { text: `${outcome.deltaStats.joy > 0 ? '+' : ''}${outcome.deltaStats.joy} Joy`, type: outcome.deltaStats.joy > 0 ? 'gain' as const : 'loss' as const },
              outcome.deltaStats.stress !== 0 && { text: `${outcome.deltaStats.stress > 0 ? '+' : ''}${outcome.deltaStats.stress} Stres`, type: 'stress' as const },
            ].filter(Boolean) as Omit<FloatingItem, 'id'>[];
            if (statItems.length > 0) triggerFloatingNotification(statItems);
          } else {
            setInterludeMessage(`😈 The Devil Terbuka: ${outcome.devilDesc ?? 'Takdir Terbuka'}`);
            const statItems: Omit<FloatingItem, 'id'>[] = [
              outcome.deltaStats.energy !== 0 && { text: `${outcome.deltaStats.energy > 0 ? '+' : ''}${outcome.deltaStats.energy} Energi`, type: outcome.deltaStats.energy > 0 ? 'gain' as const : 'loss' as const },
              outcome.deltaStats.joy !== 0 && { text: `${outcome.deltaStats.joy > 0 ? '+' : ''}${outcome.deltaStats.joy} Joy`, type: outcome.deltaStats.joy > 0 ? 'gain' as const : 'loss' as const },
              outcome.deltaStats.stress !== 0 && { text: `${outcome.deltaStats.stress > 0 ? '+' : ''}${outcome.deltaStats.stress} Stres`, type: 'stress' as const },
              (outcome.deltaUnderstanding ?? 0) !== 0 && { text: `${outcome.deltaUnderstanding! > 0 ? '+' : ''}${outcome.deltaUnderstanding} Pemahaman`, type: 'gain' as const },
            ].filter(Boolean) as Omit<FloatingItem, 'id'>[];
            if (statItems.length > 0) triggerFloatingNotification(statItems);
          }

          setTimeout(() => {
            setInterludeMessage(null);
          }, 3500);
        }
        setSelectedCardId(null); setSelectedCardIndex(null); setHoveredCardId(null); setHoveredCardIndex(null);
        return;
      }

      executePlayCard(s.selectedCardId, s.run?.selectedTaskId ?? undefined, s.selectedCardIndex ?? undefined);
      const updatedRun = useGameStore.getState().currentRun;
      const cardLog = updatedRun?.actionHistory?.find((l) => l.type === 'CARD' && l.techniqueId === s.selectedCardId);
      if (cardLog) {
        const items: Omit<FloatingItem, 'id'>[] = [];
        cardLog.deltaProgress?.forEach((p) => {
          const suffix = (cardLog.deltaProgress?.length ?? 0) > 1 ? ` (${p.taskName.slice(0, 10)})` : '';
          items.push({ text: `+${p.delta} Progres${suffix}`, type: 'progress' as const });
        });
        cardLog.deltaUnderstanding?.forEach((u) => {
          items.push({ text: `${u.delta > 0 ? '+' : ''}${u.delta} Pemahaman`, type: 'gain' as const });
        });
        const ds = cardLog.deltaStats;
        if (ds?.energy && ds.energy !== 0) {
          items.push({
            text: `${ds.energy > 0 ? '+' : ''}${ds.energy} Energi`,
            type: ds.energy > 0 ? 'gain' as const : 'loss' as const,
          });
        }
        if (ds?.joy && ds.joy !== 0) {
          items.push({
            text: `${ds.joy > 0 ? '+' : ''}${ds.joy} Joy`,
            type: ds.joy > 0 ? 'gain' as const : 'loss' as const,
          });
        }
        if (ds?.stress && ds.stress !== 0) {
          items.push({
            text: `${ds.stress > 0 ? '+' : ''}${ds.stress} Stres`,
            type: 'stress' as const,
          });
        }
        if (items.length > 0) triggerFloatingNotification(items);
      }
      triggerAiFloatingFeedback();
      setSelectedCardId(null); setSelectedCardIndex(null); setHoveredCardId(null); setHoveredCardIndex(null);
    } else if (s.isRestSelected) {
      soundManager.playCue('sleep');
      executeQuickRest();
      const updatedRun = useGameStore.getState().currentRun;
      const restLog = updatedRun?.actionHistory?.find((l) => l.type === 'REST');
      if (restLog) {
        const items: Omit<FloatingItem, 'id'>[] = [];
        const ds = restLog.deltaStats;
        if (ds?.energy && ds.energy !== 0) {
          items.push({ text: `${ds.energy > 0 ? '+' : ''}${ds.energy} Energi`, type: 'gain' });
        }
        if (ds?.stress && ds.stress !== 0) {
          items.push({ text: `${ds.stress > 0 ? '+' : ''}${ds.stress} Stres`, type: ds.stress < 0 ? 'gain' : 'stress' });
        }
        if (ds?.joy && ds.joy !== 0) {
          items.push({ text: `${ds.joy > 0 ? '+' : ''}${ds.joy} Joy`, type: ds.joy > 0 ? 'gain' : 'loss' });
        }
        if (items.length > 0) triggerFloatingNotification(items);
      }
      triggerAiFloatingFeedback();
      setIsRestSelected(false); setSelectedCardIndex(null); setHoveredCardId(null); setHoveredCardIndex(null);
    } else {
      if (hasPlayableCard || !isTutorialMode) return;
      soundManager.playCue('select');
      advancePhase();
      triggerAiFloatingFeedback();
      setSelectedCardId(null); setSelectedCardIndex(null); setHoveredCardId(null); setHoveredCardIndex(null);
    }
  }, [advancePhase, executePlayCard, executeQuickRest, hasPlayableCard, isTutorialMode, triggerAiFloatingFeedback]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture keys if user is typing in an input/textarea
      const targetTag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea') return;

      if (isTutorialMode) return;

      const keys = useSettingsStore.getState().keyBindings;
      const lowerKey = e.key.toLowerCase();

      // Helper matcher
      const matchKey = (bound: string) => {
        if (!bound) return false;
        if (bound.toLowerCase() === lowerKey) return true;
        if (bound.toLowerCase() === e.code.toLowerCase()) return true;
        return false;
      };

      if (matchKey(keys.openDossier) || e.key === 'Tab' || e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        setSidebarOpen((v) => !v);
        return;
      }

      if (matchKey(keys.cancelOrPause) || e.key === 'Escape') {
        e.preventDefault();
        const s = stateRef.current;
        if (s.run?.lastRestResult) { useGameStore.getState().clearLastRestResult(); return; }
        if (s.selectedCardId !== null || s.isRestSelected) {
          soundManager.playSfx('click');
          setSelectedCardId(null); setHoveredCardId(null); setIsRestSelected(false);
          return;
        }
        if (hoveredCardId !== null) { setHoveredCardId(null); return; }
        if (s.isSidebarOpen) return setSidebarOpen(false);
        if (s.isDeckOpen) return setDeckOpen(false);
        if (s.isLogOpen) return setLogOpen(false);
        if (s.isTargetModalOpen) { setTargetModalOpen(false); setPendingCardIdToPlay(null); return; }
        if (s.turnInTaskTarget !== null) return setTurnInTaskTarget(null);
        setPauseOpen((v) => !v);
        return;
      }

      // Shortcut: Pilih Kartu Tangan (1, 2, 3)
      if (matchKey(keys.selectCard1) || e.key === '1') {
        e.preventDefault();
        const currentHand = stateRef.current.run?.hand ?? [];
        if (currentHand[0]) handleCardPlayInitiate(currentHand[0], 0);
        return;
      }
      if (matchKey(keys.selectCard2) || e.key === '2') {
        e.preventDefault();
        const currentHand = stateRef.current.run?.hand ?? [];
        if (currentHand[1]) handleCardPlayInitiate(currentHand[1], 1);
        return;
      }
      if (matchKey(keys.selectCard3) || e.key === '3') {
        e.preventDefault();
        const currentHand = stateRef.current.run?.hand ?? [];
        if (currentHand[2]) handleCardPlayInitiate(currentHand[2], 2);
        return;
      }

      // Shortcut: Eksekusi Aksi (Enter / Spasi jika aksi terpilih)
      if (matchKey(keys.executeAction) || e.key === 'Enter') {
        e.preventDefault();
        handleExecute();
        return;
      }

      // Shortcut: Cari Ide Lain / Reroll (R)
      if (matchKey(keys.rerollHand) || e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        handleReroll();
        return;
      }

      // Shortcut: Rehat Sejenak (E)
      if (matchKey(keys.toggleRest) || e.key === 'e' || e.key === 'E') {
        e.preventDefault();
        handleToggleRest();
        return;
      }

      if (matchKey(keys.openDeck) || e.key === 'd' || e.key === 'D') {
        e.preventDefault();
        setDeckInitialTab('ALL');
        setDeckOpen((v) => !v);
        return;
      }

      if (matchKey(keys.openLog) || e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setLogOpen((v) => !v);
        return;
      }

      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        startGameplayHelpTour(undefined, locale);
        return;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTutorialMode, handleCardPlayInitiate, handleExecute, handleReroll, handleToggleRest, hoveredCardId]);

  const isCourtActive = Boolean(
    run?.characterId === 'CHR-09' && (run.isTheCourt || (run.courtCards && run.courtCards.length > 0) || run.activeConditions?.some((c) => c.key === 'the_court'))
  );
  const isPiaLabActive = Boolean(run?.characterId === 'CHR-12' && run?.modalQueue?.includes('PIA_REAGENT'));

  const tabletopSrc = useMemo(() => {
    if (isPiaLabActive) return '/assets/bg/tabletop_pia_lab.webp';
    if (run?.characterId === 'CHR-09' && (run.isTheCourt || (run.courtCards && run.courtCards.length > 0))) return '/assets/bg/tabletop_rendra_the_court.webp';
    if (run?.characterId === 'CHR-08' && run.isCodeBlue) return '/assets/bg/tabletop_mahika_code_blue.webp';
    if (run?.characterId === 'CHR-11' && run.isStudioCharrette) return '/assets/bg/tabletop_nindya_studio.webp';
    return '/assets/bg/tabletop_game.webp';
  }, [isPiaLabActive, run?.characterId, run?.isTheCourt, run?.courtCards, run?.isCodeBlue, run?.isStudioCharrette]);

  const phaseWatermarkText = useMemo(() => {
    if (!run) return '';
    if (isPiaLabActive) return locale === 'zh' ? '实验室' : locale === 'ja' ? '研究室' : locale === 'es-MX' ? 'LABORATORIO' : locale === 'id' ? 'LABORATORIUM' : 'LABORATORY';
    if (isCourtActive) return run.courtVariant ? run.courtVariant.replace(/_/g, ' ').toUpperCase() : 'THE COURT';
    if (run.characterId === 'CHR-08' && (run.isCodeBlue || run.activeConditions?.some((c) => c.key === 'code_blue'))) return 'CODE BLUE';
    if (run.characterId === 'CHR-11' && (run.isStudioCharrette || run.activeConditions?.some((c) => c.key === 'studio_charrette'))) return 'STUDIO CHARRETTE';
    return tPhase(run.phase, locale).toUpperCase();
  }, [run, isCourtActive, isPiaLabActive, locale]);

  if (!run) return null;

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 bg-[var(--color-blue-abyss)] overflow-hidden select-none">
      {/* 0. Layer Latar: CrystalBackdrop dengan tabletop dinamis sesuai kondisi darurat karakter */}
      <CrystalBackdrop src={tabletopSrc} />

      {/* 0.1 Dynamic Background Dimming (Latar meja belajar menggelap proporsional terhadap tensi) */}
      {tension.dimOpacity > 0 && (
        <div
          className="absolute inset-0 pointer-events-none z-[1] bg-[#1A0F0A] transition-opacity duration-700 ease-out"
          style={{ opacity: tension.dimOpacity }}
        />
      )}

      {/* 0.2 Cumulative Flat Crimson Tension Border (Notebook Warning Frame) */}
      {tension.vignetteOpacity > 0 && (
        <div
          className="absolute inset-0 pointer-events-none z-10 border-4 border-[#991B1B] animate-pulse transition-opacity duration-500 ease-out"
          style={{
            animationDuration: `${Math.max(0.7, tension.heartbeatIntervalMs / 1000)}s`,
            opacity: Math.min(0.85, tension.vignetteOpacity),
          }}
        />
      )}

      {/* 0.3 Tier 3 Imminent Game Over Hazard Frame */}
      {isCriticalDanger && (
        <div className="absolute inset-0 pointer-events-none z-10 border-4 border-dashed border-[#991B1B] animate-pulse" />
      )}

      {/* 1. Watermark di Tengah Layar (Vertikal 3 Baris di Belakang Meja Belajar) */}
      <div id="tutorial-cycle-phase" className="absolute top-[30%] left-0 right-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 leading-tight">
        <span className="text-4xl font-black text-white/30 tracking-[0.28em]">
          {isPiaLabActive ? (locale === 'zh' ? '实验阶段' : locale === 'ja' ? '実験フェーズ' : locale === 'es-MX' ? 'FASE EXPERIMENTAL' : locale === 'id' ? 'FASE EKSPERIMEN' : 'LAB EXPERIMENT') : `${t('common.cycle', { cycle: run.cycle }, locale).toUpperCase()}/16`}
        </span>
        <span
          className={`${
            phaseWatermarkText.length > 10
              ? 'text-5xl sm:text-6xl md:text-7xl tracking-[0.16em]'
              : 'text-8xl tracking-[0.25em]'
          } font-black text-white/40 my-0.5 text-center px-4`}
        >
          {phaseWatermarkText}
        </span>
        <span className="text-3xl font-black text-white/30 tracking-[0.35em]">
          {run.endgamePhase?.isActive && run.endgamePhase.choiceMode === 'CONTINUE'
            ? t('endgameChoice.closingBanner', undefined, locale).toUpperCase()
            : t('common.chapter', { chapter }, locale).toUpperCase()}
        </span>
      </div>

      {/* 2. TopBar & Left Academic Docket */}
      <GameplayTopBar
        run={run} targetTask={targetTask} chapter={chapter} mentalBurden={mentalBurden}
        isTutorialMode={isTutorialMode} previewDeltas={previewDeltas} onSelectTaskId={handleSelectTask}
        onOpenSidebar={handleOpenSidebar} onOpenPause={handleOpenPause} onTurnInClick={handleTurnInClick}
      />

      <PinnedTasksDocket
        run={run} isTutorialMode={isTutorialMode}
        previewUnderstandingDelta={previewTaskDeltas.understanding}
        previewProgressDelta={previewTaskDeltas.progress}
        onSelectTaskId={handleSelectTask}
        onOpenSidebar={handleOpenSidebar} onTurnInClick={handleTurnInClick}
      />

      {/* 3. Anna Reactive Companion Bubble in Upper Right */}
      {!isTutorialMode && <AnnaFloatingCompanion />}

      {/* 4. Center Desk: Tabletop Study Space & Card Fan */}
      {!isPiaLabActive && (
        <div
          className="flex-1 flex flex-col items-center justify-end relative z-10 pb-1"
          onClick={() => { if (hoveredCardId) setHoveredCardId(null); }}
        >
          <div className="text-center flex flex-col items-center pb-2 min-h-[32px]" />

          {/* 3 Playing Cards Fan */}
          <div id="tutorial-hand-cards" className="w-full flex justify-center items-end relative">
            <CardFan
              hand={run.hand} selectedCardId={selectedCardId} hoveredCardId={hoveredCardId}
              selectedCardIndex={selectedCardIndex} hoveredCardIndex={hoveredCardIndex}
              currentEnergy={run.stats.energy} currentPhase={run.phase} characterId={run.characterId} isCodeBlue={run.isCodeBlue}
              isStudyPrevAction={isStudyPrevAction}
              isTargetTaskLowProgress={isTek31Free}
              allowedCardId={isTutorialMode ? (selectedCardId === 'TEK_01' ? null : 'TEK_01') : undefined}
              hasActiveFinalProject={run.activeTasks.some((t) => t.scale === 'Tugas Akhir' && t.status === 'ACTIVE')}
              onPlayCard={handleCardPlayInitiate} onCancelCard={handleCancelCard}
              onHoverCard={(id, index) => { setHoveredCardId(id); setHoveredCardIndex(index ?? null); }}
            />
          </div>

          {/* Action Controls: Tactile Anime Game Controls (Circle Reroll, Hero Execute, Circle Rest) */}
          <div id="tutorial-quick-actions" className="z-20 w-full flex items-center justify-center">
            <GameplayBottomControls
              rerollsLeft={isCourtActive ? 0 : run.rerollsLeft} isTutorialMode={isTutorialMode}
              selectedCard={selectedCard} selectedCardId={selectedCardId} isRestSelected={isRestSelected}
              isTimeBlocking={Boolean(run.activeConditions?.some((c) => c.key === 'buff_time_blocking'))}
              hasPlayableCard={hasPlayableCard} isRestDisabled={isCourtActive}
              onReroll={handleReroll} onExecute={handleExecute} onCancelSelection={handleCancelSelection} onToggleRest={handleToggleRest}
            />
          </div>
        </div>
      )}

      {/* 5. Companion Index Note: Floating beside hand cards in tabletop study area */}
      <div id="tutorial-card-inspector" className="absolute right-24 bottom-72 z-30 pointer-events-none">
        <AnimatePresence>
          {inspectedCard && (() => {
            const isFree = (inspectedCard.id === 'TEK_32' && isStudyPrevAction) ||
              (inspectedCard.id === 'TEK_31' && isTek31Free) ||
              (run.characterId === 'CHR-09' && inspectedCard.id === 'TEK_38') ||
              inspectedCard.id === 'TEK_36';
            const effectiveStats = calcEffectiveCardStats(inspectedCard, run, run.selectedTaskId, isFree);
            return (
              <CardInspectorPanel
                key="active-inspected-card"
                card={inspectedCard}
                isLocked={selectedCardId === inspectedCard.id}
                isFree={isFree}
                effectiveEnergy={effectiveStats.energy}
                effectiveStats={effectiveStats}
              />
            );
          })()}
        </AnimatePresence>
      </div>

      {/* 6. Right Side Vertical Utility Toolbar (CrystalEdgeDock) */}
      <div className={isTutorialMode ? 'pointer-events-none' : ''}>
        <CrystalEdgeDock id="tutorial-edge-dock" onOpenDossier={handleOpenSidebar} onOpenDeck={handleOpenDeck} onOpenLog={handleOpenLog} onOpenHelp={handleOpenHelp} onOpenPause={handleOpenPause} />
      </div>

      {/* 6. Lecture Pop-up if Active (Wrapped with AnimatePresence & Unique Session Key) */}
      <AnimatePresence>
        {run.lectureActive && !isLectureTransitioning && !isPiaLabActive && !(run.activeStoryId && run.gameState === 'STATE_CHAPTER_TRANSITION') && (
          <div
            id="tutorial-lecture"
            key={`lecture-slot-${run.cycle}-${run.phase}-${run.scheduledLectureCourse}`}
          >
            <LectureSlot
              onAttend={() => handleLectureWithInterlude(true)}
              onSkip={() => handleLectureWithInterlude(false)}
              absenceCount={run.absenceCount}
              courseName={run.scheduledLectureCourse}
              phase={run.phase}
              isCelyn={run.characterId === 'CHR-03'}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Interlude Toast Banner across sequential lectures / phase advances / campus events */}
      <AnimatePresence>
        {interludeMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={() => setInterludeMessage(null)}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-[115] px-6 py-2.5 bg-[var(--color-paper-cream)] border-2 border-[var(--color-coffee-roast)] rounded-2xl shadow-xl flex items-center gap-2.5 text-xs font-black text-[var(--color-coffee-roast)] tracking-wide cursor-pointer pointer-events-auto select-none hover:brightness-95 active:scale-95 transition-all"
            role="status"
            aria-live="polite"
            title="Klik untuk menutup"
          >
            <GraduationCap size={18} className="text-[var(--color-coffee-umber)] shrink-0" />
            <span>{interludeMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Numbers & Status FX */}
      <FloatingNumbersFx
        items={floatingItems}
        onCompleteBatch={(batchId) => setFloatingItems((prev) => prev.filter((it) => it.batchId !== batchId))}
        onCompleteItem={(id) => setFloatingItems((prev) => prev.filter((it) => it.id !== id))}
      />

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
        deckInitialTab={deckInitialTab}
        onCloseDeck={() => setDeckOpen(false)}
        isLogOpen={isLogOpen}
        onCloseLog={() => setLogOpen(false)}
        isTargetModalOpen={isTargetModalOpen}
        onCloseTargetModal={() => { setTargetModalOpen(false); setPendingCardIdToPlay(null); }}
        onAcceptArrivalTask={handleAcceptArrivalTask}
        canPinToDesk={Boolean(run && (run.pinnedTaskIds ?? []).filter((id) => run.activeTasks.some((t) => t.id === id && t.status === 'ACTIVE')).length < 3)}
        onTurnInTask={(task) => setTurnInTaskTarget(task)}
        isTutorialMode={isTutorialMode}
        turnInTaskTarget={turnInTaskTarget}
        onCloseTurnIn={() => { if (!isTutorialMode) setTurnInTaskTarget(null); }}
        onConfirmTurnIn={(id) => { turnInTask(id); setTurnInTaskTarget(null); }}
        onConfirmClutchTurnIn={() => { submitClutchFinalProject(); setTurnInTaskTarget(null); }}
        onTriggerFloatingFx={triggerFloatingNotification}
        onSetInterludeMessage={setInterludeMessage}
      />

      {/* 8. Interactive Tutorial Guide & 1-Cycle Sandbox Controller */}
      {isTutorialMode && (
        <TutorialGuide
          phase={run.phase}
          cycle={run.cycle}
          activeTasks={run.activeTasks}
          selectedCardId={selectedCardId}
          isRestSelected={isRestSelected}
          isSidebarOpen={isSidebarOpen}
          isTurnInModalOpen={!!turnInTaskTarget}
          onSetSidebarOpen={setSidebarOpen}
          onStartNewRun={() => (onStartNewRun ? onStartNewRun() : onQuit())}
          onQuit={onQuit}
        />
      )}
    </div>
  );
};
