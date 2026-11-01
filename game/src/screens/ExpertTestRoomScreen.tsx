// game/src/screens/ExpertTestRoomScreen.tsx - PG-12 Expert Character Test Room & Sandbox Laboratory
// Adheres strictly to School Utility & Student Notebook design rules (No blur, no gradients, flat solid paper)
import React, { useState, useEffect, useMemo } from 'react'
import {
  ArrowLeft, Play, RotateCcw, Zap, Flame, AlertTriangle, Sparkles, Cpu, Ruler, FlaskConical, Scale, Pin, FileText,
} from 'lucide-react'
import { soundManager } from '../components/AudioPlayer'
import { CrystalBackdrop } from '../components/CrystalBackdrop'
import { EXPERT_CHARACTERS } from '../data/expertCharacters'
import { PHASES, TOTAL_CYCLES } from '../data/constants'
import type { ActiveRunState, CharacterId, CourseName, Phase, TaskId, TechniqueId } from '../data/types'
import { clampStat, getChapter, calcMentalBurden } from '../engine/formula'
import { useGameStore } from '../store/useGameStore'
import { CriticalConditionNoticeModal } from '../components/CriticalConditionNoticeModal'
import { LecturerAssistanceModal } from '../components/LecturerAssistanceModal'
import { SudokuDebugModal } from '../components/SudokuDebugModal'
import { PiaReagentModal } from '../components/PiaReagentModal'
import { CourtModal } from '../components/CourtModal'
import type { ReagentType } from '../engine/expertMechanics'

export interface ExpertTestRoomScreenProps {
  onBack?: () => void
  onPlayRun?: () => void
  onReturnToMainMenu?: () => void
  onLaunchGameplay?: (charId?: CharacterId) => void
  run?: ActiveRunState
}

const EXPERT_IDS: CharacterId[] = ['CHR-07', 'CHR-08', 'CHR-09', 'CHR-10', 'CHR-11', 'CHR-12']

const CHARACTER_THEMES: Record<CharacterId, { primary: string; badgeBg: string; badgeText: string; title: string; faculty: string }> = {
  'CHR-01': { primary: '#0284C7', badgeBg: 'bg-[#E0F2FE]', badgeText: 'text-[#0369A1]', title: 'Raden', faculty: 'Fisip' },
  'CHR-02': { primary: '#DB2777', badgeBg: 'bg-[#FCE7F3]', badgeText: 'text-[#9D174D]', title: 'Nirmala', faculty: 'FIB' },
  'CHR-03': { primary: '#7C3AED', badgeBg: 'bg-[#EDE9FE]', badgeText: 'text-[#5B21B6]', title: 'Celyn', faculty: 'FSRD' },
  'CHR-04': { primary: '#D97706', badgeBg: 'bg-[#FEF3C7]', badgeText: 'text-[#92400E]', title: 'Fabian', faculty: 'FEB' },
  'CHR-05': { primary: '#16A34A', badgeBg: 'bg-[#DCFCE7]', badgeText: 'text-[#15803D]', title: 'Divan', faculty: 'FPsi' },
  'CHR-06': { primary: '#4F46E5', badgeBg: 'bg-[#EEF2FF]', badgeText: 'text-[#3730A3]', title: 'Sheva', faculty: 'Fasilkom' },
  'CHR-07': { primary: '#C26724', badgeBg: 'bg-[#FFEDD5]', badgeText: 'text-[#9A3412]', title: 'Bhumi', faculty: 'FPsi / S1 Psikologi' },
  'CHR-08': { primary: '#E11D48', badgeBg: 'bg-[#FFE4E6]', badgeText: 'text-[#9F1239]', title: 'Mahika', faculty: 'FK / S1 Kedokteran' },
  'CHR-09': { primary: '#881337', badgeBg: 'bg-[#FEE2E2]', badgeText: 'text-[#7F1D1D]', title: 'Rendra', faculty: 'FH / S1 Ilmu Hukum' },
  'CHR-10': { primary: '#06B6D4', badgeBg: 'bg-[#CFFAFE]', badgeText: 'text-[#0E7490]', title: 'Rasheed', faculty: 'FTI / S1 Robotika & AI' },
  'CHR-11': { primary: '#2563EB', badgeBg: 'bg-[#DBEAFE]', badgeText: 'text-[#1E40AF]', title: 'Nindya', faculty: 'FTSP / S1 Arsitektur' },
  'CHR-12': { primary: '#9333EA', badgeBg: 'bg-[#F3E8FF]', badgeText: 'text-[#6B21A8]', title: 'Pia', faculty: 'FMIPA / S1 Kimia Murni' },
}

export const ExpertTestRoomScreen: React.FC<ExpertTestRoomScreenProps> = ({
  onBack, onPlayRun, onReturnToMainMenu, onLaunchGameplay, run: runProp,
}) => {
  const storeRun = useGameStore((s) => s.currentRun)
  const initRun = useGameStore((s) => s.initRun)
  const debugSetExpertState = useGameStore((s) => s.debugSetExpertState)
  const drawPhaseHand = useGameStore((s) => s.drawPhaseHand)
  const currentRun = runProp ?? storeRun ?? useGameStore.getState().currentRun

  const [activeCharId, setActiveCharId] = useState<CharacterId>(() => {
    if (currentRun?.characterId && EXPERT_IDS.includes(currentRun.characterId)) return currentRun.characterId
    return 'CHR-07'
  })

  // Ensure an active run is initialized for the active expert character
  useEffect(() => {
    if (!currentRun || currentRun.characterId !== activeCharId) initRun(activeCharId)
  }, [activeCharId, currentRun, initRun])

  const run = currentRun
  const charMeta = EXPERT_CHARACTERS.find((c) => c.id === activeCharId) ?? EXPERT_CHARACTERS[0]

  const handleSelectChar = (id: CharacterId) => {
    soundManager.playCue('select')
    setActiveCharId(id)
    initRun(id)
  }

  const handleResetCharacter = () => {
    soundManager.playCue('cancel')
    initRun(activeCharId)
  }

  const handleBackAction = () => {
    soundManager.playCue('cancel')
    onBack?.()
    onReturnToMainMenu?.()
  }

  const handlePlayRunAction = () => {
    soundManager.playCue('start')
    debugSetExpertState({ gameState: 'STATE_ACTION_SELECT', decisionStartedAt: Date.now() })
    onPlayRun?.()
    onLaunchGameplay?.(activeCharId)
  }

  // --- Vitality & Time Mutators ---
  const handleStatChange = (stat: 'energy' | 'joy' | 'stress', delta: number) => {
    if (!run) return; soundManager.playSfx('click')
    const nextVal = stat === 'stress' ? Math.max(0, run.stats.stress + delta) : clampStat(run.stats[stat] + delta)
    debugSetExpertState({ stats: { ...run.stats, [stat]: nextVal } })
  }

  const handleReserveChange = (delta: number) => {
    if (!run) return; soundManager.playSfx('click')
    debugSetExpertState({ energyReserve: Math.max(0, (run.energyReserve ?? 0) + delta) })
  }

  const handleCycleChange = (delta: number) => {
    if (!run) return; soundManager.playSfx('click')
    debugSetExpertState({ cycle: Math.max(1, Math.min(TOTAL_CYCLES, run.cycle + delta)) })
  }

  const handlePhaseChange = (phase: Phase) => {
    if (!run) return; soundManager.playCue('select')
    debugSetExpertState({ phase })
  }

  // Course understanding adjustment
  const courses = useMemo(() => (run ? (Object.keys(run.courseUnderstanding) as CourseName[]) : []), [run])
  const [selectedCourse, setSelectedCourse] = useState<CourseName>(courses[0] ?? '')

  useEffect(() => {
    if (courses.length > 0 && (!selectedCourse || !courses.includes(selectedCourse))) setSelectedCourse(courses[0])
  }, [courses, selectedCourse])

  const handleUnderstandingChange = (delta: number) => {
    if (!run || !selectedCourse) return; soundManager.playSfx('click')
    const maxCap = run.characterId === 'CHR-09' ? 200 : 120
    const current = run.courseUnderstanding[selectedCourse] ?? 0
    const nextVal = Math.max(0, Math.min(maxCap, current + delta))
    debugSetExpertState({ courseUnderstanding: { ...run.courseUnderstanding, [selectedCourse]: nextVal } })
  }

  // Task manipulator
  const [selectedTaskIdx, setSelectedTaskIdx] = useState(0)
  const activeTasks = run?.activeTasks ?? []
  const selectedTask = activeTasks[selectedTaskIdx] ?? activeTasks[0] ?? null

  const handleTaskProgressDelta = (deltaPercent: number) => {
    if (!run || !selectedTask) return; soundManager.playSfx('click')
    const updated = run.activeTasks.map((t) => {
      if (t.id !== selectedTask.id) return t
      const added = Math.round((t.targetProgress * deltaPercent) / 100)
      const nextProg = Math.max(0, Math.min(t.targetProgress, t.progress + added))
      return { ...t, progress: nextProg, status: (nextProg >= t.targetProgress ? 'COMPLETED' : 'ACTIVE') as any }
    })
    debugSetExpertState({ activeTasks: updated })
  }

  const handleSetExactTaskProgress = (percent: number) => {
    if (!run || !selectedTask) return; soundManager.playSfx('click')
    const updated = run.activeTasks.map((t) => {
      if (t.id !== selectedTask.id) return t
      const exact = Math.round((t.targetProgress * percent) / 100)
      return { ...t, progress: exact, status: (percent >= 100 ? 'COMPLETED' : 'ACTIVE') as any }
    })
    debugSetExpertState({ activeTasks: updated })
  }

  const handleToggleTaskPin = (taskId: TaskId) => {
    if (!run) return; soundManager.playSfx('click')
    const pins = run.pinnedTaskIds ?? []
    if (pins.includes(taskId)) {
      debugSetExpertState({ pinnedTaskIds: pins.filter((id) => id !== taskId) })
    } else {
      const maxSlots = run.characterId === 'CHR-10' ? 2 : 3
      debugSetExpertState({ pinnedTaskIds: pins.length >= maxSlots ? [pins[1], taskId] : [...pins, taskId] })
    }
  }

  // --- Character Specific Handlers ---
  const handleBhumiAdaptGacha = () => { soundManager.playCue('action'); useGameStore.getState().activateAdapt(); }
  const handleToggleOverwhelmed = () => {
    if (!run) return; soundManager.playCue('warning')
    const next = !run.isOverwhelmed
    debugSetExpertState({
      isOverwhelmed: next, overwhelmedCyclesLeft: next ? 2 : 0,
      burdenStacks: next ? 0 : run.burdenStacks, energyReserve: next ? 0 : run.energyReserve,
    })
  }

  const handleMahikaAddCritical = () => {
    if (!run) return; soundManager.playSfx('click')
    const nextVal = Math.min(5, (run.criticalStacks ?? 0) + 1)
    if (nextVal >= 5) useGameStore.getState().triggerCodeBlue()
    else debugSetExpertState({ criticalStacks: nextVal })
  }
  const handleMahikaCodeBlue = () => { soundManager.playCue('warning'); useGameStore.getState().triggerCodeBlue(); }
  const handleMahikaForceRevivalCard = () => {
    if (!run) return; soundManager.playSfx('stamp_high')
    debugSetExpertState({ hand: run.hand.includes('TEK_37') ? run.hand : [...run.hand, 'TEK_37' as TechniqueId] })
  }

  const handleRendraAddDevil = () => {
    if (!run) return; soundManager.playSfx('click')
    debugSetExpertState({ devilStacks: (run.devilStacks ?? 0) + 5 })
  }
  const handleRendraTheCourtModal = () => {
    soundManager.playCue('open')
    debugSetExpertState({ modalQueue: [...(run?.modalQueue ?? []).filter((m) => m !== 'COURT'), 'COURT'] })
  }
  const handleRendraToggleCarpeDiem = () => {
    if (!run) return; soundManager.playSfx('success')
    debugSetExpertState({ carpeDiemCyclesLeft: (run.carpeDiemCyclesLeft ?? 0) > 0 ? 0 : 1, judgementCyclesLeft: 0 })
  }
  const handleRendraToggleJudgement = () => {
    if (!run) return; soundManager.playSfx('penalty')
    debugSetExpertState({ judgementCyclesLeft: (run.judgementCyclesLeft ?? 0) > 0 ? 0 : 1, carpeDiemCyclesLeft: 0 })
  }

  const handleRasheedAiTick = () => { soundManager.playCue('action'); useGameStore.getState().tickRasheedAiTurn(); }
  const handleRasheedDriftRisk = (delta: number) => {
    if (!run) return; soundManager.playSfx('click')
    debugSetExpertState({ aiDriftRisk: Math.max(0, Math.min(100, (run.aiDriftRisk ?? 0) + delta)) })
  }
  const handleRasheedForceCrash = () => {
    soundManager.playCue('warning')
    debugSetExpertState({
      isAiCatastrophicCrash: true, isSudokuDebugOpen: true,
      modalQueue: [...(run?.modalQueue ?? []).filter((m) => m !== 'SUDOKU_DEBUG'), 'SUDOKU_DEBUG'],
    })
  }

  const handleNindyaToggleScaleLock = () => {
    if (!run) return; soundManager.playSfx('click')
    debugSetExpertState({ scaleLockActive: !run.scaleLockActive })
  }
  const handleNindyaOpenAssistance = () => {
    if (!run || !selectedTask) return; soundManager.playCue('open')
    const updated = run.activeTasks.map((t) => (t.id === selectedTask.id ? { ...t, progress: Math.floor(t.targetProgress * 0.75) } : t))
    debugSetExpertState({
      activeTasks: updated, selectedTaskId: selectedTask.id,
      modalQueue: [...(run.modalQueue ?? []).filter((m) => m !== 'LECTURER_ASSISTANCE'), 'LECTURER_ASSISTANCE'],
    })
  }
  const handleNindyaStudioCharrette = () => { soundManager.playCue('warning'); useGameStore.getState().applyStudioCharrette(); }

  const handlePiaOpenReagentModal = () => {
    soundManager.playCue('open')
    debugSetExpertState({ modalQueue: [...(run?.modalQueue ?? []).filter((m) => m !== 'PIA_REAGENT'), 'PIA_REAGENT'] })
  }
  const handlePiaQuickSynthesize = (r1: ReagentType, r2: ReagentType, r3: ReagentType) => {
    soundManager.playSfx('success')
    useGameStore.getState().synthesizePiaReaction([r1, r2, r3])
  }

  if (!run) return null
  const currentBurden = calcMentalBurden(run.activeTasks, run.pinnedTaskIds ?? [])

  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#1A0F0A] text-[#3D2614] font-sans">
      <CrystalBackdrop src="/assets/bg/tabletop_game.webp" />

      {/* FIXED 16:9 CONTAINER CONTENT */}
      <div className="relative z-10 w-full h-full p-4 flex flex-col justify-between">
        {/* TOP BAR: Title, Active Status, Action Buttons */}
        <div className="flex items-center justify-between bg-[#FAF6EE] border-2 border-[#3D2614] rounded-2xl px-4 py-2.5 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#EADBCE] border-2 border-[#8C6D53] flex items-center justify-center text-[#5C3D28] font-black">
              <FlaskConical size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest bg-[#3D2614] text-[#FAF6EE] px-2 py-0.5 rounded">[PG-12] RUANG RISET</span>
                <span className="text-xs font-bold text-[#7A583A]">Kamar Uji Coba Manual 6 Karakter Mahir (Hard Mode)</span>
              </div>
              <h1 className="text-base font-black text-[#3D2614] tracking-tight leading-none mt-0.5">
                LAB UJI COBA · {charMeta.name.toUpperCase()} ({charMeta.id})
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={handleResetCharacter} className="px-3.5 py-1.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border-2 border-[#8C6D53] text-xs font-black text-[#5C3D24] flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 flat-sheen">
              <RotateCcw size={13} /> Reset
            </button>
            <button type="button" onClick={handleBackAction} className="px-3.5 py-1.5 rounded-xl bg-[#EADBCE] hover:bg-[#D4C3A3] border-2 border-[#8C6D53] text-xs font-black text-[#3D2614] flex items-center gap-1.5 cursor-pointer transition-transform active:scale-95 flat-sheen">
              <ArrowLeft size={13} /> Menu Utama
            </button>
            <button type="button" onClick={handlePlayRunAction} className="px-5 py-1.5 rounded-xl bg-[#B45309] hover:bg-[#92400E] border-2 border-[#D4AF37] text-xs font-black text-[#FAF6EE] uppercase tracking-wider flex items-center gap-1.5 cursor-pointer shadow-sm transition-transform active:scale-95 flat-sheen">
              <Play size={13} fill="currentColor" /> Mainkan Run Ini
            </button>
          </div>
        </div>

        {/* CHARACTER SELECTOR TABS RIBBON */}
        <div className="grid grid-cols-6 gap-2 my-2">
          {EXPERT_CHARACTERS.map((char) => {
            const isSelected = char.id === activeCharId
            const t = CHARACTER_THEMES[char.id]
            return (
              <button
                key={char.id}
                type="button"
                onClick={() => handleSelectChar(char.id)}
                className={`p-1.5 rounded-xl border-2 transition-all flex items-center gap-2 text-left cursor-pointer flat-sheen ${
                  isSelected ? 'bg-[#FAF6EE] border-[#3D2614] shadow-md ring-2 ring-[#B45309]' : 'bg-[#FAF6EE]/80 border-[#D4C3A3] hover:bg-[#FAF6EE] opacity-85'
                }`}
              >
                <div className="w-8 h-8 rounded-lg border-2 flex items-center justify-center font-black text-xs shrink-0" style={{ borderColor: t.primary, backgroundColor: `${t.primary}18`, color: t.primary }}>
                  {char.id.replace('CHR-', '')}
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-black uppercase tracking-wider" style={{ color: t.primary }}>{char.name}</div>
                  <div className="text-[9px] font-bold text-[#7A583A] truncate">{char.major}</div>
                </div>
              </button>
            )
          })}
        </div>

        {/* 3-COLUMN MAIN WORKSPACE */}
        <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
          {/* COLUMN 1: Character Dossier, Vitality, Time, Understanding, & Conditions (Width: 4 cols) */}
          <div className="col-span-4 bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-3.5 flex flex-col justify-between shadow-md overflow-hidden">
            <div className="border-b border-[#D4C3A3] pb-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#EADBCE] text-[#3D2614] border border-[#CBB59D]">{charMeta.mbti} · {charMeta.totalSks} SKS</span>
                <span className="text-[10px] font-black text-[#5C3D24]">Beban Mental: {currentBurden} pt</span>
              </div>
              <h2 className="text-lg font-black text-[#3D2614] mt-0.5">{charMeta.name} — {charMeta.traitName}</h2>
              <p className="text-[11px] font-semibold text-[#5C3D24] leading-tight line-clamp-2 mt-0.5">{charMeta.description}</p>
            </div>

            {/* Vitality Steppers */}
            <div className="space-y-1.5 py-1.5 border-b border-[#D4C3A3]">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#7A583A] block">Manipulasi Vitalitas & Cadangan</span>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="p-1.5 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] text-center">
                  <span className="text-[9px] font-bold text-[#5170FF] uppercase block">Energi</span>
                  <div className="text-sm font-black text-[#3D2614]">{run.stats.energy}{run.energyReserve ? ` (+${run.energyReserve})` : ''}</div>
                  <div className="flex justify-center gap-1 mt-1">
                    <button type="button" onClick={() => handleStatChange('energy', -1)} className="w-5 h-5 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] font-black text-xs cursor-pointer">-</button>
                    <button type="button" onClick={() => handleStatChange('energy', 1)} className="w-5 h-5 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] font-black text-xs cursor-pointer">+</button>
                    <button type="button" onClick={() => handleReserveChange(2)} className="px-1 h-5 rounded bg-[#5170FF]/20 text-[#5170FF] font-black text-[9px] cursor-pointer" title="Tambah 2 Reserve">+2R</button>
                  </div>
                </div>
                <div className="p-1.5 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] text-center">
                  <span className="text-[9px] font-bold text-[#B45309] uppercase block">Joy</span>
                  <div className="text-sm font-black text-[#3D2614]">{run.stats.joy}</div>
                  <div className="flex justify-center gap-1 mt-1">
                    <button type="button" onClick={() => handleStatChange('joy', -1)} className="w-5 h-5 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] font-black text-xs cursor-pointer">-</button>
                    <button type="button" onClick={() => handleStatChange('joy', 1)} className="w-5 h-5 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] font-black text-xs cursor-pointer">+</button>
                  </div>
                </div>
                <div className="p-1.5 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] text-center">
                  <span className="text-[9px] font-bold text-[#FF3600] uppercase block">Stres</span>
                  <div className="text-sm font-black text-[#FF3600]">{run.stats.stress}</div>
                  <div className="flex justify-center gap-1 mt-1">
                    <button type="button" onClick={() => handleStatChange('stress', -1)} className="w-5 h-5 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] font-black text-xs cursor-pointer">-</button>
                    <button type="button" onClick={() => handleStatChange('stress', 1)} className="w-5 h-5 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] font-black text-xs cursor-pointer">+</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Time & Cycle Controls */}
            <div className="space-y-1 py-1.5 border-b border-[#D4C3A3]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#7A583A]">Cycle & Babak (Hari Ke-{run.cycle} · Ch. {getChapter(run.cycle)})</span>
                <div className="flex items-center gap-1">
                  <button type="button" onClick={() => handleCycleChange(-1)} className="w-5 h-5 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">-</button>
                  <span className="text-xs font-black text-[#3D2614] px-1">{run.cycle}</span>
                  <button type="button" onClick={() => handleCycleChange(1)} className="w-5 h-5 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">+</button>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-1 mt-1">
                {PHASES.map((ph) => (
                  <button key={ph} type="button" onClick={() => handlePhaseChange(ph)} className={`py-1 rounded-lg text-[10px] font-black uppercase cursor-pointer ${run.phase === ph ? 'bg-[#3D2614] text-[#FAF6EE]' : 'bg-[#EADBCE] text-[#5C3D28] hover:bg-[#D4C3A3]'}`}>{ph}</button>
                ))}
              </div>
            </div>

            {/* Course Understanding Adjuster */}
            <div className="space-y-1 py-1.5 border-b border-[#D4C3A3]">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#7A583A] block">Pemahaman ({activeCharId === 'CHR-09' ? 'Cap 200 pt' : 'Cap 120 pt'})</span>
              <div className="flex items-center gap-1.5">
                <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)} className="flex-1 bg-[#F5EFE6] border border-[#D4C3A3] rounded-lg px-2 py-1 text-[11px] font-bold text-[#3D2614] outline-none truncate">
                  {courses.map((c) => (<option key={c} value={c}>{c}</option>))}
                </select>
                <span className="text-xs font-black text-[#B45309] w-12 text-center">{run.courseUnderstanding[selectedCourse] ?? 0} pt</span>
                <button type="button" onClick={() => handleUnderstandingChange(-15)} className="px-2 py-1 rounded bg-[#EADBCE] font-black text-xs cursor-pointer">-15</button>
                <button type="button" onClick={() => handleUnderstandingChange(15)} className="px-2 py-1 rounded bg-[#EADBCE] font-black text-xs cursor-pointer">+15</button>
              </div>
            </div>

            {/* Active Condition Badges */}
            <div className="pt-1.5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#7A583A]">Kondisi Aktif ({run.activeConditions.length})</span>
                <span className="text-[9px] text-[#7A583A]">{run.activeConditions.length === 0 ? 'Normal' : `${run.activeConditions.length} Efek`}</span>
              </div>
              <div className="flex flex-wrap gap-1 max-h-12 overflow-y-auto">
                {run.activeConditions.length === 0 ? (
                  <span className="text-[9px] text-[#7A583A] italic">Tidak ada kondisi aktif.</span>
                ) : (
                  run.activeConditions.map((cond) => (
                    <span key={cond.key} className="px-1.5 py-0.5 rounded bg-[#F5EFE6] border border-[#8C6D53] text-[9px] font-bold text-[#3D2614] flex items-center gap-1 shadow-xs" title={cond.name}>
                      <span className="truncate max-w-[120px]">{cond.name}</span>
                      <span className="text-[8px] font-black text-[#B45309]">({cond.durationTurns}b)</span>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* COLUMN 2: Character Mechanics Laboratory & Modal Injections (Width: 4 cols) */}
          <div className="col-span-4 bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-3.5 flex flex-col justify-between shadow-md">
            <div>
              <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-2 mb-2.5">
                <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#B45309]" /> Laboratorium Mekanik Khusus
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#EADBCE] text-[#5C3D24]">{activeCharId}</span>
              </div>

              {/* CHR-07 Bhumi Panel */}
              {activeCharId === 'CHR-07' && (
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3]">
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span>Stack Burden: {run.burdenStacks ?? 0}</span>
                      <span>Peluang Overwhelmed: {((run.burdenStacks ?? 0) * 0.75).toFixed(1)}%</span>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => debugSetExpertState({ burdenStacks: (run.burdenStacks ?? 0) + 5 })} className="flex-1 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">+5 Burden</button>
                      <button type="button" onClick={() => debugSetExpertState({ burdenStacks: (run.burdenStacks ?? 0) + 20 })} className="flex-1 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">+20 Burden</button>
                      <button type="button" onClick={() => debugSetExpertState({ burdenStacks: 0 })} className="px-2 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">Reset</button>
                    </div>
                  </div>
                  <button type="button" onClick={handleBhumiAdaptGacha} className="w-full py-2 rounded-xl bg-[#C26724] hover:bg-[#9A3412] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs flat-sheen">
                    <Zap size={14} /> Gacha Adapt Mandiri (TEK_36)
                  </button>
                  <button type="button" onClick={handleToggleOverwhelmed} className={`w-full py-1.5 rounded-xl border-2 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer flat-sheen ${run.isOverwhelmed ? 'bg-purple-900 border-purple-950 text-white' : 'bg-purple-100 border-purple-400 text-purple-900'}`}>
                    <AlertTriangle size={14} /> {run.isOverwhelmed ? 'Matikan Overwhelmed' : 'Paksa Status Overwhelmed'}
                  </button>
                  <button type="button" onClick={() => useGameStore.getState().openCriticalNotice('OVERWHELMED')} className="w-full py-1.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F5EFE6] border border-[#8C6D53] text-xs font-bold text-[#5C3D24] cursor-pointer">
                    Buka Notifikasi Modal Overwhelmed
                  </button>
                </div>
              )}

              {/* CHR-08 Mahika Panel */}
              {activeCharId === 'CHR-08' && (
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3]">
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span>Stack Critical: {run.criticalStacks ?? 0} / 5</span>
                      <span className="text-rose-700 font-black">{run.isCodeBlue ? 'CODE BLUE AKTIF' : 'Normal'}</span>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={handleMahikaAddCritical} className="flex-1 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">+1 Critical Stack</button>
                      <button type="button" onClick={() => debugSetExpertState({ criticalStacks: 0, isCodeBlue: false })} className="px-3 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">Reset</button>
                    </div>
                  </div>
                  <button type="button" onClick={handleMahikaCodeBlue} className="w-full py-2 rounded-xl bg-rose-700 hover:bg-rose-800 text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs flat-sheen">
                    <Flame size={14} /> Paksa Pemicu Darurat Code Blue
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={handleMahikaForceRevivalCard} className="py-1.5 rounded-xl bg-[#FAF6EE] border border-[#8C6D53] text-xs font-bold text-[#5C3D24] cursor-pointer">Tarik Kartu TEK_37</button>
                    <button type="button" onClick={() => useGameStore.getState().activateRevival()} className="py-1.5 rounded-xl bg-[#EADBCE] border border-[#8C6D53] text-xs font-black text-[#3D2614] cursor-pointer">Eksekusi Revival</button>
                  </div>
                  <div className="p-1.5 rounded-xl bg-rose-50 border border-rose-200 text-[10px] font-bold text-rose-800 text-center">
                    Aturan 85% Kumpul Nekat: <span className="underline font-black">TERKUNCI / DILARANG</span>
                  </div>
                </div>
              )}

              {/* CHR-09 Rendra Panel */}
              {activeCharId === 'CHR-09' && (
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] flex items-center justify-between text-xs font-bold">
                    <span>Stack Devil: {run.devilStacks ?? 0}</span>
                    <button type="button" onClick={handleRendraAddDevil} className="px-3 py-1 rounded bg-[#EADBCE] font-black cursor-pointer">+5 Devil Stacks</button>
                  </div>
                  <button type="button" onClick={handleRendraTheCourtModal} className="w-full py-2 rounded-xl bg-[#881337] hover:bg-[#6B0F2B] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs flat-sheen">
                    <Scale size={14} /> Buka Sidang Mahkamah Malam (The Court)
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={handleRendraToggleCarpeDiem} className={`py-1.5 rounded-xl border text-xs font-black cursor-pointer ${(run.carpeDiemCyclesLeft ?? 0) > 0 ? 'bg-emerald-800 text-white border-emerald-950' : 'bg-emerald-50 text-emerald-800 border-emerald-300'}`}>Toggle Carpe Diem</button>
                    <button type="button" onClick={handleRendraToggleJudgement} className={`py-1.5 rounded-xl border text-xs font-black cursor-pointer ${(run.judgementCyclesLeft ?? 0) > 0 ? 'bg-rose-800 text-white border-rose-950' : 'bg-rose-50 text-rose-800 border-rose-300'}`}>Toggle Judgement</button>
                  </div>
                  <button type="button" onClick={() => useGameStore.getState().applyJokerHandDisguise()} className="w-full py-1.5 rounded-xl bg-[#FAF6EE] border border-[#8C6D53] text-xs font-bold text-[#5C3D24] cursor-pointer">
                    Acak Penyamaran Kartu Joker (TEK_38 Bluff)
                  </button>
                </div>
              )}

              {/* CHR-10 Rasheed Panel */}
              {activeCharId === 'CHR-10' && (
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3]">
                    <div className="flex justify-between items-center text-xs font-bold mb-1">
                      <span>Resiko Drift AI: {run.aiDriftRisk ?? 0}%</span>
                      <span className={run.isAiCatastrophicCrash ? 'text-rose-700 font-black' : 'text-[#0284C7]'}>{run.isAiCatastrophicCrash ? 'CRASH' : 'ONLINE'}</span>
                    </div>
                    <div className="flex gap-1.5">
                      <button type="button" onClick={() => handleRasheedDriftRisk(15)} className="flex-1 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">+15% Drift</button>
                      <button type="button" onClick={() => handleRasheedDriftRisk(-15)} className="flex-1 py-1 rounded bg-[#EADBCE] text-xs font-black cursor-pointer">-15% Drift</button>
                    </div>
                  </div>
                  <button type="button" onClick={handleRasheedAiTick} className="w-full py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs flat-sheen">
                    <Cpu size={14} /> Langkah Progres AI (+8 s.d. +15)
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button type="button" onClick={handleRasheedForceCrash} className="py-1.5 rounded-xl bg-rose-100 border border-rose-300 text-xs font-black text-rose-800 cursor-pointer">Paksa Crash AI</button>
                    <button type="button" onClick={() => useGameStore.getState().openSudokuDebug()} className="py-1.5 rounded-xl bg-[#FAF6EE] border border-[#8C6D53] text-xs font-bold text-[#5C3D24] cursor-pointer">Buka Sudoku 6×6</button>
                  </div>
                </div>
              )}

              {/* CHR-11 Nindya Panel */}
              {activeCharId === 'CHR-11' && (
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] flex items-center justify-between text-xs font-bold">
                    <span>Scale Lock (4 Tugas Kecil):</span>
                    <button type="button" onClick={handleNindyaToggleScaleLock} className={`px-3 py-1 rounded text-xs font-black cursor-pointer ${run.scaleLockActive ? 'bg-amber-800 text-white' : 'bg-emerald-800 text-white'}`}>
                      {run.scaleLockActive ? 'TERKUNCI' : 'BEBAS'}
                    </button>
                  </div>
                  <button type="button" onClick={handleNindyaOpenAssistance} className="w-full py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs flat-sheen">
                    <Ruler size={14} /> Ajukan Asistensi Dosen (Set 75%)
                  </button>
                  <button type="button" onClick={handleNindyaStudioCharrette} className="w-full py-1.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-black text-amber-900 cursor-pointer">
                    Paksa Karantina Studio Charrette (0 Energi)
                  </button>
                </div>
              )}

              {/* CHR-12 Pia Panel */}
              {activeCharId === 'CHR-12' && (
                <div className="space-y-2">
                  <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3]">
                    <span className="text-[10px] font-bold text-[#7A583A] block">Reaksi Aktif Chapter {getChapter(run.cycle)}</span>
                    <span className="text-xs font-black text-[#9333EA] truncate block">{run.piaActiveReaction ?? 'Belum Ada Reaksi'}</span>
                  </div>
                  <button type="button" onClick={handlePiaOpenReagentModal} className="w-full py-2 rounded-xl bg-[#9333EA] hover:bg-[#7E22CE] text-[#FAF6EE] text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-xs flat-sheen">
                    <FlaskConical size={14} /> Buka Sintesis Reagen Kimia
                  </button>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-bold">
                    <button type="button" onClick={() => handlePiaQuickSynthesize('H+', 'H+', 'H+')} className="p-1 rounded-lg bg-[#FAF6EE] border border-[#8C6D53] hover:bg-[#EADBCE] cursor-pointer">Piranha [H3]</button>
                    <button type="button" onClick={() => handlePiaQuickSynthesize('OH-', 'OH-', 'OH-')} className="p-1 rounded-lg bg-[#FAF6EE] border border-[#8C6D53] hover:bg-[#EADBCE] cursor-pointer">PBS [OH3]</button>
                    <button type="button" onClick={() => handlePiaQuickSynthesize('Cat', 'Cat', 'Cat')} className="p-1 rounded-lg bg-[#FAF6EE] border border-[#8C6D53] hover:bg-[#EADBCE] cursor-pointer">Ziegler [Cat3]</button>
                    <button type="button" onClick={() => handlePiaQuickSynthesize('H+', 'OH-', 'Cat')} className="p-1 rounded-lg bg-[#FAF6EE] border border-[#8C6D53] hover:bg-[#EADBCE] cursor-pointer">Le Chatelier</button>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Draw / Reset Hand Button */}
            <div className="border-t border-[#D4C3A3] pt-2 flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-[#7A583A]">Draw / Reset Tangan</span>
              <button type="button" onClick={() => { soundManager.playCue('draw'); drawPhaseHand(); }} className="px-3.5 py-1 rounded-xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] text-xs font-black cursor-pointer flat-sheen">
                Kocok & Draw Tangan
              </button>
            </div>
          </div>

          {/* COLUMN 3: Task Manipulator, Pinned Docket, & Hand Fan Inspector (Width: 4 cols) */}
          <div className="col-span-4 bg-[#FAF6EE] border-2 border-[#8C6D53] rounded-2xl p-3.5 flex flex-col justify-between shadow-md overflow-hidden">
            {/* Task Manipulator Section */}
            <div>
              <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-1.5 mb-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5">
                  <FileText size={14} className="text-[#B45309]" /> Pengatur Tugas ({activeTasks.length} Tugas)
                </span>
                <span className="text-[10px] font-black text-[#5C3D28]">Pinned: {(run.pinnedTaskIds ?? []).length}/{activeCharId === 'CHR-10' ? 2 : 3}</span>
              </div>

              {selectedTask ? (
                <div className="p-2 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] space-y-1.5">
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-black text-[#3D2614] truncate">{selectedTask.name}</div>
                      <div className="text-[10px] text-[#7A583A]">{selectedTask.course} · Skala {selectedTask.scale}</div>
                    </div>
                    <button type="button" onClick={() => handleToggleTaskPin(selectedTask.id)} className={`p-1.5 rounded-lg border text-[10px] font-black cursor-pointer ${(run.pinnedTaskIds ?? []).includes(selectedTask.id) ? 'bg-[#B45309] text-white border-[#8C6D53]' : 'bg-[#EADBCE] text-[#3D2614] border-[#CBB59D]'}`}>
                      <Pin size={12} />
                    </button>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-[#5C3D24]">
                    <span>Progres: {selectedTask.progress} / {selectedTask.targetProgress}</span>
                    <span>{Math.round((selectedTask.progress / selectedTask.targetProgress) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#EADBCE] rounded-full overflow-hidden">
                    <div className="h-full bg-[#FF73FE] rounded-full" style={{ width: `${Math.min(100, (selectedTask.progress / selectedTask.targetProgress) * 100)}%` }} />
                  </div>
                  <div className="grid grid-cols-4 gap-1 pt-1 text-[10px] font-black">
                    <button type="button" onClick={() => handleTaskProgressDelta(15)} className="py-1 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] cursor-pointer">+15%</button>
                    <button type="button" onClick={() => handleSetExactTaskProgress(70)} className="py-1 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] cursor-pointer">70% ACC</button>
                    <button type="button" onClick={() => handleSetExactTaskProgress(85)} className="py-1 rounded bg-[#EADBCE] hover:bg-[#D4C3A3] cursor-pointer">85%</button>
                    <button type="button" onClick={() => handleSetExactTaskProgress(100)} className="py-1 rounded bg-[#16A34A] text-white cursor-pointer">100%</button>
                  </div>
                </div>
              ) : (
                <div className="p-3 text-xs text-[#7A583A] italic text-center">Belum ada tugas aktif</div>
              )}

              {/* Task Selector Switcher */}
              <div className="flex gap-1.5 overflow-x-auto py-1.5">
                {activeTasks.slice(0, 6).map((t, idx) => (
                  <button key={t.id} type="button" onClick={() => setSelectedTaskIdx(idx)} className={`px-2 py-0.5 rounded text-[10px] font-black shrink-0 border cursor-pointer ${selectedTaskIdx === idx ? 'bg-[#3D2614] text-[#FAF6EE] border-[#3D2614]' : 'bg-[#EADBCE] text-[#5C3D28] border-[#CBB59D]'}`}>
                    #{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Hand Fan Preview Section */}
            <div className="border-t border-[#D4C3A3] pt-1.5">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-black uppercase tracking-wider text-[#3D2614]">Kipas Kartu Tangan ({run.hand.length} Kartu)</span>
                <span className="text-[10px] text-[#7A583A] font-bold">Draw: {run.drawPile.length}</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                {run.hand.map((cardId, i) => (
                  <div key={`${cardId}-${i}`} className="p-1 rounded-lg bg-[#FAF6EE] border border-[#8C6D53] text-center shadow-xs">
                    <span className="text-[9px] font-black text-[#B45309] block truncate">{cardId}</span>
                    <span className="text-[8px] text-[#7A583A] block">
                      {cardId === 'TEK_36' ? 'Adapt 0E' : cardId === 'TEK_37' ? 'Revival 1E' : cardId === 'TEK_38' ? 'Devil ???' : 'Teknik'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ALL 5 EXPERT MODAL OVERLAYS (WIRED VIA GAMEPLAY MODAL QUEUE) */}
      <CriticalConditionNoticeModal isOpen={Boolean(run.modalQueue?.includes('CRITICAL_CONDITION_NOTICE'))} noticeType={run.criticalNoticeType} run={run} onClose={() => useGameStore.getState().dismissCriticalNotice()} />
      <LecturerAssistanceModal isOpen={Boolean(run.modalQueue?.includes('LECTURER_ASSISTANCE'))} taskId={selectedTask?.id ?? run.selectedTaskId} run={run} onClose={() => debugSetExpertState({ modalQueue: (run.modalQueue ?? []).filter((m) => m !== 'LECTURER_ASSISTANCE') })} onRequestAssistance={(tId) => useGameStore.getState().requestLecturerAssistance(tId)} />
      <SudokuDebugModal isOpen={Boolean(run.isSudokuDebugOpen || run.modalQueue?.includes('SUDOKU_DEBUG'))} run={run} onClose={() => useGameStore.getState().resolveSudokuDebug(false)} onResolve={(solved) => useGameStore.getState().resolveSudokuDebug(solved)} />
      <PiaReagentModal isOpen={Boolean(run.characterId === 'CHR-12' && run.modalQueue?.includes('PIA_REAGENT'))} run={run} onSynthesize={(reagents) => useGameStore.getState().synthesizePiaReaction(reagents)} onClose={() => debugSetExpertState({ modalQueue: (run.modalQueue ?? []).filter((m) => m !== 'PIA_REAGENT') })} />
      <CourtModal isOpen={Boolean(run.characterId === 'CHR-09' && run.modalQueue?.includes('COURT'))} run={run} onChoice={(choiceIndex) => useGameStore.getState().resolveCourtChoice(choiceIndex)} />
    </div>
  )
}

export default ExpertTestRoomScreen
