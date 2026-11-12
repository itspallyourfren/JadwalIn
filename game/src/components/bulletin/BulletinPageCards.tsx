// src/components/bulletin/BulletinPageCards.tsx — Page 02: Card Tuning & New Cards Log
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Search, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { useSettingsStore } from '../../store/useSettingsStore';
import { getWartaContent } from '../../data/patchNotesData';
import type { CardNoteType } from '../../data/locales/wartaTypes';

export const BulletinPageCards: React.FC = () => {
  const locale = useSettingsStore((s) => s.locale);
  const { cards } = getWartaContent(locale);
  const [patchFilter, setPatchFilter] = useState<'ALL' | CardNoteType>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const patchCounts = useMemo(() => ({
    ALL: cards.notes.length,
    NEW: cards.notes.filter((n) => n.type === 'NEW').length,
    BUFF: cards.notes.filter((n) => n.type === 'BUFF').length,
    ADJUST: cards.notes.filter((n) => n.type === 'ADJUST').length,
    REWORK: cards.notes.filter((n) => n.type === 'REWORK').length,
  }), [cards.notes]);

  const filteredPatchNotes = useMemo(() => {
    return cards.notes.filter((note) => {
      const matchType = patchFilter === 'ALL' || note.type === patchFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        note.name.toLowerCase().includes(q) ||
        note.reason.toLowerCase().includes(q) ||
        note.param.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [cards.notes, patchFilter, searchQuery]);

  return (
    <motion.div
      key="page-cards"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col gap-3.5 shadow-md overflow-hidden"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-[#D4C3A3] pb-3 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-black uppercase tracking-wider text-[#7A583A] flex items-center gap-1 mr-1">
            <SlidersHorizontal size={14} /> {cards.filterPrefix}
          </span>
          {(['ALL', 'NEW', 'BUFF', 'ADJUST', 'REWORK'] as const).map((filterKey) => (
            <button
              key={filterKey}
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                setPatchFilter(filterKey);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                patchFilter === filterKey
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-2xs'
                  : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              {cards.filterLabels[filterKey]} ({patchCounts[filterKey]})
            </button>
          ))}
        </div>

        <div className="relative flex items-center min-w-[240px]">
          <Search size={16} className="absolute left-3 text-[#7A583A] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={cards.searchPlaceholder}
            className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-[#F5EFE6] border-2 border-[#D4C3A3] focus:border-[#3D2614] text-sm font-bold text-[#3D2614] placeholder:text-[#A38262] outline-none"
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

      {filteredPatchNotes.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center p-8">
          <p className="text-base font-bold text-[#7A583A]">
            {cards.emptyTemplate.replace('{query}', searchQuery)}
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar grid grid-cols-2 gap-3 content-start">
          {filteredPatchNotes.map((note) => {
            const badgeStyle =
              note.type === 'NEW'
                ? 'bg-[#F3E8FF] text-[#6B21A8] border-[#D8B4FE]'
                : note.type === 'BUFF'
                ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                : note.type === 'REWORK'
                ? 'bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]'
                : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]';

            return (
              <div
                key={note.name}
                className="bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 transition-colors shadow-2xs"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-base font-black text-[#3D2614] leading-snug">
                        {note.name}
                      </h5>
                      <span className="text-xs font-bold text-[#7A583A]">
                        {cards.paramPrefix} {note.param}
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase shrink-0 ${badgeStyle}`}>
                      {cards.typeBadges[note.type]}
                    </span>
                  </div>

                  <div className="bg-[#FAF6EE] border border-[#CBB59D] rounded-xl p-2.5 flex items-center gap-2 flex-wrap text-sm font-black">
                    {note.before ? (
                      <>
                        <span className="text-[#991B1B] line-through">{note.before}</span>
                        <ArrowRight size={15} className="text-[#8C6D53] shrink-0" />
                        <span className="text-[#166534] flex items-center gap-1">
                          <TrendingUp size={15} className="shrink-0" />
                          <span>{note.after}</span>
                        </span>
                      </>
                    ) : (
                      <span className="text-[#6B21A8] flex items-center gap-1.5">
                        <Sparkles size={15} className="shrink-0" />
                        <span>{note.after}</span>
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed border-t border-dashed border-[#D4C3A3] pt-2">
                  {note.reason}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
