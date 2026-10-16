// src/components/DeckViewerModal.tsx - Grimoire / Deck Collection Viewer Modal with GlassPanel
import React, { useState } from 'react';
import { Layers, X } from 'lucide-react';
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
}

type TabType = 'ALL' | 'DRAW' | 'HAND' | 'DISCARD' | 'EXHAUST';

export const DeckViewerModal: React.FC<DeckViewerModalProps> = ({
  isOpen,
  onClose,
  deck,
  drawPile,
  hand,
  discardPile,
  exhaustPile,
}) => {
  const [activeTab, setActiveTab] = useState<TabType>('ALL');

  if (!isOpen) return null;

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
  const allTeknik = teknikJson as TechniqueData[];

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <div className="relative w-full max-w-4xl max-h-[85vh]">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full"
          innerClassName="p-6 flex flex-col gap-4 max-h-[85vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-3">
            <div className="flex items-center gap-2.5">
              <Layers size={18} className="text-[var(--color-blue-sky)]" />
              <div>
                <span className="text-[11px] font-bold text-[var(--color-blue-sky)] tracking-wider uppercase">
                  GRIMOIRE TEKNIK BELAJAR
                </span>
                <h2 className="text-xl font-black text-[var(--color-ink)]">
                  Koleksi Kartu Teknik ({deck.length} Kartu)
                </h2>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex gap-2 border-b border-[var(--color-glass-edge-soft)] pb-2 overflow-x-auto">
            {[
              { id: 'ALL' as TabType, label: `Semua (${deck.length})` },
              { id: 'DRAW' as TabType, label: `Draw Pile (${drawPile.length})` },
              { id: 'HAND' as TabType, label: `Tangan (${hand.length})` },
              { id: 'DISCARD' as TabType, label: `Discard (${discardPile.length})` },
              { id: 'EXHAUST' as TabType, label: `Exhaust (${exhaustPile.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[var(--color-blue-sky)]/20 text-[var(--color-blue-sky)] border border-[var(--color-blue-sky)]/40 font-black'
                    : 'bg-white/5 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="flex-1 overflow-y-auto pr-1 grid grid-cols-4 gap-4">
            {currentCards.length === 0 ? (
              <div className="col-span-4 p-12 text-center text-xs text-[var(--color-ink-muted)] bg-white/5 rounded-xl border border-white/10">
                Tidak ada kartu di kategori ini.
              </div>
            ) : (
              currentCards.map((cardId, index) => {
                const card = allTeknik.find((t) => t.id === cardId);
                if (!card) return null;
                const cardImg = getCardAsset(card.id);

                return (
                  <div
                    key={`${cardId}-${index}`}
                    className="bg-white/5 border border-white/10 hover:border-[var(--color-blue-sky)]/50 rounded-xl p-2.5 flex flex-col justify-between transition-all"
                  >
                    <div className="w-full aspect-[3/4] rounded-lg overflow-hidden mb-2 shadow-md">
                      <img
                        src={cardImg}
                        alt={card.name}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <h4 className="font-black text-[var(--color-ink)] text-xs truncate">
                      {card.name}
                    </h4>
                    <div className="flex justify-between text-[11px] text-[var(--color-ink-muted)] font-bold mt-0.5">
                      <span>⚡{card.energy}</span>
                      <span className="text-[var(--color-accent-amber)]">{card.rarity}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </GlassPanel>
      </div>
    </ModalBackdrop>
  );
};
