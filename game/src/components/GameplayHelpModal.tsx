// src/components/GameplayHelpModal.tsx - Dynamic Accurate All-at-Once Coach Marks Overlay [H]
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, X, Pin, Activity, Coffee, Layers, User, Sparkles } from 'lucide-react';
import { soundManager } from './AudioPlayer';

interface GameplayHelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

export const GameplayHelpModal: React.FC<GameplayHelpModalProps> = ({ isOpen, onClose }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 1920, height: 1080 });
  const [rects, setRects] = useState<{
    tasks?: RectBox;
    profile?: RectBox;
    vitals?: RectBox;
    dock?: RectBox;
    cards?: RectBox;
  }>({});

  const measureTargets = useCallback(() => {
    if (!containerRef.current) return;
    const cRect = containerRef.current.getBoundingClientRect();
    if (cRect.width === 0 || cRect.height === 0) return;

    setContainerSize({ width: Math.round(cRect.width), height: Math.round(cRect.height) });

    const getRel = (selector: string, pad = 8): RectBox | undefined => {
      const el = document.querySelector(selector);
      if (!el) return undefined;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return undefined;
      return {
        top: Math.round(r.top - cRect.top - pad),
        left: Math.round(r.left - cRect.left - pad),
        width: Math.round(r.width + pad * 2),
        height: Math.round(r.height + pad * 2),
      };
    };

    // Cards + Bottom Controls combined box
    const handEl = document.querySelector('#tutorial-hand-cards');
    const actionEl = document.querySelector('#tutorial-quick-actions');
    let cardsBox: RectBox | undefined;
    if (handEl && actionEl) {
      const rh = handEl.getBoundingClientRect();
      const ra = actionEl.getBoundingClientRect();
      const top = Math.min(rh.top, ra.top);
      const bottom = Math.max(rh.bottom, ra.bottom);
      const left = Math.min(rh.left, ra.left);
      const right = Math.max(rh.right, ra.right);
      const pad = 12;
      cardsBox = {
        top: Math.round(top - cRect.top - pad),
        left: Math.round(left - cRect.left - pad),
        width: Math.round(right - left + pad * 2),
        height: Math.round(bottom - top + pad * 2),
      };
    } else if (handEl) {
      cardsBox = getRel('#tutorial-hand-cards', 12);
    }

    setRects({
      tasks: getRel('#tutorial-active-tasks', 8),
      profile: getRel('#tutorial-profile-cluster', 8) || getRel('#tutorial-char-crest', 8),
      vitals: getRel('#tutorial-vitals', 8),
      dock: getRel('#tutorial-edge-dock', 8),
      cards: cardsBox,
    });
  }, []);

  useLayoutEffect(() => {
    if (!isOpen) return;
    measureTargets();
    const rafId = requestAnimationFrame(measureTargets);
    const timerId = setTimeout(measureTargets, 60);

    window.addEventListener('resize', measureTargets);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
      window.removeEventListener('resize', measureTargets);
    };
  }, [isOpen, measureTargets]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'h' || e.key === 'H') {
        e.preventDefault();
        soundManager.playSfx('click');
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        ref={containerRef}
        className="absolute inset-0 z-[110] bg-[#1A0F0A]/80 select-none overflow-hidden flex flex-col items-center justify-between pointer-events-auto cursor-default"
        onClick={onClose}
      >
        {/* ========================================================================= */}
        {/* 0. DYNAMIC SPOTLIGHT HIGHLIGHT FRAMES (KOTAK SOROT AKURAT PIXEL ELEMEN)   */}
        {/* ========================================================================= */}

        {/* Sorot 1: Papan Tugas di Meja (Left Docket) */}
        {rects.tasks && (
          <div
            style={{
              top: `${rects.tasks.top}px`,
              left: `${rects.tasks.left}px`,
              width: `${rects.tasks.width}px`,
              height: `${rects.tasks.height}px`,
            }}
            className="absolute rounded-2xl border-3 border-dashed border-amber-400 bg-amber-400/15 pointer-events-none shadow-[0_0_25px_rgba(251,191,36,0.4)]"
          />
        )}

        {/* Sorot 2: Profil & Trait Karakter (Top Left) */}
        {rects.profile && (
          <div
            style={{
              top: `${rects.profile.top}px`,
              left: `${rects.profile.left}px`,
              width: `${rects.profile.width}px`,
              height: `${rects.profile.height}px`,
            }}
            className="absolute rounded-2xl border-3 border-dashed border-sky-400 bg-sky-400/15 pointer-events-none shadow-[0_0_25px_rgba(56,189,248,0.4)]"
          />
        )}

        {/* Sorot 3: 4 Vitalitas Mahasiswa (Top Right) */}
        {rects.vitals && (
          <div
            style={{
              top: `${rects.vitals.top}px`,
              left: `${rects.vitals.left}px`,
              width: `${rects.vitals.width}px`,
              height: `${rects.vitals.height}px`,
            }}
            className="absolute rounded-2xl border-3 border-dashed border-rose-400 bg-rose-400/15 pointer-events-none shadow-[0_0_25px_rgba(251,113,133,0.4)]"
          />
        )}

        {/* Sorot 4: Pintasan Lembar Binder (Right Edge Dock) */}
        {rects.dock && (
          <div
            style={{
              top: `${rects.dock.top}px`,
              left: `${rects.dock.left}px`,
              width: `${rects.dock.width}px`,
              height: `${rects.dock.height}px`,
            }}
            className="absolute rounded-2xl border-3 border-dashed border-emerald-400 bg-emerald-400/15 pointer-events-none shadow-[0_0_25px_rgba(52,211,153,0.4)]"
          />
        )}

        {/* Sorot 5: 3 Kartu Belajar & Tombol Aksi (Bottom Desk) */}
        {rects.cards && (
          <div
            style={{
              top: `${rects.cards.top}px`,
              left: `${rects.cards.left}px`,
              width: `${rects.cards.width}px`,
              height: `${rects.cards.height}px`,
            }}
            className="absolute rounded-3xl border-3 border-dashed border-indigo-400 bg-indigo-400/15 pointer-events-none shadow-[0_0_30px_rgba(129,140,248,0.4)]"
          />
        )}

        {/* ========================================================================= */}
        {/* TOP HEADER: HEADER KOMPAK & ELEGAN                                       */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-[#FAF6EE] border-2 border-[#5C3D24] px-6 py-2.5 rounded-2xl shadow-2xl flex items-center gap-4 text-[#3D2614]"
        >
          <div className="w-8 h-8 rounded-xl bg-[#5C3D24] text-[#FAF6EE] flex items-center justify-center shrink-0 shadow-xs">
            <HelpCircle size={18} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-[#B45309]">
                Papan Petunjuk Meja Belajar
              </span>
              <span className="px-2 py-0.2 rounded-full bg-amber-100 border border-amber-300 text-[10px] font-black text-amber-900">
                Semua Zona Aktif
              </span>
            </div>
            <h2 className="text-base font-black text-[#3D2614] leading-tight">
              PANDUAN KILAT MEJA BELAJAR [H]
            </h2>
          </div>

          <div className="h-7 w-px bg-[#5C3D24]/20" />

          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              onClose();
            }}
            className="px-4 py-1.5 rounded-xl bg-[#5C3D24] hover:bg-[#3D2614] text-[#FAF6EE] text-xs font-black tracking-wide flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm flat-sheen"
          >
            <span>Tutup [Esc]</span>
            <X size={14} />
          </button>
        </motion.div>

        {/* ========================================================================= */}
        {/* 1. CALLOUT: 3 SLOT TUGAS KULIAH (Menunjuk ke Kiri ←)                     */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, delay: 0.05 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            left: rects.tasks ? `${rects.tasks.left + rects.tasks.width + 16}px` : '340px',
            top: rects.tasks ? `${rects.tasks.top}px` : '110px',
          }}
          className="absolute z-20 w-[360px] bg-[#FAF6EE] border-2 border-[#5C3D24] rounded-2xl p-5 shadow-2xl text-[#3D2614]"
        >
          {/* Panah Penunjuk ke Kiri (←) */}
          <div className="absolute -left-3 top-8 w-0 h-0 border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent border-r-[13px] border-r-[#5C3D24]" />
          <div className="absolute -left-[10px] top-[34px] w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[11px] border-r-[#FAF6EE]" />

          <div className="flex items-center gap-2.5 pb-2.5 mb-2.5 border-b border-[#5C3D24]/20">
            <span className="w-7 h-7 rounded-full bg-[#B45309] text-white text-sm font-black flex items-center justify-center shrink-0">
              1
            </span>
            <Pin size={18} className="text-[#B45309]" />
            <h3 className="text-base font-black text-[#3D2614] uppercase tracking-wide">
              3 Slot Tugas di Meja
            </h3>
          </div>

          <div className="space-y-2.5 text-sm font-bold leading-snug">
            <p>
              <strong className="text-[#B45309] font-black">Klik Tugas:</strong> Jadikan sasaran belajar aktif yang menerima progres babak ini.
            </p>
            <p>
              <strong className="text-emerald-800 font-black">Bar Hijau:</strong> Pemahaman Kuliah (0–120 pt). Jaminan amankan nilai akhir (A–E).
            </p>
            <p>
              <strong className="text-blue-800 font-black">Bar Biru:</strong> Progres Tugas. Serahkan jika capai 100% (atau ≥ 85% untuk Tugas Akhir).
            </p>
            <p>
              <strong className="text-rose-800 font-black">Tombol [X]:</strong> Kembalikan tugas ke laci kapan saja jika ingin ganti fokus.
            </p>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* 2. CALLOUT: PROFIL & KONDISI AKTIF (Menunjuk ke Kiri ←)                   */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            left: rects.profile ? `${rects.profile.left + rects.profile.width + 16}px` : '460px',
            top: rects.profile ? `${rects.profile.top}px` : '20px',
          }}
          className="absolute z-20 w-[290px] bg-[#FAF6EE] border-2 border-[#5C3D24] rounded-2xl p-4 shadow-2xl text-[#3D2614]"
        >
          {/* Panah Penunjuk ke Kiri (←) */}
          <div className="absolute -left-3 top-6 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[12px] border-r-[#5C3D24]" />
          <div className="absolute -left-[10px] top-[26px] w-0 h-0 border-t-[7px] border-t-transparent border-b-[7px] border-b-transparent border-r-[10px] border-r-[#FAF6EE]" />

          <div className="flex items-center gap-2 pb-2 mb-2 border-b border-[#5C3D24]/20">
            <span className="w-6 h-6 rounded-full bg-[#0369A1] text-white text-xs font-black flex items-center justify-center shrink-0">
              2
            </span>
            <User size={16} className="text-[#0369A1]" />
            <h3 className="text-sm font-black text-[#3D2614] uppercase tracking-wide">
              Profil & Kondisi
            </h3>
          </div>

          <div className="space-y-2 text-xs font-bold leading-snug">
            <p>
              <strong className="text-[#0369A1] font-black">Avatar Mahasiswa:</strong> Klik untuk cek kepribadian & trait unik karakter.
            </p>
            <p>
              <strong className="text-[#5C3D24] font-black">Ikon Status Kotak:</strong> Efek Positif (Buff) & Beban Pikiran (Debuff) yang aktif.
            </p>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* 3. CALLOUT: 4 VITALITAS MAHASISWA (Menunjuk ke Atas ↑)                    */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.15 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            right: rects.vitals ? `${Math.max(16, containerSize.width - (rects.vitals.left + rects.vitals.width))}px` : '24px',
            top: rects.vitals ? `${rects.vitals.top + rects.vitals.height + 16}px` : '108px',
          }}
          className="absolute z-20 w-[490px] bg-[#FAF6EE] border-2 border-[#5C3D24] rounded-2xl p-5 shadow-2xl text-[#3D2614]"
        >
          {/* Panah Penunjuk ke Atas (↑) */}
          <div className="absolute right-32 -top-3 w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-b-[13px] border-b-[#5C3D24]" />
          <div className="absolute right-[137px] -top-[10px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[11px] border-b-[#FAF6EE]" />

          <div className="flex items-center gap-2.5 pb-2.5 mb-2.5 border-b border-[#5C3D24]/20">
            <span className="w-7 h-7 rounded-full bg-[#991B1B] text-white text-sm font-black flex items-center justify-center shrink-0">
              3
            </span>
            <Activity size={18} className="text-[#991B1B]" />
            <h3 className="text-base font-black text-[#3D2614] uppercase tracking-wide">
              Empat Vitalitas Mahasiswa
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2.5 text-xs font-bold leading-snug">
            <div className="p-2.5 rounded-xl bg-amber-50/90 border border-amber-200">
              <span className="font-black text-amber-900 block text-xs mb-0.5">⚡ Energi (0–10)</span>
              <span>Modal pakai kartu. Pulih +3 tiap pagi / kopi, atau full 10 jika tidur malam.</span>
            </div>
            <div className="p-2.5 rounded-xl bg-rose-50/90 border border-rose-200">
              <span className="font-black text-rose-900 block text-xs mb-0.5">⚠️ Stres (0–10)</span>
              <span>Stres tinggi hambat nugas. <em className="text-rose-700">Awas:</em> Jangan 10 selama 3 babak (Burnout!).</span>
            </div>
            <div className="p-2.5 rounded-xl bg-orange-50/90 border border-orange-200">
              <span className="font-black text-orange-900 block text-xs mb-0.5">☀️ Joy (0–10)</span>
              <span>Semangat kuliah. <em className="text-orange-700">Awas:</em> Jangan 0 selama 4 babak (Patah Semangat/DO!).</span>
            </div>
            <div className="p-2.5 rounded-xl bg-purple-50/90 border border-purple-200">
              <span className="font-black text-purple-900 block text-xs mb-0.5">🧠 Beban Mental</span>
              <span>Batas aman 6. Jika &gt; 6, konsumsi energi kartu bertambah +1⚡.</span>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* 4. CALLOUT: PINTASAN LEMBAR BINDER (Menunjuk ke Kanan →)                  */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, delay: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            right: rects.dock ? `${Math.max(16, containerSize.width - rects.dock.left + 16)}px` : '96px',
            top: rects.dock ? `${rects.dock.top - 10}px` : 'auto',
            bottom: rects.dock ? 'auto' : '96px',
          }}
          className="absolute z-20 w-[330px] bg-[#FAF6EE] border-2 border-[#5C3D24] rounded-2xl p-4.5 shadow-2xl text-[#3D2614]"
        >
          {/* Panah Penunjuk ke Kanan (→) */}
          <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-0 h-0 border-t-[9px] border-t-transparent border-b-[9px] border-b-transparent border-l-[13px] border-l-[#5C3D24]" />
          <div className="absolute -right-[10px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-l-[11px] border-l-[#FAF6EE]" />

          <div className="flex items-center gap-2.5 pb-2.5 mb-2 border-b border-[#5C3D24]/20">
            <span className="w-7 h-7 rounded-full bg-[#15803D] text-white text-sm font-black flex items-center justify-center shrink-0">
              4
            </span>
            <Layers size={18} className="text-[#15803D]" />
            <h3 className="text-base font-black text-[#3D2614] uppercase tracking-wide">
              Pintasan Binder
            </h3>
          </div>

          <div className="space-y-2 text-xs font-bold leading-snug">
            <p>
              <strong className="px-1.5 py-0.5 bg-[#F5EFE6] rounded border border-[#5C3D24]/20 font-black text-[#3D2614]">Laci Tugas [Tab]</strong>
              <span className="block mt-0.5 text-xs text-[#5C3D24]">Buka daftar tugas, taruh ke meja, dan cek nilai seluruh matkul.</span>
            </p>
            <p>
              <strong className="px-1.5 py-0.5 bg-[#F5EFE6] rounded border border-[#5C3D24]/20 font-black text-[#3D2614]">Kartu Belajar [D]</strong>
              <span className="block mt-0.5 text-xs text-[#5C3D24]">Cek sisa tumpukan kartu dan ensiklopedia teknik dunia nyata.</span>
            </p>
            <p>
              <strong className="px-1.5 py-0.5 bg-[#F5EFE6] rounded border border-[#5C3D24]/20 font-black text-[#3D2614]">Catatan [L]</strong>
              <span className="block mt-0.5 text-xs text-[#5C3D24]">Riwayat log aksi dan fluktuasi stat babak ke babak.</span>
            </p>
            <p>
              <strong className="px-1.5 py-0.5 bg-[#F5EFE6] rounded border border-[#5C3D24]/20 font-black text-[#3D2614]">Jeda [Esc]</strong>
              <span className="block mt-0.5 text-xs text-[#5C3D24]">Pengaturan suara, panduan lengkap, dan jeda game.</span>
            </p>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* 5. CALLOUT: 3 KARTU BELAJAR & EKSEKUSI (Menunjuk ke Bawah ↓)              */}
        {/* ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            left: '50%',
            transform: 'translateX(-50%)',
            bottom: rects.cards ? `${Math.max(20, containerSize.height - rects.cards.top + 16)}px` : '310px',
          }}
          className="absolute z-20 w-[680px] bg-[#FAF6EE] border-2 border-[#5C3D24] rounded-2xl p-5 shadow-2xl text-[#3D2614]"
        >
          {/* Panah Penunjuk ke Bawah (↓) */}
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-t-[13px] border-t-[#5C3D24]" />
          <div className="absolute left-1/2 -translate-x-1/2 -bottom-[10px] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[11px] border-t-[#FAF6EE]" />

          <div className="flex items-center gap-2.5 pb-2.5 mb-2.5 border-b border-[#5C3D24]/20">
            <span className="w-7 h-7 rounded-full bg-[#4338CA] text-white text-sm font-black flex items-center justify-center shrink-0">
              5
            </span>
            <Coffee size={18} className="text-[#4338CA]" />
            <h3 className="text-base font-black text-[#3D2614] uppercase tracking-wide">
              3 Kartu Belajar & Tombol Eksekusi Aksi
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs md:text-sm font-bold leading-relaxed">
            <div className="space-y-2">
              <p>
                <strong className="text-[#4338CA] font-black">3 Kartu di Meja:</strong> Pilih 1 cara belajarmu di babak ini. Klik kartu untuk melihat rincian efeknya di panel kanan.
              </p>
              <p>
                <strong className="text-emerald-800 font-black">Tombol Jalankan Aksi:</strong> Tekan tombol tengah setelah memilih kartu atau kopi untuk menyelesaikan babak.
              </p>
            </div>
            <div className="space-y-2">
              <p>
                <strong className="text-amber-800 font-black">Istirahat Sejenak (Kopi):</strong> Tekan tombol kopi saat kehabisan energi atau stres tinggi (+3⚡ Energi, -2 Stres).
              </p>
              <p>
                <strong className="text-blue-800 font-black">Cari Ide Lain [R]:</strong> Kuota 2x sehari untuk mengocok ulang 3 kartu di tangan dari tumpukan catatan belajarmu.
              </p>
            </div>
          </div>
        </motion.div>

        {/* ========================================================================= */}
        {/* FOOTER HELPER HINT (KLIK DI MANA SAJA UNTUK LANJUT)                       */}
        {/* ========================================================================= */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-[#FAF6EE]/95 border border-[#5C3D24]/40 shadow-lg text-xs font-black text-[#5C3D24]">
            <Sparkles size={14} className="text-amber-600" />
            <span>Klik di mana saja pada layar atau tekan [Esc] / [H] untuk lanjut bermain</span>
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};
