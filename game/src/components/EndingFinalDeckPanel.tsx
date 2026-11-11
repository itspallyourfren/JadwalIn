// src/components/EndingFinalDeckPanel.tsx - Final Deck Composition Viewer for Ending Screen
import React, { useState, useMemo } from 'react';
import { Layers, Star, Archive } from 'lucide-react';
import type {
  ActiveRunState,
  RunSummary,
  TechniqueData,
  TechniqueId,
  CardTier,
} from '../data/types';
import { FigmaCardView } from '../prototype/card_lab/FigmaCardView';
import { getCardAsset } from '../data/assetMap';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';
import teknikJson from '../data/teknik.json';

interface EndingFinalDeckPanelProps {
  currentRun: ActiveRunState;
  summary: RunSummary;
}

const allTeknik = teknikJson as TechniqueData[];
const teknikMap: Record<string, TechniqueData> = Object.fromEntries(allTeknik.map((t) => [t.id, t]));

export const EndingFinalDeckPanel: React.FC<EndingFinalDeckPanelProps> = ({
  currentRun,
  summary,
}) => {
  const [tierFilter, setTierFilter] = useState<'ALL' | CardTier>('ALL');

  const history = useMemo(() => {
    return summary.actionHistory ?? currentRun.actionHistory ?? [];
  }, [summary.actionHistory, currentRun.actionHistory]);

  const top3Map = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const a of history) {
      if (a.type === 'CARD' && a.techniqueId) {
        counts[a.techniqueId] = (counts[a.techniqueId] ?? 0) + 1;
      }
    }
    const sorted = Object.entries(counts)
      .map(([id, count]) => ({ id, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);

    const map = new Map<string, { rank: number; count: number }>();
    sorted.forEach((item, index) => {
      map.set(item.id, { rank: index + 1, count: item.count });
    });
    return map;
  }, [history]);

  const finalDeck = useMemo(() => {
    return summary.finalDeck ?? currentRun.deck ?? [];
  }, [summary.finalDeck, currentRun.deck]);

  const filteredFinalDeck = useMemo(() => {
    return finalDeck.filter((cardId) => {
      if (tierFilter === 'ALL') return true;
      const card = teknikMap[cardId];
      const tier = card ? getCardTier(card.rarity) : 'Biasa';
      return tier === tierFilter;
    });
  }, [finalDeck, tierFilter]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 my-2 select-none text-[#3D2614] shadow-sm">
      {/* Sub-Header & Controls */}
      <div className="flex items-center justify-between pb-3 border-b-2 border-[#D4C3A3] shrink-0 gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Layers size={18} className="text-[#5C3D28]" />
            <h4 className="text-base font-black text-[#3D2614] uppercase tracking-wide">
              SUSUNAN DEK AKHIR ({finalDeck.length} Kartu)
            </h4>
          </div>

          <div className="flex items-center gap-1.5 ml-3 border-l-2 border-[#D4C3A3] pl-3">
            <span className="text-xs font-black text-[#7A583A] uppercase tracking-wider">
              Tingkat:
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
        </div>

        {/* Notice Info: Tersimpan di Arsip */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#FEF3C7] border border-[#F59E0B] text-[#92400E] text-xs font-bold shadow-2xs">
          <Archive size={14} className="text-[#B45309] shrink-0" />
          <span>
            Seluruh laporan ini tersimpan otomatis &amp; bisa dilihat kembali di menu <strong>Arsip Galeri</strong>.
          </span>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="flex-1 overflow-y-auto pr-1 pt-3.5 custom-scrollbar">
        {filteredFinalDeck.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 text-[#8C6D53]">
            <Layers size={36} className="mb-2 opacity-50" />
            <p className="text-sm font-bold">Tidak ada kartu pada filter tingkat ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {filteredFinalDeck.map((cardId, index) => {
              const card = teknikMap[cardId];
              const tier = card ? getCardTier(card.rarity) : 'Biasa';
              const tierStyle = getCardTierBadgeStyle(tier);
              const topInfo = top3Map.get(cardId);

              return (
                <div
                  key={`${cardId}-${index}`}
                  className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-center gap-3 shadow-2xs hover:border-[#8C6D53] transition-colors"
                >
                  <div className="w-18 aspect-[3/4] rounded-lg overflow-hidden border border-[#D4C3A3] bg-[#FAF6EE] shrink-0 flex items-center justify-center">
                    {card ? (
                      <div className="pointer-events-none scale-75 origin-center">
                        <FigmaCardView card={card} width={85} />
                      </div>
                    ) : (
                      <img
                        src={getCardAsset(cardId as TechniqueId)}
                        alt={cardId}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase border ${tierStyle}`}>
                        {tier}
                      </span>
                      {topInfo && (
                        <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-[#F59E0B] text-[10px] font-black flex items-center gap-1">
                          <Star size={11} className="fill-[#F59E0B]" />
                          <span>#{topInfo.rank} Favorit</span>
                        </span>
                      )}
                    </div>
                    <h5 className="text-xs font-black text-[#3D2614] truncate">
                      {card?.name ?? 'Kartu Teknik'}
                    </h5>
                    <p className="text-[11px] font-medium text-[#5C3D24] line-clamp-2 leading-tight">
                      {card?.specialEffect || card?.description || '-'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
