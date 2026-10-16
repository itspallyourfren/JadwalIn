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
        className="w-[820px]"
      >
        <GlassPanel
          shape="cutBoth"
          tone="glass-strong"
          className="w-full"
          innerClassName="p-6 flex flex-col gap-4"
        >
          <div className="flex justify-between items-center border-b border-[var(--color-glass-edge-soft)] pb-3">
            <div className="flex items-center gap-2.5">
              <Coffee size={18} className="text-[var(--color-understanding)]" />
              <div>
                <span className="text-[11px] font-bold text-[var(--color-understanding)] tracking-wider uppercase">
                  PEMULIHAN STAMINA MAHASISWA
                </span>
                <h3 className="text-xl font-black text-[var(--color-ink)]">
                  PILIH AKTIVITAS ISTIRAHAT
                </h3>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded hover:bg-white/10 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 my-2">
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
                  innerClassName="p-4 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[11px] text-[var(--color-ink-muted)] font-bold block mb-1">
                      ISTIRAHAT · {r.rarity}
                    </span>
                    <h4 className="font-black text-sm text-[var(--color-ink)]">
                      {r.name}
                    </h4>
                    <p className="text-[11px] text-[var(--color-ink-muted)] mt-1 line-clamp-2 leading-relaxed">
                      {r.description}
                    </p>
                  </div>
                  <div className="flex gap-2 text-[11px] font-bold mt-3 pt-2 border-t border-[var(--color-glass-edge-soft)]">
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
