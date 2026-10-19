// src/components/FloatingNumbersFx.tsx - Anime Combat-Style Floating Action Text & Numbers
import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, BookOpen, Zap, Smile, Flame, CheckCircle2 } from 'lucide-react';

export interface FloatingItem {
  id: string;
  batchId?: string;
  text: string;
  type: 'gain' | 'loss' | 'stress' | 'progress' | 'info';
  x?: number;
  y?: number;
}

export interface FloatingNumbersFxProps {
  items: FloatingItem[];
  onCompleteItem?: (id: string) => void;
  onCompleteBatch?: (batchId: string) => void;
}

interface RenderBatch {
  batchId: string;
  items: FloatingItem[];
}

function getBadgeConfig(item: FloatingItem) {
  const text = item.text;

  // 1. Progres Tugas
  if (text.includes('Progres') || item.type === 'progress') {
    return {
      bg: 'bg-gradient-to-r from-cyan-950/90 to-[#041624]/90',
      border: 'border-cyan-400/70',
      text: 'text-cyan-200',
      icon: <Sparkles size={14} className="text-cyan-300 shrink-0" />,
    };
  }

  // 2. Pemahaman Matkul
  if (text.includes('Pemahaman')) {
    return {
      bg: 'bg-gradient-to-r from-emerald-950/90 to-[#041624]/90',
      border: 'border-emerald-400/70',
      text: 'text-emerald-200',
      icon: <BookOpen size={14} className="text-emerald-300 shrink-0" />,
    };
  }

  // 3. Stres (Positif = Bahaya, Negatif = Lega)
  if (text.includes('Stres') || item.type === 'stress') {
    const isRelief = text.startsWith('-');
    if (isRelief) {
      return {
        bg: 'bg-gradient-to-r from-teal-950/90 to-[#041624]/90',
        border: 'border-teal-400/70',
        text: 'text-teal-200',
        icon: <CheckCircle2 size={14} className="text-teal-300 shrink-0" />,
      };
    }
    return {
      bg: 'bg-gradient-to-r from-rose-950/95 to-[#1a050d]/90',
      border: 'border-rose-500/70',
      text: 'text-rose-200',
      icon: <Flame size={14} className="text-rose-400 shrink-0" />,
    };
  }

  // 4. Energi
  if (text.includes('Energi')) {
    const isGain = text.startsWith('+') || item.type === 'gain';
    if (isGain) {
      return {
        bg: 'bg-gradient-to-r from-sky-950/90 to-[#041624]/90',
        border: 'border-sky-400/70',
        text: 'text-sky-200',
        icon: <Zap size={14} className="text-sky-300 shrink-0" />,
      };
    }
    return {
      bg: 'bg-gradient-to-r from-amber-950/90 to-[#1e1303]/90',
      border: 'border-amber-400/70',
      text: 'text-amber-200',
      icon: <Zap size={14} className="text-amber-300 shrink-0" />,
    };
  }

  // 5. Joy
  if (text.includes('Joy')) {
    const isGain = text.startsWith('+') || item.type === 'gain';
    return {
      bg: isGain
        ? 'bg-gradient-to-r from-yellow-950/90 to-[#1e1704]/90'
        : 'bg-gradient-to-r from-amber-950/90 to-[#1e1303]/90',
      border: isGain ? 'border-yellow-400/70' : 'border-amber-400/70',
      text: isGain ? 'text-yellow-200' : 'text-amber-300',
      icon: <Smile size={14} className={isGain ? 'text-yellow-300 shrink-0' : 'text-amber-300 shrink-0'} />,
    };
  }

  // Fallback
  if (item.type === 'gain') {
    return {
      bg: 'bg-gradient-to-r from-emerald-950/90 to-[#041624]/90',
      border: 'border-emerald-400/70',
      text: 'text-emerald-200',
      icon: <Sparkles size={14} className="text-emerald-300 shrink-0" />,
    };
  }
  if (item.type === 'loss') {
    return {
      bg: 'bg-gradient-to-r from-amber-950/90 to-[#1e1303]/90',
      border: 'border-amber-400/70',
      text: 'text-amber-200',
      icon: <Zap size={14} className="text-amber-300 shrink-0" />,
    };
  }
  return {
    bg: 'bg-[#061638]/90',
    border: 'border-blue-400/50',
    text: 'text-blue-100',
    icon: <Sparkles size={14} className="text-blue-300 shrink-0" />,
  };
}

export const FloatingNumbersFx: React.FC<FloatingNumbersFxProps> = ({
  items,
  onCompleteItem,
  onCompleteBatch,
}) => {
  const batches = useMemo(() => {
    const map = new Map<string, FloatingItem[]>();
    for (const item of items) {
      const bId =
        item.batchId ??
        (item.id.startsWith('fx-') || item.id.startsWith('b-')
          ? item.id.split('-').slice(0, 2).join('-')
          : item.id);
      const list = map.get(bId) ?? [];
      list.push(item);
      map.set(bId, list);
    }
    const result: RenderBatch[] = [];
    map.forEach((batchItems, batchId) => {
      result.push({ batchId, items: batchItems });
    });
    return result;
  }, [items]);

  const handleBatchComplete = (batch: RenderBatch) => {
    if (onCompleteBatch) {
      onCompleteBatch(batch.batchId);
    }
    if (onCompleteItem) {
      batch.items.forEach((it) => onCompleteItem(it.id));
    }
  };

  return (
    <div className="absolute inset-x-0 top-[34%] pointer-events-none z-[100] flex flex-col items-center justify-center">
      <AnimatePresence>
        {batches.map((batch) => (
          <motion.div
            key={batch.batchId}
            initial={{ opacity: 0, y: 16, scale: 0.92 }}
            animate={{
              opacity: [0, 1, 1, 0],
              y: [16, -12, -28, -52],
              scale: [0.92, 1.02, 1, 0.96],
            }}
            transition={{
              duration: 1.45,
              times: [0, 0.16, 0.76, 1],
              ease: 'easeOut',
            }}
            onAnimationComplete={() => handleBatchComplete(batch)}
            className="absolute flex flex-row items-center justify-center gap-3.5 md:gap-4 flex-wrap max-w-4xl px-4 pointer-events-none select-none transform-gpu"
          >
            {batch.items.map((item) => {
              const cfg = getBadgeConfig(item);
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.5)] whitespace-nowrap select-none font-black text-xs md:text-sm tracking-wide shrink-0 ${cfg.bg} ${cfg.border} ${cfg.text}`}
                >
                  {cfg.icon}
                  <span className="drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">{item.text}</span>
                </div>
              );
            })}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
