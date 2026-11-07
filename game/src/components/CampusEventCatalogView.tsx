// src/components/CampusEventCatalogView.tsx - Master-Detail Browser for 20 Campus Events & Dual Choices
import React, { useState } from 'react';
import {
  Sparkles,
  Paperclip,
  Pin,
  Clock,
  Zap,
  Smile,
  Flame,
  BookOpen,
  TrendingUp,
  Target,
  Search,
  Filter,
} from 'lucide-react';
import eventJson from '../data/event_kampus.json';
import type { CampusEventData, EventId, CampusEventChoice } from '../data/types';
import { EVENT_CONDITION_DISPLAY, parseSpecialStatus } from '../engine/campusEvent';

export const CampusEventCatalogView: React.FC = () => {
  const allEvents = eventJson as unknown as CampusEventData[];
  const [selectedEventId, setSelectedEventId] = useState<EventId>(allEvents[0]?.id ?? 'EVT_01');
  const [waktuFilter, setWaktuFilter] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredEvents = allEvents.filter((e) => {
    const matchesWaktu = waktuFilter === 'Semua' || e.waktuPemicu === waktuFilter;
    const matchesSearch =
      searchQuery.trim() === '' ||
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.narrative.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.choiceA.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.choiceB.label.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesWaktu && matchesSearch;
  });

  const activeEvent =
    allEvents.find((e) => e.id === selectedEventId) ?? filteredEvents[0] ?? allEvents[0];

  const renderChoiceCard = (
    choice: CampusEventChoice,
    optionLetter: 'A' | 'B',
    tapeColor: string,
    tapeBorder: string,
    tapeRotate: string,
    isAmberTone: boolean
  ) => {
    return (
      <div
        className={`h-full p-4 pt-5 rounded-2xl border-2 flex flex-col justify-between gap-3 relative overflow-hidden shadow-xs ${
          isAmberTone
            ? 'border-[#E4C59E] bg-[#FFFBF5]'
            : 'border-[#D9C7B5] bg-[#F9F5EF]'
        }`}
      >
        {/* Visual Washi Tape Top */}
        <div
          className={`absolute top-0 left-5 w-20 h-2.5 ${tapeColor} border-b ${tapeBorder} ${tapeRotate} rounded-b pointer-events-none`}
        />

        {/* Visual Clip / Pin Top Right */}
        <div className="absolute top-1 right-4 z-10 pointer-events-none">
          {optionLetter === 'A' ? (
            <Paperclip size={20} className="text-[#CFA877] rotate-[12deg]" />
          ) : (
            <Pin size={18} className="text-[#8C6D53] fill-[#8C6D53] rotate-[-15deg]" />
          )}
        </div>

        {/* Watermark Letter */}
        <span
          className={`absolute -bottom-5 -right-1 text-[90px] font-black pointer-events-none select-none leading-none z-0 ${
            isAmberTone ? 'text-[#CFA877]/12' : 'text-[#8C6D53]/10'
          }`}
        >
          {optionLetter}
        </span>

        {/* Content Body */}
        <div className="relative z-10 space-y-2.5">
          {/* Option Title */}
          <div className="border-b border-[#D4C3A3]/40 pb-2">
            <span className="text-[10px] font-black text-[#8C6D53] uppercase tracking-wider block">
              PILIHAN {optionLetter}
            </span>
            <h4 className="font-black text-sm text-[#3D2614] leading-snug mt-0.5">
              {choice.label || choice.text}
            </h4>
          </div>

          {/* Thought Box */}
          {choice.thought && (
            <div
              className={`p-2.5 rounded-xl border text-xs italic font-semibold leading-relaxed text-[#5C3D28] ${
                isAmberTone
                  ? 'bg-[#FBEEDC]/80 border-[#E4C59E]/50'
                  : 'bg-[#F1E6D8]/80 border-[#D9C7B5]/60'
              }`}
            >
              "{choice.thought}"
            </div>
          )}

          {/* Stat Matrix Grid */}
          <div>
            <span className="text-[10px] font-black text-[#8C6D53] uppercase tracking-wider block mb-1">
              Dampak Terhadap Karakter & Tugas:
            </span>
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-black">
              <span
                className={`flex items-center gap-1 p-1.5 rounded-lg bg-[#FAF6EE] border border-[#D4C3A3] ${
                  choice.energy >= 0 ? 'text-[#1D4ED8]' : 'text-[#B91C1C]'
                }`}
              >
                <Zap size={11} /> Energi: {choice.energy > 0 ? `+${choice.energy}` : choice.energy}
              </span>

              <span
                className={`flex items-center gap-1 p-1.5 rounded-lg bg-[#FAF6EE] border border-[#D4C3A3] ${
                  choice.joy >= 0 ? 'text-[#B45309]' : 'text-[#6F5643]'
                }`}
              >
                <Smile size={11} /> Joy: {choice.joy > 0 ? `+${choice.joy}` : choice.joy}
              </span>

              <span
                className={`flex items-center gap-1 p-1.5 rounded-lg bg-[#FAF6EE] border border-[#D4C3A3] ${
                  choice.stress <= 0 ? 'text-[#2D6A4F]' : 'text-[#B91C1C]'
                }`}
              >
                <Flame size={11} /> Stres: {choice.stress > 0 ? `+${choice.stress}` : choice.stress}
              </span>

              <span
                className={`flex items-center gap-1 p-1.5 rounded-lg bg-[#FAF6EE] border border-[#D4C3A3] ${
                  choice.understanding >= 0 ? 'text-[#2D6A4F]' : 'text-[#B91C1C]'
                }`}
              >
                <BookOpen size={11} /> Paham: {choice.understanding > 0 ? `+${choice.understanding}` : choice.understanding}
              </span>
            </div>

            {/* Progres Tugas */}
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-black p-1.5 rounded-lg bg-[#FAF6EE] border border-[#D4C3A3]">
              <span className="text-[#6F5643] flex items-center gap-1">
                <TrendingUp size={11} className="text-[#A21CAF]" /> Progres Tugas
              </span>
              <span className={choice.progress >= 0 ? 'text-[#A21CAF]' : 'text-[#B91C1C]'}>
                {choice.progress > 0 ? `+${choice.progress} Poin` : `${choice.progress} Poin`}
              </span>
            </div>

            {/* Target Scope */}
            {choice.targetScope && choice.targetScope !== 'Tidak Ada' && (
              <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#5C3D28] font-bold p-1 rounded-md bg-[#EADBCE]/50 border border-[#D4C3A3]">
                <Target size={11} className="text-[#8C6D53] shrink-0" />
                <span className="truncate">Sasaran: {choice.targetScope}</span>
              </div>
            )}
          </div>

          {/* Buff / Debuff Status Box */}
          {choice.specialStatus && choice.specialStatus !== 'Tidak Ada' && (() => {
            const cond = parseSpecialStatus(choice.specialStatus, 1);
            const condDisplay = cond ? EVENT_CONDITION_DISPLAY[cond.key] : undefined;
            return (
              <div className="p-2.5 bg-[#EFE6D8] border border-[#C5B294] rounded-xl text-[11px] leading-relaxed">
                <div className="flex items-center justify-between gap-1 text-[#5C3D28] font-black uppercase text-[10px] mb-1">
                  <span className="flex items-center gap-1">
                    <Sparkles size={12} className="text-[#B45309]" />
                    <span>Efek Kondisi & Status: {condDisplay?.title ?? cond?.name ?? ''}</span>
                  </span>
                  {cond && (
                    <span className="px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE]">
                      {cond.durationTurns} Babak
                    </span>
                  )}
                </div>
                <p className="text-[#3D2614] font-semibold">
                  {condDisplay?.desc ?? choice.specialStatus}
                </p>
              </div>
            );
          })()}
        </div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-hidden flex gap-5">
      {/* Kolom Kiri: Master List 20 Event Kampus */}
      <div className="w-80 flex flex-col gap-3 overflow-hidden shrink-0">
        {/* Search & Waktu Filter */}
        <div className="space-y-2 shrink-0">
          <div className="relative">
            <Search size={14} className="text-[#8C6D53] absolute left-2.5 top-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari judul event kampus..."
              className="w-full bg-[#FAF6EE] border border-[#D4C3A3] focus:border-[#8C6D53] rounded-xl py-1.5 pl-8 pr-3 text-xs text-[#3D2614] placeholder-[#8C6D53]/60 focus:outline-hidden"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            <Filter size={12} className="text-[#8C6D53] shrink-0" />
            {['Semua', 'Bebas', 'Pagi', 'Siang', 'Malam'].map((waktu) => (
              <button
                key={waktu}
                type="button"
                onClick={() => setWaktuFilter(waktu)}
                className={`flat-sheen px-2.5 py-0.5 rounded-lg text-[11px] font-black tracking-wide transition-colors cursor-pointer whitespace-nowrap border ${
                  waktuFilter === waktu
                    ? 'bg-[#3D2614] text-[#FAF6EE] border-[#8C6D53]'
                    : 'bg-[#FAF6EE] text-[#6F5643] border-[#D4C3A3] hover:border-[#8C6D53]'
                }`}
              >
                {waktu}
              </button>
            ))}
          </div>
        </div>

        {/* List of 20 Events */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-2 h-full max-h-[640px]">
          {filteredEvents.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#8C6D53] bg-[#FAF6EE] rounded-xl border border-[#D4C3A3]">
              Tidak ada event yang cocok dengan pencarian.
            </div>
          ) : (
            filteredEvents.map((item) => {
              const isSelected = activeEvent.id === item.id;
              const eventIndex = allEvents.findIndex((e) => e.id === item.id) + 1;

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedEventId(item.id)}
                  className={`border-2 rounded-xl p-3 transition-all cursor-pointer shadow-xs ${
                    isSelected
                      ? 'border-[#8C6D53] bg-[#EADBCE] ring-1 ring-[#8C6D53]'
                      : 'border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#F5EFE6]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE]">
                      Dilema #{eventIndex}
                    </span>
                    <span className="text-[10px] font-bold text-[#8C6D53] flex items-center gap-0.5">
                      <Clock size={10} /> {item.waktuPemicu}
                    </span>
                  </div>

                  <h4 className="font-black text-[#3D2614] text-xs leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Kolom Kanan: Dossier & Dual Comparator (Side-by-Side Pilihan A vs B) */}
      <div className="flex-1 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col justify-between overflow-y-auto h-full max-h-[640px] shadow-sm">
        <div className="space-y-4">
          {/* Header Dossier */}
          <div className="border-b-2 border-[#EADBCE] pb-3 flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#8C6D53]/20 text-[#5C3D28] uppercase tracking-wider">
                  DILEMA KAMPUS
                </span>
                <span className="text-xs text-[#8C6D53]">·</span>
                <span className="text-xs text-[#6F5643] font-bold">
                  Ketersediaan: {activeEvent.chapter}
                </span>
              </div>
              <h3 className="font-black text-xl text-[#3D2614] leading-snug">
                {activeEvent.title}
              </h3>
            </div>

            <div className="text-right shrink-0">
              <span className="px-3 py-1 rounded-lg bg-[#FAF6EE] border border-[#D4C3A3] text-xs font-black text-[#5C3D28] uppercase tracking-wider block">
                Waktu: {activeEvent.waktuPemicu}
              </span>
            </div>
          </div>

          {/* Narasi Cerita Situasi Kampus */}
          <div className="p-3.5 bg-[#FAF6EE] rounded-xl border border-[#D4C3A3]">
            <span className="text-[10px] font-black text-[#8C6D53] uppercase tracking-wider block mb-1">
              Catatan Situasi Lapangan:
            </span>
            <p className="text-xs text-[#3D2614] font-medium italic leading-relaxed">
              "{activeEvent.narrative}"
            </p>
          </div>

          {/* Dual Notebook Comparator: Side-by-Side Pilihan A & Pilihan B */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-black text-[#8C6D53] uppercase tracking-wider">
                Perbandingan Konsekuensi Pilihan Keputusan
              </span>
              <span className="text-[11px] text-[#6F5643] font-semibold italic">
                Pilih dengan bijak sesuai kondisi vitalitasmu
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {renderChoiceCard(
                activeEvent.choiceA,
                'A',
                'bg-[#E4C59E]/75',
                'border-[#CFA877]/60',
                'rotate-[-1deg]',
                true
              )}
              {renderChoiceCard(
                activeEvent.choiceB,
                'B',
                'bg-[#D9C7B5]/85',
                'border-[#B8A28E]/60',
                'rotate-[1deg]',
                false
              )}
            </div>
          </div>
        </div>

        <div className="pt-3 text-center text-xs text-[#8C6D53] border-t-2 border-[#EADBCE] mt-4 font-semibold">
          Dilema kampus muncul secara situasional saat pergantian babak aktif dalam perkuliahan.
        </div>
      </div>
    </div>
  );
};
