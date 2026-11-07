import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Play, Sparkles, Check, ShieldAlert, Award, KeyRound, X, RotateCcw, Lock, Unlock, Maximize, Minimize } from 'lucide-react';
import { soundManager } from '../components/AudioPlayer';
import { CrystalBackdrop } from '../components/CrystalBackdrop';
import { getCharacterAsset } from '../data/assetMap';
import { EXPERT_CHARACTERS } from '../data/expertCharacters';
import karakterJson from '../data/karakter.json';
import type { CharacterData, CharacterId } from '../data/types';
import { decodeRun1BackupCode, getLockedCharacterForGroup, parseTrainingActivationCode, RECOMMENDED_GROUP_CHARACTERS, validateTrainingActivationCode } from '../engine/trainingCode';
import { toggleFullscreen, isFullscreenActive, addFullscreenChangeListener } from '../engine/fullscreen';
import { useGameStore } from '../store/useGameStore';

// Flat Stationery Accessories (School Utility & Student Notebook)
const Paperclip: React.FC<{ className?: string; color?: string }> = ({ className = '', color = '#8C6D53' }) => (
  <svg viewBox="0 0 20 42" fill="none" className={`w-3.5 h-8 select-none pointer-events-none drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)] ${className}`}>
    <path d="M10 3 C5 3 3 6 3 12 L3 32 C3 37 6 40 10.5 40 C15 40 17.5 37 17.5 32 L17.5 10 C17.5 7 15.5 5 12 5 C8.5 5 7 7 7 10 L7 28 C7 30 8 31 10 31 C12 31 13 30 13 28 L13 11" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

import { CHARACTER_THEMES } from '../data/characterBriefingData';

interface CharacterSelectScreenProps {
  onProceedToBriefing: (charId: CharacterId) => void;
  onBack: () => void;
}

export const CharacterSelectScreen: React.FC<CharacterSelectScreenProps> = ({
  onProceedToBriefing,
  onBack,
}) => {
  const [rosterTab, setRosterTab] = useState<'all' | 'regular' | 'expert'>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const activeTrainingSession = useGameStore((s) => s.activeTrainingSession);
  const trainingSessionState = useGameStore((s) => s.trainingSessionState);
  const trainingArchive = useGameStore((s) => s.trainingArchive);
  const groupCharacterLocks = useGameStore((s) => s.groupCharacterLocks);
  const setActiveTrainingSession = useGameStore((s) => s.setActiveTrainingSession);
  const lockGroupCharacter = useGameStore((s) => s.lockGroupCharacter);
  const unlockGroupCharacterByFacilitator = useGameStore((s) => s.unlockGroupCharacterByFacilitator);
  const restoreRun1Backup = useGameStore((s) => s.restoreRun1Backup);

  const [codeInput, setCodeInput] = useState(activeTrainingSession?.code ?? '');
  const [showRestoreModal, setShowRestoreModal] = useState(false);
  const [showConfirmLockModal, setShowConfirmLockModal] = useState(false);
  const [showInitialConfirmModal, setShowInitialConfirmModal] = useState(false);
  const [showFacilitatorModal, setShowFacilitatorModal] = useState(false);
  const [restoreInput, setRestoreInput] = useState('');
  const [restoreError, setRestoreError] = useState('');
  const [isFullscreen, setIsFullscreen] = useState(() => isFullscreenActive());

  useEffect(() => {
    return addFullscreenChangeListener((active) => setIsFullscreen(active));
  }, []);

  // 5-second hold state for facilitator emergency unlock
  const [holdProgress, setHoldProgress] = useState(0);
  const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const parsedSession = parseTrainingActivationCode(codeInput);
  const activeSession = parsedSession ?? activeTrainingSession;
  const validationResult = validateTrainingActivationCode(codeInput);
  const isOutOfRange = !parsedSession && codeInput.trim().length > 0 && validationResult.valid === false && validationResult.reason === 'OUT_OF_RANGE';
  const isAdminSession = Boolean(activeSession?.isAdmin);
  const isTrainingActive = !isAdminSession && Boolean(activeSession || trainingSessionState?.isActive);

  // Locked Character per Group detection
  const lockedCharId = activeSession && !isAdminSession
    ? getLockedCharacterForGroup(activeSession.groupCode, groupCharacterLocks, trainingArchive)
    : null;

  const regularRoster = (karakterJson as CharacterData[]).slice(0, 6);
  const characters = isTrainingActive
    ? regularRoster
    : rosterTab === 'regular'
    ? regularRoster
    : rosterTab === 'expert'
    ? EXPERT_CHARACTERS
    : [...regularRoster, ...EXPERT_CHARACTERS];

  // Auto-focus selected index if character is locked or recommended
  useEffect(() => {
    if (lockedCharId) {
      const idx = characters.findIndex((c) => c.id === lockedCharId);
      if (idx !== -1 && idx !== selectedIdx) {
        setSelectedIdx(idx);
      }
    } else if (activeSession && RECOMMENDED_GROUP_CHARACTERS[activeSession.groupCode]) {
      const recId = RECOMMENDED_GROUP_CHARACTERS[activeSession.groupCode];
      const idx = characters.findIndex((c) => c.id === recId);
      if (idx !== -1 && selectedIdx === 0 && characters[0]?.id !== recId) {
        setSelectedIdx(idx);
      }
    }
  }, [lockedCharId, activeSession?.groupCode, characters, selectedIdx]);

  useEffect(() => {
    return () => {
      if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    };
  }, []);

  const current = characters[selectedIdx] ?? characters[0];
  const currentAsset = getCharacterAsset(current.id);
  const currentTheme = CHARACTER_THEMES[current.id];

  const hasRun1Baseline = activeSession?.runNumber === 2 && !isAdminSession
    ? Boolean(trainingArchive?.[activeSession.groupCode])
    : true;

  const handleCodeChange = (val: string) => {
    setCodeInput(val);
    const parsed = parseTrainingActivationCode(val);
    if (parsed) {
      if (!activeTrainingSession || activeTrainingSession.code !== parsed.code) {
        soundManager.playSfx('success');
      }
      setActiveTrainingSession(parsed);
      // Auto-lock to mapped character if not yet locked
      const existing = getLockedCharacterForGroup(parsed.groupCode, groupCharacterLocks, trainingArchive);
      if (!parsed.isAdmin && !existing && RECOMMENDED_GROUP_CHARACTERS[parsed.groupCode]) {
        lockGroupCharacter(parsed.groupCode, RECOMMENDED_GROUP_CHARACTERS[parsed.groupCode]);
      }
    } else {
      setActiveTrainingSession(null);
    }
  };

  const handleLockCurrentCharacter = () => {
    if (activeSession && !isAdminSession) {
      lockGroupCharacter(activeSession.groupCode, current.id);
      soundManager.playSfx('success');
    }
  };

  const handleSelect = (idx: number) => {
    if (lockedCharId && characters[idx]?.id !== lockedCharId) {
      soundManager.playSfx('hover');
      return;
    }
    soundManager.playSfx('click');
    setSelectedIdx(idx);
  };

  const handleConfirm = () => {
    if (activeSession?.runNumber === 2 && !hasRun1Baseline) {
      soundManager.playSfx('click');
      setRestoreError('');
      setShowRestoreModal(true);
      return;
    }
    if (isTrainingActive && activeSession && !lockedCharId) {
      soundManager.playSfx('click');
      setShowConfirmLockModal(true);
      return;
    }
    soundManager.playSfx('click');
    setShowInitialConfirmModal(true);
  };

  const prewarmCharacterAssets = (charId: CharacterId) => {
    try {
      const asset = getCharacterAsset(charId);
      const urls = [asset.bg, asset.splash, asset.sprite].filter(Boolean);
      if (typeof navigator !== 'undefined' && navigator.serviceWorker?.controller) {
        navigator.serviceWorker.controller.postMessage({
          type: 'PREWARM_ASSETS',
          urls,
        });
      } else {
        urls.forEach((src) => {
          const img = new Image();
          img.src = src;
        });
      }
    } catch {
      // ignore
    }
  };

  const handleExecuteLockAndStart = () => {
    if (activeSession && !isAdminSession) {
      lockGroupCharacter(activeSession.groupCode, current.id);
    }
    soundManager.playSfx('success');
    setShowConfirmLockModal(false);
    prewarmCharacterAssets(current.id);
    onProceedToBriefing(current.id);
  };

  const handleApplyRestoreCode = () => {
    const decoded = decodeRun1BackupCode(restoreInput);
    if (!decoded) {
      setRestoreError('Kode hasil Run 1 tidak valid atau terpotong. Periksa kembali teks yang ditempel.');
      return;
    }
    const targetGroup = activeSession?.groupCode ?? decoded.groupCode;
    restoreRun1Backup({ ...decoded, groupCode: targetGroup });
    soundManager.playSfx('success');
    setShowRestoreModal(false);
    const chosenId = (decoded.characterId as CharacterId) ?? current.id;
    prewarmCharacterAssets(chosenId);
    onProceedToBriefing(chosenId);
  };

  // Facilitator 5s hold timer handlers
  const startHoldTimer = () => {
    if (!lockedCharId) return;
    setHoldProgress(0);
    const stepMs = 50;
    const totalMs = 5000;
    let elapsed = 0;
    if (holdIntervalRef.current) clearInterval(holdIntervalRef.current);
    holdIntervalRef.current = setInterval(() => {
      elapsed += stepMs;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      setHoldProgress(pct);
      if (elapsed >= totalMs) {
        if (holdIntervalRef.current) {
          clearInterval(holdIntervalRef.current);
          holdIntervalRef.current = null;
        }
        setHoldProgress(0);
        handleFacilitatorUnlock();
      }
    }, stepMs);
  };

  const cancelHoldTimer = () => {
    if (holdIntervalRef.current) {
      clearInterval(holdIntervalRef.current);
      holdIntervalRef.current = null;
    }
    setHoldProgress(0);
  };

  const handleFacilitatorUnlock = () => {
    if (activeSession) {
      unlockGroupCharacterByFacilitator(activeSession.groupCode);
    }
    soundManager.playSfx('success');
    setShowFacilitatorModal(false);
  };

  const lockedCharName = lockedCharId ? characters.find((c) => c.id === lockedCharId)?.name ?? lockedCharId : null;

  return (
    <div className="relative w-full h-full flex flex-col justify-between px-10 pt-5 pb-4 bg-[var(--color-paper-cream)] overflow-hidden select-none">
      <div className="absolute inset-0 pointer-events-none">
        <CrystalBackdrop src={currentAsset.bg} />
      </div>

      {/* Header Plaque */}
      <div className="relative z-30 flex items-center justify-between pb-2 shrink-0">
        <div className="relative group">
          <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />
          <div className="flex items-center gap-5 px-5 py-3 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs">
            <button
              onClick={() => { soundManager.playSfx('click'); onBack(); }}
              className="px-4 h-10 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-xs font-black flex items-center gap-2 cursor-pointer transition-all flat-sheen"
            >
              <ArrowLeft size={16} />
              <span>KEMBALI KE MENU</span>
            </button>
            <div className="h-6 w-0.5 bg-[#D4C3A3]" />
            <div>
              <h2 className="text-xl font-black text-[#3D2614] tracking-wide">PILIH KARAKTER MAHASISWA</h2>
              <span className="text-xs text-[#7A583A] font-bold tracking-wider">
                {lockedCharId
                  ? `Sesi Pelatihan Kelompok ${activeSession?.groupCode} · Karakter Terkunci: ${lockedCharName}`
                  : 'Fase Persiapan Semester · Tentukan Profil & Ambisi Akademik'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Header Cluster: Training Session Activation Box + Fullscreen Toggle */}
        <div className="flex items-center gap-3">
          {/* Training Session Activation Box */}
          <div className="relative">
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10" />
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#FAF6EE] border-2 border-[#D4C3A3] shadow-xs">
              <div className="flex items-center gap-1.5 text-[#5C3D28]">
                <KeyRound size={15} />
                <span className="text-[11px] font-black tracking-wider uppercase">KODE SESI:</span>
              </div>
              <input
                type="text"
                value={codeInput}
                onChange={(e) => handleCodeChange(e.target.value)}
                disabled={Boolean(lockedCharId)}
                maxLength={12}
                placeholder="JI-01-1"
                className="w-28 px-2.5 py-1 rounded-lg bg-[#F5EFE6] border border-[#CBB59D] text-xs font-black text-[#3D2614] uppercase tracking-wider outline-none focus:border-[#3D2614] text-center disabled:opacity-75"
              />
              {isOutOfRange && (
                <span className="px-2 py-1 rounded-lg text-[10px] font-black text-[#991B1B] bg-[#FEE2E2] border border-[#FECACA]">
                  Batas: 01 s.d. 12
                </span>
              )}
              {activeSession && (
                <div className="flex items-center gap-2">
                  <div
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase border flex items-center gap-1.5 ${
                      lockedCharId ? 'bg-[#DCFCE7] text-[#166534] border-[#86EFAC]' : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                    }`}
                  >
                    {lockedCharId ? <Lock size={12} className="shrink-0" /> : <Check size={12} className="shrink-0" />}
                    <span>
                      {isAdminSession ? 'ADMIN PELATIHAN' : `KEL. ${activeSession.groupCode}`} &middot; RUN #{activeSession.runNumber}
                      {lockedCharId ? ` (${lockedCharName})` : ''}
                    </span>
                  </div>

                  {lockedCharId ? (
                    <button
                      type="button"
                      onMouseDown={startHoldTimer}
                      onMouseUp={cancelHoldTimer}
                      onMouseLeave={cancelHoldTimer}
                      onTouchStart={startHoldTimer}
                      onTouchEnd={cancelHoldTimer}
                      onClick={() => {
                        soundManager.playSfx('click');
                        setShowFacilitatorModal(true);
                      }}
                      title="Klik untuk dialog atau tahan 5 detik untuk membuka langsung"
                      className="relative overflow-hidden px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase border flex items-center gap-1.5 cursor-pointer select-none bg-[#FEE2E2] hover:bg-[#FECACA] text-[#991B1B] border-[#FECACA] transition-colors"
                    >
                      {holdProgress > 0 && (
                        <div
                          className="absolute inset-y-0 left-0 bg-[#EF4444] opacity-35 transition-all duration-75 pointer-events-none"
                          style={{ width: `${holdProgress}%` }}
                        />
                      )}
                      <Unlock size={12} className="relative z-10 shrink-0 text-[#B91C1C]" />
                      <span className="relative z-10">
                        {holdProgress > 0 ? `TAHAN... ${Math.round(holdProgress)}%` : 'LEPAS KUNCI'}
                      </span>
                    </button>
                  ) : isAdminSession ? null : (
                    <button
                      type="button"
                      onClick={handleLockCurrentCharacter}
                      title={`Kunci pilihan karakter untuk Kelompok ${activeSession.groupCode}`}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase border flex items-center gap-1.5 cursor-pointer bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#166534] border-[#86EFAC] transition-colors flat-sheen"
                    >
                      <Lock size={12} className="shrink-0 text-[#166534]" />
                      <span>KUNCI KE {current.name.toUpperCase()}</span>
                    </button>
                  )}

                  {activeSession.runNumber === 2 && !isAdminSession && !hasRun1Baseline && (
                    <button
                      type="button"
                      onClick={() => { soundManager.playSfx('click'); setRestoreError(''); setShowRestoreModal(true); }}
                      className="px-2.5 py-1 rounded-lg bg-[#3D2614] text-[#FAF6EE] text-[10px] font-black uppercase tracking-wider cursor-pointer hover:bg-[#5C3D28]"
                    >
                      Pulihkan Run 1
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Quick Fullscreen Button in Character Select Header */}
          <div className="relative group">
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#D4C3A3] rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform" />
            <button
              type="button"
              onClick={async () => {
                soundManager.playSfx('click');
                await toggleFullscreen();
              }}
              className="h-[46px] px-3.5 rounded-2xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#D4C3A3] hover:border-[#8C6D53] text-xs font-black text-[#5C3D24] flex items-center gap-1.5 cursor-pointer shadow-xs transition-all flat-sheen"
              title={isFullscreen ? 'Keluar Layar Penuh' : 'Masuk Layar Penuh'}
            >
              {isFullscreen ? <Minimize size={16} className="text-[#B45309]" /> : <Maximize size={16} className="text-[#B45309]" />}
              <span className="text-[11px] uppercase tracking-wider">{isFullscreen ? 'Keluar Penuh' : 'Layar Penuh'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 flex-1 flex gap-8 items-stretch min-h-0 mt-3 mb-1">
        {/* Kolom Kiri: Roster Mahasiswa */}
        <div className="w-[660px] shrink-0 flex flex-col justify-start pt-1 min-h-0">
          <div className="flex items-center gap-2 mb-2 px-1 shrink-0">
            {!isTrainingActive && (
              <>
                <button
                  type="button"
                  onClick={() => { if (rosterTab !== 'all') { soundManager.playSfx('click'); setRosterTab('all'); setSelectedIdx(0); } }}
                  className={`px-3 py-1 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer ${rosterTab === 'all' ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs' : 'bg-[#FAF6EE] text-[#7A583A] hover:bg-[#EADBCE] border border-[#CBB59D]'}`}
                >
                  SEMUA ({characters.length})
                </button>
                <button
                  type="button"
                  onClick={() => { if (rosterTab !== 'regular') { soundManager.playSfx('click'); setRosterTab('regular'); setSelectedIdx(0); } }}
                  className={`px-3 py-1 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer ${rosterTab === 'regular' ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs' : 'bg-[#FAF6EE] text-[#7A583A] hover:bg-[#EADBCE] border border-[#CBB59D]'}`}
                >
                  REGULER (6)
                </button>
                <button
                  type="button"
                  onClick={() => { if (rosterTab !== 'expert') { soundManager.playSfx('click'); setRosterTab('expert'); setSelectedIdx(0); } }}
                  className={`px-3 py-1 rounded-xl text-xs font-black tracking-wider transition-all cursor-pointer flex items-center gap-1.5 ${rosterTab === 'expert' ? 'bg-[#3D2614] text-[#FAF6EE] shadow-xs' : 'bg-[#FAF6EE] text-[#7A583A] hover:bg-[#EADBCE] border border-[#CBB59D]'}`}
                >
                  <span>MAHIR (6)</span>
                </button>
              </>
            )}
            {isTrainingActive && (
              <span className="text-xs font-black tracking-wider text-[#3D2614] px-2 py-0.5 bg-[#FAF6EE] border border-[#D4C3A3] rounded-lg">
                {lockedCharId ? `KARAKTER TERKUNCI KELOMPOK ${activeSession?.groupCode}` : `PILIHAN 6 KARAKTER REGULER (KELOMPOK ${activeSession?.groupCode})`}
              </span>
            )}
            <div className="h-0.5 flex-1 bg-[#D4C3A3]/60 rounded-full" />
          </div>

          <div className="flex-1 overflow-y-auto pr-2 pb-6 pt-7 max-h-[860px]">
            <div className="grid grid-cols-3 gap-x-4 gap-y-7">
              {characters.map((c, i) => {
                const isSelected = i === selectedIdx;
                const asset = getCharacterAsset(c.id);
                const theme = CHARACTER_THEMES[c.id];
                const isCardLocked = Boolean(lockedCharId && c.id !== lockedCharId);
                const isGroupChoice = Boolean(lockedCharId && c.id === lockedCharId);
                const isRecommended = Boolean(!lockedCharId && activeSession && RECOMMENDED_GROUP_CHARACTERS[activeSession.groupCode] === c.id);

                return (
                  <div
                    key={c.id}
                    onMouseEnter={() => { if (!isSelected && !isCardLocked) soundManager.playSfx('hover'); }}
                    onClick={() => handleSelect(i)}
                    className={`relative group select-none transition-all duration-200 ${
                      isCardLocked
                        ? 'opacity-35 grayscale-[60%] cursor-not-allowed z-10'
                        : isSelected
                        ? '-translate-y-3 z-30 cursor-pointer'
                        : 'hover:-translate-y-2 opacity-90 hover:opacity-100 z-10 hover:z-20 cursor-pointer'
                    }`}
                  >
                    <div
                      className={`absolute inset-0 rounded-2xl -z-10 transition-all duration-200 ${
                        isSelected
                          ? 'translate-x-2.5 translate-y-2.5 shadow-md'
                          : 'bg-[#D4C3A3] translate-x-1 translate-y-1 group-hover:translate-x-1.5 group-hover:translate-y-1.5 group-hover:bg-[#CBB59D]'
                      }`}
                      style={isSelected ? { backgroundColor: theme.primary } : undefined}
                    />
                    {isSelected && <Paperclip className="absolute -top-5 left-3 z-40" color={theme.primary} />}
                    <div
                      className={`relative h-[280px] w-full rounded-2xl flex flex-col justify-between transition-all duration-200 ${
                        isSelected ? 'border-[3px] bg-white shadow-xl' : 'border-2 border-[#D4C3A3] bg-[#F5EFE6] hover:border-[#8C6D53] hover:shadow-md'
                      }`}
                      style={isSelected ? { borderColor: theme.primary } : undefined}
                    >
                      <div className={`absolute inset-x-0 top-0 bottom-[62px] rounded-t-[13px] overflow-hidden transition-colors ${isSelected ? 'bg-white' : theme.photoBg}`} />
                      <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-end pointer-events-none">
                        {isCardLocked ? (
                          <span className="text-[#7F1D1D] bg-[#FEE2E2] border border-[#FECACA] px-2 py-0.5 text-xs font-black tracking-wider uppercase rounded flex items-center gap-1">
                            <Lock size={11} />
                            <span>TERKUNCI</span>
                          </span>
                        ) : isGroupChoice ? (
                          <span className="text-white px-2 py-0.5 text-xs font-black tracking-widest uppercase rounded shadow-xs flex items-center gap-1" style={{ backgroundColor: theme.primary }}>
                            <Lock size={11} />
                            <span>KUNCI TIM</span>
                          </span>
                        ) : isRecommended ? (
                          <span className="text-[#92400E] bg-[#FEF3C7] border border-[#FDE68A] px-2 py-0.5 text-xs font-black tracking-wider uppercase rounded flex items-center gap-1">
                            <span>★</span>
                            <span>SARAN KEL.{activeSession?.groupCode}</span>
                          </span>
                        ) : isSelected ? (
                          <span className="text-white px-2 py-0.5 text-xs font-black tracking-widest uppercase rounded rotate-[-2deg] shadow-xs flex items-center gap-1 border border-white/60" style={{ backgroundColor: theme.primary }}>
                            {c.isComingSoon ? <Lock size={12} /> : <span>★</span>}
                            <span>{c.isComingSoon ? 'TERKUNCI' : 'TERPILIH'}</span>
                          </span>
                        ) : (
                          <span className={`text-xs font-black px-2 py-0.5 rounded border flex items-center gap-1 ${c.isComingSoon ? 'border-[#FACC15] bg-[#FEF08A] text-[#854D0E]' : `border-[#CBB59D]/60 ${theme.badgeBg} ${theme.badgeText}`}`}>
                            {c.isComingSoon && <Lock size={11} />}
                            <span>{c.mbti}</span>
                          </span>
                        )}
                      </div>

                      <div className="absolute inset-x-0 -top-5 bottom-[58px] flex items-start justify-center pointer-events-none z-25 overflow-visible">
                        <img
                          src={asset.sprite}
                          alt={c.name}
                          decoding="async"
                          className={`h-[248px] w-auto max-w-none object-contain pointer-events-none transition-transform duration-200 ${
                            isSelected ? 'scale-108 -translate-y-1.5 drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)]' : 'group-hover:scale-105 group-hover:-translate-y-1 drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)]'
                          }`}
                        />
                      </div>
                      <div className="flex-1" />
                      <div
                        className={`relative z-30 px-3.5 py-2.5 rounded-b-[13px] border-t transition-all ${
                          isSelected ? 'bg-[#2B1810] border-t-2' : 'bg-[#FAF6EE] group-hover:bg-[#F5EFE6] border-[#D4C3A3]'
                        }`}
                        style={isSelected ? { borderTopColor: theme.primary } : undefined}
                      >
                        <div className="flex items-center justify-between">
                          <h4 className={`text-base font-black truncate ${isSelected ? 'text-[#FAF6EE]' : 'text-[#3D2614]'}`}>{c.name}</h4>
                          <span className={`text-xs font-black px-2 py-0.5 rounded ${isSelected ? 'bg-white/20 text-white' : 'bg-[#EADBCE] text-[#5C3D28]'}`}>{c.totalSks} SKS</span>
                        </div>
                        <p className={`text-xs font-bold truncate mt-0.5 ${isSelected ? 'text-[#D4C3A3]' : 'text-[#7A583A]'}`}>{c.major}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Showcase + Trait Dossier + Podium Dock */}
        <div className="relative flex-1 flex flex-col justify-end h-full min-h-0">
          <div className="absolute inset-y-0 left-0 right-[390px] bottom-2 flex items-center justify-center pointer-events-none z-10">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.id}
                src={currentAsset.splash}
                alt={current.name}
                decoding="async"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="h-[880px] max-h-[95%] w-auto aspect-square object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)]"
              />
            </AnimatePresence>
          </div>

          <div className="absolute top-1 right-0 w-[390px] z-20 flex flex-col justify-start select-none">
            <div className="relative group/panel">
              <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl -z-10 transition-colors duration-200" style={{ backgroundColor: currentTheme.primary }} />
              <div className="w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-4 shadow-xl">
                <Paperclip className="absolute -top-3.5 right-6 z-30" color={currentTheme.primary} />
                <div className="border-b border-[#D4C3A3] pb-2 mb-2.5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-black text-[#8C6D53] tracking-widest uppercase">BERKAS TRAIT MAHASISWA</span>
                  </div>
                  <h3 className="text-xl font-black text-[#3D2614] tracking-tight leading-tight flex items-center gap-1.5">
                    <Sparkles size={18} style={{ color: currentTheme.primary }} className="shrink-0" />
                    <span className="truncate">{current.traitName}</span>
                  </h3>
                </div>

                <div className="space-y-2.5 text-xs leading-relaxed">
                  {[
                    { title: 'TRAIT POSITIF MAHASISWA', icon: Check, desc: current.positiveTrait, bg: 'bg-[#F0FDF4]', border: 'border-[#86EFAC]', titleCol: 'text-[#166534]', textCol: 'text-[#14532D]' },
                    { title: 'TRAIT NEGATIF / HAMBATAN', icon: ShieldAlert, desc: current.negativeTrait, bg: 'bg-[#FEF2F2]', border: 'border-[#FECACA]', titleCol: 'text-[#991B1B]', textCol: 'text-[#7F1D1D]' },
                    { title: 'SYARAT TUGAS AKHIR', icon: Award, desc: current.finalProjectSpawn, bg: 'bg-[#FFFBEB]', border: 'border-[#FDE68A]', titleCol: 'text-[#92400E]', textCol: 'text-[#78350F]' },
                  ].map((t) => (
                    <div key={t.title} className={`p-2.5 ${t.bg} border ${t.border} rounded-xl`}>
                      <div className={`flex items-center gap-1.5 ${t.titleCol} font-black text-xs uppercase tracking-wider mb-0.5`}><t.icon size={14} className="shrink-0" /><span>{t.title}</span></div>
                      <p className={`${t.textCol} font-bold text-sm leading-snug`}>{t.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Integrated Podium Dock */}
          <div className="relative z-20 w-full mb-1 group select-none">
            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 bg-[#CBB59D] rounded-2xl -z-10" />
            <div className="w-full h-[142px] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl flex items-stretch overflow-hidden shadow-md">
              <div className="flex-1 flex flex-col justify-center px-7 py-2 min-w-0 border-r border-[#D4C3A3] relative">
                <div className="absolute left-2.5 top-0 bottom-0 flex flex-col justify-around py-3">
                  {[1, 2, 3].map((k) => (
                    <div key={k} className="w-2 h-2 rounded-full bg-[#1A0F0A] border border-[#CBB59D]/80 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)]" />
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div key={current.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>
                    <div className="flex items-center gap-3">
                      <h3 className="text-3xl font-black text-[#3D2614] tracking-tight">{current.name}</h3>
                      <span className="text-sm font-black text-white px-2.5 py-0.5 rounded shadow-xs" style={{ backgroundColor: currentTheme.primary }}>{current.mbti}</span>
                      <span className="text-sm font-black text-[#5C3D28] px-2.5 py-0.5 rounded bg-[#EADBCE] border border-[#CBB59D]">{current.totalSks} SKS Total</span>
                    </div>
                    <p className="text-sm font-bold tracking-wide mt-1" style={{ color: currentTheme.primary }}>{current.faculty} &mdash; {current.major}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="w-[390px] shrink-0 flex flex-col justify-center px-6 py-2 border-r border-[#D4C3A3] bg-[#F5EFE6]/50">
                <div className="space-y-1.5">
                  {[
                    { label: 'ENERGI', icon: '⚡', val: current.initialEnergy, bar: 'bg-[#1D4ED8]', text: 'text-[#1D4ED8]' },
                    { label: 'JOY', icon: '★', val: current.initialJoy, bar: 'bg-[#D97706]', text: 'text-[#D97706]' },
                    { label: 'STRES', icon: '⚠', val: current.initialStress, bar: 'bg-[#B91C1C]', text: 'text-[#B91C1C]' },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center gap-2 text-sm font-black">
                      <span className={`w-20 flex items-center gap-1 ${stat.text}`}><span>{stat.icon}</span><span>{stat.label}</span></span>
                      <div className="flex-1 h-4 bg-[#EADBCE] rounded-full overflow-hidden border border-[#D4C3A3]">
                        <div className={`h-full ${stat.bar} rounded-full transition-all duration-300`} style={{ width: `${(stat.val / 10) * 100}%` }} />
                      </div>
                      <span className="w-12 text-right text-[#3D2614] font-black text-sm">{stat.val}/10</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              {current.isComingSoon || (lockedCharId && current.id !== lockedCharId) ? (
                <div className="relative shrink-0 min-w-[290px] h-full bg-[#EADBCE] border-l-4 border-l-[#CBB59D] flex flex-col items-center justify-center gap-1 px-6 font-black text-[#7A583A] select-none opacity-90">
                  <div className="flex items-center gap-2 text-base font-black tracking-wide text-[#3D2614]">
                    <Lock size={16} className="text-[#8C6D53]" />
                    <span>{lockedCharId ? 'TERKUNCI (SESI PELATIHAN)' : 'TERKUNCI (SEGERA HADIR)'}</span>
                  </div>
                  <span className="text-xs font-bold text-[#8C6D53] tracking-widest uppercase text-center">
                    {lockedCharId ? `Kel. ${activeSession?.groupCode} memakai ${lockedCharName}` : 'Karakter Dalam Riset'}
                  </span>
                  {lockedCharId && (
                    <button type="button" onClick={() => { soundManager.playSfx('click'); setShowFacilitatorModal(true); }} className="text-xs font-black text-[#B91C1C] hover:text-[#7F1D1D] underline tracking-wider cursor-pointer mt-0.5">
                      Buka Kunci (Akses Fasilitator)
                    </button>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirm}
                  className="relative shrink-0 min-w-[290px] h-full bg-[#3D2614] hover:bg-[#4F321B] border-l-4 flex flex-col items-center justify-center gap-1.5 px-6 font-black text-[#FAF6EE] cursor-pointer transition-all flat-sheen group/btn"
                  style={{ borderLeftColor: currentTheme.primary }}
                >
                  <div className="flex items-center gap-2.5 text-lg font-black tracking-wide">
                    <span>
                      {activeSession
                        ? lockedCharId
                          ? `ORIENTASI RUN #${activeSession.runNumber} (${current.name})`
                          : `KUNCI & ORIENTASI #${activeSession.runNumber} (${current.name})`
                        : 'PILIH & LIHAT BERKAS'}
                    </span>
                    <Play size={20} fill="currentColor" style={{ color: currentTheme.primary }} className="group-hover/btn:translate-x-0.5 transition-transform" />
                  </div>
                  <span className="text-xs font-bold text-[#D4C3A3] tracking-widest uppercase">
                    {activeSession
                      ? lockedCharId
                        ? `Sesi Pelatihan Aktif · Kel. ${activeSession.groupCode}`
                        : `Kunci Karakter untuk Kel. ${activeSession.groupCode}`
                      : 'Orientasi & Rencana Semester'}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal Konfirmasi Memilih Karakter (Nama, Jurusan, SKS) */}
      <AnimatePresence>
        {showInitialConfirmModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A]/80 p-6">
            <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 8 }} className="w-[620px] max-w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-7 shadow-2xl space-y-5">
              <div className="flex items-start justify-between border-b-2 border-[#EADBCE] pb-3.5">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-white px-3 py-1 rounded" style={{ backgroundColor: currentTheme.primary }}>
                    KONFIRMASI MAHASISWA &middot; {current.faculty}
                  </span>
                  <h3 className="text-2xl font-black text-[#3D2614] mt-2 tracking-tight">Pilih {current.name} untuk Semester Ini?</h3>
                </div>
              </div>
              <div className="flex items-center gap-5 p-4 rounded-2xl bg-[#F5EFE6] border-2 border-[#CBB59D]">
                <div className="w-20 h-20 rounded-xl bg-white border border-[#D4C3A3] overflow-hidden flex items-center justify-center shrink-0 shadow-xs">
                  <img src={currentAsset.sprite} alt={current.name} className="h-full w-auto object-contain" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl font-black text-[#3D2614] truncate">{current.name}</span>
                    <span className="text-xs font-black px-2.5 py-0.5 rounded bg-white text-[#5C3D28] border border-[#D4C3A3]">{current.mbti}</span>
                  </div>
                  <p className="text-sm font-bold text-[#7A583A] truncate mt-0.5">{current.faculty} &mdash; {current.major}</p>
                  <p className="text-sm font-black text-[#3D2614] mt-1">Beban Akademik: <span style={{ color: currentTheme.primary }}>{current.totalSks} SKS Total</span></p>
                </div>
              </div>
              <p className="text-sm font-semibold text-[#5C3D28] leading-relaxed">
                Sebelum memulai perkuliahan, kamu akan diarahkan ke <strong className="text-[#3D2614]">Lembar Orientasi Akademik</strong> untuk mempelajari panduan kemampuan khusus, jadwal kuliah, dan alur tugas semester secara menyeluruh.
              </p>
              <div className="flex items-center justify-end gap-3.5 pt-3.5 border-t border-[#EADBCE]">
                <button type="button" onClick={() => setShowInitialConfirmModal(false)} className="px-5 py-3 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] text-sm font-black cursor-pointer">
                  Pilih Mahasiswa Lain
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowInitialConfirmModal(false);
                    soundManager.playSfx('success');
                    prewarmCharacterAssets(current.id);
                    onProceedToBriefing(current.id);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-sm font-black flex items-center gap-2.5 cursor-pointer flat-sheen"
                >
                  <span>Buka Berkas Orientasi Mahasiswa</span>
                  <Play size={16} fill="currentColor" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Konfirmasi Penguncian Karakter (2-Step Confirmation) */}
      <AnimatePresence>
        {showConfirmLockModal && activeSession && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A]/80 p-6">
            <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 8 }} className="w-[520px] max-w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between border-b-2 border-[#EADBCE] pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded border border-[#FDE68A]">KELOMPOK {activeSession.groupCode} &middot; KONFIRMASI KUNCI KARAKTER</span>
                  <h3 className="text-lg font-black text-[#3D2614] mt-1">Kunci Pilihan: {current.name}?</h3>
                </div>
              </div>
              <p className="text-xs font-semibold text-[#5C3D28] leading-relaxed">
                Karakter <strong className="text-[#3D2614]">{current.name} ({current.major})</strong> akan <strong className="text-[#3D2614]">dikunci sepanjang pelatihan (Run 1 &amp; Run 2)</strong> agar perbandingan refleksi MAPS-15 valid. Kelompokmu <strong className="text-[#B91C1C]">tidak dapat mengganti karakter lagi</strong>.
              </p>
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EADBCE]">
                <button type="button" onClick={() => setShowConfirmLockModal(false)} className="px-4 py-2.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] text-xs font-black cursor-pointer">Batal &amp; Diskusi Lagi</button>
                <button type="button" onClick={handleExecuteLockAndStart} className="px-5 py-2.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] text-xs font-black flex items-center gap-2 cursor-pointer flat-sheen">
                  <Lock size={14} /><span>Ya, Kunci Karakter &amp; Lanjut</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Akses Darurat Fasilitator Pelatihan */}
      <AnimatePresence>
        {showFacilitatorModal && activeSession && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A]/85 p-6">
            <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 8 }} className="w-[500px] max-w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between border-b-2 border-[#EADBCE] pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#DC2626] bg-[#FEE2E2] px-2.5 py-0.5 rounded border border-[#FECACA]">AKSES DARURAT FASILITATOR PELATIHAN</span>
                  <h3 className="text-lg font-black text-[#3D2614] mt-1">Buka Kunci Karakter Kelompok {activeSession.groupCode}?</h3>
                </div>
              </div>
              <p className="text-xs font-semibold text-[#5C3D28] leading-relaxed">Kelompok {activeSession.groupCode} saat ini terkunci pada karakter <strong className="text-[#3D2614]">{lockedCharName ?? 'Terpilih'}</strong>. Tindakan ini akan mereset kunci karakter agar kelompok dapat memilih ulang.</p>
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#EADBCE]">
                <button type="button" onClick={() => setShowFacilitatorModal(false)} className="px-4 py-2.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] text-xs font-black cursor-pointer">Batal</button>
                <button type="button" onClick={handleFacilitatorUnlock} className="px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-black flex items-center gap-2 cursor-pointer">
                  <Unlock size={14} /><span>Lepaskan Kunci Karakter</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Pemulihan Baseline Run 1 */}
      <AnimatePresence>
        {showRestoreModal && activeSession && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F0A]/80 p-6">
            <motion.div initial={{ scale: 0.96, y: 8 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 8 }} className="w-[620px] max-w-full bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-2xl p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between border-b-2 border-[#EADBCE] pb-3">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#B45309] bg-[#FEF3C7] px-2.5 py-0.5 rounded border border-[#FDE68A]">KELOMPOK {activeSession.groupCode} &middot; PERSIAPAN RUN #2</span>
                  <h3 className="text-lg font-black text-[#3D2614] mt-1">Data Baseline Run 1 Belum Ditemukan di Perangkat Ini</h3>
                </div>
                <button type="button" onClick={() => setShowRestoreModal(false)} className="p-1.5 rounded-lg bg-[#EADBCE] hover:bg-[#D4C3A3] text-[#3D2614] cursor-pointer"><X size={16} /></button>
              </div>
              <p className="text-xs font-semibold text-[#5C3D28] leading-relaxed">Jika kelompokmu sempat berganti laptop atau riwayat browser terhapus, tempelkan <strong className="text-[#3D2614]">Kode Hasil Run 1</strong> (awalan <code className="bg-[#EADBCE] px-1 rounded">JI-R1|...</code>) di bawah ini agar perbandingan otomatis Run 2 aktif.</p>
              <div className="space-y-1.5">
                <label className="block text-[11px] font-black uppercase tracking-wider text-[#3D2614]">Tempel Kode Hasil Run 1:</label>
                <textarea value={restoreInput} onChange={(e) => { setRestoreInput(e.target.value); setRestoreError(''); }} rows={3} placeholder="JI-R1|K:03|G:3.12|..." className="w-full p-3 rounded-xl bg-[#F5EFE6] border-2 border-[#CBB59D] text-xs font-bold text-[#3D2614] outline-none focus:border-[#3D2614] resize-none select-text" />
                {restoreError && <p className="text-xs font-bold text-[#B91C1C]">{restoreError}</p>}
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#EADBCE] gap-3">
                <button type="button" onClick={() => { soundManager.playSfx('click'); setShowRestoreModal(false); prewarmCharacterAssets(current.id); onProceedToBriefing(current.id); }} className="px-4 py-2.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#3D2614] text-xs font-black tracking-wider cursor-pointer transition-colors">Lanjut Run 2 Tanpa Baseline</button>
                <button type="button" onClick={handleApplyRestoreCode} className="flat-sheen px-5 py-2.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D28] text-[#FAF6EE] border border-[#8C6D53] text-xs font-black tracking-wider flex items-center gap-2 cursor-pointer transition-colors">
                  <RotateCcw size={14} /><span>PULIHKAN &amp; MULAI RUN #2</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
