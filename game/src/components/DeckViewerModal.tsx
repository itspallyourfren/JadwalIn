// src/components/DeckViewerModal.tsx - Grimoire / Deck Collection & 35 Technique Catalog Modal
import React, { useState } from 'react';
import { Layers, X, Zap, Sparkles } from 'lucide-react';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { getCardAsset } from '../data/assetMap';
import teknikJson from '../data/teknik.json';
import type { TechniqueData, TechniqueId } from '../data/types';

interface DeckViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  deck: TechniqueId[];
  drawPile: TechniqueId[];
  hand: TechniqueId[];
  discardPile: TechniqueId[];
  exhaustPile: TechniqueId[];
  initialTab?: TabType;
}

export type TabType = 'ALL' | 'DRAW' | 'HAND' | 'DISCARD' | 'EXHAUST' | 'CATALOG';

export const DeckViewerModal: React.FC<DeckViewerModalProps> = ({
  isOpen,
  onClose,
  deck,
  drawPile,
  hand,
  discardPile,
  exhaustPile,
  initialTab = 'ALL',
}) => {
  const [activeTab, setActiveTab] = useState<TabType>(initialTab);
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId | null>(null);

  if (!isOpen) return null;

  const allTeknik = teknikJson as TechniqueData[];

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

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <div className="relative w-full w-[1240px] max-w-[95vw] max-h-[90vh] select-none">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full shadow-2xl"
          innerClassName="p-7 flex flex-col gap-4 max-h-[90vh]"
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
                  {activeTab === 'CATALOG'
                    ? 'Katalog 35 Teknik Belajar (Ensiklopedia)'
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
          <div className="flex gap-2.5 border-b border-[var(--color-glass-edge-soft)] pb-3 overflow-x-auto">
            {[
              { id: 'ALL' as TabType, label: `Semua Dek (${deck.length})` },
              { id: 'DRAW' as TabType, label: `Draw Pile (${drawPile.length})` },
              { id: 'HAND' as TabType, label: `Tangan (${hand.length})` },
              { id: 'DISCARD' as TabType, label: `Discard (${discardPile.length})` },
              { id: 'EXHAUST' as TabType, label: `Exhaust (${exhaustPile.length})` },
              { id: 'CATALOG' as TabType, label: 'Katalog 35 Teknik (Ensiklopedia)' },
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
                      ? 'bg-[var(--color-accent-amber)] text-[var(--color-blue-abyss)] font-black shadow-md'
                      : 'bg-[var(--color-blue-sky)]/20 text-[var(--color-blue-sky)] border border-[var(--color-blue-sky)]/40 font-black'
                    : 'bg-white/5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Body Content */}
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
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
