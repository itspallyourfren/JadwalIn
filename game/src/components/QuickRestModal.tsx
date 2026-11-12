// src/components/QuickRestModal.tsx - POP-01 Quick Rest Selector with GlassPanel
import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, X } from 'lucide-react';
import istirahatJson from '../data/istirahat.json';
import type { RestData, RestId } from '../data/types';
import { soundManager } from './AudioPlayer';
import { GlassPanel } from './GlassPanel';
import { ModalBackdrop } from './ModalBackdrop';
import { modalVariants } from './motion';
import { useSettingsStore } from '../store/useSettingsStore';
import { t, localizeRest, tRarity } from '../engine/i18n';

interface QuickRestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRest: (restId: RestId) => void;
}

export const QuickRestModal: React.FC<QuickRestModalProps> = ({
  isOpen,
  onClose,
  onSelectRest,
}) => {
  const locale = useSettingsStore((s) => s.locale);
  if (!isOpen) return null;
  const restOptions = (istirahatJson as RestData[]).slice(0, 6);

  const handleSelect = (id: RestId) => {
    soundManager.playSfx('rest');
    onSelectRest(id);
    onClose();
  };

  return (
    <ModalBackdrop zIndex="z-[120]" onClose={onClose}>
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="w-[1120px] max-w-[95%] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-7 flex flex-col gap-4 text-[var(--color-coffee-roast)]"
        >
          <div className="flex justify-between items-center border-b border-[var(--color-coffee-umber)]/20 pb-4">
            <div className="flex items-center gap-3">
              <Coffee size={24} className="text-[var(--color-understanding)]" />
              <div>
                <span className="text-xs font-black text-[var(--color-understanding)] tracking-wider uppercase">
                  {t('quickRestModal.sub', undefined, locale)}
                </span>
                <h3 className="text-2xl font-black text-[var(--color-coffee-roast)] mt-0.5">
                  {t('quickRestModal.title', undefined, locale)}
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-[var(--color-paper-card)] hover:bg-[var(--color-peanut-tan)]/30 text-[var(--color-coffee-umber)] border border-[var(--color-coffee-umber)]/20 transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3.5 my-1">
            {restOptions.map((rawRest) => {
              const r = localizeRest(rawRest, locale);
              return (
                <div
                  key={r.id}
                  onClick={() => handleSelect(r.id)}
                  className="p-4 rounded-xl border border-[var(--color-coffee-umber)]/25 hover:border-[var(--color-coffee-roast)] bg-[var(--color-paper-card)] hover:bg-[var(--color-paper-light)] flex flex-col justify-between min-h-[160px] transition-colors cursor-pointer relative overflow-hidden flat-sheen"
                >
                  <div>
                    <span className="text-[11px] text-[var(--color-coffee-umber)] font-black block mb-0.5 uppercase">
                      {t('common.rest', undefined, locale).toUpperCase()} · {tRarity(r.rarity, locale).toUpperCase()}
                    </span>
                    <h4 className="font-black text-base text-[var(--color-coffee-roast)] leading-snug">
                      {r.name}
                    </h4>
                    <p className="text-xs text-[var(--color-coffee-umber)] mt-1 line-clamp-2 leading-relaxed">
                      {r.description}
                    </p>
                  </div>
                  <div className="flex gap-3 text-xs font-black mt-3 pt-2 border-t border-[var(--color-coffee-umber)]/15">
                    <span className="text-[var(--color-energy)]">⚡ +{r.energy} {t('common.energy', undefined, locale)}</span>
                    <span className="text-[var(--color-coffee-roast)]">
                      ★ {r.joy >= 0 ? `+${r.joy}` : r.joy} {t('common.joy', undefined, locale)}
                    </span>
                    <span className="text-[var(--color-stress)]">
                      ⚠ {r.stress >= 0 ? `+${r.stress}` : r.stress} {t('common.stress', undefined, locale)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
