// src/prototype/GameplayPrototypeScreen.tsx - Experimental Prototype for Gameplay Layout UX Refactor
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Pin, 
  X, 
  RotateCcw, 
  Coffee, 
  Play, 
  Check, 
  Layers, 
  ScrollText, 
  HelpCircle, 
  Pause, 
  Clock, 
  Sparkles, 
  Info,
  FolderOpen,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { GlassPanel } from '../components/GlassPanel';
import { StatGauge } from '../components/StatGauge';
import { ConditionTray } from '../components/ConditionTray';
import { CardFan } from '../components/CardFan';
import { FloatingNumbersFx, type FloatingItem } from '../components/FloatingNumbersFx';
import { soundManager } from '../components/AudioPlayer';
import teknikJson from '../data/teknik.json';
import type { TechniqueData, TechniqueId } from '../data/types';
import { getCardTier, getCardTierBadgeStyle } from '../engine/deck';

interface GameplayPrototypeScreenProps {
  onReturnToMainMenu: () => void;
}

export const GameplayPrototypeScreen: React.FC<GameplayPrototypeScreenProps> = ({ onReturnToMainMenu }) => {
  // State interaktif simulasi: default ter-pilih kecuali jika ?idle=1 di URL
  const [selectedCardId, setSelectedCardId] = useState<TechniqueId | null>(() => {
    return typeof window !== 'undefined' && window.location.search.includes('idle=1') ? null : 'TEK_33';
  });
  const [hoveredCardId, setHoveredCardId] = useState<TechniqueId | null>(null);
  const [isRestSelected, setIsRestSelected] = useState(false);
  const [rerollsLeft, setRerollsLeft] = useState(2);
  const [floatingItems, setFloatingItems] = useState<FloatingItem[]>([]);
  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [isLaciModalOpen, setIsLaciModalOpen] = useState(false);

  // Kartu tangan prototype (3 kartu yang ada di screenshot user testing)
  const handCards: TechniqueId[] = ['TEK_03', 'TEK_02', 'TEK_33'];

  // Data kartu yang diinspeksi (hover atau selected)
  const allTeknik = teknikJson as TechniqueData[];
  const inspectedCardId = hoveredCardId ?? selectedCardId ?? 'TEK_33';
  const inspectedCard = allTeknik.find((t) => t.id === inspectedCardId) ?? allTeknik[0];
  const selectedCard = allTeknik.find((t) => t.id === selectedCardId) ?? null;

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        if (selectedCardId || isRestSelected) {
          soundManager.playSfx('click');
          setSelectedCardId(null);
          setIsRestSelected(false);
        } else if (isLaciModalOpen) {
          setIsLaciModalOpen(false);
        }
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        soundManager.playSfx('click');
        setIsLaciModalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCardId, isRestSelected, isLaciModalOpen]);

  const triggerFloatingNotification = (newItems: Omit<FloatingItem, 'id' | 'batchId'>[]) => {
    const batchId = `b-${Date.now()}`;
    const itemsWithId: FloatingItem[] = newItems.map((item, idx) => ({ ...item, id: `${batchId}-${idx}`, batchId }));
    setFloatingItems((prev) => [...prev, ...itemsWithId]);
  };

  const handleCardPlayInitiate = (id: TechniqueId) => {
    soundManager.playSfx('card');
    setSelectedCardId(id);
    setIsRestSelected(false);
  };

  const handleCancelCard = () => {
    soundManager.playSfx('click');
    setSelectedCardId(null);
  };

  const handleToggleRest = () => {
    soundManager.playSfx('click');
    setIsRestSelected((prev) => !prev);
    setSelectedCardId(null);
  };

  const handleReroll = () => {
    if (rerollsLeft > 0) {
      soundManager.playSfx('card');
      setRerollsLeft((prev) => prev - 1);
      setSelectedCardId(null);
      triggerFloatingNotification([{ text: 'Kartu Dikocok Ulang', type: 'gain' }]);
    }
  };

  const handleExecute = () => {
    if (selectedCard) {
      soundManager.playSfx('card');
      triggerFloatingNotification([
        { text: `+${selectedCard.progress || 4} Progres`, type: 'progress' },
        { text: `+${selectedCard.understanding || 0} Pemahaman`, type: 'gain' },
        { text: `+4 Energi`, type: 'gain' },
        { text: `+2 Stres`, type: 'stress' },
      ]);
      setSelectedCardId(null);
    } else if (isRestSelected) {
      soundManager.playSfx('rest');
      triggerFloatingNotification([
        { text: '+3 Energi', type: 'gain' },
        { text: '-2 Stres', type: 'gain' },
      ]);
      setIsRestSelected(false);
    }
  };

  const hasSelectedAction = Boolean(selectedCard || isRestSelected);

  // Preview deltas saat aksi dipilih
  const previewDeltas = useMemo(() => {
    if (selectedCard) {
      return {
        energy: selectedCard.energy !== 0 ? selectedCard.energy : undefined,
        joy: selectedCard.joy !== 0 ? selectedCard.joy : undefined,
        stress: selectedCard.stress !== 0 ? selectedCard.stress : undefined,
      };
    }
    if (isRestSelected) return { energy: 3, stress: -2 };
    return undefined;
  }, [selectedCard, isRestSelected]);

  // Data 4 tombol EdgeDock (Tombol LACI [TAB] sudah dihapus untuk mengeliminasi redundansi)
  const edgeDockItems = [
    { label: 'KARTU', key: 'D', icon: Layers, accent: 'text-[#2D6A4F]', tooltip: 'Rencana Belajar (D)' },
    { label: 'CATATAN', key: 'L', icon: ScrollText, accent: 'text-[#B45309]', tooltip: 'Catatan Perkuliahan (L)' },
    { label: 'BANTUAN', key: 'H', icon: HelpCircle, accent: 'text-[#1D4ED8]', tooltip: 'Panduan Bantuan (H)' },
    { label: 'JEDA', key: 'ESC', icon: Pause, accent: 'text-[#B91C1C]', tooltip: 'Menu Jeda (ESC)' },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-between p-6 bg-[var(--color-blue-abyss)] overflow-hidden select-none font-['Plus_Jakarta_Sans',sans-serif]">
      {/* 0. Layer Latar: CrystalBackdrop Meja Belajar Asli */}
      <CrystalBackdrop src="/assets/bg/tabletop_game.webp" />

      {/* 0.1 Top Sandbox Info Pill (Prototype Navigation & Toggle Indicator) */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-1.5 rounded-full bg-[#1A0F0A]/90 border border-[#D4C3A3]/50 shadow-lg text-xs font-bold text-[#FAF6EE] pointer-events-auto">
        <span className="flex items-center gap-1.5 text-amber-300 font-black">
          <span>🧪</span>
          <span>PROTOTYPE LAYOUT BARU</span>
        </span>
        <span className="text-white/40">|</span>
        <span className="text-[#CBB59D]">Tugas di Kiri · False Affordance Hilang · EdgeDock 4 Tombol</span>
        <span className="text-white/40">|</span>
        <button
          onClick={() => {
            soundManager.playSfx('click');
            setSelectedCardId((prev) => (prev ? null : 'TEK_33'));
          }}
          className="px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/40 border border-amber-400/40 text-amber-200 text-[11px] font-black cursor-pointer transition-colors"
        >
          {selectedCardId ? 'Matikan Pilihan Kartu' : 'Simulasi Pilih Kartu'}
        </button>
        <button
          onClick={onReturnToMainMenu}
          className="flex items-center gap-1 px-2.5 py-0.5 rounded bg-rose-500/20 hover:bg-rose-500/40 border border-rose-400/40 text-rose-200 text-[11px] font-black cursor-pointer transition-colors"
        >
          <ArrowLeft size={12} />
          <span>Kembali ke Menu</span>
        </button>
      </div>

      {/* 1. Watermark Babak di Belakang Meja (Tetap Sesuai Approval User Testing) */}
      <div className="absolute top-[32%] left-0 right-0 flex flex-col items-center justify-center pointer-events-none select-none z-0 leading-tight">
        <span className="text-4xl font-black text-white/30 tracking-[0.28em]">
          HARI 1/16
        </span>
        <span className="text-8xl font-black text-white/40 tracking-[0.25em] my-0.5">
          SIANG
        </span>
        <span className="text-3xl font-black text-white/30 tracking-[0.35em]">
          CHAPTER 1
        </span>
      </div>

      {/* 2. TopBar Ramping (Hanya Profil di Kiri dan Vitality Gauges di Kanan) */}
      <div className="relative z-30 w-full flex items-center justify-between pointer-events-none">
        {/* Kluster Kiri: Profil Mahasiswa Raden */}
        <div className="pointer-events-auto">
          <GlassPanel
            shape="cutTR"
            tone="glass-strong"
            className="h-18"
            innerClassName="px-5 py-2.5 flex items-center gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-13 h-13 rounded-xl overflow-hidden border-2 border-[var(--color-coffee-roast)] shadow-xs">
                  <img
                    src="/assets/char/avatars/avatar_chr_01_raden.webp"
                    alt="Raden"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                  <div className="w-full h-full bg-[#3D2614] flex items-center justify-center text-white font-black text-sm">
                    RD
                  </div>
                </div>
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full border border-[var(--color-coffee-dark)] bg-amber-600 flex items-center justify-center text-xs font-bold text-white shadow-xs">
                  ★
                </span>
              </div>

              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <h3 className="font-black text-lg text-[var(--color-ink)] leading-none">
                    Raden
                  </h3>
                  <button className="p-1 rounded hover:bg-[var(--color-paper-card)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer">
                    <Info size={16} />
                  </button>
                </div>
                <p className="text-sm text-[var(--color-ink-muted)] font-black tracking-wide mt-1.5 leading-none">
                  Hubungan Masyarakat · <span className="text-[var(--color-leather-cedar)] font-black">Chapter 1</span>
                </p>
              </div>
            </div>

            {/* Mini Condition Tray */}
            <div className="ml-3 pl-3.5 border-l border-[var(--color-coffee-roast)]/20">
              <ConditionTray
                conditions={[]}
                characterId="CHR-01"
                mentalBurden={1}
              />
            </div>
          </GlassPanel>
        </div>

        {/* Kluster Kanan: 4 Vitality Gauges */}
        <div className="pointer-events-auto">
          <GlassPanel
            shape="cutBL"
            tone="glass-strong"
            className="min-h-18 h-auto"
            innerClassName="px-5 py-2 flex items-center gap-3.5"
          >
            <div className="w-36">
              <StatGauge
                label="Energi"
                value={6}
                type="energy"
                delta={previewDeltas?.energy}
              />
            </div>
            <div className="w-36">
              <StatGauge
                label="Joy"
                value={6}
                type="joy"
                delta={previewDeltas?.joy}
              />
            </div>
            <div className="w-36">
              <StatGauge
                label="Stres"
                value={1}
                type="stress"
                delta={previewDeltas?.stress}
              />
            </div>
            <div className="w-36">
              <StatGauge label="Beban" value={1} max={6} type="burden" />
            </div>
          </GlassPanel>
        </div>
      </div>

      {/* 3. SISI KIRI MEJA: VERTICAL ACADEMIC DOCKET (Relokasi 3 Slot Tugas) */}
      <div className="absolute left-6 top-28 z-20 w-[304px] flex flex-col gap-2.5 pointer-events-auto">
        {/* Header Papan Tugas */}
        <div className="flex items-center justify-between px-2 py-1 bg-[#FAF6EE]/80 border border-[#D4C3A3] rounded-lg shadow-xs backdrop-blur-xs">
          <span className="flex items-center gap-1.5 text-xs font-black tracking-wider text-[#3D2614] uppercase">
            <Pin size={13} className="text-[#B45309]" />
            <span>Papan Tugas Kuliah</span>
          </span>
          <span className="text-[10px] font-black text-[#5C3D28] bg-[#EADBCE] px-1.5 py-0.5 rounded border border-[#CBB59D]">
            1/3 AKTIF
          </span>
        </div>

        {/* Slot 1: Tugas Aktif Tersemat */}
        <motion.div
          whileHover={{ scale: 1.01 }}
          onClick={() => {
            soundManager.playSfx('click');
            setActiveSlot(0);
          }}
          className={`rounded-xl p-3 flex flex-col justify-between transition-all select-none cursor-pointer relative overflow-hidden shadow-xs border-2 ${
            activeSlot === 0
              ? 'bg-[#FAF6EE] border-[#B45309] shadow-md ring-2 ring-[#B45309]/30'
              : 'bg-[#F5EFE6] border-[#D4C3A3] hover:border-[#8C6D53]'
          }`}
        >
          {activeSlot === 0 && (
            <div className="absolute top-0 inset-x-0 h-1 bg-[#B45309]" />
          )}

          {/* Sub-header status tugas */}
          <div className="flex items-center justify-between text-[10px] font-black tracking-wider uppercase mb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-900 border border-blue-300 font-black">
                ◆ KECIL
              </span>
              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 font-black flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                TARGET AKTIF
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[#7A583A] font-bold flex items-center gap-1">
                <Clock size={11} /> 19 babak
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  soundManager.playSfx('click');
                }}
                className="w-4 h-4 rounded hover:bg-rose-100 text-stone-500 hover:text-rose-700 flex items-center justify-center transition-colors"
                title="Kembalikan ke Laci Tugas"
              >
                <X size={12} />
              </button>
            </div>
          </div>

          {/* Judul Tugas */}
          <h4 className="text-sm font-black text-[#3D2614] leading-snug line-clamp-1 mb-2">
            Review Jurnal Media Massa
          </h4>

          {/* Progress Bar Pemahaman (Prasyarat Grade) */}
          <div className="space-y-1 mb-1.5">
            <div className="flex items-center justify-between text-[11px] leading-none">
              <span className="font-bold text-[#5C3D24]">Paham Komunikasi Massa</span>
              <span className="font-black text-emerald-800 flex items-center gap-0.5">
                20/20 pt (100%) <CheckCircle2 size={11} className="text-emerald-600 inline" />
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#EADBCE] overflow-hidden border border-[#CBB59D]">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: '100%' }} />
            </div>
          </div>

          {/* Progress Bar Pengerjaan Tugas */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] leading-none">
              <span className="font-bold text-[#5C3D24]">Progres Pengerjaan</span>
              <span className="font-black text-[#3D2614]">0/35 (0%)</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#EADBCE] overflow-hidden border border-[#CBB59D]">
              <div className="h-full bg-[#B45309] rounded-full" style={{ width: '0%' }} />
            </div>
          </div>
        </motion.div>

        {/* Slot 2: Kosong (Dashed Placeholder) */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            soundManager.playSfx('click');
            setIsLaciModalOpen(true);
          }}
          className="h-[84px] rounded-xl border-2 border-dashed border-[#8C6D53]/40 bg-[#FAF6EE]/60 hover:bg-[#FAF6EE] hover:border-[#8C6D53] flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group select-none shadow-xs"
        >
          <div className="flex items-center gap-1.5 text-xs font-black tracking-wider text-[#3D2614] uppercase">
            <Pin size={14} className="text-[#8C6D53] group-hover:text-[#B45309] transition-colors" />
            <span>+ AMBIL TUGAS [2]</span>
          </div>
          <span className="text-[10px] font-bold text-[#7A583A]">
            PILIH DARI LACI TUGAS <span className="px-1 py-0.2 bg-[#EADBCE] rounded border border-[#CBB59D] font-black">[TAB]</span>
          </span>
        </motion.button>

        {/* Slot 3: Kosong (Dashed Placeholder) */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            soundManager.playSfx('click');
            setIsLaciModalOpen(true);
          }}
          className="h-[84px] rounded-xl border-2 border-dashed border-[#8C6D53]/40 bg-[#FAF6EE]/60 hover:bg-[#FAF6EE] hover:border-[#8C6D53] flex flex-col items-center justify-center gap-1 transition-all cursor-pointer group select-none shadow-xs"
        >
          <div className="flex items-center gap-1.5 text-xs font-black tracking-wider text-[#3D2614] uppercase">
            <Pin size={14} className="text-[#8C6D53] group-hover:text-[#B45309] transition-colors" />
            <span>+ AMBIL TUGAS [3]</span>
          </div>
          <span className="text-[10px] font-bold text-[#7A583A]">
            PILIH DARI LACI TUGAS <span className="px-1 py-0.2 bg-[#EADBCE] rounded border border-[#CBB59D] font-black">[TAB]</span>
          </span>
        </motion.button>

        {/* Tombol Terintegrasi Laci Tugas di Dasar Docket (Menghilangkan tombol Laci di EdgeDock) */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            soundManager.playSfx('click');
            setIsLaciModalOpen(true);
          }}
          className="w-full py-2.5 px-3 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] flex items-center justify-center gap-2 text-xs font-black text-[#3D2614] shadow-xs cursor-pointer transition-all"
        >
          <FolderOpen size={16} className="text-[#B45309]" />
          <span>BUKA LACI TUGAS</span>
          <span className="px-1.5 py-0.5 rounded bg-[#3D2614] text-[#FAF6EE] text-[9px] font-black tracking-wider leading-none">
            TAB
          </span>
        </motion.button>
      </div>

      {/* 4. AREA TENGAH: CARD FAN & BOTTOM CONTROLS */}
      <div 
        className="flex-1 flex flex-col items-center justify-end relative z-10 pb-2"
        onClick={() => { if (hoveredCardId) setHoveredCardId(null); }}
      >
        {/* Tombol Batal Pilih jika ada kartu terpilih */}
        <div className="h-8 flex items-center justify-center mb-1">
          <AnimatePresence>
            {selectedCardId && (
              <motion.button
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                onClick={handleCancelCard}
                className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF6EE] border border-rose-300 shadow-md text-xs font-black text-rose-700 hover:bg-rose-50 cursor-pointer transition-colors"
              >
                <RotateCcw size={12} className="stroke-[3]" />
                <span>BATAL PILIH KARTU</span>
                <span className="text-[10px] px-1 bg-rose-100 rounded text-rose-800 font-mono">ESC</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* 3 Playing Cards Fan */}
        <div className="w-full flex justify-center items-end relative">
          <CardFan
            hand={handCards}
            selectedCardId={selectedCardId}
            hoveredCardId={hoveredCardId}
            currentEnergy={6}
            currentPhase="Siang"
            onPlayCard={handleCardPlayInitiate}
            onCancelCard={handleCancelCard}
            onHoverCard={setHoveredCardId}
          />
        </div>

        {/* Tactile Anime Game Controls: Reroll, Hero Execute, Rest */}
        <div className="z-20 w-full flex items-center justify-center gap-10 mt-2 select-none relative">
          {/* 1. REROLL (Cari Ide) */}
          <div className="flex flex-col items-center">
            <motion.button
              whileHover={rerollsLeft > 0 ? { scale: 1.08 } : {}}
              whileTap={rerollsLeft > 0 ? { scale: 0.94 } : {}}
              disabled={rerollsLeft <= 0}
              onClick={handleReroll}
              className={`w-18 h-18 rounded-full flex items-center justify-center transition-all select-none border-2 ${
                rerollsLeft <= 0
                  ? 'bg-[#EADBCE] border-[#8C6D53]/30 opacity-40 cursor-not-allowed text-[#7A583A]'
                  : 'bg-[#FAF6EE] hover:bg-[#F5EFE6] border-[#8C6D53] text-[#3D2614] cursor-pointer shadow-sm'
              }`}
              title="Kocok ulang kartu di tangan"
            >
              <RotateCcw size={24} className="text-[#5C3D28]" />
            </motion.button>
            <span className="text-sm font-black uppercase tracking-wider text-[#FAF6EE] mt-1.5 leading-none drop-shadow-sm">
              Cari Ide
            </span>
            <span className="text-xs font-black text-[#D4C3A3] leading-none mt-1">
              {rerollsLeft}/2 Kuota
            </span>
          </div>

          {/* 2. EXECUTE (Center Hero Button) - DIBUAT JAUH LEBIH SUBDUED/REDUP KETIKA IDLE */}
          <div className="flex flex-col items-center">
            <motion.button
              whileHover={hasSelectedAction ? { scale: 1.02 } : {}}
              whileTap={hasSelectedAction ? { scale: 0.98 } : {}}
              onClick={hasSelectedAction ? handleExecute : undefined}
              disabled={!hasSelectedAction}
              className={`w-96 h-18 rounded-2xl border-2 flex flex-col justify-center px-7 transition-all select-none relative overflow-hidden ${
                hasSelectedAction
                  ? 'bg-[#5C3D28] hover:bg-[#3D2614] border-[#8C6D53] text-[#FAF6EE] font-black cursor-pointer shadow-lg'
                  : 'bg-[#FAF6EE]/20 border-dashed border-[#FAF6EE]/40 opacity-35 cursor-not-allowed text-[#FAF6EE]/70 backdrop-blur-xs'
              }`}
            >
              <span
                className={`text-xs uppercase tracking-widest font-black leading-tight ${
                  hasSelectedAction ? 'text-amber-200' : 'text-[#FAF6EE]/60'
                }`}
              >
                {hasSelectedAction ? 'AKSI TERPILIH' : 'PILIH AKSI DULU'}
              </span>
              <span
                className={`font-black truncate max-w-[280px] leading-tight mt-0.5 ${
                  hasSelectedAction ? 'text-[#FAF6EE] text-lg' : 'text-[#FAF6EE]/80 text-base'
                }`}
              >
                {selectedCard
                  ? selectedCard.name.toUpperCase()
                  : isRestSelected
                  ? 'ISTIRAHAT SEJENAK'
                  : 'PILIH KARTU / ISTIRAHAT'}
              </span>

              {/* Icon kanan */}
              <div
                className={`absolute right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border flex items-center justify-center ${
                  hasSelectedAction
                    ? 'bg-white/10 border-white/20 text-[#FAF6EE]'
                    : 'bg-white/5 border-white/10 text-white/30'
                }`}
              >
                {hasSelectedAction ? (
                  <Check size={22} className="stroke-[3]" />
                ) : (
                  <Play size={18} fill="currentColor" className="opacity-25 ml-0.5" />
                )}
              </div>
            </motion.button>

            {/* Hint / Sub-keterangan di bawah tombol eksekusi */}
            <div className="h-6 flex items-center justify-center mt-1">
              <span className="text-[11px] font-bold text-[#FAF6EE]/70 drop-shadow-xs">
                {hasSelectedAction
                  ? 'Klik tombol di atas untuk eksekusi babak ini'
                  : 'Sentuh kartu belajar di atas, atau tombol Kopi untuk istirahat'}
              </span>
            </div>
          </div>

          {/* 3. QUICK REST (Istirahat Kopi) */}
          <div className="flex flex-col items-center">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleToggleRest}
              className={`w-18 h-18 rounded-full flex items-center justify-center transition-all select-none border-2 shadow-sm ${
                isRestSelected
                  ? 'bg-amber-100 border-[#B45309] text-[#B45309] ring-2 ring-amber-400'
                  : 'bg-[#FAF6EE] hover:bg-[#F5EFE6] border-[#8C6D53] text-[#3D2614] cursor-pointer'
              }`}
              title="Istirahat sejenak (+3 Energi, -2 Stres)"
            >
              <Coffee size={24} className={isRestSelected ? 'text-[#B45309]' : 'text-[#5C3D28]'} />
            </motion.button>
            <span className="text-sm font-black uppercase tracking-wider text-[#FAF6EE] mt-1.5 leading-none drop-shadow-sm">
              Istirahat
            </span>
            <span className="text-xs font-black text-[#D4C3A3] leading-none mt-1">
              +3 Nrg / -2 Stres
            </span>
          </div>
        </div>
      </div>

      {/* 5. SISI KANAN: CARD INSPECTOR PANEL (Bebas False Affordance - Read-only Sheet) */}
      <div className="absolute right-24 bottom-72 z-30 pointer-events-none">
        <AnimatePresence>
          {inspectedCard && (
            <motion.div
              key="proto-card-inspector"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className={`w-[520px] max-w-[95vw] rounded-2xl p-6 text-left select-none relative overflow-hidden border-2 bg-[#FAF6EE] shadow-2xl ${
                selectedCardId === inspectedCard.id
                  ? 'border-[#B45309]'
                  : 'border-[#8C6D53]'
              }`}
            >
              {/* Header Pita Kartu */}
              <div
                className={`absolute top-0 inset-x-0 h-1.5 ${
                  selectedCardId === inspectedCard.id ? 'bg-[#B45309]' : 'bg-[#8C6D53]'
                }`}
              />

              {/* Title & Badges */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#8C6D53]/20 mt-1">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#5C3D28] mb-1">
                    {selectedCardId === inspectedCard.id && <Pin size={15} className="text-[#B45309]" />}
                    <span>{inspectedCard.id}</span>
                    <span className="text-[#8C6D53]">·</span>
                    <span className={`px-2 py-0.5 rounded border text-xs font-black uppercase ${getCardTierBadgeStyle(inspectedCard.rarity)}`}>
                      {getCardTier(inspectedCard.rarity)}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-[#3D2614] leading-tight truncate">
                    {inspectedCard.name}
                  </h3>
                </div>

                <div className="shrink-0 flex items-center gap-1.5 text-sm font-bold text-[#3D2614] bg-[#F5EFE6] border border-[#8C6D53]/30 px-3 py-1.5 rounded-lg mt-0.5">
                  <Clock size={16} className="text-[#5C3D28]" />
                  <span>{inspectedCard.timeRequirement === 'Bebas' ? 'Bebas' : `Babak ${inspectedCard.timeRequirement}`}</span>
                </div>
              </div>

              {/* Vital Stats Mini Badge Stamps: Energy, Joy, Stress */}
              <div className="grid grid-cols-3 gap-3 py-3 border-b border-[#8C6D53]/20">
                <div className="bg-blue-50/80 border border-blue-300 rounded-xl p-2.5 text-center">
                  <span className="block text-xs font-black text-blue-900 mb-0.5">ENERGI</span>
                  <span className="text-xl font-black text-blue-700">
                    {inspectedCard.energy > 0 ? `+${inspectedCard.energy}` : inspectedCard.energy}
                  </span>
                </div>
                <div className="bg-amber-50/80 border border-amber-300 rounded-xl p-2.5 text-center">
                  <span className="block text-xs font-black text-amber-900 mb-0.5">JOY</span>
                  <span className="text-xl font-black text-amber-700">
                    {inspectedCard.joy > 0 ? `+${inspectedCard.joy}` : inspectedCard.joy}
                  </span>
                </div>
                <div className="bg-rose-50/80 border border-rose-300 rounded-xl p-2.5 text-center">
                  <span className="block text-xs font-black text-rose-900 mb-0.5">STRES</span>
                  <span className="text-xl font-black text-rose-700">
                    {inspectedCard.stress > 0 ? `+${inspectedCard.stress}` : inspectedCard.stress}
                  </span>
                </div>
              </div>

              {/* Output Points: Pemahaman & Progres */}
              <div className="grid grid-cols-2 gap-3 py-3 border-b border-[#8C6D53]/20">
                <div className="bg-emerald-50/80 border border-emerald-300 rounded-xl px-4 py-2.5 flex items-center justify-between">
                  <span className="text-sm font-bold text-emerald-900">Pemahaman</span>
                  <span className="text-lg font-black text-emerald-700">
                    +{inspectedCard.understanding} pt
                  </span>
                </div>
                <div className="bg-amber-50/80 border border-amber-300 rounded-xl px-4 py-2.5 flex items-center justify-between">
                  <span className="text-sm font-bold text-amber-900">Progres</span>
                  <span className="text-lg font-black text-amber-700">
                    +{inspectedCard.progress} pt
                  </span>
                </div>
              </div>

              {/* Efek Khusus Kartu (Menggantikan Deskripsi Naratif) */}
              <div className="py-3">
                {inspectedCard.specialEffect ? (
                  <div className="bg-[#F5EFE6] border border-[#8C6D53]/40 rounded-xl p-3.5 text-[#3D2614] text-xs md:text-sm font-medium leading-relaxed flex items-start gap-2.5 shadow-xs">
                    <Sparkles size={16} className="text-[#B45309] shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <span className="font-black text-[11px] text-[#5C3D28] uppercase tracking-wider block mb-1">
                        EFEK KHUSUS KARTU
                      </span>
                      <p className="text-[#3D2614] font-semibold whitespace-pre-line text-sm leading-relaxed">
                        {inspectedCard.specialEffect}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-[#8C6D53] italic py-1">
                    Tidak ada efek khusus tambahan pada kartu ini.
                  </div>
                )}
              </div>

              {/* CATATAN: BLOK "TERKUNCI DI MEJA - SIAP DIEKSEKUSI ▶" SUDAH DIHAPUS TOTAL DI SINI */}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 6. DOCK UTILITY KANAN: HANYA 4 TOMBOL (Tombol Laci telah dibuang) */}
      <div className="absolute right-4 bottom-24 z-30 flex flex-col gap-2 select-none pointer-events-auto">
        <div className="bg-[#FAF6EE] border-2 border-[#D4C3A3] p-2 rounded-2xl flex flex-col gap-2 shadow-md">
          {edgeDockItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.label}
                whileHover={{ x: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => soundManager.playSfx('click')}
                className="w-16 h-16 bg-[#F5EFE6] hover:bg-[#EADBCE] border-2 border-[#D4C3A3] hover:border-[#8C6D53] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[#3D2614] transition-colors cursor-pointer relative shadow-xs"
                title={item.tooltip}
              >
                <Icon size={20} className={item.accent} />
                <span className="text-[10px] font-black tracking-wider leading-none mt-0.5">
                  {item.label}
                </span>
                <span className="absolute -top-1 -right-1 px-1.5 py-0.5 bg-[#3D2614] border border-[#8C6D53] text-[9px] text-[#FAF6EE] font-black rounded-md shadow-xs leading-none">
                  {item.key}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* 7. Modal Laci Tugas Prototype (Jika dibuka via TAB atau klik tombol) */}
      <AnimatePresence>
        {isLaciModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-xs select-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-[600px] max-w-[90vw] bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#D4C3A3] mb-4">
                <div className="flex items-center gap-2">
                  <FolderOpen size={20} className="text-[#B45309]" />
                  <h3 className="text-xl font-black text-[#3D2614]">Laci Tugas Akademik (Simulasi)</h3>
                </div>
                <button
                  onClick={() => setIsLaciModalOpen(false)}
                  className="p-1 rounded-lg hover:bg-stone-200 text-stone-600 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>
              <p className="text-xs text-[#5C3D24] mb-4">
                Ini adalah modal Laci Tugas yang dipanggil melalui tombol di dasar Papan Tugas Kiri atau shortcut <span className="font-bold bg-[#EADBCE] px-1.5 py-0.5 rounded border border-[#CBB59D]">[TAB]</span>.
              </p>
              <div className="p-4 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] text-center">
                <span className="text-sm font-black text-[#3D2614]">Seluruh tugas semester terdaftar di sini tanpa perlu tombol ganda di dock kanan.</span>
              </div>
              <div className="flex justify-end mt-4">
                <button
                  onClick={() => setIsLaciModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-[#3D2614] text-[#FAF6EE] text-xs font-black hover:bg-[#5C3D24] cursor-pointer"
                >
                  Tutup Laci (Esc)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Numbers & Status FX */}
      <FloatingNumbersFx
        items={floatingItems}
        onCompleteBatch={(batchId) => setFloatingItems((prev) => prev.filter((it) => it.batchId !== batchId))}
        onCompleteItem={(id) => setFloatingItems((prev) => prev.filter((it) => it.id !== id))}
      />
    </div>
  );
};
