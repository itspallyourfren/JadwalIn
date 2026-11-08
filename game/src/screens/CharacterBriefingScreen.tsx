import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Play,
  Sparkles,
  Check,
  ShieldAlert,
  Award,
  BookOpen,
  Calendar,
  FileText,
  Clock,
  ArrowRight,
  GraduationCap,
  Lightbulb,
  Lock,
} from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { getCharacterAsset } from '../data/assetMap';
import { CHARACTER_BRIEFINGS, CHARACTER_THEMES } from '../data/characterBriefingData';
import { EXPERT_CHARACTERS } from '../data/expertCharacters';
import jadwalKuliahJson from '../data/jadwal_kuliah.json';
import karakterJson from '../data/karakter.json';
import tugasJson from '../data/tugas_karakter.json';
import type { CharacterData, CharacterId, RawTaskData } from '../data/types';

interface CharacterBriefingScreenProps {
  characterId: CharacterId;
  onBack: () => void;
  onConfirmStart: (characterId: CharacterId) => void;
}

type BriefingTab = 'profile' | 'schedule' | 'tasks';

const Paperclip: React.FC<{ className?: string; color?: string }> = ({ className = '', color = '#8C6D53' }) => (
  <svg viewBox="0 0 20 42" fill="none" className={`w-3.5 h-8 select-none pointer-events-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)] ${className}`}>
    <path d="M10 3 C5 3 3 6 3 12 L3 32 C3 37 6 40 10.5 40 C15 40 17.5 37 17.5 32 L17.5 10 C17.5 7 15.5 5 12 5 C8.5 5 7 7 7 10 L7 28 C7 30 8 31 10 31 C12 31 13 30 13 28 L13 11" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const renderFormulaBadges = (formula: string, defaultColor: string) => {
  const matches = formula.match(/(\[H⁺\]|\[OH⁻\]|\[Cat\]|\[H\+\]|\[OH\-\])/g);
  if (matches && matches.length > 0) {
    return (
      <div className="flex items-center gap-1 shrink-0">
        {matches.map((token, i) => {
          let bg = '#9333EA';
          let border = '#7E22CE';
          if (token.includes('H⁺') || token.includes('H+')) {
            bg = '#DC2626';
            border = '#B91C1C';
          } else if (token.includes('OH⁻') || token.includes('OH-')) {
            bg = '#2563EB';
            border = '#1D4ED8';
          } else if (token.includes('Cat')) {
            bg = '#D97706';
            border = '#B45309';
          }
          return (
            <span
              key={i}
              className="text-xs font-black px-2 py-0.5 rounded text-white tracking-wider shadow-2xs border"
              style={{ backgroundColor: bg, borderColor: border }}
            >
              {token}
            </span>
          );
        })}
      </div>
    );
  }

  return (
    <span
      className="text-xs font-black px-2.5 py-1 rounded text-white shrink-0 tracking-wider shadow-2xs"
      style={{ backgroundColor: defaultColor }}
    >
      {formula}
    </span>
  );
};

export const CharacterBriefingScreen: React.FC<CharacterBriefingScreenProps> = ({
  characterId,
  onBack,
  onConfirmStart,
}) => {
  const [activeTab, setActiveTab] = useState<BriefingTab>('profile');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const allCharacters = [...(karakterJson as CharacterData[]), ...EXPERT_CHARACTERS];
  const charData = allCharacters.find((c) => c.id === characterId) ?? allCharacters[0];
  const asset = getCharacterAsset(characterId);
  const theme = CHARACTER_THEMES[characterId];
  const briefingInfo = CHARACTER_BRIEFINGS[characterId];

  // Defensive lock guard: redirect to character selection if character is not yet playable
  useEffect(() => {
    if (charData?.isComingSoon) {
      onBack();
    }
  }, [charData?.isComingSoon, onBack]);

  // Helper to resolve task name without displaying technical database codes (Hukum 13)
  const getTaskNameById = (taskId: string) => {
    const found = (tugasJson as RawTaskData[]).find((t) => t.id === taskId);
    return found ? found.name : 'Tugas Prasyarat Terkait';
  };

  // Raw schedules & tasks
  const rawSchedules = (jadwalKuliahJson as Array<{
    characterId: string;
    course: string;
    sks: number;
    day: string;
    activeCycles: string;
    passiveSchedule: string;
    phase: string;
    sessionType: string;
    impact: string;
  }>).filter((s) => s.characterId === characterId);

  const activeCourses = rawSchedules.filter((s) => s.sessionType === 'Playable (In-Cycle)');
  const passiveCourses = rawSchedules.filter((s) => s.sessionType === 'Story-Through (Off-Cycle)');

  const rawTasks = (tugasJson as RawTaskData[]).filter((t) => t.characterId === characterId);
  const guaranteedTasks = rawTasks.filter((t) => t.probability === 'Pasti' || t.probability === 'Pasti (Tunggal)' || t.probability === 'Pool TA (Pasti)');
  const taTasks = rawTasks.filter((t) => t.scale === 'Tugas Akhir');

  // Multi-tier tasks with prerequisite chains (e.g. Mahika CHR-08, Rasheed CHR-10)
  const tasksWithPrereq = rawTasks.filter((t) => t.prerequisiteTaskIds && t.prerequisiteTaskIds.length > 0);
  const hasPrereqChain = tasksWithPrereq.length > 0;

  const handleTabChange = (tab: BriefingTab) => {
    soundManager.playSfx('click');
    setActiveTab(tab);
  };

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-10 py-5 bg-[var(--color-paper-cream)] overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none">
        <CrystalBackdrop src={asset.bg} />
      </div>

      {/* Header Plaque */}
      <div className="relative z-30 flex items-center justify-between pb-1 shrink-0">
        <div className="relative group">
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />
          <div className="flex items-center gap-5 px-5 py-2.5 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs">
            <button
              onClick={() => { soundManager.playSfx('click'); onBack(); }}
              className="px-5 h-11 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-sm font-black flex items-center gap-2 cursor-pointer transition-all flat-sheen"
            >
              <ArrowLeft size={18} />
              <span>KEMBALI KE PEMILIHAN</span>
            </button>
            <div className="h-7 w-0.5 bg-[#D4C3A3]" />
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-black tracking-widest text-[#FAF6EE] px-3 py-0.5 rounded uppercase" style={{ backgroundColor: theme.primary }}>ORIENTASI MAHASISWA</span>
                <h2 className="text-2xl font-black text-[#3D2614] tracking-wide">ORIENTASI &amp; RENCANA STUDI MAHASISWA</h2>
              </div>
              <span className="text-sm text-[#7A583A] font-bold tracking-wider">
                Panduan Karakter, Jadwal Kuliah &amp; Alur Tugas &middot; Semester Baru 16 Cycle
              </span>
            </div>
          </div>
        </div>

        {/* Character Quick Identity Badge */}
        <div className="relative">
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />
          <div className="flex items-center gap-4 px-5 py-2 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-white border border-[#D4C3A3] overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
              <img src={asset.sprite} alt={charData.name} className="h-full w-auto object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <span className="text-xl font-black text-[#3D2614]">{charData.name}</span>
                <span className="text-xs font-black px-2.5 py-0.5 rounded text-white" style={{ backgroundColor: theme.primary }}>{charData.faculty}</span>
                <span className="text-xs font-black px-2.5 py-0.5 rounded bg-[#EADBCE] text-[#5C3D28]">{charData.mbti}</span>
              </div>
              <p className="text-sm font-bold text-[#7A583A]">{charData.major} &mdash; <strong className="text-[#3D2614]">{charData.totalSks} SKS Total</strong></p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Container: Binder Notebook */}
      <div className="relative z-20 flex-1 flex flex-col min-h-0 mt-2 mb-1.5">
        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-2 px-2 shrink-0 z-30">
          <button
            type="button"
            onClick={() => handleTabChange('profile')}
            className={`px-7 py-3.5 rounded-t-xl text-base font-black tracking-wide transition-all cursor-pointer flex items-center gap-2.5 border-t-2 border-x-2 ${
              activeTab === 'profile'
                ? 'bg-[#FAF6EE] text-[#3D2614] border-[#D4C3A3] shadow-xs -mb-[2px] pb-4'
                : 'bg-[#EADBCE] text-[#7A583A] hover:bg-[#FAF6EE]/80 border-[#CBB59D]'
            }`}
          >
            <BookOpen size={20} style={{ color: activeTab === 'profile' ? theme.primary : undefined }} />
            <span>HALAMAN 1: PROFIL &amp; PANDUAN KEMAMPUAN</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('schedule')}
            className={`px-7 py-3.5 rounded-t-xl text-base font-black tracking-wide transition-all cursor-pointer flex items-center gap-2.5 border-t-2 border-x-2 ${
              activeTab === 'schedule'
                ? 'bg-[#FAF6EE] text-[#3D2614] border-[#D4C3A3] shadow-xs -mb-[2px] pb-4'
                : 'bg-[#EADBCE] text-[#7A583A] hover:bg-[#FAF6EE]/80 border-[#CBB59D]'
            }`}
          >
            <Calendar size={20} style={{ color: activeTab === 'schedule' ? theme.primary : undefined }} />
            <span>HALAMAN 2: JADWAL &amp; MATA KULIAH ({activeCourses.length} AKTIF &middot; {passiveCourses.length} PASIF)</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabChange('tasks')}
            className={`px-7 py-3.5 rounded-t-xl text-base font-black tracking-wide transition-all cursor-pointer flex items-center gap-2.5 border-t-2 border-x-2 ${
              activeTab === 'tasks'
                ? 'bg-[#FAF6EE] text-[#3D2614] border-[#D4C3A3] shadow-xs -mb-[2px] pb-4'
                : 'bg-[#EADBCE] text-[#7A583A] hover:bg-[#FAF6EE]/80 border-[#CBB59D]'
            }`}
          >
            <FileText size={20} style={{ color: activeTab === 'tasks' ? theme.primary : undefined }} />
            <span>HALAMAN 3: PETA TUGAS &amp; ALUR KELULUSAN</span>
          </button>
        </div>

        {/* Tab Paper Body Container */}
        <div className="relative flex-1 bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl rounded-tl-none p-6 shadow-xl flex flex-col min-h-0 overflow-hidden">
          <Paperclip className="absolute top-2 right-6 z-40" color={theme.primary} />

          {/* TAB 1: PROFIL & PANDUAN KEMAMPUAN MENYELURUH */}
          {activeTab === 'profile' && (
            <div className="flex-1 flex gap-8 items-stretch min-h-0">
              {/* Kolom Kiri: Ilustrasi Standing Sprite & Vitalitas */}
              <div className="w-[430px] shrink-0 flex flex-col justify-between rounded-2xl bg-[#F5EFE6] border-2 border-[#CBB59D] p-5 shadow-xs">
                <div className="relative flex-1 flex items-center justify-center overflow-hidden rounded-xl bg-white border-2 border-[#D4C3A3] mb-4">
                  <img
                    src={asset.sprite}
                    alt={charData.name}
                    className="h-[430px] w-auto max-w-none object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.25)] scale-110 -translate-y-2 pointer-events-none"
                  />
                  <div className="absolute top-3 left-3 bg-[#3D2614] text-white px-3.5 py-1 rounded-lg text-sm font-black shadow-xs">
                    {charData.mbti} &middot; {charData.faculty}
                  </div>
                </div>

                {/* Starting Vitality Gauges */}
                <div className="space-y-3 bg-[#FAF6EE] p-4 rounded-xl border border-[#D4C3A3]">
                  <span className="text-xs font-black uppercase tracking-wider text-[#8C6D53] block mb-1">
                    VITALITAS AWAL SEMESTER
                  </span>
                  {[
                    { label: 'ENERGI AWAL', val: charData.initialEnergy, icon: '⚡', bar: 'bg-[#1D4ED8]', text: 'text-[#1D4ED8]' },
                    { label: 'JOY AWAL', val: charData.initialJoy, icon: '★', bar: 'bg-[#D97706]', text: 'text-[#D97706]' },
                    { label: 'STRES AWAL', val: charData.initialStress, icon: '⚠', bar: 'bg-[#B91C1C]', text: 'text-[#B91C1C]' },
                  ].map((s) => (
                    <div key={s.label} className="flex items-center gap-2 text-base font-black">
                      <span className={`w-36 flex items-center gap-1.5 ${s.text}`}><span>{s.icon}</span><span>{s.label}</span></span>
                      <div className="flex-1 h-4 bg-[#EADBCE] rounded-full overflow-hidden border border-[#D4C3A3]">
                        <div className={`h-full ${s.bar} rounded-full`} style={{ width: `${(s.val / 10) * 100}%` }} />
                      </div>
                      <span className="w-12 text-right text-[#3D2614] font-black text-base">{s.val}/10</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Kolom Kanan: Paragraf Latar Belakang & Panduan Kemampuan Mahasiswa */}
              <div className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-3 space-y-4">
                {/* Lore Mendalam */}
                <div className="p-5 rounded-xl bg-white border-2 border-[#D4C3A3] shadow-xs">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Sparkles size={20} style={{ color: theme.primary }} />
                    <h3 className="text-lg font-black text-[#3D2614] uppercase tracking-wider">
                      LATAR BELAKANG &amp; KEBIASAAN BELAJAR MAHASISWA
                    </h3>
                  </div>
                  <p className="text-lg text-[#3D2614] leading-relaxed font-semibold">
                    {briefingInfo?.extendedLore ?? charData.description}
                  </p>
                </div>

                {/* Penjelasan Kemampuan Karakter */}
                <div className="p-5 rounded-xl bg-[#FFFBEB] border-2 border-[#FDE68A] space-y-3.5 shadow-xs">
                  <div className="flex items-center justify-between border-b-2 border-[#FDE68A] pb-3">
                    <div className="flex items-center gap-2.5">
                      <Award size={24} className="text-[#B45309]" />
                      <h3 className="text-2xl font-black text-[#92400E]">
                        {briefingInfo?.laymanSkill.skillName ?? charData.traitName}
                      </h3>
                    </div>
                    <span className="text-xs font-black uppercase text-[#B45309] bg-white px-3 py-1 rounded border border-[#FDE68A]">
                      PANDUAN KEMAMPUAN AWAM
                    </span>
                  </div>

                  <p className="text-base font-bold text-[#78350F] leading-relaxed">
                    {briefingInfo?.laymanSkill.summary ?? charData.positiveTrait}
                  </p>

                  {/* Kotak Cara Kerja Kemampuan Karakter */}
                  <div className="p-4 rounded-xl bg-white border border-[#FDE68A] shadow-xs">
                    <div className="flex items-center gap-2 text-[#92400E] font-black text-sm uppercase mb-1.5">
                      <Sparkles size={16} className="shrink-0 text-[#B45309]" />
                      <span>{briefingInfo?.laymanSkill.coreMechanicTitle ?? 'CARA KERJA KEMAMPUAN MAHASISWA'}</span>
                    </div>
                    <p className="text-base font-semibold text-[#78350F] leading-relaxed">
                      {briefingInfo?.laymanSkill.coreMechanicDesc ?? charData.positiveTrait}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 pt-1">
                    {/* Keunggulan Positif */}
                    <div className="p-4 rounded-xl bg-[#F0FDF4] border border-[#86EFAC]">
                      <div className="flex items-center gap-1.5 text-[#166534] font-black text-sm uppercase mb-1.5">
                        <Check size={18} className="shrink-0" />
                        <span>{briefingInfo?.laymanSkill.advantageTitle ?? 'KEUNGGULAN UTAMA'}</span>
                      </div>
                      <p className="text-base font-semibold text-[#14532D] leading-relaxed">
                        {briefingInfo?.laymanSkill.advantageDesc ?? charData.positiveTrait}
                      </p>
                    </div>

                    {/* Tantangan Utama */}
                    <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA]">
                      <div className="flex items-center gap-1.5 text-[#991B1B] font-black text-sm uppercase mb-1.5">
                        <ShieldAlert size={18} className="shrink-0" />
                        <span>{briefingInfo?.laymanSkill.challengeTitle ?? 'TANTANGAN UTAMA'}</span>
                      </div>
                      <p className="text-base font-semibold text-[#7F1D1D] leading-relaxed">
                        {briefingInfo?.laymanSkill.challengeDesc ?? charData.negativeTrait}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tabel Referensi Khusus / Matriks Reaksi Kimia / Tarot (Jika Ada) */}
                {briefingInfo?.specialReference && (
                  <div className="p-5 rounded-xl bg-white border-2 border-[#D4C3A3] space-y-3.5 shadow-xs">
                    <div className="flex items-center justify-between border-b-2 border-[#EADBCE] pb-3">
                      <div className="flex items-center gap-2.5">
                        <Sparkles size={20} style={{ color: theme.primary }} />
                        <h4 className="text-lg font-black text-[#3D2614] tracking-wide">
                          {briefingInfo.specialReference.title}
                        </h4>
                      </div>
                      <span className="text-xs font-black uppercase text-[#7A583A] bg-[#FAF6EE] px-3 py-1 rounded border border-[#D4C3A3]">
                        {briefingInfo.specialReference.subtitle}
                      </span>
                    </div>

                    {/* Legend 3 Reagen Kimia Pia */}
                    {characterId === 'CHR-12' && (
                      <div className="flex items-center gap-4 text-sm font-black px-4 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] text-[#5C3D28]">
                        <span className="text-[#7A583A] uppercase tracking-wider text-xs">3 BOTOL REAGEN DASAR:</span>
                        <span className="flex items-center gap-1.5 text-[#B91C1C]">
                          <span className="px-2 py-0.5 rounded bg-[#DC2626] border border-[#B91C1C] text-white text-xs font-black">[H⁺]</span>
                          <span>Proton Asam Kuat (Progres)</span>
                        </span>
                        <span className="flex items-center gap-1.5 text-[#1D4ED8]">
                          <span className="px-2 py-0.5 rounded bg-[#2563EB] border border-[#1D4ED8] text-white text-xs font-black">[OH⁻]</span>
                          <span>Hidroksida (Energi &amp; Stres)</span>
                        </span>
                        <span className="flex items-center gap-1.5 text-[#B45309]">
                          <span className="px-2 py-0.5 rounded bg-[#D97706] border border-[#B45309] text-white text-xs font-black">[Cat]</span>
                          <span>Katalis (Pemahaman &amp; Joy)</span>
                        </span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3.5 pt-1">
                      {briefingInfo.specialReference.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] flex flex-col justify-between shadow-2xs space-y-2.5"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2 gap-2">
                              <span className="text-base font-black text-[#3D2614] leading-tight">
                                {item.name}
                              </span>
                              {item.formula && renderFormulaBadges(item.formula, theme.primary)}
                            </div>
                            <div className="text-sm text-[#166534] font-semibold bg-[#F0FDF4] p-2.5 rounded-lg border border-[#86EFAC] leading-relaxed">
                              <strong className="font-black text-[#15803D]">Efek Positif:</strong> {item.positiveEffect}
                            </div>
                          </div>
                          <div className="text-sm text-[#991B1B] font-semibold bg-[#FEF2F2] p-2.5 rounded-lg border border-[#FECACA] leading-relaxed">
                            <strong className="font-black text-[#B91C1C]">Efek Negatif:</strong> {item.negativeEffect}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tips Mahasiswa */}
                <div className="p-4.5 rounded-xl bg-[#F0FDF4] border border-[#86EFAC] flex items-start gap-4 shadow-xs">
                  <Lightbulb size={24} className="text-[#15803D] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-black uppercase tracking-wider text-[#15803D] block mb-1">
                      SARAN STRATEGI BELAJAR MAHASISWA
                    </span>
                    <p className="text-base font-bold text-[#14532D] leading-relaxed">
                      {briefingInfo?.laymanSkill.studentAdvice ?? 'Jaga keseimbangan antara energi dan progres tugas setiap hari.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JADWAL & MATA KULIAH AKTIF / PASIF */}
          {activeTab === 'schedule' && (
            <div className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-3 space-y-4">
              {/* Panduan Ramah Awam Perbedaan Aktif vs Pasif */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4.5 rounded-xl bg-white border-2 border-[#D4C3A3] shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-4 h-4 rounded-full bg-[#1D4ED8]" />
                    <h4 className="text-base font-black uppercase tracking-wider text-[#1E3A8A]">
                      MATA KULIAH UTAMA (AKTIF / MASUK BABAK)
                    </h4>
                  </div>
                  <p className="text-base text-[#3D2614] leading-relaxed font-semibold">
                    Kuliah tatap muka langsung di dalam babak permainan. Pemain bebas memilih hadir untuk meningkatkan pemahaman (menggunakan energi/joy) atau bolos jika terdesak tugas lain.
                  </p>
                </div>

                <div className="p-4.5 rounded-xl bg-white border-2 border-[#D4C3A3] shadow-xs">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-4 h-4 rounded-full bg-[#16A34A]" />
                    <h4 className="text-base font-black uppercase tracking-wider text-[#166534]">
                      MATA KULIAH TEORI / PENDUKUNG (PASIF / OTOMATIS)
                    </h4>
                  </div>
                  <p className="text-base text-[#3D2614] leading-relaxed font-semibold">
                    Kuliah teori penunjang yang dihadiri otomatis di luar babak bermainmu. Tidak memotong waktu babak dan tidak mengurangi stamina harian pemain.
                  </p>
                </div>
              </div>

              {/* Daftar Mata Kuliah Aktif */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-black uppercase tracking-widest text-white px-3.5 py-1.5 rounded bg-[#1D4ED8]">
                    KULIAH AKTIF PLAYABLE ({activeCourses.length} MATA KULIAH)
                  </span>
                  <span className="text-base font-bold text-[#5C3D28]">Memerlukan kehadiran di babak tertentu</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {activeCourses.map((c) => (
                    <div key={c.course} className="p-4 rounded-xl bg-white border-2 border-[#D4C3A3] flex flex-col justify-between shadow-xs">
                      <div className="flex items-start justify-between">
                        <div>
                          <h5 className="text-lg font-black text-[#3D2614]">{c.course}</h5>
                          <span className="text-base font-bold text-[#5C3D28]">{c.day} &middot; Babak {c.phase}</span>
                        </div>
                        <span className="text-sm font-black px-3 py-1 rounded bg-[#E0F2FE] text-[#0369A1]">{c.sks} SKS</span>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-[#EADBCE] flex items-center justify-between text-sm font-bold text-[#5C3D28]">
                        <span className="flex items-center gap-2"><Clock size={16} /><span className="font-black">{c.activeCycles}</span></span>
                        <span className="text-[#1D4ED8] font-black text-sm">{c.impact.split('|')[0]?.trim()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Daftar Mata Kuliah Pasif */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-black uppercase tracking-widest text-white px-3.5 py-1.5 rounded bg-[#16A34A]">
                    KULIAH PASIF OFF-CYCLE ({passiveCourses.length} MATA KULIAH)
                  </span>
                  <span className="text-base font-bold text-[#5C3D28]">Otomatis hadir tanpa biaya energi</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {passiveCourses.map((c) => (
                    <div key={c.course} className="p-4 rounded-xl bg-[#F0FDF4] border-2 border-[#86EFAC] flex items-center justify-between shadow-xs">
                      <div>
                        <h5 className="text-lg font-black text-[#14532D]">{c.course}</h5>
                        <span className="text-base font-bold text-[#15803D]">{c.passiveSchedule !== '-' ? c.passiveSchedule : `${c.day} (Off-Cycle)`}</span>
                      </div>
                      <span className="text-sm font-black px-3 py-1 rounded bg-[#DCFCE7] text-[#166534]">{c.sks} SKS</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PETA TUGAS & ALUR KELULUSAN */}
          {activeTab === 'tasks' && (
            <div className="flex-1 flex flex-col min-h-0 overflow-y-auto pr-3 space-y-4">
              {/* Info Syarat Tugas Akhir */}
              <div className="p-5 rounded-xl bg-[#FFFBEB] border-2 border-[#FDE68A] flex items-start gap-4 shadow-xs">
                <GraduationCap size={32} className="text-[#B45309] shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-black uppercase tracking-wider text-[#92400E]">
                      SYARAT TUGAS AKHIR / KARYA KELULUSAN
                    </h4>
                    <span className="text-sm font-black text-[#B45309] bg-white px-3.5 py-1 rounded border border-[#FDE68A]">
                      TARGET: 100 POIN
                    </span>
                  </div>
                  <p className="text-base font-bold text-[#78350F] leading-relaxed mt-1.5">
                    {charData.finalProjectSpawn}
                  </p>
                  {taTasks.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {taTasks.map((ta) => (
                        <span key={ta.id} className="text-sm font-black px-3.5 py-1.5 rounded bg-white text-[#92400E] border border-[#FDE68A]">
                          ★ {ta.name} (Kemajuan: {ta.targetProgress} Poin)
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Rantai Prasyarat Khusus (Tanpa Kode Teknis, Menampilkan Nama Tugas Nyata) */}
              {characterId === 'CHR-11' && (
                <div className="p-5 rounded-xl bg-white border-2 border-[#D4C3A3] space-y-3.5 shadow-xs">
                  <div className="flex items-center gap-2.5">
                    <ArrowRight size={22} style={{ color: theme.primary }} />
                    <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wider">
                      ALUR KELULUSAN &amp; GERBANG STUDIO (SCALE LOCK)
                    </h4>
                  </div>
                  <p className="text-base text-[#3D2614] font-semibold leading-relaxed">
                    Nindya memiliki aturan kurikulum studio arsitektur terstruktur. Selesaikan 3 tugas studio dasar terlebih dahulu untuk membuka akses tugas lanjutan dan Tugas Akhir:
                  </p>
                  <div className="grid grid-cols-3 gap-3.5">
                    <div className="p-4 rounded-xl bg-[#EFF6FF] border-2 border-[#93C5FD] flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-[#1D4ED8] block mb-1">
                          TAHAP 1 (CYCLE 1 - 4)
                        </span>
                        <h6 className="text-base font-black text-[#1E3A8A]">3 Tugas Kecil Studio Dasar</h6>
                        <p className="text-xs font-bold text-[#1E40AF] mt-1.5 leading-relaxed">
                          Wajib menuntaskan 3 tugas kecil studio di awal semester untuk membuka gerbang tugas skala Sedang, Besar, dan Tugas Akhir.
                        </p>
                      </div>
                      <span className="mt-3 text-xs font-black px-2.5 py-1 rounded bg-[#DBEAFE] text-[#1E40AF] self-start border border-[#93C5FD]">
                        Syarat Buka Kunci
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#FEF3C7] border-2 border-[#FCD34D] flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-[#B45309] block mb-1">
                          TAHAP 2 (CYCLE 5+)
                        </span>
                        <h6 className="text-base font-black text-[#92400E]">Asistensi Dosen 70%</h6>
                        <p className="text-xs font-bold text-[#78350F] mt-1.5 leading-relaxed">
                          Tugas Sedang dan Besar terbuka. Pada progres 70%, ajukan asistensi dosen pembimbing. Tingkatkan pemahaman matkul agar lolos ACC!
                        </p>
                      </div>
                      <span className="mt-3 text-xs font-black px-2.5 py-1 rounded bg-[#FDE68A] text-[#92400E] self-start border border-[#FCD34D]">
                        Gerbang Asistensi
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F0FDF4] border-2 border-[#86EFAC] flex flex-col justify-between">
                      <div>
                        <span className="text-xs font-black uppercase tracking-wider text-[#166534] block mb-1">
                          TAHAP 3 (CYCLE 9 - 16)
                        </span>
                        <h6 className="text-base font-black text-[#14532D]">Tugas Akhir Studio &amp; Maket</h6>
                        <p className="text-xs font-bold text-[#15803D] mt-1.5 leading-relaxed">
                          Tugas Akhir muncul di Cycle 9. Manfaatkan Karantina Studio Abadi (Cycle 4, 8, 12, 16) untuk menuntaskan progres karya hingga 100%.
                        </p>
                      </div>
                      <span className="mt-3 text-xs font-black px-2.5 py-1 rounded bg-[#DCFCE7] text-[#166534] self-start border border-[#86EFAC]">
                        Karya Kelulusan
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Rantai Prasyarat Khusus (Tanpa Kode Teknis, Menampilkan Nama Tugas Nyata) */}
              {hasPrereqChain ? (
                <div className="p-5 rounded-xl bg-white border-2 border-[#D4C3A3] space-y-3.5">
                  <div className="flex items-center gap-2.5">
                    <ArrowRight size={22} style={{ color: theme.primary }} />
                    <h4 className="text-lg font-black text-[#3D2614] uppercase tracking-wider">
                      BAGAN ALUR PRASYARAT TUGAS BERANTAI
                    </h4>
                  </div>
                  <p className="text-base text-[#3D2614] font-semibold">
                    Karakter ini memiliki urutan tugas prasyarat khusus. Selesaikan tugas awal untuk membuka akses ke tugas lanjutan dan Tugas Akhir:
                  </p>

                  <div className="space-y-3.5">
                    {tasksWithPrereq.map((task) => (
                      <div key={task.id} className="p-4 rounded-xl bg-[#F5EFE6] border-2 border-[#CBB59D] flex items-center gap-5">
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-black uppercase tracking-wider text-[#8C6D53] block mb-1">
                            Wajib Menyelesaikan Tugas Prasyarat:
                          </span>
                          <span className="text-base font-black text-[#B91C1C] block">
                            {task.prerequisiteTaskIds?.map((pId) => getTaskNameById(pId)).join(' dan ')}
                          </span>
                        </div>
                        <ArrowRight size={24} className="text-[#8C6D53] shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-xs font-black uppercase tracking-wider text-[#166534] block mb-1">
                            Membuka Akses Tugas Lanjutan:
                          </span>
                          <span className="text-base font-black text-[#15803D] block truncate">{task.name}</span>
                          <span className="text-sm font-bold text-[#5C3D28]">Skala {task.scale} &middot; Target {task.targetProgress} Kemajuan</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* Tugas-Tugas Pasti Muncul Lainnya */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sm font-black uppercase tracking-widest text-white px-3.5 py-1.5 rounded" style={{ backgroundColor: theme.primary }}>
                    TUGAS PASTI MUNCUL ({guaranteedTasks.length} TUGAS)
                  </span>
                  <span className="text-base font-bold text-[#5C3D28]">Dijadwalkan pasti masuk ke meja tokomu</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {guaranteedTasks.map((t) => (
                    <div key={t.id} className="p-4 rounded-xl bg-white border-2 border-[#D4C3A3] flex flex-col justify-between shadow-xs">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-black uppercase px-3 py-1 rounded bg-[#F5EFE6] text-[#5C3D28] border border-[#D4C3A3]">
                            {t.scale}
                          </span>
                          <span className="text-sm font-black text-[#8C6D53]">
                            Cycle {t.spawnRange.minCycle} - {t.spawnRange.maxCycle}
                          </span>
                        </div>
                        <h5 className="text-lg font-black text-[#3D2614] line-clamp-1">{t.name}</h5>
                        <p className="text-base font-bold text-[#5C3D28] mt-0.5">{t.course}</p>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-[#EADBCE] flex items-center justify-between text-base font-black">
                        <span className="text-[#FF73FE]">Kemajuan: {t.targetProgress}</span>
                        <span className="text-[#FF976A]">Pemahaman: {t.targetUnderstanding}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Action Dock: Step-by-Step 3-Page Flow */}
      <div className="relative z-30 flex items-center justify-between pt-2 shrink-0">
        {/* Tombol Kiri */}
        {activeTab === 'profile' ? (
          <button
            type="button"
            onClick={() => { soundManager.playSfx('click'); onBack(); }}
            className="px-7 h-14 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-base font-black flex items-center gap-2.5 cursor-pointer transition-all flat-sheen"
          >
            <ArrowLeft size={20} />
            <span>KEMBALI KE ROSTER KARAKTER</span>
          </button>
        ) : activeTab === 'schedule' ? (
          <button
            type="button"
            onClick={() => handleTabChange('profile')}
            className="px-7 h-14 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-base font-black flex items-center gap-2.5 cursor-pointer transition-all flat-sheen"
          >
            <ArrowLeft size={20} />
            <span>KEMBALI KE HALAMAN 1 (PROFIL)</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => handleTabChange('schedule')}
            className="px-7 h-14 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-base font-black flex items-center gap-2.5 cursor-pointer transition-all flat-sheen"
          >
            <ArrowLeft size={20} />
            <span>KEMBALI KE HALAMAN 2 (JADWAL)</span>
          </button>
        )}

        {/* Tombol Kanan */}
        {activeTab === 'profile' ? (
          <button
            type="button"
            onClick={() => handleTabChange('schedule')}
            className="px-9 h-14 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-base font-black flex items-center gap-3 cursor-pointer flat-sheen shadow-lg"
            style={{ borderLeft: `4px solid ${theme.primary}` }}
          >
            <span>LANJUT KE HALAMAN 2: JADWAL KULIAH</span>
            <ArrowRight size={20} />
          </button>
        ) : activeTab === 'schedule' ? (
          <button
            type="button"
            onClick={() => handleTabChange('tasks')}
            className="px-9 h-14 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-base font-black flex items-center gap-3 cursor-pointer flat-sheen shadow-lg"
            style={{ borderLeft: `4px solid ${theme.primary}` }}
          >
            <span>LANJUT KE HALAMAN 3: PETA TUGAS &amp; KELULUSAN</span>
            <ArrowRight size={20} />
          </button>
        ) : charData.isComingSoon ? (
          <div className="px-9 h-14 rounded-xl bg-[#EADBCE] text-[#8C6D53] text-base font-black flex items-center gap-3 select-none">
            <Lock size={20} />
            <span>KARAKTER DALAM RISET (TERKUNCI)</span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => { soundManager.playSfx('click'); setShowConfirmModal(true); }}
            className="px-10 h-14 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-lg font-black flex items-center gap-3 cursor-pointer flat-sheen shadow-xl"
            style={{ borderLeft: `4px solid ${theme.primary}` }}
          >
            <span>MULAI SEMESTER DENGAN {charData.name.toUpperCase()}</span>
            <Play size={22} fill="currentColor" style={{ color: theme.primary }} />
          </button>
        )}
      </div>

      {/* Pop-up Konfirmasi Cepat Memulai Semester */}
      <AnimatePresence>
        {showConfirmModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A]/80 p-6">
            <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 8 }} className="w-[620px] max-w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-8 shadow-2xl space-y-6">
              <div className="flex items-start justify-between border-b-2 border-[#EADBCE] pb-4">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-white px-3 py-1 rounded" style={{ backgroundColor: theme.primary }}>
                    MULAI PERMAINAN &middot; 16 CYCLE
                  </span>
                  <h3 className="text-2xl font-black text-[#3D2614] mt-2 tracking-tight">
                    Yakin Ingin Memulai Semester?
                  </h3>
                </div>
              </div>

              <p className="text-lg font-semibold text-[#5C3D28] leading-relaxed">
                Kamu akan memulai petualangan semester perkuliahan dan membuka cerita prolog visual novel sebagai mahasiswa <strong className="text-[#3D2614]">{charData.name} ({charData.major}, {charData.totalSks} SKS)</strong>.
              </p>

              <div className="flex items-center justify-end gap-4 pt-4 border-t border-[#EADBCE]">
                <button
                  type="button"
                  onClick={() => setShowConfirmModal(false)}
                  className="px-6 py-3.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] text-base font-black cursor-pointer"
                >
                  Periksa Berkas Lagi
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowConfirmModal(false);
                    soundManager.playSfx('success');
                    onConfirmStart(characterId);
                  }}
                  className="px-8 py-3.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-base font-black flex items-center gap-3 cursor-pointer flat-sheen"
                >
                  <span>Mulai Semester Sekarang!</span>
                  <Play size={18} fill="currentColor" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
