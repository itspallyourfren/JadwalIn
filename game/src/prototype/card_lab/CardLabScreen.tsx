// src/prototype/card_lab/CardLabScreen.tsx - Interactive Visual Card Lab & Live Stat Tweaker
import React, { useState } from 'react';
import { ArrowLeft, Sliders, Eye, Layers, Sparkles, RefreshCw } from 'lucide-react';
import type { TechniqueData, TechniqueId } from '../../data/types';
import teknikJson from '../../data/teknik.json';
import { getCardTier, CHARACTER_EXCLUSIVE_TECHNIQUE_IDS } from '../../engine/deck';
import { ProceduralCard } from './ProceduralCard';
import { HybridCanvaCard } from './HybridCanvaCard';
import { AnimeCardView } from '../../components/AnimeCardView';

interface CardLabScreenProps {
  onBack: () => void;
}

type TierFilter = 'ALL' | 'Biasa' | 'Langka' | 'Epik' | 'Paripurna';
type ViewMode = 'HYBRID' | 'SIDE_BY_SIDE' | 'ALL_THREE';

export const CardLabScreen: React.FC<CardLabScreenProps> = ({ onBack }) => {
  const cards = teknikJson as TechniqueData[];
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId>('TEK_01');
  const [tierFilter, setTierFilter] = useState<TierFilter>('ALL');
  const [viewMode, setViewMode] = useState<ViewMode>('SIDE_BY_SIDE');
  const [cardWidth, setCardWidth] = useState<number>(300);

  // Live stat tweaking state for testing
  const selectedCard = cards.find((c) => c.id === selectedCardId) || cards[0];
  const [tweakedEnergy, setTweakedEnergy] = useState<number>(selectedCard.energy);
  const [tweakedProgress, setTweakedProgress] = useState<number>(selectedCard.progress);
  const [tweakedUnderstanding, setTweakedUnderstanding] = useState<number>(selectedCard.understanding);
  const [tweakedJoy, setTweakedJoy] = useState<number>(selectedCard.joy);
  const [tweakedStress, setTweakedStress] = useState<number>(selectedCard.stress);
  const [tweakedTime, setTweakedTime] = useState<string>(selectedCard.timeRequirement);

  // Sync tweaking when card selection changes
  const handleSelectCard = (card: TechniqueData) => {
    setSelectedCardId(card.id as TechniqueId);
    setTweakedEnergy(card.energy);
    setTweakedProgress(card.progress);
    setTweakedUnderstanding(card.understanding);
    setTweakedJoy(card.joy);
    setTweakedStress(card.stress);
    setTweakedTime(card.timeRequirement);
  };

  const handleResetTweaking = () => {
    setTweakedEnergy(selectedCard.energy);
    setTweakedProgress(selectedCard.progress);
    setTweakedUnderstanding(selectedCard.understanding);
    setTweakedJoy(selectedCard.joy);
    setTweakedStress(selectedCard.stress);
    setTweakedTime(selectedCard.timeRequirement);
  };

  // Filter cards
  const filteredCards = cards.filter((c) => {
    const isExclusive = (CHARACTER_EXCLUSIVE_TECHNIQUE_IDS as readonly string[]).includes(c.id);
    if (tierFilter === 'Paripurna') return isExclusive;
    if (tierFilter === 'ALL') return true;
    if (isExclusive) return false;
    return getCardTier(c.rarity) === tierFilter;
  });

  return (
    <div className="w-full h-full bg-[#18181B] text-stone-100 flex flex-col overflow-hidden font-sans select-none">
      {/* Top Header Bar */}
      <header className="h-16 px-6 bg-[#27272A] border-b border-stone-700 flex items-center justify-between shrink-0 z-30">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-600 font-bold text-xs transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            <span>Kembali ke Menu</span>
          </button>
          <div>
            <h1 className="text-base font-black text-amber-400 flex items-center gap-2">
              <Sparkles size={18} />
              <span>LAB VISUAL KARTU · UJI SISTEM KODE MURNI</span>
            </h1>
            <p className="text-[11px] text-stone-400">
              Pemisahan Frame & Teks Otomatis dari JSON vs Gambar Mentah Canva
            </p>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-2 bg-stone-900 p-1 rounded-xl border border-stone-700">
          <button
            onClick={() => setViewMode('SIDE_BY_SIDE')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'SIDE_BY_SIDE'
                ? 'bg-amber-500 text-stone-950 shadow'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            Bandingkan: Hybrid Canva vs Raw Canva
          </button>
          <button
            onClick={() => setViewMode('HYBRID')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'HYBRID'
                ? 'bg-amber-500 text-stone-950 shadow'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            Hanya Hybrid Canva
          </button>
          <button
            onClick={() => setViewMode('ALL_THREE')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              viewMode === 'ALL_THREE'
                ? 'bg-amber-500 text-stone-950 shadow'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            Bandingkan 3 Versi
          </button>
        </div>
      </header>

      {/* Main Content Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel: Live Tweaker & Inspector */}
        <aside className="w-[440px] bg-[#202024] border-r border-stone-800 p-5 flex flex-col justify-between overflow-y-auto shrink-0">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-stone-700 mb-4">
              <span className="text-sm font-black text-amber-400 flex items-center gap-2">
                <Sliders size={16} />
                <span>SIMULATOR LIVE TWEAKING</span>
              </span>
              <button
                onClick={handleResetTweaking}
                className="text-[11px] font-bold text-stone-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
                title="Reset nilai ke data asli sheet"
              >
                <RefreshCw size={12} />
                <span>Reset</span>
              </button>
            </div>

            <p className="text-xs text-stone-400 mb-4 leading-relaxed">
              Ubah angka di bawah untuk melihat bagaimana sistem kode langsung merender perubahan angka stat secara seketika tanpa perlu edit Canva:
            </p>

            {/* Slider Controls */}
            <div className="space-y-3.5">
              {/* Energy */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#5170FF]">Biaya Energi</span>
                  <span className="text-white font-black">{tweakedEnergy}</span>
                </div>
                <input
                  type="range"
                  min="-6"
                  max="0"
                  step="1"
                  value={tweakedEnergy}
                  onChange={(e) => setTweakedEnergy(Number(e.target.value))}
                  className="w-full accent-[#5170FF] cursor-pointer"
                />
              </div>

              {/* Progress */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#FF73FE]">Kemajuan Tugas (Progress)</span>
                  <span className="text-white font-black">+{tweakedProgress}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="1"
                  value={tweakedProgress}
                  onChange={(e) => setTweakedProgress(Number(e.target.value))}
                  className="w-full accent-[#FF73FE] cursor-pointer"
                />
              </div>

              {/* Understanding */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#FF976A]">Poin Pemahaman</span>
                  <span className="text-white font-black">+{tweakedUnderstanding}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="1"
                  value={tweakedUnderstanding}
                  onChange={(e) => setTweakedUnderstanding(Number(e.target.value))}
                  className="w-full accent-[#FF976A] cursor-pointer"
                />
              </div>

              {/* Joy */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#F0E714]">Joy</span>
                  <span className="text-white font-black">{tweakedJoy >= 0 ? `+${tweakedJoy}` : tweakedJoy}</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="5"
                  step="1"
                  value={tweakedJoy}
                  onChange={(e) => setTweakedJoy(Number(e.target.value))}
                  className="w-full accent-[#F0E714] cursor-pointer"
                />
              </div>

              {/* Stress */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-[#FF3600]">Stres</span>
                  <span className="text-white font-black">{tweakedStress >= 0 ? `+${tweakedStress}` : tweakedStress}</span>
                </div>
                <input
                  type="range"
                  min="-4"
                  max="6"
                  step="1"
                  value={tweakedStress}
                  onChange={(e) => setTweakedStress(Number(e.target.value))}
                  className="w-full accent-[#FF3600] cursor-pointer"
                />
              </div>

              {/* Time Requirement */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <span className="text-xs font-bold text-stone-300 block mb-1.5">Syarat Babak</span>
                <div className="grid grid-cols-5 gap-1 text-[10px] font-bold">
                  {['Bebas', 'Pagi', 'Siang', 'Sore', 'Malam'].map((phase) => (
                    <button
                      key={phase}
                      onClick={() => setTweakedTime(phase)}
                      className={`py-1 rounded border transition-colors cursor-pointer ${
                        tweakedTime === phase
                          ? 'bg-amber-500 text-stone-950 border-amber-400 font-black'
                          : 'bg-stone-800 text-stone-400 border-stone-700 hover:text-white'
                      }`}
                    >
                      {phase}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Width Test Slider */}
              <div className="bg-stone-900/80 p-2.5 rounded-xl border border-stone-800">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-stone-300">Uji Skala Dimensi (Lebar Kartu)</span>
                  <span className="text-amber-400 font-black">{cardWidth}px</span>
                </div>
                <input
                  type="range"
                  min="220"
                  max="380"
                  step="10"
                  value={cardWidth}
                  onChange={(e) => setCardWidth(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-stone-500 mt-1">
                  <span>220px (Tangan)</span>
                  <span>300px (Default)</span>
                  <span>380px (Inspektor)</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-stone-800 text-[11px] text-stone-500 leading-tight">
            * Seluruh angka & nama kartu diambil otomatis dari file data kanonik <code>teknik.json</code>.
          </div>
        </aside>

        {/* Center: Hero Card View (Side-by-side or Single) */}
        <main className="flex-1 bg-[#141417] p-6 flex flex-col justify-between overflow-hidden">
          {/* Card Comparison Stage */}
          <div className="flex-1 flex items-center justify-center gap-8 overflow-y-auto">
            {/* 1. Hybrid Canva Card (RECOMMENDED: Original Canva Art + Live Dynamic Code Sockets) */}
            {(viewMode === 'SIDE_BY_SIDE' || viewMode === 'HYBRID' || viewMode === 'ALL_THREE') && (
              <div className="flex flex-col items-center">
                <div className="mb-2 text-center">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5">
                    <Sparkles size={13} />
                    Sistem Hybrid: Art Canva Asli + Angka Dinamis
                  </span>
                  <p className="text-[11px] text-stone-400 mt-1">
                    Visual Canva 100% utuh (washi tape, mistar, roset) · Angka live dari kode!
                  </p>
                </div>
                <HybridCanvaCard
                  card={selectedCard}
                  width={cardWidth}
                  isPlayable={true}
                  tweakedStats={{
                    energy: tweakedEnergy,
                    progress: tweakedProgress,
                    understanding: tweakedUnderstanding,
                    joy: tweakedJoy,
                    stress: tweakedStress,
                  }}
                />
              </div>
            )}

            {/* 2. Raw Canva Card (OLD: Hardcoded Baked Image) */}
            {(viewMode === 'SIDE_BY_SIDE' || viewMode === 'ALL_THREE') && (
              <div className="flex flex-col items-center">
                <div className="mb-2 text-center">
                  <span className="px-3 py-1 rounded-full bg-stone-700 text-stone-300 border border-stone-600 text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5">
                    <Layers size={13} />
                    Sistem Lama: Raw Image Canva
                  </span>
                  <p className="text-[11px] text-stone-400 mt-1">
                    Angka mati di dalam pixel bitmap (tidak bereaksi terhadap slider)
                  </p>
                </div>
                <div className="rounded-xl overflow-hidden shadow-2xl border-2 border-stone-700">
                  <AnimeCardView
                    card={selectedCard}
                    width={cardWidth}
                    isPlayable={true}
                    isPlayed={false}
                    isHovered={false}
                  />
                </div>
              </div>
            )}

            {/* 3. Pure Procedural Card (HTML / CSS Boxes) */}
            {viewMode === 'ALL_THREE' && (
              <div className="flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity">
                <div className="mb-2 text-center">
                  <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-xs font-black uppercase tracking-wider inline-flex items-center gap-1.5">
                    Full Code (Div Boxes)
                  </span>
                  <p className="text-[11px] text-stone-400 mt-1">
                    Terlalu kaku & kehilangan jiwa anime notebook
                  </p>
                </div>
                <ProceduralCard
                  card={selectedCard}
                  width={cardWidth}
                  tweakedStats={{
                    energy: tweakedEnergy,
                    progress: tweakedProgress,
                    understanding: tweakedUnderstanding,
                    joy: tweakedJoy,
                    stress: tweakedStress,
                    timeRequirement: tweakedTime,
                  }}
                />
              </div>
            )}
          </div>

          {/* Bottom Roster Selector Bar */}
          <div className="h-44 bg-[#1E1E22] rounded-2xl border border-stone-800 p-3 flex flex-col justify-between shrink-0 mt-4">
            {/* Filter Tabs */}
            <div className="flex items-center justify-between pb-2 border-b border-stone-800">
              <span className="text-xs font-black text-stone-300 flex items-center gap-1.5">
                <Eye size={14} className="text-amber-400" />
                <span>PILIH KARTU DARI KATALOG ({filteredCards.length})</span>
              </span>

              <div className="flex items-center gap-1 text-xs">
                {(['ALL', 'Biasa', 'Langka', 'Epik', 'Paripurna'] as TierFilter[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setTierFilter(tab)}
                    className={`px-2.5 py-0.5 rounded-md font-bold transition-colors cursor-pointer ${
                      tierFilter === tab
                        ? 'bg-amber-500 text-stone-950 font-black'
                        : 'text-stone-400 hover:text-white bg-stone-800'
                    }`}
                  >
                    {tab === 'Paripurna' ? 'Eksklusif' : tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Horizontal Scroll Card List */}
            <div className="flex items-center gap-3 overflow-x-auto py-2 px-1">
              {filteredCards.map((c) => {
                const isSelected = c.id === selectedCardId;
                const isExclusive = (CHARACTER_EXCLUSIVE_TECHNIQUE_IDS as readonly string[]).includes(c.id);
                return (
                  <button
                    key={c.id}
                    onClick={() => handleSelectCard(c)}
                    className={`h-24 min-w-[120px] rounded-xl p-2 border-2 text-left flex flex-col justify-between transition-all cursor-pointer shrink-0 ${
                      isSelected
                        ? 'border-amber-400 bg-amber-950/40 ring-2 ring-amber-400/30 -translate-y-1'
                        : isExclusive
                        ? 'border-amber-600/70 bg-stone-900 hover:border-amber-400'
                        : 'border-stone-700 bg-stone-900/80 hover:border-stone-500'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-black block text-stone-400">
                        {c.id}
                      </span>
                      <span className="text-xs font-black text-white truncate block">
                        {c.name}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-bold">
                      <span className="text-[#5170FF] font-black">{c.energy} En</span>
                      <span
                        className={`px-1 rounded text-[9px] font-bold ${
                          isExclusive
                            ? 'bg-amber-500 text-stone-950'
                            : 'bg-stone-800 text-stone-300'
                        }`}
                      >
                        {isExclusive ? 'Eksklusif' : getCardTier(c.rarity)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
