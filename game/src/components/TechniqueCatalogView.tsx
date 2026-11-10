// src/components/TechniqueCatalogView.tsx - Collector Card Binder Album & Interactive Spotlight Inspector
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, Sparkles, BookOpen, User, ArrowUpRight, Filter,
  ShieldAlert, Maximize2, AlertTriangle, Search, X,
  ChevronLeft, ChevronRight, Clock, Heart, Layers,
} from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { getCardAsset } from '../data/assetMap';
import { FALLACY_CARDS, FALLACY_REAL_WORLD_ENTRIES, isFallacyCard } from '../data/fallacyCards';
import { EXCLUSIVE_TECHNIQUE_IDS, getCardTier, getCardTierBadgeStyle } from '../engine/deck';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';
import teknikJson from '../data/teknik.json';
import teknikRealitaJson from '../data/teknik_realita.json';
import type { CardTier, TechniqueData, TechniqueId, RealWorldTechnique } from '../data/types';

export interface TechniqueCatalogViewProps {
  onOpenRealWorld?: (techniqueId: TechniqueId) => void;
  onViewCardImage?: (techniqueId: TechniqueId) => void;
}

export type TechniqueKindFilter = 'ALL' | 'REAL_WORLD' | 'FICTIONAL' | 'FALLACY';

export const TechniqueCatalogView: React.FC<TechniqueCatalogViewProps> = ({
  onOpenRealWorld,
  onViewCardImage,
}) => {
  const allTeknik = teknikJson as TechniqueData[];
  const allCatalogCards: TechniqueData[] = useMemo(() => [...allTeknik, ...FALLACY_CARDS], [allTeknik]);
  const allRealWorld: RealWorldTechnique[] = useMemo(
    () => [...(teknikRealitaJson as RealWorldTechnique[]), ...FALLACY_REAL_WORLD_ENTRIES],
    []
  );

  const [kindFilter, setKindFilter] = useState<TechniqueKindFilter>('ALL');
  const [tierFilter, setTierFilter] = useState<CardTier | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedCardId, setInspectedCardId] = useState<TechniqueId | null>(null);

  const isFictionalCard = (id: TechniqueId): boolean => {
    return EXCLUSIVE_TECHNIQUE_IDS.includes(id);
  };

  const matchesSearchAndTier = (card: TechniqueData): boolean => {
    if (tierFilter !== 'ALL') {
      if (isFallacyCard(card.id)) return false;
      if (getCardTier(card.rarity) !== tierFilter) return false;
    }
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      card.name.toLowerCase().includes(q) ||
      card.description.toLowerCase().includes(q) ||
      (card.specialEffect && card.specialEffect.toLowerCase().includes(q)) ||
      card.timeRequirement.toLowerCase().includes(q)
    );
  };

  const realWorldCards = useMemo(
    () => allTeknik.filter((t) => !isFictionalCard(t.id) && matchesSearchAndTier(t)),
    [allTeknik, tierFilter, searchQuery]
  );
  const fictionalCards = useMemo(
    () => allTeknik.filter((t) => isFictionalCard(t.id) && matchesSearchAndTier(t)),
    [allTeknik, tierFilter, searchQuery]
  );
  const fallacyCards = useMemo(
    () => FALLACY_CARDS.filter((t) => matchesSearchAndTier(t)),
    [tierFilter, searchQuery]
  );

  // Flat list of currently visible cards for Prev/Next navigation inside the Spotlight Inspector
  const visibleSequence = useMemo((): TechniqueData[] => {
    if (kindFilter === 'REAL_WORLD') return realWorldCards;
    if (kindFilter === 'FICTIONAL') return fictionalCards;
    if (kindFilter === 'FALLACY') return fallacyCards;
    return [...realWorldCards, ...fictionalCards, ...fallacyCards];
  }, [kindFilter, realWorldCards, fictionalCards, fallacyCards]);

  const activeCard = useMemo(() => {
    if (!inspectedCardId) return null;
    return allCatalogCards.find((t) => t.id === inspectedCardId) ?? null;
  }, [inspectedCardId, allCatalogCards]);

  const activeRealWorldTheory = useMemo(() => {
    if (!activeCard) return null;
    return allRealWorld.find((r) => r.id === activeCard.id) ?? null;
  }, [activeCard, allRealWorld]);

  const currentSeqIdx = useMemo(() => {
    if (!activeCard) return -1;
    return visibleSequence.findIndex((c) => c.id === activeCard.id);
  }, [activeCard, visibleSequence]);

  const handleInspectPrev = () => {
    if (visibleSequence.length === 0) return;
    soundManager.playSfx('click');
    const prevIdx = (currentSeqIdx - 1 + visibleSequence.length) % visibleSequence.length;
    setInspectedCardId(visibleSequence[prevIdx].id);
  };

  const handleInspectNext = () => {
    if (visibleSequence.length === 0) return;
    soundManager.playSfx('click');
    const nextIdx = (currentSeqIdx + 1) % visibleSequence.length;
    setInspectedCardId(visibleSequence[nextIdx].id);
  };

  useEffect(() => {
    if (!inspectedCardId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.stopPropagation();
        handleInspectPrev();
      } else if (e.key === 'ArrowRight') {
        e.stopPropagation();
        handleInspectNext();
      } else if (e.key === 'Escape') {
        e.stopPropagation();
        setInspectedCardId(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [inspectedCardId, currentSeqIdx, visibleSequence]);

  const getFictionalLore = (id: TechniqueId): { owner: string; role: string; desc: string } => {
    switch (id) {
      case 'TEK_23':
        return {
          owner: 'Fabian',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Side Hustle mencerminkan keseharian Fabian yang aktif berjualan dan bisnis sampingan mahasiswa untuk meraup uang jajan.',
        };
      case 'TEK_24':
        return {
          owner: 'Sistem Kebut Semalam (SKS)',
          role: 'Mekanik Game Darurat Babak Akhir',
          desc: 'Kartu mekanik darurat game mahasiswa: Mengorbankan vitalitas ekstrem di babak akhir demi mengejar progres Tugas Akhir yang mepet.',
        };
      case 'TEK_36':
        return {
          owner: 'Bhumi',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Adaptasi darurat skenario Bhumi untuk menyusun ulang strategi dan cadangan energi saat menghadapi tekanan kuliah.',
        };
      case 'TEK_37':
        return {
          owner: 'Mahika',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Protokol resusitasi gawat darurat keperawatan Mahika untuk memulihkan kondisi mental kritis sebelum kolaps.',
        };
      case 'TEK_38':
        return {
          owner: 'Rendra',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Taruhan peradilan semu psikologi teater Rendra: Menyamarkan kartu di tangan demi manuver taktik di sidang malam The Court.',
        };
      default:
        return {
          owner: 'Permainan Jadwal-In!',
          role: 'Kartu Khusus RPG',
          desc: 'Kartu mekanisme fiksi khusus permainan, bukan metode belajar di dunia nyata.',
        };
    }
  };

  // Renders a single physical card inside a Binder Sleeve Slot (Zero Cropping, No Double-Box)
  const renderCardSleeve = (card: TechniqueData) => {
    const isFallacy = isFallacyCard(card.id);
    const cardImg = getCardAsset(card.id);
    const tier = isFallacy ? null : getCardTier(card.rarity);
    const tierStyle = tier ? getCardTierBadgeStyle(tier) : 'bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5] font-black';

    return (
      <div
        key={card.id}
        data-card-asset={cardImg}
        aria-label={card.name}
        onClick={() => {
          soundManager.playSfx('click');
          setInspectedCardId(card.id);
        }}
        className="group relative bg-[#F5EFE6] hover:bg-[#FAF6EE] border-2 border-[#D4C3A3] hover:border-[#3D2614] rounded-2xl p-2.5 flex flex-col items-center gap-2 cursor-pointer transition-all duration-200 hover:-translate-y-1.5 shadow-xs hover:shadow-md will-change-transform"
      >
        {/* Top Binder Pocket Tab: Tier & Time Requirement */}
        <div className="w-full flex items-center justify-between gap-1.5 px-1">
          <span className={`px-2 py-0.5 rounded-md text-xs uppercase border ${tierStyle}`}>
            {isFallacy ? 'Pasif' : tier}
          </span>
          <span className="text-xs font-black text-[#7A583A] flex items-center gap-1">
            <Clock size={12} />
            <span>{isFallacy ? 'Tangan' : card.timeRequirement}</span>
          </span>
        </div>

        {/* Uncropped Physical Card Frame (Exact 1088:1456 Ratio) */}
        <div className="relative flex items-center justify-center rounded-xl overflow-visible">
          <div className="pointer-events-none">
            <FigmaCardView card={card} width={182} />
          </div>

          {/* Subtle Hover Spotlight Prompt */}
          <div className="absolute inset-x-2 bottom-2 py-1.5 px-2.5 rounded-xl bg-[#3D2614]/90 text-[#FAF6EE] opacity-0 group-hover:opacity-100 transition-opacity duration-150 flex items-center justify-center gap-1.5 text-xs font-black uppercase tracking-wider pointer-events-none shadow-md">
            <Maximize2 size={13} />
            <span>Intip Rincian</span>
          </div>
        </div>

        {/* Accessible Screen-Reader / Search Label */}
        <span className="sr-only">{card.name}</span>
      </div>
    );
  };

  return (
    <div className="relative flex-1 overflow-hidden flex flex-col gap-3.5">
      {/* =================================================================== */}
      {/* TOP BINDER CONTROL BAR: Category Tabs + Tier Filter + Search        */}
      {/* =================================================================== */}
      <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3 shrink-0">
        {/* Category Filter Tabs (Clean, No Cut-Off Counts) */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 xl:pb-0">
          <div className="flex items-center gap-1.5 text-xs font-black text-[#7A583A] uppercase tracking-wider mr-1 shrink-0">
            <Filter size={14} />
            <span>Rubrik:</span>
          </div>
          {(
            [
              { id: 'ALL' as TechniqueKindFilter, label: 'Semua Kartu' },
              { id: 'REAL_WORLD' as TechniqueKindFilter, label: 'Teknik Ilmiah' },
              { id: 'FICTIONAL' as TechniqueKindFilter, label: 'Kartu Karakter & Mekanik' },
              { id: 'FALLACY' as TechniqueKindFilter, label: 'Kesesatan Logika' },
            ] as const
          ).map((tab) => {
            const isActive = kindFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setKindFilter(tab.id);
                }}
                className={`relative shrink-0 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-black tracking-wide transition-colors cursor-pointer whitespace-nowrap border-2 ${
                  isActive
                    ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-2xs'
                    : 'bg-[#FAF6EE] text-[#5C3D24] border-[#D4C3A3] hover:bg-[#EADBCE]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Controls: Tier Pills + Search Box */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
          {/* Tier Filter Pills */}
          {kindFilter !== 'FALLACY' && (
            <div className="flex items-center gap-1 bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-1 overflow-x-auto no-scrollbar">
              {(['ALL', 'Biasa', 'Langka', 'Epik', 'Paripurna'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setTierFilter(tier);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-black uppercase transition-colors cursor-pointer shrink-0 ${
                    tierFilter === tier
                      ? 'bg-[#5C3D24] text-[#FAF6EE]'
                      : 'text-[#7A583A] hover:bg-[#EADBCE] hover:text-[#3D2614]'
                  }`}
                >
                  {tier === 'ALL' ? 'Semua Tingkat' : tier}
                </button>
              ))}
            </div>
          )}

          {/* Quick Search Input */}
          <div className="relative flex items-center flex-1 sm:w-56">
            <Search size={15} className="absolute left-3 text-[#7A583A] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kartu atau waktu..."
              className="w-full pl-9 pr-7 py-1.5 rounded-xl bg-[#FAF6EE] border-2 border-[#D4C3A3] focus:border-[#3D2614] text-sm font-bold text-[#3D2614] placeholder:text-[#A38262] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 text-xs font-black text-[#7A583A] hover:text-[#3D2614] cursor-pointer"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      {/* =================================================================== */}
      {/* FULL-WIDTH COLLECTOR BINDER SLEEVES GRID                            */}
      {/* =================================================================== */}
      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6 pb-4">
        {visibleSequence.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-center bg-[#F5EFE6] border-2 border-dashed border-[#D4C3A3] rounded-2xl p-6">
            <Layers size={28} className="text-[#8C6D53] mb-2" />
            <p className="text-base font-black text-[#3D2614]">
              Tidak ada kartu yang cocok dengan pencarianmu
            </p>
            <p className="text-sm font-semibold text-[#7A583A] mt-1">
              Coba ubah filter kategori, tingkat kelangkaan, atau kata kunci pencarian.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${kindFilter}-${tierFilter}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="space-y-6"
            >
              {/* Section 1: Teknik Belajar Ilmiah */}
              {(kindFilter === 'ALL' || kindFilter === 'REAL_WORLD') && realWorldCards.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#E8F5E9] border-2 border-[#81C784]">
                    <span className="text-sm font-black text-[#166534] uppercase tracking-wider flex items-center gap-2">
                      <BookOpen size={16} />
                      <span>Teknik Belajar Ilmiah &amp; Manajemen Waktu</span>
                    </span>
                    <span className="text-xs text-[#2D6A4F] font-bold hidden sm:inline">
                      Klik kartu untuk melihat rumus &amp; teori sains dunia nyata
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5 justify-items-center">
                    {realWorldCards.map(renderCardSleeve)}
                  </div>
                </section>
              )}

              {/* Section 2: Kartu Karakter & Mekanik */}
              {(kindFilter === 'ALL' || kindFilter === 'FICTIONAL') && fictionalCards.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#FEF3C7] border-2 border-[#FCD34D]">
                    <span className="text-sm font-black text-[#92400E] uppercase tracking-wider flex items-center gap-2">
                      <ShieldAlert size={16} />
                      <span>Kartu Karakter &amp; Mekanik Khusus Permainan</span>
                    </span>
                    <span className="text-xs text-[#B45309] font-bold hidden sm:inline">
                      Khusus cerita &amp; simulasi game Jadwal-In!
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5 justify-items-center">
                    {fictionalCards.map(renderCardSleeve)}
                  </div>
                </section>
              )}

              {/* Section 3: Kesesatan Logika */}
              {(kindFilter === 'ALL' || kindFilter === 'FALLACY') && fallacyCards.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#FEE2E2] border-2 border-[#FCA5A5]">
                    <span className="text-sm font-black text-[#991B1B] uppercase tracking-wider flex items-center gap-2">
                      <AlertTriangle size={16} />
                      <span>Kesesatan Logika &amp; Rasionalisasi Prokrastinasi (Kartu Pasif)</span>
                    </span>
                    <span className="text-xs text-[#991B1B] font-bold hidden sm:inline">
                      Dapat dibuang lewat Rapikan Catatan Belajar
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3.5 justify-items-center">
                    {fallacyCards.map(renderCardSleeve)}
                  </div>
                </section>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* =================================================================== */}
      {/* INTERACTIVE CARD SPOTLIGHT INSPECTOR OVERLAY (SLIDE-OVER STAGE)     */}
      {/* =================================================================== */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            key="card-spotlight-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setInspectedCardId(null)}
            className="absolute inset-0 z-30 bg-[#241711]/75 rounded-2xl flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              key={activeCard.id}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-full bg-[#FAF6EE] border-4 border-[#3D2614] rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col gap-4 overflow-y-auto custom-scrollbar"
            >
              {/* Top Navigation Bar inside Inspector */}
              <div className="flex items-center justify-between gap-2 border-b-2 border-[#D4C3A3] pb-3 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleInspectPrev}
                    className="px-3 py-1.5 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] border-2 border-[#D4C3A3] text-[#3D2614] text-xs font-black uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={16} />
                    <span className="hidden sm:inline">Sebelumnya</span>
                  </button>
                  <span className="px-3 py-1 rounded-xl bg-[#EADBCE] text-[#3D2614] text-xs font-black">
                    Kartu {currentSeqIdx + 1} / {visibleSequence.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleInspectNext}
                    className="px-3 py-1.5 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] border-2 border-[#D4C3A3] text-[#3D2614] text-xs font-black uppercase tracking-wider flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span className="hidden sm:inline">Berikutnya</span>
                    <ChevronRight size={16} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setInspectedCardId(null);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer transition-colors"
                >
                  <X size={16} />
                  <span>Kembali ke Album</span>
                </button>
              </div>

              {/* Main Spotlight Content: Left Physical Card + Right Academic Sheet */}
              <div className="flex flex-col md:flex-row items-center md:items-stretch gap-6">
                {/* Left: Full Uncropped Physical Card on Desk Mat */}
                <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 flex flex-col items-center justify-center gap-3 shrink-0">
                  <div className="pointer-events-none">
                    <FigmaCardView card={activeCard} width={224} />
                  </div>

                  {onViewCardImage && (
                    <button
                      type="button"
                      onClick={() => onViewCardImage(activeCard.id)}
                      className="w-full py-2 px-3 rounded-xl bg-[#FAF6EE] hover:bg-[#EADBCE] border-2 border-[#D4C3A3] text-[#3D2614] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Maximize2 size={14} />
                      <span>Perbesar Layar Penuh</span>
                    </button>
                  )}
                </div>

                {/* Right: Complete Mechanical & Real-World Inspection Sheet */}
                <div className="flex-1 flex flex-col justify-between gap-4 min-w-0 w-full">
                  <div className="space-y-3.5">
                    {/* Badges & Title */}
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        {isFallacyCard(activeCard.id) ? (
                          <span className="px-2.5 py-0.5 rounded-lg bg-[#FEE2E2] text-[#991B1B] border border-[#FCA5A5] text-xs font-black uppercase">
                            Kesesatan Logika · Pasif di Tangan
                          </span>
                        ) : (
                          <>
                            <span
                              className={`px-2.5 py-0.5 rounded-lg border text-xs uppercase ${getCardTierBadgeStyle(
                                getCardTier(activeCard.rarity)
                              )}`}
                            >
                              Tingkat {getCardTier(activeCard.rarity)}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-[#EADBCE] text-[#3D2614] border border-[#CBB59D] text-xs font-black uppercase">
                              Syarat Waktu: {activeCard.timeRequirement}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-black text-[#3D2614] leading-tight">
                        {activeCard.name}
                      </h3>
                      <p className="text-sm font-semibold text-[#7A583A] mt-1 leading-relaxed">
                        {activeCard.description}
                      </p>
                    </div>

                    {/* 5-Stat Canonical Matrix */}
                    {!isFallacyCard(activeCard.id) && (
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
                        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl p-2">
                          <span className="block text-xs font-black uppercase text-[#1D4ED8]">Energi</span>
                          <strong className="text-base font-black text-[#5170FF] flex items-center justify-center gap-1">
                            <Zap size={14} /> {activeCard.energy}
                          </strong>
                        </div>
                        <div className="bg-[#FEFCE8] border border-[#FEF08A] rounded-xl p-2">
                          <span className="block text-xs font-black uppercase text-[#B45309]">Joy</span>
                          <strong className="text-base font-black text-[#B45309] flex items-center justify-center gap-1">
                            <Heart size={14} /> {activeCard.joy > 0 ? `+${activeCard.joy}` : activeCard.joy}
                          </strong>
                        </div>
                        <div className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-2">
                          <span className="block text-xs font-black uppercase text-[#B91C1C]">Stres</span>
                          <strong className="text-base font-black text-[#FF3600]">
                            {activeCard.stress > 0 ? `+${activeCard.stress}` : activeCard.stress}
                          </strong>
                        </div>
                        <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-2">
                          <span className="block text-xs font-black uppercase text-[#C2410C]">Pemahaman</span>
                          <strong className="text-base font-black text-[#C2410C]">
                            +{activeCard.understanding}
                          </strong>
                        </div>
                        <div className="bg-[#FDF4FF] border border-[#F5D0FE] rounded-xl p-2 col-span-2 sm:col-span-1">
                          <span className="block text-xs font-black uppercase text-[#A21CAF]">Progres</span>
                          <strong className="text-base font-black text-[#A21CAF]">
                            +{activeCard.progress}
                          </strong>
                        </div>
                      </div>
                    )}

                    {/* Special Effect Box */}
                    <div className="p-4 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[#5C3D28] text-xs font-black uppercase tracking-wider">
                        <Sparkles size={15} className="text-[#B45309]" />
                        <span>
                          {isFallacyCard(activeCard.id) ? 'Dampak Pasif Selama di Tangan' : 'Efek Khusus & Mekanik Kartu'}
                        </span>
                      </div>
                      <p className="text-base text-[#3D2614] leading-relaxed font-bold whitespace-pre-line">
                        {activeCard.specialEffect && activeCard.specialEffect !== 'Tidak Ada'
                          ? activeCard.specialEffect
                          : 'Kartu ini memberikan tambahan poin pemahaman dan progres pengerjaan secara langsung tanpa syarat tambahan.'}
                      </p>
                    </div>
                  </div>

                  {/* Lore / Real-World Scientific Theory Box */}
                  {isFictionalCard(activeCard.id) ? (
                    <div className="p-4 bg-[#FEF3C7]/60 rounded-2xl border-2 border-[#FCD34D] space-y-1">
                      <div className="flex items-center gap-1.5 text-[#B45309] text-xs font-black uppercase">
                        <ShieldAlert size={15} />
                        <span>
                          {getFictionalLore(activeCard.id).role} — {getFictionalLore(activeCard.id).owner}
                        </span>
                      </div>
                      <p className="text-sm text-[#3D2614] leading-relaxed font-semibold">
                        {getFictionalLore(activeCard.id).desc}
                      </p>
                    </div>
                  ) : (
                    <div className="p-4 bg-[#E8F5E9] rounded-2xl border-2 border-[#81C784] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <span className="text-xs font-black uppercase text-[#166534] flex items-center gap-1.5">
                          <User size={14} />
                          <span>Pencetus / Tokoh Referensi:</span>
                        </span>
                        <strong className="text-base font-black text-[#3D2614] block">
                          {activeRealWorldTheory?.creator ?? 'Literatur Psikologi & Manajemen Waktu'}
                        </strong>
                      </div>

                      {onOpenRealWorld && activeRealWorldTheory && (
                        <button
                          type="button"
                          onClick={() => onOpenRealWorld(activeCard.id)}
                          className="flat-sheen w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-[#FAF6EE] font-black text-sm flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
                        >
                          <BookOpen size={16} />
                          <span>Buka Teori Sains Lengkap</span>
                          <ArrowUpRight size={16} />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
