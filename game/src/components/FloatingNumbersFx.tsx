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

  // 1. Progres Tugas (🟣 Pink Magenta: #FF73FE)
  if (text.includes('Progres') || item.type === 'progress') {
    return {
      bg: 'bg-[#FF73FE]/15',
      border: 'border-[#FF73FE]',
      text: 'text-[#C026D3]',
      icon: <Sparkles size={14} className="text-[#C026D3] shrink-0" />,
    };
  }

  // 2. Pemahaman Matkul (🟠 Oranye Salmón: #FF976A)
  if (text.includes('Pemahaman')) {
    return {
      bg: 'bg-[#FF976A]/15',
      border: 'border-[#FF976A]',
      text: 'text-[#C2410C]',
      icon: <BookOpen size={14} className="text-[#C2410C] shrink-0" />,
    };
  }

  // 3. Stres (🔴 Merah: #FF3600, Negatif = Lega Hijau)
  if (text.includes('Stres') || item.type === 'stress') {
    const isRelief = text.startsWith('-');
    if (isRelief) {
      return {
        bg: 'bg-[#E8F5E9]',
        border: 'border-[#2D6A4F]',
        text: 'text-[#1B4332]',
        icon: <CheckCircle2 size={14} className="text-[#2D6A4F] shrink-0" />,
      };
    }
    return {
      bg: 'bg-[#FF3600]/15',
      border: 'border-[#FF3600]',
      text: 'text-[#FF3600]',
      icon: <Flame size={14} className="text-[#FF3600] shrink-0" />,
    };
  }

  // 4. Energi (🔵 Biru: #5170FF)
  if (text.includes('Energi')) {
    const isGain = text.startsWith('+') || item.type === 'gain';
    if (isGain) {
      return {
        bg: 'bg-[#5170FF]/15',
        border: 'border-[#5170FF]',
        text: 'text-[#5170FF]',
        icon: <Zap size={14} className="text-[#5170FF] shrink-0" />,
      };
    }
    return {
      bg: 'bg-[#F5EFE6]',
      border: 'border-[#8C6D53]',
      text: 'text-[#3D2614]',
      icon: <Zap size={14} className="text-[#8C6D53] shrink-0" />,
    };
  }

  // 5. Joy (🟡 Kuning: #F0E714)
  if (text.includes('Joy')) {
    const isGain = text.startsWith('+') || item.type === 'gain';
    return {
      bg: isGain ? 'bg-[#F0E714]/25' : 'bg-[#F5EFE6]',
      border: isGain ? 'border-[#F0E714]' : 'border-[#8C6D53]',
      text: isGain ? 'text-[#854D0E]' : 'text-[#6F5643]',
      icon: <Smile size={14} className={isGain ? 'text-[#854D0E] shrink-0' : 'text-[#8C6D53] shrink-0'} />,
    };
  }

  // Fallback
  if (item.type === 'gain') {
    return {
      bg: 'bg-[#E8F5E9]',
      border: 'border-[#2D6A4F]',
      text: 'text-[#1B4332]',
      icon: <Sparkles size={14} className="text-[#2D6A4F] shrink-0" />,
    };
  }
  if (item.type === 'loss') {
    return {
      bg: 'bg-[#F5EFE6]',
      border: 'border-[#8C6D53]',
      text: 'text-[#3D2614]',
      icon: <Zap size={14} className="text-[#8C6D53] shrink-0" />,
    };
  }
  return {
    bg: 'bg-[#FAF6EE]',
    border: 'border-[#8C6D53]',
    text: 'text-[#3D2614]',
    icon: <Sparkles size={14} className="text-[#8C6D53] shrink-0" />,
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
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border-2 shadow-sm whitespace-nowrap select-none font-black text-xs md:text-sm tracking-wide shrink-0 ${cfg.bg} ${cfg.border} ${cfg.text}`}
                >
                  {cfg.icon}
                  <span>{item.text}</span>
                </div>
              );
            })}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
