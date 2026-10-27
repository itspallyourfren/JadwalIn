// src/components/HazardAlertBanner.tsx - Flat Paper Desk Hazard Warning Banner
import React from 'react';
import { AlertOctagon, Flame, ShieldAlert } from 'lucide-react';

export interface HazardAlertBannerProps {
  stress: number;
  burnoutStreak: number;
  joy: number;
  apathyStreak: number;
  hasSksCard?: boolean;
}

export const HazardAlertBanner: React.FC<HazardAlertBannerProps> = ({
  stress,
  burnoutStreak,
  joy,
  apathyStreak,
  hasSksCard,
}) => {
  const isApathyCritical = joy === 0 && apathyStreak >= 3;
  const isBurnoutCritical = stress >= 10 && burnoutStreak >= 2;
  const isApathyWarning = joy === 0 && apathyStreak >= 1;
  const isBurnoutWarning = stress >= 10 && burnoutStreak >= 1;

  if (!hasSksCard && !isApathyCritical && !isBurnoutCritical && !isApathyWarning && !isBurnoutWarning) {
    return <div className="min-h-[32px]" />;
  }

  return (
    <div className="flex flex-col items-center gap-1.5 pb-2 min-h-[32px] select-none z-20">
      {/* SKS Special Hazard Card Alert */}
      {hasSksCard && (
        <div className="px-5 py-1 rounded-full bg-[#3D1414] border-2 border-rose-600 text-rose-200 text-xs font-black flex items-center gap-2 shadow-sm">
          <span>🚨</span>
          <span>KARTU DARURAT AKTIF: SISTEM KEBUT SEMALAM (SKS)</span>
        </div>
      )}

      {/* Tier 3: Critical 1-Babak Remaining Danger (Imminent Game Over) */}
      {isBurnoutCritical ? (
        <div className="px-5 py-1.5 rounded-xl bg-[#991B1B] border-2 border-rose-300 text-white text-xs font-black flex items-center gap-2.5 shadow-md animate-pulse">
          <AlertOctagon size={16} className="text-amber-300 shrink-0" />
          <span>🚨 KRITIS BURNOUT [Babak 3/3]: Sisa 1 babak sebelum Kolaps! Pulihkan stres sekarang!</span>
        </div>
      ) : isApathyCritical ? (
        <div className="px-5 py-1.5 rounded-xl bg-[#991B1B] border-2 border-rose-300 text-white text-xs font-black flex items-center gap-2.5 shadow-md animate-pulse">
          <AlertOctagon size={16} className="text-amber-300 shrink-0" />
          <span>🚨 KRITIS APATIS [Babak 4/4]: Sisa 1 babak sebelum Drop Out! Pulihkan Joy sekarang!</span>
        </div>
      ) : isBurnoutWarning ? (
        /* Tier 2: Warning Streak */
        <div className="px-4 py-1 rounded-xl bg-[#FEF3C7] border-2 border-[#B45309] text-[#78350F] text-xs font-black flex items-center gap-2 shadow-sm">
          <Flame size={15} className="text-[#B45309] shrink-0" />
          <span>🔥 RISIKO BURNOUT: Stres di angka 10 [Babak {burnoutStreak + 1}/3]. Rehat sejenak atau ambil kartu penenang!</span>
        </div>
      ) : isApathyWarning ? (
        <div className="px-4 py-1 rounded-xl bg-[#FEF2F2] border-2 border-[#DC2626] text-[#991B1B] text-xs font-black flex items-center gap-2 shadow-sm">
          <ShieldAlert size={15} className="text-[#DC2626] shrink-0" />
          <span>⚠️ PERINGATAN APATIS: Joy di angka 0 [Babak {apathyStreak + 1}/4]. Ambil kartu pemulih motivasi!</span>
        </div>
      ) : null}
    </div>
  );
};
