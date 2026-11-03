// src/components/DeckViewerModal.tsx - Academic Notebook Compendium: Deck, Techniques, Rest & Events
import React, { useState } from 'react';
import { Layers, X, Zap, Sparkles, BookOpen, Coffee, Landmark, ArrowUpRight, User } from 'lucide-react';
import { ModalBackdrop } from './ModalBackdrop';
import { RealWorldDetailModal } from './RealWorldDetailModal';
import { RestCatalogView } from './RestCatalogView';
import { CampusEventCatalogView } from './CampusEventCatalogView';
import { TechniqueCatalogView } from './TechniqueCatalogView';
import { getCardAsset } from '../data/assetMap';
import eventJson from '../data/event_kampus.json';
import istirahatJson from '../data/istirahat.json';
import teknikJson from '../data/teknik.json';
import teknikRealitaJson from '../data/teknik_realita.json';
import type { TechniqueData, TechniqueId, RealWorldTechnique, RealWorldCategory, CampusEventData, RestData } from '../data/types';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';

export type TabType =
  | 'ALL'
  | 'DRAW'
  | 'HAND'
  | 'DISCARD'
  | 'EXHAUST'
  | 'CATALOG'
  | 'REST_CATALOG'
  | 'EVENT_CATALOG'
  | 'REAL_WORLD';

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
  const allCampusEvents = eventJson as unknown as CampusEventData[];
  const allRests = istirahatJson as RestData[];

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

  const getHeaderCategoryTag = () => {
    switch (activeTab) {
      case 'REST_CATALOG':
        return 'ENSIKLOPEDIA REHAT & PEMULIHAN';
      case 'EVENT_CATALOG':
        return 'KOMPENDIUM DILEMA KAMPUS';
      case 'REAL_WORLD':
        return 'STUDI LITERATUR & SAINS PSIKOLOGI';
      case 'CATALOG':
        return 'ARSIP LENGKAP KARTU TEKNIK';
      default:
        return 'DEK BELAJAR AKTIF PEMAIN';
    }
  };

  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'REST_CATALOG':
        return `Katalog Ragam Istirahat (${allRests.length} Opsi & Efek Vitalitas)`;
      case 'EVENT_CATALOG':
        return `Katalog Dilema Event Kampus (${allCampusEvents.length} Event & Pilihan A vs B)`;
      case 'REAL_WORLD':
        return `Ensiklopedia ${allRealWorld.length} Teknik Belajar (Teori & Sains Nyata)`;
      case 'CATALOG':
        return `Katalog ${allTeknik.length} Kartu Teknik (Metode Nyata & Fiksi Karakter)`;
      default:
        return `Daftar Catatan Belajar (${deck.length} Kartu Aktif)`;
    }
  };

  const showActiveDeckTabs = deck.length > 0;

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <div className="relative w-full w-[1280px] max-w-[96vw] max-h-[92vh] select-none">
        <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-7 flex flex-col gap-4 max-h-[92vh] shadow-xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-[#EADBCE] pb-4">
            <div className="flex items-center gap-3">
              <Layers size={26} className="text-[#5C3D28]" />
              <div>
                <span className="text-xs font-black text-[#8C6D53] tracking-wider uppercase">
                  {getHeaderCategoryTag()}
                </span>
                <h2 className="text-2xl font-black text-[#3D2614] mt-0.5">
                  {getHeaderTitle()}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EADBCE] border border-[#D4C3A3] text-[#3D2614] cursor-pointer transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 border-b-2 border-[#EADBCE] pb-3 overflow-x-auto">
            {/* Active Deck Tabs (Only shown if player has active run deck) */}
            {showActiveDeckTabs && (
              <>
                {[
                  { id: 'ALL' as TabType, label: `Semua Catatan (${deck.length})` },
                  { id: 'DRAW' as TabType, label: `Tumpukan Ide (${drawPile.length})` },
                  { id: 'HAND' as TabType, label: `Di Tangan (${hand.length})` },
                  { id: 'DISCARD' as TabType, label: `Sudah Dipakai (${discardPile.length})` },
                  { id: 'EXHAUST' as TabType, label: `Sekali Pakai (${exhaustPile.length})` },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSelectedCardId(null);
                    }}
                    className={`flat-sheen px-3.5 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer whitespace-nowrap border ${
                      activeTab === tab.id
                        ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                        : 'bg-[#F5EFE6] text-[#6F5643] hover:text-[#3D2614] border-[#D4C3A3]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
                <span className="text-[#D4C3A3] font-bold mx-1">|</span>
              </>
            )}

            {/* Encyclopedia & Compendium Tabs */}
            <button
              type="button"
              onClick={() => {
                setActiveTab('CATALOG');
                setSelectedCardId(null);
              }}
              className={`flat-sheen px-3.5 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer whitespace-nowrap border ${
                activeTab === 'CATALOG'
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                  : 'bg-[#F5EFE6] text-[#6F5643] hover:text-[#3D2614] border-[#D4C3A3]'
              }`}
            >
              Katalog {allTeknik.length} Teknik
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('REST_CATALOG');
                setSelectedCardId(null);
              }}
              className={`flat-sheen px-3.5 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 border ${
                activeTab === 'REST_CATALOG'
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                  : 'bg-[#F5EFE6] text-[#6F5643] hover:text-[#3D2614] border-[#D4C3A3]'
              }`}
            >
              <Coffee size={13} className={activeTab === 'REST_CATALOG' ? 'text-[#FAF6EE]' : 'text-[#B45309]'} />
              <span>Ragam Istirahat ({allRests.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab('EVENT_CATALOG');
                setSelectedCardId(null);
              }}
              className={`flat-sheen px-3.5 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 border ${
                activeTab === 'EVENT_CATALOG'
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                  : 'bg-[#F5EFE6] text-[#6F5643] hover:text-[#3D2614] border-[#D4C3A3]'
              }`}
            >
              <Landmark size={13} className={activeTab === 'EVENT_CATALOG' ? 'text-[#FAF6EE]' : 'text-[#8C6D53]'} />
              <span>Dilema Kampus ({allCampusEvents.length})</span>
            </button>

            {/* Real-World Tab */}
            {allowRealWorldCatalog && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('REAL_WORLD');
                  setSelectedCardId(null);
                }}
                className={`flat-sheen ml-auto px-4 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer whitespace-nowrap flex items-center gap-2 border-2 shadow-xs ${
                  activeTab === 'REAL_WORLD'
                    ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                    : 'bg-[#EADBCE] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#FAF6EE]'
                }`}
              >
                <BookOpen size={14} />
                <span>🔬 Teori Sains Nyata (33)</span>
              </button>
            )}
          </div>

          {/* Tab Content Display */}
          {activeTab === 'REST_CATALOG' ? (
            <RestCatalogView />
          ) : activeTab === 'EVENT_CATALOG' ? (
            <CampusEventCatalogView />
          ) : activeTab === 'CATALOG' ? (
            <TechniqueCatalogView
              onOpenRealWorld={(id) => {
                setActiveTab('REAL_WORLD');
                setSelectedRealWorldCardId(id);
              }}
            />
          ) : activeTab === 'REAL_WORLD' ? (
            /* REAL_WORLD Tab View */
            <div className="flex-1 overflow-hidden flex flex-col gap-3.5">
              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
                <span className="text-xs font-black text-[#8C6D53] uppercase tracking-wider mr-1">
                  Kategori:
                </span>
                {(['Semua', 'Manajemen Waktu', 'Metode Belajar Kognitif', 'Regulasi Diri & Psikologi', 'Strategi Eksekusi & Fokus'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`flat-sheen px-3 py-1 rounded-lg text-xs font-black tracking-wide transition-colors cursor-pointer whitespace-nowrap border ${
                      selectedCategory === cat
                        ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                        : 'bg-[#FAF6EE] text-[#6F5643] border-[#D4C3A3] hover:border-[#8C6D53] hover:text-[#3D2614]'
                    }`}
                  >
                    {cat} {cat === 'Semua' ? `(${allRealWorld.length})` : ''}
                  </button>
                ))}
              </div>

              {/* Real World Cards Grid */}
              <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 max-h-[62vh]">
                {filteredRealWorld.map((item) => {
                  const cardImg = getCardAsset(item.id);

                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedRealWorldCardId(item.id)}
                      className="group bg-[#FAF6EE] border-2 border-[#D4C3A3] hover:border-[#8C6D53] rounded-2xl p-3 flex flex-col justify-between transition-colors cursor-pointer shadow-xs hover:bg-[#F5EFE6]"
                    >
                      <div>
                        <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2 shadow-xs bg-[#EADBCE] relative border border-[#D4C3A3]">
                          <img
                            src={cardImg}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                          <span className="absolute top-1.5 left-1.5 text-[10px] font-black px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE]">
                            {item.id}
                          </span>
                        </div>

                        <h4 className="font-black text-[#3D2614] text-sm line-clamp-1 group-hover:text-[#5C3D28] transition-colors">
                          {item.name}
                        </h4>

                        <div className="flex items-center gap-1 text-[11px] text-[#6F5643] font-semibold mt-0.5 truncate">
                          <User size={12} className="text-[#8C6D53] shrink-0" />
                          <span className="truncate">{item.creator}</span>
                        </div>
                      </div>

                      <div className="mt-2 pt-2 border-t border-[#EADBCE] flex items-center justify-between text-[11px] text-[#5C3D28] font-black">
                        <span className="truncate max-w-[120px]">{item.category}</span>
                        <ArrowUpRight size={14} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Active Run Player Deck View */
            <div className="flex-1 overflow-hidden flex gap-6">
              {/* Cards Grid */}
              <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-4 gap-4 max-h-[64vh]">
                {currentCards.length === 0 ? (
                  <div className="col-span-4 p-12 text-center text-sm text-[#8C6D53] bg-[#F5EFE6] rounded-2xl border border-[#D4C3A3]">
                    Belum ada kartu di bagian ini.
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
                        className={`border-2 rounded-2xl p-3 flex flex-col justify-between transition-colors cursor-pointer shadow-xs ${
                          isSelected
                            ? 'border-[#8C6D53] bg-[#EADBCE]'
                            : 'border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2 shadow-xs bg-[#EADBCE] border border-[#D4C3A3]">
                          <img
                            src={cardImg}
                            alt={card.name}
                            className="w-full h-full object-contain"
                          />
                        </div>

                        <h4 className="font-black text-[#3D2614] text-sm truncate">
                          {card.name}
                        </h4>
                        <div className="flex justify-between items-center text-xs font-black mt-1">
                          <span className="flex items-center gap-1 text-[#1D4ED8]">
                            <Zap size={13} /> {card.energy} Energi
                          </span>
                          <span className={`text-[10px] font-black px-1.5 py-0.5 rounded border ${getCardTierBadgeStyle(getCardTier(card.rarity))}`}>
                            {getCardTier(card.rarity)}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Sidebar Detail Card Info (When Selected or Default) */}
              {activeDetailCard && (
                <div className="w-88 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col justify-between overflow-y-auto max-h-[64vh] shadow-xs">
                  <div className="space-y-3">
                    <div className="w-40 aspect-[3/4] mx-auto rounded-xl overflow-hidden shadow-xs border-2 border-[#D4C3A3]">
                      <img
                        src={getCardAsset(activeDetailCard.id)}
                        alt={activeDetailCard.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="text-center">
                      <span className="text-[10px] font-black text-[#8C6D53] uppercase tracking-wider block">
                        {activeDetailCard.id} · {activeDetailCard.timeRequirement}
                      </span>
                      <h3 className="font-black text-lg text-[#3D2614] mt-0.5">
                        {activeDetailCard.name}
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-black p-2.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3]">
                      <span className="text-[#1D4ED8]">⚡ Energi: {activeDetailCard.energy}</span>
                      <span className="text-[#B45309]">★ {getCardTier(activeDetailCard.rarity)}</span>
                      <span className="text-[#D97706]">📈 Progres: +{activeDetailCard.progress}</span>
                      <span className="text-[#2D6A4F]">📖 Paham: +{activeDetailCard.understanding}</span>
                    </div>

                    {activeDetailCard.specialEffect && activeDetailCard.specialEffect !== 'Tidak Ada' ? (
                      <div className="p-3 bg-[#EFE6D8] border border-[#C5B294] rounded-xl shadow-xs">
                        <div className="flex items-center gap-1.5 text-[#5C3D28] text-xs font-black uppercase mb-1">
                          <Sparkles size={14} className="text-[#B45309]" />
                          <span>Efek Khusus Kartu</span>
                        </div>
                        <p className="text-xs text-[#3D2614] leading-relaxed font-semibold whitespace-pre-line">
                          {activeDetailCard.specialEffect}
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-[#6F5643] italic bg-[#FAF6EE] p-3 rounded-xl border border-[#D4C3A3]">
                        Tidak ada efek khusus tambahan pada kartu ini.
                      </p>
                    )}
                  </div>

                  <div className="pt-2 text-center text-xs text-[#8C6D53] border-t-2 border-[#EADBCE] mt-3 font-semibold">
                    Klik kartu lain di grid untuk membaca efek lengkapnya.
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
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
