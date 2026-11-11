// src/components/bulletin/BulletinPageCards.tsx - Tab Halaman Suplemen Kartu (32 Patch Notes Interaktif)
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { SlidersHorizontal, Search, ArrowRight, TrendingUp } from 'lucide-react';
import { soundManager } from '../AudioPlayer';
import { CARD_PATCH_NOTES } from '../../data/patchNotesData';

export const BulletinPageCards: React.FC = () => {
  const [patchFilter, setPatchFilter] = useState<'ALL' | 'BUFF' | 'ADJUST' | 'REWORK'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const patchCounts = useMemo(() => ({
    ALL: CARD_PATCH_NOTES.length,
    BUFF: CARD_PATCH_NOTES.filter((n) => n.type === 'BUFF').length,
    ADJUST: CARD_PATCH_NOTES.filter((n) => n.type === 'ADJUST').length,
    REWORK: CARD_PATCH_NOTES.filter((n) => n.type === 'REWORK').length,
  }), []);

  const filteredPatchNotes = useMemo(() => {
    return CARD_PATCH_NOTES.filter((note) => {
      const matchType = patchFilter === 'ALL' || note.type === patchFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        note.name.toLowerCase().includes(q) ||
        note.reason.toLowerCase().includes(q) ||
        note.param.toLowerCase().includes(q);
      return matchType && matchQuery;
    });
  }, [patchFilter, searchQuery]);

  return (
    <motion.div
      key="page-cards"
      initial={{ opacity: 0, x: 18, rotate: 0.4 }}
      animate={{ opacity: 1, x: 0, rotate: 0 }}
      exit={{ opacity: 0, x: -18, rotate: -0.4 }}
      transition={{ duration: 0.2 }}
      className="h-full bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 shadow-md overflow-hidden"
    >
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 border-b-2 border-[#D4C3A3] pb-3 shrink-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-black uppercase tracking-wider text-[#7A583A] flex items-center gap-1 mr-1">
            <SlidersHorizontal size={14} /> Filter:
          </span>
          {(
            [
              { id: 'ALL', label: `Semua (${patchCounts.ALL})` },
              { id: 'BUFF', label: `Buff Penguatan (${patchCounts.BUFF})` },
              { id: 'ADJUST', label: `Penyesuaian (${patchCounts.ADJUST})` },
              { id: 'REWORK', label: `Rework (${patchCounts.REWORK})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                setPatchFilter(f.id);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer border-2 transition-all ${
                patchFilter === f.id
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-2xs'
                  : 'bg-[#F5EFE6] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#EADBCE]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="relative flex items-center min-w-[240px]">
          <Search size={16} className="absolute left-3 text-[#7A583A] pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama kartu (mis. Pomodoro, SKS)..."
            className="w-full pl-9 pr-8 py-1.5 rounded-xl bg-[#F5EFE6] border-2 border-[#D4C3A3] focus:border-[#3D2614] text-sm font-bold text-[#3D2614] placeholder:text-[#A38262] outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 text-xs font-black text-[#7A583A] hover:text-[#3D2614] cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {filteredPatchNotes.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center p-8">
          <p className="text-base font-bold text-[#7A583A]">
            Tidak ditemukan kartu dengan kata kunci &ldquo;{searchQuery}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto pr-1.5 custom-scrollbar grid grid-cols-1 md:grid-cols-2 gap-3 content-start">
          {filteredPatchNotes.map((note) => {
            const badgeStyle =
              note.type === 'BUFF'
                ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                : note.type === 'REWORK'
                ? 'bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]'
                : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]';

            return (
              <div
                key={note.name}
                className="bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 transition-colors shadow-2xs"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-base font-black text-[#3D2614] leading-snug">
                        {note.name}
                      </h5>
                      <span className="text-xs font-bold text-[#7A583A]">
                        Aspek: {note.param}
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase shrink-0 ${badgeStyle}`}>
                      {note.type}
                    </span>
                  </div>

                  <div className="bg-[#FAF6EE] border border-[#CBB59D] rounded-xl p-2.5 flex items-center gap-2 flex-wrap text-sm font-black">
                    <span className="text-[#991B1B] line-through">{note.before}</span>
                    <ArrowRight size={15} className="text-[#8C6D53] shrink-0" />
                    <span className="text-[#166534] flex items-center gap-1">
                      <TrendingUp size={15} className="shrink-0" />
                      <span>{note.after}</span>
                    </span>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed border-t border-dashed border-[#D4C3A3] pt-2">
                  {note.reason}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
