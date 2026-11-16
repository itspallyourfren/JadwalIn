// src/components/CreditsTabContent.tsx - PG-09 Settings: Credits & Open-Source Attribution (Student Notebook Aesthetic)
import React from 'react';
import { Music, Terminal, Code2, Eye } from 'lucide-react';
import { t, type LocaleId } from '../engine/i18n';

interface CreditsTabContentProps {
  locale: LocaleId;
}

export const CreditsTabContent: React.FC<CreditsTabContentProps> = ({ locale }) => {
  return (
    <div className="space-y-4">
      {/* KARTU 1: TIM PENGEMBANG & AI ENGINE TRANSPARENCY */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-3">
        <div className="flex items-center gap-2 border-b border-[#D4C3A3]/70 pb-2">
          <Terminal size={18} className="text-[#8C6D53]" />
          <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
            {t('credits.devTitle', undefined, locale)}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3]">
            <span className="text-xs font-bold text-[#8C6D53] uppercase block">
              {t('credits.teamLabel', undefined, locale)}
            </span>
            <span className="text-base font-black text-[#3D2614] block mt-0.5">
              {t('credits.teamValue', undefined, locale)}
            </span>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3]">
            <span className="text-xs font-bold text-[#8C6D53] uppercase block">
              {t('credits.engineLabel', undefined, locale)}
            </span>
            <span className="text-base font-black text-[#3D2614] block mt-0.5">
              {t('credits.engineValue', undefined, locale)}
            </span>
          </div>
        </div>

        <p className="text-sm font-medium text-[#5C3D24] leading-relaxed">
          {t('credits.devDesc', undefined, locale)}
        </p>
      </div>

      {/* KARTU 2: ATRIBUSI AUDIO, BGM & UISFX */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-3">
        <div className="flex items-center gap-2 border-b border-[#D4C3A3]/70 pb-2">
          <Music size={18} className="text-[#B45309]" />
          <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
            {t('credits.audioTitle', undefined, locale)}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-black text-[#8C6D53] uppercase">
                {t('credits.dovaLabel', undefined, locale)}
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#EADBCE] text-[#3D2614]">
                {t('credits.dovaSource', undefined, locale)}
              </span>
            </div>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('credits.dovaDesc', undefined, locale)}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-black text-[#8C6D53] uppercase">
                {t('credits.uisfxLabel', undefined, locale)}
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#EADBCE] text-[#3D2614]">
                {t('credits.uisfxSource', undefined, locale)}
              </span>
            </div>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('credits.uisfxDesc', undefined, locale)}
            </p>
          </div>
        </div>
      </div>

      {/* KARTU 3: TIPOGRAFI, OPEN-SOURCE & KETERBUKAAN VISUAL */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-3">
        <div className="flex items-center gap-2 border-b border-[#D4C3A3]/70 pb-2">
          <Code2 size={18} className="text-[#1D4ED8]" />
          <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
            {t('credits.techTitle', undefined, locale)}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-black text-[#8C6D53] uppercase">
                {t('credits.fontLabel', undefined, locale)}
              </span>
              <span className="text-xs font-black px-2 py-0.5 rounded-md bg-[#EADBCE] text-[#3D2614]">
                {t('credits.fontSource', undefined, locale)}
              </span>
            </div>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('credits.fontDesc', undefined, locale)}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <span className="text-xs font-black text-[#8C6D53] uppercase block">
              {t('credits.ossLabel', undefined, locale)}
            </span>
            <p className="text-xs font-bold text-[#3D2614] font-mono leading-relaxed">
              {t('credits.ossDesc', undefined, locale)}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#8C6D53] uppercase">
              <Eye size={14} className="text-[#8C6D53]" />
              <span>{t('credits.visualLabel', undefined, locale)}</span>
            </div>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('credits.visualDesc', undefined, locale)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
