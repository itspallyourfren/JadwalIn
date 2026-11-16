// src/components/PrivacyLegalTabContent.tsx - PG-09 Settings: Privacy Policy, Data Governance & Legal Disclaimers
import React from 'react';
import { ShieldCheck, HardDrive, AlertTriangle, Scale, Lock, RefreshCw } from 'lucide-react';
import { t, type LocaleId } from '../engine/i18n';
import { soundManager } from './AudioPlayer';

interface PrivacyLegalTabContentProps {
  locale: LocaleId;
  anonymousUserId: string;
  researchConsent: 'GRANTED' | 'DECLINED' | 'UNSET';
  onResetAnonymousUserId: () => void;
  onDeclineResearchConsent: () => void;
  onOpenResearchModal: () => void;
}

export const PrivacyLegalTabContent: React.FC<PrivacyLegalTabContentProps> = ({
  locale,
  anonymousUserId,
  researchConsent,
  onResetAnonymousUserId,
  onDeclineResearchConsent,
  onOpenResearchModal,
}) => {
  return (
    <div className="space-y-4">
      {/* KARTU 1: KEBIJAKAN PRIVASI & BEBAS COOKIE */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-3">
        <div className="flex items-center gap-2 border-b border-[#D4C3A3]/70 pb-2">
          <Lock size={18} className="text-[#15803D]" />
          <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
            {t('privacyLegal.privacyTitle', undefined, locale)}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
              <span className="text-xs font-black text-[#3D2614] uppercase">
                {t('privacyLegal.privacyCookieZero', undefined, locale)}
              </span>
            </div>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('privacyLegal.privacyCookieZeroDesc', undefined, locale)}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <div className="flex items-center gap-2">
              <HardDrive size={14} className="text-[#8C6D53]" />
              <span className="text-xs font-black text-[#3D2614] uppercase">
                {t('privacyLegal.privacyLocalStorage', undefined, locale)}
              </span>
            </div>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('privacyLegal.privacyLocalStorageDesc', undefined, locale)}
            </p>
          </div>
        </div>
      </div>

      {/* KARTU 2: PARTISIPASI DATA RISET AKADEMIK & KONTROL PEMAIN */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-[#D4C3A3]/70 pb-2 flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#16A34A]" />
            <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
              {t('privacyLegal.researchTitle', undefined, locale)}
            </span>
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-lg text-xs font-black border ${
              researchConsent === 'GRANTED'
                ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC]'
                : 'bg-[#FAF6EE] text-[#7A583A] border-[#D4C3A3]'
            }`}
          >
            {researchConsent === 'GRANTED'
              ? t('researchConsent.settingsStatusGranted', undefined, locale)
              : researchConsent === 'DECLINED'
                ? t('researchConsent.settingsStatusDeclined', undefined, locale)
                : t('researchConsent.settingsStatusUnset', undefined, locale)}
          </span>
        </div>

        <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
          {t('privacyLegal.researchDesc', undefined, locale)}
        </p>

        <div className="flex items-center justify-between gap-3 text-xs font-bold text-[#5C3D24] bg-[#FAF6EE] px-3 py-2 rounded-xl border border-[#D4C3A3]">
          <span>
            {t('researchConsent.settingsIdLabel', undefined, locale)}{' '}
            <span className="font-black text-[#3D2614] font-mono">{anonymousUserId}</span>
          </span>
          <button
            type="button"
            onClick={() => {
              soundManager.playCue('select');
              onResetAnonymousUserId();
            }}
            className="text-xs font-black text-[#8C6D53] hover:text-[#3D2614] underline cursor-pointer inline-flex items-center gap-1"
          >
            <RefreshCw size={12} />
            <span>{t('researchConsent.settingsBtnResetId', undefined, locale)}</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {researchConsent === 'GRANTED' && (
            <button
              type="button"
              onClick={() => {
                soundManager.playCue('undo');
                onDeclineResearchConsent();
              }}
              className="px-4 py-2 rounded-xl border-2 border-[#EF4444] bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#991B1B] text-xs font-black cursor-pointer transition-colors"
            >
              {t('researchConsent.settingsBtnStop', undefined, locale)}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              soundManager.playCue('select');
              onOpenResearchModal();
            }}
            className="px-4 py-2 rounded-xl border-2 border-[#3D2614] bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] text-xs font-black cursor-pointer transition-colors"
          >
            {t('researchConsent.settingsBtnJoin', undefined, locale)}
          </button>
        </div>
      </div>

      {/* KARTU 3: PENAFIAN MEDIS & KESEHATAN MENTAL */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-3">
        <div className="flex items-center gap-2 border-b border-[#D4C3A3]/70 pb-2">
          <AlertTriangle size={18} className="text-[#B45309]" />
          <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
            {t('privacyLegal.medicalDisclaimerTitle', undefined, locale)}
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <span className="text-xs font-black text-[#B45309] uppercase block">
              {t('privacyLegal.medicalDisclaimerNotMedical', undefined, locale)}
            </span>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('privacyLegal.medicalDisclaimerNotMedicalDesc', undefined, locale)}
            </p>
          </div>

          <div className="p-3 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] space-y-1">
            <span className="text-xs font-black text-[#8C6D53] uppercase block">
              {t('privacyLegal.medicalDisclaimerAsIs', undefined, locale)}
            </span>
            <p className="text-xs font-medium text-[#5C3D24] leading-relaxed">
              {t('privacyLegal.medicalDisclaimerAsIsDesc', undefined, locale)}
            </p>
          </div>
        </div>
      </div>

      {/* KARTU 4: MEREK DAGANG & PENGGUNAAN WAJAR */}
      <div className="p-4.5 rounded-2xl bg-[#F5EFE6] border-2 border-[#D4C3A3] space-y-2.5">
        <div className="flex items-center gap-2 border-b border-[#D4C3A3]/70 pb-2">
          <Scale size={18} className="text-[#8C6D53]" />
          <span className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
            {t('privacyLegal.trademarkTitle', undefined, locale)}
          </span>
        </div>

        <p className="text-xs font-medium text-[#5C3D24] leading-relaxed p-1">
          {t('privacyLegal.trademarkDesc', undefined, locale)}
        </p>
      </div>
    </div>
  );
};
