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
      <div className="relative w-full max-w-5xl max-h-[88vh]">
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full h-full"
          innerClassName="p-6 flex flex-col gap-4 max-h-[88vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--color-glass-edge-soft)] pb-3">
            <div className="flex items-center gap-2.5">
              <Layers size={20} className="text-[var(--color-blue-sky)]" />
              <div>
                <span className="text-[11px] font-bold text-[var(--color-blue-sky)] tracking-wider uppercase">
                  GRIMOIRE TEKNIK BELAJAR
                </span>
                <h2 className="text-xl font-black text-[var(--color-ink)]">
                  {activeTab === 'CATALOG'
                    ? 'Katalog 35 Teknik Belajar (Ensiklopedia)'
                    : `Koleksi Kartu Run (${deck.length} Kartu Aktif)`}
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
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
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
          <div className="flex-1 overflow-hidden flex gap-5">
            {/* Cards Grid */}
            <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-4 gap-3.5 max-h-[62vh]">
              {currentCards.length === 0 ? (
                <div className="col-span-4 p-12 text-center text-xs text-[var(--color-ink-muted)] bg-white/5 rounded-xl border border-white/10">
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
                      className={`bg-white/5 border rounded-xl p-2.5 flex flex-col justify-between transition-all cursor-pointer hover:scale-[1.02] ${
                        isSelected
                          ? 'border-[var(--color-accent-amber)] bg-amber-400/10 shadow-lg'
                          : 'border-white/10 hover:border-[var(--color-blue-sky)]/50'
                      }`}
                    >
                      <div className="w-full aspect-[3/4] rounded-lg overflow-hidden mb-2 shadow-md bg-black/30">
                        <img
                          src={cardImg}
                          alt={card.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <h4 className="font-black text-[var(--color-ink)] text-xs truncate">
                        {card.name}
                      </h4>
                      <div className="flex justify-between text-[11px] text-[var(--color-ink-muted)] font-bold mt-1">
                        <span className="flex items-center gap-0.5 text-sky-300">
                          <Zap size={11} /> {card.energy}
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
              <div className="w-72 bg-black/40 border border-white/15 rounded-2xl p-4 flex flex-col justify-between overflow-y-auto max-h-[62vh]">
                <div className="space-y-3">
                  <div className="w-36 aspect-[3/4] mx-auto rounded-xl overflow-hidden shadow-xl border border-white/20">
                    <img
                      src={getCardAsset(activeDetailCard.id)}
                      alt={activeDetailCard.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="text-center">
                    <span className="text-[10px] font-bold text-[var(--color-blue-sky)] uppercase tracking-wider block">
                      {activeDetailCard.id} · {activeDetailCard.timeRequirement}
                    </span>
                    <h3 className="font-black text-sm text-white mt-0.5">
                      {activeDetailCard.name}
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-[11px] font-bold p-2 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-sky-300">⚡ Energi: {activeDetailCard.energy}</span>
                    <span className="text-amber-300">★ {activeDetailCard.rarity}</span>
                    <span className="text-emerald-300">📈 Progres: +{activeDetailCard.progress}</span>
                    <span className="text-indigo-300">📖 Paham: +{activeDetailCard.understanding}</span>
                  </div>

                  {activeDetailCard.specialEffect && activeDetailCard.specialEffect !== 'Tidak Ada' && (
                    <div className="p-2.5 bg-amber-400/10 border border-amber-400/30 rounded-xl">
                      <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-black uppercase mb-1">
                        <Sparkles size={12} />
                        <span>Efek Khusus</span>
                      </div>
                      <p className="text-[11px] text-amber-100/90 leading-snug">
                        {activeDetailCard.specialEffect}
                      </p>
                    </div>
                  )}

                  <p className="text-[11px] text-slate-300/80 leading-relaxed italic bg-white/5 p-2.5 rounded-xl border border-white/5">
                    "{activeDetailCard.description}"
                  </p>
                </div>

                <div className="pt-2 text-center text-[10px] text-slate-400 border-t border-white/10 mt-3">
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
