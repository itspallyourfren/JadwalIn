// src/components/bulletin/BulletinPageLatest.tsx — Page 01: Latest Major Developer Update
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Layers, Newspaper } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { useSettingsStore } from '../../store/useSettingsStore';
import { getWartaContent } from '../../data/patchNotesData';
import type { LatestChangeCategory } from '../../data/locales/wartaTypes';

export const BulletinPageLatest: React.FC = () => {
  const locale = useSettingsStore((s) => s.locale);
  const { latest } = getWartaContent(locale);
  const [catFilter, setCatFilter] = useState<'ALL' | LatestChangeCategory>('ALL');

  const filteredChanges = useMemo(() => {
    if (catFilter === 'ALL') return latest.changes;
    return latest.changes.filter((item) => item.categoryKey === catFilter);
  }, [catFilter, latest.changes]);

  return (
    <motion.div
      key="page-latest"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 pr-1 overflow-hidden"
    >
      <div className="col-span-5 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-md overflow-hidden">
        <div className="space-y-2">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#FEF3C7] text-[#B45309] border border-[#FCD34D] text-xs font-black uppercase tracking-wider flex items-center gap-1">
              <Newspaper size={13} /> {latest.badge}
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              {latest.subtitle}
            </span>
          </div>
          <h3 className="text-xl font-black text-[#3D2614] leading-tight">
            {latest.headline}
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            {latest.summary}
          </p>
        </div>

        <div className="space-y-2 overflow-y-auto pr-1 custom-scrollbar">
          <span className="text-xs font-black uppercase tracking-wider text-[#7A583A] flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#B45309]" /> {latest.pillarHeader}
          </span>
          {latest.highlights.map((hl) => (
            <div
              key={hl.categoryKey}
              className="rounded-xl border-2 border-[#D4C3A3] bg-[#F5EFE6] p-2.5 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md border text-xs font-black uppercase shrink-0 ${hl.badgeBg} ${hl.badgeText} ${hl.badgeBorder}`}>
                  {hl.badgeLabel}
                </span>
                <h4 className="text-sm font-black text-[#3D2614] truncate">{hl.title}</h4>
              </div>
              <p className="text-xs font-semibold text-[#5C3D24] leading-snug">{hl.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 flex flex-col gap-3 shadow-md overflow-hidden">
        <div className="flex flex-col gap-2 border-b-2 border-[#D4C3A3] pb-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
              <Layers size={15} className="text-[#B45309]" />
              <span>{latest.changesHeader}</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                setCatFilter('ALL');
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                catFilter === 'ALL'
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711]'
                  : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              {latest.filterAllLabel} ({latest.changes.length})
            </button>
            {latest.highlights.map((hl) => {
              const count = latest.changes.filter((c) => c.categoryKey === hl.categoryKey).length;
              return (
                <button
                  key={hl.categoryKey}
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setCatFilter(hl.categoryKey);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                    catFilter === hl.categoryKey
                      ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711]'
                      : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
                  }`}
                >
                  {hl.badgeLabel} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar grid grid-cols-2 gap-2.5 content-start">
          {filteredChanges.map((item) => {
            const hlMeta = latest.highlights.find((h) => h.categoryKey === item.categoryKey);
            return (
              <div
                key={item.title}
                className="bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] rounded-xl p-3 flex flex-col gap-1.5 transition-colors shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h5 className="text-sm font-black text-[#3D2614] leading-snug">{item.title}</h5>
                  {hlMeta && (
                    <span className={`px-2 py-0.5 rounded-md border text-xs font-black uppercase shrink-0 ${hlMeta.badgeBg} ${hlMeta.badgeText} ${hlMeta.badgeBorder}`}>
                      {item.categoryLabel}
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#5C3D24] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
