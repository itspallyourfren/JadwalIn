// src/screens/MainMenuScreen.tsx - PG-01 Main Menu Screen with School Utility & Student Notebook UI
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, BookMarked, Layers, HelpCircle, Settings, Trophy, BookOpen } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { TutorialModal } from '../components/TutorialModal';
import { TutorialChoiceModal } from '../components/TutorialChoiceModal';
import { ArchiveGalleryModal } from '../components/ArchiveGalleryModal';
import { DeckViewerModal } from '../components/DeckViewerModal';
import { EndingGalleryModal } from '../components/EndingGalleryModal';
import { ModalBackdrop } from '../components/ModalBackdrop';
import { useGameStore } from '../store/useGameStore';
import { AudioSettingsModal } from './AudioSettingsModal';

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

const WashiTape: React.FC<{ label?: string; bg?: string; textColor?: string; borderColor?: string; rotate?: string; className?: string }> = ({
  label, bg = 'bg-[#EADBCE]', textColor = 'text-[#5C3D28]', borderColor = 'border-[#CBB59D]', rotate = '-rotate-2', className = '',
}) => (
  <div className={`px-2.5 py-0.5 text-[8px] font-black tracking-widest uppercase border ${borderColor} select-none pointer-events-none shadow-xs flex items-center justify-center ${bg} ${textColor} ${rotate} ${className}`} style={{ clipPath: 'polygon(4% 0%, 96% 0%, 100% 100%, 0% 100%)' }}>
    {label}
  </div>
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
  index: string; badgeText: string; badgeStyle: string; title: string; subtitle: string; icon: React.ReactNode;
  cardBg?: string; hoverBorder?: string; accessory?: 'paperclip' | 'ribbon' | 'tape';
  tapeLabel?: string; tapeBg?: string; tapeTextColor?: string; stampText?: string; stampColor?: string; onClick: () => void;
}

const MenuActionButton: React.FC<MenuActionButtonProps> = ({
  index, badgeText, badgeStyle, title, subtitle, icon, cardBg = 'bg-[#FAF6EE]', hoverBorder = 'hover:border-[#8C6D53]',
  accessory, tapeLabel, tapeBg = 'bg-[#EADBCE]', tapeTextColor = 'text-[#5C3D28]', stampText, stampColor = 'border-[#8C6D53] text-[#8C6D53]', onClick,
}) => (
  <div className="relative group w-full">
    <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-150" />
    {accessory === 'paperclip' && <Paperclip className="absolute -top-3.5 right-10 z-20" color="#5C3D28" />}
    {accessory === 'ribbon' && <BookmarkRibbon className="absolute -top-1.5 right-8 z-20" color="#B45309" />}
    {accessory === 'tape' && tapeLabel && <div className="absolute -top-2.5 right-6 z-20"><WashiTape label={tapeLabel} bg={tapeBg} textColor={tapeTextColor} /></div>}
    <button
      type="button"
      onClick={() => { soundManager.playSfx('click'); onClick(); }}
      className={`relative text-left select-none cursor-pointer focus:outline-none block overflow-hidden rounded-2xl ${cardBg} border-2 border-[#D4C3A3] ${hoverBorder} p-4 pr-4.5 transition-all duration-150 shadow-xs hover:shadow-md will-change-transform flat-sheen w-full h-[102px] flex items-stretch gap-3`}
    >
      <BinderPunchHoles count={3} />
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-black tracking-widest text-[#8C6D53] bg-[#EADBCE] px-1.5 py-0.5 rounded border border-[#CBB59D]">[{index}]</span>
            <span className={`text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded border ${badgeStyle}`}>{badgeText}</span>
          </div>
          <div className="flex items-center gap-2">
            {stampText && <span className={`border border-dashed px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest uppercase rotate-[-2deg] opacity-80 ${stampColor}`}>{stampText}</span>}
            <div className="shrink-0 transition-transform group-hover:scale-110 duration-150">{icon}</div>
          </div>
        </div>
        <div>
          <h4 className="font-black text-lg text-[#3D2614] group-hover:text-[#5C3D28] transition-colors leading-tight">{title}</h4>
          <p className="text-xs font-semibold text-[#6F5643] mt-0.5 truncate">{subtitle}</p>
        </div>
      </div>
    </button>
  </div>
);

// Ambient Partikel Daun Gugur di Halaman Kampus (Ringan & 60fps)
const LEAF_ITEMS = [
  { id: 1, left: '12%', delay: '0s', duration: '9.5s', size: 14, color: '#86efac' }, { id: 2, left: '26%', delay: '3.2s', duration: '11s', size: 16, color: '#fde047' },
  { id: 3, left: '40%', delay: '1.5s', duration: '10s', size: 13, color: '#a7f3d0' }, { id: 4, left: '55%', delay: '5.4s', duration: '12.5s', size: 15, color: '#fdba74' },
  { id: 5, left: '68%', delay: '2.1s', duration: '8.8s', size: 13, color: '#86efac' }, { id: 6, left: '82%', delay: '6.5s', duration: '13s', size: 16, color: '#fde047' },
  { id: 7, left: '32%', delay: '7.8s', duration: '10.5s', size: 14, color: '#fdba74' }, { id: 8, left: '92%', delay: '4.3s', duration: '9.2s', size: 12, color: '#a7f3d0' },
];

const CampusFallingLeaves: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
    {LEAF_ITEMS.map((l) => (
      <div key={l.id} className="campus-leaf" style={{ left: l.left, animationDelay: l.delay, animationDuration: l.duration }}>
        <svg width={l.size} height={l.size} viewBox="0 0 24 24" fill={l.color} className="opacity-75 drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]">
          <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 1.8 6.6 4.5 8.4C8 19 10 16 12 12c2 4 4 7 5.5 8.4 2.7-1.8 4.5-4.9 4.5-8.4 0-5.5-4.5-10-10-10z" />
        </svg>
      </div>
    ))}
  </div>
);

// Tipe Pose Aset Anna & Efek Visual Manga Otentik (Tanpa Emoji)
type AnnaPose =
  | 'default'
  | 'menyapa'
  | 'semangat'
  | 'kaget'
  | 'kaget_lucu'
  | 'menjelaskan'
  | 'berpikir'
  | 'marah'
  | 'marah_serius'
  | 'malu'
  | 'ketawa'
  | 'percaya_diri'
  | 'ngantuk';

type MangaFx = 'sparkle' | 'exclamation' | 'sweatdrop' | 'note' | 'question';

const ANNA_SPRITES: Record<AnnaPose, string> = {
  default: '/assets/char/mascot_anna.webp',
  menyapa: '/assets/char/mascot_anna_menyapa.webp',
  semangat: '/assets/char/mascot_anna_semangat.webp',
  kaget: '/assets/char/mascot_anna_kaget.webp',
  kaget_lucu: '/assets/char/mascot_anna_kaget_lucu.webp',
  menjelaskan: '/assets/char/mascot_anna_menjelaskan.webp',
  berpikir: '/assets/char/mascot_anna_berpikir.webp',
  marah: '/assets/char/mascot_anna_marah.webp',
  marah_serius: '/assets/char/mascot_anna_marah_serius.webp',
  malu: '/assets/char/mascot_anna_malu.webp',
  ketawa: '/assets/char/mascot_anna_ketawa.webp',
  percaya_diri: '/assets/char/mascot_anna_percaya_diri.webp',
  ngantuk: '/assets/char/mascot_anna_ngantuk.webp',
};

const MangaFxMark: React.FC<{ type: MangaFx }> = ({ type }) => {
  if (type === 'sparkle') return <svg width="26" height="26" viewBox="0 0 24 24" fill="#D97706" className="drop-shadow-xs"><path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" /></svg>;
  if (type === 'sweatdrop') return <svg width="22" height="26" viewBox="0 0 24 28" fill="#0284C7" className="drop-shadow-xs"><path d="M12 0 C12 0 3 12 3 19 C3 23.97 7.03 28 12 28 C16.97 28 21 23.97 21 19 C21 12 12 0 12 0 Z" /></svg>;
  if (type === 'exclamation') return <span className="text-3xl font-black text-[#991B1B] tracking-tighter drop-shadow-xs select-none">⁉</span>;
  if (type === 'note') return <span className="text-2xl font-black text-[#7C3AED] drop-shadow-xs select-none">♪</span>;
  return <span className="text-3xl font-black text-[#B45309] drop-shadow-xs select-none">？</span>;
};

interface MascotDialogue {
  id: string;
  text: string;
  translation?: string;
  pose: AnnaPose;
  fx: MangaFx;
}

const ANNA_DIALOGUES: MascotDialogue[] = [
  { id: 'salam-id-1', text: 'Halo! Selamat datang di kampus! Aku Anna, siap nemenin semestermu.', pose: 'menyapa', fx: 'sparkle' },
  { id: 'tips-chunking', text: 'Tugas besar jangan dilihat utuh ya, potong kecil-kecil biar nggak bikin panik!', pose: 'berpikir', fx: 'sparkle' },
  { id: 'tips-pede', text: 'Tenang aja! Kunci IPK tinggi itu konsisten cicil pemahaman materi tiap babak kuliah.', pose: 'percaya_diri', fx: 'sparkle' },
  { id: 'relate-mahasiswa', text: 'Hehehe, tahu nggak? Ngerjain tugas H-1 jam itu bukan rajin, tapi uji nyali adrenalin!', pose: 'ketawa', fx: 'note' },
  { id: 'tips-prokrastinasi', text: 'Hmph! Menunda tugas itu kayak numpuk bunga utang! Nanti pas deadline baru kelabakan!', pose: 'marah', fx: 'exclamation' },
  { id: 'apresiasi-pemain', text: 'A-ano... makasih ya udah rajin mampir. Jangan lupa jaga kesehatan selama ujian nanti...', pose: 'malu', fx: 'sparkle' },
  { id: 'tips-istirahat', text: 'Hoaaam... kalau mata udah sepet, mending rehat sejenak 15 menit daripada maksain baca jurnal.', pose: 'ngantuk', fx: 'sweatdrop' },
  { id: 'kaget-semangat', text: 'Lho, beneran mau mulai sekarang?! Wah, semangat belajarmu hari ini nular banget ke aku!', pose: 'kaget_lucu', fx: 'sparkle' },
  { id: 'ingatkan-jadwal', text: 'Di semester ini ada 16 hari kuliah. Setiap hari dibagi 4 waktu: Pagi, Siang, Sore, dan Malam.', pose: 'menjelaskan', fx: 'note' },
  { id: 'salam-su', text: 'Wilujeng sumping di kampus! Semangat kuliahna dinten ieu, sing lancar sagala urusan nya!', translation: 'Selamat datang di kampus! Semangat kuliahnya hari ini, semoga lancar segalanya ya!', pose: 'menyapa', fx: 'sparkle' },
  { id: 'salam-en', text: 'Welcome to campus! Ready to conquer this semester together? You can do this!', translation: 'Selamat datang di kampus! Siap menaklukkan semester ini bersama? Kamu pasti bisa!', pose: 'semangat', fx: 'sparkle' },
  { id: 'salam-jv', text: 'Sugeng rawuh ing kampus! Mugi lancar sedaya kuliah lan tugase dinten niki nggih.', translation: 'Selamat datang di kampus! Semoga lancar semua kuliah dan tugasnya hari ini ya.', pose: 'default', fx: 'note' },
  { id: 'salam-ja', text: 'Konnichiwa! (こんにちは!) Selamat datang di kampus. Semangat belajarnya hari ini ya!', translation: 'Halo! Selamat datang di kampus. Semangat belajarnya hari ini ya!', pose: 'menyapa', fx: 'sparkle' },
  { id: 'salam-ko', text: 'Annyeonghaseyo! (안녕하세요!) Jangan lupa minum air dan tetap fokus kuliah ya, fighting!', translation: 'Halo! Jangan lupa minum air dan tetap fokus kuliah ya, semangat!', pose: 'semangat', fx: 'note' },
  { id: 'colek-gemas', text: 'Eh?! Ada apa? Mau mulai semester baru bareng aku sekarang? Yuk langsung klik Mulai!', pose: 'kaget', fx: 'question' },
];

const ANNA_ANNOYED_LINES: { text: string; pose: AnnaPose; fx: MangaFx }[] = [
  { text: 'A-aduh, geli tahu! Jangan dicolek terus-terusan dong!', pose: 'kaget_lucu', fx: 'sweatdrop' },
  { text: 'E-eh?! Aku ini Duta Kampus lho, bukan boneka pajangan!', pose: 'malu', fx: 'exclamation' },
  { text: 'Waaa! Nanti catatan jadwal kuliah yang kubawa bisa berceceran!', pose: 'kaget', fx: 'sweatdrop' },
  { text: 'Hey, stop it! Aku beneran keganggu tahu! Berhenti colek-colek!', pose: 'marah', fx: 'exclamation' },
  { text: 'Dibilangin berhenti juga! Jangan jahil deh, ayo fokus kuliah!', pose: 'marah', fx: 'sweatdrop' },
  { text: 'Heeey! Tanganku sampai tremor nih gara-gara kamu usilin terus!', pose: 'kaget', fx: 'exclamation' },
  { text: 'Pokoknya aku mogok ngomong hal lain sebelum kamu berhenti colek!', pose: 'marah_serius', fx: 'sweatdrop' },
];

export const MainMenuScreen: React.FC<MainMenuScreenProps> = ({
  onStartNewRun,
  onResumeRun,
  onStartInteractiveTutorial,
  onOpenStoryPrototype,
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

  // State Interaktivitas Maskot Anna
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [isFlustered, setIsFlustered] = useState(false);
  const [activeMangaFx, setActiveMangaFx] = useState<{ type: MangaFx; key: number; offsetX: number; offsetY: number } | null>(null);
  const [isDialogueVisible, setIsDialogueVisible] = useState(false);
  const [customDialogue, setCustomDialogue] = useState<{ text: string; translation?: string; pose: AnnaPose } | null>(null);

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

  // Sapaan Cerdas Berbasis Waktu Nyata Laptop & Status Save Pemain (Ide 4)
  useEffect(() => {
    // Preload variasi sprite Anna ke cache browser
    Object.values(ANNA_SPRITES).forEach((src) => {
      if (src) { const img = new Image(); img.src = src; }
    });

    const hour = new Date().getHours();
    let initialGreeting: { text: string; pose: AnnaPose; fx: MangaFx } | null = null;

    if (hasActiveRun) {
      initialGreeting = {
        text: `Catatan semestermu di Hari ke-${currentRun.cycle} masih menunggumu di meja belajar lho!`,
        pose: 'percaya_diri',
        fx: 'note',
      };
    } else if (hour >= 22 || hour < 5) {
      initialGreeting = {
        text: 'Hoaaam... Udah larut malam nih. Jangan forsir belajarmu ya, istirahat cukup biar nggak kena Sleep Debt!',
        pose: 'ngantuk',
        fx: 'sweatdrop',
      };
    } else if (hour >= 5 && hour < 11) {
      initialGreeting = {
        text: 'Selamat pagi! Udah sarapan belum? Yuk kita cek jadwal kuliah hari ini bareng-bareng!',
        pose: 'semangat',
        fx: 'sparkle',
      };
    }

    if (initialGreeting) {
      setCustomDialogue({ text: initialGreeting.text, pose: initialGreeting.pose });
      setActiveMangaFx({
        type: initialGreeting.fx,
        key: Date.now(),
        offsetX: (Math.random() - 0.5) * 20,
        offsetY: (Math.random() - 0.5) * 16,
      });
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
    setIsHopping(false);
    requestAnimationFrame(() => setIsHopping(true));
    setTimeout(() => setIsHopping(false), 380);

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
      setIsFlustered(true);
      setTimeout(() => setIsFlustered(false), 500);

      const annoyedIdx = clickCountRef.current < 6
        ? clickCountRef.current - 3
        : 3 + ((clickCountRef.current - 6) % (ANNA_ANNOYED_LINES.length - 3));
      const picked = ANNA_ANNOYED_LINES[annoyedIdx];
      setCustomDialogue({ text: picked.text, pose: picked.pose });
      setActiveMangaFx({
        type: picked.fx,
        key: Date.now(),
        offsetX: (Math.random() - 0.5) * 20,
        offsetY: (Math.random() - 0.5) * 16,
      });

      setIsDialogueVisible(true);
      hideTimerRef.current = setTimeout(() => {
        setIsDialogueVisible(false);
        isAnnoyedRef.current = false;
        clickCountRef.current = 0;
        scheduleNextIdleDialogue();
      }, 5500);
      return;
    }

    // Klik normal: maju ke dialog berikutnya
    setCustomDialogue(null);
    const nextIdx = (dialogueIndex + 1) % ANNA_DIALOGUES.length;
    const nextDialogue = ANNA_DIALOGUES[nextIdx];
    setActiveMangaFx({
      type: nextDialogue.fx,
      key: Date.now(),
      offsetX: (Math.random() - 0.5) * 24,
      offsetY: (Math.random() - 0.5) * 18,
    });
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

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#1A0F0A]">
      {/* LAYER 0: Backdrop */}
      <CrystalBackdrop src="/assets/bg/bg_main_menu.webp" />

      {/* LAYER 1: Ambient Daun Gugur Kampus */}
      <CampusFallingLeaves />

      {/* LAYER 2: Foreground Mascot Anna dengan Variasi Pose, Tactile Bump, & Flustered Jiggle */}
      <div className="absolute bottom-[-120%] left-[-310px] md:left-[-310px] h-[220%] z-20 pointer-events-none flex items-end select-none">
        <motion.div
          animate={{
            x: isFlustered ? [-8, 8, -6, 6, -3, 3, 0] : 0,
            y: isHopping ? [0, 8, -20, 3, 0] : 0,
            scale: isHopping ? [1, 0.96, 1.035, 0.99, 1] : 1,
          }}
          transition={{
            x: { duration: 0.45, ease: 'easeInOut' },
            y: { duration: 0.36, ease: [0.34, 1.56, 0.64, 1] },
            scale: { duration: 0.36, ease: [0.34, 1.56, 0.64, 1] },
          }}
          className="relative h-full flex items-end mascot-floating"
        >
          {/* Single Image Element tanpa key: Browser buffer-swap instan tanpa blink, tanpa dobel/nimpa */}
          <img
            src={mascotImageSrc}
            alt="Duta Kampus Anna"
            className="h-full object-contain pointer-events-none select-none"
          />
        </motion.div>
      </div>

      {/* Area Klik Karakter Anna (Menjangkau seluruh tubuh Anna di sisi kiri) */}
      <div
        onClick={handleMascotClick}
        className="absolute left-0 top-[70px] w-[530px] bottom-[85px] z-25 cursor-pointer pointer-events-auto select-none"
        title="Klik Anna untuk berinteraksi"
      />

      {/* Manga Action FX Melayang Organik di Dekat Rambut/Kepala Anna */}
      <AnimatePresence>
        {activeMangaFx && (
          <motion.div
            key={`manga-fx-${activeMangaFx.key}`}
            initial={{ opacity: 0, scale: 0.3, y: 10 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.3, 1.3, 1, 0.8], y: -36 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.95, ease: 'easeOut' }}
            style={{
              left: `${270 + activeMangaFx.offsetX}px`,
              top: `${145 + activeMangaFx.offsetY}px`,
            }}
            className="absolute z-30 select-none pointer-events-none flex items-center justify-center filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]"
          >
            <MangaFxMark type={activeMangaFx.type} />
          </motion.div>
        )}
      </AnimatePresence>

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
            className="absolute left-[690px] top-[180px] z-30 pointer-events-none w-[360px] select-none"
          >
            <div className="relative">
              {/* Stacked Paper Shadow Layer */}
              <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />

              {/* Ekor Balon Komik Menunjuk ke Arah Anna di Kiri */}
              <div className="absolute top-7 -left-2 w-4 h-4 bg-[#FAF6EE] border-l-2 border-b-2 border-[#8C6D53] rotate-45 z-10" />

              {/* Isi Kotak Dialog Kertas Memo (Visual Murni Teks Anna Saja Tanpa Kutip) */}
              <div className="relative rounded-2xl bg-[#FAF6EE] border-2 border-[#8C6D53] p-4.5 px-5 shadow-md">
                <p className="font-black text-sm text-[#3D2614] leading-snug">
                  {currentDialogue.text}
                </p>
                {currentDialogue.translation && (
                  <p className="text-xs font-semibold text-[#7A583A] mt-2 italic leading-relaxed pt-2 border-t border-dashed border-[#D4C3A3]">
                    {currentDialogue.translation}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 3: Clean Notebook Action Buttons & Logo Cluster (Right Side) */}
      <div className="absolute right-12 top-0 bottom-0 z-30 flex flex-col justify-center items-end pointer-events-auto">
        <div className="relative z-20 flex flex-col gap-3.5 w-[760px] select-none">
          {/* Game Logo with Gentle Float */}
          <div className="flex justify-center items-center pb-2 select-none pointer-events-none logo-floating">
            <img
              src="/assets/logo/logo_jadwalin.webp"
              alt="Jadwal-In! Logo"
              className="w-[740px] max-w-full drop-shadow-[0_12px_28px_rgba(26,15,10,0.7)] object-contain"
            />
          </div>

          {/* BARIS 1: Tombol Utama (Persegi Panjang Penuh / Master Academic Planner) */}
          <div className="relative group w-full select-none">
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
              className="relative text-left select-none cursor-pointer focus:outline-none block overflow-hidden rounded-2xl bg-[#3D2614] hover:bg-[#4F321B] border-2 border-[#8C6D53] hover:border-[#D4AF37] p-4.5 px-5 transition-all duration-150 shadow-md hover:shadow-lg flat-sheen w-full h-[104px]"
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
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black tracking-widest text-[#FAF6EE] bg-[#B45309] px-2 py-0.5 rounded uppercase border border-[#D4AF37]/50">
                        [01] UTAMA
                      </span>
                      <span className="text-xs text-[#D4C3A3] font-bold">
                        {hasActiveRun ? 'Sesi Tersimpan' : 'Semester Baru'}
                      </span>
                      {/* Rubber Stamp Seal */}
                      <span className="border border-dashed border-[#D4AF37] px-2 py-0.5 rounded text-[9px] font-black tracking-widest text-[#D4AF37] uppercase rotate-[-2deg]">
                        {hasActiveRun ? 'SESI AKTIF' : 'KRS TERDAFTAR'}
                      </span>
                    </div>

                    <h3 className="font-black text-2xl text-[#FAF6EE] tracking-wide leading-tight group-hover:text-white transition-colors">
                      {hasActiveRun ? 'LANJUTKAN SEMESTER' : 'MULAI SEMESTER BARU'}
                    </h3>
                    <p className="text-xs text-[#D4C3A3] font-semibold mt-0.5">
                      {hasActiveRun
                        ? `Semester Hari Ke-${currentRun.cycle} · Babak ${currentRun.phase.toUpperCase()}`
                        : 'Pilih Mahasiswa & Tempur di Meja Belajar'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#B45309] hover:bg-[#92400E] text-[#FAF6EE] font-black text-sm uppercase tracking-wider shadow-sm transition-transform group-hover:scale-105 shrink-0 border border-[#D4AF37]/40">
                  <Play size={16} fill="currentColor" />
                  <span>{hasActiveRun ? 'Lanjutkan' : 'Mulai Sekarang'}</span>
                </div>
              </div>
            </button>
          </div>

          {hasActiveRun && (
            <div className="flex justify-end -mt-1.5 pr-2">
              <button
                type="button"
                onClick={() => {
                  soundManager.playSfx('click');
                  setShowResetConfirm(true);
                }}
                className="text-[11px] font-bold text-[#D4C3A3] hover:text-rose-400 transition-colors underline cursor-pointer select-none py-0.5"
              >
                Mulai Semester Baru (Reset)
              </button>
            </div>
          )}

          {/* BARIS 2: [02] Arsip Permainan & [03] Galeri Kartu */}
          <div className="grid grid-cols-2 gap-3.5">
            <MenuActionButton
              index="02"
              badgeText="HISTORI"
              badgeStyle="bg-[#EADBCE] text-[#5C3D28] border-[#CBB59D]"
              title="ARSIP PERMAINAN"
              subtitle="Riwayat & Transkrip KHS"
              icon={<BookMarked size={20} className="text-[#5C3D28]" />}
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#5C3D28]"
              accessory="paperclip"
              stampText="ARSIP"
              stampColor="border-[#5C3D28] text-[#5C3D28]"
              onClick={() => setShowGallery(true)}
            />

            <MenuActionButton
              index="03"
              badgeText="GRIMOIRE"
              badgeStyle="bg-[#EADBCE] text-[#8B5235] border-[#CBB59D]"
              title="GALERI KARTU"
              subtitle="35 Teknik & Riset Nyata"
              icon={<Layers size={20} className="text-[#8B5235]" />}
              cardBg="bg-[#F5EFE6]"
              hoverBorder="hover:border-[#8B5235]"
              accessory="ribbon"
              stampText="35 KARTU"
              stampColor="border-[#8B5235] text-[#8B5235]"
              onClick={() => {
                setCatalogInitialTab('CATALOG');
                setShowCatalogModal(true);
              }}
            />
          </div>

          {/* BARIS 3: [04] Cara Bermain & [05] Pengaturan */}
          <div className="grid grid-cols-2 gap-3.5">
            <MenuActionButton
              index="04"
              badgeText="PANDUAN"
              badgeStyle="bg-[#E8F5E9] text-[#2D6A4F] border-[#C8E6C9]"
              title="CARA BERMAIN"
              subtitle="Pedoman & Simulasi Praktik"
              icon={<HelpCircle size={20} className="text-[#2D6A4F]" />}
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#2D6A4F]"
              accessory="tape"
              tapeLabel="HANDBOOK"
              tapeBg="bg-[#E8F5E9]"
              tapeTextColor="text-[#2D6A4F]"
              stampText="PANDUAN"
              stampColor="border-[#2D6A4F] text-[#2D6A4F]"
              onClick={() => setShowGuideChoice(true)}
            />

            <MenuActionButton
              index="05"
              badgeText="SISTEM"
              badgeStyle="bg-[#F3E8FF] text-[#6B21A8] border-[#E9D5FF]"
              title="PENGATURAN"
              subtitle="Audio & Suasana Belajar"
              icon={<Settings size={20} className="text-[#6B21A8]" />}
              cardBg="bg-[#FAF6EE]"
              hoverBorder="hover:border-[#6B21A8]"
              accessory="tape"
              tapeLabel="AMBIENCE"
              tapeBg="bg-[#F3E8FF]"
              tapeTextColor="text-[#6B21A8]"
              stampText="AUDIO"
              stampColor="border-[#6B21A8] text-[#6B21A8]"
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

      {/* Pojok Bawah Kiri: Tombol Pratinjau Cerita Visual Novel */}
      <div className="absolute left-12 bottom-6 z-30 pointer-events-auto group">
        <div className="absolute inset-0 translate-x-1 translate-y-1 bg-[#D4C3A3] rounded-xl -z-10 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform" />
        <button
          type="button"
          onClick={() => {
            soundManager.playSfx('click');
            onOpenStoryPrototype?.();
          }}
          className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-xs text-[#5C3D28] font-bold cursor-pointer transition-all shadow-xs flat-sheen"
          title="Buka Pratinjau Cerita Visual Novel"
        >
          <BookOpen size={16} className="text-[#B45309]" />
          <span>Pratinjau Cerita VN</span>
          <span className="text-[10px] font-black text-[#FAF6EE] bg-[#3D2614] px-1.5 py-0.5 rounded uppercase">
            Uji Coba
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

      {/* Modal Konfirmasi Reset Semester */}
      {showResetConfirm && (
        <ModalBackdrop zIndex="z-[120]" onClose={() => setShowResetConfirm(false)}>
          <div className="w-[480px] max-w-[90vw] bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-6 text-center select-none shadow-xl">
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
