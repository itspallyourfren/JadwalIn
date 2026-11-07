// src/components/TechniqueCatalogView.tsx - Technique Catalog with Clear Differentiation of Real-World vs Fictional/Character Cards
import React, { useState } from 'react';
import { Zap, Sparkles, BookOpen, User, ArrowUpRight, Filter, ShieldAlert } from 'lucide-react';
import { getCardAsset } from '../data/assetMap';
import { EXCLUSIVE_TECHNIQUE_IDS } from '../engine/deck';
import teknikJson from '../data/teknik.json';
import teknikRealitaJson from '../data/teknik_realita.json';
import type { TechniqueData, TechniqueId, RealWorldTechnique } from '../data/types';

export interface TechniqueCatalogViewProps {
  onOpenRealWorld?: (techniqueId: TechniqueId) => void;
}

export type TechniqueKindFilter = 'ALL' | 'REAL_WORLD' | 'FICTIONAL';

export const TechniqueCatalogView: React.FC<TechniqueCatalogViewProps> = ({ onOpenRealWorld }) => {
  const allTeknik = teknikJson as TechniqueData[];
  const allRealWorld = teknikRealitaJson as RealWorldTechnique[];

  const [kindFilter, setKindFilter] = useState<TechniqueKindFilter>('ALL');
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId>(allTeknik[0]?.id ?? 'TEK_01');

  const isFictionalCard = (id: TechniqueId): boolean => {
    return EXCLUSIVE_TECHNIQUE_IDS.includes(id);
  };

  const realWorldCards = allTeknik.filter((t) => !isFictionalCard(t.id));
  const fictionalCards = allTeknik.filter((t) => isFictionalCard(t.id));

  const activeCard = allTeknik.find((t) => t.id === selectedCardId) ?? allTeknik[0];
  const activeRealWorldTheory = allRealWorld.find((r) => r.id === activeCard.id) ?? null;

  const getFictionalLore = (id: TechniqueId): { owner: string; role: string; desc: string } => {
    switch (id) {
      case 'TEK_23':
        return {
          owner: 'Fabian (CHR-04)',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Side Hustle mencerminkan keseharian Fabian yang aktif berjualan dan bisnis sampingan mahasiswa untuk meraup uang jajan.',
        };
      case 'TEK_24':
        return {
          owner: 'Sistem Kebut Semalam (SKS)',
          role: 'Mekanik Game Darurat Babak Akhir',
          desc: 'Kartu mekanik darurat game mahasiswa: Mengorbankan vitalitas ekstrem di babak akhir demi mengejar progres Tugas Akhir yang mepet.',
        };
      case 'TEK_36':
        return {
          owner: 'Bhumi (CHR-07)',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Adaptasi darurat skenario arsitektur Bhumi untuk mendesain ulang layout dan strategi saat menghadapi revisi dosen.',
        };
      case 'TEK_37':
        return {
          owner: 'Mahika (CHR-08)',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Protokol resusitasi gawat darurat keperawatan Mahika untuk memulihkan kondisi mental kritis sebelum kolaps.',
        };
      case 'TEK_38':
        return {
          owner: 'Rendra (CHR-09)',
          role: 'Kartu Eksklusif Karakter',
          desc: 'Taruhan peradilan semu psikologi teater Rendra: Menyamarkan kartu di tangan demi manuver taktik di sidang malam The Court.',
        };
      default:
        return {
          owner: 'Permainan Jadwal-In!',
          role: 'Kartu Khusus RPG',
          desc: 'Kartu mekanisme fiksi khusus permainan, bukan metode belajar di dunia nyata.',
        };
    }
  };

  const renderCardItem = (card: TechniqueData) => {
    const isSelected = selectedCardId === card.id;
    const isFictional = isFictionalCard(card.id);
    const cardImg = getCardAsset(card.id);

    return (
      <div
        key={card.id}
        onClick={() => setSelectedCardId(card.id)}
        className={`border-2 rounded-2xl p-3 flex flex-col justify-between transition-all cursor-pointer shadow-xs ${
          isSelected
            ? 'border-[#8C6D53] bg-[#EADBCE] ring-1 ring-[#8C6D53]'
            : 'border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#F5EFE6]'
        }`}
      >
        <div>
          {/* Card Image Box with Badge */}
          <div className="w-full aspect-[3/4] rounded-xl overflow-hidden mb-2 shadow-xs bg-[#EADBCE] border border-[#D4C3A3] relative">
            <img src={cardImg} alt={card.name} className="w-full h-full object-contain" />

            {/* Badges */}
            <span className="absolute top-1 left-1 text-[9px] font-black px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE]">
              {card.id}
            </span>

            <span
              className={`absolute top-1 right-1 text-[9px] font-black px-1.5 py-0.5 rounded shadow-xs ${
                isFictional
                  ? 'bg-[#B45309] text-[#FAF6EE]'
                  : 'bg-[#2D6A4F] text-[#FAF6EE]'
              }`}
            >
              {isFictional ? '🎭 Fiksi' : '📘 Nyata'}
            </span>
          </div>

          <h4 className="font-black text-[#3D2614] text-xs truncate leading-snug">
            {card.name}
          </h4>
        </div>

        <div className="flex justify-between items-center text-[11px] font-black mt-1.5 pt-1.5 border-t border-[#D4C3A3]/60">
          <span className="flex items-center gap-1 text-[#1D4ED8]">
            <Zap size={11} /> {card.energy}
          </span>
          <span className="text-[#8C6D53] text-[10px]">{card.rarity}</span>
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-hidden flex gap-5">
      {/* Kolom Kiri: Grid Kartu & Filter */}
      <div className="flex-1 flex flex-col gap-3 overflow-hidden">
        {/* Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-black text-[#8C6D53] uppercase tracking-wider mr-1">
            <Filter size={13} />
            <span>Kategori:</span>
          </div>
          {[
            { id: 'ALL' as TechniqueKindFilter, label: `Semua Kartu (${allTeknik.length})` },
            { id: 'REAL_WORLD' as TechniqueKindFilter, label: `📘 Teknik Ilmiah Nyata (${realWorldCards.length})` },
            { id: 'FICTIONAL' as TechniqueKindFilter, label: `🎭 Kartu Fiksi & Karakter (${fictionalCards.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setKindFilter(tab.id)}
              className={`flat-sheen px-3 py-1 rounded-lg text-xs font-black tracking-wide transition-colors cursor-pointer whitespace-nowrap border ${
                kindFilter === tab.id
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                  : 'bg-[#FAF6EE] text-[#6F5643] border-[#D4C3A3] hover:border-[#8C6D53] hover:text-[#3D2614]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Card Grid Area */}
        <div className="flex-1 overflow-y-auto pr-2 h-full max-h-[640px] space-y-4">
          {kindFilter === 'ALL' && (
            <>
              {/* Bagian 1: 33 Teknik Ilmiah Nyata */}
              <div>
                <div className="flex items-center justify-between mb-2.5 pb-1 border-b border-[#D4C3A3]/60">
                  <span className="text-xs font-black text-[#2D6A4F] uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen size={14} />
                    <span>33 Teknik Belajar Ilmiah & Manajemen Waktu (Sains Nyata)</span>
                  </span>
                  <span className="text-[11px] text-[#8C6D53] font-semibold">
                    Dapat diterapkan di dunia nyata
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-3.5">
                  {realWorldCards.map(renderCardItem)}
                </div>
              </div>

              {/* Bagian 2: 5 Kartu Fiksi Karakter & Game */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2.5 pb-1 border-b border-[#D4C3A3]/60">
                  <span className="text-xs font-black text-[#B45309] uppercase tracking-wider flex items-center gap-1.5">
                    <ShieldAlert size={14} />
                    <span>5 Kartu Fiksi Karakter & Mekanik Khusus Permainan (RPG)</span>
                  </span>
                  <span className="text-[11px] text-[#8C6D53] font-semibold">
                    Khusus cerita & simulasi game Jadwal-In!
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-3.5">
                  {fictionalCards.map(renderCardItem)}
                </div>
              </div>
            </>
          )}

          {kindFilter === 'REAL_WORLD' && (
            <div className="grid grid-cols-4 gap-3.5">
              {realWorldCards.map(renderCardItem)}
            </div>
          )}

          {kindFilter === 'FICTIONAL' && (
            <div className="grid grid-cols-4 gap-3.5">
              {fictionalCards.map(renderCardItem)}
            </div>
          )}
        </div>
      </div>

      {/* Kolom Kanan: Detail Card Inspection Sheet */}
      <div className="w-84 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col justify-between overflow-y-auto h-full max-h-[640px] shadow-sm shrink-0">
        <div className="space-y-3.5">
          {/* Card Poster Preview */}
          <div className="w-36 aspect-[3/4] mx-auto rounded-xl overflow-hidden shadow-xs border-2 border-[#D4C3A3] bg-[#EADBCE]">
            <img
              src={getCardAsset(activeCard.id)}
              alt={activeCard.name}
              className="w-full h-full object-contain"
            />
          </div>

          {/* Header Title & ID */}
          <div className="text-center border-b border-[#EADBCE] pb-2.5">
            <span className="text-[10px] font-black text-[#8C6D53] uppercase tracking-wider block">
              {activeCard.id} · Syarat Waktu: {activeCard.timeRequirement}
            </span>
            <h3 className="font-black text-lg text-[#3D2614] mt-0.5 leading-snug">
              {activeCard.name}
            </h3>

            {/* Classification Badge Banner */}
            <div className="mt-2 flex justify-center">
              {isFictionalCard(activeCard.id) ? (
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#B45309]/15 text-[#B45309] border border-[#B45309]/30">
                  🎭 Kartu Fiksi Karakter & Game
                </span>
              ) : (
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-[#2D6A4F]/15 text-[#2D6A4F] border border-[#2D6A4F]/30">
                  📘 Teknik Belajar Ilmiah Nyata
                </span>
              )}
            </div>
          </div>

          {/* Stat Matrix */}
          <div className="grid grid-cols-2 gap-2 text-xs font-black p-2.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3]">
            <span className="text-[#1D4ED8]">⚡ Energi: {activeCard.energy}</span>
            <span className="text-[#8C6D53]">★ {activeCard.rarity}</span>
            <span className="text-[#A21CAF]">📈 Progres: +{activeCard.progress}</span>
            <span className="text-[#2D6A4F]">📖 Paham: +{activeCard.understanding}</span>
          </div>

          {/* Efek Khusus */}
          {activeCard.specialEffect && activeCard.specialEffect !== 'Tidak Ada' ? (
            <div className="p-3 bg-[#EFE6D8] border border-[#C5B294] rounded-xl">
              <div className="flex items-center gap-1.5 text-[#5C3D28] text-xs font-black uppercase mb-1">
                <Sparkles size={14} className="text-[#B45309]" />
                <span>Efek Khusus Kartu</span>
              </div>
              <p className="text-xs text-[#3D2614] leading-relaxed font-semibold whitespace-pre-line">
                {activeCard.specialEffect}
              </p>
            </div>
          ) : (
            <p className="text-xs text-[#6F5643] italic bg-[#FAF6EE] p-3 rounded-xl border border-[#D4C3A3]">
              Tidak ada efek khusus tambahan pada kartu ini.
            </p>
          )}

          {/* Lore / Real World Connection Box */}
          {isFictionalCard(activeCard.id) ? (
            <div className="p-3 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-[#B45309] font-black">
                <ShieldAlert size={14} />
                <span>Konteks Karakter / Fiksi:</span>
              </div>
              <div className="font-bold text-[#3D2614]">
                {getFictionalLore(activeCard.id).role} — {getFictionalLore(activeCard.id).owner}
              </div>
              <p className="text-[#6F5643] leading-relaxed italic text-[11px]">
                {getFictionalLore(activeCard.id).desc}
              </p>
            </div>
          ) : (
            <div className="p-3 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] text-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[#2D6A4F] font-black flex items-center gap-1">
                  <User size={13} />
                  <span>Pencetus / Tokoh:</span>
                </span>
                <span className="font-bold text-[#3D2614] text-[11px] truncate max-w-[140px]">
                  {activeRealWorldTheory?.creator ?? 'Akademisi & Psikolog'}
                </span>
              </div>

              {onOpenRealWorld && activeRealWorldTheory && (
                <button
                  type="button"
                  onClick={() => onOpenRealWorld(activeCard.id)}
                  className="flat-sheen w-full py-1.5 rounded-lg bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] font-black text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <BookOpen size={13} />
                  <span>Buka Teori Sains Lengkap</span>
                  <ArrowUpRight size={13} />
                </button>
              )}
            </div>
          )}
        </div>

        <div className="pt-2 text-center text-xs text-[#8C6D53] border-t-2 border-[#EADBCE] mt-3 font-semibold">
          Klik kartu lain di grid untuk membaca efek lengkapnya.
        </div>
      </div>
    </div>
  );
};
