// src/components/RestCatalogView.tsx - Master-Detail Browser for 12 Rest Outcomes
import React, { useState } from 'react';
import { Coffee, Zap, Smile, Flame, BookOpen, AlertCircle, Sparkles, Filter } from 'lucide-react';
import istirahatJson from '../data/istirahat.json';
import type { RestData, RestId, Rarity } from '../data/types';

export interface RestCatalogViewProps {
  onSelectRest?: (id: RestId) => void;
}

export const RestCatalogView: React.FC<RestCatalogViewProps> = () => {
  const allRests = istirahatJson as RestData[];
  const [selectedRestId, setSelectedRestId] = useState<RestId>(allRests[0]?.id ?? 'IST_01');
  const [selectedRarity, setSelectedRarity] = useState<Rarity | 'Semua'>('Semua');

  const filteredRests = selectedRarity === 'Semua'
    ? allRests
    : allRests.filter((r) => r.rarity === selectedRarity);

  const activeRest = allRests.find((r) => r.id === selectedRestId) ?? filteredRests[0] ?? allRests[0];

  const getRarityBadgeStyle = (rarity: Rarity) => {
    switch (rarity) {
      case 'Tinggi':
        return 'bg-[#2D6A4F]/15 text-[#2D6A4F] border-[#2D6A4F]/30';
      case 'Sedang':
        return 'bg-[#B45309]/15 text-[#B45309] border-[#B45309]/30';
      case 'Rendah':
        return 'bg-[#B91C1C]/15 text-[#B91C1C] border-[#B91C1C]/30';
      default:
        return 'bg-[#3D2614]/10 text-[#3D2614] border-[#3D2614]/20';
    }
  };

  const getRarityWeightLabel = (rarity: Rarity) => {
    switch (rarity) {
      case 'Tinggi':
        return 'Peluang Sering (35%)';
      case 'Sedang':
        return 'Peluang Sedang (20%)';
      case 'Rendah':
        return 'Peluang Jarang (10%)';
      default:
        return rarity;
    }
  };

  const getTimeSynergyBadge = (id: RestId) => {
    if (id === 'IST_01') return { label: '☀️ Bonus Siang (+4 ⚡, -2 💥)', tone: 'bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/30' };
    if (id === 'IST_02') return { label: '🌙 Efek 1.5x Malam (+15 ⚡, -9 💥)', tone: 'bg-[#6366F1]/15 text-[#4338CA] border-[#6366F1]/30' };
    if (id === 'IST_03') return { label: '⚠️ Risiko: Skip 1 Babak Instan', tone: 'bg-[#EF4444]/15 text-[#B91C1C] border-[#EF4444]/30' };
    if (id === 'IST_07') return { label: '🌙 Wajib Babak Malam', tone: 'bg-[#6366F1]/15 text-[#4338CA] border-[#6366F1]/30' };
    if (id === 'IST_08') return { label: '⚡ Kebal Efek Begadang 1 Hari', tone: 'bg-[#10B981]/15 text-[#047857] border-[#10B981]/30' };
    return null;
  };

  return (
    <div className="flex-1 overflow-hidden flex gap-5">
      {/* Kolom Kiri: Master List & Filter */}
      <div className="flex-1 flex flex-col gap-3 overflow-hidden">
        {/* Filter Rarity Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-black text-[#8C6D53] uppercase tracking-wider mr-1">
            <Filter size={13} />
            <span>Peluang:</span>
          </div>
          {(['Semua', 'Tinggi', 'Sedang', 'Rendah'] as const).map((rarity) => (
            <button
              key={rarity}
              type="button"
              onClick={() => setSelectedRarity(rarity)}
              className={`flat-sheen px-3 py-1 rounded-lg text-xs font-black tracking-wide transition-colors cursor-pointer whitespace-nowrap border ${
                selectedRarity === rarity
                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                  : 'bg-[#FAF6EE] text-[#6F5643] border-[#D4C3A3] hover:border-[#8C6D53] hover:text-[#3D2614]'
              }`}
            >
              {rarity} {rarity === 'Semua' ? `(${allRests.length})` : `(${allRests.filter((r) => r.rarity === rarity).length})`}
            </button>
          ))}
        </div>

        {/* Grid 12 Opsi Istirahat */}
        <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 md:grid-cols-3 gap-3.5 h-full max-h-[640px] content-start auto-rows-max">
          {filteredRests.map((item) => {
            const isSelected = activeRest.id === item.id;
            const synergy = getTimeSynergyBadge(item.id);

            return (
              <div
                key={item.id}
                onClick={() => setSelectedRestId(item.id)}
                className={`border-2 rounded-2xl p-3.5 flex flex-col justify-between transition-all cursor-pointer shadow-xs h-fit ${
                  isSelected
                    ? 'border-[#8C6D53] bg-[#EADBCE] ring-1 ring-[#8C6D53]'
                    : 'border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#F5EFE6]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE]">
                      Aksi #{allRests.findIndex((r) => r.id === item.id) + 1}
                    </span>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${getRarityBadgeStyle(item.rarity)}`}>
                      {item.rarity}
                    </span>
                  </div>

                  <h4 className="font-black text-[#3D2614] text-sm leading-snug line-clamp-1 mb-1">
                    {item.name}
                  </h4>

                  <p className="text-[11px] text-[#6F5643] italic line-clamp-1 mb-2">
                    "{item.description}"
                  </p>
                </div>

                <div>
                  {synergy && (
                    <div className={`text-[10px] font-black px-2 py-0.5 rounded-md border mb-2 truncate ${synergy.tone}`}>
                      {synergy.label}
                    </div>
                  )}

                  {/* Stat Impact Badges */}
                  <div className="grid grid-cols-3 gap-1 pt-2 border-t border-[#D4C3A3]/60 text-[11px] font-black">
                    <span className={`flex items-center gap-1 ${item.energy >= 0 ? 'text-[#1D4ED8]' : 'text-[#B91C1C]'}`}>
                      <Zap size={11} /> {item.energy > 0 ? `+${item.energy}` : item.energy}
                    </span>
                    <span className={`flex items-center gap-1 ${item.joy >= 0 ? 'text-[#B45309]' : 'text-[#6F5643]'}`}>
                      <Smile size={11} /> {item.joy > 0 ? `+${item.joy}` : item.joy}
                    </span>
                    <span className={`flex items-center gap-1 ${item.stress <= 0 ? 'text-[#2D6A4F]' : 'text-[#B91C1C]'}`}>
                      <Flame size={11} /> {item.stress > 0 ? `+${item.stress}` : item.stress}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Kolom Kanan: Detail Sheet Inspection */}
      <div className="w-84 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col justify-between overflow-y-auto h-full max-h-[640px] shadow-sm shrink-0">
        <div className="space-y-4">
          {/* Header Memo */}
          <div className="border-b-2 border-[#EADBCE] pb-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="p-1.5 rounded-lg bg-[#3D2614] text-[#FAF6EE]">
                <Coffee size={16} />
              </span>
              <span className="text-[11px] font-black text-[#8C6D53] uppercase tracking-wider">
                AKSI ISTIRAHAT SEJENAK
              </span>
            </div>
            <h3 className="font-black text-xl text-[#3D2614] leading-tight">
              {activeRest.name}
            </h3>
            <div className="flex items-center gap-2 mt-2">
              <span className={`text-xs font-black px-2.5 py-0.5 rounded-full border ${getRarityBadgeStyle(activeRest.rarity)}`}>
                ★ {getRarityWeightLabel(activeRest.rarity)}
              </span>
            </div>
          </div>

          {/* Flavor Quote */}
          <div className="p-3 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3]">
            <p className="text-xs text-[#5C3D28] font-semibold italic leading-relaxed">
              "{activeRest.description}"
            </p>
          </div>

          {/* Stat Impact Grid */}
          <div>
            <span className="text-[11px] font-black text-[#8C6D53] uppercase tracking-wider block mb-2">
              Dampak Terhadap Vitalitas
            </span>
            <div className="grid grid-cols-2 gap-2 text-xs font-black">
              <div className="p-2.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] flex items-center justify-between">
                <span className="text-[#6F5643] flex items-center gap-1.5">
                  <Zap size={13} className="text-[#1D4ED8]" /> ⚡ Energi
                </span>
                <span className={activeRest.energy >= 0 ? 'text-[#1D4ED8]' : 'text-[#B91C1C]'}>
                  {activeRest.energy > 0 ? `+${activeRest.energy}` : activeRest.energy}
                </span>
              </div>

              <div className="p-2.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] flex items-center justify-between">
                <span className="text-[#6F5643] flex items-center gap-1.5">
                  <Smile size={13} className="text-[#B45309]" /> 😊 Joy
                </span>
                <span className={activeRest.joy >= 0 ? 'text-[#B45309]' : 'text-[#6F5643]'}>
                  {activeRest.joy > 0 ? `+${activeRest.joy}` : activeRest.joy}
                </span>
              </div>

              <div className="p-2.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] flex items-center justify-between">
                <span className="text-[#6F5643] flex items-center gap-1.5">
                  <Flame size={13} className="text-[#B91C1C]" /> 💥 Stres
                </span>
                <span className={activeRest.stress <= 0 ? 'text-[#2D6A4F]' : 'text-[#B91C1C]'}>
                  {activeRest.stress > 0 ? `+${activeRest.stress}` : activeRest.stress}
                </span>
              </div>

              <div className="p-2.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] flex items-center justify-between">
                <span className="text-[#6F5643] flex items-center gap-1.5">
                  <BookOpen size={13} className="text-[#2D6A4F]" /> 📖 Paham
                </span>
                <span className="text-[#2D6A4F]">
                  +{activeRest.understanding}
                </span>
              </div>
            </div>
          </div>

          {/* Kotak Efek Khusus */}
          {activeRest.specialEffect && activeRest.specialEffect !== 'Tidak Ada' && (
            <div className="p-3.5 bg-[#EFE6D8] border border-[#C5B294] rounded-xl">
              <div className="flex items-center gap-1.5 text-[#5C3D28] text-xs font-black uppercase mb-1.5">
                <Sparkles size={14} className="text-[#B45309]" />
                <span>Efek & Sinergi Khusus</span>
              </div>
              <p className="text-xs text-[#3D2614] font-semibold leading-relaxed whitespace-pre-line">
                {activeRest.specialEffect}
              </p>
            </div>
          )}

          {/* Sinergi & Tips */}
          {getTimeSynergyBadge(activeRest.id) && (
            <div className="p-3 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3] flex items-start gap-2">
              <AlertCircle size={15} className="text-[#B45309] shrink-0 mt-0.5" />
              <p className="text-[11px] text-[#6F5643] font-medium leading-normal">
                {activeRest.id === 'IST_01' && 'Paling efektif diambil saat babak Siang untuk memulihkan total +9 Energi dan mengurangi -5 Stres.'}
                {activeRest.id === 'IST_02' && 'Paling efektif diambil pada babak Malam untuk pemulihan 1.5x lipat (+15 Energi, -9 Stres) dan mencegah penalti begadang.'}
                {activeRest.id === 'IST_03' && 'Hati-hati: Tidur kebablasan memberikan energi tinggi tapi memicu panik (+5 Stres) dan membuatmu terlambat 1 babak.'}
                {activeRest.id === 'IST_07' && 'Hanya bisa diperoleh atau terjadi jika kamu beristirahat di babak Malam.'}
                {activeRest.id === 'IST_08' && 'Sangat berharga untuk menangkal debuff kelelahan begadang pada cycle berikutnya.'}
              </p>
            </div>
          )}
        </div>

        <div className="pt-3 text-center text-xs text-[#8C6D53] border-t-2 border-[#EADBCE] mt-4 font-semibold">
          Hasil istirahat diundi secara adil saat kamu menekan tombol "Istirahat Sejenak".
        </div>
      </div>
    </div>
  );
};
