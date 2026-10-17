// src/components/DeckViewerModal.tsx - Grimoire / Deck Collection & 35 Technique Catalog Modal
import React, { useState } from 'react';
import { Layers, X, Zap, Sparkles, BookOpen, User, ArrowUpRight } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { RealWorldDetailModal } from './RealWorldDetailModal';
import { getCardAsset } from '../data/assetMap';
import teknikJson from '../data/teknik.json';
import teknikRealitaJson from '../data/teknik_realita.json';
import type { TechniqueData, TechniqueId, RealWorldTechnique, RealWorldCategory } from '../data/types';

interface DeckViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  deck: TechniqueId[];
  drawPile: TechniqueId[];
  hand: TechniqueId[];
  discardPile: TechniqueId[];
  exhaustPile: TechniqueId[];
  initialTab?: TabType;
  allowRealWorldCatalog?: boolean;
}

export type TabType = 'ALL' | 'DRAW' | 'HAND' | 'DISCARD' | 'EXHAUST' | 'CATALOG' | 'REAL_WORLD';

export const DeckViewerModal: React.FC<DeckViewerModalProps> = ({
  isOpen,
  onClose,
  deck,
  drawPile,
  hand,
  discardPile,
  exhaustPile,
  initialTab = 'ALL',
  allowRealWorldCatalog = false,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<RealWorldCategory | 'Semua'>('Semua');
  const [selectedRealWorldCardId, setSelectedRealWorldCardId] = useState<TechniqueId | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setSelectedCardId(null);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  const allTeknik = teknikJson as TechniqueData[];
  const allRealWorld = teknikRealitaJson as RealWorldTechnique[];

  const filteredRealWorld = selectedCategory === 'Semua'
    ? allRealWorld
    : allRealWorld.filter((t) => t.category === selectedCategory);

  const currentRealWorldIndex = selectedRealWorldCardId
    ? filteredRealWorld.findIndex((t) => t.id === selectedRealWorldCardId)
    : -1;

  const handleNextRealWorld = () => {
    if (filteredRealWorld.length === 0) return;
    const nextIdx = (currentRealWorldIndex + 1) % filteredRealWorld.length;
    setSelectedRealWorldCardId(filteredRealWorld[nextIdx].id);
  };

  const handlePrevRealWorld = () => {
    if (filteredRealWorld.length === 0) return;
    const prevIdx = (currentRealWorldIndex - 1 + filteredRealWorld.length) % filteredRealWorld.length;
    setSelectedRealWorldCardId(filteredRealWorld[prevIdx].id);
  };

  const getCardList = (): TechniqueId[] => {
    switch (activeTab) {
      case 'DRAW':
        return drawPile;
      case 'HAND':
        return hand;
      case 'DISCARD':
        return discardPile;
      case 'EXHAUST':
        return exhaustPile;
      case 'CATALOG':
        return allTeknik.map((t) => t.id);
      default:
        return deck;
    }
  };

  const currentCards = getCardList();
  const activeDetailCard = selectedCardId
    ? allTeknik.find((t) => t.id === selectedCardId)
    : null;

  const realWorldSelectedCard = selectedRealWorldCardId
    ? allRealWorld.find((t) => t.id === selectedRealWorldCardId) ?? null
    : null;

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <div className="relative w-full w-[1280px] max-w-[96vw] max-h-[92vh] select-none">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full shadow-2xl"
          innerClassName="p-7 flex flex-col gap-4 max-h-[92vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3">
              <Layers size={26} className="text-[var(--color-blue-sky)]" />
              <div>
                <span className="text-xs font-black text-[var(--color-blue-sky)] tracking-wider uppercase">
                  GRIMOIRE TEKNIK BELAJAR
                </span>
                <h2 className="text-2xl font-black text-[var(--color-ink)] mt-0.5">
                  {activeTab === 'REAL_WORLD'
                    ? 'Ensiklopedia 33 Teknik Belajar (Teori & Sains Nyata)'
                    : activeTab === 'CATALOG'
                    ? 'Katalog 35 Teknik Belajar (Efek Gameplay)'
                    : `Koleksi Kartu Run (${deck.length} Kartu Aktif)`}
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2.5 border-b border-[var(--color-glass-edge-soft)] pb-3 overflow-x-auto">
            {[
              { id: 'ALL' as TabType, label: `Semua Dek (${deck.length})` },
              { id: 'DRAW' as TabType, label: `Draw Pile (${drawPile.length})` },
              { id: 'HAND' as TabType, label: `Tangan (${hand.length})` },
              { id: 'DISCARD' as TabType, label: `Discard (${discardPile.length})` },
              { id: 'EXHAUST' as TabType, label: `Exhaust (${exhaustPile.length})` },
              { id: 'CATALOG' as TabType, label: 'Katalog 35 Teknik (Game)' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedCardId(null);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? tab.id === 'CATALOG'
                      ? 'bg-[var(--color-blue-sky)] text-[var(--color-blue-abyss)] font-black shadow-md'
                      : 'bg-[var(--color-blue-sky)]/20 text-[var(--color-blue-sky)] border border-[var(--color-blue-sky)]/40 font-black'
                    : 'bg-white/5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}

            {/* Noticeable Real-World Tab (Only accessible when allowed, e.g. from Main Menu) */}
            {allowRealWorldCatalog && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('REAL_WORLD');
                  setSelectedCardId(null);
                }}
                className={`ml-auto px-5 py-2 rounded-xl text-sm font-black transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border shadow-lg ${
                  activeTab === 'REAL_WORLD'
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-[var(--color-blue-abyss)] border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] scale-[1.02]'
                    : 'bg-amber-400/15 text-amber-300 border-amber-400/40 hover:bg-amber-400/25 hover:border-amber-300'
                }`}
              >
                <BookOpen size={16} />
                <span>🔬 Teori Dunia Nyata (33)</span>
              </button>
            )}
          </div>

          {/* Mode 1: REAL_WORLD Tab (Full-Width Gallery with Central Popup) */}
          {activeTab === 'REAL_WORLD' ? (
            <div className="flex-1 overflow-hidden flex flex-col gap-3.5">
              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
                <span className="text-xs font-black text-amber-300 uppercase tracking-wider mr-1">
                  Kategori:
                </span>
                {(['Semua', 'Manajemen Waktu', 'Metode Belajar Kognitif', 'Regulasi Diri & Psikologi', 'Strategi Eksekusi & Fokus'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-black tracking-wide transition-all cursor-pointer whitespace-nowrap border ${
                      selectedCategory === cat
                        ? 'bg-amber-400 text-[var(--color-blue-abyss)] border-amber-300 shadow-md'
                        : 'bg-white/5 text-slate-300 border-white/10 hover:border-amber-400/40 hover:text-white'
                    }`}
                  >
                    {cat} {cat === 'Semua' ? `(${allRealWorld.length})` : ''}
                  </button>
                ))}
              </div>

              {/* Real World Cards Grid (Full-Width Gallery) */}
              <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 max-h-[62vh]">
                {filteredRealWorld.map((item) => {
                  const cardImg = getCardAsset(item.id);

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedRealWorldCardId(item.id)}
                      className="group bg-white/5 border border-white/10 hover:border-amber-400/60 rounded-2xl p-3 flex flex-col justify-between transition-all cursor-pointer hover:scale-[1.03] hover:bg-amber-400/10 hover:shadow-xl"
                    >
                      <div>
                        <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2 shadow-md bg-black/40 relative">
                          <img
                            src={cardImg}
                            alt={item.name}
                            className="w-full h-full object-contain filter group-hover:brightness-110 transition-all"
                          />
                          <span className="absolute top-1.5 left-1.5 text-[10px] font-black px-1.5 py-0.5 rounded bg-black/70 text-cyan-300 border border-white/10">
                            {item.id}
                          </span>
                        </div>

                        <h4 className="font-black text-white text-sm line-clamp-1 group-hover:text-amber-300 transition-colors">
                          {item.name}
                        </h4>

                        <div className="flex items-center gap-1 text-[11px] text-[var(--color-ink-muted)] font-medium mt-0.5 truncate">
                          <User size={12} className="text-amber-300 shrink-0" />
                          <span className="truncate">{item.creator}</span>
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-amber-300 font-black">
                        <span className="truncate max-w-[120px]">{item.category}</span>
                        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Mode 2: In-Game / Regular Deck & Game Catalog View */
            <div className="flex-1 overflow-hidden flex gap-6">
              {/* Cards Grid */}
              <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-4 gap-4 max-h-[64vh]">
                {currentCards.length === 0 ? (
                  <div className="col-span-4 p-12 text-center text-sm text-[var(--color-ink-muted)] bg-white/5 rounded-2xl border border-white/10">
                    Tidak ada kartu di kategori ini.
                  </div>
                ) : (
                  currentCards.map((cardId, index) => {
                    const card = allTeknik.find((t) => t.id === cardId);
                    if (!card) return null;
                    const cardImg = getCardAsset(card.id);
                    const isSelected = selectedCardId === card.id;

                    return (
                      <div
                        key={`${cardId}-${index}`}
                        onClick={() => setSelectedCardId(card.id)}
                        className={`bg-white/5 border rounded-2xl p-3 flex flex-col justify-between transition-all cursor-pointer hover:scale-[1.02] ${
                          isSelected
                            ? 'border-[var(--color-accent-amber)] bg-amber-400/15 shadow-xl'
                            : 'border-white/10 hover:border-[var(--color-blue-sky)]/50'
                        }`}
                      >
                        <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2.5 shadow-md bg-black/30">
                          <img
                            src={cardImg}
                            alt={card.name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <h4 className="font-black text-[var(--color-ink)] text-sm truncate">
                          {card.name}
                        </h4>
                        <div className="flex justify-between text-xs text-[var(--color-ink-muted)] font-black mt-1">
                          <span className="flex items-center gap-1 text-sky-300">
                            <Zap size={13} /> {card.energy} Energi
                          </span>
                          <span className="text-[var(--color-accent-amber)]">{card.rarity}</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Sidebar Detail Card Info (When Selected or Default) */}
              {activeDetailCard && (
                <div className="w-88 bg-black/40 border border-white/15 rounded-2xl p-5 flex flex-col justify-between overflow-y-auto max-h-[64vh]">
                  <div className="space-y-3.5">
                    <div className="w-44 aspect-[3/4] mx-auto rounded-xl overflow-hidden shadow-2xl border-2 border-white/20">
                      <img
                        src={getCardAsset(activeDetailCard.id)}
                        alt={activeDetailCard.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="text-center">
                      <span className="text-xs font-black text-[var(--color-blue-sky)] uppercase tracking-wider block">
                        {activeDetailCard.id} · {activeDetailCard.timeRequirement}
                      </span>
                      <h3 className="font-black text-xl text-white mt-1">
                        {activeDetailCard.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-black p-3 bg-white/5 rounded-xl border border-white/10">
                      <span className="text-sky-300">⚡ Energi: {activeDetailCard.energy}</span>
                      <span className="text-amber-300">★ {activeDetailCard.rarity}</span>
                      <span className="text-emerald-300">📈 Progres: +{activeDetailCard.progress}</span>
                      <span className="text-indigo-300">📖 Paham: +{activeDetailCard.understanding}</span>
                    </div>

                    {activeDetailCard.specialEffect && activeDetailCard.specialEffect !== 'Tidak Ada' && (
                      <div className="p-3 bg-amber-400/10 border border-amber-400/30 rounded-xl">
                        <div className="flex items-center gap-1.5 text-amber-300 text-xs font-black uppercase mb-1">
                          <Sparkles size={14} />
                          <span>Efek Khusus</span>
                        </div>
                        <p className="text-xs text-amber-100/90 leading-relaxed font-medium">
                          {activeDetailCard.specialEffect}
                        </p>
                      </div>
                    )}

                    <p className="text-xs text-slate-200 leading-relaxed italic bg-white/5 p-3 rounded-xl border border-white/5 font-medium">
                      "{activeDetailCard.description}"
                    </p>
                  </div>

                  <div className="pt-2.5 text-center text-xs text-slate-400 border-t border-white/10 mt-3 font-medium">
                    Klik kartu lain di grid untuk membaca efek lengkapnya.
                  </div>
                </div>
              )}
            </div>
          )}
        </GlassPanel>
      </div>

      {/* Pop-up Detail Modal Terpusat untuk Teori Sains & Realita */}
      <RealWorldDetailModal
        isOpen={Boolean(realWorldSelectedCard)}
        onClose={() => setSelectedRealWorldCardId(null)}
        technique={realWorldSelectedCard}
        onNext={handleNextRealWorld}
        onPrev={handlePrevRealWorld}
        currentIndex={currentRealWorldIndex}
        totalCount={filteredRealWorld.length}
      />
    </ModalBackdrop>
  );
};
