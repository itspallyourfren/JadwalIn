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
        className="w-[1120px] max-w-[95vw] select-none"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full shadow-2xl"
          innerClassName="p-7 flex flex-col gap-5"
        >
          <div className="flex justify-between items-center border-b border-[var(--color-glass-edge-soft)] pb-4">
            <div className="flex items-center gap-3">
              <Coffee size={24} className="text-[var(--color-understanding)]" />
              <div>
                <span className="text-xs font-black text-[var(--color-understanding)] tracking-wider uppercase">
                  PEMULIHAN STAMINA MAHASISWA
                </span>
                <h3 className="text-2xl font-black text-[var(--color-ink)] mt-0.5">
                  PILIH AKTIVITAS ISTIRAHAT
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer transition-colors"
            >
              <X size={22} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 my-2">
            {restOptions.map((r) => (
              <motion.div
                key={r.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSelect(r.id)}
                className="cursor-pointer"
              >
                <GlassPanel
                  shape="parallelogram"
                  tone="glass"
                  className="w-full h-full"
                  innerClassName="p-5 flex flex-col justify-between min-h-[175px]"
                >
                  <div>
                    <span className="text-xs text-[var(--color-ink-muted)] font-black block mb-1">
                      ISTIRAHAT · {r.rarity.toUpperCase()}
                    </span>
                    <h4 className="font-black text-lg text-[var(--color-ink)] leading-snug">
                      {r.name}
                    </h4>
                    <p className="text-sm text-[var(--color-ink-muted)] mt-1.5 line-clamp-3 leading-relaxed">
                      {r.description}
                    </p>
                  </div>
                  <div className="flex gap-3 text-sm font-black mt-3 pt-2.5 border-t border-[var(--color-glass-edge-soft)]">
                    <span className="text-[var(--color-energy)]">⚡ +{r.energy}</span>
                    <span className="text-[var(--color-joy)]">
                      ★ {r.joy >= 0 ? `+${r.joy}` : r.joy}
                    </span>
                    <span className="text-[var(--color-stress)]">
                      ⚠ {r.stress >= 0 ? `+${r.stress}` : r.stress}
                    </span>
                  </div>
                </GlassPanel>
              </motion.div>
            ))}
          </div>
        </GlassPanel>
      </motion.div>
    </ModalBackdrop>
  );
};
