// src/components/CampusBulletinModal.tsx - Interactive Campus Newspaper & Corkboard Bulletin Modal (Warta Kampus v2.0)
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Sparkles, Smartphone, ChevronLeft, ChevronRight,
  Newspaper, ClipboardList, ExternalLink, Layers, ArrowRight,
  CheckCircle2, TrendingUp, SlidersHorizontal, Search, Pin,
  Radio, GraduationCap, Flame, Compass, Zap,
} from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ModalBackdrop } from './ModalBackdrop';
import {
  CARD_PATCH_NOTES,
  EXPERT_SPOTLIGHTS,
  type CardPatchNote,
  type ExpertSpotlight,
} from '../data/patchNotesData';

export type BulletinTab = 'release' | 'cards' | 'mobile' | 'app';
export type { CardPatchNote, ExpertSpotlight };

// =========================================================================
// 1A. TRIGGER BUTTON (Kiri Atas Meja Belajar — Bergaya Kliping Koran Mini Ber-Pin)
// =========================================================================
export interface CampusBulletinButtonProps {
  onClick: () => void;
}

export const CampusBulletinButton: React.FC<CampusBulletinButtonProps> = ({ onClick }) => {
  return (
    <motion.div
      whileHover={{ rotate: -1.5, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="relative group select-none pointer-events-auto"
    >
      {/* Corkboard Backing Shadow */}
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#3D2614] rounded-2xl -z-10 border border-[#5C3D24]" />

      {/* Red Pushpin at Top Center */}
      <div className="absolute -top-2.5 left-6 z-20 w-5 h-5 rounded-full bg-[#DC2626] border-2 border-[#3D2614] shadow-sm flex items-center justify-center pointer-events-none">
        <div className="w-1.5 h-1.5 rounded-full bg-[#FCA5A5]" />
      </div>

      <button
        type="button"
        onClick={() => {
          soundManager.playSfx('click');
          onClick();
        }}
        className="flex items-center gap-3.5 px-4 pt-3 pb-2.5 rounded-2xl bg-[#FAF6EE] hover:bg-[#FFFDF9] border-2 border-[#3D2614] text-[#3D2614] shadow-md cursor-pointer transition-colors flat-sheen"
      >
        <div className="w-10 h-10 rounded-xl bg-[#3D2614] border-2 border-[#8C6D53] flex items-center justify-center text-[#F5EFE6] shrink-0">
          <Newspaper size={20} />
        </div>
        <div className="flex flex-col text-left pr-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-wider uppercase text-[#3D2614]">
              HARIAN KAMPUS
            </span>
            <span className="px-2 py-0.5 rounded-md bg-[#B91C1C] text-[#FAF6EE] text-xs font-black uppercase tracking-wider">
              EDISI 2.0
            </span>
          </div>
          <span className="text-xs font-bold text-[#7A583A] border-t border-dashed border-[#CBB59D] pt-0.5 mt-0.5">
            Kliping Rilis &amp; 32 Kartu Baru →
          </span>
        </div>
      </button>
    </motion.div>
  );
};

// =========================================================================
// 1B. FULL POP-UP MODAL (Papan Mading Gabus & Koran Suara Mahasiswa v2.0)
// =========================================================================
export interface CampusBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CampusBulletinModal: React.FC<CampusBulletinModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<BulletinTab>('release');
  const [patchFilter, setPatchFilter] = useState<'ALL' | 'BUFF' | 'ADJUST' | 'REWORK'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedExpertIdx, setSelectedExpertIdx] = useState(0);
  const [mobileShowcaseIdx, setMobileShowcaseIdx] = useState(0);

  const tabs: { id: BulletinTab; page: string; label: string; sub: string; icon: React.ReactNode }[] = [
    { id: 'release', page: 'HAL. 01', label: 'Headline Utama', sub: 'Rilis 2.0 & 6 Mahir', icon: <Sparkles size={16} /> },
    { id: 'cards', page: 'HAL. 02', label: 'Suplemen Kartu', sub: '32 Catatan Balancing', icon: <Layers size={16} /> },
    { id: 'mobile', page: 'HAL. 03', label: 'Lensa Mobile', sub: 'Layar Sentuh 16:9', icon: <Smartphone size={16} /> },
    { id: 'app', page: 'HAL. 04', label: 'Kupon Aplikasi', sub: 'app.jadwalin.xyz', icon: <ClipboardList size={16} /> },
  ];

  const currentTabIdx = tabs.findIndex((t) => t.id === activeTab);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSfx('click');
    const prevIdx = (currentTabIdx - 1 + tabs.length) % tabs.length;
    setActiveTab(tabs[prevIdx].id);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.playSfx('click');
    const nextIdx = (currentTabIdx + 1) % tabs.length;
    setActiveTab(tabs[nextIdx].id);
  };

  const selectTab = (tab: BulletinTab) => {
    soundManager.playSfx('click');
    setActiveTab(tab);
  };

  const patchCounts = useMemo(() => {
    return {
      ALL: CARD_PATCH_NOTES.length,
      BUFF: CARD_PATCH_NOTES.filter((n) => n.type === 'BUFF').length,
      ADJUST: CARD_PATCH_NOTES.filter((n) => n.type === 'ADJUST').length,
      REWORK: CARD_PATCH_NOTES.filter((n) => n.type === 'REWORK').length,
    };
  }, []);

  const filteredPatchNotes = useMemo(() => {
    return CARD_PATCH_NOTES.filter((note) => {
      const matchType = patchFilter === 'ALL' || note.type === patchFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        note.name.toLowerCase().includes(q) ||
        note.param.toLowerCase().includes(q) ||
        note.reason.toLowerCase().includes(q);
      return matchType && matchSearch;
    });
  }, [patchFilter, searchQuery]);

  if (!isOpen) return null;

  const activeExpert = EXPERT_SPOTLIGHTS[selectedExpertIdx] ?? EXPERT_SPOTLIGHTS[0];

  const mobileFeatures = [
    {
      title: '1-Tap Card Throw (Sekali Sentuh)',
      badge: 'KONTROL RESPONSIF',
      desc: 'Tidak perlu drag-and-drop yang rumit di layar kecil. Cukup ketuk kartu teknik belajar untuk melihat inspektor, lalu ketuk tombol eksekusi untuk langsung melempar kartu ke meja belajar!',
      tip: 'Mendukung pembatalan pilihan kartu cukup dengan mengetuk area kosong.',
    },
    {
      title: 'Kanvas 16:9 Otomatis & Anti-Gepeng',
      badge: 'PROPORSI PRESISI',
      desc: 'Seluruh tata letak meja belajar, papan tugas aktif, dan laci akademik terkunci secara proporsional di mode landscape ponsel maupun tablet tanpa ada teks yang terpotong.',
      tip: 'Gunakan fitur Layar Penuh (Fullscreen) di menu Pengaturan untuk pengalaman maksimal.',
    },
    {
      title: 'Mode Hemat Kuota & Penyimpanan Lokal',
      badge: 'RINGAN & CEPAT',
      desc: 'Seluruh ilustrasi kartu dan aset kampus telah dikompresi ke format WebP ringan. Progres semester otomatis tersimpan di perangkatmu setiap pergantian babak.',
      tip: 'Aman dimainkan sembari menunggu dosen masuk kelas atau di kereta komuter.',
    },
  ];

  return (
    <ModalBackdrop zIndex="z-[105]" onClose={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 14, rotate: -0.5 }}
        animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 14 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[1140px] max-w-[96vw] h-[790px] max-h-[93vh] bg-[#3D2614] border-4 border-[#241711] rounded-3xl p-3 sm:p-4 shadow-2xl z-10 flex flex-col select-none"
      >
        {/* Top Metal Binder Clips on Wooden Frame */}
        <div className="absolute -top-3.5 left-16 z-30 w-12 h-5 rounded-t-lg bg-[#241711] border-2 border-[#8C6D53] flex items-center justify-center pointer-events-none">
          <div className="w-6 h-1.5 rounded-full bg-[#D4C3A3]" />
        </div>
        <div className="absolute -top-3.5 right-24 z-30 w-12 h-5 rounded-t-lg bg-[#241711] border-2 border-[#8C6D53] flex items-center justify-center pointer-events-none">
          <div className="w-6 h-1.5 rounded-full bg-[#D4C3A3]" />
        </div>

        {/* Corkboard Surface Container */}
        <div className="flex-1 bg-[#D8C1A3] border-2 border-[#5C3D24] rounded-2xl p-3 sm:p-4 flex flex-col gap-3 overflow-hidden relative">
          {/* =================================================================== */}
          {/* NEWSPAPER MASTHEAD BANNER (Koran Suara Mahasiswa)                   */}
          {/* =================================================================== */}
          <div className="relative bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl px-5 py-3 shadow-md shrink-0">
            {/* Corner Washi Tape */}
            <div
              className="absolute -top-2.5 left-6 px-3 py-0.5 bg-[#EADBCE] border border-[#8C6D53] text-xs font-black uppercase tracking-widest text-[#5C3D28] -rotate-2 pointer-events-none"
              style={{ clipPath: 'polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)' }}
            >
              MADING RESMI BEM &amp; REKTORAT
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b-4 border-double border-[#3D2614] pb-2.5">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#3D2614] text-[#FAF6EE] border-2 border-[#8C6D53] flex items-center justify-center shrink-0 shadow-xs">
                  <Newspaper size={26} />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-black uppercase tracking-widest text-[#B45309]">
                      ★ SUARA MAHASISWA · HARIAN JADWAL-IN! ★
                    </span>
                    <span className="text-xs font-bold text-[#7A583A]">
                      | VOL. II · NO. 16 · EDISI SEMESTER BARU
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#3D2614] tracking-tight uppercase leading-none mt-0.5">
                    WARTA &amp; PEMBARUAN KAMPUS
                  </h2>
                </div>
              </div>

              {/* Right Stamp & Close Button */}
              <div className="flex items-center gap-3 self-end sm:self-center">
                {/* Animated Red Rubber Stamp */}
                <motion.div
                  key={activeTab}
                  initial={{ scale: 1.35, rotate: -12, opacity: 0 }}
                  animate={{ scale: 1, rotate: -4, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                  className="hidden md:flex flex-col items-center px-3 py-1 rounded-xl border-2 border-[#B91C1C] bg-[#FEE2E2] text-[#B91C1C]"
                >
                  <span className="text-xs font-black uppercase tracking-widest leading-none">
                    TERBIT RESMI
                  </span>
                  <span className="text-xs font-extrabold leading-tight">
                    VERSI 2.0 AKTIF
                  </span>
                </motion.div>

                {/* Prev / Next Page Flipper */}
                <div className="flex items-center gap-1 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-xl p-1">
                  <button
                    type="button"
                    onClick={handlePrev}
                    title="Halaman Sebelumnya"
                    className="w-8 h-8 rounded-lg bg-[#FAF6EE] hover:bg-[#EADBCE] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <span className="px-2 text-xs font-black text-[#3D2614]">
                    {currentTabIdx + 1}/4
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    title="Halaman Selanjutnya"
                    className="w-8 h-8 rounded-lg bg-[#FAF6EE] hover:bg-[#EADBCE] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundManager.playSfx('click');
                    onClose();
                  }}
                  className="w-10 h-10 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border-2 border-[#241711] flex items-center justify-center cursor-pointer transition-colors"
                  title="Tutup Warta"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Sub-header Newspaper Info Strip & Rubrik Folder Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2.5">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => selectTab(tab.id)}
                    className={`relative flex items-center gap-2.5 px-3.5 py-2 rounded-xl border-2 text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-sm -translate-y-0.5'
                        : 'bg-[#F5EFE6] text-[#3D2614] border-[#D4C3A3] hover:bg-[#EADBCE]'
                    }`}
                  >
                    {/* Moving Pushpin Indicator on Active Tab */}
                    {isActive && (
                      <motion.div
                        layoutId="warta-active-pin"
                        className="absolute -top-2 right-3 w-4 h-4 rounded-full bg-[#DC2626] border-2 border-[#FAF6EE] shadow-xs"
                        transition={{ type: 'spring', stiffness: 380, damping: 25 }}
                      />
                    )}

                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-[#5C3D24] text-[#FAF6EE] border-[#8C6D53]'
                          : 'bg-[#EADBCE] text-[#5C3D24] border-[#CBB59D]'
                      }`}
                    >
                      {tab.icon}
                    </div>
                    <div className="min-w-0">
                      <span
                        className={`block text-xs font-black uppercase tracking-wider leading-none ${
                          isActive ? 'text-[#FCD34D]' : 'text-[#8C6D53]'
                        }`}
                      >
                        {tab.page}
                      </span>
                      <span className="block text-sm font-black truncate leading-tight mt-0.5">
                        {tab.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =================================================================== */}
          {/* NEWSPAPER PAGE SHEET BODY (Animated Flip per Rubrik)                */}
          {/* =================================================================== */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <AnimatePresence mode="wait">
              {/* =============================================================== */}
              {/* HAL. 01: HEADLINE RILIS 2.0 & SPOTLIGHT 6 MAHASISWA EXPERT      */}
              {/* =============================================================== */}
              {activeTab === 'release' && (
                <motion.div
                  key="page-release"
                  initial={{ opacity: 0, x: 18, rotate: 0.4 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -18, rotate: -0.4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full grid grid-cols-12 gap-4 overflow-y-auto lg:overflow-hidden pr-1 custom-scrollbar"
                >
                  {/* LEFT 7 COLS: Broadsheet Newspaper Headline + Interactive Expert Roster */}
                  <div className="col-span-12 lg:col-span-7 bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-md overflow-y-auto custom-scrollbar">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] text-xs font-black uppercase tracking-wider">
                          BERITA UTAMA · EDISI 2.0
                        </span>
                        <span className="text-xs font-black text-[#7A583A] uppercase">
                          Oleh: Redaksi Kampus Jadwal-In
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black text-[#3D2614] leading-tight">
                        Semester Baru Dibuka! 6 Mahasiswa Mode Mahir &amp; Wajah Baru Kampus Resmi Hadir!
                      </h3>

                      {/* Newspaper Dropcap Paragraph */}
                      <p className="text-sm sm:text-base font-semibold text-[#5C3D24] leading-relaxed">
                        <span className="float-left text-4xl font-black text-[#3D2614] bg-[#EADBCE] border-2 border-[#3D2614] rounded-xl px-3 py-1 mr-3 mt-0.5 leading-none">
                          S
                        </span>
                        emester perkuliahan baru kini jauh lebih menantang dan hidup! Pembaruan besar Versi 2.0 membawa 6 karakter mahasiswa Mode Mahir dengan mekanik spesifik jurusan, perombakan rumus 32 kartu teknik belajar, radio analog FM di meja belajar, serta buku arsip transkrip KHS baru.
                      </p>
                    </div>

                    {/* Interactive Feature: Klik Intip 6 Mahasiswa Mode Mahir */}
                    <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
                          <GraduationCap size={16} className="text-[#B45309]" />
                          <span>PROFIL 6 MAHASISWA MODE MAHIR (KLIK UNTUK INTIP MEKANIK):</span>
                        </span>
                        <span className="text-xs font-black text-[#7A583A]">
                          {selectedExpertIdx + 1}/6 Mahasiswa
                        </span>
                      </div>

                      {/* 6 Character Selector Pills */}
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                        {EXPERT_SPOTLIGHTS.map((exp, idx) => {
                          const isSelected = idx === selectedExpertIdx;
                          return (
                            <button
                              key={exp.name}
                              type="button"
                              onClick={() => {
                                soundManager.playSfx('click');
                                setSelectedExpertIdx(idx);
                              }}
                              className={`px-2.5 py-2 rounded-xl text-xs font-black uppercase tracking-wide border-2 transition-all cursor-pointer text-center ${
                                isSelected
                                  ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-xs -translate-y-0.5'
                                  : 'bg-[#FAF6EE] text-[#5C3D24] border-[#CBB59D] hover:bg-[#EADBCE]'
                              }`}
                            >
                              {exp.name}
                            </button>
                          );
                        })}
                      </div>

                      {/* Active Character Spotlight Card */}
                      <div className="bg-[#FAF6EE] border-2 border-[#CBB59D] rounded-xl p-3.5 flex flex-col gap-1.5">
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2">
                            <strong className="text-base font-black text-[#3D2614]">
                              {activeExpert.name}
                            </strong>
                            <span className="text-xs font-bold text-[#7A583A]">
                              · {activeExpert.major}
                            </span>
                          </div>
                          <span
                            className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase ${activeExpert.badgeBg} ${activeExpert.badgeText}`}
                          >
                            {activeExpert.gimmick}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
                          {activeExpert.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT 5 COLS: 3 Pinned Corkboard Memo Notes */}
                  <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-3 overflow-y-auto custom-scrollbar">
                    {/* Pinned Note 1: Card Balancing */}
                    <div className="relative bg-[#FFFBEB] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md hover:-rotate-1 transition-transform">
                      <div className="absolute -top-2 right-5 w-4 h-4 rounded-full bg-[#DC2626] border-2 border-[#3D2614]" />
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#DCFCE7] border-2 border-[#166534] flex items-center justify-center text-[#166534] shrink-0">
                          <Layers size={20} />
                        </div>
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black uppercase tracking-wider text-[#166534]">
                              KLIPING #1 · STRATEGI DECK
                            </span>
                          </div>
                          <h4 className="text-base font-black text-[#3D2614]">
                            Penyeimbangan 32 Kartu Teknik Belajar
                          </h4>
                          <p className="text-sm font-semibold text-[#5C3D24] leading-snug">
                            Lonjakan poin pemahaman dan cicilan tugas kini jauh lebih terasa. Kartu <em>Rubber Duck</em> gratis 0⚡ dan <em>SKS</em> dijamin hadir di Hari 16!
                          </p>
                          <button
                            type="button"
                            onClick={() => selectTab('cards')}
                            className="mt-1 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black uppercase tracking-wider cursor-pointer transition-colors"
                          >
                            <span>Buka Suplemen Kartu (Hal. 02)</span>
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Pinned Note 2: Vintage FM Radio */}
                    <div className="relative bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md hover:rotate-1 transition-transform">
                      <div className="absolute -top-2 left-5 w-4 h-4 rounded-full bg-[#2563EB] border-2 border-[#3D2614]" />
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] border-2 border-[#B45309] flex items-center justify-center text-[#B45309] shrink-0">
                          <Radio size={20} />
                        </div>
                        <div className="space-y-1 flex-1">
                          <span className="text-xs font-black uppercase tracking-wider text-[#B45309]">
                            KLIPING #2 · SUASANA MEJA BELAJAR
                          </span>
                          <h4 className="text-base font-black text-[#3D2614]">
                            Radio Tuner FM Analog &amp; Pengaturan Binder
                          </h4>
                          <p className="text-sm font-semibold text-[#5C3D24] leading-snug">
                            Geser frekuensi radio analog di menu Pengaturan untuk memilih 4 stasiun musik latar, atur kecepatan teks cerita, dan mode layar penuh.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Pinned Note 3: Archive & Pin Run */}
                    <div className="relative bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 shadow-md hover:-rotate-1 transition-transform">
                      <div className="absolute -top-2 right-8 w-4 h-4 rounded-full bg-[#16A34A] border-2 border-[#3D2614]" />
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#F3E8FF] border-2 border-[#6B21A8] flex items-center justify-center text-[#6B21A8] shrink-0">
                          <Pin size={20} />
                        </div>
                        <div className="space-y-1 flex-1">
                          <span className="text-xs font-black uppercase tracking-wider text-[#6B21A8]">
                            KLIPING #3 · REKAM JEJAK AKADEMIK
                          </span>
                          <h4 className="text-base font-black text-[#3D2614]">
                            Buku Arsip KHS, Sematkan Run &amp; MAPS-15
                          </h4>
                          <p className="text-sm font-semibold text-[#5C3D24] leading-snug">
                            Sematkan hingga 5 riwayat semester terbaikmu, periksa peringkat 3 kartu terfavorit, tempo keputusan, dan 3 dimensi regulasi diri.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* =============================================================== */}
              {/* HAL. 02: SUPLEMEN KARTU (KATALOG 32 PATCH NOTES INTERAKTIF)     */}
              {/* =============================================================== */}
              {activeTab === 'cards' && (
                <motion.div
                  key="page-cards"
                  initial={{ opacity: 0, x: 18, rotate: 0.4 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -18, rotate: -0.4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 shadow-md overflow-hidden"
                >
                  {/* Filter & Search Bar */}
                  <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 border-b-2 border-[#D4C3A3] pb-3 shrink-0">
                    {/* Category Filter Buttons with Counts */}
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

                    {/* Quick Search Input */}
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

                  {/* 2-Column Card Clipping Grid */}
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
                              {/* Top Header of Card Note */}
                              <div className="flex items-start justify-between gap-2">
                                <div>
                                  <h5 className="text-base font-black text-[#3D2614] leading-snug">
                                    {note.name}
                                  </h5>
                                  <span className="text-xs font-bold text-[#7A583A]">
                                    Aspek: {note.param}
                                  </span>
                                </div>
                                <span
                                  className={`px-2.5 py-0.5 rounded-lg border text-xs font-black uppercase shrink-0 ${badgeStyle}`}
                                >
                                  {note.type}
                                </span>
                              </div>

                              {/* Before -> After Comparison Box */}
                              <div className="bg-[#FAF6EE] border border-[#CBB59D] rounded-xl p-2.5 flex items-center gap-2 flex-wrap text-sm font-black">
                                <span className="text-[#991B1B] line-through">
                                  {note.before}
                                </span>
                                <ArrowRight size={15} className="text-[#8C6D53] shrink-0" />
                                <span className="text-[#166534] flex items-center gap-1">
                                  <TrendingUp size={15} className="shrink-0" />
                                  <span>{note.after}</span>
                                </span>
                              </div>
                            </div>

                            {/* Reason Footer */}
                            <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed border-t border-dashed border-[#D4C3A3] pt-2">
                              {note.reason}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}

              {/* =============================================================== */}
              {/* HAL. 03: LENSA MOBILE (INTERACTIVE POCKET DEVICE SHOWCASE)      */}
              {/* =============================================================== */}
              {activeTab === 'mobile' && (
                <motion.div
                  key="page-mobile"
                  initial={{ opacity: 0, x: 18, rotate: 0.4 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -18, rotate: -0.4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 grid grid-cols-12 gap-5 shadow-md overflow-y-auto custom-scrollbar"
                >
                  {/* Left 5 Cols: Interactive Feature Selector */}
                  <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] text-xs font-black uppercase tracking-wider">
                        <Smartphone size={14} />
                        <span>EDISI POCKET · MOBILE &amp; TABLET</span>
                      </span>
                      <h3 className="text-2xl font-black text-[#3D2614] leading-tight">
                        Meja Belajar Kini Muat di Saku Celanamu!
                      </h3>
                      <p className="text-sm font-semibold text-[#5C3D24] leading-relaxed">
                        Klik salah satu keunggulan di bawah untuk melihat bagaimana antarmuka Jadwal-In beradaptasi di layar sentuh:
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {mobileFeatures.map((feat, idx) => {
                        const isSelected = mobileShowcaseIdx === idx;
                        return (
                          <button
                            key={feat.title}
                            type="button"
                            onClick={() => {
                              soundManager.playSfx('click');
                              setMobileShowcaseIdx(idx);
                            }}
                            className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              isSelected
                                ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-sm'
                                : 'bg-[#F5EFE6] text-[#3D2614] border-[#D4C3A3] hover:bg-[#EADBCE]'
                            }`}
                          >
                            <div className="space-y-0.5">
                              <span
                                className={`block text-xs font-black uppercase tracking-wider ${
                                  isSelected ? 'text-[#FCD34D]' : 'text-[#8C6D53]'
                                }`}
                              >
                                0{idx + 1} · {feat.badge}
                              </span>
                              <strong className="block text-base font-black">
                                {feat.title}
                              </strong>
                            </div>
                            <ArrowRight size={18} className="shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right 7 Cols: Simulated Handheld Landscape Screen Frame */}
                  <div className="col-span-12 lg:col-span-7 flex items-center justify-center">
                    <div className="w-full bg-[#241711] border-4 border-[#5C3D24] rounded-3xl p-4 sm:p-5 shadow-xl relative">
                      {/* Simulated Phone Speaker / Camera Notch on Left */}
                      <div className="hidden sm:block absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-16 rounded-full bg-[#3D2614]" />

                      {/* Phone Inner Screen */}
                      <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 sm:p-6 space-y-4">
                        <div className="flex items-center justify-between border-b-2 border-[#D4C3A3] pb-3">
                          <span className="px-3 py-1 rounded-lg bg-[#3D2614] text-[#FAF6EE] text-xs font-black uppercase tracking-wider">
                            SIMULASI LAYAR LANDSCAPE 16:9
                          </span>
                          <span className="text-xs font-black text-[#166534] flex items-center gap-1">
                            <CheckCircle2 size={14} /> 60 FPS Touch Ready
                          </span>
                        </div>

                        <div className="space-y-2">
                          <span className="text-xs font-black uppercase tracking-wider text-[#B45309]">
                            {mobileFeatures[mobileShowcaseIdx].badge}
                          </span>
                          <h4 className="text-xl sm:text-2xl font-black text-[#3D2614]">
                            {mobileFeatures[mobileShowcaseIdx].title}
                          </h4>
                          <p className="text-base font-semibold text-[#5C3D24] leading-relaxed">
                            {mobileFeatures[mobileShowcaseIdx].desc}
                          </p>
                        </div>

                        <div className="bg-[#FAF6EE] border-2 border-dashed border-[#8C6D53] rounded-xl p-3.5 flex items-center gap-3">
                          <Zap size={20} className="text-[#B45309] shrink-0" />
                          <p className="text-sm font-bold text-[#3D2614]">
                            <strong>Tips Mahasiswa:</strong> {mobileFeatures[mobileShowcaseIdx].tip}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* =============================================================== */}
              {/* HAL. 04: KUPON APLIKASI NYATA (app.jadwalin.xyz TEAR-OFF FLYER) */}
              {/* =============================================================== */}
              {activeTab === 'app' && (
                <motion.div
                  key="page-app"
                  initial={{ opacity: 0, x: 18, rotate: 0.4 }}
                  animate={{ opacity: 1, x: 0, rotate: 0 }}
                  exit={{ opacity: 0, x: -18, rotate: -0.4 }}
                  transition={{ duration: 0.2 }}
                  className="h-full bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl p-5 grid grid-cols-12 gap-5 shadow-md overflow-y-auto custom-scrollbar"
                >
                  {/* Left 7 Cols: Flyer Utama */}
                  <div className="col-span-12 lg:col-span-7 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-lg bg-[#DBEAFE] text-[#1D4ED8] border border-[#93C5FD] text-xs font-black uppercase tracking-wider flex items-center gap-1.5">
                          <Compass size={14} />
                          <span>UTILITAS DUNIA NYATA</span>
                        </span>
                        <span className="px-3 py-1 rounded-lg bg-[#EADBCE] text-[#3D2614] text-xs font-black">
                          GRATIS · TANPA IKLAN
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-black text-[#3D2614] leading-tight">
                        Dari Meja Game ke Kampus Nyata: Aplikasi Perencana Jadwal-In!
                      </h3>

                      <p className="text-base font-semibold text-[#5C3D24] leading-relaxed">
                        Selesai berlatih regulasi diri di dalam game? Kini saatnya mempraktikkan langsung teknik <em>Task Chunking</em>, <em>Pomodoro</em>, dan <em>Matriks Prioritas</em> untuk tugas kuliah dan skripsimu yang sesungguhnya!
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3.5 space-y-1">
                        <span className="text-xs font-black uppercase text-[#1D4ED8]">01 · KALENDER SKS</span>
                        <h5 className="text-base font-black text-[#3D2614]">Pantau Tenggat</h5>
                        <p className="text-sm font-semibold text-[#5C3D24]">
                          Catat jadwal kuliah, ruang kelas, dan alarm deadline tugas di satu papan.
                        </p>
                      </div>
                      <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3.5 space-y-1">
                        <span className="text-xs font-black uppercase text-[#166534]">02 · ANTI-PANIK</span>
                        <h5 className="text-base font-black text-[#3D2614]">Pecah Tugas Besar</h5>
                        <p className="text-sm font-semibold text-[#5C3D24]">
                          Ubah skripsi dan laporan praktikum menjadi daftar cicilan harian yang ringan.
                        </p>
                      </div>
                      <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3.5 space-y-1">
                        <span className="text-xs font-black uppercase text-[#B45309]">03 · FOKUS PENUH</span>
                        <h5 className="text-base font-black text-[#3D2614]">Timer Pomodoro</h5>
                        <p className="text-sm font-semibold text-[#5C3D24]">
                          Mulai sesi fokus 25 menit dengan pengingat istirahat agar bebas burnout.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right 5 Cols: Perforated Tear-Off Coupon Ticket */}
                  <div className="col-span-12 lg:col-span-5 flex items-center">
                    <div className="w-full bg-[#FFFBEB] border-2 border-[#3D2614] border-l-4 border-l-dashed rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-md relative">
                      <div className="space-y-2 text-center">
                        <span className="inline-block px-3 py-1 rounded-full bg-[#FEF3C7] border border-[#F59E0B] text-xs font-black uppercase tracking-widest text-[#B45309]">
                          ✂ KUPON AKSES MAHASISWA ✂
                        </span>
                        <h4 className="text-2xl font-black text-[#3D2614]">
                          app.jadwalin.xyz
                        </h4>
                        <p className="text-sm font-semibold text-[#5C3D24]">
                          Buka langsung lewat browser ponsel atau laptopmu tanpa perlu instalasi rumit.
                        </p>
                      </div>

                      <div className="bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-3 space-y-1.5 text-sm font-bold text-[#3D2614]">
                        <div className="flex items-center gap-2">
                          <Flame size={16} className="text-[#B45309] shrink-0" />
                          <span>Sinkron dengan metode belajar di game</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-[#16A34A] shrink-0" />
                          <span>Dirancang khusus untuk mahasiswa 17–25 tahun</span>
                        </div>
                      </div>

                      <a
                        href="https://app.jadwalin.xyz/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => soundManager.playSfx('click')}
                        className="w-full py-3.5 px-4 rounded-2xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FAF6EE] border-2 border-[#1E3A8A] text-base font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all flat-sheen shadow-md"
                      >
                        <span>Buka Web App Sekarang</span>
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* =================================================================== */}
          {/* BOTTOM LIVE CAMPUS TICKER + CLOSE ACTION                            */}
          {/* =================================================================== */}
          <div className="bg-[#3D2614] text-[#FAF6EE] border-2 border-[#241711] rounded-2xl px-4 py-2 flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0 flex-1 overflow-hidden">
              <span className="px-2.5 py-0.5 rounded-md bg-[#B91C1C] text-[#FAF6EE] text-xs font-black uppercase tracking-wider shrink-0">
                INFO KAMPUS
              </span>
              <p className="text-xs sm:text-sm font-bold text-[#F5EFE6] truncate">
                {activeTab === 'release'
                  ? '📢 Selesaikan semester dengan mahasiswa Reguler untuk membuka tantangan 6 mahasiswa Mode Mahir!'
                  : activeTab === 'cards'
                  ? '🃏 Tips Deck: Gunakan fitur Cari di kanan atas untuk menemukan perubahan kartu andalanmu secara cepat!'
                  : activeTab === 'mobile'
                  ? '📱 Tips Mobile: Putar layar ponselmu ke posisi mendatar (Landscape) agar meja belajar tampil utuh!'
                  : '🚀 Kunjungi app.jadwalin.xyz kapan saja untuk menyusun jadwal kuliah dan mencicil tugas harianmu!'}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                onClose();
              }}
              className="px-4 py-1.5 rounded-xl bg-[#FAF6EE] hover:bg-[#EADBCE] text-[#3D2614] text-xs font-black uppercase tracking-wider cursor-pointer transition-colors shrink-0"
            >
              Tutup Koran
            </button>
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};

// Backward-compatible alias for existing imports
export const CampusBulletinWidget: React.FC<{ onOpenModal?: () => void; isModalOpen?: boolean }> = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <CampusBulletinButton onClick={() => setIsOpen(true)} />
      <CampusBulletinModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};

export const TeaserVideoWidget = CampusBulletinWidget;

// Deprecated no-op placeholder for TeaserVideoModal to avoid any breaking imports
export const TeaserVideoModal: React.FC<{ isOpen?: boolean; onClose?: () => void }> = () => null;
