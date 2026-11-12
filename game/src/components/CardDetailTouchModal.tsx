// src/components/CardDetailTouchModal.tsx - Focused Touch Inspection Pop-up for Mobile & Tablets
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Sparkles } from 'lucide-react';
import { AnimeCardView } from './AnimeCardView';
import { ModalBackdrop } from './ModalBackdrop';
import { modalVariants } from './motion';
import type { TechniqueData, TechniqueId } from '../data/types';
import type { EffectiveCardStats } from '../engine/technique';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';
import { soundManager } from './AudioPlayer';
import { useSettingsStore } from '../store/useSettingsStore';
import { t, tTier, localizeTechnique, cleanCardName } from '../engine/i18n';

export interface CardDetailTouchModalProps {
  card: TechniqueData | null;
  isOpen: boolean;
  isPlayable: boolean;
  disabledReason?: string | null;
  isFree?: boolean;
  effectiveEnergy?: number;
  effectiveStats?: EffectiveCardStats;
  onPlaceOnTable: (cardId: TechniqueId) => void;
  onClose: () => void;
}

export const CardDetailTouchModal: React.FC<CardDetailTouchModalProps> = ({
  card: rawCard,
  isOpen,
  isPlayable,
  disabledReason,
  isFree,
  effectiveEnergy,
  effectiveStats,
  onPlaceOnTable,
  onClose,
}) => {
  const locale = useSettingsStore((s) => s.locale);
  const card = rawCard ? localizeTechnique(rawCard, locale) : null;
  if (!isOpen || !card) return null;

  const cardTier = getCardTier(card.rarity);
  const isDevil = card.id === 'TEK_38';

  const handleConfirm = () => {
    soundManager.playSfx('card');
    onPlaceOnTable(card.id);
    onClose();
  };

  const handleCancel = () => {
    soundManager.playCue('close');
    onClose();
  };

  return (
    <AnimatePresence>
      <ModalBackdrop zIndex="z-[110]" onClose={handleCancel}>
        <motion.div
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-[680px] max-w-[95%] max-h-[920px] flex flex-col bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-3xl p-6 shadow-2xl relative select-none overflow-hidden"
        >
          {/* Top Paper Highlight Stripe */}
          <div className="absolute top-0 inset-x-0 h-2 bg-[#8C6D53]" />

          {/* Header Bar */}
          <div className="flex items-center justify-between pb-3.5 border-b border-[#D4C3A3] mt-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-[#8C6D53] uppercase tracking-wider">
                {t('cardDetailTouch.title', undefined, locale)}
              </span>
              <span
                className={`px-2 py-0.5 rounded border text-xs font-black uppercase ${
                  isDevil
                    ? 'border-purple-400 bg-purple-100 text-purple-900'
                    : getCardTierBadgeStyle(cardTier)
                }`}
              >
                {isDevil ? t('common.exclusive', undefined, locale) : tTier(cardTier, locale)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCancel}
              className="p-1.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] border border-[#CBB59D] transition-colors cursor-pointer"
              title={t('common.close', undefined, locale)}
            >
              <X size={18} />
            </button>
          </div>

          {/* Body Content: Card Visual + Details */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 py-4 overflow-y-auto custom-scrollbar flex-1">
            {/* Card Graphic View */}
            <div className="shrink-0 drop-shadow-md">
              <AnimeCardView
                card={card}
                isPlayable={isPlayable}
                isPlayed={false}
                isHovered={false}
                width={170}
                disabledReason={disabledReason}
                effectiveEnergy={effectiveEnergy}
                effectiveStats={effectiveStats}
              />
            </div>

            {/* Description & Attributes */}
            <div className="flex-1 flex flex-col gap-3 min-w-0 text-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-[#3D2614] leading-tight">
                  {cleanCardName(card.name)}
                </h3>
                <p className="text-xs font-bold text-[#7A583A] mt-0.5">
                  {card.description}
                </p>
              </div>

              {/* Stat Impact Grid */}
              <div className="grid grid-cols-3 gap-2 text-xs font-black">
                <div className="p-2 rounded-xl bg-[#5170FF]/10 border border-[#5170FF]/30 text-center">
                  <span className="block text-[10px] text-[#5170FF] font-black uppercase">
                    {t('common.energy', undefined, locale).toUpperCase()}
                  </span>
                  <span className="text-base text-[#5170FF]">
                    {isFree ? `${t('common.free', undefined, locale)} (0⚡)` : card.energy > 0 ? `+${card.energy}` : card.energy}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-[#F0E714]/15 border border-[#F0E714]/40 text-center">
                  <span className="block text-[10px] text-[#854D0E] font-black uppercase">
                    {t('common.joy', undefined, locale).toUpperCase()}
                  </span>
                  <span className="text-base text-[#854D0E]">
                    {card.joy > 0 ? `+${card.joy}` : card.joy}
                  </span>
                </div>
                <div className="p-2 rounded-xl bg-[#FF3600]/10 border border-[#FF3600]/30 text-center">
                  <span className="block text-[10px] text-[#FF3600] font-black uppercase">
                    {t('common.stress', undefined, locale).toUpperCase()}
                  </span>
                  <span className="text-base text-[#FF3600]">
                    {card.stress > 0 ? `+${card.stress}` : card.stress}
                  </span>
                </div>
              </div>

              {/* Output: Pemahaman & Progres */}
              <div className="grid grid-cols-2 gap-2 text-xs font-black">
                <div className="p-2 rounded-xl bg-[#FF976A]/10 border border-[#FF976A]/30 flex justify-between items-center px-3">
                  <span className="text-[#9A3412]">{t('common.understanding', undefined, locale)}</span>
                  <span className="text-[#EA580C] text-sm font-black">+{card.understanding} pt</span>
                </div>
                <div className="p-2 rounded-xl bg-[#FF73FE]/10 border border-[#FF73FE]/30 flex justify-between items-center px-3">
                  <span className="text-[#86198F]">{t('common.progress', undefined, locale)}</span>
                  <span className="text-[#C026D3] text-sm font-black">+{card.progress} pt</span>
                </div>
              </div>

              {/* Special Effect Box if present */}
              {card.specialEffect && (
                <div className="p-3 rounded-xl bg-[#FAF0E6] border border-[#D4C3A3] text-xs font-bold text-[#3D2614] flex items-start gap-2">
                  <Sparkles size={16} className="text-[#B45309] shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-black text-[#B45309] uppercase tracking-wider block mb-0.5">
                      {t('cardInspector.specialEffectTitle', undefined, locale)}:
                    </span>
                    <p className="leading-snug">{card.specialEffect}</p>
                  </div>
                </div>
              )}

              {/* Disabled Alert if cannot be played */}
              {!isPlayable && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-xs font-black text-rose-800 flex items-center gap-2">
                  <span>⚠️</span>
                  <span>{disabledReason ?? t('cardDetailTouch.notEligible', undefined, locale)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons Footer */}
          <div className="pt-3 border-t border-[#D4C3A3] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleCancel}
              className="px-5 py-3 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] text-xs font-black text-[#5C3D24] uppercase tracking-wider cursor-pointer transition-all active:scale-95"
            >
              {t('cardDetailTouch.returnBtn', undefined, locale)}
            </button>

            <button
              type="button"
              disabled={!isPlayable}
              onClick={handleConfirm}
              className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all active:scale-95 ${
                isPlayable
                  ? 'bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] cursor-pointer flat-sheen border border-[#8C6D53]'
                  : 'bg-stone-300 text-stone-500 cursor-not-allowed border border-stone-400'
              }`}
            >
              <Check size={16} />
              <span>{t('cardDetailTouch.placeOnDesk', undefined, locale)}</span>
            </button>
          </div>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  );
};
