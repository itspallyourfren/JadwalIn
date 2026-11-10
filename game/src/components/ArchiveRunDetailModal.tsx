// src/components/ArchiveRunDetailModal.tsx - Full Run Archive Inspector (KHS, Final Deck, Top 3 Cards, Decision Timing & Full Action Log)
import React, { useMemo, useState } from 'react';
import {
  X,
  Trophy,
  Pin,
  FileText,
  Layers,
  Compass,
  ScrollText,
  Clock,
  Zap,
  Heart,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Timer,
  Flame,
  Star,
  Activity,
  Filter,
} from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { soundManager } from './AudioPlayer';
import { ArchiveRunActionLog } from './ArchiveRunActionLog';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';
import { getCardAsset, getCharacterAsset } from '../data/assetMap';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';
import { calcPartialGrade, getProjectedGrade } from '../engine/grade';
import { calcRunActionTiming, formatRunDuration } from '../engine/mapsReflection';
import charactersData from '../data/karakter.json';
import endingsData from '../data/ending.json';
import jadwalKuliahJson from '../data/jadwal_kuliah.json';
import teknikJson from '../data/teknik.json';
import type {
  CardTier,
  Grade,
  RunSummary,
  TechniqueData,
  TechniqueId,
} from '../data/types';

interface ArchiveRunDetailModalProps {
  run: RunSummary | null;
  onClose: () => void;
  onTogglePin: (runId: string) => void;
  pinNotice?: string | null;
}

type DetailTab = 'DECK' | 'TRANSCRIPT' | 'MAPS15' | 'ACTION_LOG';
type DeckSubView = 'DECK_CATALOG' | 'TIMING_AND_TOP3';
type TaskFilterType = 'ALL' | 'COMPLETED' | 'PENDING';

const GRADE_STYLE_MAP: Record<string, string> = {
  A: 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]',
  'A-': 'bg-[#E8F5E9] text-[#2D6A4F] border-[#81C784]',
  'B+': 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  B: 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  'B-': 'bg-[#EBF5FB] text-[#1D4ED8] border-[#93C5FD]',
  'C+': 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  C: 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  'C-': 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
  D: 'bg-[#FEE2E2] text-[#B91C1C] border-[#FCA5A5]',
  E: 'bg-[#FEE2E2] text-[#991B1B] border-[#EF4444]',
};

const allTeknik = teknikJson as TechniqueData[];
const teknikMap: Record<string, TechniqueData> = Object.fromEntries(allTeknik.map((t) => [t.id, t]));
const charMap: Record<string, { id: string; name: string; major: string }> = Object.fromEntries(
  (charactersData as Array<{ id: string; name: string; major: string }>).map((c) => [c.id, c])
);
const endingMap: Record<string, { id: string; title: string; tierRank: string; category: string }> = Object.fromEntries(
  (endingsData as Array<{ id: string; title: string; tierRank: string; category: string }>).map((e) => [e.id, e])
);

export const ArchiveRunDetailModal: React.FC<ArchiveRunDetailModalProps> = ({
  run,
  onClose,
  onTogglePin,
  pinNotice,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('DECK');
  const [deckSubView, setDeckSubView] = useState<DeckSubView>('DECK_CATALOG');
  const [tierFilter, setTierFilter] = useState<CardTier | 'ALL'>('ALL');
  const [taskFilter, setTaskFilter] = useState<TaskFilterType>('ALL');

  const history = useMemo(() => run?.actionHistory ?? [], [run]);

  const timingStats = useMemo(() => {
    if (!run) {
      return { avgCardSec: '0.0', avgRestSec: '0.0', overallSec: '0.0', fastestSec: '0.0', slowestSec: '0.0', durationText: '-' };
    }
    const computed = calcRunActionTiming(history, undefined, undefined, run.maps15);
    const cardMs = run.avgCardDecisionMs ?? computed.avgCardDecisionMs;
    const restMs = run.avgRestDecisionMs ?? computed.avgRestDecisionMs;
    const durationMs = run.runDurationMs ?? computed.runDurationMs;
    const overallSec = run.maps15?.latency?.avgDecisionSeconds ?? (cardMs > 0 ? cardMs / 1000 : 0);

    const timed = history
      .filter((e) => e.type !== 'NIGHT' && typeof e.decisionTimeMs === 'number' && e.decisionTimeMs > 0)
      .map((e) => e.decisionTimeMs as number);
    const fastestMs = timed.length > 0 ? Math.min(...timed) : 0;
    const slowestMs = timed.length > 0 ? Math.max(...timed) : 0;

    return {
      avgCardSec: (cardMs / 1000).toFixed(1),
      avgRestSec: (restMs / 1000).toFixed(1),
      overallSec: overallSec.toFixed(1),
      fastestSec: (fastestMs / 1000).toFixed(1),
      slowestSec: (slowestMs / 1000).toFixed(1),
      durationText: formatRunDuration(durationMs),
    };
  }, [run, history]);

  const top3Cards = useMemo(() => {
    if (!run) return [];
    if (run.maps15?.topCards && run.maps15.topCards.length > 0) {
      return run.maps15.topCards.slice(0, 3).map((item) => ({
        id: item.id,
        count: item.count,
        data: teknikMap[item.id],
      }));
    }
    const counts: Record<string, number> = {};
    for (const e of history) {
      if (e.type === 'CARD' && e.techniqueId) {
        counts[e.techniqueId] = (counts[e.techniqueId] ?? 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id, count]) => ({
        id: id as TechniqueId,
        count,
        data: teknikMap[id],
      }));
  }, [run, history]);

  const top3Map = useMemo(() => {
    const map = new Map<string, { rank: number; count: number }>();
    top3Cards.forEach((c, idx) => {
      map.set(c.id, { rank: idx + 1, count: c.count });
    });
    return map;
  }, [top3Cards]);

  const characterCourses = useMemo(() => {
    if (!run) return [];
    const matched = (
      jadwalKuliahJson as Array<{
        characterId: string;
        course: string;
        sks: number;
        sessionType?: string;
        totalActiveSessions?: number;
      }>
    ).filter((j) => j.characterId === run.characterId && j.course);
    const uniqueNames = Array.from(new Set(matched.map((j) => j.course)));
    const tasks = run.activeTasks ?? [];

    return uniqueNames.map((courseName) => {
      const info = matched.find((j) => j.course === courseName);
      const sks = info?.sks ?? 3;
      const isPassive =
        info?.totalActiveSessions === 0 ||
        Boolean(info?.sessionType && info.sessionType.includes('Story-Through'));
      const understanding = run.courseUnderstanding?.[courseName] ?? 0;
      const courseTasks = tasks.filter((t) => t.course === courseName && t.status !== 'QUEUED');
      let grade: Grade =
        run.courseGrades?.[courseName] ??
        getProjectedGrade(understanding, isPassive, courseTasks.length, courseTasks[0]?.targetUnderstanding);
      if (!run.courseGrades?.[courseName] && courseTasks.length > 0) {
        const t0 = courseTasks[0];
        grade =
          t0.finalGrade ??
          calcPartialGrade(t0.progress, t0.targetProgress, understanding, t0.targetUnderstanding);
      }
      return { name: courseName, sks, understanding, grade };
    });
  }, [run]);

  if (!run) return null;

  const charInfo = charMap[run.characterId];
  const endingInfo = endingMap[run.endingId];
  const charAsset = getCharacterAsset(run.characterId);
  const endingNumber = parseInt(run.endingId.replace('END_', ''), 10) || 1;
  const finalDeck = run.finalDeck ?? [];
  const rawTasks = (run.activeTasks ?? []).filter((t) => t.status !== 'QUEUED');

  const filteredTasks = rawTasks.filter((t) => {
    if (taskFilter === 'COMPLETED') return t.status === 'COMPLETED';
    if (taskFilter === 'PENDING') return t.status !== 'COMPLETED';
    return true;
  });

  const filteredFinalDeck = finalDeck.filter((cardId) => {
    if (tierFilter === 'ALL') return true;
    const card = teknikMap[cardId];
    const tier = card ? getCardTier(card.rarity) : 'Biasa';
    return tier === tierFilter;
  });

  return (
    <ModalBackdrop zIndex="z-[110]" onClose={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-[1440px] max-w-[96vw] h-[920px] max-h-[94vh] bg-[#FAF6EE] border-4 border-[#3D2614] rounded-3xl p-5 sm:p-6 lg:p-7 flex flex-col justify-between shadow-2xl overflow-hidden text-[#3D2614]"
      >
        {/* ===================================================================== */}
        {/* TOP HEADER: Identity, Status, Vitalities, GPA, Score, Actions        */}
        {/* ===================================================================== */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b-2 border-[#D4C3A3] pb-4 shrink-0">
          {/* Left: Avatar & Identity */}
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl border-2 border-[#3D2614] bg-[#EADBCE] overflow-hidden shrink-0 shadow-sm">
              <img
                src={charAsset.avatar}
                alt={charInfo?.name ?? 'Mahasiswa'}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                {run.isBestRun && (
                  <span className="px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#92400E] border-2 border-[#F59E0B] text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Trophy size={14} />
                    <span>REKOR TERBAIK</span>
                  </span>
                )}
                {run.isPinned && (
                  <span className="px-3 py-1 rounded-lg bg-[#E0F2FE] text-[#075985] border-2 border-[#38BDF8] text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Pin size={14} />
                    <span>DISEMATKAN</span>
                  </span>
                )}
                <span className="px-3 py-1 rounded-lg bg-[#EADBCE] text-[#3D2614] border border-[#CBB59D] text-xs font-black uppercase tracking-wider">
                  {charInfo ? `${charInfo.name} · ${charInfo.major}` : 'Mahasiswa'}
                </span>
                <span className="text-sm font-bold text-[#7A583A]">
                  {run.date} {run.finalCycle ? `· Hari ke-${run.finalCycle} (${run.finalPhase ?? 'Malam'})` : ''}
                  {timingStats.durationText !== '-' ? ` · Durasi Run: ${timingStats.durationText}` : ''}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#3D2614] tracking-tight mt-1 truncate">
                {endingInfo ? `Ending ${endingNumber}: ${endingInfo.title}` : 'Berkas Lengkap Semester'}
              </h3>
            </div>
          </div>

          {/* Right: Vitality Metrics + Academic Summary + Actions */}
          <div className="flex items-center gap-3 sm:gap-4 flex-wrap lg:flex-nowrap shrink-0">
            {/* Vitality Summary Bar (Prominent & Clear) */}
            <div className="flex items-center gap-2 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl px-3.5 py-2 text-sm font-black">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#EFF6FF] text-[#5170FF] border border-[#BFDBFE]">
                <Zap size={16} />
                <span>{run.finalEnergy ?? '-'}/10</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FEFCE8] text-[#B45309] border border-[#FEF08A]">
                <Heart size={16} />
                <span>{run.finalJoy ?? '-'}/10</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FEF2F2] text-[#FF3600] border border-[#FECACA]">
                <AlertTriangle size={16} />
                <span>{run.finalStress ?? '-'}/10</span>
              </div>
              {typeof run.absenceCount === 'number' && (
                <div className="px-2 py-1 rounded-xl bg-[#FAF6EE] text-[#5C3D24] border border-[#D4C3A3] text-xs font-black">
                  Bolos: {run.absenceCount}x
                </div>
              )}
            </div>

            {/* GPA & Final Score */}
            <div className="flex items-center gap-4 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl px-4 py-2">
              <div className="text-right">
                <span className="block text-xs font-black uppercase text-[#7A583A]">IPK Akhir</span>
                <strong className="text-2xl font-black text-[#2D6A4F]">{run.finalGpa.toFixed(2)}</strong>
              </div>
              <div className="w-px h-8 bg-[#D4C3A3]" />
              <div className="text-right">
                <span className="block text-xs font-black uppercase text-[#7A583A]">Skor Akhir</span>
                <strong className="text-2xl font-black text-[#B45309]">{run.finalScore}</strong>
              </div>
            </div>

            {/* Sematkan Run Button */}
            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                onTogglePin(run.runId);
              }}
              className={`flat-sheen px-4 py-2.5 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center gap-2 border-2 transition-colors cursor-pointer ${
                run.isPinned
                  ? 'bg-[#075985] text-[#FAF6EE] border-[#075985] hover:bg-[#0369A1]'
                  : 'bg-[#F5EFE6] text-[#3D2614] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              <Pin size={16} />
              <span className="hidden sm:inline">{run.isPinned ? 'Lepas Sematan' : 'Sematkan Run'}</span>
            </button>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 sm:p-3 rounded-2xl bg-[#F5EFE6] hover:bg-[#EADBCE] border-2 border-[#D4C3A3] text-[#3D2614] transition-colors cursor-pointer"
            >
              <X size={22} />
            </button>
          </div>
        </div>

        {/* Pin Notice Alert (if any) */}
        {pinNotice && (
          <div className="my-2 px-4 py-2 rounded-xl bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] text-sm font-black flex items-center justify-between">
            <span>{pinNotice}</span>
          </div>
        )}

        {/* ===================================================================== */}
        {/* MAIN NAVIGATION TABS: Clean, Punchy, Single-Row Binder Tabs           */}
        {/* ===================================================================== */}
        <div className="flex items-center gap-2.5 my-3.5 overflow-x-auto no-scrollbar shrink-0">
          {[
            { id: 'DECK' as const, label: '🎴 Koleksi Deck', count: finalDeck.length, icon: <Layers size={18} /> },
            { id: 'TRANSCRIPT' as const, label: '📄 Transkrip KHS', count: characterCourses.length, icon: <FileText size={18} /> },
            { id: 'MAPS15' as const, label: '🧭 Regulasi Diri', count: run.maps15?.overallSelfRegulation ? `${run.maps15.overallSelfRegulation}pt` : null, icon: <Compass size={18} /> },
            { id: 'ACTION_LOG' as const, label: '📜 Catatan Babak', count: history.length, icon: <ScrollText size={18} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                setActiveTab(tab.id);
              }}
              className={`px-5 py-2.5 rounded-2xl text-sm font-black tracking-wider uppercase flex items-center gap-2.5 transition-all cursor-pointer border-2 shrink-0 ${
                activeTab === tab.id
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614] shadow-md'
                  : 'bg-[#F5EFE6] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== null && (
                <span
                  className={`px-2 py-0.5 rounded-lg text-xs font-black ${
                    activeTab === tab.id ? 'bg-[#FAF6EE] text-[#3D2614]' : 'bg-[#EADBCE] text-[#5C3D24]'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ===================================================================== */}
        {/* TAB CONTENT BODY                                                      */}
        {/* ===================================================================== */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {/* ===================================================================== */}
          {/* TAB 1: KOLEKSI DECK (SUB-VIEW: DECK LENGKAP ATAU TOP 3 & TEMPO PIKIR)  */}
          {/* ===================================================================== */}
          {activeTab === 'DECK' && (
            <div className="h-full flex flex-col gap-3.5 overflow-hidden">
              {/* Sub-View Switcher Bar + Filter Pills */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-2.5 shrink-0">
                {/* Mode Switcher */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSfx('click');
                      setDeckSubView('DECK_CATALOG');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer border ${
                      deckSubView === 'DECK_CATALOG'
                        ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]'
                        : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                    }`}
                  >
                    <Layers size={16} />
                    <span>Susunan Deck Final ({finalDeck.length})</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSfx('click');
                      setDeckSubView('TIMING_AND_TOP3');
                    }}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-black uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer border ${
                      deckSubView === 'TIMING_AND_TOP3'
                        ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]'
                        : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                    }`}
                  >
                    <Timer size={16} />
                    <span>Top 3 &amp; Tempo Keputusan</span>
                  </button>
                </div>

                {/* Secondary Filter: Tier Filter when in Deck Catalog */}
                {deckSubView === 'DECK_CATALOG' && (
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-black text-[#7A583A] uppercase tracking-wider flex items-center gap-1 mr-1">
                      <Filter size={13} /> Tingkat:
                    </span>
                    {(['ALL', 'Biasa', 'Langka', 'Epik', 'Paripurna'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setTierFilter(tier)}
                        className={`px-3 py-1 rounded-lg text-xs font-black uppercase transition-colors cursor-pointer border ${
                          tierFilter === tier
                            ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#5C3D24]'
                            : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                        }`}
                      >
                        {tier === 'ALL' ? 'Semua' : tier}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* VIEW A: DECK CATALOG (Spacious, Legible, Large Cards) */}
              {deckSubView === 'DECK_CATALOG' && (
                <div className="flex-1 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col overflow-hidden">
                  {filteredFinalDeck.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center text-center p-8">
                      <p className="text-base font-bold text-[#7A583A]">
                        {finalDeck.length === 0
                          ? 'Run ini berasal dari arsip lama sebelum pencatatan deck final diaktifkan.'
                          : 'Tidak ada kartu yang cocok dengan filter tingkat yang dipilih.'}
                      </p>
                    </div>
                  ) : (
                    <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3.5 content-start">
                      {filteredFinalDeck.map((cardId, index) => {
                        const card = teknikMap[cardId];
                        const tier = card ? getCardTier(card.rarity) : 'Biasa';
                        const tierStyle = getCardTierBadgeStyle(tier);
                        const topInfo = top3Map.get(cardId);

                        return (
                          <div
                            key={`${cardId}-${index}`}
                            className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 flex items-center gap-4 hover:border-[#8C6D53] transition-all shadow-xs"
                          >
                            {/* Card Illustration Thumbnail */}
                            <div className="w-24 sm:w-26 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#D4C3A3] bg-[#F5EFE6] shrink-0 shadow-inner flex items-center justify-center">
                              {card ? (
                                <div className="pointer-events-none flex items-center justify-center">
                                  <FigmaCardView
                                    card={card}
                                    width={104}
                                  />
                                </div>
                              ) : (
                                <img
                                  src={getCardAsset(cardId)}
                                  alt={cardId}
                                  className="w-full h-full object-contain"
                                />
                              )}
                            </div>

                            {/* Card Content & Stats */}
                            <div className="flex-1 min-w-0 space-y-2">
                              {/* Tier Badge & Time Requirement */}
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <div className="flex items-center gap-2">
                                  <span className={`px-2.5 py-0.5 rounded-md text-xs uppercase border ${tierStyle}`}>
                                    {tier}
                                  </span>
                                  <span className="text-xs font-bold text-[#7A583A] bg-[#EADBCE] px-2 py-0.5 rounded-md border border-[#CBB59D]">
                                    Waktu: {card?.timeRequirement ?? 'Bebas'}
                                  </span>
                                </div>
                                {topInfo && (
                                  <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] text-xs font-black flex items-center gap-1">
                                    <Star size={12} className="fill-[#F59E0B]" />
                                    <span>TOP #{topInfo.rank} ({topInfo.count}x)</span>
                                  </span>
                                )}
                              </div>

                              {/* Card Title */}
                              <h5 className="text-lg font-black text-[#3D2614] truncate">
                                {card?.name ?? 'Kartu Catatan Belajar'}
                              </h5>

                              {/* Card Effect Description (Full & Readable, Rule 14 compliant) */}
                              <p className="text-sm font-bold text-[#5C3D24] leading-relaxed line-clamp-3">
                                {card?.specialEffect || card?.description || '-'}
                              </p>

                              {/* Stat Deltas (Prominent Pills) */}
                              {card && (
                                <div className="flex items-center gap-2 flex-wrap pt-1 text-sm font-black">
                                  <span className="px-2.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#5170FF] border border-[#BFDBFE]">
                                    Energi {card.energy}
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-md bg-[#FEF2F2] text-[#FF3600] border border-[#FECACA]">
                                    Stres {card.stress > 0 ? `+${card.stress}` : card.stress}
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-md bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]">
                                    Pemahaman +{card.understanding}
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-md bg-[#FDF4FF] text-[#A21CAF] border border-[#F5D0FE]">
                                    Progres +{card.progress}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* VIEW B: TOP 3 CARDS & DECISION TIMING ANALYSIS */}
              {deckSubView === 'TIMING_AND_TOP3' && (
                <div className="flex-1 grid grid-cols-12 gap-4 overflow-hidden">
                  {/* Left 6 Cols: Podium 3 Kartu Terfavorit */}
                  <div className="col-span-12 lg:col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col overflow-hidden">
                    <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-3 mb-4 shrink-0">
                      <div>
                        <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                          <Trophy size={20} className="text-[#B45309]" />
                          <span>TOP 3 KARTU TEKNIK TERFAVORIT</span>
                        </h4>
                        <p className="text-sm font-semibold text-[#7A583A]">
                          Kartu belajar yang paling sering kamu mainkan sepanjang 16 hari semester
                        </p>
                      </div>
                    </div>

                    {top3Cards.length === 0 ? (
                      <div className="flex-1 flex items-center justify-center text-center p-8">
                        <p className="text-base font-bold text-[#7A583A]">
                          Belum ada riwayat pemakaian kartu teknik pada berkas semester ini.
                        </p>
                      </div>
                    ) : (
                      <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar grid grid-cols-3 gap-3.5 content-start">
                        {top3Cards.map((item, idx) => (
                          <div
                            key={item.id}
                            className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 flex flex-col items-center text-center gap-2 shadow-xs hover:border-[#8C6D53] transition-all"
                          >
                            <span
                              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider ${
                                idx === 0
                                  ? 'bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B]'
                                  : 'bg-[#3D2614] text-[#FAF6EE]'
                              }`}
                            >
                              #{idx + 1} · {item.count}x Pakai
                            </span>
                            <div className="w-28 sm:w-32 aspect-[3/4] rounded-xl overflow-hidden border-2 border-[#D4C3A3] bg-[#F5EFE6] shadow-sm flex items-center justify-center">
                              {item.data ? (
                                <div className="pointer-events-none flex items-center justify-center">
                                  <FigmaCardView
                                    card={item.data}
                                    width={128}
                                  />
                                </div>
                              ) : (
                                <img
                                  src={getCardAsset(item.id)}
                                  alt={item.id}
                                  className="w-full h-full object-contain"
                                />
                              )}
                            </div>
                            <h5 className="text-base font-black text-[#3D2614] leading-snug line-clamp-2">
                              {item.data?.name ?? 'Kartu Teknik'}
                            </h5>
                            {item.data && (
                              <div className="flex items-center justify-center gap-1.5 flex-wrap text-xs font-black text-[#5C3D24]">
                                <span>Pemahaman +{item.data.understanding}</span>
                                <span>·</span>
                                <span>Progres +{item.data.progress}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right 6 Cols: Decision Latency & Tempo Analysis */}
                  <div className="col-span-12 lg:col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
                    <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-3 shrink-0">
                      <div>
                        <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                          <Timer size={20} className="text-[#2D6A4F]" />
                          <span>ANALISIS TEMPO KEPUTUSAN</span>
                        </h4>
                        <p className="text-sm font-semibold text-[#7A583A]">
                          Kecepatan dan gaya mental saat memilih kartu teknik vs istirahat
                        </p>
                      </div>
                      <span className="px-3 py-1.5 rounded-xl bg-[#FEF3C7] text-[#92400E] border-2 border-[#FDE68A] text-xs font-black uppercase tracking-wider">
                        {run.maps15?.latency?.tempoLabel ?? 'Deliberatif-Seimbang'}
                      </span>
                    </div>

                    {/* 4 Metric Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 text-center shadow-xs">
                        <span className="block text-xs font-black uppercase text-[#7A583A] mb-1">
                          Total Durasi Run
                        </span>
                        <strong className="text-xl sm:text-2xl font-black text-[#075985]">
                          {timingStats.durationText}
                        </strong>
                      </div>

                      <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 text-center shadow-xs">
                        <span className="block text-xs font-black uppercase text-[#7A583A] mb-1">
                          Rata-rata Pilih Kartu
                        </span>
                        <strong className="text-xl sm:text-2xl font-black text-[#3D2614]">
                          {timingStats.avgCardSec} <span className="text-sm font-bold">dtk</span>
                        </strong>
                      </div>

                      <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 text-center shadow-xs">
                        <span className="block text-xs font-black uppercase text-[#7A583A] mb-1">
                          Rata-rata Rehat
                        </span>
                        <strong className="text-xl sm:text-2xl font-black text-[#B45309]">
                          {timingStats.avgRestSec} <span className="text-sm font-bold">dtk</span>
                        </strong>
                      </div>

                      <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 text-center shadow-xs">
                        <span className="block text-xs font-black uppercase text-[#7A583A] mb-1">
                          Rata-rata Semua Aksi
                        </span>
                        <strong className="text-xl sm:text-2xl font-black text-[#2D6A4F]">
                          {timingStats.overallSec} <span className="text-sm font-bold">dtk</span>
                        </strong>
                      </div>
                    </div>

                    {/* Durasi Mikir per Chapter */}
                    {run.maps15?.latency && (
                      <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black uppercase tracking-wider text-[#7A583A]">
                            Rata-rata Durasi Mikir per Chapter (Minggu 1 – 4)
                          </span>
                          <span className="text-xs font-bold text-[#5C3D24]">
                            Tercepat: <strong>{timingStats.fastestSec}s</strong> · Terlama: <strong>{timingStats.slowestSec}s</strong>
                          </span>
                        </div>
                        <div className="grid grid-cols-4 gap-2.5 text-center">
                          {run.maps15.latency.chapterAvgSeconds.map((sec, i) => (
                            <div key={i} className="bg-[#F5EFE6] border border-[#D4C3A3] rounded-xl py-2 px-2.5">
                              <span className="block text-xs font-black text-[#7A583A]">Chapter {i + 1}</span>
                              <strong className="text-base font-black text-[#3D2614]">{sec.toFixed(1)} dtk</strong>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Psychological Hesitation vs Impulsive Ratio */}
                    {run.maps15?.latency && (
                      <div className="grid grid-cols-2 gap-3 text-sm font-bold">
                        <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 flex items-center justify-between">
                          <span className="text-[#7A583A]">Aksi Spontan (&lt; 2 dtk):</span>
                          <strong className="text-base font-black text-[#2D6A4F]">
                            {run.maps15.latency.impulsiveCount}x
                          </strong>
                        </div>
                        <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-3.5 flex items-center justify-between">
                          <span className="text-[#7A583A]">Ragu / Pikir Lama (&gt; 8 dtk):</span>
                          <strong className="text-base font-black text-[#B91C1C]">
                            {run.maps15.latency.hesitationCount}x
                          </strong>
                        </div>
                      </div>
                    )}

                    {/* Activity Proportions */}
                    {run.maps15?.actionCounts && (
                      <div className="bg-[#EADBCE] border-2 border-[#CBB59D] rounded-2xl p-3.5 flex items-center justify-between text-sm font-black text-[#3D2614]">
                        <span className="flex items-center gap-1.5">
                          <Activity size={16} /> Proporsi Aktivitas:
                        </span>
                        <span>
                          {run.maps15.actionCounts.card} Kartu · {run.maps15.actionCounts.rest} Istirahat ·{' '}
                          {run.maps15.actionCounts.lecture} Kuliah
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 2: TRANSKRIP KHS & RINCIAN TUGAS                                  */}
          {/* ===================================================================== */}
          {activeTab === 'TRANSCRIPT' && (
            <div className="h-full grid grid-cols-12 gap-4 lg:gap-5 overflow-hidden">
              {/* Left 6 Cols: KHS Mata Kuliah */}
              <div className="col-span-12 lg:col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 sm:p-5 flex flex-col overflow-hidden">
                <div className="border-b-2 border-[#D4C3A3] pb-3 mb-3.5 shrink-0">
                  <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                    <FileText size={20} className="text-[#5C3D28]" />
                    <span>KARTU HASIL STUDI (KHS) MATA KULIAH</span>
                  </h4>
                  <p className="text-sm font-semibold text-[#7A583A]">
                    Nilai akhir dan capaian pemahaman materi kuliah semester ini
                  </p>
                </div>

                <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar space-y-3">
                  {characterCourses.map((c) => (
                    <div
                      key={c.name}
                      className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs"
                    >
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-lg font-black text-[#3D2614] truncate">{c.name}</span>
                          <span className="text-xs font-black text-[#7A583A] bg-[#EADBCE] px-3 py-1 rounded-lg border border-[#CBB59D]">
                            {c.sks} SKS · Pemahaman {c.understanding} pt
                          </span>
                        </div>
                        <div className="w-full h-3 bg-[#EADBCE] rounded-full overflow-hidden border border-[#CBB59D]">
                          <div
                            className="h-full bg-[#FF976A]"
                            style={{ width: `${Math.min(100, Math.round((c.understanding / 100) * 100))}%` }}
                          />
                        </div>
                      </div>
                      <div
                        className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center text-xl font-black shrink-0 shadow-xs ${
                          GRADE_STYLE_MAP[c.grade] ?? 'bg-[#EADBCE] text-[#3D2614] border-[#CBB59D]'
                        }`}
                      >
                        {c.grade}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 6 Cols: Rincian Penyelesaian Tugas */}
              <div className="col-span-12 lg:col-span-6 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 sm:p-5 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-3 mb-3.5 shrink-0 flex-wrap gap-2">
                  <div>
                    <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                      <CheckCircle2 size={20} className="text-[#2D6A4F]" />
                      <span>RINCIAN PENYELESAIAN TUGAS</span>
                    </h4>
                    <p className="text-sm font-semibold text-[#7A583A]">
                      Total Tugas Tuntas: <strong>{run.completedTasksCount}</strong>{' '}
                      {rawTasks.length > 0 ? `dari ${rawTasks.length} tugas masuk` : ''}
                    </p>
                  </div>

                  {/* Filter Status Tugas */}
                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { id: 'ALL', label: 'Semua' },
                        { id: 'COMPLETED', label: 'Tuntas' },
                        { id: 'PENDING', label: 'Belum Selesai' },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setTaskFilter(f.id)}
                        className={`px-3 py-1 rounded-lg text-xs font-black uppercase transition-colors cursor-pointer border ${
                          taskFilter === f.id
                            ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#5C3D24]'
                            : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredTasks.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center text-center p-8">
                    <p className="text-base font-bold text-[#7A583A]">
                      {rawTasks.length === 0
                        ? `Tercatat ${run.completedTasksCount} tugas selesai pada semester ini.`
                        : 'Tidak ada tugas yang cocok dengan filter yang dipilih.'}
                    </p>
                  </div>
                ) : (
                  <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar space-y-3">
                    {filteredTasks.map((t) => {
                      const isDone = t.status === 'COMPLETED';
                      const pct =
                        t.targetProgress > 0
                          ? Math.min(100, Math.round((t.progress / t.targetProgress) * 100))
                          : 0;
                      return (
                        <div
                          key={t.id}
                          className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 flex items-center justify-between gap-4 shadow-xs"
                        >
                          <div className="flex-1 min-w-0 space-y-1.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              {isDone ? (
                                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                              ) : (
                                <XCircle size={18} className="text-[#B91C1C] shrink-0" />
                              )}
                              <span className="text-lg font-black text-[#3D2614] truncate">{t.name}</span>
                              <span className="px-2.5 py-0.5 rounded-lg bg-[#EADBCE] text-[#5C3D24] text-xs font-black uppercase">
                                Skala {t.scale}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-sm font-bold text-[#5C3D24]">
                              <span>{t.course}</span>
                              <span>
                                Progres: <strong>{t.progress}/{t.targetProgress}</strong> ({pct}%) ·{' '}
                                <span className={isDone ? 'text-[#16A34A]' : 'text-[#B91C1C]'}>
                                  {isDone ? 'Tuntas Dikumpulkan' : t.status === 'DROPPED' ? 'Dilepas' : 'Belum Tuntas'}
                                </span>
                              </span>
                            </div>
                          </div>

                          {t.finalGrade && (
                            <div
                              className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center text-lg font-black shrink-0 ${
                                GRADE_STYLE_MAP[t.finalGrade] ?? 'bg-[#EADBCE] text-[#3D2614] border-[#CBB59D]'
                              }`}
                            >
                              {t.finalGrade}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 3: EVALUASI REGULASI DIRI (MAPS-15)                               */}
          {/* ===================================================================== */}
          {activeTab === 'MAPS15' && (
            <div className="h-full grid grid-cols-12 gap-4 lg:gap-5 overflow-hidden">
              {!run.maps15 ? (
                <div className="col-span-12 flex items-center justify-center bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-8">
                  <p className="text-base font-bold text-[#7A583A]">
                    Data evaluasi regulasi diri tidak tersedia pada arsip entri semester ini.
                  </p>
                </div>
              ) : (
                <>
                  {/* Left 7 Cols: 3 Dimensi MAPS-15 */}
                  <div className="col-span-12 lg:col-span-7 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
                    <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-3 shrink-0">
                      <div>
                        <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wide flex items-center gap-2">
                          <Compass size={20} className="text-[#5C3D28]" />
                          <span>3 DIMENSI REGULASI DIRI AKADEMIK</span>
                        </h4>
                        <p className="text-sm font-semibold text-[#7A583A]">
                          Evaluasi perilaku manajemen waktu dan prokrastinasi selama semester
                        </p>
                      </div>
                      <div className="px-4 py-2 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] text-right shadow-xs">
                        <span className="block text-xs font-black uppercase text-[#7A583A]">Skor Regulasi</span>
                        <strong className="text-2xl sm:text-3xl font-black text-[#2D6A4F]">
                          {run.maps15.overallSelfRegulation} <span className="text-sm font-bold text-[#7A583A]">/ 100</span>
                        </strong>
                      </div>
                    </div>

                    {[
                      {
                        title: '1. Inisiasi Tugas (Mulai Tepat Waktu)',
                        dim: run.maps15.initiation,
                        icon: <Compass size={20} className="text-[#5C3D28]" />,
                      },
                      {
                        title: '2. Manajemen Waktu & Beban Pikiran',
                        dim: run.maps15.timeManagement,
                        icon: <Clock size={20} className="text-[#B45309]" />,
                      },
                      {
                        title: '3. Ketahanan Fokus & Tuntas Kerja',
                        dim: run.maps15.focusPersistence,
                        icon: <CheckCircle2 size={20} className="text-[#2D6A4F]" />,
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 space-y-2.5 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-base lg:text-lg font-black text-[#3D2614] flex items-center gap-2">
                            {item.icon}
                            <span>{item.title}</span>
                          </span>
                          <span className="px-3 py-1 rounded-xl bg-[#EADBCE] text-[#3D2614] text-sm font-black border border-[#CBB59D]">
                            {item.dim.score} / 100 ({item.dim.label})
                          </span>
                        </div>
                        <div className="w-full h-3 bg-[#EADBCE] rounded-full overflow-hidden border border-[#CBB59D]">
                          <div
                            className="h-full bg-[#3D2614]"
                            style={{ width: `${Math.min(100, Math.max(0, item.dim.score))}%` }}
                          />
                        </div>
                        <p className="text-sm font-bold text-[#3D2614] leading-relaxed">
                          &bull; {item.dim.primaryFact}
                        </p>
                        <p className="text-sm font-bold text-[#7A583A] leading-relaxed">
                          &bull; {item.dim.secondaryFact}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Right 5 Cols: Arketipe & Rencana Komitmen */}
                  <div className="col-span-12 lg:col-span-5 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
                    {/* Arketipe Card */}
                    <div className="bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-4 sm:p-5 space-y-3 shadow-xs">
                      <div className="flex items-center gap-2 text-[#5C3D28]">
                        <Flame size={20} className="text-[#B45309]" />
                        <span className="text-xs font-black uppercase tracking-wider">ARKETIPE GAYA BELAJAR</span>
                      </div>
                      <h5 className="text-xl sm:text-2xl font-black text-[#3D2614]">{run.maps15.archetype.title}</h5>
                      <p className="text-sm font-bold text-[#7A583A]">
                        Akar Psikologis: <strong className="text-[#3D2614]">{run.maps15.archetype.psychologicalRoot}</strong>
                      </p>
                      <div className="p-3.5 rounded-xl bg-[#E8F5E9] border border-[#81C784] text-sm font-bold text-[#2D6A4F] leading-relaxed">
                        <strong className="block text-xs font-black uppercase mb-1">Kekuatan Utama:</strong>
                        {run.maps15.archetype.strengthFact}
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#FEE2E2] border border-[#FCA5A5] text-sm font-bold text-[#B91C1C] leading-relaxed">
                        <strong className="block text-xs font-black uppercase mb-1">Titik Buta (Blind Spot):</strong>
                        {run.maps15.archetype.blindSpotFact}
                      </div>
                    </div>

                    {/* Rencana Komitmen (Jika - Maka) */}
                    {run.commitmentPlan && (
                      <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 sm:p-5 space-y-2.5 shadow-xs">
                        <span className="text-xs font-black uppercase tracking-wider text-[#7A583A] block">
                          RENCANA KOMITMEN PRIBADI (JIKA - MAKA)
                        </span>
                        <p className="text-base font-bold text-[#3D2614] leading-relaxed">
                          <strong className="text-[#B45309]">JIKA:</strong> {run.commitmentPlan.ifCondition}
                        </p>
                        <p className="text-base font-bold text-[#2D6A4F] leading-relaxed">
                          <strong className="text-[#2D6A4F]">MAKA:</strong> {run.commitmentPlan.thenAction}
                        </p>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* TAB 4: CATATAN BABAK (FULL ACTION LOG)                                */}
          {/* ===================================================================== */}
          {activeTab === 'ACTION_LOG' && (
            <ArchiveRunActionLog history={history} />
          )}
        </div>
      </div>
    </ModalBackdrop>
  );
};
