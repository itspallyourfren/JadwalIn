// src/screens/MainMenuScreen.tsx - PG-01 Main Menu Screen with School Utility & Student Notebook UI
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, BookMarked, Layers, HelpCircle, Settings, Trophy, BookOpen, MessageCircle } from 'lucide-react';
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
  index: string;
  badgeText: string;
  badgeStyle: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  cardBg?: string;
  hoverBorder?: string;
  accessory?: 'paperclip' | 'ribbon' | 'tape';
  tapeLabel?: string;
  tapeBg?: string;
  tapeTextColor?: string;
  stampText?: string;
  stampColor?: string;
  onClick: () => void;
}

const MenuActionButton: React.FC<MenuActionButtonProps> = ({
  index,
  badgeText,
  badgeStyle,
  title,
  subtitle,
  icon,
  cardBg = 'bg-[#FAF6EE]',
  hoverBorder = 'hover:border-[#8C6D53]',
  accessory,
  tapeLabel,
  tapeBg = 'bg-[#EADBCE]',
  tapeTextColor = 'text-[#5C3D28]',
  stampText,
  stampColor = 'border-[#8C6D53] text-[#8C6D53]',
  onClick,
}) => {
  return (
    <div className="relative group w-full">
      {/* Physical Paper Stack Layer underneath (Tumpukan Lembar Kertas Catatan) */}
      <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-150" />

      {/* Stationery Accessories pinned on top edge */}
      {accessory === 'paperclip' && (
        <Paperclip className="absolute -top-3.5 right-10 z-20" color="#5C3D28" />
      )}
      {accessory === 'ribbon' && (
        <BookmarkRibbon className="absolute -top-1.5 right-8 z-20" color="#B45309" />
      )}
      {accessory === 'tape' && tapeLabel && (
        <div className="absolute -top-2.5 right-6 z-20">
          <WashiTape label={tapeLabel} bg={tapeBg} textColor={tapeTextColor} />
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          soundManager.playSfx('click');
          onClick();
        }}
        className={`relative text-left select-none cursor-pointer focus:outline-none block overflow-hidden rounded-2xl ${cardBg} border-2 border-[#D4C3A3] ${hoverBorder} p-4 pr-4.5 transition-all duration-150 shadow-xs hover:shadow-md will-change-transform flat-sheen w-full h-[102px] flex items-stretch gap-3`}
      >
        {/* Binder Punch Holes on Left Margin */}
        <BinderPunchHoles count={3} />

        {/* Content Area */}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black tracking-widest text-[#8C6D53] bg-[#EADBCE] px-1.5 py-0.5 rounded border border-[#CBB59D]">
                [{index}]
              </span>
              <span className={`text-[10px] font-black tracking-wider uppercase px-2 py-0.5 rounded border ${badgeStyle}`}>
                {badgeText}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {stampText && (
                <span className={`border border-dashed px-1.5 py-0.5 rounded text-[8px] font-black tracking-widest uppercase rotate-[-2deg] opacity-80 ${stampColor}`}>
                  {stampText}
                </span>
              )}
              <div className="shrink-0 transition-transform group-hover:scale-110 duration-150">
                {icon}
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-black text-lg text-[#3D2614] group-hover:text-[#5C3D28] transition-colors leading-tight">
              {title}
            </h4>
            <p className="text-xs font-semibold text-[#6F5643] mt-0.5 truncate">
              {subtitle}
            </p>
          </div>
        </div>
      </button>
    </div>
  );
};

// Ambient Partikel Daun Gugur di Halaman Kampus (Ringan & 60fps)
const CampusFallingLeaves: React.FC = () => {
  const leaves = [
    { id: 1, left: '12%', delay: '0s', duration: '9.5s', size: 14, color: '#86efac' },
    { id: 2, left: '26%', delay: '3.2s', duration: '11s', size: 16, color: '#fde047' },
    { id: 3, left: '40%', delay: '1.5s', duration: '10s', size: 13, color: '#a7f3d0' },
    { id: 4, left: '55%', delay: '5.4s', duration: '12.5s', size: 15, color: '#fdba74' },
    { id: 5, left: '68%', delay: '2.1s', duration: '8.8s', size: 13, color: '#86efac' },
    { id: 6, left: '82%', delay: '6.5s', duration: '13s', size: 16, color: '#fde047' },
    { id: 7, left: '32%', delay: '7.8s', duration: '10.5s', size: 14, color: '#fdba74' },
    { id: 8, left: '92%', delay: '4.3s', duration: '9.2s', size: 12, color: '#a7f3d0' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="campus-leaf"
          style={{
            left: leaf.left,
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        >
          <svg
            width={leaf.size}
            height={leaf.size}
            viewBox="0 0 24 24"
            fill={leaf.color}
            className="opacity-75 drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]"
          >
            <path d="M12 2C6.5 2 2 6.5 2 12c0 3.5 1.8 6.6 4.5 8.4C8 19 10 16 12 12c2 4 4 7 5.5 8.4 2.7-1.8 4.5-4.9 4.5-8.4 0-5.5-4.5-10-10-10z" />
          </svg>
        </div>
      ))}
    </div>
  );
};

// Data Dialog Multilingual Anna (Duta Kampus yang Sopan & Ramah)
interface MascotDialogue {
  id: string;
  langTag: string;
  text: string;
  subtext?: string;
  emotion: string;
  expression: 'biasa' | 'senang' | 'kaget' | 'fokus' | 'malu';
}

const ANNA_DIALOGUES: MascotDialogue[] = [
  { id: 'salam-id-1', langTag: '🇮🇩 DUTA KAMPUS', text: 'Halo! Selamat datang di kampus! Aku Anna, duta kampus yang siap nemenin semestermu.', subtext: 'Yuk atur strategi belajarmu hari ini agar bebas prokrastinasi!', emotion: '✨', expression: 'senang' },
  { id: 'salam-su', langTag: '🍃 BASA SUNDA', text: 'Wilujeng sumping di kampus! Semangat kuliahna dinten ieu, sing lancar sagala urusan nya!', subtext: 'Tong hilap reureuh sakedap supados henteu stres.', emotion: '🌸', expression: 'senang' },
  { id: 'salam-en', langTag: '🇬🇧 ENGLISH', text: 'Welcome to campus! Ready to conquer this semester together? You can do this!', subtext: "Let's organize your study desk and achieve your best GPA!", emotion: '⭐', expression: 'fokus' },
  { id: 'salam-jv', langTag: '🍵 BASA JAWA', text: 'Sugeng rawuh ing kampus! Mugi lancar sedaya kuliah lan tugase dinten niki nggih.', subtext: 'Ampun kesupen ngaso supados tetep fit lan boten kesel.', emotion: '☕', expression: 'senang' },
  { id: 'salam-ja', langTag: '🇯🇵 NIHONGO', text: 'Konnichiwa! (こんにちは!) Selamat datang di kampus. Semangat belajarnya hari ini ya!', subtext: 'Ganbatte kudasai! Cicil tugasnya pelan-pelan.', emotion: '🎀', expression: 'senang' },
  { id: 'salam-ko', langTag: '🇰🇷 HANGUK-EO', text: 'Annyeonghaseyo! (안녕하세요!) Jangan lupa minum air dan tetap fokus kuliah ya, fighting!', subtext: 'Hwaiting! Aku dukung penuh semester hebatmu!', emotion: '💡', expression: 'fokus' },
  { id: 'salam-fr', langTag: '🇫🇷 FRANÇAIS', text: "Bonjour! Bienvenue à l'université! Semoga harimu menyenangkan dan sangat produktif ya.", subtext: 'Prends soin de toi! Jaga kesehatan mentalmu.', emotion: '🥐', expression: 'senang' },
  { id: 'salam-es', langTag: '🇪🇸 ESPAÑOL', text: '¡Hola! ¿Cómo estás? Selamat belajar dan raih mimpi terbaikmu di kampus ini!', subtext: '¡Mucho éxito en tus estudios universitarios!', emotion: '☀️', expression: 'senang' },
  { id: 'tips-chunking', langTag: '📚 TIPS BELAJAR', text: 'Sebagai duta kampus, rahasiaku sederhana: potong tugas besar jadi bagian kecil biar nggak bikin stres!', subtext: 'Metode Task Chunking terbukti efektif mengatasi prokrastinasi.', emotion: '💡', expression: 'fokus' },
  { id: 'colek-gemas', langTag: '💖 SAPAAN HANGAT', text: 'Eh? Ada yang bisa aku bantu? Mau mulai semester baru bareng aku sekarang? Yuk klik Mulai!', subtext: 'Pilih karakter mahasiswa favoritmu di meja belajar.', emotion: '❓', expression: 'kaget' },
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
  const [emoticonPop, setEmoticonPop] = useState<string | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [isDialogueVisible, setIsDialogueVisible] = useState(false);
  const hideTimerRef = useRef<NodeJS.Timeout | null>(null);

  const currentDialogue = ANNA_DIALOGUES[dialogueIndex];

  // Resolver Aset Ekspresi: Siap beralih otomatis jika file variasi ekspresi ditambahkan di masa depan
  const mascotImageSrc = '/assets/char/mascot_anna.webp';

  // Sapaan otomatis saat masuk menu + sapaan mandiri berkala jika pemain idle
  useEffect(() => {
    const welcomeTimer = setTimeout(() => {
      setIsDialogueVisible(true);
      hideTimerRef.current = setTimeout(() => setIsDialogueVisible(false), 5500);
    }, 1200);

    const idleInterval = setInterval(() => {
      setDialogueIndex((prev) => (prev + 1) % ANNA_DIALOGUES.length);
      setIsDialogueVisible(true);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => setIsDialogueVisible(false), 5500);
    }, 24000);

    return () => {
      clearTimeout(welcomeTimer);
      clearInterval(idleInterval);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const handleMascotClick = () => {
    soundManager.playSfx('click');
    const nextIdx = (dialogueIndex + 1) % ANNA_DIALOGUES.length;
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 380);
    setEmoticonPop(ANNA_DIALOGUES[nextIdx].emotion);
    setPopKey((k) => k + 1);
    setDialogueIndex(nextIdx);

    // Tampilkan balon dialog & set auto-hide timer 5.5 detik
    setIsDialogueVisible(true);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setIsDialogueVisible(false);
    }, 5500);
  };

  const hasActiveRun =
    currentRun &&
    currentRun.gameState !== 'STATE_RUN_COMPLETE' &&
    currentRun.gameState !== 'STATE_GAME_OVER';

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#1A0F0A]">
      {/* LAYER 0: Backdrop */}
      <CrystalBackdrop src="/assets/bg/bg_main_menu.webp" />

      {/* LAYER 1: Ambient Daun Gugur Kampus */}
      <CampusFallingLeaves />

      {/* LAYER 2: Foreground Mascot Anna (Visual Murni, Tanpa Hover Button Distortion) */}
      <div className="absolute bottom-[-120%] left-[-310px] md:left-[-310px] h-[220%] z-20 pointer-events-none flex items-end select-none">
        <motion.div
          animate={{
            y: isHopping ? -18 : 0,
            scale: isHopping ? 1.015 : 1,
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
          className="h-full flex items-end mascot-floating"
        >
          <img
            src={mascotImageSrc}
            alt="Duta Kampus Anna"
            className="h-full object-contain filter brightness-105"
          />
        </motion.div>
      </div>

      {/* Hitbox Karakter Anna Presisi (Hanya Area Tubuh & Wajah Karakter, Bukan Kotak Penuh) */}
      <div
        onClick={handleMascotClick}
        className="absolute left-[70px] top-[90px] w-[390px] h-[950px] z-25 cursor-pointer pointer-events-auto select-none rounded-[195px_195px_0_0]"
        title="Sapa Anna sang Duta Kampus"
      />

      {/* Emoticon Pop Melayang di Atas Kepala Anna saat Diklik */}
      <AnimatePresence>
        {emoticonPop && (
          <motion.div
            key={`emoticon-pop-${popKey}`}
            initial={{ opacity: 0, y: 0, scale: 0.6 }}
            animate={{ opacity: [0, 1, 1, 0], y: -50, scale: [0.6, 1.25, 1.1, 0.8] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="absolute top-[160px] left-[260px] z-30 text-4xl select-none pointer-events-none filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.3)]"
          >
            {emoticonPop}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* KOORDINAT KOTAK DIALOG ANNA (Terletak di samping kanan Anna, tidak menutup wajah) */}
      {/* Ubah `left-[520px]` (geser kanan/kiri) atau `top-[140px]` (geser atas/bawah) */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {isDialogueVisible && (
          <motion.div
            key={currentDialogue.id}
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="absolute left-[520px] top-[140px] z-30 pointer-events-none w-[360px] select-none"
          >
            <div className="relative">
              {/* Stacked Paper Shadow Layer */}
              <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />

              {/* Washi Tape Tag Bahasa di Sudut Atas */}
              <div className="absolute -top-3 left-4 px-2 py-0.5 rounded bg-[#EADBCE] border border-[#CBB59D] text-[9px] font-black text-[#5C3D28] tracking-wider uppercase flex items-center gap-1 shadow-xs z-10">
                <span>{currentDialogue.langTag}</span>
              </div>

              {/* Ekor Balon Komik Menunjuk ke Arah Pundak Anna di Kiri */}
              <div className="absolute top-9 -left-2 w-4 h-4 bg-[#FAF6EE] border-l-2 border-b-2 border-[#8C6D53] rotate-45 z-10" />

              {/* Isi Kotak Dialog Kertas Memo (Visual Murni, Bukan Tombol) */}
              <div className="relative rounded-2xl bg-[#FAF6EE] border-2 border-[#8C6D53] p-4 pt-4.5 shadow-md">
                <p className="font-black text-sm text-[#3D2614] leading-snug">
                  "{currentDialogue.text}"
                </p>
                {currentDialogue.subtext && (
                  <p className="text-xs font-semibold text-[#7A583A] mt-1.5 leading-relaxed">
                    {currentDialogue.subtext}
                  </p>
                )}

                {/* Footer Informasi Duta Kampus */}
                <div className="mt-2.5 pt-1.5 border-t border-dashed border-[#D4C3A3] flex items-center justify-between text-[10px] font-bold text-[#8C6D53]">
                  <span className="flex items-center gap-1">
                    <MessageCircle size={11} className="text-[#B45309]" />
                    <span>Duta Kampus Universitas</span>
                  </span>
                  <span className="font-black text-[#A38262]">
                    {dialogueIndex + 1}/{ANNA_DIALOGUES.length} ✨
                  </span>
                </div>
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

      {/* Modal Galeri 10 Ending Mahasiswa */}
      <EndingGalleryModal
        isOpen={showEndingGallery}
        onClose={() => setShowEndingGallery(false)}
      />

      {/* Modal Arsip Permainan & Histori Sesi */}
      <ArchiveGalleryModal
        isOpen={showGallery}
        onClose={() => setShowGallery(false)}
      />

      {/* Modal Katalog 35 Teknik (Ensiklopedia & Realita) */}
      <DeckViewerModal
        isOpen={showCatalogModal}
        onClose={() => setShowCatalogModal(false)}
        deck={[]}
        drawPile={[]}
        hand={[]}
        discardPile={[]}
        exhaustPile={[]}
        initialTab={catalogInitialTab}
        allowRealWorldCatalog={true}
      />

      {/* Audio Settings Modal */}
      {showSettings && <AudioSettingsModal onClose={() => setShowSettings(false)} />}

      {/* Guide Format Choice Modal */}
      <TutorialChoiceModal
        isOpen={showGuideChoice}
        onClose={() => setShowGuideChoice(false)}
        onSelectQuickGuide={() => {
          setShowGuideChoice(false);
          setShowTutorial(true);
        }}
        onSelectInteractive={() => {
          setShowGuideChoice(false);
          useGameStore.getState().startTutorialRun();
          onStartInteractiveTutorial?.();
        }}
      />

      {/* Tutorial Manual Modal */}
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
                onClick={() => setShowResetConfirm(false)}
                className="px-5 py-2.5 rounded-xl border border-[#D4C3A3] bg-[#EADBCE] text-[#5C3D28] text-xs font-bold hover:bg-[#D4C3A3] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  soundManager.playSfx('penalty' as 'rest');
                  setShowResetConfirm(false);
                  useGameStore.getState().abandonCurrentRun();
                  onStartNewRun();
                }}
                className="px-5 py-2.5 rounded-xl bg-[#991B1B] text-white text-xs font-black hover:bg-rose-800 cursor-pointer flat-sheen"
              >
                Ya, Reset & Mulai Baru
              </button>
            </div>
          </div>
        </ModalBackdrop>
      )}
    </div>
  );
};
