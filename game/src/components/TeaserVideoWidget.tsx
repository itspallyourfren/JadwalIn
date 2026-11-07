// src/components/TeaserVideoWidget.tsx - School Utility & Student Notebook Teaser Video Kiosk & Modal
import React, { useState, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Minimize, X, Film, Sparkles, Smartphone, ChevronLeft, ChevronRight, Newspaper, ClipboardList, ExternalLink } from 'lucide-react';
import { soundManager } from './AudioPlayer';
import { ModalBackdrop } from './ModalBackdrop';
import { useSettingsStore } from '../store/useSettingsStore';

const MP4_SRC = '/assets/video/trailer_new_characters.mp4';
const WEBM_SRC = '/assets/video/trailer_new_characters.webm';

const NEW_CHARACTERS = [
  { name: 'Bhumi', faculty: 'Psikologi', color: '#B45309' },
  { name: 'Mahika', faculty: 'Kedokteran', color: '#047857' },
  { name: 'Rendra', faculty: 'Ilmu Hukum', color: '#1D4ED8' },
  { name: 'Rasheed', faculty: 'Robotika & AI', color: '#6D28D9' },
  { name: 'Nindya', faculty: 'Arsitektur', color: '#C2410C' },
  { name: 'Pia', faculty: 'Kimia Murni', color: '#D97706' },
];

function formatTime(secs: number): string {
  const s = Math.floor(secs);
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${rem < 10 ? '0' : ''}${rem}`;
}

// Subkomponen Scrubber terisolasi agar timeupdate TIDAK memicu re-render pada seluruh modal/video
interface VideoScrubberProps {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  duration: number;
}

const VideoScrubber: React.FC<VideoScrubberProps> = memo(({ videoRef, duration }) => {
  const [current, setCurrent] = useState(0);
  const rangeRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let lastSec = -1;
    const handleTime = () => {
      const cur = video.currentTime;
      // Update DOM slider langsung untuk latensi 0ms
      if (rangeRef.current) {
        rangeRef.current.value = String(cur);
      }
      // Update label angka hanya saat detik berubah
      const secFloor = Math.floor(cur);
      if (secFloor !== lastSec) {
        lastSec = secFloor;
        setCurrent(cur);
      }
    };

    video.addEventListener('timeupdate', handleTime);
    return () => video.removeEventListener('timeupdate', handleTime);
  }, [videoRef]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrent(val);
    if (videoRef.current) {
      videoRef.current.currentTime = val;
    }
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-mono font-bold text-[#5C3D28] w-10 text-right">
        {formatTime(current)}
      </span>
      <input
        ref={rangeRef}
        type="range"
        min="0"
        max={duration || 10}
        step="0.05"
        defaultValue="0"
        onChange={handleChange}
        className="flex-1 accent-[#B45309] h-2 bg-[#D4C3A3] rounded-lg cursor-pointer"
      />
      <span className="text-xs font-mono font-bold text-[#8C6D53] w-10">
        {formatTime(duration)}
      </span>
    </div>
  );
});

// =========================================================================
// 1. IN-MENU CAMPUS BULLETIN & EVENT WIDGET (Mading Pengumuman & Log Pembaruan)
// =========================================================================
export type BulletinTab = 'mobile' | 'teaser' | 'app';

// 1A. TRIGGER BUTTON (Unobtrusive & Clean di Kiri Atas Meja Belajar)
export interface CampusBulletinButtonProps {
  onClick: () => void;
}

export const CampusBulletinButton: React.FC<CampusBulletinButtonProps> = ({ onClick }) => {
  return (
    <div className="relative group select-none pointer-events-auto">
      <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-2xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-150" />
      <button
        type="button"
        onClick={() => {
          soundManager.playSfx('click');
          onClick();
        }}
        className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF6EE] hover:bg-white border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-[#3D2614] shadow-xs cursor-pointer transition-all active:scale-95 flat-sheen"
      >
        <div className="w-9 h-9 rounded-xl bg-[#EADBCE] border border-[#CBB59D] flex items-center justify-center text-[#B45309] shrink-0 shadow-2xs">
          <Newspaper size={18} />
        </div>
        <div className="flex flex-col text-left pr-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-wide uppercase text-[#3D2614]">WARTA KAMPUS</span>
            <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534] border border-[#86EFAC] text-xs font-black uppercase tracking-wider animate-pulse">
              BARU
            </span>
          </div>
          <span className="text-xs font-bold text-[#7A583A]">
            v1.2 Mobile Ready &amp; App Info
          </span>
        </div>
      </button>
    </div>
  );
};

// 1B. FULL POP-UP MODAL (Di-layer lewat ModalBackdrop di Top-Level agar selalu di atas tombol)
export interface CampusBulletinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTeaserVideo?: () => void;
}

export const CampusBulletinModal: React.FC<CampusBulletinModalProps> = ({
  isOpen,
  onClose,
  onOpenTeaserVideo,
}) => {
  const [activeTab, setActiveTab] = useState<BulletinTab>('mobile');

  const tabs: { id: BulletinTab; label: string; icon: React.ReactNode }[] = [
    { id: 'mobile', label: 'Mobile', icon: <Smartphone size={14} /> },
    { id: 'teaser', label: 'Teaser', icon: <Film size={14} /> },
    { id: 'app', label: 'App Jadwal-In', icon: <ClipboardList size={14} /> },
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

  if (!isOpen) return null;

  return (
    <ModalBackdrop zIndex="z-[105]" onClose={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative w-[520px] max-w-[95vw] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl p-6 shadow-2xl z-10 flex flex-col gap-4 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Washi Tape */}
        <div
          className="absolute -top-3 left-8 z-20 px-3.5 py-1 text-xs font-black tracking-widest uppercase border border-[#CBB59D] select-none pointer-events-none shadow-xs flex items-center gap-1.5 bg-[#EADBCE] text-[#5C3D28] -rotate-1"
          style={{ clipPath: 'polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)' }}
        >
          <Newspaper size={14} className="text-[#8C6D53]" />
          <span>PAPAN WARTA &amp; PENGUMUMAN</span>
        </div>

        {/* Header Row: Title & Close/Minimize Button */}
        <div className="flex items-center justify-between pt-1 border-b border-[#EADBCE] pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#B45309]" />
            <h3 className="text-lg font-black text-[#3D2614] tracking-wide uppercase">
              Warta &amp; Pembaruan Kampus
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              onClose();
            }}
            className="w-8 h-8 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] border border-[#CBB59D] flex items-center justify-center cursor-pointer transition-colors"
            title="Tutup Warta"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Strip: Tab Pills + Arrow Controls */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-[#3D2614] text-[#FAF6EE] border-[#241711] shadow-xs scale-102'
                      : 'bg-[#EADBCE] text-[#5C3D28] border-[#CBB59D] hover:bg-white'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Prev & Next Arrows */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              title="Warta Sebelumnya"
              className="w-8 h-8 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              title="Warta Selanjutnya"
              className="w-8 h-8 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Tab Content Box */}
        <div className="min-h-[250px] flex flex-col justify-between pt-1">
          <AnimatePresence mode="wait">
            {/* TAB 1: MOBILE & TABLET READY */}
            {activeTab === 'mobile' && (
              <motion.div
                key="mobile"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-wider text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-1 rounded-md uppercase">
                    FITUR TERBARU
                  </span>
                  <span className="text-xs font-bold text-[#8C6D53] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#CBB59D]">
                    v1.2 · Mobile &amp; Tablet Ready
                  </span>
                </div>

                <div>
                  <h4 className="text-lg font-black text-[#3D2614] leading-snug">
                    Jadwal-In! Resmi Hadir di Ponsel &amp; Tablet!
                  </h4>
                  <p className="text-base font-semibold text-[#5C3D28] leading-relaxed mt-1.5">
                    Kini kamu bisa mengatur jadwal kuliah, melempar kartu strategi belajar, dan menuntaskan skripsi langsung dari genggaman ponsel maupun tabletmu!
                  </p>
                </div>

                {/* 3 Fitur Unggulan Mobile */}
                <div className="space-y-2 bg-[#F5EFE6] p-3 rounded-2xl border border-[#D4C3A3]">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#166534] shrink-0 font-black text-xs">✓</span>
                    <span><strong>1-Tap Card Throw:</strong> Lempar kartu instan sekali sentuh tanpa double klik.</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#DBEAFE] border border-[#93C5FD] flex items-center justify-center text-[#1D4ED8] shrink-0 font-black text-xs">✓</span>
                    <span><strong>Skala 16:9 Adaptif:</strong> Pas &amp; proporsional di layar landscape HP &amp; Tab.</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#B45309] shrink-0 font-black text-xs">✓</span>
                    <span><strong>Ringan &amp; Hemat Data:</strong> Aset teroptimasi, bebas lag, dan ramah kuota.</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: TEASER KARAKTER EXPERT BARU */}
            {activeTab === 'teaser' && (
              <motion.div
                key="teaser"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-wider text-[#FAF6EE] bg-[#B45309] px-3 py-1 rounded-md border border-[#D4AF37]/50 uppercase">
                    SEGERA HADIR
                  </span>
                  <span className="text-xs font-bold text-[#8C6D53] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#CBB59D]">
                    Cuplikan 10 Detik
                  </span>
                </div>

                <div>
                  <h4 className="text-lg font-black text-[#3D2614] leading-snug">
                    Trailer 6 Karakter Mahasiswa Baru
                  </h4>
                  <p className="text-sm font-semibold text-[#5C3D28] leading-tight mt-0.5">
                    Bhumi (Psikologi), Mahika (Kedokteran), Rendra (Hukum), Rasheed (Robotika), Nindya (Arsitektur), &amp; Pia (Kimia).
                  </p>
                </div>

                {/* 16:9 Video Thumbnail */}
                <div
                  onClick={() => onOpenTeaserVideo?.()}
                  className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1A0F0A] border-2 border-[#8C6D53] cursor-pointer group/vid shadow-inner"
                  title="Klik untuk menonton cuplikan layar lebar"
                >
                  <img
                    src="/assets/bg/bg_college_time.webp"
                    alt="Cuplikan 6 Mahasiswa Baru"
                    className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform duration-300 opacity-80"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover/vid:bg-black/15 transition-colors flex flex-col items-center justify-center p-2 text-center">
                    <div className="w-12 h-12 rounded-full bg-[#FAF6EE]/90 group-hover/vid:bg-white border-2 border-[#3D2614] flex items-center justify-center text-[#3D2614] shadow-md group-hover/vid:scale-110 transition-transform mb-1">
                      <Play size={20} fill="currentColor" className="ml-0.5 text-[#B45309]" />
                    </div>
                    <span className="text-sm font-black text-white drop-shadow-sm tracking-wide">
                      Tonton Cuplikan Trailer
                    </span>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-lg bg-[#1A0F0A]/85 text-[#FAF6EE] text-xs font-black flex items-center gap-1 border border-[#8C6D53]/60">
                    <Maximize size={12} />
                    <span>Layar Penuh</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenTeaserVideo?.()}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-sm font-black cursor-pointer transition-colors flat-sheen shadow-xs"
                >
                  <Sparkles size={16} className="text-[#D4AF37]" />
                  <span>Buka Cuplikan Layar Lebar</span>
                </button>
              </motion.div>
            )}

            {/* TAB 3: APP JADWAL-IN (TASK MANAGER & PERENCANA KAMPUS NYATA) */}
            {activeTab === 'app' && (
              <motion.div
                key="app"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black tracking-wider text-[#166534] bg-[#DCFCE7] border border-[#86EFAC] px-3 py-1 rounded-md uppercase">
                    SUDAH RILIS &amp; DAPAT DIAKSES
                  </span>
                  <span className="text-xs font-bold text-[#8C6D53] bg-[#EADBCE] px-2.5 py-1 rounded-md border border-[#CBB59D]">
                    v1.0 · Task Manager Mahasiswa
                  </span>
                </div>

                <div>
                  <h4 className="text-lg font-black text-[#3D2614] leading-snug">
                    Aplikasi Task Manager &amp; Perencana Jadwal-In!
                  </h4>
                  <p className="text-base font-semibold text-[#5C3D28] leading-relaxed mt-1">
                    Bawa strategi manajemen waktu dari game ke kehidupan perkuliahan nyatamu! Aplikasi perencana khusus mahasiswa untuk mengatasi prokrastinasi dan mencicil tugas tanpa panik.
                  </p>
                </div>

                <div className="space-y-2 bg-[#F5EFE6] p-3 rounded-2xl border border-[#D4C3A3]">
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#DBEAFE] border border-[#93C5FD] flex items-center justify-center text-[#1D4ED8] shrink-0 font-black text-xs">📅</span>
                    <span><strong>Jadwal Kuliah &amp; Deadline:</strong> Catat matkul, SKS, ruang kelas, dan tenggat tugas terpusat.</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#DCFCE7] border border-[#86EFAC] flex items-center justify-center text-[#166534] shrink-0 font-black text-xs">🧩</span>
                    <span><strong>Smart Task Chunking:</strong> Pecah skripsi &amp; tugas besar menjadi langkah kecil realistis.</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#3D2614]">
                    <span className="w-5 h-5 rounded-full bg-[#FEF3C7] border border-[#FDE68A] flex items-center justify-center text-[#B45309] shrink-0 font-black text-xs">⏱️</span>
                    <span><strong>Focus Timer Pomodoro:</strong> Integrasi teknik kartu belajar langsung di dunia nyata.</span>
                  </div>
                </div>

                {/* Direct CTA Button to app.jadwalin.xyz */}
                <a
                  href="https://app.jadwalin.xyz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playSfx('click')}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-[#FAF6EE] text-sm font-black cursor-pointer transition-colors flat-sheen shadow-xs"
                >
                  <span>Buka Jadwal-In Task Manager (app.jadwalin.xyz)</span>
                  <ExternalLink size={16} />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-[#EADBCE]">
          <span className="text-xs font-bold text-[#8C6D53]">
            {activeTab === 'app'
              ? 'Tautan resmi: app.jadwalin.xyz'
              : activeTab === 'mobile'
              ? 'Teruji optimal pada Chrome Mobile & Android'
              : 'Disutradarai untuk memperkenalkan karakter expert'}
          </span>
          <button
            type="button"
            onClick={() => {
              soundManager.playSfx('click');
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] text-xs font-black cursor-pointer transition-colors"
          >
            Tutup Warta
          </button>
        </div>
      </motion.div>
    </ModalBackdrop>
  );
};

// 1C. COMBINED WIDGET (Backward-compatible)
export interface CampusBulletinWidgetProps {
  onOpenModal: () => void;
  isModalOpen?: boolean;
}

export const CampusBulletinWidget: React.FC<CampusBulletinWidgetProps> = ({ onOpenModal }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <CampusBulletinButton onClick={() => setIsOpen(true)} />
      <CampusBulletinModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onOpenTeaserVideo={onOpenModal}
      />
    </>
  );
};

// Backward-compatible alias for existing imports
export const TeaserVideoWidget = CampusBulletinWidget;

// =========================================================================
// 2. THEATER / FULLSCREEN MODAL (Diraster di Top-Level agar selalu di atas tombol)
// =========================================================================
interface TeaserVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TeaserVideoModal: React.FC<TeaserVideoModalProps> = ({ isOpen, onClose }) => {
  const masterVolume = useSettingsStore((s) => s.masterVolume);
  const sfxVolume = useSettingsStore((s) => s.sfxVolume);
  const isGlobalMuted = useSettingsStore((s) => s.isMuted);

  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const modalContainerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isModalMuted, setIsModalMuted] = useState(false);
  const [duration, setDuration] = useState(10);
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);

  // Sinkronisasi BGM game: jeda saat buka modal
  useEffect(() => {
    if (isOpen) {
      soundManager.pauseBgm();
      setIsPlaying(true);
    }
  }, [isOpen]);

  const handleClose = () => {
    if (modalContainerRef.current && document.fullscreenElement === modalContainerRef.current) {
      document.exitFullscreen().catch(() => {});
    }
    onClose();
  };

  // Esc key listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Net Volume Calculation
  const effectiveVolume = isGlobalMuted || isModalMuted ? 0 : Math.max(0, Math.min(1, masterVolume * sfxVolume));

  useEffect(() => {
    if (modalVideoRef.current) {
      modalVideoRef.current.volume = effectiveVolume;
      modalVideoRef.current.muted = isModalMuted || isGlobalMuted;
    }
  }, [effectiveVolume, isModalMuted, isGlobalMuted, isOpen]);

  const togglePlayPause = () => {
    if (!modalVideoRef.current) return;
    soundManager.playSfx('click');
    if (modalVideoRef.current.paused) {
      modalVideoRef.current.play().catch(() => {});
      setIsPlaying(true);
    } else {
      modalVideoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleReplay = () => {
    if (!modalVideoRef.current) return;
    soundManager.playSfx('click');
    modalVideoRef.current.currentTime = 0;
    modalVideoRef.current.play().catch(() => {});
    setIsPlaying(true);
  };

  const toggleModalMute = () => {
    soundManager.playSfx('click');
    setIsModalMuted((prev) => !prev);
  };

  const toggleBrowserFullscreen = () => {
    soundManager.playSfx('click');
    if (!modalContainerRef.current) return;

    if (document.fullscreenElement !== modalContainerRef.current) {
      modalContainerRef.current.requestFullscreen().then(() => {
        setIsNativeFullscreen(true);
      }).catch(() => {});
    } else {
      document.exitFullscreen().then(() => {
        setIsNativeFullscreen(false);
      }).catch(() => {});
    }
  };

  // Fullscreen tracking HANYA saat modal terbuka & HANYA untuk modal container ini sendiri
  useEffect(() => {
    if (!isOpen) return;
    const handleFsChange = () => {
      setIsNativeFullscreen(Boolean(
        modalContainerRef.current && document.fullscreenElement === modalContainerRef.current
      ));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFsChange);
      if (modalContainerRef.current && document.fullscreenElement === modalContainerRef.current) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <ModalBackdrop zIndex="z-[200]" onClose={handleClose}>
          <motion.div
            ref={modalContainerRef}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative bg-[#FAF6EE] border-4 border-[#8C6D53] rounded-3xl p-5 shadow-2xl flex flex-col select-none overflow-hidden max-w-[95%] ${
              isNativeFullscreen ? 'w-full h-full max-w-none rounded-none p-6 justify-center' : 'w-[1140px]'
            }`}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3 border-b-2 border-dashed border-[#D4C3A3] mb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-black tracking-widest text-[#FAF6EE] bg-[#B45309] px-2.5 py-1 rounded-lg border border-[#D4AF37]/50 uppercase">
                  TEASER TRAILER
                </span>
                <div>
                  <h3 className="text-xl font-black text-[#3D2614] leading-tight flex items-center gap-2">
                    Kedatangan 6 Mahasiswa Baru
                  </h3>
                  <p className="text-[11px] font-semibold text-[#7A583A]">
                    Cuplikan resmi karakter mahasiswa mode mahir yang akan segera hadir di Jadwal-In!
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleBrowserFullscreen}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D4C3A3] bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D28] text-xs font-bold cursor-pointer transition-colors"
                  title={isNativeFullscreen ? 'Perkecil Layar' : 'Layar Penuh Monitor'}
                >
                  {isNativeFullscreen ? <Minimize size={15} /> : <Maximize size={15} />}
                  <span>{isNativeFullscreen ? 'Normal' : 'Layar Penuh'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleClose}
                  className="p-1.5 rounded-xl bg-[#3D2614] hover:bg-[#991B1B] text-[#FAF6EE] cursor-pointer transition-colors"
                  title="Tutup (Esc)"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* High-Resolution Video Box with Hardware Acceleration */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1A0F0A] border-2 border-[#3D2614] shadow-inner group/player flex items-center justify-center">
              <video
                ref={modalVideoRef}
                autoPlay
                playsInline
                preload="auto"
                onClick={togglePlayPause}
                onLoadedMetadata={() => {
                  if (modalVideoRef.current) {
                    setDuration(modalVideoRef.current.duration || 10);
                  }
                }}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-contain cursor-pointer will-change-transform"
              >
                <source src={MP4_SRC} type="video/mp4" />
                <source src={WEBM_SRC} type="video/webm" />
              </video>

              {/* Overlay Play Icon when Paused */}
              {!isPlaying && (
                <div
                  onClick={togglePlayPause}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer"
                >
                  <div className="w-16 h-16 rounded-full bg-[#FAF6EE] text-[#3D2614] border-2 border-[#3D2614] flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
                    <Play size={28} fill="currentColor" className="ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* Player Controls */}
            <div className="mt-3 flex flex-col gap-2 bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-3">
              <VideoScrubber videoRef={modalVideoRef} duration={duration} />

              {/* Buttons Row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black cursor-pointer transition-colors shadow-xs"
                  >
                    {isPlaying ? <Pause size={14} /> : <Play size={14} fill="currentColor" />}
                    <span>{isPlaying ? 'Jeda' : 'Putar'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReplay}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl border border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#EADBCE] text-[#5C3D28] text-xs font-bold cursor-pointer transition-colors"
                    title="Putar Ulang dari Awal"
                  >
                    <RotateCcw size={14} />
                    <span>Ulang</span>
                  </button>

                  <button
                    type="button"
                    onClick={toggleModalMute}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#D4C3A3] bg-[#FAF6EE] hover:bg-[#EADBCE] text-[#5C3D28] text-xs font-bold cursor-pointer transition-colors"
                  >
                    {isModalMuted || isGlobalMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>{isModalMuted || isGlobalMuted ? 'Bisu' : 'Bersuara'}</span>
                  </button>
                </div>

                {/* Character Badges Roster */}
                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                  {NEW_CHARACTERS.map((char) => (
                    <div
                      key={char.name}
                      className="px-2 py-1 rounded-lg border border-[#D4C3A3] bg-[#FAF6EE] flex items-center gap-1.5 shadow-2xs"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: char.color }}
                      />
                      <span className="text-[10px] font-black text-[#3D2614]">{char.name}</span>
                      <span className="text-[9px] font-semibold text-[#8C6D53]">({char.faculty})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </ModalBackdrop>
      )}
    </AnimatePresence>
  );
};
