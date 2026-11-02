// src/prototype/StoryPrototypeScreen.tsx - Standalone Visual Novel Storytelling Prototype
import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Pause, SkipForward, RotateCcw, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { soundManager } from '../components/AudioPlayer';
import {
  getCharacterAsset, getEndingAsset, getCharacterExpressionAsset, getNpcAsset, NPC_ASSETS, type NpcAssetKey,
} from '../data/assetMap';
import storyDialogueData from '../data/storyDialogue.json';
import karakterJson from '../data/karakter.json';
import type { CharacterId, StoryDialogueLine, StoryCategory, StorySpriteExpression } from '../data/types';

interface StoryPrototypeScreenProps { onBackToMainMenu: () => void; }

const ALL_CHAR_IDS: CharacterId[] = [
  'CHR-01', 'CHR-02', 'CHR-03', 'CHR-04', 'CHR-05', 'CHR-06',
  'CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12'
];

const SPRITE_TRANSITION = {
  opacity: { duration: 0.28, ease: 'easeInOut' as const },
  filter: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  scale: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
  y: { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const },
};

const CATEGORY_LABELS: Record<StoryCategory, string> = {
  Prologue: 'Prolog Awal', Chapter_Transition: 'Transisi Bulan',
  Ending_Universal: 'Ending Umum', Ending_Epilogue: 'Epilog Karakter',
};

const NPC_LABELS: Record<NpcAssetKey, string> = {
  mahasiswa: 'Mahasiswa', mahasiswi: 'Mahasiswi', dosenPria: 'Dosen Pria', dosenWanita: 'Dosen Wanita', ayah: 'Ayah', ibu: 'Ibu',
};

export const StoryPrototypeScreen: React.FC<StoryPrototypeScreenProps> = ({ onBackToMainMenu }) => {
  // --- Prototype Controls State ---
  const [selectedCharId, setSelectedCharId] = useState<CharacterId>('CHR-01');
  const [selectedCategory, setSelectedCategory] = useState<StoryCategory>('Prologue');
  const [selectedStoryId, setSelectedStoryId] = useState<string>('');
  const [manualExpression, setManualExpression] = useState<StorySpriteExpression | 'AUTO'>('AUTO');
  const [manualNpc, setManualNpc] = useState<'AUTO' | NpcAssetKey>('AUTO');
  const [showDebugControls, setShowDebugControls] = useState<boolean>(true);

  // --- Dialogue Playback State ---
  const [dialogueIndex, setDialogueIndex] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isAutoPlay, setIsAutoPlay] = useState<boolean>(false);
  const [isFastSkipChecked, setIsFastSkipChecked] = useState<boolean>(() => {
    try { return localStorage.getItem('jadwalin-skip-story-pref') === 'true'; } catch { return false; }
  });
  const [skipNotification, setSkipNotification] = useState<string | null>(null);

  // All dialogue lines typed from JSON
  const allStoryLines = useMemo(() => storyDialogueData as StoryDialogueLine[], []);

  // Filter available Story IDs based on category & character
  const availableStoryIds = useMemo(() => {
    const ids = new Set<string>();
    for (const item of allStoryLines) {
      if (item.Kategori !== selectedCategory) continue;
      if (selectedCategory === 'Ending_Universal') {
        ids.add(item.Story_Id);
      } else if (item.Character_Id === selectedCharId || item.Character_Id === 'ALL') {
        ids.add(item.Story_Id);
      }
    }
    return Array.from(ids);
  }, [allStoryLines, selectedCategory, selectedCharId]);

  // Set initial or matching Story_Id whenever filters change
  useEffect(() => {
    if (availableStoryIds.length > 0 && (!selectedStoryId || !availableStoryIds.includes(selectedStoryId))) {
      setSelectedStoryId(availableStoryIds[0]);
    }
  }, [availableStoryIds, selectedStoryId]);

  // Current active scene dialogue sequence
  const currentSceneLines = useMemo(() => {
    if (!selectedStoryId) return [];
    return allStoryLines
      .filter((r) => r.Story_Id === selectedStoryId)
      .sort((a, b) => a.Urutan_Dialog - b.Urutan_Dialog);
  }, [allStoryLines, selectedStoryId]);

  // Current active dialogue line
  const currentLine: StoryDialogueLine | undefined = currentSceneLines[dialogueIndex];

  // Ref to hold running typewriter timer so we can cancel it cleanly on click
  const typewriterTimerRef = useRef<NodeJS.Timeout | null>(null);

  const clearTypewriter = useCallback(() => {
    if (typewriterTimerRef.current) {
      clearInterval(typewriterTimerRef.current);
      typewriterTimerRef.current = null;
    }
  }, []);

  // Unmount cleanup
  useEffect(() => {
    return () => clearTypewriter();
  }, [clearTypewriter]);

  // Reset dialogue index when scene changes
  useEffect(() => {
    clearTypewriter();
    setDialogueIndex(0);
    setDisplayedText('');
    setIsTyping(false);
  }, [selectedStoryId, clearTypewriter]);

  // Typewriter effect
  useEffect(() => {
    clearTypewriter();

    if (!currentLine) {
      setDisplayedText('');
      setIsTyping(false);
      return;
    }

    const fullText = currentLine.Teks_Dialog;
    setDisplayedText('');
    setIsTyping(true);

    let charIndex = 0;
    typewriterTimerRef.current = setInterval(() => {
      charIndex += 1;
      setDisplayedText(fullText.slice(0, charIndex));
      if (charIndex >= fullText.length) {
        clearTypewriter();
        setIsTyping(false);
      }
    }, 18);

    return () => clearTypewriter();
  }, [currentLine, clearTypewriter]);

  // Auto-Play Timer
  useEffect(() => {
    if (!isAutoPlay || isTyping || !currentLine) return;

    const timer = setTimeout(() => {
      handleNextDialogue();
    }, 2800);

    return () => clearTimeout(timer);
  }, [isAutoPlay, isTyping, dialogueIndex, currentSceneLines.length]);

  // Advance dialogue handler with instant glitch-free reveal
  const handleNextDialogue = useCallback(() => {
    if (isTyping && currentLine) {
      // Instant reveal: cleanly clear running interval so it never rewrites back!
      clearTypewriter();
      setDisplayedText(currentLine.Teks_Dialog);
      setIsTyping(false);
      soundManager.playSfx('click');
      return;
    }

    if (dialogueIndex < currentSceneLines.length - 1) {
      soundManager.playSfx('click');
      setDialogueIndex((prev) => prev + 1);
    } else {
      // Reached end of current scene
      soundManager.playSfx('card');
      setSkipNotification('Adegan Selesai! (Beralih ke Gameplay / Fase Berikutnya)');
      setTimeout(() => setSkipNotification(null), 2500);
    }
  }, [isTyping, currentLine, dialogueIndex, currentSceneLines.length, clearTypewriter]);

  // Restart current scene
  const handleRestartScene = () => {
    soundManager.playSfx('click');
    setDialogueIndex(0);
  };

  // Skip current scene
  const handleSkipScene = () => {
    soundManager.playSfx('click');
    setSkipNotification('Lompat Adegan Cerita: Langsung masuk ke Meja Belajar!');
    setTimeout(() => setSkipNotification(null), 2200);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); handleNextDialogue(); }
      else if (e.code === 'Escape') { e.preventDefault(); handleSkipScene(); }
      else if (e.code === 'KeyH') { e.preventDefault(); setShowDebugControls((prev) => !prev); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextDialogue]);

  // Toggle Full Skip Preference
  const handleToggleFullSkip = (checked: boolean) => {
    setIsFastSkipChecked(checked);
    try { localStorage.setItem('jadwalin-skip-story-pref', String(checked)); } catch {}
    soundManager.playSfx('click');
    setSkipNotification(checked ? 'Opsi Aktif: Langsung masuk babak tanpa jeda cerita.' : 'Opsi Nonaktif: Cerita selalu ditayangkan.');
    setTimeout(() => setSkipNotification(null), 2800);
  };

  // Assets computation
  const charAsset = getCharacterAsset(selectedCharId);
  const charData = karakterJson.find((c) => c.id === selectedCharId) ?? karakterJson[0];

  // Dynamic Background resolver
  const sceneBackground = useMemo(() => {
    if (selectedCategory === 'Ending_Universal' && currentLine?.Kondisi_Pemicu) {
      return getEndingAsset(currentLine.Kondisi_Pemicu).image;
    }
    if (selectedCategory === 'Ending_Epilogue') {
      return charAsset.bg;
    }
    if (currentLine?.Kondisi_Pemicu === 'Kewalahan') {
      return '/assets/bg/tabletop_game.webp';
    }
    if (currentLine?.Kondisi_Pemicu === 'Santai') {
      return '/assets/bg/bg_college_time.webp';
    }
    return charAsset.bg;
  }, [selectedCategory, currentLine, charAsset.bg]);

  // Active speaker detection
  const isSpeakerLeft = currentLine?.Posisi_Sprite === 'Kiri' || currentLine?.Nama_Pembicara === charData.name;
  const isSpeakerRight =
    currentLine?.Posisi_Sprite === 'Kanan' ||
    (currentLine &&
      currentLine.Nama_Pembicara !== 'Narator' &&
      currentLine.Nama_Pembicara !== 'Narasi Penutup' &&
      currentLine.Nama_Pembicara !== charData.name);
  const isNarrator =
    currentLine?.Nama_Pembicara === 'Narator' ||
    currentLine?.Nama_Pembicara === 'Narasi Penutup' ||
    currentLine?.Posisi_Sprite === 'None';

  // Find NPC/Interlocutor name in the current scene (dynamic for multi-NPC scenes)
  const interlocutorName = useMemo(() => {
    const isRightLine = (line: StoryDialogueLine) =>
      line.Posisi_Sprite === 'Kanan' ||
      (line.Nama_Pembicara !== 'Narator' &&
        line.Nama_Pembicara !== 'Narasi Penutup' &&
        line.Nama_Pembicara !== charData.name);

    if (currentLine && isRightLine(currentLine)) {
      return currentLine.Nama_Pembicara;
    }
    for (let i = dialogueIndex - 1; i >= 0; i--) {
      if (currentSceneLines[i] && isRightLine(currentSceneLines[i])) {
        return currentSceneLines[i].Nama_Pembicara;
      }
    }
    const rightLine = currentSceneLines.find(isRightLine);
    return rightLine?.Nama_Pembicara ?? 'Lawan Bicara';
  }, [currentLine, dialogueIndex, currentSceneLines, charData.name]);

  const sceneContextText = useMemo(() => {
    return currentSceneLines.map((l) => `${l.Teks_Dialog} ${l.Catatan_Konteks ?? ''}`).join(' ');
  }, [currentSceneLines]);

  // Check if current scene has an interlocutor/NPC
  const hasNpcInScene = useMemo(() => {
    return currentSceneLines.some(
      (line) =>
        line.Posisi_Sprite === 'Kanan' ||
        (line.Nama_Pembicara !== 'Narator' &&
          line.Nama_Pembicara !== 'Narasi Penutup' &&
          line.Nama_Pembicara !== charData.name)
    );
  }, [currentSceneLines, charData.name]);

  // Center stage when category is Chapter_Transition or there is no interlocutor in the scene
  const isCenterStage = selectedCategory === 'Chapter_Transition' || !hasNpcInScene;

  // State to retain protagonist's last active expression when listening/dimmed
  const [lastProtagonistExpression, setLastProtagonistExpression] = useState<StorySpriteExpression>('Biasa');

  // Update lastProtagonistExpression ONLY when protagonist is actively speaking
  useEffect(() => {
    if (!currentLine) return;
    const isProtagonistSpeaking =
      currentLine.Posisi_Sprite === 'Kiri' || currentLine.Nama_Pembicara === charData.name;

    if (isProtagonistSpeaking) {
      const expr = currentLine.Ekspresi_Sprite as StorySpriteExpression | undefined;
      if (expr && ['Biasa', 'Senang', 'Panik', 'Lelah', 'Fokus'].includes(expr)) {
        setLastProtagonistExpression(expr);
      }
    }
  }, [currentLine, charData.name]);

  // Reset to scene's first protagonist expression when changing story or character
  useEffect(() => {
    const firstProtagonistLine = currentSceneLines.find(
      (l) => l.Posisi_Sprite === 'Kiri' || l.Nama_Pembicara === charData.name
    );
    const initialExpr = (firstProtagonistLine?.Ekspresi_Sprite as StorySpriteExpression) || 'Biasa';
    setLastProtagonistExpression(initialExpr);
  }, [selectedStoryId, selectedCharId, currentSceneLines, charData.name]);

  // Expression resolution (auto retains last spoken expression when listening/dimmed)
  const effectiveExpression: StorySpriteExpression = useMemo(() => {
    if (manualExpression !== 'AUTO') return manualExpression;
    return lastProtagonistExpression;
  }, [manualExpression, lastProtagonistExpression]);

  const characterExpressionSrc = getCharacterExpressionAsset(selectedCharId, effectiveExpression);

  const { npcAssetSrc, detectedNpcLabel } = useMemo(() => {
    if (manualNpc !== 'AUTO') return { npcAssetSrc: NPC_ASSETS[manualNpc], detectedNpcLabel: NPC_LABELS[manualNpc] };
    const asset = getNpcAsset(interlocutorName, sceneContextText);
    let label = 'Mahasiswa';
    if (asset === NPC_ASSETS.ibu) label = 'Ibu';
    else if (asset === NPC_ASSETS.ayah) label = 'Ayah';
    else if (asset === NPC_ASSETS.dosenWanita) label = 'Dosen Wanita';
    else if (asset === NPC_ASSETS.dosenPria) label = 'Dosen Pria';
    else if (asset === NPC_ASSETS.mahasiswi) label = 'Mahasiswi';
    return { npcAssetSrc: asset, detectedNpcLabel: label };
  }, [manualNpc, interlocutorName, sceneContextText]);

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#2A1810]">
      {/* 1. Latar Belakang Kristal / Suasana Asli */}
      <CrystalBackdrop src={sceneBackground} />

      {/* 2. Top Bar & Panel Switcher Filter Prototype (Bisa di-Hide untuk Mode Final) */}
      <AnimatePresence>
        {showDebugControls && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="relative z-40 w-full flex flex-col"
          >
            {/* Top Bar: Header Konteks & Quick Controls */}
            <div className="flex items-center justify-between p-3 px-6 border-b-2 border-[#D4C3A3] bg-[#FAF6EE] shadow-sm">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    onBackToMainMenu();
                  }}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] font-black text-xs uppercase tracking-wider transition-transform active:scale-95 shadow-sm cursor-pointer"
                >
                  <ArrowLeft size={14} />
                  <span>Menu Utama</span>
                </button>

                <div className="h-6 w-0.5 bg-[#D4C3A3]" />

                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#3D2614] text-[#FAF6EE] text-[10px] font-black uppercase tracking-wider">
                    PRATINJAU VISUAL NOVEL
                  </span>
                  <span className="text-xs font-black text-[#5C3D28]">
                    {selectedCategory.toUpperCase()} · {charData.name} ({charData.faculty})
                  </span>
                </div>
              </div>

              {/* Right Controls: Hide UI, Auto, Skip, Full Skip Checkbox */}
              <div className="flex items-center gap-3.5">
                <label className="flex items-center gap-2 text-xs font-bold text-[#5C3D28] cursor-pointer hover:text-[#3D2614]">
                  <input
                    type="checkbox"
                    checked={isFastSkipChecked}
                    onChange={(e) => handleToggleFullSkip(e.target.checked)}
                    className="w-4 h-4 rounded border-[#8C6D53] accent-[#3D2614] cursor-pointer"
                  />
                  <span>Lewati Otomatis</span>
                </label>

                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setIsAutoPlay(!isAutoPlay);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border transition-colors cursor-pointer ${
                    isAutoPlay
                      ? 'bg-[#B45309] text-[#FAF6EE] border-[#D4AF37]'
                      : 'bg-[#FAF6EE] text-[#5C3D28] border-[#D4C3A3] hover:bg-[#F5EFE6]'
                  }`}
                >
                  {isAutoPlay ? <Pause size={13} /> : <Play size={13} />}
                  <span>Auto</span>
                </button>

                <button
                  onClick={handleSkipScene}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FAF6EE] hover:bg-[#F5EFE6] text-[#5C3D28] border-2 border-[#D4C3A3] font-black text-xs uppercase tracking-wider transition-transform active:scale-95 cursor-pointer shadow-xs"
                >
                  <SkipForward size={13} />
                  <span>Lewati [Esc]</span>
                </button>

                <button
                  onClick={() => {
                    soundManager.playSfx('click');
                    setShowDebugControls(false);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border border-[#8C6D53] font-black text-xs uppercase tracking-wider transition-transform active:scale-95 cursor-pointer shadow-sm"
                  title="Sembunyikan panel kontrol untuk melihat hasil final murni (Shortcut: H)"
                >
                  <EyeOff size={13} />
                  <span>Mode Final [H]</span>
                </button>
              </div>
            </div>

            {/* Panel Switcher Filter Prototype */}
            <div className="mx-6 mt-2 p-2.5 rounded-xl bg-[#FAF6EE]/95 border-2 border-[#D4C3A3] shadow-md flex flex-col gap-2 text-xs">
              {/* Baris 1: Karakter, Momen, dan Pilihan Adegan */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#5C3D28] uppercase text-[10px] tracking-wider">Karakter:</span>
                  <div className="flex gap-1.5">
                    {ALL_CHAR_IDS.map((cid) => {
                      const char = karakterJson.find((c) => c.id === cid);
                      const isSel = selectedCharId === cid;
                      return (
                        <button
                          key={cid}
                          onClick={() => {
                            soundManager.playSfx('click');
                            setSelectedCharId(cid);
                          }}
                          className={`px-2.5 py-1 rounded-md font-black text-[11px] transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs'
                              : 'bg-[#F5EFE6] text-[#5C3D28] hover:bg-[#EADBCE]'
                          }`}
                        >
                          {char?.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="h-5 w-px bg-[#D4C3A3]" />

                {/* Kategori Switcher */}
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#5C3D28] uppercase text-[10px] tracking-wider">Momen:</span>
                  {(['Prologue', 'Chapter_Transition', 'Ending_Universal', 'Ending_Epilogue'] as StoryCategory[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => {
                        soundManager.playSfx('click');
                        setSelectedCategory(cat);
                      }}
                      className={`px-2 py-0.5 rounded font-black text-[10px] transition-all cursor-pointer uppercase ${
                        selectedCategory === cat ? 'bg-[#8C6D53] text-[#FAF6EE]' : 'bg-[#F5EFE6] text-[#5C3D28] hover:bg-[#EADBCE]'
                      }`}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>

                <div className="h-5 w-px bg-[#D4C3A3]" />

                {/* Scene Selector Dropdown */}
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#5C3D28] uppercase text-[10px] tracking-wider">Pilih Adegan:</span>
                  <select
                    value={selectedStoryId}
                    onChange={(e) => {
                      soundManager.playSfx('click');
                      setSelectedStoryId(e.target.value);
                    }}
                    className="px-2 py-1 rounded bg-[#F5EFE6] border border-[#D4C3A3] text-[#3D2614] font-black text-[11px] outline-none cursor-pointer"
                  >
                    {availableStoryIds.map((sid) => (
                      <option key={sid} value={sid}>
                        {sid}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handleRestartScene}
                    title="Putar Ulang Adegan"
                    className="p-1 rounded bg-[#F5EFE6] hover:bg-[#EADBCE] text-[#5C3D28] border border-[#D4C3A3] cursor-pointer"
                  >
                    <RotateCcw size={13} />
                  </button>
                </div>
              </div>

              {/* Baris 2: Pengujian Ekspresi Karakter & Siluet NPC */}
              <div className="flex items-center justify-between pt-1.5 border-t border-[#D4C3A3]/60 text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-black text-[#5C3D28] uppercase text-[10px] tracking-wider">
                    Uji Ekspresi:
                  </span>
                  <div className="flex gap-1.5">
                    {(['AUTO', 'Biasa', 'Senang', 'Panik', 'Lelah', 'Fokus'] as const).map((expr) => {
                      const isSel = manualExpression === expr;
                      return (
                        <button
                          key={expr}
                          onClick={() => {
                            soundManager.playSfx('click');
                            setManualExpression(expr);
                          }}
                          className={`px-2 py-0.5 rounded font-black text-[10px] transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs'
                              : 'bg-[#F5EFE6] text-[#5C3D28] hover:bg-[#EADBCE]'
                          }`}
                        >
                          {expr === 'AUTO' ? `Auto (${currentLine?.Ekspresi_Sprite || 'Biasa'})` : expr}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Uji Siluet NPC */}
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-[#5C3D28] uppercase text-[10px] tracking-wider">Siluet NPC:</span>
                  <div className="flex gap-1">
                    {(['AUTO', 'mahasiswa', 'mahasiswi', 'dosenPria', 'dosenWanita'] as const).map((key) => {
                      const isSel = manualNpc === key;
                      const shortLabels = {
                        AUTO: `Auto (${detectedNpcLabel})`,
                        mahasiswa: 'Mhs',
                        mahasiswi: 'Mhswi',
                        dosenPria: 'Dosen (L)',
                        dosenWanita: 'Dosen (P)',
                      };
                      return (
                        <button
                          key={key}
                          onClick={() => {
                            soundManager.playSfx('click');
                            setManualNpc(key);
                          }}
                          className={`px-1.5 py-0.5 rounded font-black text-[10px] transition-all cursor-pointer ${
                            isSel ? 'bg-[#5C3D28] text-[#FAF6EE]' : 'bg-[#F5EFE6] text-[#5C3D28] hover:bg-[#EADBCE]'
                          }`}
                        >
                          {shortLabels[key]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Minimalist Bar Saat Mode Final (Controls Di-Hide) */}
      {!showDebugControls && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="absolute top-4 right-6 z-50 flex items-center gap-2.5 pointer-events-auto"
        >
          <button
            onClick={() => {
              soundManager.playSfx('click');
              setIsAutoPlay(!isAutoPlay);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border shadow-md cursor-pointer transition-all active:scale-95 ${
              isAutoPlay
                ? 'bg-[#B45309] text-[#FAF6EE] border-[#D4AF37]'
                : 'bg-[#FAF6EE]/95 text-[#5C3D28] border-[#D4C3A3] hover:bg-[#FAF6EE]'
            }`}
          >
            {isAutoPlay ? 'Auto ON' : 'Auto'}
          </button>

          <button
            onClick={handleSkipScene}
            className="px-3 py-1.5 rounded-lg bg-[#FAF6EE]/95 hover:bg-[#FAF6EE] text-[#5C3D28] border-2 border-[#D4C3A3] font-black text-xs uppercase tracking-wider shadow-md cursor-pointer transition-all active:scale-95"
          >
            Lewati [Esc]
          </button>

          <button
            onClick={() => {
              soundManager.playSfx('click');
              setShowDebugControls(true);
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border border-[#8C6D53] font-black text-xs uppercase tracking-wider shadow-md cursor-pointer transition-all active:scale-95"
            title="Tampilkan kembali kontrol prototype (Shortcut: H)"
          >
            <Eye size={13} />
            <span>Kontrol [H]</span>
          </button>
        </motion.div>
      )}

      {/* 3. Stage Karakter 16:9 (Z-10, Berdiri di Balik Meja Belajar) */}
      <div className={`absolute inset-0 pointer-events-none z-10 flex items-end pb-0 overflow-hidden ${
        isCenterStage ? 'justify-center' : 'justify-between px-14'
      }`}>
        {/* Karakter Protagonis (Diperbesar h-[1020px] & Dinaikkan agar Mengisi Whitespace Atas Secara Proporsional) */}
        <div className={`relative h-[1020px] flex items-end justify-center transition-all duration-500 ${
          isCenterStage ? 'w-[780px]' : 'w-[680px]'
        }`}>
          {!isNarrator && (
            <div className="relative w-full h-full flex items-end justify-center">
              <AnimatePresence mode="sync">
                <motion.img
                  key={`sprite-protagonist-${selectedCharId}-${effectiveExpression}`}
                  src={characterExpressionSrc}
                  alt={`${charData.name} - ${effectiveExpression}`}
                  initial={{ opacity: 0 }}
                  animate={{
                    opacity: 1,
                    filter: isSpeakerLeft ? 'brightness(1) contrast(1)' : 'brightness(0.55) contrast(0.92)',
                    scale: isSpeakerLeft ? 1.025 : 0.975,
                    y: isSpeakerLeft ? 0 : 14,
                  }}
                  exit={{ opacity: 0 }}
                  transition={SPRITE_TRANSITION}
                  className="absolute bottom-0 h-full w-auto object-contain origin-bottom drop-shadow-[0_16px_28px_rgba(20,10,5,0.65)] will-change-transform"
                />
              </AnimatePresence>

              {/* Badge Emosi Karakter */}
              {showDebugControls && (
                <motion.div
                  animate={{ opacity: isSpeakerLeft ? 1 : 0.7, y: isSpeakerLeft ? 0 : 6 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="absolute top-10 left-2 px-2.5 py-1 rounded-md bg-[#FAF6EE]/95 border-2 border-[#8C6D53] shadow-md pointer-events-auto"
                >
                  <span className="text-[10px] font-black text-[#5C3D28] uppercase tracking-wider">
                    {charData.name} · {effectiveExpression}
                  </span>
                </motion.div>
              )}
            </div>
          )}
        </div>

        {/* Karakter Sisi Kanan (Teman / Dosen / Siluet NPC) - Ditampilkan Hanya Jika Ada Lawan Bicara */}
        {!isCenterStage && !isNarrator && hasNpcInScene && (
          <div className="relative w-[680px] h-[1020px] flex items-end justify-center">
            <motion.div
              key={`sprite-right-npc-${interlocutorName}-${npcAssetSrc}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{
                opacity: 1,
                filter: isSpeakerRight ? 'brightness(1) contrast(1)' : 'brightness(0.55) contrast(0.92)',
                scale: isSpeakerRight ? 1.025 : 0.975,
                y: isSpeakerRight ? 0 : 14,
              }}
              exit={{ opacity: 0, x: 20 }}
              transition={SPRITE_TRANSITION}
              className="relative h-full w-full flex flex-col items-center justify-end overflow-hidden will-change-transform"
            >
              <img
                src={npcAssetSrc}
                alt={interlocutorName}
                className="absolute bottom-0 h-full w-auto object-contain origin-bottom drop-shadow-[0_16px_28px_rgba(20,10,5,0.65)] scale-x-[-1] will-change-transform"
              />

              {/* Badge Pembicara Lawan Bicara */}
              {showDebugControls && (
                <div className="absolute top-10 right-2 px-3 py-1 rounded-md bg-[#FAF6EE]/95 border-2 border-[#8C6D53] shadow-md pointer-events-auto text-right">
                  <span className="text-[10px] font-black text-[#3D2614] uppercase tracking-wider block">
                    {interlocutorName}
                  </span>
                  <span className="text-[9px] font-bold text-[#8C6D53]">
                    (Siluet NPC: {detectedNpcLabel})
                  </span>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </div>

      {/* 4. Permukaan Meja Belajar Akademik (Z-20, Full-Width Wooden Desk Surface Menutup Garis Pinggang) */}
      <div className="absolute inset-x-0 bottom-0 h-[180px] z-20 pointer-events-none bg-[#24140D] border-t-4 border-[#5C3D28] shadow-[0_-14px_32px_rgba(15,8,4,0.75)] flex flex-col justify-between">
        {/* Detail List & Bezel Kayu Meja */}
        <div className="w-full flex flex-col">
          <div className="h-2 w-full bg-[#3D2614] border-b border-[#180C07]" />
          <div className="h-1 w-full bg-[#5C3D28]/40" />
        </div>
        <div className="h-2 w-full bg-[#180C07]" />
      </div>

      {/* 5. Kotak Dialog Kertas Memo di Bagian Bawah (Z-30, Terletak di Atas Meja Belajar) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 w-full max-w-5xl px-4">
        <div
          onClick={handleNextDialogue}
          className="relative w-full rounded-2xl bg-[#FAF6EE] border-3 border-[#8C6D53] p-6 shadow-2xl cursor-pointer hover:border-[#3D2614] transition-all select-none"
        >
          {/* Badge Nama Pembicara (Stamp Pill) */}
          <div className="absolute -top-4.5 left-7 flex items-center gap-2">
            <div className="px-4 py-1.5 rounded-lg bg-[#3D2614] border-2 border-[#8C6D53] shadow-md flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
              <span className="text-sm font-black text-[#FAF6EE] tracking-wide uppercase">
                {currentLine?.Nama_Pembicara ?? 'Narator'}
              </span>
            </div>

            {currentLine?.Ekspresi_Sprite && currentLine.Ekspresi_Sprite !== 'Biasa' && (
              <span className="px-2.5 py-1 rounded-md bg-[#EADBCE] text-[#5C3D28] text-[10px] font-black uppercase tracking-wider border border-[#CBB59D]">
                {currentLine.Ekspresi_Sprite}
              </span>
            )}
          </div>

          {/* Isi Teks Percakapan (Typewriter Display) */}
          <div className="min-h-[76px] flex items-center pt-2">
            <p className="text-xl font-extrabold text-[#3D2614] leading-relaxed tracking-tight">
              {displayedText}
              {isTyping && <span className="inline-block w-2 h-5 bg-[#3D2614] ml-1 animate-pulse" />}
            </p>
          </div>

          {/* Footer Bar Dialog: Bersih, hanya petunjuk lanjut */}
          <div className="flex items-center justify-end pt-2 mt-1 text-xs">
            <span className="text-[11px] font-black text-[#8C6D53] animate-bounce">
              Klik / Spasi untuk Lanjut ▼
            </span>
          </div>
        </div>
      </div>

      {/* 6. Floating Notification Toast (Skip / Feedback) */}
      <AnimatePresence>
        {skipNotification && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-xl bg-[#3D2614] text-[#FAF6EE] border-2 border-[#D4AF37] shadow-xl text-xs font-black flex items-center gap-2.5"
          >
            <CheckCircle2 size={16} className="text-[#D4AF37]" />
            <span>{skipNotification}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
