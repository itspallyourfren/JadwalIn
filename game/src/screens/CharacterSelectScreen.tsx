import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Check, ShieldAlert, Award, KeyRound, X, RotateCcw, Lock } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { getCharacterAsset } from '../data/assetMap';
import { EXPERT_CHARACTERS } from '../data/expertCharacters';
import karakterJson from '../data/karakter.json';
import type { CharacterData, CharacterId } from '../data/types';
import { decodeRun1BackupCode, parseTrainingActivationCode } from '../engine/trainingCode';
import { useGameStore } from '../store/useGameStore';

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
  'CHR-07': { primary: '#C26724', badgeBg: 'bg-[#FFEDD5]', badgeText: 'text-[#9A3412]', photoBg: 'bg-[#FFF7ED]' },
  'CHR-08': { primary: '#E11D48', badgeBg: 'bg-[#FFE4E6]', badgeText: 'text-[#9F1239]', photoBg: 'bg-[#FFF1F2]' },
  'CHR-09': { primary: '#881337', badgeBg: 'bg-[#FEE2E2]', badgeText: 'text-[#7F1D1D]', photoBg: 'bg-[#FEF2F2]' },
  'CHR-10': { primary: '#06B6D4', badgeBg: 'bg-[#CFFAFE]', badgeText: 'text-[#0E7490]', photoBg: 'bg-[#ECFEFF]' },
  'CHR-11': { primary: '#2563EB', badgeBg: 'bg-[#DBEAFE]', badgeText: 'text-[#1E40AF]', photoBg: 'bg-[#EFF6FF]' },
  'CHR-12': { primary: '#9333EA', badgeBg: 'bg-[#F3E8FF]', badgeText: 'text-[#6B21A8]', photoBg: 'bg-[#FAF5FF]' },
};

interface CharacterSelectScreenProps {
  onSelectCharacter: (charId: CharacterId) => void;
  onBack: () => void;
}

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  onSelectCharacter,
  onBack,
}) => {
  const [rosterTab, setRosterTab] = useState<'all' | 'regular' | 'expert'>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeTrainingSession = useGameStore((s) => s.activeTrainingSession);
  const trainingSessionState = useGameStore((s) => s.trainingSessionState);
  const trainingArchive = useGameStore((s) => s.trainingArchive);
  const setActiveTrainingSession = useGameStore((s) => s.setActiveTrainingSession);
  const restoreRun1Backup = useGameStore((s) => s.restoreRun1Backup);

  const [codeInput, setCodeInput] = useState(activeTrainingSession?.code ?? '');
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [restoreInput, setRestoreInput] = useState('');
  const [restoreError, setRestoreError] = useState('');

  const parsedSession = parseTrainingActivationCode(codeInput);
  const isTrainingActive = Boolean(parsedSession || activeTrainingSession || trainingSessionState?.isActive);
  const regularRoster = (karakterJson as CharacterData[]).slice(0, 6);
  const characters = isTrainingActive
    ? regularRoster
    : rosterTab === 'regular'
    ? regularRoster
    : rosterTab === 'expert'
    ? EXPERT_CHARACTERS
    : [...regularRoster, ...EXPERT_CHARACTERS];

  const current = characters[selectedIdx] ?? characters[0];
  const currentAsset = getCharacterAsset(current.id);
  const currentTheme = CHARACTER_THEMES[current.id];

  const hasRun1Baseline = parsedSession?.runNumber === 2
    ? Boolean(trainingArchive?.[parsedSession.groupCode])
    : true;

  const handleCodeChange = (val: string) => {
    setCodeInput(val);
    const parsed = parseTrainingActivationCode(val);
    if (parsed && (!activeTrainingSession || activeTrainingSession.code !== parsed.code)) {
      soundManager.playSfx('success');
    }
    setActiveTrainingSession(parsed);
  };

  const handleClearSession = () => {
    soundManager.playSfx('click');
    setCodeInput('');
    setActiveTrainingSession(null);
  };

  const handleSelect = (idx: number) => {
    soundManager.playSfx('click');
    setSelectedIdx(idx);
  };

  const handleConfirm = () => {
    if (parsedSession?.runNumber === 2 && !hasRun1Baseline) {
      soundManager.playSfx('click');
      setRestoreError('');
      setShowRestoreModal(true);
      return;
    }
    soundManager.playSfx('success');
    onSelectCharacter(current.id);
  };

  const handleApplyRestoreCode = () => {
    const decoded = decodeRun1BackupCode(restoreInput);
    if (!decoded) {
      setRestoreError('Kode hasil Run 1 tidak valid atau terpotong. Periksa kembali teks yang ditempel.');
      return;
    }
    const targetGroup = parsedSession?.groupCode ?? decoded.groupCode;
    restoreRun1Backup({ ...decoded, groupCode: targetGroup });
    soundManager.playSfx('success');
    setShowRestoreModal(false);
    onSelectCharacter(current.id);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-12 py-8 bg-[var(--color-paper-cream)] overflow-hidden select-none">
      {/* Dynamic Backdrop based on Selected Character */}
      <div className="absolute inset-0 pointer-events-none">
        <CrystalBackdrop src={currentAsset.bg} />
      </div>

      {/* A. Top Header Plaque (High-Contrast Notebook Header + Training Session Activation Box) */}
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

        {/* Unobtrusive Facilitator Session Code Box (JI-KEL-RUN) */}
        <div className="relative">
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs">
            <div className="flex items-center gap-1.5 text-[#5C3D28]">
              <KeyRound size={15} />
              <span className="text-[11px] font-black tracking-wider uppercase">
                KODE SESI PELATIHAN:
              </span>
            </div>
            <input
              type="text"
              value={codeInput}
              onChange={(e) => handleCodeChange(e.target.value)}
              maxLength={12}
              className="w-32 px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#CBB59D] text-xs font-black text-[#3D2614] uppercase tracking-wider outline-none focus:border-[#3D2614] text-center"
            />
            {parsedSession && (
              <div className="flex items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase border flex items-center gap-1 ${
                    parsedSession.runNumber === 1
                      ? 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                      : hasRun1Baseline
                      ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
                      : 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]'
                  }`}
                >
                  <Check size={12} />
                  <span>
                    KEL. {parsedSession.groupCode} &middot; RUN #{parsedSession.runNumber}
                    {parsedSession.runNumber === 2 && (hasRun1Baseline ? ' (Data Run 1 Siap)' : ' (Perlu Pulihkan Run 1)')}
                  </span>
                </span>
                {parsedSession.runNumber === 2 && !hasRun1Baseline && (
                  <button
                    type="button"
                    onClick={() => {
                      soundManager.playSfx('click');
                      setRestoreError('');
                      setShowRestoreModal(true);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#3D2614] text-[#FAF6EE] text-[10px] font-black uppercase tracking-wider cursor-pointer hover:bg-[#5C3D28]"
                  >
                    Pulihkan Run 1
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleClearSession}
                  title="Matikan Mode Sesi Pelatihan"
                  className="p-1 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D28] cursor-pointer"
                >
                  <X size={13} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content: Left Column Roster + Right Column Showcase & Integrated Podium Dock */}
      <div className="relative z-20 flex-1 flex gap-8 items-stretch min-h-0 mt-6 mb-2">
        {/* B. Kolom Kiri: Roster Mahasiswa (KTM / Student ID Dossier Cards with Personal Color) */}
        <div className="w-[660px] shrink-0 flex flex-col justify-start pt-1 min-h-0">
          <div className="flex items-center gap-2 mb-2 px-1 shrink-0">
            <button
              type="button"
              onClick={() => { if (rosterTab !== 'all') { soundManager.playSfx('click'); setRosterTab('all'); setSelectedIdx(0); } }}
              className={`px-3 py-1 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer ${rosterTab === 'all' ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs' : 'bg-[#FAF6EE] text-[#7A583A] hover:bg-[#EADBCE] border border-[#CBB59D]'}`}
            >
              SEMUA ({characters.length})
            </button>
            <button
              type="button"
              onClick={() => { if (rosterTab !== 'regular') { soundManager.playSfx('click'); setRosterTab('regular'); setSelectedIdx(0); } }}
              className={`px-3 py-1 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer ${rosterTab === 'regular' ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs' : 'bg-[#FAF6EE] text-[#7A583A] hover:bg-[#EADBCE] border border-[#CBB59D]'}`}
            >
              REGULER (6)
            </button>
            {!isTrainingActive && (
              <button
                type="button"
                onClick={() => { if (rosterTab !== 'expert') { soundManager.playSfx('click'); setRosterTab('expert'); setSelectedIdx(0); } }}
                className={`px-3 py-1 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${rosterTab === 'expert' ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs' : 'bg-[#FAF6EE] text-[#7A583A] hover:bg-[#EADBCE] border border-[#CBB59D]'}`}
              >
                <span>MAHIR (6)</span>
              </button>
            )}
            <div className="h-0.5 flex-1 bg-[#D4C3A3]/60 rounded-full" />
          </div>

          {/* Grid Container with internal scrolling for full 12-character roster */}
          <div className="flex-1 overflow-y-auto pr-2 pb-6 pt-7 max-h-[860px]">
            <div className="grid grid-cols-3 gap-x-4 gap-y-7">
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
                    className={`relative h-[262px] w-full rounded-2xl flex flex-col justify-between transition-all duration-200 ${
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
                          className="text-white px-2 py-0.5 text-[9px] font-black tracking-widest uppercase rounded rotate-[-2deg] shadow-xs flex items-center gap-1 border border-white/60"
                          style={{ backgroundColor: theme.primary }}
                        >
                          {c.isComingSoon ? <Lock size={10} /> : <span>★</span>}
                          <span>{c.isComingSoon ? 'TERKUNCI' : 'TERPILIH'}</span>
                        </span>
                      ) : (
                        <span
                          className={`text-[9px] font-black px-1.5 py-0.5 rounded border flex items-center gap-1 ${
                            c.isComingSoon
                              ? 'border-[#FACC15] bg-[#FEF08A] text-[#854D0E]'
                              : `border-[#CBB59D]/60 ${theme.badgeBg} ${theme.badgeText}`
                          }`}
                        >
                          {c.isComingSoon && <Lock size={9} />}
                          <span>{c.mbti}</span>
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
                        {c.isComingSoon ? (
                          <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded shadow-xs bg-[#FEF08A] text-[#854D0E] border border-[#FACC15]">
                            SEGERA HADIR
                          </span>
                        ) : (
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
                        )}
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
        </div>

        {/* C & D. Kolom Kanan: Panggung Hero Showcase + Dedicated Trait Dossier + Integrated Podium Dock */}
        <div className="relative flex-1 flex flex-col justify-end h-full min-h-0">
          {/* Massive 1:1 Hero Splash Art (Anchored center-left of the right column) */}
          <div className="absolute inset-y-0 left-0 right-[350px] bottom-2 flex items-center justify-center pointer-events-none z-10">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={currentAsset.splash}
                alt={current.name}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="h-[880px] max-h-[95%] w-auto aspect-square object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)]"
              />
            </AnimatePresence>
          </div>

          {/* DEDICATED TRAIT & ACADEMIC DOSSIER PANEL (Area Kanan Splash Art) */}
          <div className="absolute top-1 right-0 w-[350px] z-20 flex flex-col justify-start select-none">
            <div className="relative group/panel">
              {/* Stacked Paper Backing with Character Theme Accent */}
              <div
                className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl -z-10 transition-colors duration-200"
                style={{ backgroundColor: currentTheme.primary }}
              />

              <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 shadow-xl">
                {/* Paperclip Pinned on Top Right */}
                <Paperclip className="absolute -top-3.5 right-6 z-30" color={currentTheme.primary} />

                {/* Panel Header */}
                <div className="border-b border-[#D4C3A3] pb-2 mb-2.5">
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className="text-[9px] font-black tracking-widest text-white px-2 py-0.5 rounded uppercase"
                      style={{ backgroundColor: currentTheme.primary }}
                    >
                      {current.id}
                    </span>
                    <span className="text-[9px] font-black text-[#8C6D53] tracking-widest uppercase">
                      {current.isComingSoon ? 'BERKAS EXPERT · SEGERA HADIR' : 'BERKAS TRAIT MAHASISWA'}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-[#3D2614] tracking-tight leading-tight flex items-center gap-1.5">
                    <Sparkles size={16} style={{ color: currentTheme.primary }} className="shrink-0" />
                    <span className="truncate">{current.traitName}</span>
                  </h3>
                </div>

                {current.isComingSoon && (
                  <div className="px-2.5 py-1 mb-2 bg-[#FEF3C7] border border-[#FDE68A] rounded-lg text-[#92400E] text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles size={12} className="shrink-0 text-[#D97706]" />
                    <span>Preview Mekanik · Segera Hadir</span>
                  </div>
                )}

                {/* 3 Trait Dossier Sections */}
                <div className="space-y-2.5 text-xs leading-relaxed">
                  <div className="p-3 bg-[#F0FDF4] border border-[#86EFAC] rounded-xl">
                    <div className="flex items-center gap-1.5 text-[#166534] font-black text-[10px] uppercase tracking-wider mb-1">
                      <Check size={13} className="shrink-0" />
                      <span>TRAIT POSITIF MAHASISWA</span>
                    </div>
                    <p className="text-[#14532D] font-bold text-xs leading-snug">
                      {current.positiveTrait}
                    </p>
                  </div>

                  <div className="p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-xl">
                    <div className="flex items-center gap-1.5 text-[#991B1B] font-black text-[10px] uppercase tracking-wider mb-1">
                      <ShieldAlert size={13} className="shrink-0" />
                      <span>TRAIT NEGATIF / HAMBATAN</span>
                    </div>
                    <p className="text-[#7F1D1D] font-bold text-xs leading-snug">
                      {current.negativeTrait}
                    </p>
                  </div>

                  <div className="p-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl">
                    <div className="flex items-center gap-1.5 text-[#92400E] font-black text-[10px] uppercase tracking-wider mb-1">
                      <Award size={13} className="shrink-0" />
                      <span>SYARAT TUGAS AKHIR</span>
                    </div>
                    <p className="text-[#78350F] font-bold text-xs leading-snug">
                      {current.finalProjectSpawn}
                    </p>
                  </div>
                </div>
              </div>
            </div>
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
                <div className="space-y-2.5">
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
                      <div className="flex-1 h-3 bg-[#EADBCE] rounded-full overflow-hidden border border-[#D4C3A3]">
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
              </div>

              {/* KOLOM 3: CTA MASUK SEMESTER (KANAN) */}
              {current.isComingSoon ? (
                <button
                  type="button"
                  disabled
                  className="relative shrink-0 min-w-[260px] h-full bg-[#EADBCE] border-l-4 border-l-[#CBB59D] flex flex-col items-center justify-center gap-1.5 px-6 font-black text-[#7A583A] cursor-not-allowed select-none opacity-85"
                >
                  <div className="flex items-center gap-2 text-base tracking-wide text-[#3D2614]">
                    <Lock size={16} className="text-[#8C6D53]" />
                    <span>TERKUNCI (SEGERA HADIR)</span>
                  </div>
                  <span className="text-[10px] font-bold text-[#8C6D53] tracking-widest uppercase text-center">
                    Karakter Dalam Riset Engine
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="relative shrink-0 min-w-[260px] h-full bg-[#3D2614] hover:bg-[#4F321B] border-l-4 flex flex-col items-center justify-center gap-1.5 px-6 font-black text-[#FAF6EE] cursor-pointer transition-all flat-sheen group/btn"
                  style={{ borderLeftColor: currentTheme.primary }}
                >
                  <div className="flex items-center gap-2.5 text-base tracking-wide">
                    <span>
                      {parsedSession
                        ? `MULAI RUN #${parsedSession.runNumber} (KEL. ${parsedSession.groupCode})`
                        : 'MASUK SEMESTER'}
                    </span>
                    <Play
                      size={18}
                      fill="currentColor"
                      style={{ color: currentTheme.primary }}
                      className="group-hover/btn:translate-x-0.5 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-[#D4C3A3] tracking-widest uppercase">
                    {parsedSession
                      ? `Sesi Pelatihan Aktif · 16 Cycle`
                      : 'Mulai Perjalanan · 16 Cycle'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Pemulihan Baseline Run 1 (Lapis 2 + Gerbang Lunak) */}
      <AnimatePresence>
        {showRestoreModal && parsedSession && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A]/80 p-6"
          >
            <motion.div
              initial={{ scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              className="w-[620px] max-w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 shadow-xl space-y-4"
            >
              <div className="flex items-start justify-between border-b-2 border-[#EADBCE] pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded border border-[#FDE68A]">
                    KELOMPOK {parsedSession.groupCode} &middot; PERSIAPAN RUN #2
                  </span>
                  <h3 className="text-lg font-black text-[#3D2614] mt-1">
                    Data Baseline Run 1 Belum Ditemukan di Perangkat Ini
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowRestoreModal(false)}
                  className="p-1.5 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="text-xs font-semibold text-[#5C3D28] leading-relaxed">
                Jika kelompokmu sempat berganti laptop atau riwayat browser terhapus, tempelkan{' '}
                <strong className="text-[#3D2614]">Kode Hasil Run 1</strong> (awalan <code className="bg-[#EADBCE] px-1 rounded">JI-R1|...</code>)
                di bawah ini agar sistem dapat menampilkan perbandingan otomatis di akhir Run 2.
              </p>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-black uppercase tracking-wider text-[#3D2614]">
                  Tempel Kode Hasil Run 1:
                </label>
                <textarea
                  value={restoreInput}
                  onChange={(e) => {
                    setRestoreInput(e.target.value);
                    setRestoreError('');
                  }}
                  rows={3}
                  placeholder="JI-R1|K:03|G:3.12|..."
                  className="w-full p-3 rounded-xl bg-[#F5EFE6] border-2 border-[#CBB59D] text-xs font-bold text-[#3D2614] outline-none focus:border-[#3D2614] resize-none select-text"
                />
                {restoreError && (
                  <p className="text-xs font-bold text-[#B91C1C]">{restoreError}</p>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#EADBCE] gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowRestoreModal(false);
                    onSelectCharacter(current.id);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-xs font-black tracking-wider cursor-pointer transition-colors"
                >
                  Lanjut Run 2 Tanpa Baseline
                </button>

                <button
                  type="button"
                  onClick={handleApplyRestoreCode}
                  className="flat-sheen px-5 py-2.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border border-[#8C6D53] text-xs font-black tracking-wider flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <RotateCcw size={14} />
                  <span>PULIHKAN &amp; MULAI RUN #2</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
