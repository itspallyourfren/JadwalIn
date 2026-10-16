// src/screens/EndingScreen.tsx - PG-11 Official University Academic Transcript (KHS) & MAPS-15 Reflection
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle, XCircle, ArrowRight, Award, Compass } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { GlassPanel } from '../components/GlassPanel';
import { MapsReflectionPanel } from '../components/MapsReflectionPanel';
import { getCharacterAsset } from '../data/assetMap';
import endingJson from '../data/ending.json';
import karakterJson from '../data/karakter.json';
import type { CharacterData, EndingData } from '../data/types';
import { useGameStore } from '../store/useGameStore';

interface EndingScreenProps {
  onReturnToMainMenu: () => void;
}

export const EndingScreen: React.FC<EndingScreenProps> = ({ onReturnToMainMenu }) => {
  const currentRun = useGameStore((s) => s.currentRun);
  const archive = useGameStore((s) => s.archive);
  const [activeTab, setActiveTab] = useState<'TRANSCRIPT' | 'REFLECTION'>('TRANSCRIPT');

  const lastRunRef = React.useRef(currentRun);
  if (currentRun) {
    lastRunRef.current = currentRun;
  }
  const displayRun = currentRun ?? lastRunRef.current;
  if (!displayRun) return null;

  const endingId = displayRun.finalEndingId ?? 'END_06';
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

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-10 bg-[var(--color-blue-abyss)] overflow-hidden select-none">
      {/* 0. Layer Latar: CrystalBackdrop dengan background karakter terpilih */}
      <CrystalBackdrop src={charAsset.bg} />

      {/* Header: Official Transcript Header, Tab Switcher & Hexagon 120px Tier Rank */}
      <div className="relative z-20 flex items-center justify-between pb-2 border-b border-white/10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-white/20 overflow-hidden shadow-md">
            <img
              src={charAsset.avatar}
              alt={charAsset.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-[var(--color-blue-sky)] uppercase tracking-widest">
                KARTU HASIL STUDI (KHS) · AKHIR SEMESTER
              </span>
              <span className="text-[var(--color-ink-muted)]">|</span>
              <span className="text-[11px] font-bold text-[var(--color-ink-muted)]">
                {ending.id}
              </span>
            </div>
            <h2 className="text-2xl font-black text-[var(--color-ink)] mt-0.5 tracking-wide">
              {ending.title}
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)] font-bold">
              {charData?.name} · {charData?.faculty} — {charData?.major}
            </p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 bg-black/30 p-1.5 rounded-2xl border border-white/15 backdrop-blur-md">
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              setActiveTab('TRANSCRIPT');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'TRANSCRIPT'
                ? 'bg-[var(--color-blue-sky)] text-[var(--color-blue-abyss)] shadow-lg'
                : 'text-[var(--color-ink-muted)] hover:text-white'
            }`}
          >
            <Award size={14} />
            <span>KHS & EPILOG</span>
          </button>
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              setActiveTab('REFLECTION');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'REFLECTION'
                ? 'bg-[var(--color-accent-amber)] text-[var(--color-blue-abyss)] shadow-lg'
                : 'text-[var(--color-ink-muted)] hover:text-white'
            }`}
          >
            <Compass size={14} />
            <span>CERMIN REGULASI DIRI (MAPS-15)</span>
          </button>
        </div>

        {/* Tier Rank: Large 120px Hexagon Glass-Accent */}
        <div className="flex items-center gap-5">
          <div className="text-right">
            <span className="text-[10px] text-[var(--color-ink-muted)] block uppercase font-bold tracking-wider">
              STATUS KELULUSAN
            </span>
            <span
              className={`text-sm font-black tracking-wide ${
                isVictory
                  ? 'text-[var(--color-understanding)]'
                  : 'text-[var(--color-stress)]'
              }`}
            >
              {isVictory ? 'SEMESTER LULUS' : 'SEMESTER GUGUR'}
            </span>
          </div>

          <motion.div
            initial={{ scale: 0.8, rotate: -8, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
          >
            <GlassPanel
              shape="hexagon"
              tone="glass-accent"
              className="w-[100px] h-[100px]"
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
      </div>

      {/* Main Content Area based on Tab */}
      {activeTab === 'TRANSCRIPT' ? (
        <div className="relative z-10 grid grid-cols-2 gap-8 my-auto h-[530px] items-stretch">
          {/* LEFT COLUMN: Academic Dossier */}
          <GlassPanel
            shape="cutBoth"
            tone="glass-strong"
            className="w-full h-full"
            innerClassName="p-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="border-b border-[var(--color-glass-edge-soft)] pb-3 flex items-center justify-between">
                <div>
                  <h4 className="font-black text-xs tracking-widest text-[var(--color-ink)] uppercase">
                    JADWAL-IN UNIVERSITY OF ARTS & TECH
                  </h4>
                  <p className="text-[11px] text-[var(--color-ink-muted)] font-bold tracking-wider">
                    BIRO ADMINISTRASI AKADEMIK & KELULUSAN MAHASISWA
                  </p>
                </div>
                <span className="text-[11px] font-bold text-[var(--color-ink-muted)] uppercase">
                  DOC: KHS-2026/S1
                </span>
              </div>

              {/* GPA & Score Display */}
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <span className="text-[11px] font-bold text-[var(--color-ink-muted)] block uppercase tracking-wider">
                    INDEKS PRESTASI KUMULATIF
                  </span>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-6xl font-extrabold tracking-tight text-[var(--color-blue-sky)] leading-none">
                      {displayRun.finalGpa.toFixed(2)}
                    </span>
                    <span className="text-sm text-[var(--color-ink-muted)] font-bold">
                      / 4.00
                    </span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-[var(--color-ink-muted)] block uppercase tracking-wider">
                    TOTAL SKOR AKADEMIK
                  </span>
                  <div className="flex items-baseline gap-1.5 mt-2">
                    <span className="text-5xl font-extrabold tracking-tight text-[var(--color-accent-amber)] leading-none">
                      {displayRun.finalScore}
                    </span>
                    <span className="text-xs text-[var(--color-ink-muted)] font-bold">
                      pts
                    </span>
                  </div>
                </div>
              </div>

              {/* Task Status */}
              <div>
                <span className="text-[11px] font-bold text-[var(--color-ink-muted)] block mb-2 uppercase tracking-wider">
                  STATUS KETUNTASAN TUGAS & SKRIPSI:
                </span>
                <div className="max-h-48 overflow-y-auto space-y-2 pr-1.5">
                  {displayRun.activeTasks.filter((t) => t.status !== 'QUEUED').map((t) => {
                    const isCompleted = t.status === 'COMPLETED';
                    const grade = isCompleted ? t.finalGrade ?? 'A' : 'E';

                    return (
                      <div
                        key={t.id}
                        className="p-2.5 bg-white/5 border border-white/10 rounded-lg flex justify-between items-center text-xs"
                      >
                        <div className="truncate mr-3">
                          <div className="flex items-center gap-2 truncate">
                            {isCompleted ? (
                              <CheckCircle
                                size={15}
                                className="text-[var(--color-understanding)] shrink-0"
                              />
                            ) : (
                              <XCircle
                                size={15}
                                className="text-[var(--color-stress)] shrink-0"
                              />
                            )}
                            <span className="font-extrabold text-[var(--color-ink)] truncate text-xs">
                              {t.name}
                            </span>
                          </div>
                          <span className="text-[11px] text-[var(--color-ink-muted)] ml-5 block truncate font-bold">
                            {t.course} · Skala {t.scale}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-xs font-bold text-[var(--color-ink-muted)]">
                            {t.progress}/{t.targetProgress}
                          </span>
                          <div
                            className={`w-9 h-9 rounded-lg border-2 flex items-center justify-center font-black text-sm shadow-md ${
                              isCompleted
                                ? 'bg-[var(--color-understanding)]/20 text-[var(--color-understanding)] border-[var(--color-understanding)]/50'
                                : 'bg-[var(--color-stress)]/20 text-[var(--color-stress)] border-[var(--color-stress)]/50'
                            }`}
                          >
                            {grade}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-2 text-[10px] text-[var(--color-ink-muted)] italic border-t border-[var(--color-glass-edge-soft)]">
              *Evaluasi akhir disahkan berdasarkan bobot SKS, mutu pemahaman materi, dan ketuntasan tugas.
            </div>
          </GlassPanel>

          {/* RIGHT COLUMN: Epilogue Narrative */}
          <GlassPanel
            shape="shard"
            tone="glass-strong"
            className="w-full h-full"
            innerClassName="p-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[var(--color-blue-sky)]">
                <BookOpen size={16} />
                <span className="text-xs font-black tracking-wider uppercase">
                  EPILOG KELULUSAN MAHASISWA
                </span>
              </div>

              {/* Narrative Epilogue */}
              <div className="p-4 bg-white/5 border border-white/10 rounded-xl text-xs text-[var(--color-ink)] leading-relaxed max-h-56 overflow-y-auto italic">
                "{ending.epilogue}"
              </div>

              {/* Reflection Quote */}
              <div className="p-4 bg-[var(--color-blue-core)]/20 border border-[var(--color-blue-sky)]/30 rounded-xl text-xs text-[var(--color-ink)] leading-relaxed">
                <strong className="text-[var(--color-accent-yellow)]">
                  Refleksi Semester:
                </strong>{' '}
                {ending.reflection}
              </div>
            </div>

            <div className="pt-2 text-[10px] text-[var(--color-ink-muted)] italic border-t border-[var(--color-glass-edge-soft)]">
              *Buka tab CERMIN REGULASI DIRI (MAPS-15) di atas untuk melihat audit prokrastinasi kelompokmu.
            </div>
          </GlassPanel>
        </div>
      ) : (
        <MapsReflectionPanel currentRun={displayRun} completedRuns={archive.completedRuns} />
      )}

      {/* Footer Return Button */}
      <div className="relative z-20 flex justify-end pt-2">
        <motion.div
          whileHover={{ scale: 1.03, x: -4 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            soundManager.playSfx('click');
            onReturnToMainMenu();
          }}
          className="cursor-pointer"
        >
          <GlassPanel
            shape="chevron"
            tone="glass-accent"
            className="w-72 h-13 sheen"
            innerClassName="flex items-center justify-center gap-2.5 px-6 text-sm font-black text-[var(--color-blue-abyss)] tracking-wider"
          >
            <span>KEMBALI KE MENU UTAMA</span>
            <ArrowRight size={16} />
          </GlassPanel>
        </motion.div>
      </div>
    </div>
  );
};
