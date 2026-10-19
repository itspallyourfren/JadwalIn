// src/components/TutorialCompletionModal.tsx - Flat Paper Notebook Tutorial Celebration & Win Standards Summary Modal
import React from 'react'
import { motion } from 'framer-motion'
import { Award, Calculator, CheckCircle, Flame, GraduationCap, Play, RotateCcw, Trophy } from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { ModalBackdrop } from './ModalBackdrop'

interface TutorialCompletionModalProps {
  isOpen: boolean
  onStartNewRun: () => void
  onReturnToMainMenu: () => void
}

export const TutorialCompletionModal: React.FC<TutorialCompletionModalProps> = ({
  isOpen,
  onStartNewRun,
  onReturnToMainMenu,
}) => {
  if (!isOpen) return null

  return (
    <ModalBackdrop zIndex="z-[50000]" onClose={() => {}}>
      <div className="w-[1080px] max-w-[96vw] max-h-[90vh] bg-[#FAF6EE] border-2 border-[#D4C3A3] rounded-3xl shadow-2xl p-8 flex flex-col justify-between select-none overflow-hidden">
        {/* Header Celebration */}
        <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-4 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#EADBCE] border-2 border-[#CBB59D] flex items-center justify-center text-[#5C3D24] shrink-0">
              <GraduationCap size={36} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[11px] font-black tracking-widest text-[#2D5A27] uppercase px-2.5 py-0.5 rounded-lg bg-[#E8F5E9] border border-[#C8E6C9]">
                  TUTORIAL TUNTAS · PEDOMAN KELULUSAN
                </span>
              </div>
              <h2 className="text-2xl font-black text-[#3D2614] tracking-wide">
                RINGKASAN RUMUS, STANDAR NILAI & CARA MENANG
              </h2>
              <p className="text-xs text-[#5C3D24] font-semibold mt-0.5">
                Pegang teguh rumus perhitungan dan standar akademik berikut untuk menaklukkan 16 hari semester!
              </p>
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-xl bg-[#F4EBE1] border border-[#D4C3A3] text-right shrink-0">
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#8C6D52]">
              BANTUAN CEPAT IN-GAME
            </span>
            <span className="text-xs font-black text-[#3D2614]">
              Tekan [H] Kapan Saja Saat Lupa Tombol
            </span>
          </div>
        </div>

        {/* Main 2x2 Grid: Formulas, Grade Standards, Win Conditions, Defeat Rules */}
        <div className="my-4 grid grid-cols-2 gap-4 overflow-y-auto pr-1">
          {/* Box 1: Rumus Perhitungan & Multiplier */}
          <div className="p-4 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#3D2614] mb-2">
                <Calculator size={18} className="text-[#B45309] shrink-0" />
                <h4 className="text-sm font-black uppercase tracking-wide">
                  1. Rumus Perhitungan Progres & Vitalitas
                </h4>
              </div>
              <div className="p-2.5 rounded-xl bg-[#FAF6EE] border border-[#D4C3A3] text-xs font-black text-[#3D2614] text-center mb-2">
                Total Progres = Progres Kartu × (1 + Pemahaman/100) × Pengali Stres
              </div>
              <ul className="space-y-1 text-xs text-[#5C3D24] font-semibold leading-snug">
                <li>
                  • <strong>Pengali Pemahaman</strong>: Maksimal <strong>2.0x</strong> pada 100+ Poin Pemahaman matkul.
                </li>
                <li>
                  • <strong>Pengali Stres</strong>: Stres 0–7 = <strong>1.0x</strong> · Stres 8–9 = <strong>0.85x</strong> (+25% risiko turun nilai) · Stres 10 = <strong>0.65x</strong>.
                </li>
                <li>
                  • <strong>Confidence Boost (Joy &gt; 7)</strong>: Otomatis 1x undi ulang jika mendapat nilai terendah di tabel pemahaman.
                </li>
                <li>
                  • <strong>Beban Mental (Maks Aman 6)</strong>: Kecil (1), Sedang (2), Besar (3), Skripsi (4), Tugas Nganggur ≥4 babak (+1). Lewat 6 = kartu boros energi!
                </li>
              </ul>
            </div>
          </div>

          {/* Box 2: Standar Poin Pemahaman -> Nilai & IPK */}
          <div className="p-4 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#3D2614] mb-2">
                <Award size={18} className="text-[#15803d] shrink-0" />
                <h4 className="text-sm font-black uppercase tracking-wide">
                  2. Standar Pemahaman Matkul & Nilai (A–E)
                </h4>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-bold mb-2">
                <div className="px-2.5 py-1.5 rounded-lg bg-[#E8F5E9] border border-[#C8E6C9] text-[#2D5A27] flex justify-between">
                  <span>91–120 pt</span>
                  <span className="font-black">A (80%) / A-</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-[#E8F5E9] border border-[#C8E6C9] text-[#2D5A27] flex justify-between">
                  <span>71–90 pt</span>
                  <span className="font-black">A / A- / B+</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 flex justify-between">
                  <span>46–70 pt</span>
                  <span className="font-black">A- / B+ / B</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex justify-between">
                  <span>26–45 pt</span>
                  <span className="font-black">B / C+ / C</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 flex justify-between">
                  <span>11–25 pt</span>
                  <span className="font-black">C / C- / D</span>
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-rose-100 border border-rose-300 text-rose-950 flex justify-between">
                  <span>0–10 / Gugur</span>
                  <span className="font-black">E (0.00)</span>
                </div>
              </div>
              <p className="text-xs text-[#5C3D24] font-semibold leading-snug">
                • <strong>Perhitungan IPK</strong>: Rata-rata nilai mata kuliah dikalikan bobot SKS. Tugas yang lewat deadline hanya dihitung nilai parsial maksimal C/D/E.
              </p>
            </div>
          </div>

          {/* Box 3: Cara Menang & Standar Tier Ending */}
          <div className="p-4 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#3D2614] mb-2">
                <Trophy size={18} className="text-[#B45309] shrink-0" />
                <h4 className="text-sm font-black uppercase tracking-wide">
                  3. Cara Menang & Standar Tier Kelulusan
                </h4>
              </div>
              <p className="text-xs text-[#3D2614] font-black mb-1.5 bg-[#FEF3C7] border border-[#FDE68A] px-2.5 py-1 rounded-lg">
                Syarat Mutlak Lulus: Bertahan 16 Hari + Skripsi Selesai (100% / ≥85% Clutch) + IPK ≥ 2.00
              </p>
              <ul className="space-y-1 text-xs text-[#5C3D24] font-semibold leading-snug">
                <li>
                  • <strong>Tier S (Mahakarya Paripurna)</strong>: Skripsi 100%, <strong>IPK ≥ 3.51</strong>, Joy ≥ 7, Stres ≤ 4.
                </li>
                <li>
                  • <strong>Tier A (Harmoni / Kemenangan Hampa)</strong>: Skripsi 100%, <strong>IPK ≥ 3.00–3.51</strong>.
                </li>
                <li>
                  • <strong>Tier B & C (Pragmatis / Lulus Tertatih)</strong>: Skripsi 100% & <strong>IPK ≥ 2.00</strong>.
                </li>
                <li>
                  • <strong>The 85% Clutch (END_05)</strong>: Kumpul Skripsi darurat pada progres 85%–99% (nilai turun 1 tier; tidak berlaku untuk Celyn).
                </li>
              </ul>
            </div>
          </div>

          {/* Box 4: 4 Kondisi Kalah Mutlak (Game Over / DO) */}
          <div className="p-4 rounded-2xl bg-[#F4EBE1] border border-[#D4C3A3] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[#991B1B] mb-2">
                <Flame size={18} className="text-[#991B1B] shrink-0" />
                <h4 className="text-sm font-black uppercase tracking-wide">
                  4. Pantangan Mutlak (Drop Out / Game Over)
                </h4>
              </div>
              <ul className="space-y-1.5 text-xs text-[#5C3D24] font-semibold leading-snug">
                <li className="flex items-start gap-1.5">
                  <CheckCircle size={14} className="text-[#991B1B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Bolos Kuliah ≥ 2 Kali (END_09)</strong>: Toleransi bolos sesi kuliah wajib hanya <strong>1 kali</strong> sepanjang semester!
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle size={14} className="text-[#991B1B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Total Burnout (END_07)</strong>: Membiarkan <strong>Stres = 10 selama 3 babak berturut-turut</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle size={14} className="text-[#991B1B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Total Apathy (END_08)</strong>: Membiarkan <strong>Joy = 0 selama 4 babak berturut-turut</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <CheckCircle size={14} className="text-[#991B1B] shrink-0 mt-0.5" />
                  <span>
                    <strong>Gagal Akademik (END_10)</strong>: Skripsi belum mencapai 85% atau <strong>IPK Akhir &lt; 2.00</strong> saat Hari ke-16 berakhir.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 items-center justify-between pt-3 border-t border-[#D4C3A3] shrink-0">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onReturnToMainMenu()
            }}
            className="flex-1 h-13 rounded-2xl bg-[#EADBCE] hover:bg-[#D4C3A3] border border-[#CBB59D] text-[#5C3D24] hover:text-[#3D2614] font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer transition-all relative overflow-hidden flat-sheen"
          >
            <RotateCcw size={18} />
            <span>KEMBALI KE MENU UTAMA</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              soundManager.playSfx('click')
              onStartNewRun()
            }}
            className="flex-1 h-13 rounded-2xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] font-black text-sm flex items-center justify-center gap-2.5 cursor-pointer transition-all relative overflow-hidden flat-sheen shadow-sm"
          >
            <Play size={18} fill="currentColor" />
            <span>MULAI SEMESTER BARU</span>
          </motion.button>
        </div>
      </div>
    </ModalBackdrop>
  )
}
