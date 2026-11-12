// src/components/bulletin/BulletinPageV21.tsx — Page 02: Library & Mechanics Expansion (V2.1)
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, AlertTriangle, Layers, Search } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { useSettingsStore } from '../../store/useSettingsStore';
import { getWartaContent } from '../../data/patchNotesData';
import type { V21CardGroup } from '../../data/locales/wartaTypes';

export const BulletinPageV21: React.FC = () => {
  const locale = useSettingsStore((s) => s.locale);
  const { v21 } = getWartaContent(locale);
  const [v21Filter, setV21Filter] = useState<'ALL' | V21CardGroup>('ALL');
  const [v21Search, setV21Search] = useState('');

  const v21Counts = useMemo(() => ({
    ALL: v21.cards.length,
    RECOVERY: v21.cards.filter((c) => c.group === 'RECOVERY').length,
    COGNITIVE: v21.cards.filter((c) => c.group === 'COGNITIVE').length,
    EXEC_SOCIAL: v21.cards.filter((c) => c.group === 'EXEC_SOCIAL').length,
    FALLACY: v21.cards.filter((c) => c.group === 'FALLACY').length,
  }), [v21.cards]);

  const filteredV21Cards = useMemo(() => {
    return v21.cards.filter((card) => {
      const matchGroup = v21Filter === 'ALL' || card.group === v21Filter;
      const q = v21Search.trim().toLowerCase();
      const matchSearch =
        !q ||
        card.name.toLowerCase().includes(q) ||
        card.desc.toLowerCase().includes(q) ||
        card.categoryLabel.toLowerCase().includes(q);
      return matchGroup && matchSearch;
    });
  }, [v21.cards, v21Filter, v21Search]);

  const mechStyles = [
    { box: 'bg-[#FFFBEB] border-[#D4C3A3]', tag: 'text-[#B45309]', icon: <Sparkles size={14} /> },
    { box: 'bg-[#FEF2F2] border-[#FCA5A5]', tag: 'text-[#B91C1C]', icon: <AlertTriangle size={14} /> },
    { box: 'bg-[#F0FDF4] border-[#86EFAC]', tag: 'text-[#166534]', icon: <Layers size={14} /> },
  ];

  return (
    <motion.div
      key="page-v21"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 pr-1 overflow-hidden"
    >
      <div className="col-span-5 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-md overflow-hidden">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#FEE2E2] text-[#B91C1C] border border-[#FCA5A5] text-xs font-black uppercase tracking-wider">
              {v21.badge}
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              {v21.subtitle}
            </span>
          </div>
          <h3 className="text-xl font-black text-[#3D2614] leading-tight">
            {v21.headline}
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            {v21.summary}
          </p>
        </div>

        <div className="space-y-2.5">
          {v21.mechNotes.map((note, idx) => {
            const style = mechStyles[idx] ?? mechStyles[0];
            return (
              <div key={note.tag} className={`border-2 rounded-xl p-3 space-y-1 ${style.box}`}>
                <span className={`text-xs font-black uppercase tracking-wider flex items-center gap-1.5 ${style.tag}`}>
                  {style.icon} {note.tag}
                </span>
                <p className="text-sm font-semibold text-[#3D2614] leading-snug">
                  {note.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col gap-3 shadow-md overflow-hidden">
        <div className="flex flex-col gap-2.5 border-b-2 border-[#D4C3A3] pb-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
              <BookOpen size={15} className="text-[#B45309]" />
              <span>{v21.catalogHeader}</span>
            </span>
            <div className="relative flex items-center min-w-[210px]">
              <Search size={14} className="absolute left-2.5 text-[#7A583A] pointer-events-none" />
              <input
                type="text"
                value={v21Search}
                onChange={(e) => setV21Search(e.target.value)}
                placeholder={v21.searchPlaceholder}
                className="w-full pl-8 pr-7 py-1 rounded-xl bg-[#F5EFE6] border-2 border-[#D4C3A3] focus:border-[#3D2614] text-xs font-bold text-[#3D2614] placeholder:text-[#A38262] outline-none"
              />
              {v21Search && (
                <button
                  type="button"
                  onClick={() => setV21Search('')}
                  className="absolute right-2 text-xs font-black text-[#7A583A] hover:text-[#3D2614] cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {(['ALL', 'RECOVERY', 'COGNITIVE', 'EXEC_SOCIAL', 'FALLACY'] as const).map((groupKey) => (
              <button
                key={groupKey}
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setV21Filter(groupKey);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                  v21Filter === groupKey
                    ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711]'
                    : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
                }`}
              >
                {v21.filterLabels[groupKey]} ({v21Counts[groupKey]})
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar space-y-2.5">
          {filteredV21Cards.length === 0 ? (
            <div className="flex items-center justify-center p-8 text-center">
              <p className="text-sm font-bold text-[#7A583A]">{v21.emptyState}</p>
            </div>
          ) : (
            filteredV21Cards.map((card) => {
              const isFallacy = card.group === 'FALLACY';
              return (
                <div
                  key={card.name}
                  className={`rounded-2xl border-2 p-3 flex flex-col gap-1.5 transition-colors ${
                    isFallacy ? 'bg-[#FEF2F2] border-[#FCA5A5]' : 'bg-[#F5EFE6] border-[#D4C3A3] hover:border-[#8C6D53]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h5 className="text-base font-black text-[#3D2614] leading-snug">{card.name}</h5>
                      <span className="text-xs font-bold text-[#7A583A]">
                        {card.categoryLabel} · {v21.timePrefix}: {card.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="px-2 py-0.5 rounded-lg bg-[#FAF6EE] border border-[#CBB59D] text-xs font-black text-[#3D2614]">
                        {card.statsSummary}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-lg border text-xs font-black uppercase ${
                          isFallacy ? 'bg-[#B91C1C] text-[#FAF6EE] border-[#991B1B]' : 'bg-[#EADBCE] text-[#3D2614] border-[#8C6D53]'
                        }`}
                      >
                        {card.tierLabel}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">{card.desc}</p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </motion.div>
  );
};
