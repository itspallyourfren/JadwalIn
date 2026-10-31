// src/components/TeaserVideoWidget.tsx - School Utility & Student Notebook Teaser Video Kiosk & Modal
import React, { useState, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Maximize, Minimize, X, Film, Sparkles } from 'lucide-react';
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
// 1. IN-MENU TEASER KIOSK CONTAINER (Kiri Atas Mading Kampus)
// =========================================================================
interface TeaserVideoWidgetProps {
  onOpenModal: () => void;
  isModalOpen?: boolean;
}

export const TeaserVideoWidget: React.FC<TeaserVideoWidgetProps> = ({ onOpenModal, isModalOpen = false }) => {
  const [isPreviewMuted, setIsPreviewMuted] = useState(true);
  const previewVideoRef = useRef<HTMLVideoElement>(null);

  // Pause preview saat modal dibuka agar tidak ada dual decoding bersamaan (mengatasi patah-patah)
  useEffect(() => {
    const video = previewVideoRef.current;
    if (!video) return;

    if (isModalOpen) {
      video.pause();
    } else {
      video.muted = isPreviewMuted;
      video.play().catch(() => {});
    }
  }, [isModalOpen, isPreviewMuted]);

  return (
    <div className="relative group w-[290px] select-none pointer-events-auto">
      {/* Paper stack depth shadow */}
      <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-2xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-150" />

      {/* Top Washi Tape */}
      <div
        className="absolute -top-2.5 left-4 z-20 px-2.5 py-0.5 text-[8.5px] font-black tracking-widest uppercase border border-[#CBB59D] select-none pointer-events-none shadow-xs flex items-center gap-1.5 bg-[#EADBCE] text-[#5C3D28] -rotate-1"
        style={{ clipPath: 'polygon(3% 0%, 97% 0%, 100% 100%, 0% 100%)' }}
      >
        <Film size={10} className="text-[#8C6D53]" />
        <span>CUPLIKAN PERDANA</span>
      </div>

      {/* Main Card Frame */}
      <div className="rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] hover:border-[#8C6D53] p-2.5 pt-3 transition-all shadow-xs flex flex-col gap-1.5">
        {/* Header Row */}
        <div className="flex items-center justify-between px-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-black tracking-wider text-[#FAF6EE] bg-[#B45309] px-1.5 py-0.5 rounded border border-[#D4AF37]/50 uppercase">
              SEGERA HADIR
            </span>
            <span className="text-[11px] font-black text-[#3D2614] tracking-tight">
              6 Mahasiswa Baru
            </span>
          </div>
          <span className="text-[8.5px] font-bold text-[#8C6D53] bg-[#EADBCE] px-1 py-0.5 rounded border border-[#CBB59D]">
            10 DETIK
          </span>
        </div>

        {/* 16:9 Video Viewport Container */}
        <div
          onClick={onOpenModal}
          className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#1A0F0A] border-2 border-[#8C6D53] cursor-pointer group/vid shadow-inner"
          title="Klik untuk menonton cuplikan layar lebar"
        >
          <video
            ref={previewVideoRef}
            loop
            autoPlay
            muted={isPreviewMuted}
            playsInline
            preload="auto"
            className="w-full h-full object-cover group-hover/vid:scale-105 transition-transform duration-300"
          >
            <source src={MP4_SRC} type="video/mp4" />
            <source src={WEBM_SRC} type="video/webm" />
          </video>

          {/* Play Badge Overlay */}
          <div className="absolute inset-0 bg-black/25 group-hover/vid:bg-black/10 transition-colors flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-[#FAF6EE]/90 group-hover/vid:bg-white border-2 border-[#3D2614] flex items-center justify-center text-[#3D2614] shadow-md group-hover/vid:scale-110 transition-transform">
              <Play size={15} fill="currentColor" className="ml-0.5" />
            </div>
          </div>

          {/* Bottom-right Fullscreen Hint Badge */}
          <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-[#1A0F0A]/85 text-[#FAF6EE] text-[8.5px] font-black flex items-center gap-1 border border-[#8C6D53]/60">
            <Maximize size={9} />
            <span>Layar Penuh</span>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex items-center justify-between pt-0.5 px-0.5">
          <button
            type="button"
            onClick={onOpenModal}
            className="flex-1 flex items-center justify-center gap-1.5 py-1 px-2.5 rounded-lg bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-[11px] font-black cursor-pointer transition-colors flat-sheen shadow-xs"
          >
            <Sparkles size={12} className="text-[#D4AF37]" />
            <span>Tonton Layar Lebar</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              soundManager.playSfx('click');
              setIsPreviewMuted((prev) => !prev);
            }}
            className="ml-1.5 p-1 rounded-lg border border-[#D4C3A3] bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#5C3D28] cursor-pointer transition-colors"
            title={isPreviewMuted ? 'Nyalakan Suara Preview' : 'Bisukan Suara Preview'}
          >
            {isPreviewMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
};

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

  // Sinkronisasi BGM game: jeda saat buka modal, lanjutkan saat tutup
  useEffect(() => {
    if (isOpen) {
      soundManager.pauseBgm();
      setIsPlaying(true);
    } else {
      soundManager.resumeBgm();
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  }, [isOpen]);

  // Esc key listener
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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

    if (!document.fullscreenElement) {
      modalContainerRef.current.requestFullscreen().then(() => {
        setIsNativeFullscreen(true);
      }).catch(() => {});
    } else {
      document.exitFullscreen().then(() => {
        setIsNativeFullscreen(false);
      }).catch(() => {});
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsNativeFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <ModalBackdrop zIndex="z-[200]" onClose={onClose}>
          <motion.div
            ref={modalContainerRef}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`relative bg-[#FAF6EE] border-4 border-[#8C6D53] rounded-3xl p-5 shadow-2xl flex flex-col select-none overflow-hidden max-w-[95vw] ${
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
                  onClick={onClose}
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
