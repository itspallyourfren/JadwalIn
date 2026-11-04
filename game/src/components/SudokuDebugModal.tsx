// game/src/components/SudokuDebugModal.tsx
// Millimeter Graph Paper 6x6 Sudoku Debugger for Rasheed's Catastrophic AI Crash
import React, { useState, useMemo, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Cpu, AlertTriangle, HelpCircle, Check, X } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { ModalBackdrop } from './ModalBackdrop'
import type { ActiveRunState } from '../data/types'
import { RASHEED_SUDOKU_MAX_HINTS } from '../data/constants'
import { generateSudoku6x6, validateSudoku6x6, getSudokuHint, calcSudokuBlanks, AI_ISSUES_META } from '../engine/expertMechanics'
import { createRng } from '../engine/rng'
import { useGameStore } from '../store/useGameStore'

export interface SudokuDebugModalProps {
  isOpen: boolean
  run: ActiveRunState
  onClose?: () => void
  onResolve?: (solved: boolean) => void
}

export const SudokuDebugModal: React.FC<SudokuDebugModalProps> = ({
  isOpen,
  run,
  onClose,
  onResolve,
}) => {
  const isCatastrophic = (run.aiDriftRisk ?? 0) >= 100 || Boolean(run.isAiCatastrophicCrash)

  // 1. Dynamic Blank Count & Difficulty Tier from Drift Risk & Active Issues
  const targetBlanks = useMemo(() => {
    return calcSudokuBlanks(run.aiDriftRisk ?? 0, run.activeAiIssues ?? [])
  }, [run.aiDriftRisk, run.activeAiIssues])

  // 2. Deterministic Puzzle Generation from Run Seed and Dynamic Blanks
  const { puzzle, solution, difficulty, blankCount } = useMemo(() => {
    const rng = createRng(run.seed + run.cycle * 137 + (run.activeAiIssues?.length ?? 0) * 19 + 42)
    return generateSudoku6x6(rng, targetBlanks)
  }, [run.seed, run.cycle, targetBlanks, run.activeAiIssues])

  // Initial clue mask: cells pre-filled by the puzzle generator
  const clueMask = useMemo(() => {
    return puzzle.map((row) => row.map((val) => val !== 0))
  }, [puzzle])

  // 2. Interactive Board State
  const [board, setBoard] = useState<number[][]>(() => puzzle.map((row) => [...row]))
  const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>(null)
  const [hintsUsed, setHintsUsed] = useState<number>(0)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState<boolean>(false)

  // Reset board if puzzle seed changes
  useEffect(() => {
    setBoard(puzzle.map((row) => [...row]))
    setHintsUsed(0)
    setSelectedCell(null)
    setErrorMessage(null)
    setIsSuccess(false)
  }, [puzzle])

  // 3. Cell Edit Handler
  const handleSetCellValue = useCallback(
    (val: number) => {
      if (!selectedCell) return
      const { r, c } = selectedCell
      if (clueMask[r][c]) return // locked clue cell

      soundManager.playSfx('click')
      setBoard((prev) => {
        const next = prev.map((row) => [...row])
        next[r][c] = val
        return next
      })
      setErrorMessage(null)
    },
    [selectedCell, clueMask]
  )

  // 4. Keyboard Navigation & Input
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (['1', '2', '3', '4', '5', '6'].includes(e.key)) {
        e.preventDefault()
        handleSetCellValue(parseInt(e.key, 10))
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        e.preventDefault()
        handleSetCellValue(0)
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedCell((prev) => ({ r: Math.max(0, (prev?.r ?? 1) - 1), c: prev?.c ?? 0 }))
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedCell((prev) => ({ r: Math.min(5, (prev?.r ?? -1) + 1), c: prev?.c ?? 0 }))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setSelectedCell((prev) => ({ r: prev?.r ?? 0, c: Math.max(0, (prev?.c ?? 1) - 1) }))
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setSelectedCell((prev) => ({ r: prev?.r ?? 0, c: Math.min(5, (prev?.c ?? -1) + 1) }))
      }
    };

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, handleSetCellValue])

  if (!isOpen) return null

  // 5. Debugger Hint Handler
  const handleRequestHint = () => {
    if (hintsUsed >= RASHEED_SUDOKU_MAX_HINTS) return
    const res = getSudokuHint(board, solution, hintsUsed)
    if (res.success) {
      soundManager.playSfx('stamp_high')
      setBoard(res.puzzle)
      setHintsUsed(res.hintsUsed)
      setErrorMessage(null)
    }
  }

  // 6. Compile / Debug Validation Handler
  const handleCompile = () => {
    const valid = validateSudoku6x6(board)
    if (valid) {
      soundManager.playSfx('success')
      setIsSuccess(true)
      setTimeout(() => {
        if (onResolve) onResolve(true)
        else useGameStore.getState().resolveSudokuDebug(true)
      }, 700)
    } else {
      soundManager.playSfx('penalty')
      setErrorMessage('Validasi Gagal! Angka duplikat terdeteksi pada baris, kolom, atau sub-grid 2x3.')
    }
  }

  const handleDismiss = () => {
    soundManager.playSfx('click')
    if (isCatastrophic) return
    if (onClose) onClose()
    else useGameStore.getState().dismissSudokuDebug()
  }

  return (
    <ModalBackdrop zIndex="z-[140]" onClose={isCatastrophic ? undefined : handleDismiss}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.2 }}
        className="w-[880px] max-w-[95vw] bg-[#FAF6EE] border-4 border-[#362217] rounded-2xl shadow-2xl p-6 relative select-none text-[#241711] overflow-hidden"
      >
        {/* Solid Millimeter Graph Paper Background Pattern (Zero CSS Gradients) */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-15"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="millimeter-grid" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D4C3A3" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#millimeter-grid)" />
        </svg>

        {/* Header Bar */}
        <div className="relative z-10 flex items-center justify-between border-b-2 border-[#362217] pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center ${
              difficulty === 'RINGAN'
                ? 'bg-emerald-100 border-emerald-600 text-emerald-800'
                : difficulty === 'SEDANG'
                ? 'bg-amber-100 border-amber-600 text-amber-800'
                : 'bg-rose-100 border-rose-600 text-rose-800'
            }`}>
              <Cpu size={26} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className={`text-[10px] font-black tracking-widest uppercase px-2 py-0.5 rounded border ${
                  isCatastrophic
                    ? 'text-rose-800 bg-rose-100 border-rose-400 animate-pulse'
                    : 'text-rose-700 bg-rose-50 border-rose-300'
                }`}>
                  KERNEL PANIC · AI CATASTROPHIC CRASH
                </span>

                {isCatastrophic ? (
                  <span className="text-[10px] font-black tracking-wider text-rose-800 uppercase bg-rose-100 px-2 py-0.5 rounded border border-rose-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-ping" />
                    CRASH 100% (WAJIB PERBAIKI)
                  </span>
                ) : (
                  <span className="text-[10px] font-black tracking-wider text-amber-800 uppercase bg-amber-50 px-2 py-0.5 rounded border border-amber-300 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                    PREVENTIF ({run.aiDriftRisk ?? 0}% DRIFT)
                  </span>
                )}

                {difficulty === 'RINGAN' && (
                  <span className="text-[10px] font-black tracking-wider text-emerald-800 uppercase bg-emerald-50 px-2 py-0.5 rounded border border-emerald-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                    RINGAN ({blankCount} ANGKA KOSONG)
                  </span>
                )}
                {difficulty === 'SEDANG' && (
                  <span className="text-[10px] font-black tracking-wider text-amber-800 uppercase bg-amber-50 px-2 py-0.5 rounded border border-amber-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                    MODERAT ({blankCount} ANGKA KOSONG)
                  </span>
                )}
                {difficulty === 'BERAT' && (
                  <span className="text-[10px] font-black tracking-wider text-rose-800 uppercase bg-rose-50 px-2 py-0.5 rounded border border-rose-300 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-pulse" />
                    KRITIS ({blankCount} ANGKA KOSONG)
                  </span>
                )}
                <span className="text-xs font-bold text-[#6b5446]">
                  Cycle {run.cycle} · Lab Robotika & AI
                </span>
              </div>
              <h2 className="text-2xl font-black text-[#241711] tracking-tight">
                Perbaikan Terminal Sudoku 6×6
              </h2>
              {/* Active Issues Chips */}
              {run.activeAiIssues && run.activeAiIssues.length > 0 && (
                <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                  <span className="text-[10px] font-bold text-[#6b5446]">Isu Menumpuk:</span>
                  {run.activeAiIssues.map((issue) => {
                    const meta = AI_ISSUES_META[issue]
                    return (
                      <span
                        key={issue}
                        className="px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider bg-rose-100 text-rose-900 border border-rose-300 flex items-center gap-1"
                        title={meta?.desc}
                      >
                        ⚠️ {meta?.label ?? issue} (+{meta?.blanksAdded ?? 1} Blanks)
                      </span>
                    )
                  })}
                </div>
              )}
            </div>
          </div>

          {!isCatastrophic ? (
            <button
              onClick={handleDismiss}
              className="w-9 h-9 rounded-lg border border-[#D4C3A3] bg-[#F5EDE0] hover:bg-[#EDE2D1] flex items-center justify-center text-[#6b5446] transition-colors cursor-pointer"
              title="Abaikan Sementara (Benerin Nanti)"
            >
              <X size={18} />
            </button>
          ) : (
            <div
              className="px-2.5 py-1 rounded-lg border border-rose-400 bg-rose-100 text-rose-900 text-[10px] font-black uppercase tracking-wider"
              title="Reboot wajib diselesaikan"
            >
              LOCKED
            </div>
          )}
        </div>

        {/* Informative Guidance Banner */}
        <div className="relative z-10 bg-[#FAF4EB] border-l-4 border-[#3D2614] p-3 rounded-r-lg mb-5 flex items-start gap-3 shadow-xs">
          <AlertTriangle size={20} className="text-[#8B5235] shrink-0 mt-0.5" />
          <div className="text-xs text-[#241711] leading-relaxed">
            <strong className="text-[#3D2614]">Panduan Perbaikan Robotika:</strong> Server asisten AI mengalami desinkronisasi logika.
            Lengkapi angka <strong>1 sampai 6</strong> yang belum ada pada jalur baris atau kolom yang disorot.
            {difficulty === 'RINGAN' && (
              <span className="text-emerald-800 font-bold ml-1">
                (Tingkat Ringan: Cukup lengkapi {blankCount} angka yang hilang tanpa perlu hitungan rumit!).
              </span>
            )}
            {difficulty === 'SEDANG' && (
              <span className="text-amber-800 font-bold ml-1">
                (Tingkat Sedang: Lengkapi {blankCount} angka yang hilang pada jalur baris/kolom).
              </span>
            )}
            {difficulty === 'BERAT' && (
              <span className="text-rose-800 font-bold ml-1">
                (Tingkat Kritis: Selesaikan {blankCount} angka atau gunakan 3 Bantuan Debugger gratis).
              </span>
            )}
            <div className="mt-1 text-[11px] text-[#6b5446]">
              *Perbaikan di laboratorium hanya memakan waktu <strong>1 Babak belajar (+15 Pemahaman AI, -2 Stres, +1 Joy)</strong> dan menghapus seluruh bug AI!
            </div>
          </div>
        </div>

        {/* Main Content Layout: 6x6 Grid (Left) + Controls & Keypad (Right) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left Column: 6x6 Millimeter Sudoku Grid */}
          <div className="md:col-span-7 flex flex-col items-center">
            <div className="bg-[#FAF6EE] border-4 border-[#362217] rounded-lg p-1.5 shadow-md">
              <div className="grid grid-cols-6 border-collapse">
                {board.map((row, rIdx) =>
                  row.map((val, cIdx) => {
                    const isClue = clueMask[rIdx][cIdx]
                    const isSelected = selectedCell?.r === rIdx && selectedCell?.c === cIdx
                    const isInCrosshair = (selectedCell?.r === rIdx || selectedCell?.c === cIdx) && !isSelected
                    // Sub-grid dividers for 2x3 blocks
                    const isSubgridRight = cIdx === 2
                    const isSubgridBottom = rIdx === 1 || rIdx === 3

                    return (
                      <button
                        key={`${rIdx}-${cIdx}`}
                        type="button"
                        onClick={() => setSelectedCell({ r: rIdx, c: cIdx })}
                        className={`w-12 h-12 md:w-14 md:h-14 flex items-center justify-center font-black text-2xl transition-all duration-100 relative
                          ${isSubgridRight ? 'border-r-4 border-r-[#362217]' : 'border-r border-r-[#D4C3A3]'}
                          ${isSubgridBottom ? 'border-b-4 border-b-[#362217]' : 'border-b border-b-[#D4C3A3]'}
                          ${cIdx === 5 ? 'border-r-0' : ''}
                          ${rIdx === 5 ? 'border-b-0' : ''}
                          ${isClue ? 'bg-[#EDE2D1] text-[#241711] cursor-default' : isInCrosshair ? 'bg-[#F5EDE0] text-[#1E3A8A] hover:bg-[#EDE2D1] cursor-pointer' : 'bg-[#FCF8F0] text-[#1E3A8A] hover:bg-[#F5EDE0] cursor-pointer'}
                          ${isSelected ? 'ring-4 ring-inset ring-[#C97D26] bg-[#EDE2D1]' : ''}
                        `}
                      >
                        {val !== 0 ? val : ''}
                        {isClue && (
                          <div className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-[#8B5235]/40" />
                        )}
                      </button>
                    )
                  })
                )}
              </div>
            </div>
            <span className="text-[11px] font-bold text-[#6b5446] mt-2 tracking-wide">
              *Panduan: Baris, Kolom, dan Kotak 2×3 masing-masing memuat angka 1 s.d. 6
            </span>
          </div>

          {/* Right Column: Keypad & Action Panel */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {/* Debugger Hint Card */}
            <div className="bg-[#F5EDE0] border border-[#D4C3A3] rounded-xl p-4 flex flex-col gap-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase tracking-wider text-[#6b5446]">
                  Debugger Hints
                </span>
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2].map((idx) => (
                    <div
                      key={idx}
                      className={`w-3 h-3 rounded-full border border-[#362217] ${
                        idx < hintsUsed ? 'bg-[#D4C3A3]' : 'bg-[#16A34A]'
                      }`}
                    />
                  ))}
                  <span className="text-xs font-bold text-[#241711] ml-1">
                    {RASHEED_SUDOKU_MAX_HINTS - hintsUsed} tersisa
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={hintsUsed >= RASHEED_SUDOKU_MAX_HINTS}
                onClick={handleRequestHint}
                className={`w-full py-2.5 px-3 rounded-lg border flex items-center justify-center gap-2 font-black text-xs uppercase tracking-wide transition-colors cursor-pointer ${
                  hintsUsed >= RASHEED_SUDOKU_MAX_HINTS
                    ? 'border-[#D4C3A3] bg-[#EDE2D1] text-[#9e8778] cursor-not-allowed'
                    : 'border-[#16A34A] bg-[#16A34A]/15 text-[#16A34A] hover:bg-[#16A34A]/25'
                }`}
              >
                <HelpCircle size={16} />
                Minta Bantuan Debugger ({RASHEED_SUDOKU_MAX_HINTS - hintsUsed}/3)
              </button>
            </div>

            {/* Virtual Keypad for Non-Keyboard Players */}
            <div className="bg-[#F5EDE0] border border-[#D4C3A3] rounded-xl p-4 flex flex-col gap-2.5">
              <span className="text-xs font-black uppercase tracking-wider text-[#6b5446]">
                Input Angka (1-6)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleSetCellValue(num)}
                    disabled={!selectedCell || clueMask[selectedCell.r][selectedCell.c]}
                    className="h-11 rounded-lg border-2 border-[#362217] bg-[#FAF6EE] hover:bg-[#EDE2D1] active:translate-y-0.5 font-black text-xl text-[#241711] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
                  >
                    {num}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleSetCellValue(0)}
                disabled={!selectedCell || clueMask[selectedCell.r][selectedCell.c]}
                className="w-full py-2 rounded-lg border border-[#362217] bg-[#FAF6EE] hover:bg-[#EDE2D1] font-bold text-xs text-rose-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Hapus Angka [Backspace]
              </button>
            </div>

            {/* Error Message Toast */}
            {errorMessage && (
              <div className="bg-rose-50 border border-rose-300 rounded-lg p-2.5 text-xs text-rose-700 font-bold flex items-center gap-2">
                <AlertTriangle size={16} className="shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Compile & Recover Button */}
            <button
              type="button"
              disabled={isSuccess}
              onClick={handleCompile}
              className={`w-full py-3.5 px-4 rounded-xl border-2 font-black text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md flat-sheen cursor-pointer ${
                isSuccess
                  ? 'border-[#16A34A] bg-[#16A34A] text-white'
                  : 'border-[#362217] bg-[#4a3325] text-[#FAF6EE] hover:bg-[#362217] active:scale-[0.99]'
              }`}
            >
              {isSuccess ? (
                <>
                  <Check size={18} /> Kernel AI Pulih!
                </>
              ) : (
                <>
                  <Terminal size={18} /> Kompilasi & Perbaiki Kernel (1 Babak)
                </>
              )}
            </button>

            {/* Dismiss Button / Warning */}
            {!isCatastrophic ? (
              <button
                type="button"
                onClick={handleDismiss}
                className="w-full py-2.5 px-4 rounded-xl border border-[#D4C3A3] bg-[#FAF6EE] hover:bg-rose-50 text-stone-600 hover:text-rose-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
                title="Tunda perbaikan. Isu akan menumpuk sebagai debuff aktif dan menambah kesulitan saat debug nanti."
              >
                <X size={14} /> Abaikan Sementara (Benerin Nanti)
              </button>
            ) : (
              <div className="text-center text-[10px] font-bold text-rose-800 bg-rose-100/80 p-2 rounded-lg border border-rose-300">
                ⚠️ KERNEL CRASH 100%: Debugging wajib diselesaikan di lab.
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </ModalBackdrop>
  )
}
