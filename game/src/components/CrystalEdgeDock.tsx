// src/components/CrystalEdgeDock.tsx - Vertical Sharp Crystal Dock for Secondary Controls
import React from 'react';
import { motion } from 'framer-motion';
import { Layers, ScrollText, Pause, BookOpen, HelpCircle } from 'lucide-react';
import { soundManager } from './AudioPlayer';

export interface CrystalEdgeDockProps {
  onOpenDeck: () => void;
  onOpenLog: () => void;
  onOpenDossier: () => void;
  onOpenPause: () => void;
  onOpenHelp?: () => void;
  id?: string;
}

const CrystalEdgeDockComponent: React.FC<CrystalEdgeDockProps> = ({
  onOpenDeck,
  onOpenLog,
  onOpenDossier,
  onOpenPause,
  onOpenHelp,
  id,
}) => {
  const dockItems = [
    { label: 'DOSSIER', key: 'TAB', icon: BookOpen, action: onOpenDossier, accent: 'text-amber-400' },
    { label: 'DECK', key: 'D', icon: Layers, action: onOpenDeck, accent: 'text-sky-300' },
    { label: 'LOG', key: 'L', icon: ScrollText, action: onOpenLog, accent: 'text-sky-300' },
    { label: 'BANTUAN', key: 'H', icon: HelpCircle, action: onOpenHelp ?? (() => {}), accent: 'text-emerald-400' },
    { label: 'JEDA', key: 'ESC', icon: Pause, action: onOpenPause, accent: 'text-rose-300' },
  ];

  return (
    <div
      id={id ?? 'tutorial-edge-dock'}
      className="absolute right-3 bottom-24 z-30 flex flex-col gap-2 select-none pointer-events-auto"
    >
      {/* Outer Dock Panel: Faceted Crystal Chamfered Frame */}
      <div
        className="bg-gradient-to-b from-[#0a2355]/95 via-[#061638]/95 to-[#020816]/98 border border-sky-400/50 p-2.5 flex flex-col gap-2.5 shadow-[0_10px_35px_rgba(2,8,22,0.85),0_0_15px_rgba(56,189,248,0.25)] relative"
        style={{
          clipPath: 'polygon(8px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 8px)',
        }}
      >
        {/* Top Crystal Accent Notch */}
        <div className="absolute top-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-sky-300 to-transparent opacity-80" />

        {dockItems.map((item) => {
          const Icon = item.icon;
          return (
            <motion.button
              key={item.label}
              whileHover={{ x: -4, scale: 1.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                soundManager.playSfx('click');
                item.action();
              }}
              className="w-18 h-18 bg-white/5 hover:bg-sky-500/20 border border-sky-400/30 hover:border-amber-400/80 flex flex-col items-center justify-center gap-1 text-sky-200 hover:text-white transition-all cursor-pointer group relative shadow-md"
              style={{
                clipPath: 'polygon(6px 0%, 100% 0%, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0% 100%, 0% 6px)',
              }}
              title={`${item.label} (Shortcut: ${item.key})`}
            >
              <Icon size={24} className={`group-hover:scale-115 transition-transform ${item.accent}`} />
              <span className="text-xs font-black tracking-wider leading-none mt-0.5">{item.label}</span>
              <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-[#020816] border border-sky-400/60 text-xs text-sky-300 font-extrabold shadow-sm leading-none">
                {item.key}
              </span>
            </motion.button>
          );
        })}

        {/* Bottom Crystal Accent Notch */}
        <div className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
      </div>
    </div>
  );
};

export const CrystalEdgeDock = React.memo(CrystalEdgeDockComponent);
