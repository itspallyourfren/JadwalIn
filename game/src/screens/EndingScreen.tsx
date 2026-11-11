// src/screens/EndingScreen.tsx - PG-11 Two-Stage Reveal: Cinematic Ending & Official Academic Transcript
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Award,
  Layers,
  Timer,
  ScrollText,
  Compass,
  Sparkles,
} from 'lucide-react';
import { AcademicTranscriptPanel } from '../components/AcademicTranscriptPanel';
import { EndingFinalDeckPanel } from '../components/EndingFinalDeckPanel';
import { EndingDecisionTimingPanel } from '../components/EndingDecisionTimingPanel';
import { ArchiveRunActionLog } from '../components/ArchiveRunActionLog';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { MapsReflectionPanel } from '../components/MapsReflectionPanel';
import { StoryDialoguePlayer } from '../components/StoryDialoguePlayer';
import { getCharacterAsset } from '../data/assetMap';
import { createRng } from '../engine/rng';
import { resolveEndingEpilogueStoryId, resolveEndingUniversalStoryId } from '../engine/story';
import endingJson from '../data/ending.json';
import karakterJson from '../data/karakter.json';
import type { ActiveRunState, CharacterData, EndingData } from '../data/types';
import { useGameStore } from '../store/useGameStore';
import { useSettingsStore } from '../store/useSettingsStore';

type EndingScreenProps = {
  onReturnToMainMenu: () => void;
};

const MOCK_PREVIEW_RUN: ActiveRunState = {
  seed: 9999, rngState: 9999, gameState: 'STATE_RUN_COMPLETE', characterId: 'CHR-01', cycle: 16, phase: 'Malam',
  stats: { energy: 8, joy: 7, stress: 2 },
  activeTasks: [
    { id: 'TSK-0101', characterId: 'CHR-01', name: 'Press Release Krisis Brand', course: 'Manajemen PR & Krisis', scale: 'Besar', targetProgress: 60, progress: 60, targetUnderstanding: 60, lifespanBabak: 8, remainingBabak: 0, status: 'COMPLETED', spawnRange: { minCycle: 2, maxCycle: 6 }, probability: 'Pasti', finalGrade: 'A' },
    { id: 'TSK-0102', characterId: 'CHR-01', name: 'Makalah Komunikasi Massa', course: 'Komunikasi Massa', scale: 'Sedang', targetProgress: 40, progress: 40, targetUnderstanding: 40, lifespanBabak: 6, remainingBabak: 0, status: 'COMPLETED', spawnRange: { minCycle: 1, maxCycle: 5 }, probability: 'Pasti', finalGrade: 'A-' },
    { id: 'TSK-0103', characterId: 'CHR-01', name: 'Riset Audiens Digital', course: 'Riset Komunikasi', scale: 'Sedang', targetProgress: 45, progress: 45, targetUnderstanding: 45, lifespanBabak: 6, remainingBabak: 0, status: 'COMPLETED', spawnRange: { minCycle: 3, maxCycle: 7 }, probability: 'Sedang', finalGrade: 'B+' },
    { id: 'TSK-0112', characterId: 'CHR-01', name: 'Studi Kasus Sengketa ITE', course: 'Etika & Hukum Pers', scale: 'Kecil', targetProgress: 30, progress: 24, targetUnderstanding: 25, lifespanBabak: 6, remainingBabak: 0, status: 'EXPIRED', spawnRange: { minCycle: 7, maxCycle: 12 }, probability: 'Kecil', finalGrade: 'C' },
    { id: 'TSK-0110', characterId: 'CHR-01', name: 'Roleplay Negosiasi B2B Sponsorship', course: 'Teknik Presentasi & Negosiasi', scale: 'Kecil', targetProgress: 35, progress: 5, targetUnderstanding: 25, lifespanBabak: 6, remainingBabak: 0, status: 'DROPPED', spawnRange: { minCycle: 3, maxCycle: 6 }, probability: 'Pasti', finalGrade: 'E' },
    { id: 'TSK-0199', characterId: 'CHR-01', name: 'Skripsi: Strategi Komunikasi Krisis Publik', course: 'Tugas Akhir', scale: 'Tugas Akhir', targetProgress: 100, progress: 100, targetUnderstanding: 90, lifespanBabak: 24, remainingBabak: 0, status: 'COMPLETED', spawnRange: { minCycle: 8, maxCycle: 9 }, probability: 'Pool TA (Pasti)', finalGrade: 'A' },
  ],
  courseUnderstanding: {
    'Komunikasi Massa': 92, 'Manajemen PR & Krisis': 88, 'Riset Komunikasi': 82, 'Etika & Hukum Pers': 60, 'Komunikasi Antarbudaya': 85, 'Teknik Presentasi & Negosiasi': 10,
  },
  deck: ['TEK_01', 'TEK_02', 'TEK_03', 'TEK_04', 'TEK_05', 'TEK_06', 'TEK_07'],
  drawPile: [], hand: [], discardPile: [], exhaustPile: [],
  rerollsLeft: 2, thinningUsed: false, absenceCount: 0, burnoutStreak: 0, apathyStreak: 0,
  activeConditions: [], selectedTaskId: null, lectureActive: false, pendingEventId: null,
  actionHistory: [
    { id: 'act-1', title: 'Aksi Pomodoro', cycle: 1, phase: 'Pagi', type: 'CARD', techniqueId: 'TEK_01', description: 'Pomodoro Focus', decisionTimeMs: 4800 },
    { id: 'act-2', title: 'Aksi Pomodoro', cycle: 5, phase: 'Siang', type: 'CARD', techniqueId: 'TEK_01', description: 'Pomodoro Focus', decisionTimeMs: 5600 },
    { id: 'act-3', title: 'Aksi Chunking', cycle: 9, phase: 'Pagi', type: 'CARD', techniqueId: 'TEK_02', description: 'Task Chunking', decisionTimeMs: 6400 },
    { id: 'act-4', title: 'Aksi Pomodoro', cycle: 12, phase: 'Pagi', type: 'CARD', techniqueId: 'TEK_01', description: 'Pomodoro Focus', decisionTimeMs: 7100 },
    { id: 'act-5', title: 'Aksi 85% Rule', cycle: 15, phase: 'Siang', type: 'CARD', techniqueId: 'TEK_06', description: '85% Rule', decisionTimeMs: 8200 },
  ],
  finalEndingId: 'END_01', finalGpa: 3.13, finalScore: 3130,
};



export const EndingScreen: React.FC<EndingScreenProps> = ({ onReturnToMainMenu }) => {
  const currentRun = useGameStore((s) => s.currentRun);
  const archive = useGameStore((s) => s.archive);

  const lastRunRef = React.useRef(currentRun);
  if (currentRun) {
    lastRunRef.current = currentRun;
  }
  const isPreview = typeof window !== 'undefined' && window.location.search.includes('preview=ending');
  const displayRun = currentRun ?? (isPreview ? MOCK_PREVIEW_RUN : lastRunRef.current ?? MOCK_PREVIEW_RUN);

  const endingId = displayRun.finalEndingId ?? 'END_01';
  const charId = displayRun.characterId ?? 'CHR-01';
  const univStoryId = resolveEndingUniversalStoryId(endingId);
  const epiStoryId = React.useMemo(
    () => resolveEndingEpilogueStoryId(charId, endingId, createRng((displayRun.seed ?? 9999) + 777)),
    [charId, endingId, displayRun.seed]
  );

  // Four-Stage Reveal State: STORY_UNIV -> STORY_EPI -> CLIMAX -> REPORT
  const [stage, setStage] = useState<'STORY_UNIV' | 'STORY_EPI' | 'CLIMAX' | 'REPORT'>(() => {
    try {
      if (
        useSettingsStore.getState().isStoryEnabled === false ||
        (typeof window !== 'undefined' &&
          (window.location.search.includes('preview=ending') ||
            localStorage.getItem('jadwalin-skip-story-pref') === 'true'))
      ) {
        return 'CLIMAX';
      }
    } catch {
      // ignore
    }
    return 'STORY_UNIV';
  });

  const ending =
    (endingJson as EndingData[]).find((e) => e.id === endingId) ?? endingJson[0];
  const charAsset = getCharacterAsset(displayRun.characterId);
  const charData = (karakterJson as CharacterData[]).find(
    (c) => c.id === displayRun.characterId
  );

  const isTrainingRun = Boolean(displayRun.trainingSession);

  // Navigasi Multi-Halaman Hasil Akhir:
  // Mode Reguler: TRANSCRIPT (Hal 1) -> FINAL_DECK (Hal 2) -> DECISION_TIMING (Hal 3) -> ACTION_LOG (Hal 4)
  // Mode Pelatihan: Menambahkan REFLECTION (Hal 5) di akhir
  type ReportTab = 'TRANSCRIPT' | 'FINAL_DECK' | 'DECISION_TIMING' | 'ACTION_LOG' | 'REFLECTION';

  const reportPages: ReportTab[] = React.useMemo(() => {
    return isTrainingRun
      ? ['TRANSCRIPT', 'FINAL_DECK', 'DECISION_TIMING', 'ACTION_LOG', 'REFLECTION']
      : ['TRANSCRIPT', 'FINAL_DECK', 'DECISION_TIMING', 'ACTION_LOG'];
  }, [isTrainingRun]);

  const [activeTab, setActiveTab] = useState<ReportTab>('TRANSCRIPT');
  const currentPageIndex = reportPages.indexOf(activeTab);
  const isFinalPage = currentPageIndex === reportPages.length - 1;

  const getTabTitle = (tab: ReportTab) => {
    switch (tab) {
      case 'TRANSCRIPT':
        return 'KHS & NILAI TUGAS';
      case 'FINAL_DECK':
        return 'DEK AKHIR';
      case 'DECISION_TIMING':
        return 'TEMPO KEPUTUSAN';
      case 'ACTION_LOG':
        return 'CATATAN BABAK';
      case 'REFLECTION':
        return 'CERMIN REGULASI DIRI';
    }
  };

  const currentSummary = React.useMemo(() => {
    // Ambil summary dari archive jika sudah tersimpan
    const matched = archive.completedRuns.find((r) => r.runId === (displayRun as any).runId);
    if (matched) return matched;
    // Fallback sintetis dari displayRun
    return {
      runId: 'active-run',
      characterId: displayRun.characterId,
      endingId,
      finalGpa: displayRun.finalGpa ?? 3.5,
      finalScore: displayRun.finalScore ?? 1000,
      completedTasksCount: displayRun.activeTasks.filter((t) => t.status === 'COMPLETED').length,
      date: new Date().toLocaleDateString('id-ID'),
      finalDeck: displayRun.deck,
      actionHistory: displayRun.actionHistory,
      courseGrades: displayRun.courseGrades,
      courseUnderstanding: displayRun.courseUnderstanding,
      activeTasks: displayRun.activeTasks,
      maps15: (displayRun as any).maps15,
      commitmentPlan: (displayRun as any).commitmentPlan,
    };
  }, [archive.completedRuns, displayRun, endingId]);

  const isVictory = displayRun.gameState === 'STATE_RUN_COMPLETE';

  React.useEffect(() => {
    if (isVictory) {
      soundManager.playCue('achievement');
    } else {
      soundManager.playCue('disconnect');
    }
  }, [isVictory]);

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 bg-[#2A1810] overflow-hidden select-none">
      {/* Layer Latar: Notebook Backdrop dengan background karakter terpilih */}
      <CrystalBackdrop src={charAsset.bg} />

      <AnimatePresence mode="wait">
        {/* ========================================================================= */}
        {/* TAHAP 0a: NARASI VISUAL NOVEL ENDING UNIVERSAL                             */}
        {/* ========================================================================= */}
        {stage === 'STORY_UNIV' && (
          <motion.div
            key="stage_story_univ"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full absolute inset-0 z-30"
          >
            <StoryDialoguePlayer
              key={univStoryId}
              storyId={univStoryId}
              characterId={charId}
              onComplete={() => setStage('STORY_EPI')}
              onSkipScene={() => setStage('CLIMAX')}
            />
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* TAHAP 0b: NARASI VISUAL NOVEL EPILOG PERSONAL KARAKTER                    */}
        {/* ========================================================================= */}
        {stage === 'STORY_EPI' && (
          <motion.div
            key="stage_story_epi"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full h-full absolute inset-0 z-30"
          >
            <StoryDialoguePlayer
              key={epiStoryId}
              storyId={epiStoryId}
              characterId={charId}
              onComplete={() => setStage('CLIMAX')}
              onSkipScene={() => setStage('CLIMAX')}
            />
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* TAHAP 1: SINEMATIK ENDING & EPILOG CERITA (STAGE_CLIMAX)                  */}
        {/* ========================================================================= */}
        {stage === 'CLIMAX' && (
          <motion.div
            key="stage_climax"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex flex-col justify-between"
          >
            {/* Header Stage 1: Judul Outcome & Tier Rank */}
            <div className="flex items-center justify-between pb-3.5 border-b-2 border-[#D4C3A3] bg-[#FAF6EE] px-5 py-2.5 rounded-xl border border-[#D4C3A3]">
              <div className="flex items-center gap-3.5">
                <span
                  className={`px-3.5 py-1 rounded-md text-xs font-black tracking-widest uppercase border ${
                    isVictory
                      ? 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]'
                      : 'bg-[#FEE2E2] text-[#B91C1C] border-[#F87171]'
                  }`}
                >
                  {isVictory ? 'SEMESTER LULUS' : 'SEMESTER GUGUR'}
                </span>
                <span className="text-base font-bold text-[#8C6D53]">|</span>
                <span className="text-xs font-black text-[#5C3D28] tracking-wider uppercase">
                  EPILOG KELULUSAN AKHIR MAHASISWA
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-xs font-bold text-[#6F5643]">
                <span>HASIL EVALUASI:</span>
                <span className="text-[#3D2614] font-black">{isVictory ? 'LULUS SEMESTER' : 'SEMESTER GUGUR'}</span>
              </div>
            </div>

            {/* Content Stage 1: Hero Splash (Kiri) vs Narrative Climax Console (Kanan) */}
            <div className="grid grid-cols-12 gap-8 my-auto h-[580px] items-stretch">
              {/* KOLOM KIRI: Masif Hero Splash Art (Cols 5) */}
              <div className="col-span-5 relative flex flex-col justify-end items-center h-full">
                {/* Floor Stage Disc (Flat warm tone) */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[380px] h-[36px] rounded-[100%] border-t-2 border-[#8C6D53]/40 bg-[#3D2614]/30 pointer-events-none z-10" />

                {/* Splash Art: Selalu tampilkan Visual Karakter */}
                <div className="absolute inset-x-0 bottom-4 top-0 flex items-center justify-center pointer-events-none z-10">
                  <motion.img
                    src={charAsset.splash}
                    alt={charData?.name ?? 'Mahasiswa'}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="h-[560px] max-h-full w-auto aspect-square object-contain"
                  />
                </div>

                {/* Character Info Card at Bottom */}
                <div className="relative z-20 w-full mb-1">
                  <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-xl p-3.5 flex items-center justify-between shadow-sm">
                    <div>
                      <h3 className="text-lg font-black text-[#3D2614] leading-none">
                        {charData?.name}
                      </h3>
                      <p className="text-xs text-[#6F5643] font-bold mt-1">
                        {charData?.faculty} — {charData?.major}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[#8C6D53] font-black block uppercase tracking-wider">
                        BEBAN SKS
                      </span>
                      <span className="text-sm font-black text-[#5C3D28]">
                        {charData?.totalSks ?? 20} SKS
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* KOLOM KANAN: Narrative Climax Console & CTA (Cols 7) */}
              <div className="col-span-7 flex flex-col justify-between h-full">
                <div className="w-full h-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col justify-between shadow-md">
                  <div className="space-y-4">
                    {/* Header: Ending Title & Tier Rank Stamp */}
                    <div className="flex items-start justify-between gap-4 border-b-2 border-[#EADBCE] pb-4">
                      <div className="space-y-1">
                        <span className="text-xs font-black text-[#8C6D53] uppercase tracking-wider">
                          PREDIKAT CAPAIAN AKADEMIK
                        </span>
                        <h2 className="text-2xl font-black text-[#3D2614] tracking-tight leading-tight">
                          {ending.title}
                        </h2>
                      </div>

                      <motion.div
                        initial={{ scale: 0.8, rotate: -4, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                        className="w-20 h-20 bg-[#3D2614] border-2 border-[#8C6D53] rounded-xl flex flex-col items-center justify-center shrink-0 shadow-sm"
                      >
                        <span className="text-3xl font-black text-[#FAF6EE] leading-none">
                          {ending.tierRank}
                        </span>
                        <span className="text-xs font-black tracking-widest uppercase text-[#D4C3A3] mt-0.5">
                          PREDIKAT
                        </span>
                      </motion.div>
                    </div>

                    {/* Narrative Epilogue */}
                    <div className="p-4 bg-[#F5EFE6] border border-[#D4C3A3] rounded-xl max-h-56 overflow-y-auto">
                      <div className="flex items-center gap-2 text-[#5C3D28] mb-1.5">
                        <BookOpen size={16} />
                        <span className="text-xs font-black tracking-wider uppercase">
                          KILAS BALIK AKHIR SEMESTER
                        </span>
                      </div>
                      <p className="text-sm text-[#3D2614] leading-relaxed font-semibold">
                        "{ending.epilogue}"
                      </p>
                    </div>

                    {/* Reflection Callout */}
                    <div className="p-3.5 bg-[#EFE6D8] border border-[#C5B294] rounded-xl">
                      <p className="text-xs text-[#4A321F] leading-relaxed">
                        <strong className="text-[#3D2614] mr-1.5 font-black">
                          Refleksi Semester:
                        </strong>
                        {ending.reflection}
                      </p>
                    </div>

                    {/* Sneak Peek Metrics */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] flex items-center justify-between">
                        <span className="text-xs font-black text-[#6F5643] uppercase tracking-wider">
                          INDEKS PRESTASI (IPK)
                        </span>
                        <span className="text-xl font-black text-[#2D6A4F]">
                          {displayRun.finalGpa.toFixed(2)}{' '}
                          <span className="text-xs text-[#8C6D53] font-bold">/ 4.00</span>
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] flex items-center justify-between">
                        <span className="text-xs font-black text-[#6F5643] uppercase tracking-wider">
                          SKOR AKADEMIK
                        </span>
                        <span className="text-xl font-black text-[#B45309]">
                          {displayRun.finalScore}{' '}
                          <span className="text-xs text-[#8C6D53] font-bold">pts</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Primary CTA Button to Stage 2 & Replay VN Scene */}
                  <div className="pt-4 border-t-2 border-[#EADBCE] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => {
                        soundManager.playSfx('click');
                        setStage('STORY_UNIV');
                      }}
                      className="px-4 py-2.5 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] text-[#5C3D28] border border-[#D4C3A3] text-xs font-black uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Tonton Cerita Ending
                    </button>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        soundManager.playSfx('click');
                        setActiveTab('TRANSCRIPT');
                        setStage('REPORT');
                      }}
                      className="flat-sheen px-8 py-3.5 bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border-2 border-[#8C6D53] rounded-xl flex items-center gap-3 text-sm font-black tracking-wider transition-colors cursor-pointer shadow-sm"
                    >
                      <span>
                        {isTrainingRun
                          ? 'BUKA RAPOR AKADEMIK & REFLEKSI'
                          : 'BUKA KARTU HASIL STUDI (KHS)'}
                      </span>
                      <ArrowRight size={18} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Stage 1 */}
            <div className="flex justify-between items-center text-xs text-[#D4C3A3] pt-2.5 border-t border-[#8C6D53]/40">
              <span className="flex items-center gap-2 font-bold text-[#EADBCE]">
                <Sparkles size={14} className="text-[#E6C687]" />
                Jadwal-In! Evaluasi Kelulusan Semester Mahasiswa
              </span>
              <span className="italic text-[#C5B294]">
                {isTrainingRun
                  ? 'Klik tombol di atas untuk memeriksa transkrip KHS dan cermin regulasi diri mahasiswa.'
                  : 'Klik tombol di atas untuk memeriksa transkrip Kartu Hasil Studi (KHS) semestermu.'}
              </span>
            </div>
          </motion.div>
        )}

        {/* ========================================================================= */}
        {/* TAHAP 2: RAPOR AKADEMIK & CERMIN REGULASI DIRI (STAGE_REPORT)             */}
        {/* ========================================================================= */}
        {stage === 'REPORT' && (
          <motion.div
            key="stage_report"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex flex-col justify-between"
          >
            {/* Header Stage 2: Streamlined Academic Header + Tabs */}
            <div className="relative z-20 flex items-center justify-between pb-3.5 border-b-2 border-[#D4C3A3] bg-[#FAF6EE] px-5 py-3 rounded-xl border border-[#D4C3A3] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg border-2 border-[#8C6D53] overflow-hidden shrink-0 bg-[#EADBCE]">
                  <img
                    src={charAsset.avatar}
                    alt={charAsset.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[#8C6D53] uppercase tracking-wider">
                      {!isTrainingRun || activeTab === 'TRANSCRIPT'
                        ? 'RAPOR AKADEMIK · KHS'
                        : 'EVALUASI DIRI · REFLEKSI'}
                    </span>
                    <span className="text-[#C5B294]">|</span>
                    <span className="text-xs font-black text-[#5C3D28]">
                      {ending.title}
                    </span>
                  </div>
                  <h3 className="text-base font-black text-[#3D2614] mt-0.5 leading-snug">
                    {charData?.name} · {charData?.major}
                  </h3>
                </div>
              </div>

              {/* Tab Switcher (Navigasi Page: KHS, Dek Akhir, Tempo, Catatan Babak, Refleksi) */}
              <div className="flex items-center gap-1.5 bg-[#EADBCE] p-1.5 rounded-xl border border-[#D4C3A3]">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveTab('TRANSCRIPT');
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'TRANSCRIPT'
                      ? 'bg-[#3D2614] text-[#FAF6EE]'
                      : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
                  }`}
                >
                  <Award size={14} />
                  <span>KHS &amp; NILAI TUGAS</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveTab('FINAL_DECK');
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'FINAL_DECK'
                      ? 'bg-[#3D2614] text-[#FAF6EE]'
                      : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
                  }`}
                >
                  <Layers size={14} />
                  <span>DEK AKHIR ({displayRun.deck?.length ?? 0})</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveTab('DECISION_TIMING');
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'DECISION_TIMING'
                      ? 'bg-[#3D2614] text-[#FAF6EE]'
                      : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
                  }`}
                >
                  <Timer size={14} />
                  <span>TEMPO KEPUTUSAN</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveTab('ACTION_LOG');
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'ACTION_LOG'
                      ? 'bg-[#3D2614] text-[#FAF6EE]'
                      : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
                  }`}
                >
                  <ScrollText size={14} />
                  <span>CATATAN BABAK ({displayRun.actionHistory?.length ?? 0})</span>
                </button>
                {isTrainingRun && (
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSfx('click');
                      setActiveTab('REFLECTION');
                    }}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wider transition-colors cursor-pointer flex items-center gap-1.5 ${
                      activeTab === 'REFLECTION'
                        ? 'bg-[#3D2614] text-[#FAF6EE]'
                        : 'text-[#6F5643] hover:text-[#3D2614] hover:bg-[#FAF6EE]/50'
                    }`}
                  >
                    <Compass size={14} />
                    <span>CERMIN REGULASI DIRI</span>
                  </button>
                )}
              </div>

              {/* Quick Summary Chips: High-Contrast IPK & Rank */}
              <div className="flex items-center gap-3 bg-[#F5EFE6] px-3.5 py-1.5 rounded-xl border border-[#D4C3A3]">
                <div className="text-right">
                  <span className="text-[#6F5643] text-xs font-black tracking-wider block uppercase">
                    IPK AKHIR
                  </span>
                  <span className="text-2xl font-black text-[#2D6A4F] leading-none">
                    {displayRun.finalGpa.toFixed(2)}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#3D2614] text-[#FAF6EE] font-black text-xl flex items-center justify-center border border-[#8C6D53]">
                  {ending.tierRank}
                </div>
              </div>
            </div>

            {/* Main Content Area based on Tab */}
            {activeTab === 'TRANSCRIPT' && (
              <AcademicTranscriptPanel currentRun={displayRun} />
            )}
            {activeTab === 'FINAL_DECK' && (
              <EndingFinalDeckPanel currentRun={displayRun} summary={currentSummary} />
            )}
            {activeTab === 'DECISION_TIMING' && (
              <EndingDecisionTimingPanel currentRun={displayRun} summary={currentSummary} />
            )}
            {activeTab === 'ACTION_LOG' && (
              <div className="flex-1 flex flex-col overflow-hidden my-2 select-none">
                <ArchiveRunActionLog history={currentSummary.actionHistory ?? displayRun.actionHistory ?? []} />
              </div>
            )}
            {activeTab === 'REFLECTION' && (
              <MapsReflectionPanel currentRun={displayRun} completedRuns={archive.completedRuns} />
            )}

            {/* Footer Navigation Bar: Strictly Stepped Paging (Anti-Asal-Klik) */}
            <div className="relative z-20 flex items-center justify-between pt-2.5 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundManager.playSfx('click');
                  if (currentPageIndex > 0) {
                    setActiveTab(reportPages[currentPageIndex - 1]);
                  } else {
                    setStage('CLIMAX');
                  }
                }}
                className="px-6 py-2.5 rounded-xl border-2 border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#F5EFE6] text-[#3D2614] font-black text-xs tracking-wider flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
              >
                <ArrowLeft size={16} />
                <span>
                  {currentPageIndex > 0
                    ? `KEMBALI KE ${getTabTitle(reportPages[currentPageIndex - 1])}`
                    : 'LIHAT KILAS BALIK CERITA'}
                </span>
              </motion.button>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-[#8C6D53]">
                  Halaman {currentPageIndex + 1} dari {reportPages.length}
                </span>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    soundManager.playSfx('click');
                    if (!isFinalPage) {
                      setActiveTab(reportPages[currentPageIndex + 1]);
                    } else {
                      onReturnToMainMenu();
                    }
                  }}
                  className={`flat-sheen px-8 py-2.5 rounded-xl flex items-center gap-2.5 text-xs font-black tracking-wider transition-colors cursor-pointer shadow-sm border-2 ${
                    isFinalPage
                      ? 'bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border-[#8C6D53]'
                      : 'bg-[#FAF6EE] hover:bg-[#F5EFE6] text-[#3D2614] border-[#8C6D53]'
                  }`}
                >
                  <span>
                    {!isFinalPage
                      ? `LANJUT: ${getTabTitle(reportPages[currentPageIndex + 1])}`
                      : 'KEMBALI KE MENU UTAMA'}
                  </span>
                  <ArrowRight size={16} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
