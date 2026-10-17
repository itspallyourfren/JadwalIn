// src/screens/EndingScreen.tsx - PG-11 Two-Stage Reveal: Cinematic Ending & Official Academic Transcript
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Award,
  Compass,
  Sparkles,
} from 'lucide-react';
import { AcademicTranscriptPanel } from '../components/AcademicTranscriptPanel';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { GlassPanel } from '../components/GlassPanel';
import { MapsReflectionPanel } from '../components/MapsReflectionPanel';
import { getCharacterAsset, getEndingAsset } from '../data/assetMap';
import endingJson from '../data/ending.json';
import karakterJson from '../data/karakter.json';
import type { ActiveRunState, CharacterData, EndingData } from '../data/types';
import { useGameStore } from '../store/useGameStore';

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

  // Two-Stage Reveal State
  const [stage, setStage] = useState<'CLIMAX' | 'REPORT'>('CLIMAX');
  const [activeTab, setActiveTab] = useState<'TRANSCRIPT' | 'REFLECTION'>('TRANSCRIPT');

  const lastRunRef = React.useRef(currentRun);
  if (currentRun) {
    lastRunRef.current = currentRun;
  }
  const isPreview = typeof window !== 'undefined' && window.location.search.includes('preview=ending');
  const displayRun = currentRun ?? (isPreview ? MOCK_PREVIEW_RUN : lastRunRef.current ?? MOCK_PREVIEW_RUN);

  const endingId = displayRun.finalEndingId ?? 'END_01';
  const ending =
    (endingJson as EndingData[]).find((e) => e.id === endingId) ?? endingJson[0];
  const charAsset = getCharacterAsset(displayRun.characterId);
  const charData = (karakterJson as CharacterData[]).find(
    (c) => c.id === displayRun.characterId
  );

  const isVictory = displayRun.gameState === 'STATE_RUN_COMPLETE';

  React.useEffect(() => {
    if (isVictory) {
      soundManager.playSfx('victory');
    } else {
      soundManager.playSfx('defeat');
    }
  }, [isVictory]);

  const endingAsset = getEndingAsset(endingId);
  const [useEndingArt, setUseEndingArt] = useState(true);

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-8 bg-[var(--color-blue-abyss)] overflow-hidden select-none">
      {/* Layer Latar: CrystalBackdrop dengan background karakter terpilih */}
      <CrystalBackdrop src={charAsset.bg} />

      <AnimatePresence mode="wait">
        {/* ========================================================================= */}
        {/* TAHAP 1: SINEMATIK ENDING & EPILOG CERITA (STAGE_CLIMAX)                  */}
        {/* ========================================================================= */}
        {stage === 'CLIMAX' && (
          <motion.div
            key="stage_climax"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex flex-col justify-between"
          >
            {/* Header Stage 1: Judul Outcome & Tier Rank */}
            <div className="flex items-center justify-between pb-3.5 border-b border-white/15">
              <div className="flex items-center gap-3.5">
                <span
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-black tracking-widest uppercase border ${
                    isVictory
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/50'
                      : 'bg-rose-500/20 text-rose-300 border-rose-400/50'
                  }`}
                >
                  {isVictory ? 'SEMESTER LULUS' : 'SEMESTER GUGUR'}
                </span>
                <span className="text-base font-bold text-[var(--color-ink-muted)]">|</span>
                <span className="text-sm font-bold text-[var(--color-blue-sky)] tracking-wider uppercase">
                  EPILOG KELULUSAN AKHIR MAHASISWA
                </span>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-bold text-[var(--color-ink-muted)]">
                <span>DOKUMEN:</span>
                <span className="text-white font-mono font-black">{ending.id}</span>
              </div>
            </div>

            {/* Content Stage 1: Hero Splash (Kiri) vs Narrative Climax Console (Kanan) */}
            <div className="grid grid-cols-12 gap-8 my-auto h-[580px] items-stretch">
              {/* KOLOM KIRI: Masif Hero Splash Art (Cols 5) */}
              <div className="col-span-5 relative flex flex-col justify-end items-center h-full">
                {/* Radial Stage Halo */}
                <div
                  className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[460px] rounded-full blur-[80px] pointer-events-none z-0"
                  style={{ backgroundColor: charAsset.themeColor, opacity: 0.3 }}
                />

                {/* Floor Stage Disc */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[380px] h-[45px] rounded-[100%] border-t-2 border-cyan-400/30 bg-gradient-to-b from-cyan-400/20 via-blue-500/10 to-transparent blur-[0.5px] pointer-events-none z-10" />

                {/* Splash Art: Tampilkan Art Ending khusus jika ada, fallback ke Char Splash Art */}
                <div className="absolute inset-x-0 bottom-4 top-0 flex items-center justify-center pointer-events-none z-10">
                  <motion.img
                    src={useEndingArt ? endingAsset.image : charAsset.splash}
                    onError={() => setUseEndingArt(false)}
                    alt={ending.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="h-[560px] max-h-full w-auto aspect-square object-contain filter drop-shadow-[0_20px_40px_rgba(6,22,56,0.9)]"
                  />
                </div>

                {/* Character Info Card at Bottom */}
                <div className="relative z-20 w-full mb-1">
                  <GlassPanel
                    shape="cutBoth"
                    tone="glass-strong"
                    className="w-full h-20"
                    innerClassName="p-3.5 flex items-center justify-between"
                  >
                    <div>
                      <h3 className="text-xl font-black text-white leading-none">
                        {charData?.name}
                      </h3>
                      <p className="text-sm text-[var(--color-ink-muted)] font-bold mt-1">
                        {charData?.faculty} — {charData?.major}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-[var(--color-ink-muted)] font-bold block uppercase">
                        TOTAL SKS
                      </span>
                      <span className="text-base font-black text-[var(--color-blue-sky)]">
                        {charData?.totalSks ?? 20} SKS
                      </span>
                    </div>
                  </GlassPanel>
                </div>
              </div>

              {/* KOLOM KANAN: Narrative Climax Console & CTA (Cols 7) */}
              <div className="col-span-7 flex flex-col justify-between h-full space-y-4">
                <GlassPanel
                  shape="cutBoth"
                  tone="glass-strong"
                  className="w-full h-full"
                  innerClassName="p-7 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header: Ending Title & Hexagon Tier Rank */}
                    <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                      <div className="space-y-1.5">
                        <span className="text-xs font-black text-[var(--color-accent-amber)] uppercase tracking-wider">
                          PREDIKAT CAPAIAN AKADEMIK
                        </span>
                        <h2 className="text-3xl font-black text-white tracking-wide leading-tight">
                          {ending.title}
                        </h2>
                      </div>

                      <motion.div
                        initial={{ scale: 0.8, rotate: -6, opacity: 0 }}
                        animate={{ scale: 1, rotate: 0, opacity: 1 }}
                        transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                      >
                        <GlassPanel
                          shape="hexagon"
                          tone="glass-accent"
                          className="w-22 h-22 shadow-[0_0_20px_rgba(245,158,11,0.35)] shrink-0"
                          innerClassName="flex flex-col items-center justify-center"
                        >
                          <span className="text-4xl font-black text-[var(--color-blue-abyss)] leading-none">
                            {ending.tierRank}
                          </span>
                          <span className="text-[10px] font-black tracking-widest uppercase text-[var(--color-blue-abyss)]/75 mt-0.5">
                            RANK
                          </span>
                        </GlassPanel>
                      </motion.div>
                    </div>

                    {/* Narrative Epilogue with Superior Readability */}
                    <div className="p-4.5 bg-white/5 border border-white/10 rounded-xl max-h-56 overflow-y-auto">
                      <div className="flex items-center gap-2 text-[var(--color-blue-sky)] mb-2">
                        <BookOpen size={18} />
                        <span className="text-xs font-black tracking-wider uppercase">
                          KILAS BALIK AKHIR SEMESTER
                        </span>
                      </div>
                      <p className="text-base text-[#f0f6fc] leading-relaxed font-medium">
                        "{ending.epilogue}"
                      </p>
                    </div>

                    {/* Reflection Callout */}
                    <div className="p-4 bg-[var(--color-blue-core)]/20 border border-[var(--color-blue-sky)]/35 rounded-xl">
                      <p className="text-sm text-[var(--color-ink)] leading-relaxed">
                        <strong className="text-[var(--color-accent-yellow)] mr-1.5">
                          Refleksi Semester:
                        </strong>
                        {ending.reflection}
                      </p>
                    </div>

                    {/* Sneak Peek Metrics */}
                    <div className="grid grid-cols-2 gap-3.5 pt-1">
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                        <span className="text-xs font-black text-[var(--color-ink-muted)] uppercase">
                          INDEKS PRESTASI (IPK)
                        </span>
                        <span className="text-2xl font-black text-[var(--color-blue-sky)]">
                          {displayRun.finalGpa.toFixed(2)}{' '}
                          <span className="text-xs text-[var(--color-ink-muted)] font-bold">/ 4.00</span>
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                        <span className="text-xs font-black text-[var(--color-ink-muted)] uppercase">
                          SKOR AKADEMIK
                        </span>
                        <span className="text-2xl font-black text-[var(--color-accent-amber)]">
                          {displayRun.finalScore}{' '}
                          <span className="text-xs text-[var(--color-ink-muted)] font-bold">pts</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Primary CTA Button to Stage 2 */}
                  <div className="pt-3.5 border-t border-white/10 flex justify-end">
                    <motion.div
                      whileHover={{ scale: 1.03, x: 4 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        soundManager.playSfx('click');
                        setStage('REPORT');
                      }}
                      className="cursor-pointer"
                    >
                      <GlassPanel
                        shape="chevron"
                        tone="glass-accent"
                        className="w-96 h-15 sheen shadow-[0_0_20px_rgba(56,189,248,0.4)]"
                        innerClassName="flex items-center justify-center gap-3 px-6 text-base font-black text-[var(--color-blue-abyss)] tracking-wider"
                      >
                        <span>BUKA RAPOR AKADEMIK & REFLEKSI</span>
                        <ArrowRight size={20} />
                      </GlassPanel>
                    </motion.div>
                  </div>
                </GlassPanel>
              </div>
            </div>

            {/* Footer Stage 1 */}
            <div className="flex justify-between items-center text-xs text-[var(--color-ink-muted)] pt-2.5 border-t border-white/10">
              <span className="flex items-center gap-2 font-bold">
                <Sparkles size={15} className="text-[var(--color-accent-amber)]" />
                Jadwal-In! Academic Roguelike · Evaluasi Hasil Semester
              </span>
              <span className="italic">
                Klik tombol di atas untuk memeriksa transkrip KHS dan refleksi gaya belajar regulasi diri.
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
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="relative z-10 w-full h-full flex flex-col justify-between"
          >
            {/* Header Stage 2: Streamlined Academic Header + Tabs */}
            <div className="relative z-20 flex items-center justify-between pb-3.5 border-b border-white/15 shrink-0">
              <div className="flex items-center gap-3.5 bg-slate-900/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/20 shadow-lg">
                <div className="w-12 h-12 rounded-full border-2 border-white/20 overflow-hidden shadow-md shrink-0">
                  <img
                    src={charAsset.avatar}
                    alt={charAsset.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black text-[var(--color-blue-sky)] uppercase tracking-wider">
                      {activeTab === 'TRANSCRIPT' ? 'RAPOR AKADEMIK · KHS' : 'EVALUASI DIRI · REFLEKSI'}
                    </span>
                    <span className="text-white/20">|</span>
                    <span className="text-xs font-black text-[var(--color-accent-amber)]">
                      {ending.title}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white mt-0.5 leading-snug">
                    {charData?.name} · {charData?.major}
                  </h3>
                </div>
              </div>

              {/* Tab Switcher */}
              <div className="flex items-center gap-2 bg-black/40 p-2 rounded-2xl border border-white/15 backdrop-blur-md">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveTab('TRANSCRIPT');
                  }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-black tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'TRANSCRIPT'
                      ? 'bg-[var(--color-blue-sky)] text-[var(--color-blue-abyss)] shadow-lg'
                      : 'text-[var(--color-ink-muted)] hover:text-white'
                  }`}
                >
                  <Award size={16} />
                  <span>KHS & NILAI TUGAS</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setActiveTab('REFLECTION');
                  }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-black tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
                    activeTab === 'REFLECTION'
                      ? 'bg-[var(--color-accent-amber)] text-[var(--color-blue-abyss)] shadow-lg'
                      : 'text-[var(--color-ink-muted)] hover:text-white'
                  }`}
                >
                  <Compass size={16} />
                  <span>CERMIN REGULASI DIRI</span>
                </button>
              </div>

              {/* Quick Summary Chips: High-Contrast IPK & Rank */}
              <div className="flex items-center gap-3.5 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/25 shadow-xl">
                <div className="text-right">
                  <span className="text-slate-300 text-xs font-bold tracking-wider block uppercase">
                    IPK AKHIR
                  </span>
                  <span className="text-3xl font-black text-amber-300 leading-none drop-shadow-sm">
                    {displayRun.finalGpa.toFixed(2)}
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-[var(--color-blue-abyss)] font-black text-2xl flex items-center justify-center shadow-md border border-amber-300/40">
                  {ending.tierRank}
                </div>
              </div>
            </div>

            {/* Main Content Area based on Tab */}
            {activeTab === 'TRANSCRIPT' ? (
              <AcademicTranscriptPanel currentRun={displayRun} />
            ) : (
              <MapsReflectionPanel currentRun={displayRun} completedRuns={archive.completedRuns} />
            )}

            {/* Footer Navigation Bar */}
            <div className="relative z-20 flex items-center justify-between pt-2.5 shrink-0">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, x: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundManager.playSfx('click');
                  if (activeTab === 'REFLECTION') {
                    setActiveTab('TRANSCRIPT');
                  } else {
                    setStage('CLIMAX');
                  }
                }}
                className="px-6 py-3 rounded-xl border border-white/20 bg-slate-900/80 hover:bg-slate-800/90 backdrop-blur-md text-white font-bold text-sm tracking-wider flex items-center gap-2.5 transition-all cursor-pointer shadow-lg"
              >
                <ArrowLeft size={16} />
                <span>
                  {activeTab === 'REFLECTION'
                    ? 'KEMBALI KE KHS & NILAI TUGAS'
                    : 'LIHAT CERITA ENDING LAGI'}
                </span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03, x: 2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  soundManager.playSfx('click');
                  if (activeTab === 'TRANSCRIPT') {
                    setActiveTab('REFLECTION');
                  } else {
                    onReturnToMainMenu();
                  }
                }}
                className="cursor-pointer bg-transparent border-0 p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-sky)] rounded-xl"
              >
                <GlassPanel
                  shape="chevron"
                  tone="glass-accent"
                  className="w-[350px] h-14 sheen"
                  innerClassName="flex items-center justify-center gap-2.5 px-6 text-sm font-black text-[var(--color-blue-abyss)] tracking-wider"
                >
                  <span>
                    {activeTab === 'TRANSCRIPT'
                      ? 'LANJUT KE CERMIN REGULASI DIRI'
                      : 'KEMBALI KE MENU UTAMA'}
                  </span>
                  <ArrowRight size={17} />
                </GlassPanel>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
