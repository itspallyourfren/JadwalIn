// src/screens/CharacterSelectScreen.tsx - PG-02 Hero Character Selection with School Utility & Student Notebook UI
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Check, X, ShieldAlert, Award } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { getCharacterAsset } from '../data/assetMap';
import karakterJson from '../data/karakter.json';
import type { CharacterData, CharacterId } from '../data/types';

// Flat Stationery Accessories (School Utility & Student Notebook)
const Paperclip: React.FC<{ className?: string; color?: string }> = ({ className = '', color = '#8C6D53' }) => (
  <svg viewBox="0 0 20 42" fill="none" className={`w-3.5 h-8 select-none pointer-events-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)] ${className}`}>
    <path d="M10 3 C5 3 3 6 3 12 L3 32 C3 37 6 40 10.5 40 C15 40 17.5 37 17.5 32 L17.5 10 C17.5 7 15.5 5 12 5 C8.5 5 7 7 7 10 L7 28 C7 30 8 31 10 31 C12 31 13 30 13 28 L13 11" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Personal Student Color Identity Palette
const CHARACTER_THEMES: Record<
  CharacterId,
  { primary: string; badgeBg: string; badgeText: string; photoBg: string }
> = {
  'CHR-01': { primary: '#0284C7', badgeBg: 'bg-[#E0F2FE]', badgeText: 'text-[#0369A1]', photoBg: 'bg-[#F0F9FF]' },
  'CHR-02': { primary: '#DB2777', badgeBg: 'bg-[#FCE7F3]', badgeText: 'text-[#9D174D]', photoBg: 'bg-[#FDF2F8]' },
  'CHR-03': { primary: '#7C3AED', badgeBg: 'bg-[#EDE9FE]', badgeText: 'text-[#5B21B6]', photoBg: 'bg-[#F5F3FF]' },
  'CHR-04': { primary: '#D97706', badgeBg: 'bg-[#FEF3C7]', badgeText: 'text-[#92400E]', photoBg: 'bg-[#FFFBEB]' },
  'CHR-05': { primary: '#16A34A', badgeBg: 'bg-[#DCFCE7]', badgeText: 'text-[#15803D]', photoBg: 'bg-[#F0FDF4]' },
  'CHR-06': { primary: '#4F46E5', badgeBg: 'bg-[#EEF2FF]', badgeText: 'text-[#3730A3]', photoBg: 'bg-[#F8FAFC]' },
};

interface CharacterSelectScreenProps {
  onSelectCharacter: (charId: CharacterId) => void;
  onBack: () => void;
}

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  onSelectCharacter,
  onBack,
}) => {
  const characters = karakterJson as CharacterData[];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showTraitModal, setShowTraitModal] = useState(false);

  const current = characters[selectedIdx];
  const currentAsset = getCharacterAsset(current.id);
  const currentTheme = CHARACTER_THEMES[current.id];

  const handleSelect = (idx: number) => {
    soundManager.playSfx('click');
    setSelectedIdx(idx);
  };

  const handleConfirm = () => {
    soundManager.playSfx('success');
    onSelectCharacter(current.id);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-12 py-8 bg-[var(--color-paper-cream)] overflow-hidden select-none">
      {/* Dynamic Backdrop based on Selected Character */}
      <div className="absolute inset-0 pointer-events-none">
        <CrystalBackdrop src={currentAsset.bg} />
      </div>

      {/* A. Top Header Plaque (High-Contrast Notebook Header) */}
      <div className="relative z-30 flex items-center justify-between pb-2 shrink-0">
        <div className="relative group">
          {/* Stacked Paper Backing */}
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />
          <div className="flex items-center gap-5 px-5 py-3 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs">
            <button
              onClick={() => {
                soundManager.playSfx('click');
                onBack();
              }}
              className="px-4 h-10 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-xs font-black flex items-center gap-2 cursor-pointer transition-all flat-sheen"
            >
              <ArrowLeft size={16} />
              <span>KEMBALI KE MENU</span>
            </button>

            <div className="h-6 w-0.5 bg-[#D4C3A3]" />

            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black tracking-widest text-[#FAF6EE] bg-[#B45309] px-2 py-0.5 rounded uppercase">
                  PG-02
                </span>
                <h2 className="text-xl font-black text-[#3D2614] tracking-wide">
                  PILIH KARAKTER MAHASISWA
                </h2>
              </div>
              <span className="text-xs text-[#7A583A] font-bold tracking-wider">
                Fase Persiapan Semester &middot; Tentukan Profil &amp; Ambisi Akademik
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content: Left Column Roster + Right Column Showcase & Integrated Podium Dock */}
      <div className="relative z-20 flex-1 flex gap-8 items-stretch min-h-0 my-auto">
        {/* B. Kolom Kiri: Roster Mahasiswa (KTM / Student ID Dossier Cards with Personal Color) */}
        <div className="w-[660px] shrink-0 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-2 px-1">
            <div className="relative">
              <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-xl -z-10" />
              <div className="flex items-center gap-2 px-3.5 py-1 rounded-xl bg-[#FAF6EE] border border-[#CBB59D]">
                <span className="text-xs font-black tracking-wider text-[#3D2614] uppercase">
                  Pilih Karaktermu
                </span>
              </div>
            </div>
            <div className="h-0.5 flex-1 bg-[#D4C3A3]/60 rounded-full" />
          </div>

          {/* Grid Container with padding and gap for pop-out character heads */}
          <div className="grid grid-cols-3 gap-x-4 gap-y-8 pt-8">
            {characters.map((c, i) => {
              const isSelected = i === selectedIdx;
              const asset = getCharacterAsset(c.id);
              const theme = CHARACTER_THEMES[c.id];

              return (
                <div
                  key={c.id}
                  onMouseEnter={() => {
                    if (!isSelected) soundManager.playSfx('hover');
                  }}
                  onClick={() => handleSelect(i)}
                  className={`relative group cursor-pointer select-none transition-all duration-200 ${
                    isSelected
                      ? '-translate-y-3 z-30'
                      : 'hover:-translate-y-2 opacity-90 hover:opacity-100 z-10 hover:z-20'
                  }`}
                >
                  {/* Stacked Paper Sheet Underneath (Toned with personal color when selected) */}
                  <div
                    className={`absolute inset-0 rounded-2xl -z-10 transition-all duration-200 ${
                      isSelected
                        ? 'translate-x-2.5 translate-y-2.5 shadow-md'
                        : 'bg-[#D4C3A3] translate-x-1 translate-y-1 group-hover:translate-x-1.5 group-hover:translate-y-1.5 group-hover:bg-[#CBB59D]'
                    }`}
                    style={isSelected ? { backgroundColor: theme.primary } : undefined}
                  />

                  {/* Pinned Paperclip on selected card (Z-40 to sit on top of everything) */}
                  {isSelected && (
                    <Paperclip className="absolute -top-5 left-3 z-40" color={theme.primary} />
                  )}

                  {/* Card Base Box (No overflow-hidden: character pops out cleanly from the top!) */}
                  <div
                    className={`relative h-[255px] w-full rounded-2xl flex flex-col justify-between transition-all duration-200 ${
                      isSelected
                        ? 'border-[3px] bg-white shadow-xl'
                        : 'border-2 border-[#D4C3A3] bg-[#F5EFE6] hover:border-[#8C6D53] hover:shadow-md'
                    }`}
                    style={isSelected ? { borderColor: theme.primary } : undefined}
                  >
                    {/* Inner Photo Backdrop (Rounded top, clipped inside photo zone) */}
                    <div
                      className={`absolute inset-x-0 top-0 bottom-[58px] rounded-t-[13px] overflow-hidden transition-colors ${
                        isSelected ? 'bg-white' : theme.photoBg
                      }`}
                    />

                    {/* Top ID Stamp / Selected Stamp (Z-20) */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between pointer-events-none">
                      <span
                        className={`text-[9px] font-black tracking-widest px-2 py-0.5 rounded border transition-colors ${
                          isSelected
                            ? 'text-white border-transparent'
                            : 'text-[#5C3D28] bg-[#EADBCE] border-[#CBB59D]'
                        }`}
                        style={isSelected ? { backgroundColor: theme.primary } : undefined}
                      >
                        {c.id}
                      </span>
                      {isSelected ? (
                        <span
                          className="text-white px-2.5 py-0.5 text-[9px] font-black tracking-widest uppercase rounded rotate-[-2deg] shadow-xs flex items-center gap-1 border border-white/60"
                          style={{ backgroundColor: theme.primary }}
                        >
                          <span>★</span>
                          <span>TERPILIH</span>
                        </span>
                      ) : (
                        <span
                          className={`text-[9px] font-black px-1.5 py-0.5 rounded border border-[#CBB59D]/60 ${theme.badgeBg} ${theme.badgeText}`}
                        >
                          {c.mbti}
                        </span>
                      )}
                    </div>

                    {/* POP-OUT CHARACTER SPRITE (Z-25: Breaks out cleanly above top border, NO clipping!) */}
                    <div className="absolute inset-x-0 -top-5 bottom-[54px] flex items-start justify-center pointer-events-none z-25 overflow-visible">
                      <img
                        src={asset.sprite}
                        alt={c.name}
                        className={`h-[232px] w-auto max-w-none object-contain pointer-events-none transition-transform duration-200 ${
                          isSelected
                            ? 'scale-108 -translate-y-1.5 drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)]'
                            : 'group-hover:scale-105 group-hover:-translate-y-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)]'
                        }`}
                      />
                    </div>

                    {/* Spacer for photo zone */}
                    <div className="flex-1" />

                    {/* Bottom: Name & Major Card (Z-30: anchors sprite lower edge) */}
                    <div
                      className={`relative z-30 px-3.5 py-2.5 rounded-b-[13px] border-t transition-all ${
                        isSelected
                          ? 'bg-[#2B1810] border-t-2'
                          : 'bg-[#FAF6EE] group-hover:bg-[#F5EFE6] border-[#D4C3A3]'
                      }`}
                      style={isSelected ? { borderTopColor: theme.primary } : undefined}
                    >
                      <div className="flex items-center justify-between">
                        <h4
                          className={`font-black text-sm truncate leading-tight ${
                            isSelected
                              ? 'text-[#FAF6EE]'
                              : 'text-[#3D2614] group-hover:text-[#5C3D28]'
                          }`}
                        >
                          {c.name}
                        </h4>
                        <span
                          className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow-xs ${
                            isSelected
                              ? 'text-white'
                              : `${theme.badgeBg} ${theme.badgeText}`
                          }`}
                          style={isSelected ? { backgroundColor: theme.primary } : undefined}
                        >
                          {c.totalSks} SKS
                        </span>
                      </div>
                      <p
                        className="text-[11px] font-bold truncate mt-0.5"
                        style={{ color: isSelected ? theme.primary : '#7A583A' }}
                      >
                        {c.major}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* C & D. Kolom Kanan: Panggung Hero Showcase + Integrated Podium Dock */}
        <div className="relative flex-1 flex flex-col justify-end h-full min-h-0">
          {/* Massive 1:1 Hero Splash Art */}
          <div className="absolute inset-x-0 bottom-4 top-0 flex items-center justify-center pointer-events-none z-10">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={currentAsset.splash}
                alt={current.name}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="h-[940px] max-h-[96%] w-auto aspect-square object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)]"
              />
            </AnimatePresence>
          </div>

          {/* D. Integrated Hero Podium Dock (Map Berkas Mahasiswa) */}
          <div className="relative z-20 w-full mb-1 group select-none">
            {/* Stacked Paper Backing */}
            <div className="absolute inset-0 translate-x-2 translate-y-2 bg-[#CBB59D] rounded-2xl -z-10" />

            <div className="w-full h-[142px] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl flex items-stretch overflow-hidden shadow-md">
              {/* KOLOM 1: IDENTITAS UTAMA & BERKAS (KIRI) */}
              <div className="flex-1 flex flex-col justify-center px-7 py-3 min-w-0 border-r border-[#D4C3A3] relative">
                {/* Binder Punch Holes on Left Margin */}
                <div className="absolute left-2.5 top-0 bottom-0 flex flex-col justify-around py-3">
                  <div className="w-2 h-2 rounded-full bg-[#1A0F0A] border border-[#CBB59D]/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]" />
                  <div className="w-2 h-2 rounded-full bg-[#1A0F0A] border border-[#CBB59D]/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]" />
                  <div className="w-2 h-2 rounded-full bg-[#1A0F0A] border border-[#CBB59D]/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]" />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 6 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="min-w-0 pl-4"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className="text-[10px] font-black tracking-widest text-white px-2 py-0.5 rounded uppercase"
                        style={{ backgroundColor: currentTheme.primary }}
                      >
                        {current.id}
                      </span>
                      <span
                        className={`text-[10px] font-black px-2 py-0.5 rounded border border-[#CBB59D] uppercase ${currentTheme.badgeBg} ${currentTheme.badgeText}`}
                      >
                        {current.mbti} &middot; {current.totalSks} SKS
                      </span>
                      <span className="border border-dashed border-[#8C6D53] px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest text-[#8C6D53] uppercase rotate-[-2deg]">
                        BERKAS MAHASISWA
                      </span>
                    </div>

                    <h3 className="text-3xl font-black text-[#3D2614] tracking-tight leading-tight">
                      {current.name}
                    </h3>
                    <p
                      className="text-xs font-bold truncate max-w-[360px] mt-0.5"
                      style={{ color: currentTheme.primary }}
                    >
                      {current.faculty} &mdash; {current.major}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* KOLOM 2: 3 GAUGE VITALITAS TERUKUR (TENGAH) */}
              <div className="w-[370px] shrink-0 flex flex-col justify-center px-6 py-3 border-r border-[#D4C3A3] bg-[#F5EFE6]/50">
                <div className="space-y-1.5">
                  {[
                    { label: 'ENERGI', icon: '⚡', val: current.initialEnergy, bar: 'bg-[#1D4ED8]', text: 'text-[#1D4ED8]' },
                    { label: 'JOY', icon: '★', val: current.initialJoy, bar: 'bg-[#D97706]', text: 'text-[#D97706]' },
                    { label: 'STRES', icon: '⚠', val: current.initialStress, bar: 'bg-[#B91C1C]', text: 'text-[#B91C1C]' },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center gap-2 text-xs font-black">
                      <span className={`w-16 flex items-center gap-1 ${stat.text}`}>
                        <span>{stat.icon}</span>
                        <span>{stat.label}</span>
                      </span>
                      <div className="flex-1 h-2.5 bg-[#EADBCE] rounded-full overflow-hidden border border-[#D4C3A3]">
                        <div
                          className={`h-full ${stat.bar} rounded-full transition-all duration-300`}
                          style={{ width: `${(stat.val / 10) * 100}%` }}
                        />
                      </div>
                      <span className="w-8 text-right text-[#3D2614] font-black text-xs">
                        {stat.val}/10
                      </span>
                    </div>
                  ))}
                </div>

                {/* Pemicu Modal Trait (High-Contrast Stationery Memo Plaque) */}
                <div className="relative mt-1.5 group/trait">
                  <div
                    className="absolute inset-0 translate-x-1 translate-y-1 rounded-xl -z-10 transition-transform group-hover/trait:translate-x-1.5 group-hover/trait:translate-y-1.5"
                    style={{ backgroundColor: currentTheme.primary }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSfx('click');
                      setShowTraitModal(true);
                    }}
                    className="relative w-full px-3 py-1 rounded-xl bg-white hover:bg-[#FAF6EE] border-2 border-[#D4C3A3] hover:border-[#8C6D53] flex items-center justify-between transition-all cursor-pointer shadow-xs overflow-hidden"
                  >
                    {/* Ribbon Bookmark Accent */}
                    <div
                      className="absolute top-0 left-0 w-2 h-full"
                      style={{ backgroundColor: currentTheme.primary }}
                    />
                    <div className="flex flex-col items-start pl-2 text-left truncate mr-2">
                      <div className="flex items-center gap-1">
                        <Sparkles size={11} style={{ color: currentTheme.primary }} className="shrink-0" />
                        <span
                          className="text-[9px] font-black uppercase tracking-wider"
                          style={{ color: currentTheme.primary }}
                        >
                          TRAIT &amp; SYARAT KELULUSAN
                        </span>
                      </div>
                      <span className="text-xs font-black text-[#3D2614] truncate max-w-[190px] leading-tight">
                        {current.traitName}
                      </span>
                    </div>
                    <span
                      className="px-2 py-1 rounded-lg text-[9px] font-black uppercase tracking-wider text-white shrink-0 flex items-center gap-1 transition-transform group-hover/trait:scale-105"
                      style={{ backgroundColor: currentTheme.primary }}
                    >
                      <span>BACA DETAIL</span>
                      <span>▶</span>
                    </span>
                  </button>
                </div>
              </div>

              {/* KOLOM 3: CTA MASUK SEMESTER (KANAN) */}
              <button
                type="button"
                onClick={handleConfirm}
                className="relative shrink-0 min-w-[240px] h-full bg-[#3D2614] hover:bg-[#4F321B] border-l-4 flex flex-col items-center justify-center gap-1.5 px-6 font-black text-[#FAF6EE] cursor-pointer transition-all flat-sheen group/btn"
                style={{ borderLeftColor: currentTheme.primary }}
              >
                <div className="flex items-center gap-2.5 text-base tracking-wide">
                  <span>MASUK SEMESTER</span>
                  <Play
                    size={18}
                    fill="currentColor"
                    style={{ color: currentTheme.primary }}
                    className="group-hover/btn:translate-x-0.5 transition-transform"
                  />
                </div>
                <span className="text-[10px] font-bold text-[#D4C3A3] tracking-widest uppercase">
                  Mulai Perjalanan &middot; 16 Cycle
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* E. Trait & Skripsi Pop-Up Modal */}
      {showTraitModal && (
        <ModalBackdrop zIndex="z-50" onClose={() => setShowTraitModal(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="w-[720px] relative select-none"
          >
            {/* Stacked Paper Backing */}
            <div className="absolute inset-0 translate-x-2 translate-y-2 bg-[#CBB59D] rounded-3xl -z-10" />

            <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl p-7 shadow-xl">
              <div className="flex items-center justify-between border-b-2 border-dashed border-[#D4C3A3] pb-4 mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-black tracking-widest text-[#FAF6EE] bg-[#B45309] px-2 py-0.5 rounded uppercase">
                      {current.id}
                    </span>
                    <span className="text-xs text-[#8C6D53] font-black tracking-wider uppercase">
                      TRAIT MAHASISWA &amp; SYARAT KELULUSAN
                    </span>
                  </div>
                  <h3 className="font-black text-2xl text-[#3D2614]">
                    {current.name} &mdash; {current.traitName}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => { soundManager.playSfx('click'); setShowTraitModal(false); }}
                  className="p-2 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] border border-[#CBB59D] transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="space-y-3 text-xs leading-relaxed">
                {[
                  { title: 'TRAIT POSITIF MAHASISWA', icon: <Check size={16} />, text: current.positiveTrait, bg: 'bg-[#F0FDF4]', border: 'border-[#86EFAC]', color: 'text-[#166534]', body: 'text-[#14532D]' },
                  { title: 'TRAIT NEGATIF / HAMBATAN', icon: <ShieldAlert size={16} />, text: current.negativeTrait, bg: 'bg-[#FEF2F2]', border: 'border-[#FECACA]', color: 'text-[#991B1B]', body: 'text-[#7F1D1D]' },
                  { title: 'SYARAT TUGAS AKHIR (SKRIPSI)', icon: <Award size={16} />, text: current.finalProjectSpawn, bg: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', color: 'text-[#92400E]', body: 'text-[#78350F]' },
                ].map((item) => (
                  <div key={item.title} className={`p-4 ${item.bg} border-2 ${item.border} rounded-2xl`}>
                    <div className={`flex items-center gap-2 ${item.color} font-black mb-1.5 text-xs uppercase tracking-wider`}>
                      {item.icon}
                      <span>{item.title}</span>
                    </div>
                    <p className={`${item.body} font-bold text-sm leading-snug`}>{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t-2 border-dashed border-[#D4C3A3] flex items-center justify-between">
                <span className="text-xs text-[#7A583A] font-bold">
                  Karakter ini mengambil total beban kuliah {current.totalSks} SKS.
                </span>
                <button
                  type="button"
                  onClick={() => { soundManager.playSfx('click'); setShowTraitModal(false); }}
                  className="px-6 h-11 bg-[#3D2614] hover:bg-[#4F321B] text-[#FAF6EE] text-xs font-black rounded-xl cursor-pointer transition-colors flat-sheen"
                >
                  Tutup Informasi Trait
                </button>
              </div>
            </div>
          </motion.div>
        </ModalBackdrop>
      )}
    </div>
  );
};
