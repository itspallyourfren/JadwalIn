// src/components/bulletin/BulletinPageV22.tsx — Page 01: Latest Developer Update (V2.2)
import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Sparkles, Layers } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { useSettingsStore } from '../../store/useSettingsStore';
import { getWartaContent } from '../../data/patchNotesData';
import type { AchievementTierKey } from '../../data/locales/wartaTypes';

export const BulletinPageV22: React.FC = () => {
  const locale = useSettingsStore((s) => s.locale);
  const { v22 } = getWartaContent(locale);
  const [tierFilter, setTierFilter] = useState<'ALL' | AchievementTierKey>('ALL');

  const filteredSamples = useMemo(() => {
    if (tierFilter === 'ALL') return v22.sampleItems;
    return v22.sampleItems.filter((item) => item.tierKey === tierFilter);
  }, [tierFilter, v22.sampleItems]);

  return (
    <motion.div
      key="page-v22"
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
              <Trophy size={13} /> {v22.badge}
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              {v22.subtitle}
            </span>
          </div>
          <h3 className="text-xl font-black text-[#3D2614] leading-tight">
            {v22.headline}
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            {v22.summary}
          </p>
        </div>

        <div className="space-y-2 overflow-y-auto pr-1 custom-scrollbar">
          <span className="text-xs font-black uppercase tracking-wider text-[#7A583A] flex items-center gap-1.5">
            <Sparkles size={13} className="text-[#B45309]" /> {v22.pillarHeader}
          </span>
          {v22.highlights.map((hl) => (
            <div
              key={hl.tierKey}
              className="rounded-xl border-2 border-[#D4C3A3] bg-[#F5EFE6] p-2.5 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded-md border text-xs font-black uppercase ${hl.badgeBg} ${hl.badgeText} ${hl.badgeBorder}`}>
                  {hl.tierLabel} ({hl.count})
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
              <span>{v22.catalogHeader}</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                setTierFilter('ALL');
              }}
              className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                tierFilter === 'ALL'
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711]'
                  : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              {v22.filterAllLabel} ({v22.sampleItems.length})
            </button>
            {v22.highlights.map((hl) => (
              <button
                key={hl.tierKey}
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setTierFilter(hl.tierKey);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                  tierFilter === hl.tierKey
                    ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711]'
                    : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
                }`}
              >
                {hl.tierLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar grid grid-cols-2 gap-2.5 content-start">
          {filteredSamples.map((item) => {
            const hlMeta = v22.highlights.find((h) => h.tierKey === item.tierKey);
            return (
              <div
                key={item.title}
                className="rounded-2xl border-2 border-[#D4C3A3] bg-[#F5EFE6] p-3 flex flex-col gap-1.5 hover:border-[#8C6D53] transition-colors"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h5 className="text-base font-black text-[#3D2614] leading-snug">{item.title}</h5>
                    <span className="text-xs font-bold text-[#7A583A]">{item.category}</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-lg border text-xs font-black uppercase shrink-0 ${
                      hlMeta ? `${hlMeta.badgeBg} ${hlMeta.badgeText} ${hlMeta.badgeBorder}` : 'bg-[#FAF6EE] text-[#3D2614] border-[#CBB59D]'
                    }`}
                  >
                    {item.tierLabel}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};
