// src/components/bulletin/BulletinPageRelease.tsx — Page 03: Core Milestone (V2.0)
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Layers, ArrowRight, Radio, Pin } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { useSettingsStore } from '../../store/useSettingsStore';
import { getWartaContent } from '../../data/patchNotesData';
import type { BulletinTab } from '../CampusBulletinModal';

export interface BulletinPageReleaseProps {
  onSelectTab: (tab: BulletinTab) => void;
}

export const BulletinPageRelease: React.FC<BulletinPageReleaseProps> = ({ onSelectTab }) => {
  const locale = useSettingsStore((s) => s.locale);
  const { release } = getWartaContent(locale);
  const [selectedExpertIdx, setSelectedExpertIdx] = useState(0);
  const activeExpert = release.experts[selectedExpertIdx] ?? release.experts[0];

  const clippingStyles = [
    {
      box: 'bg-[#FFFBEB] hover:-rotate-1',
      pin: 'right-5 bg-[#DC2626]',
      iconBox: 'bg-[#DCFCE7] border-[#166534] text-[#166534]',
      tagColor: 'text-[#166534]',
      icon: <Layers size={20} />,
    },
    {
      box: 'bg-[#FAF6EE] hover:rotate-1',
      pin: 'left-5 bg-[#2563EB]',
      iconBox: 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]',
      tagColor: 'text-[#B45309]',
      icon: <Radio size={20} />,
    },
    {
      box: 'bg-[#FAF6EE] hover:-rotate-1',
      pin: 'right-8 bg-[#16A34A]',
      iconBox: 'bg-[#F3E8FF] border-[#6B21A8] text-[#6B21A8]',
      tagColor: 'text-[#6B21A8]',
      icon: <Pin size={20} />,
    },
  ];

  return (
    <motion.div
      key="page-release"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 pr-1 overflow-hidden"
    >
      <div className="col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-md overflow-hidden">
        <div className="space-y-3">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] text-xs font-black uppercase tracking-wider">
              {release.badge}
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              {release.authorNote}
            </span>
          </div>

          <h3 className="text-2xl font-black text-[#3D2614] leading-tight">
            {release.headline}
          </h3>

          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            <span className="float-left text-4xl font-black text-[#3D2614] bg-[#EADBCE] border-2 border-[#3D2614] rounded-xl px-3 py-1 mr-3 mt-0.5 leading-none">
              {release.dropCap}
            </span>
            {release.summaryRest}
          </p>
        </div>

        <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
              <GraduationCap size={16} className="text-[#B45309]" />
              <span>{release.rosterHeader}</span>
            </span>
            <span className="text-xs font-black text-[#7A583A]">
              {selectedExpertIdx + 1}/{release.experts.length} {release.rosterCountSuffix}
            </span>
          </div>

          <div className="grid grid-cols-6 gap-1.5">
            {release.experts.map((exp, idx) => {
              const isSelected = idx === selectedExpertIdx;
              return (
                <button
                  key={exp.name}
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setSelectedExpertIdx(idx);
                  }}
                  className={`px-2.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide border-2 transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-xs -translate-y-0.5'
                      : 'bg-[#FAF6EE] text-[#5C3D24] border-[#CBB59D] hover:bg-[#EADBCE]'
                  }`}
                >
                  {exp.name}
                </button>
              );
            })}
          </div>

          <div className="bg-[#FAF6EE] border-2 border-[#CBB59D] rounded-xl p-3.5 flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <strong className="text-base font-black text-[#3D2614]">
                  {activeExpert.name}
                </strong>
                <span className="text-xs font-bold text-[#7A583A]">
                  · {activeExpert.major}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase ${activeExpert.badgeBg} ${activeExpert.badgeText}`}
              >
                {activeExpert.gimmick}
              </span>
            </div>
            <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
              {activeExpert.desc}
            </p>
          </div>
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between gap-3 overflow-hidden">
        {release.clippings.map((clip, idx) => {
          const style = clippingStyles[idx] ?? clippingStyles[0];
          return (
            <div
              key={clip.tag}
              className={`relative border-2 border-[#3D2614] rounded-2xl p-4 shadow-md transition-transform ${style.box}`}
            >
              <div className={`absolute -top-2 w-4 h-4 rounded-full border-2 border-[#3D2614] ${style.pin}`} />
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl border-2 flex items-center justify-center shrink-0 ${style.iconBox}`}>
                  {style.icon}
                </div>
                <div className="space-y-1.5 flex-1">
                  <span className={`text-xs font-black uppercase tracking-wider ${style.tagColor}`}>
                    {clip.tag}
                  </span>
                  <h4 className="text-base font-black text-[#3D2614]">{clip.title}</h4>
                  <p className="text-sm font-semibold text-[#5C3D24] leading-snug">{clip.desc}</p>
                  {clip.ctaLabel && (
                    <button
                      type="button"
                      onClick={() => onSelectTab('cards')}
                      className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black uppercase tracking-wider cursor-pointer transition-colors"
                    >
                      <span>{clip.ctaLabel}</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
