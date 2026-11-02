// src/components/AdaptOutcomeModal.tsx
// Flat Paper Memo Sheet for Bhumi's Adapt Gacha Dice Transparency
import React, { useEffect } from 'react'
import type { AdaptOutcomeData, AdaptRollDetail } from '../data/types'

interface AdaptOutcomeModalProps {
  outcome: AdaptOutcomeData
  onClose: () => void
}

const getOutcomeBadgeStyle = (outcome: AdaptRollDetail['outcome']) => {
  switch (outcome) {
    case 'JACKPOT_ENERGY_6':
      return {
        badgeBg: 'bg-amber-400 text-amber-950 border border-amber-600',
        cardBg: 'bg-amber-50 border-amber-300',
        icon: '🎰',
      }
    case 'ENERGY_2':
      return {
        badgeBg: 'bg-blue-600 text-white border border-blue-700',
        cardBg: 'bg-blue-50 border-blue-200',
        icon: '⚡⚡',
      }
    case 'ENERGY_1':
      return {
        badgeBg: 'bg-blue-500 text-white border border-blue-600',
        cardBg: 'bg-blue-50/70 border-blue-200',
        icon: '⚡',
      }
    case 'JOY_1':
      return {
        badgeBg: 'bg-yellow-400 text-yellow-950 border border-yellow-500',
        cardBg: 'bg-yellow-50 border-yellow-200',
        icon: '😊',
      }
    case 'JOY_HALF':
      return {
        badgeBg: 'bg-yellow-300 text-yellow-900 border border-yellow-400',
        cardBg: 'bg-yellow-50/70 border-yellow-200',
        icon: '🌿',
      }
    case 'STRESS_3':
      return {
        badgeBg: 'bg-rose-600 text-white border border-rose-700',
        cardBg: 'bg-rose-50 border-rose-300',
        icon: '🔥',
      }
    case 'STRESS_STAY':
    default:
      return {
        badgeBg: 'bg-stone-300 text-stone-800 border border-stone-400',
        cardBg: 'bg-stone-100/80 border-stone-200',
        icon: '⚖️',
      }
  }
}

export const AdaptOutcomeModal: React.FC<AdaptOutcomeModalProps> = ({ outcome, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const stressDiff = outcome.finalStress - outcome.initialStress
  const stressDiffText =
    stressDiff < 0 ? `${stressDiff}🔥` : stressDiff > 0 ? `+${stressDiff}🔥` : '0 (Tertahan)'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Catatan Adaptasi Emosi"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2A180E]/75"
    >
      <div className="relative w-full max-w-2xl bg-[#FAF6EE] text-[#3D2614] rounded-2xl border-4 border-[#5C3D24] shadow-2xl p-6 sm:p-7 flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
        {/* Memo Header */}
        <div className="flex items-start justify-between border-b-2 border-[#D4C3A3] pb-3">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#5C3D24] text-[#FAF6EE] text-xs font-bold tracking-wider uppercase">
              <span>S1 Psikologi</span>
              <span>•</span>
              <span>Adaptive Mind</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#3D2614] mt-1 tracking-tight">
              Catatan Konversi Stres · Kartu Adapt
            </h2>
            <p className="text-xs sm:text-sm text-[#7A583A] italic mt-0.5">
              &quot;Membumilah — menata tegangan mental menjadi daya dorong adaptif.&quot;
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-stone-500 hover:text-stone-800 text-2xl font-bold leading-none p-1 rounded transition-colors"
            aria-label="Tutup Catatan"
          >
            ×
          </button>
        </div>

        {/* Vitality Net Changes Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {/* Stres Net */}
          <div className="p-2.5 rounded-xl bg-white border border-[#D4C3A3] flex flex-col justify-center">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Stres</span>
            <div className="text-lg font-black text-[#FF3600] mt-0.5">
              {outcome.initialStress} → {outcome.finalStress}
            </div>
            <span className="text-[10px] font-semibold text-stone-500">{stressDiffText}</span>
          </div>

          {/* Energi Net */}
          <div className="p-2.5 rounded-xl bg-white border border-[#D4C3A3] flex flex-col justify-center">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Energi</span>
            <div className="text-lg font-black text-[#5170FF] mt-0.5">
              {outcome.energyGained > 0 ? `+${outcome.energyGained}⚡` : '0⚡'}
            </div>
            <span className="text-[10px] font-semibold text-stone-500">Reguler</span>
          </div>

          {/* Cadangan Energi */}
          <div className="p-2.5 rounded-xl bg-white border border-[#D4C3A3] flex flex-col justify-center">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Cadangan</span>
            <div className="text-lg font-black text-[#0284C7] mt-0.5">
              {outcome.reserveGained > 0 ? `+${outcome.reserveGained}⚡` : '0⚡'}
            </div>
            <span className="text-[10px] font-semibold text-stone-500">Tersimpan</span>
          </div>

          {/* Joy Net */}
          <div className="p-2.5 rounded-xl bg-white border border-[#D4C3A3] flex flex-col justify-center">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Joy</span>
            <div className="text-lg font-black text-[#B45309] mt-0.5">
              {outcome.joyGained > 0 ? `+${outcome.joyGained}😊` : '0😊'}
            </div>
            <span className="text-[10px] font-semibold text-stone-500">Katarsis</span>
          </div>

          {/* Beban Mental Added */}
          <div className="p-2.5 rounded-xl bg-white border border-[#D4C3A3] col-span-2 sm:col-span-1 flex flex-col justify-center">
            <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Beban</span>
            <div className="text-lg font-black text-[#6B21A8] mt-0.5">
              +{outcome.burdenAdded}
            </div>
            <span className="text-[10px] font-semibold text-stone-500">Stack Adaptasi</span>
          </div>
        </div>

        {/* Buff Activation Banner */}
        {outcome.subconsciousBuff && (
          <div className="p-3 rounded-xl bg-emerald-50 border-2 border-emerald-500 text-emerald-950 flex items-center gap-3">
            <span className="text-2xl">✨</span>
            <div>
              <div className="font-extrabold text-sm tracking-wide text-emerald-900">
                Kondisi Khusus Aktif: Subconscious Mind!
              </div>
              <div className="text-xs text-emerald-800 mt-0.5 leading-snug">
                Stres mencapai 0 mutlak! Seluruh perolehan efek, buff, stat, pemahaman, dan progres meningkat{' '}
                <strong>+20%</strong> hingga akhir hari.
              </div>
            </div>
          </div>
        )}

        {outcome.consciousBuff && (
          <div className="p-3 rounded-xl bg-amber-50 border-2 border-amber-500 text-amber-950 flex items-center gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-extrabold text-sm tracking-wide text-amber-900">
                Kondisi Khusus Aktif: Conscious Focus!
              </div>
              <div className="text-xs text-amber-800 mt-0.5 leading-snug">
                Stres berhasil diredam ke bawah 3 (tersisa {outcome.finalStress} Stres)! Perolehan Pemahaman materi naik{' '}
                <strong>+15%</strong> hingga akhir hari.
              </div>
            </div>
          </div>
        )}

        {/* Detailed Per-Stress-Point Rolls Grid */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#7A583A]">
            <span>RINCIAN KONVERSI PER-POIN STRES ({outcome.rolls.length} Dadu Diundi):</span>
            <span className="text-[11px] font-normal text-stone-500">Transparansi Hasil Acak (PRNG)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {outcome.rolls.map((roll) => {
              const style = getOutcomeBadgeStyle(roll.outcome)
              return (
                <div
                  key={roll.dieIndex}
                  className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 ${style.cardBg}`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-lg leading-none">{style.icon}</span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#3D2614] truncate">
                        Poin Stres #{roll.dieIndex}
                      </div>
                      <div className="text-[11px] font-medium text-stone-600 truncate">{roll.label}</div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${style.badgeBg}`}
                    >
                      {roll.outcome === 'JACKPOT_ENERGY_6'
                        ? '+6⚡ JACKPOT'
                        : roll.deltaEnergy > 0
                        ? `+${roll.deltaEnergy}⚡`
                        : roll.deltaJoy > 0
                        ? `+${roll.deltaJoy}😊`
                        : roll.deltaStress > 0
                        ? `+${roll.deltaStress}🔥`
                        : 'Tetap'}
                    </span>
                    <div className="text-[9px] text-stone-400 mt-0.5">
                      Roll: {roll.roll.toFixed(3)}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer & Dismiss Button */}
        <div className="pt-2 border-t border-[#D4C3A3] flex items-center justify-between">
          <span className="text-xs text-stone-500 hidden sm:inline">
            Tekan <kbd className="px-1.5 py-0.5 bg-white border border-stone-300 rounded text-[11px] font-mono">Enter</kbd> atau{' '}
            <kbd className="px-1.5 py-0.5 bg-white border border-stone-300 rounded text-[11px] font-mono">Esc</kbd> untuk menutup
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#5C3D24] hover:bg-[#4A301B] active:scale-95 text-[#FAF6EE] font-extrabold text-sm tracking-wide transition-all shadow-md ml-auto"
          >
            Lanjutkan Babak →
          </button>
        </div>
      </div>
    </div>
  )
}
