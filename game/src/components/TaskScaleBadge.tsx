// src/components/TaskScaleBadge.tsx - Reusable Task Scale Badge & Styling Helper
import React from 'react';
import type { TaskScale } from '../data/types';

export interface TaskScaleBadgeConfig {
  label: string;
  symbol: string;
  badgeClass: string;
  textClass: string;
  burden: number;
}

export function getTaskScaleBadge(scale: TaskScale): TaskScaleBadgeConfig {
  switch (scale) {
    case 'Kecil':
      return {
        label: 'Kecil',
        symbol: '●',
        badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-300',
        textClass: 'text-emerald-800',
        burden: 1,
      };
    case 'Sedang':
      return {
        label: 'Sedang',
        symbol: '●●',
        badgeClass: 'bg-blue-50 text-blue-800 border-blue-300',
        textClass: 'text-blue-800',
        burden: 2,
      };
    case 'Besar':
      return {
        label: 'Besar',
        symbol: '▲',
        badgeClass: 'bg-orange-50 text-orange-900 border-orange-300',
        textClass: 'text-orange-900',
        burden: 3,
      };
    case 'Tugas Akhir':
      return {
        label: 'Tugas Akhir',
        symbol: '★',
        badgeClass: 'bg-[#FEF3C7] text-[#78350F] border-[#F59E0B] shadow-xs',
        textClass: 'text-[#92400E]',
        burden: 4,
      };
  }
}

export const TaskScaleBadge: React.FC<{
  scale: TaskScale;
  className?: string;
  showBurden?: boolean;
}> = ({ scale, className = '', showBurden = false }) => {
  const conf = getTaskScaleBadge(scale);
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-black tracking-wider uppercase border ${conf.badgeClass} ${className}`}
    >
      <span>{conf.symbol}</span>
      <span>{scale === 'Tugas Akhir' ? 'SKRIPSI' : conf.label.toUpperCase()}</span>
      {showBurden && <span className="opacity-80 font-bold">(+{conf.burden})</span>}
    </span>
  );
};
