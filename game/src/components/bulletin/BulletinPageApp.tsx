// src/components/bulletin/BulletinPageApp.tsx — Page 05: Companion App & Transparency Info
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Smartphone } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { useSettingsStore } from '../../store/useSettingsStore';
import { getWartaContent } from '../../data/patchNotesData';

export const BulletinPageApp: React.FC = () => {
  const locale = useSettingsStore((s) => s.locale);
  const { app } = getWartaContent(locale);

  return (
    <motion.div
      key="page-app"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full grid grid-cols-12 gap-4 pr-1 overflow-hidden"
    >
      <div className="col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 flex flex-col justify-between gap-3 shadow-md overflow-hidden">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
            <span className="px-2.5 py-0.5 rounded-md bg-[#E0F2FE] text-[#0369A1] border border-[#7DD3FC] text-xs font-black uppercase tracking-wider">
              {app.leftBadge}
            </span>
            <span className="text-xs font-black text-[#7A583A] uppercase">
              {app.leftTag}
            </span>
          </div>
          <h3 className="text-2xl font-black text-[#3D2614] leading-tight">
            {app.leftHeadline}
          </h3>
          <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
            {app.leftSummary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          {app.features.map((feat) => (
            <div
              key={feat.title}
              className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-xl p-3 flex items-start justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-black text-[#3D2614]">{feat.title}</h4>
                  <span className="px-2 py-0.5 rounded-md bg-[#EADBCE] text-[#5C3D28] text-xs font-black uppercase">
                    {feat.badge}
                  </span>
                </div>
                <p className="text-sm font-semibold text-[#5C3D24]">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="col-span-5 bg-[#FFFBEB] border-2 border-[#3D2614] rounded-2xl p-5 flex flex-col justify-between shadow-md relative overflow-hidden">
        <div className="space-y-3 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#3D2614] text-[#FAF6EE] border-2 border-[#8C6D53] flex items-center justify-center shrink-0">
              <Smartphone size={24} />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-[#B45309]">
                {app.rightBadge}
              </span>
              <h4 className="text-xl font-black text-[#3D2614] leading-tight">
                {app.rightHeadline}
              </h4>
              <span className="text-xs font-bold text-[#7A583A]">{app.rightSubheadline}</span>
            </div>
          </div>

          <div className="bg-[#FAF6EE] border-2 border-dashed border-[#8C6D53] rounded-2xl p-4 space-y-2.5">
            <p className="text-sm font-bold text-[#3D2614] leading-relaxed">
              {app.rightQuote}
            </p>
            <div className="pt-2 border-t border-[#EADBCE] flex items-center gap-2 text-xs font-black text-[#166534]">
              <Sparkles size={15} className="shrink-0" />
              <span>{app.rightTipLabel}: {app.rightTipText}</span>
            </div>
          </div>
        </div>

        <a
          href="https://app.jadwalin.xyz/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundManager.playSfx('click')}
          className="relative z-10 w-full py-3.5 px-4 rounded-2xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border-2 border-[#241711] flex items-center justify-between gap-3 transition-colors shadow-sm flat-sheen"
        >
          <div className="flex flex-col text-left">
            <span className="text-sm font-black tracking-wide uppercase">{app.rightCta}</span>
            <span className="text-xs font-bold text-[#FCD34D]">{app.rightUrlLabel}</span>
          </div>
          <ExternalLink size={20} className="shrink-0" />
        </a>
      </div>
    </motion.div>
  );
};
