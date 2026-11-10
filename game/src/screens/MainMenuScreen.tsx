// src/screens/MainMenuScreen.tsx - PG-01 Main Menu Screen with School Utility & Student Notebook UI
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import { Play, BookMarked, Layers, HelpCircle, Settings, Trophy, Maximize, Minimize } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { toggleFullscreen, isFullscreenActive, addFullscreenChangeListener } from '../engine/fullscreen';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { TutorialModal } from '../components/TutorialModal';
import { TutorialChoiceModal } from '../components/TutorialChoiceModal';
import { ArchiveGalleryModal } from '../components/ArchiveGalleryModal';
import { DeckViewerModal } from '../components/DeckViewerModal';
import { EndingGalleryModal } from '../components/EndingGalleryModal';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { useGameStore } from '../store/useGameStore';
import { resendArchivedTrainingRuns } from '../engine/researchSync';
import { AudioSettingsModal } from './AudioSettingsModal';
import { CampusBulletinButton, CampusBulletinModal } from '../components/CampusBulletinModal';

declare const __APP_VERSION__: string | undefined;
declare const __GIT_BRANCH__: string | undefined;

interface MainMenuScreenProps {
  onStartNewRun: () => void;
  onResumeRun: () => void;
  onStartInteractiveTutorial?: () => void;
  onOpenPrototype?: () => void;
  onOpenStoryPrototype?: () => void;
}

// Flat Stationery Accessories (School Utility & Student Notebook)
const Paperclip: React.FC<{ className?: string; color?: string }> = ({ className = '', color = '#8C6D53' }) => (
  <svg viewBox="0 0 20 42" fill="none" className={`w-3.5 h-8 select-none pointer-events-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)] ${className}`}>
    <path d="M10 3 C5 3 3 6 3 12 L3 32 C3 37 6 40 10.5 40 C15 40 17.5 37 17.5 32 L17.5 10 C17.5 7 15.5 5 12 5 C8.5 5 7 7 7 10 L7 28 C7 30 8 31 10 31 C12 31 13 30 13 28 L13 11" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BookmarkRibbon: React.FC<{ color?: string; className?: string }> = ({ color = '#B45309', className = '' }) => (
  <div className={`w-4 h-6 select-none pointer-events-none shadow-xs ${className}`} style={{ backgroundColor: color, clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 50% 75%, 0% 100%)' }} />
);

const BinderPunchHoles: React.FC<{ count?: number; className?: string }> = ({ count = 3, className = '' }) => (
  <div className={`flex flex-col justify-around py-1.5 pr-2.5 pl-1.5 border-r border-dashed border-[#D4C3A3] shrink-0 select-none pointer-events-none ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <div key={i} className="w-2 h-2 rounded-full bg-[#1A0F0A] border border-[#CBB59D]/75 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]" />
    ))}
  </div>
);

const CornerBrass: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const posClasses = { tl: 'top-1.5 left-1.5 border-t-2 border-l-2', tr: 'top-1.5 right-1.5 border-t-2 border-r-2', bl: 'bottom-1.5 left-1.5 border-b-2 border-l-2', br: 'bottom-1.5 right-1.5 border-b-2 border-r-2' }[position];
  return (
    <div className={`absolute w-3.5 h-3.5 border-[#D4AF37] pointer-events-none z-10 ${posClasses}`}>
      <div className="w-1 h-1 bg-[#D4AF37] rounded-full m-0.5" />
    </div>
  );
};

interface MenuActionButtonProps {
  tabLabel: string;
  tabColor: string;
  tabTextColor?: string;
  badgeCount?: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  iconContainerStyle?: string;
  cardBg?: string;
  hoverBorder?: string;
  accessory?: 'paperclip' | 'ribbon';
  baseRotation?: number;
  onClick: () => void;
}

const MenuActionButton: React.FC<MenuActionButtonProps> = ({
  tabLabel,
  tabColor,
  tabTextColor = '#FAF6EE',
  badgeCount,
  title,
  subtitle,
  icon,
  iconContainerStyle = 'bg-[#EADBCE]/70 border-[#CBB59D]',
  cardBg = 'bg-[#FAF6EE]',
  hoverBorder = 'hover:border-[#8C6D53]',
  accessory,
  baseRotation = 0,
  onClick,
}) => (
  <motion.div
    initial={{ rotate: baseRotation }}
    whileHover={{ y: -6, rotate: 0, scale: 1.015, zIndex: 30 }}
    whileTap={{ scale: 0.97, y: 0, rotate: 0 }}
    transition={{ type: 'spring', stiffness: 420, damping: 26 }}
    className="relative group w-full pt-3"
  >
    {/* Physical Paper Shadow Backing underneath */}
    <div className="absolute inset-0 top-3 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3]/90 rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2.5 transition-transform duration-150" />

    {/* Protruding Colored Index Tab (Tab Indeks Binder) */}
    <div
      className="absolute top-0 left-6 px-3.5 py-1 rounded-t-xl text-xs font-black uppercase tracking-wider shadow-2xs z-20 border-t-2 border-x-2 border-[#D4C3A3] select-none pointer-events-none flex items-center gap-1.5"
      style={{ backgroundColor: tabColor, color: tabTextColor }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
      <span>{tabLabel}</span>
      {badgeCount && (
        <span className="ml-1 px-1.5 py-0.5 rounded-full text-xs bg-black/25 text-white font-black">
          {badgeCount}
        </span>
      )}
    </div>

    {/* Stationery Accessories: Paperclip or Hanging Ribbon */}
    {accessory === 'paperclip' && (
      <Paperclip className="absolute -top-1.5 right-10 z-30" color="#5C3D28" />
    )}
    {accessory === 'ribbon' && (
      <BookmarkRibbon className="absolute top-0 right-8 z-30" color="#B45309" />
    )}

    {/* Interactive Card Button */}
    <button
      type="button"
      onClick={() => {
        soundManager.playSfx('click');
        onClick();
      }}
      className={`relative text-left select-none cursor-pointer focus:outline-none block overflow-hidden rounded-2xl ${cardBg} border-2 border-[#D4C3A3] ${hoverBorder} p-4 px-5 transition-colors duration-150 shadow-xs hover:shadow-md flat-sheen w-full min-h-[114px] flex items-center gap-3.5`}
    >
      <BinderPunchHoles count={3} />
      <div className="flex-1 flex items-center justify-between min-w-0 pr-1">
        <div className="min-w-0 pr-2">
          <h4 className="font-black text-xl text-[#3D2614] group-hover:text-[#5C3D28] transition-colors leading-snug">
            {title}
          </h4>
          <p className="text-sm font-bold text-[#6F5643] mt-1.5 truncate">
            {subtitle}
          </p>
        </div>
        <div
          className={`shrink-0 w-12 h-12 rounded-xl border flex items-center justify-center transition-transform group-hover:scale-110 duration-150 shadow-2xs ${iconContainerStyle}`}
        >
          {icon}
        </div>
      </div>
    </button>
  </motion.div>
);

// CodePen / Aaron Griffin (@uurrnn) Falling Leaves Effect (Organic Skewed Leaves & Multi-Path Drift)
interface LeafConfig {
  id: number;
  left: string;
  width: number;
  height: number;
  bg: string;
  animation: string;
  duration: string;
  delay: string;
}

const LEAF_CONFIGS: LeafConfig[] = [
  { id: 1, left: '6%', width: 26, height: 18, bg: 'linear-gradient(to bottom right, #4ade80, #15803d)', animation: 'leafFalling1', duration: '9s', delay: '0s' },
  { id: 2, left: '18%', width: 32, height: 22, bg: 'linear-gradient(to bottom right, #facc15, #b45309)', animation: 'leafFalling2', duration: '11.5s', delay: '2.5s' },
  { id: 3, left: '30%', width: 24, height: 16, bg: 'linear-gradient(to bottom right, #a7f3d0, #059669)', animation: 'leafFalling3', duration: '10s', delay: '1s' },
  { id: 4, left: '42%', width: 30, height: 20, bg: 'linear-gradient(to bottom right, #fb923c, #c2410c)', animation: 'leafFalling1', duration: '12s', delay: '4.5s' },
  { id: 5, left: '55%', width: 28, height: 19, bg: 'linear-gradient(to bottom right, #84cc16, #4d7c0f)', animation: 'leafFalling2', duration: '8.5s', delay: '1.8s' },
  { id: 6, left: '67%', width: 34, height: 24, bg: 'linear-gradient(to bottom right, #fde047, #d97706)', animation: 'leafFalling3', duration: '13s', delay: '5.5s' },
  { id: 7, left: '79%', width: 25, height: 17, bg: 'linear-gradient(to bottom right, #86efac, #16a34a)', animation: 'leafFalling1', duration: '9.8s', delay: '3.2s' },
  { id: 8, left: '12%', width: 28, height: 20, bg: 'linear-gradient(to bottom right, #fed7aa, #ea580c)', animation: 'leafFalling2', duration: '10.5s', delay: '6.8s' },
  { id: 9, left: '36%', width: 24, height: 16, bg: 'linear-gradient(to bottom right, #fef08a, #ca8a04)', animation: 'leafFalling3', duration: '11s', delay: '7.5s' },
  { id: 10, left: '60%', width: 30, height: 22, bg: 'linear-gradient(to bottom right, #86efac, #15803d)', animation: 'leafFalling1', duration: '12.5s', delay: '8.2s' },
  { id: 11, left: '85%', width: 26, height: 18, bg: 'linear-gradient(to bottom right, #facc15, #b45309)', animation: 'leafFalling2', duration: '9.2s', delay: '3.8s' },
  { id: 12, left: '94%', width: 32, height: 22, bg: 'linear-gradient(to bottom right, #a7f3d0, #047857)', animation: 'leafFalling3', duration: '14s', delay: '9s' },
];

const CampusFallingLeaves: React.FC = () => (
  <div id="leaves" aria-hidden="true">
    {LEAF_CONFIGS.map((leaf) => (
      <i
        key={leaf.id}
        style={{
          left: leaf.left,
          width: `${leaf.width}px`,
          height: `${leaf.height}px`,
          background: leaf.bg,
          animationName: leaf.animation,
          animationDuration: leaf.duration,
          animationDelay: leaf.delay,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
        }}
      />
    ))}
  </div>
);

// Tipe Pose Aset Anna & Efek Visual Manga Otentik (Tanpa Emoji)
type AnnaPose = 'default' | 'menyapa' | 'semangat' | 'kaget' | 'kaget_lucu' | 'menjelaskan' | 'berpikir' | 'marah' | 'marah_serius' | 'malu' | 'ketawa' | 'percaya_diri' | 'ngantuk';

const ANNA_SPRITES: Record<AnnaPose, string> = {
  default: '/assets/char/mascot_anna.webp', menyapa: '/assets/char/mascot_anna_menyapa.webp',
  semangat: '/assets/char/mascot_anna_semangat.webp', kaget: '/assets/char/mascot_anna_kaget.webp',
  kaget_lucu: '/assets/char/mascot_anna_kaget_lucu.webp', menjelaskan: '/assets/char/mascot_anna_menjelaskan.webp',
  berpikir: '/assets/char/mascot_anna_berpikir.webp', marah: '/assets/char/mascot_anna_marah.webp',
  marah_serius: '/assets/char/mascot_anna_marah_serius.webp', malu: '/assets/char/mascot_anna_malu.webp',
  ketawa: '/assets/char/mascot_anna_ketawa.webp', percaya_diri: '/assets/char/mascot_anna_percaya_diri.webp',
  ngantuk: '/assets/char/mascot_anna_ngantuk.webp',
};

interface MascotDialogue {
  id: string;
  text: string;
  translation?: string;
  pose: AnnaPose;
}

const ANNA_DIALOGUES: MascotDialogue[] = [
  { id: 'salam-id-1', text: 'Halo! Selamat datang di kampus! Aku Anna, siap nemenin semestermu.', pose: 'menyapa' },
  { id: 'tips-chunking', text: 'Tugas besar jangan dilihat utuh ya, potong kecil-kecil biar nggak bikin panik!', pose: 'berpikir' },
  { id: 'tips-pede', text: 'Tenang aja! Kunci IPK tinggi itu konsisten cicil pemahaman materi tiap babak kuliah.', pose: 'percaya_diri' },
  { id: 'relate-mahasiswa', text: 'Hehehe, tahu nggak? Ngerjain tugas H-1 jam itu bukan rajin, tapi uji nyali adrenalin!', pose: 'ketawa' },
  { id: 'tips-prokrastinasi', text: 'Hmph! Menunda tugas itu kayak numpuk bunga utang! Nanti pas deadline baru kelabakan!', pose: 'marah' },
  { id: 'apresiasi-pemain', text: 'A-ano... makasih ya udah rajin mampir. Jangan lupa jaga kesehatan selama ujian nanti...', pose: 'malu' },
  { id: 'tips-istirahat', text: 'Hoaaam... kalau mata udah sepet, mending rehat sejenak 15 menit daripada maksain baca jurnal.', pose: 'ngantuk' },
  { id: 'kaget-semangat', text: 'Lho, beneran mau mulai sekarang?! Wah, semangat belajarmu hari ini nular banget ke aku!', pose: 'kaget_lucu' },
  { id: 'ingatkan-jadwal', text: 'Di semester ini ada 16 hari kuliah. Setiap hari dibagi 4 waktu: Pagi, Siang, Sore, dan Malam.', pose: 'menjelaskan' },
  { id: 'salam-su', text: 'Wilujeng sumping di kampus! Semangat kuliahna dinten ieu, sing lancar sagala urusan nya!', translation: 'Selamat datang di kampus! Semangat kuliahnya hari ini, semoga lancar segalanya ya!', pose: 'menyapa' },
  { id: 'salam-en', text: 'Welcome to campus! Ready to conquer this semester together? You can do this!', translation: 'Selamat datang di kampus! Siap menaklukkan semester ini bersama? Kamu pasti bisa!', pose: 'semangat' },
  { id: 'salam-jv', text: 'Sugeng rawuh ing kampus! Mugi lancar sedaya kuliah lan tugase dinten niki nggih.', translation: 'Selamat datang di kampus! Semoga lancar semua kuliah dan tugasnya hari ini ya.', pose: 'default' },
  { id: 'salam-ja', text: 'Konnichiwa! (こんにちは!) Selamat datang di kampus. Semangat belajarnya hari ini ya!', translation: 'Halo! Selamat datang di kampus. Semangat belajarnya hari ini ya!', pose: 'menyapa' },
  { id: 'salam-ko', text: 'Annyeonghaseyo! (안녕하세요!) Jangan lupa minum air dan tetap fokus kuliah ya, fighting!', translation: 'Halo! Jangan lupa minum air dan tetap fokus kuliah ya, semangat!', pose: 'semangat' },
  { id: 'teaser-trailer', text: 'Psst! Ada kabar seru, 6 mahasiswa baru bakal segera datang ke kampus! Tonton cuplikannya di papan mading itu ya!', pose: 'semangat' },
  { id: 'colek-gemas', text: 'Eh?! Ada apa? Mau mulai semester baru bareng aku sekarang? Yuk langsung klik Mulai!', pose: 'kaget' },
];

const ANNA_ANNOYED_LINES: { text: string; pose: AnnaPose }[] = [
  { text: 'A-aduh, geli tahu! Jangan dicolek terus-terusan dong!', pose: 'kaget_lucu' },
  { text: 'E-eh?! Aku ini Duta Kampus lho, bukan boneka pajangan!', pose: 'malu' },
  { text: 'Waaa! Nanti catatan jadwal kuliah yang kubawa bisa berceceran!', pose: 'kaget' },
  { text: 'Hey, stop it! Aku beneran keganggu tahu! Berhenti colek-colek!', pose: 'marah' },
  { text: 'Dibilangin berhenti juga! Jangan jahil deh, ayo fokus kuliah!', pose: 'marah' },
  { text: 'Heeey! Tanganku sampai tremor nih gara-gara kamu usilin terus!', pose: 'kaget' },
  { text: 'Pokoknya aku mogok ngomong hal lain sebelum kamu berhenti colek!', pose: 'marah_serius' },
];

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onStartNewRun,
  onResumeRun,
  onStartInteractiveTutorial,
}) => {
  const currentRun = useGameStore((s) => s.currentRun);
  const archive = useGameStore((s) => s.archive);

  const [showSettings, setShowSettings] = useState(false);
  const [showGallery, setShowGallery] = useState(false);
  const [showEndingGallery, setShowEndingGallery] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);
  const [showGuideChoice, setShowGuideChoice] = useState(false);
  const [showCatalogModal, setShowCatalogModal] = useState(false);
  const [catalogInitialTab, setCatalogInitialTab] = useState<'CATALOG' | 'REAL_WORLD'>('CATALOG');
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showBulletinModal, setShowBulletinModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(() => isFullscreenActive());

  const [buildMeta, setBuildMeta] = useState<{ version: string; branch: string }>(() => {
    const isLocalHost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
    const ver = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '2.1.0';
    const br = isLocalHost && typeof __GIT_BRANCH__ !== 'undefined' ? __GIT_BRANCH__ : 'main';
    return { version: ver, branch: br };
  });

  useEffect(() => {
    return addFullscreenChangeListener((active) => setIsFullscreen(active));
  }, []);

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const syncGitMeta = () => {
      fetch('/__git_meta')
        .then((r) => (r.ok ? r.json() : null))
        .then((data: { version?: string; branch?: string } | null) => {
          if (data?.version && data?.branch) {
            setBuildMeta({ version: data.version, branch: data.branch });
          }
        })
        .catch(() => {
          // ignore offline/static
        });
    };
    syncGitMeta();
    window.addEventListener('focus', syncGitMeta);
    return () => window.removeEventListener('focus', syncGitMeta);
  }, []);

  // State Interaktivitas Maskot Anna
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isDialogueVisible, setIsDialogueVisible] = useState(false);
  const [customDialogue, setCustomDialogue] = useState<{ text: string; translation?: string; pose: AnnaPose } | null>(null);
  const [prevMascotSrc, setPrevMascotSrc] = useState<string>(ANNA_SPRITES.default);
  const mascotControls = useAnimationControls();

  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);
  const idleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const clickCountRef = useRef(0);
  const lastClickTimeRef = useRef(0);
  const isAnnoyedRef = useRef(false);

  const hasActiveRun =
    currentRun &&
    currentRun.gameState !== 'STATE_RUN_COMPLETE' &&
    currentRun.gameState !== 'STATE_GAME_OVER';

  const scheduleNextIdleDialogue = useCallback(() => {
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    // Dialog mandiri hanya muncul setelah jeda hening 24 detik saat pemain tidak berinteraksi
    idleTimerRef.current = setTimeout(() => {
      setCustomDialogue(null);
      setDialogueIndex((prev) => (prev + 1) % ANNA_DIALOGUES.length);
      setIsDialogueVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setIsDialogueVisible(false);
        scheduleNextIdleDialogue();
      }, 5500);
    }, 24000);
  }, []);

  // Pemulihan otomatis data pelatihan yang belum sempat masuk ke webhook penelitian
  useEffect(() => {
    void resendArchivedTrainingRuns(archive?.completedRuns ?? []);
  }, [archive?.completedRuns]);

  // Sapaan Cerdas Berbasis Waktu Nyata Laptop & Status Save Pemain (Ide 4)
  useEffect(() => {
    const hour = new Date().getHours();
    let initialGreeting: { text: string; pose: AnnaPose } | null = null;

    if (hasActiveRun) {
      initialGreeting = {
        text: `Catatan semestermu di Hari ke-${currentRun.cycle} masih menunggumu di meja belajar lho!`,
        pose: 'percaya_diri',
      };
    } else if (hour >= 22 || hour < 5) {
      initialGreeting = {
        text: 'Hoaaam... Udah larut malam nih. Jangan forsir belajarmu ya, istirahat cukup biar nggak kena Sleep Debt!',
        pose: 'ngantuk',
      };
    } else if (hour >= 5 && hour < 11) {
      initialGreeting = {
        text: 'Selamat pagi! Udah sarapan belum? Yuk kita cek jadwal kuliah hari ini bareng-bareng!',
        pose: 'semangat',
      };
    }

    // Preload seluruh sprite Anna secara instan agar tidak terjadi blink/lag saat pose berganti
    Object.values(ANNA_SPRITES).forEach((src) => {
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });

    if (initialGreeting) {
      setCustomDialogue({ text: initialGreeting.text, pose: initialGreeting.pose });
    }

    const welcomeTimer = setTimeout(() => {
      setIsDialogueVisible(true);
      hideTimerRef.current = setTimeout(() => {
        setIsDialogueVisible(false);
        scheduleNextIdleDialogue();
      }, 5500);
    }, 1200);

    return () => {
      clearTimeout(welcomeTimer);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [hasActiveRun, currentRun?.cycle, scheduleNextIdleDialogue]);

  // Click Handler dengan Reaksi Berjenjang / Spam Click Easter Egg & Annoyed Loop
  const handleMascotClick = () => {
    // 1. Kunci posisi: batalkan auto-idle agar Anna tidak bicara mandiri saat pemain berinteraksi
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);

    // 2. Play tactile elastic reaction audio
    soundManager.playCue('reaction');

    const now = Date.now();
    const isRapid = now - lastClickTimeRef.current < 900;
    lastClickTimeRef.current = now;

    if (isRapid || isAnnoyedRef.current) {
      clickCountRef.current += 1;
    } else {
      clickCountRef.current = 1;
    }

    // Spam click >= 3x: Anna salah tingkah / kesal / suruh berhenti (Hey stop!)
    if (clickCountRef.current >= 3) {
      isAnnoyedRef.current = true;

      // Cek apakah sudah mencapai tahap puncak marah (klik ke-9 atau lebih)
      const maxAnnoyedIdx = ANNA_ANNOYED_LINES.length - 1; // index 6 (baris ke-7)
      const currentAnnoyedIdx = clickCountRef.current - 3;
      const isLockedPeak = currentAnnoyedIdx >= maxAnnoyedIdx;

      if (isLockedPeak) {
        // Puncak Mogok Bicara: Pose & Teks terkunci di marah_serius, TIDAK BUMP lagi (tahan kaku)
        const lockedLine = ANNA_ANNOYED_LINES[maxAnnoyedIdx];
        setCustomDialogue({ text: lockedLine.text, pose: lockedLine.pose });
      } else {
        // Tahap eskalasi (klik 3 s.d. 8): Getar badan kesal & dialog bertahap
        mascotControls.stop();
        mascotControls.start({
          x: [-6, 6, -4, 4, -2, 2, 0],
          scale: [1, 0.97, 1.02, 0.99, 1],
          y: [0, 4, -6, 2, 0],
          transition: { duration: 0.32, ease: 'easeOut' },
        });

        const picked = ANNA_ANNOYED_LINES[currentAnnoyedIdx];
        setCustomDialogue({ text: picked.text, pose: picked.pose });
      }

      setIsDialogueVisible(true);
      hideTimerRef.current = setTimeout(() => {
        setIsDialogueVisible(false);
        isAnnoyedRef.current = false;
        clickCountRef.current = 0;
        scheduleNextIdleDialogue();
      }, 5500);
      return;
    }

    // Tactile surprise hop / hiccup bounce on regular click (uniform scale, zero distortion)
    mascotControls.stop();
    mascotControls.start({
      scale: [1, 0.968, 1.018, 0.995, 1],
      y: [0, 4, -9, 2, 0],
      transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
    });

    // Klik normal: maju ke dialog berikutnya
    setCustomDialogue(null);
    const nextIdx = (dialogueIndex + 1) % ANNA_DIALOGUES.length;
    setDialogueIndex(nextIdx);

    setIsDialogueVisible(true);
    hideTimerRef.current = setTimeout(() => {
      setIsDialogueVisible(false);
      scheduleNextIdleDialogue();
    }, 6000);
  };

  const currentDialogue = customDialogue
    ? { id: 'custom', text: customDialogue.text, translation: customDialogue.translation, pose: customDialogue.pose }
    : ANNA_DIALOGUES[dialogueIndex];

  // Saat ada dialog, tampilkan pose ekspresi sesuai dialog. Saat idle/dialog hilang, kembali ke pose normal.
  const activePose: AnnaPose = isDialogueVisible
    ? (currentDialogue?.pose || 'default')
    : 'default';

  const mascotImageSrc = ANNA_SPRITES[activePose] || ANNA_SPRITES.default;

  useEffect(() => {
    if (!mascotImageSrc) return;
    const img = new Image();
    img.src = mascotImageSrc;
    img.onload = () => {
      setPrevMascotSrc(mascotImageSrc);
    };
  }, [mascotImageSrc]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#1A0F0A]">
      {/* LAYER 0: Backdrop */}
      <CrystalBackdrop src="/assets/bg/bg_main_menu.webp" />

      {/* LAYER 1: Ambient Daun Gugur Kampus */}
      <CampusFallingLeaves />

      {/* LAYER 2: Foreground Mascot Anna dengan Variasi Pose & Tactile Mini Bump */}
      <div className="absolute bottom-[-120%] left-[-310px] md:left-[-310px] h-[220%] z-20 pointer-events-none flex items-end select-none">
        <div className="relative h-full flex items-end mascot-floating">
          <motion.div
            animate={mascotControls}
            style={{ transformOrigin: 'bottom center' }}
            className="relative h-full flex items-end"
          >
            {/* Double-buffered zero-blink mascot rendering: old pose stays underneath while new pose decodes */}
            {prevMascotSrc && prevMascotSrc !== mascotImageSrc && (
              <img
                src={prevMascotSrc}
                alt=""
                className="h-full object-contain pointer-events-none select-none absolute inset-0 z-0"
              />
            )}
            <img
              src={mascotImageSrc}
              alt="Duta Kampus Anna"
              className="h-full object-contain pointer-events-none select-none relative z-10"
              onLoad={() => setPrevMascotSrc(mascotImageSrc)}
            />
          </motion.div>
        </div>
      </div>

      {/* Area Klik Karakter Anna (Menjangkau seluruh tubuh Anna di sisi kiri) */}
      <div
        onClick={handleMascotClick}
        className="absolute left-0 top-[70px] w-[530px] bottom-[85px] z-25 cursor-pointer pointer-events-auto select-none"
        title="Klik Anna untuk berinteraksi"
      />

      {/* ========================================================================= */}
      {/* KOORDINAT KOTAK DIALOG ANNA:                                              */}
      {/* Digeser ke kanan `left-[690px]` agar luas & lega di samping kanan Anna    */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isDialogueVisible && (
          <motion.div
            key={currentDialogue.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="absolute left-[690px] top-[180px] z-30 pointer-events-none w-[420px] select-none"
          >
            <div className="relative">
              {/* Stacked Paper Shadow Layer */}
              <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />

              {/* Ekor Balon Komik Menunjuk ke Arah Anna di Kiri */}
              <div className="absolute top-7 -left-2 w-4 h-4 bg-[#FAF6EE] border-l-2 border-b-2 border-[#8C6D53] rotate-45 z-10" />

              {/* Isi Kotak Dialog Kertas Memo (Visual Murni Teks Anna Saja Tanpa Kutip) */}
              <div className="relative rounded-2xl bg-[#FAF6EE] border-2 border-[#8C6D53] p-4.5 px-5 shadow-md">
                <p className="font-black text-base text-[#3D2614] leading-snug">
                  {currentDialogue.text}
                </p>
                {currentDialogue.translation && (
                  <p className="text-sm font-semibold text-[#7A583A] mt-2 italic leading-relaxed pt-2 border-t border-dashed border-[#D4C3A3]">
                    {currentDialogue.translation}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 1.5: Papan Mading Kampus - Warta Pembaruan, Mobile & Teaser (Kiri Atas) */}
      <div className="absolute left-8 top-7 z-30 pointer-events-auto">
        <CampusBulletinButton onClick={() => setShowBulletinModal(true)} />
      </div>

      {/* Pojok Kanan Atas: Info Versi & Branch Aktif */}
      <div className="absolute right-12 top-7 z-30 pointer-events-auto group select-none">
        <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform" />
        <button
          type="button"
          onClick={() => {
            soundManager.playSfx('click');
            setShowBulletinModal(true);
          }}
          title="Klik untuk membuka Warta & Catatan Versi"
          className="relative flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-xs font-bold text-[#5C3D28] cursor-pointer transition-all shadow-xs flat-sheen"
        >
          <span className="font-black text-[#3D2614] tracking-wide">
            v{buildMeta.version}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#CBB59D]" />
          <span className="text-xs font-bold text-[#7A583A]">Branch:</span>
          <span
            className={`px-2 py-0.5 rounded border text-xs font-black tracking-wide ${
              buildMeta.branch === 'prototype'
                ? 'bg-[#FEF3C7] text-[#B45309] border-[#F59E0B]'
                : buildMeta.branch === 'development'
                ? 'bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]'
                : 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]'
            }`}
          >
            {buildMeta.branch}
          </span>
        </button>
      </div>

      {/* LAYER 3: Clean Notebook Action Buttons & Logo Cluster (Right Side) */}
      <div className="absolute right-6 md:right-12 top-0 bottom-0 z-30 flex flex-col justify-center items-end pointer-events-auto">
        <div className="relative z-20 flex flex-col gap-3.5 sm:gap-4 w-[min(94vw,740px)] select-none">
          {/* Game Logo with Gentle Float */}
          <div className="flex justify-center items-center pb-2 select-none pointer-events-none logo-floating">
            <img
              src="/assets/logo/logo_jadwalin.webp"
              alt="Jadwal-In! Logo"
              decoding="async"
              className="w-[740px] max-w-full drop-shadow-[0_12px_28px_rgba(26,15,10,0.7)] object-contain"
            />
          </div>

          {/* BARIS 1: Tombol Utama (Buku Agenda Kulit Tebal / Master Academic Planner) */}
          <motion.div
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.98, y: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 26 }}
            className="relative group w-full select-none"
          >
            {/* Stacked Leather Planner Backing underneath */}
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#26150B] rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-150" />

            {/* Hanging Bookmark Ribbon */}
            <BookmarkRibbon className="absolute -top-2 right-44 z-20" color="#D4AF37" />

            <button
              type="button"
              onClick={() => {
                soundManager.playSfx('click');
                if (hasActiveRun) {
                  onResumeRun();
                } else {
                  onStartNewRun();
                }
              }}
              className="relative text-left select-none cursor-pointer focus:outline-none block overflow-hidden rounded-2xl bg-[#3D2614] hover:bg-[#4F321B] border-2 border-[#8C6D53] hover:border-[#D4AF37] p-4.5 px-5 transition-all duration-150 shadow-md hover:shadow-lg flat-sheen w-full h-[120px]"
            >
              {/* 4 Corner Brass Protectors */}
              <CornerBrass position="tl" />
              <CornerBrass position="tr" />
              <CornerBrass position="bl" />
              <CornerBrass position="br" />

              {/* Stitched Seam Inner Line */}
              <div className="absolute inset-1.5 border border-dashed border-[#8C6D53]/60 rounded-xl pointer-events-none" />

              <div className="flex items-center justify-between h-full pl-2 pr-1 relative z-10">
                <div className="flex items-center gap-3.5">
                  {/* Binder Punch Holes */}
                  <BinderPunchHoles count={3} className="border-r border-dashed border-[#8C6D53]/60" />

                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="px-2 py-0.5 rounded text-xs font-black uppercase tracking-wider bg-[#B45309] text-[#FAF6EE] border border-[#D4AF37]/50">
                        {hasActiveRun ? 'SEMESTER AKTIF' : 'REGISTRASI KRS'}
                      </span>
                    </div>
                    <h3 className="font-black text-2xl lg:text-3xl text-[#FAF6EE] tracking-wide leading-tight group-hover:text-white transition-colors">
                      {hasActiveRun ? 'LANJUTKAN SEMESTER' : 'MULAI SEMESTER BARU'}
                    </h3>
                    <p className="text-sm text-[#D4C3A3] font-bold mt-1">
                      {hasActiveRun
                        ? `Semester Hari Ke-${currentRun.cycle} · Babak ${
                            currentRun.characterId === 'CHR-09' && (currentRun.isTheCourt || currentRun.courtCards)
                              ? (currentRun.courtVariant?.replace(/_/g, ' ').toUpperCase() ?? 'THE COURT')
                              : currentRun.characterId === 'CHR-08' && currentRun.isCodeBlue
                              ? 'CODE BLUE'
                              : currentRun.characterId === 'CHR-11' && currentRun.isStudioCharrette
                              ? 'STUDIO CHARRETTE'
                              : currentRun.phase.toUpperCase()
                          }`
                        : 'Pilih Mahasiswa & Tempur di Meja Belajar'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-[#FAF6EE] font-black text-base uppercase tracking-wider shadow-sm transition-transform group-hover:scale-105 shrink-0 border border-[#D4AF37]/40">
                  <Play size={18} fill="currentColor" />
                  <span>{hasActiveRun ? 'Lanjutkan' : 'Mulai Sekarang'}</span>
                </div>
              </div>
            </button>
          </motion.div>

          {hasActiveRun && (
            <div className="flex justify-end -mt-1.5 pr-2">
              <button
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setShowResetConfirm(true);
                }}
                className="text-xs font-bold text-[#D4C3A3] hover:text-rose-400 transition-colors underline cursor-pointer select-none py-0.5"
              >
                Mulai Semester Baru (Reset)
              </button>
            </div>
          )}

          {/* BARIS 2: Histori Permainan & Galeri Permainan (Tab Indeks Binder Bertumpuk) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MenuActionButton
              tabLabel="KHS & ARSIP"
              tabColor="#2563EB"
              baseRotation={-0.8}
              title="HISTORI PERMAINAN"
              subtitle="Riwayat & Transkrip KHS"
              icon={<BookMarked size={24} className="text-[#1D4ED8]" />}
              iconContainerStyle="bg-[#DBEAFE] border-[#BFDBFE]"
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#1D4ED8]"
              accessory="paperclip"
              onClick={() => setShowGallery(true)}
            />

            <MenuActionButton
              tabLabel="PUSTAKA TEKNIK"
              tabColor="#B45309"
              baseRotation={0.6}
              title="GALERI PERMAINAN"
              subtitle="Teknik, Istirahat, dan Dilema"
              icon={<Layers size={24} className="text-[#8B5235]" />}
              iconContainerStyle="bg-[#FEF3C7] border-[#FDE68A]"
              cardBg="bg-[#F5EFE6]"
              hoverBorder="hover:border-[#8B5235]"
              accessory="ribbon"
              onClick={() => {
                setCatalogInitialTab('CATALOG');
                setShowCatalogModal(true);
              }}
            />
          </div>

          {/* BARIS 3: Tutorial & Pengaturan (Tab Indeks Binder Bertumpuk) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <MenuActionButton
              tabLabel="PEDOMAN KAMPUS"
              tabColor="#2D6A4F"
              baseRotation={-0.5}
              title="TUTORIAL"
              subtitle="Pedoman & Simulasi Praktik"
              icon={<HelpCircle size={24} className="text-[#2D6A4F]" />}
              iconContainerStyle="bg-[#E8F5E9] border-[#C8E6C9]"
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#2D6A4F]"
              onClick={() => setShowGuideChoice(true)}
            />

            <MenuActionButton
              tabLabel="AUDIO & RADIO FM"
              tabColor="#7C3AED"
              baseRotation={0.7}
              title="PENGATURAN"
              subtitle="Audio & Suasana Belajar"
              icon={<Settings size={24} className="text-[#6B21A8]" />}
              iconContainerStyle="bg-[#F3E8FF] border-[#E9D5FF]"
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#6B21A8]"
              onClick={() => setShowSettings(true)}
            />
          </div>

          {/* CTA Banner: 64 Babak, 16 Hari, 1 Semester! */}
          <div className="flex justify-center items-center pt-2.5">
            <div className="relative group">
              <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-xl -z-10" />
              <div className="relative flex items-center gap-3.5 px-8 py-2.5 rounded-xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs select-none">
                <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" />
                <span className="text-sm font-black tracking-widest text-[#3D2614] uppercase">
                  64 Babak, 16 Hari, 1 Semester!
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#B45309]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pojok Bawah Kiri: Tombol Layar Penuh (Fullscreen) */}
      <div className="absolute left-12 bottom-6 z-30 pointer-events-auto group">
        <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform" />
        <button
          type="button"
          onClick={async () => {
            soundManager.playSfx('click');
            await toggleFullscreen();
          }}
          className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-xs text-[#5C3D28] font-bold cursor-pointer transition-all shadow-xs flat-sheen"
          title={isFullscreen ? 'Keluar dari Layar Penuh' : 'Masuk ke Layar Penuh'}
        >
          {isFullscreen ? (
            <Minimize size={16} className="text-[#B45309]" />
          ) : (
            <Maximize size={16} className="text-[#B45309]" />
          )}
          <span>Layar Penuh:</span>
          <span className="text-xs font-black text-[#3D2614] bg-[#EADBCE] px-2 py-0.5 rounded border border-[#CBB59D]">
            {isFullscreen ? 'AKTIF' : 'NONAKTIF'}
          </span>
        </button>
      </div>

      {/* Pojok Bawah Kanan: Info Ending Terbuka */}
      <div className="absolute right-12 bottom-6 z-30 pointer-events-auto group">
        <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform" />
        <button
          type="button"
          onClick={() => {
            soundManager.playSfx('click');
            setShowEndingGallery(true);
          }}
          className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-xs text-[#5C3D28] font-bold cursor-pointer transition-all shadow-xs flat-sheen"
          title="Buka Ensiklopedia 10 Ending Mahasiswa"
        >
          <Trophy size={16} className="text-[#B45309]" />
          <span>Ending Terbuka:</span>
          <span className="text-xs font-black text-[#3D2614] bg-[#EADBCE] px-2 py-0.5 rounded border border-[#CBB59D]">
            {archive?.unlockedEndings?.length ?? 0} / 10
          </span>
        </button>
      </div>

      {/* Modals Galeri, Arsip, & Panduan */}
      <EndingGalleryModal isOpen={showEndingGallery} onClose={() => setShowEndingGallery(false)} />
      <ArchiveGalleryModal isOpen={showGallery} onClose={() => setShowGallery(false)} />
      <DeckViewerModal
        isOpen={showCatalogModal}
        onClose={() => setShowCatalogModal(false)}
        deck={[]} drawPile={[]} hand={[]} discardPile={[]} exhaustPile={[]}
        initialTab={catalogInitialTab}
        allowRealWorldCatalog={true}
      />
      {showSettings && <AudioSettingsModal onClose={() => setShowSettings(false)} />}
      <TutorialChoiceModal
        isOpen={showGuideChoice}
        onClose={() => setShowGuideChoice(false)}
        onSelectQuickGuide={() => { setShowGuideChoice(false); setShowTutorial(true); }}
        onSelectInteractive={() => {
          setShowGuideChoice(false);
          useGameStore.getState().startTutorialRun();
          onStartInteractiveTutorial?.();
        }}
      />
      <TutorialModal isOpen={showTutorial} onClose={() => setShowTutorial(false)} />
      <CampusBulletinModal
        isOpen={showBulletinModal}
        onClose={() => setShowBulletinModal(false)}
      />

      {/* Modal Konfirmasi Reset Semester */}
      {showResetConfirm && (
        <ModalBackdrop zIndex="z-[120]" onClose={() => setShowResetConfirm(false)}>
          <div className="w-[480px] max-w-[95%] bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-6 text-center select-none shadow-xl">
            <h4 className="text-xl font-black text-[#3D2614] mb-2">Mulai Semester Baru?</h4>
            <p className="text-xs text-[#5C3D24] mb-6">
              Sesi permainan aktif saat ini akan dihapus dan tidak dapat dipulihkan. Apakah kamu yakin ingin mengulang dari awal?
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  soundManager.playCue('cancel');
                  setShowResetConfirm(false);
                }}
                className="px-5 py-2.5 rounded-xl border border-[#D4C3A3] bg-[#EADBCE] text-[#5C3D28] text-xs font-bold hover:bg-[#D4C3A3] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playCue('delete');
                  setShowResetConfirm(false);
                  useGameStore.getState().abandonCurrentRun();
                  onStartNewRun();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#991B1B] text-white text-xs font-black hover:bg-rose-800 cursor-pointer flat-sheen"
              >Ya, Reset & Mulai Baru</button>
            </div>
          </div>
        </ModalBackdrop>
      )}
    </div>
  );
};
