// game/src/components/CriticalConditionNoticeModal.tsx
// Memo-styled Critical Notice Modal for 5 Expert Character Emergency States
// Strictly follows School Utility & Student Notebook design rules (No blur, no gradients, flat solid paper)
import React, { useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HeartPulse,
  Brain,
  Compass,
  Scale,
  Cpu,
  Sparkles,
  Check,
  ShieldAlert,
} from 'lucide-react'
import { soundManager } from './AudioPlayer'
import { ModalBackdrop } from './ModalBackdrop'
import type { ActiveRunState, CriticalNoticeType } from '../data/types'

export interface CriticalConditionNoticeModalProps {
  isOpen: boolean
  noticeType?: CriticalNoticeType | null
  run: ActiveRunState
  onClose: () => void
}

type CriticalStateConfig = {
  memoTitle: string
  subHeader: string
  badgeText: string
  stampText: string
  stampColorClass: string
  borderColorClass: string
  accentBgClass: string
  icon: React.ReactNode
  narrativeText: string
  vitalityHighlights: Array<{ label: string; value: string; colorClass: string }>
  rulePoints: string[]
  recommendedAction: string
  confirmButtonText: string
}

export const CriticalConditionNoticeModal: React.FC<CriticalConditionNoticeModalProps> = ({
  isOpen,
  noticeType,
  run,
  onClose,
}) => {
  // Infer notice type if not explicitly supplied
  const effectiveNotice: CriticalNoticeType = useMemo(() => {
    if (noticeType) return noticeType
    if (run.criticalConditionNotice?.type) return run.criticalConditionNotice.type
    if (run.characterId === 'CHR-07' && run.isOverwhelmed) return 'OVERWHELMED'
    if (run.characterId === 'CHR-08' && run.isCodeBlue) return 'CODE_BLUE'
    if (run.characterId === 'CHR-09' && (run.isTheCourt || run.modalQueue?.includes('COURT') || (run.devilStacks ?? 0) >= 5)) return 'THE_COURT'
    if (run.characterId === 'CHR-10' && run.isAiCatastrophicCrash) return 'AI_CRASH'
    if (run.characterId === 'CHR-11' && run.isStudioCharrette) return 'STUDIO_CHARRETTE'
    return 'OVERWHELMED'
  }, [noticeType, run])

  // Play audio alarm on mount
  useEffect(() => {
    if (isOpen) {
      soundManager.playCue('warning')
    }
  }, [isOpen, effectiveNotice])

  // Keyboard dismiss listener
  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const config: CriticalStateConfig = useMemo(() => {
    switch (effectiveNotice) {
      case 'CODE_BLUE':
        return {
          memoTitle: 'DARURAT MEDIS: FASE CODE BLUE',
          subHeader: 'Departemen Kegawatdaruratan Klinis & ICU Rumah Sakit Pendidikan',
          badgeText: 'KONDISI KRITIS · 3 AKUMULASI STRES PENUH',
          stampText: 'CODE BLUE',
          stampColorClass: 'text-rose-700 border-rose-700 bg-rose-50',
          borderColorClass: 'border-rose-600',
          accentBgClass: 'bg-rose-100',
          icon: <HeartPulse size={28} className="text-rose-700" />,
          narrativeText:
            'Kelelahan ekstrem dan saturasi stres mencapai ambang batas kritis. Detak jantung tak beraturan, tim resusitasi ruangan darurat dipanggil untuk mengambil alih meja belajarmu!',
          vitalityHighlights: [
            { label: 'Energi Terkunci', value: '1', colorClass: 'text-blue-700' },
            { label: 'Joy Terkunci', value: '1', colorClass: 'text-amber-700' },
            { label: 'Stres Naik Otomatis', value: '+1 / Babak', colorClass: 'text-rose-700' },
          ],
          rulePoints: [
            'Jumlah kartu di tangan = 0 (Kecuali 33% peluang menarik kartu eksklusif Revival).',
            'Aksi Cari Ide Lain [R] dikunci total; istirahat 100% menghasilkan kondisi melamun (Spaced Out tanpa efek).',
            'Kebal terhadap kekalahan Burnout selama fase Code Blue berlangsung (Stres diizinkan melampaui 10).',
          ],
          recommendedAction:
            'Nyalakan kartu Revival (TEK_37) begitu muncul di tangan untuk resusitasi dan melompat langsung ke Pagi cycle berikutnya!',
          confirmButtonText: 'Lanjutkan Penanganan Medis',
        }

      case 'OVERWHELMED':
        return {
          memoTitle: 'LEMBAR OBSERVASI: EXHAUSTION & OVERWHELMED',
          subHeader: 'Biro Konseling & Penataan Regulasi Emosi Fakultas Psikologi',
          badgeText: 'BURNOUT PSIKIS · SISTEM ADAPTIF MACET',
          stampText: 'OVERWHELMED',
          stampColorClass: 'text-purple-800 border-purple-800 bg-purple-50',
          borderColorClass: 'border-purple-600',
          accentBgClass: 'bg-purple-100',
          icon: <Brain size={28} className="text-purple-700" />,
          narrativeText:
            'Terlalu sering memaksa konversi stres batin membuat sistem kognitifmu lumpuh. Pikiran kusut, energi cadangan menguap, dan tubuh menolak memproses tugas perkuliahan!',
          vitalityHighlights: [
            { label: 'Stres Minimum', value: '≥ 4', colorClass: 'text-rose-700' },
            { label: 'Energi Maksimal', value: '≤ 4', colorClass: 'text-blue-700' },
            { label: 'Joy Maksimal', value: '≤ 1', colorClass: 'text-amber-700' },
          ],
          rulePoints: [
            'Kartu eksklusif Adapt (TEK_36) TERKUNCI dan tidak dapat dimainkan selama 1 cycle penuh.',
            'Seluruh tabungan energi cadangan (energyReserve) hangus seketika dan di-reset menjadi 0.',
            'Perolehan Poin Pemahaman dan Progres pengerjaan tugas dipotong sebesar -50%.',
          ],
          recommendedAction:
            'Fokus bertahan hidup. Jangan mengambil tugas baru dan prioritaskan istirahat hingga masa Overwhelmed berakhir.',
          confirmButtonText: 'Saya Pahami Batasanku',
        }

      case 'STUDIO_CHARRETTE':
        return {
          memoTitle: 'SURAT EDARAN: KARANTINA STUDIO ARSITEKTUR',
          subHeader: 'Koordinator Studio Perancangan & Pemodelan Struktur A0',
          badgeText: 'DEADLINE CHARRETTE · CYCLE AKHIR CHAPTER',
          stampText: 'CHARRETTE',
          stampColorClass: 'text-amber-800 border-amber-800 bg-amber-50',
          borderColorClass: 'border-amber-600',
          accentBgClass: 'bg-amber-100',
          icon: <Compass size={28} className="text-amber-800" />,
          narrativeText:
            'Lonceng studio berbunyi! Pintu studio dikunci dari luar. Kertas kalkir A0, penggaris T, dan lem maket siap beradu dengan kantuk sepanjang hari hingga fajar menyingsing.',
          vitalityHighlights: [
            { label: 'Energi Immortal', value: '10 (Biaya 0)', colorClass: 'text-emerald-700' },
            { label: 'Joy / Stres', value: 'Kunci (1 / 9)', colorClass: 'text-amber-700' },
            { label: 'Kartu Tangan', value: '5 Kartu (No Draw)', colorClass: 'text-purple-700' },
          ],
          rulePoints: [
            'Seluruh kartu teknik berbiaya 0 Energi; Joy terkunci di 1 dan Stres terkunci di 9 sepanjang studio.',
            'Nindya menarik 5 kartu unik di Pagi hari (tanpa draw baru di babak berikutnya dan tanpa reroll).',
            'Aksi istirahat diizinkan untuk melewati babak tanpa membuang kartu tangan.',
            'Studio Hangover berlangsung 1 siklus penuh di hari berikutnya (Energi & Joy maks 5, Stres min 5).',
          ],
          recommendedAction:
            'Manfaatkan energi tanpa batas untuk memacu progres tugas studio maket sebesar-besarnya hari ini!',
          confirmButtonText: 'Masuk Meja Studio',
        }

      case 'THE_COURT':
        return {
          memoTitle: run.courtVariant ? `SURAT PANGGILAN: THE COURT (${run.courtVariant.toUpperCase()})` : 'SURAT PANGGILAN: MAHKAMAH MALAM (THE COURT)',
          subHeader: 'Biro Sidang Peradilan Semu & Arbitrase Spekulasi Mahasiswa',
          badgeText: run.courtVariant ? `VARIAN TAROT: ${run.courtVariant.toUpperCase()}` : 'PENGADILAN MALAM · 7 VARIAN TAROT',
          stampText: 'THE COURT',
          stampColorClass: 'text-amber-900 border-amber-900 bg-amber-50',
          borderColorClass: 'border-amber-700',
          accentBgClass: 'bg-amber-100',
          icon: <Scale size={28} className="text-amber-900" />,
          narrativeText:
            'Tumpukan kartu taruhan The Devil Himself telah mencapai ambang takdir. Sidang malam dibuka di hadapan majelis hakim misterius. Satu kartu wajib dipilih untuk menentukan nasib semestermu!',
          vitalityHighlights: [
            { label: 'Pilihan Kartu', value: '5 Devil', colorClass: 'text-purple-700' },
            { label: 'Biaya Eksekusi', value: '0 Energi', colorClass: 'text-emerald-700' },
            { label: 'Hasil Sidang', value: 'Carpe Diem / Judgement', colorClass: 'text-rose-700' },
          ],
          rulePoints: [
            'Tanganmu diisi 5 kartu misterius The Devil Himself berbiaya gratis (0 Energi).',
            'Aksi Cari Ide Lain [R] dan Istirahat dikunci rapat; kamu wajib memilih dan memainkan tepat 1 kartu.',
            'Kartu terpilih dapat memicu kondisi positif Carpe Diem (Energi 10 tak terbatas) atau beban pikiran Judgement (Energi 0, penalti -70%).',
          ],
          recommendedAction:
            'Perhatikan nama varian Tarot sidang malam ini (The Fool, High Priestess, Death, dll.) untuk menakar risiko taruhanmu.',
          confirmButtonText: 'Hadapi Mahkamah Malam',
        }

      case 'AI_CRASH':
      default:
        return {
          memoTitle: 'LAPORAN INSIDEN: CATASTROPHIC AI CRASH',
          subHeader: 'Laboratorium Rekayasa Robotika Otonom & Komputasi Cerdas',
          badgeText: 'KERNEL PANIC · SUB-AGENT MATI TOTAL',
          stampText: 'SYS_CRASH',
          stampColorClass: 'text-emerald-800 border-emerald-800 bg-emerald-50',
          borderColorClass: 'border-emerald-600',
          accentBgClass: 'bg-emerald-100',
          icon: <Cpu size={28} className="text-emerald-800" />,
          narrativeText:
            'Drift akumulatif model AI melampaui toleransi memori GPU kosan. Server sub-agent mengalami crash total dan menghasilkan infinite loop pada memori register!',
          vitalityHighlights: [
            { label: 'Slot AI Otonom', value: 'ERROR / RUSAK', colorClass: 'text-rose-700' },
            { label: 'Reparasi Sistem', value: 'Sudoku 4×4', colorClass: 'text-blue-700' },
            { label: 'Waktu Reparasi', value: 'Skip 2 Babak', colorClass: 'text-amber-800' },
          ],
          rulePoints: [
            'Progres otomatis tugas di Slot 2 terhenti total hingga prosedur reparasi diselesaikan.',
            'Rasheed wajib memecahkan papan logika Sudoku 4×4 (angka 1 s.d. 4, tersedia 3x bantuan debugger).',
            'Reparasi memakan waktu 2 babak belajar di lab. Jadwal kuliah di jam tersebut otomatis dihitung Bolos!',
            'Pasca-reparasi, akumulasi drift AI berkurang 50%–100%.',
          ],
          recommendedAction:
            'Buka terminal Sudoku 4×4, lengkapi angka logika 1–4, dan gunakan bantuan debugger jika terdesak.',
          confirmButtonText: 'Buka Protokol Reparasi',
        }
    }
  }, [effectiveNotice])

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <ModalBackdrop zIndex="z-[140]" onClose={onClose}>
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="relative w-full max-w-2xl select-none pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Main Flat Paper Memo Sheet */}
          <div
            className={`w-full bg-[#FAF6EE] border-4 ${config.borderColorClass} rounded-2xl shadow-2xl p-6 sm:p-7 flex flex-col gap-5 relative overflow-hidden`}
          >
            {/* Top Official Memo Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b-2 border-[#D4C3A3] relative">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-14 h-14 rounded-xl ${config.accentBgClass} border-2 border-[#D4C3A3] flex items-center justify-center shrink-0 shadow-xs`}
                >
                  {config.icon}
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#EADBCE] border border-[#CBB59D] text-[#3D2614]">
                      {config.badgeText}
                    </span>
                    <span className="text-xs text-[#7A583A] font-bold">
                      Cycle {run.cycle} · {
                        run.characterId === 'CHR-09' && (run.isTheCourt || run.courtCards)
                          ? (run.courtVariant?.replace(/_/g, ' ') ?? 'The Court')
                          : run.characterId === 'CHR-08' && run.isCodeBlue
                          ? 'Code Blue'
                          : run.characterId === 'CHR-11' && run.isStudioCharrette
                          ? 'Studio Charrette'
                          : run.phase
                      }
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-[#3D2614] tracking-wide mt-0.5 uppercase">
                    {config.memoTitle}
                  </h2>
                  <span className="text-[11px] font-bold text-[#7A583A] mt-0.5">
                    {config.subHeader}
                  </span>
                </div>
              </div>

              {/* Dynamic Vintage Ink Stamp */}
              <div
                className={`hidden sm:flex px-3 py-1.5 border-2 border-dashed rounded-lg font-black text-xs tracking-widest uppercase rotate-6 shadow-xs shrink-0 ${config.stampColorClass}`}
              >
                {config.stampText}
              </div>
            </div>

            {/* Narrative / Context Letterbox */}
            <div className="p-3.5 rounded-xl bg-[#F5EFE6] border border-[#D4C3A3] text-xs sm:text-sm font-semibold text-[#5C3D24] leading-relaxed italic">
              "{config.narrativeText}"
            </div>

            {/* Vitality Locks & Stat Clamps Row */}
            <div className="grid grid-cols-3 gap-2.5">
              {config.vitalityHighlights.map((v, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-[#FFFFFF] border border-[#D4C3A3] flex flex-col items-center justify-center text-center shadow-xs"
                >
                  <span className="text-[10px] font-bold text-[#7A583A] uppercase tracking-wider">
                    {v.label}
                  </span>
                  <span className={`text-base sm:text-lg font-black ${v.colorClass} mt-0.5`}>
                    {v.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Operational Rules Memorandum */}
            <div className="p-4 rounded-xl bg-[#FFFFFF] border border-[#D4C3A3] space-y-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#3D2614] flex items-center gap-1.5 pb-1 border-b border-[#D4C3A3]/50">
                <ShieldAlert size={14} className="text-[#B45309]" />
                Ketentuan Mekanik & Batasan Sistem:
              </span>
              <ul className="space-y-1.5 text-xs text-[#5C3D24] font-medium">
                {config.rulePoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B45309] mt-1.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Survival Directive Note */}
            <div className="p-3 rounded-xl bg-[#F4EBE1] border border-[#CBB59D] flex items-center gap-2.5 text-xs font-bold text-[#3D2614]">
              <Sparkles size={16} className="text-[#B45309] shrink-0" />
              <span>
                <strong className="text-[#5C3D24]">Petunjuk Tindakan:</strong>{' '}
                {config.recommendedAction}
              </span>
            </div>

            {/* Action Confirmation Button */}
            <div className="pt-2 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onClose}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] text-xs sm:text-sm font-black tracking-wider uppercase flex items-center justify-center gap-2 shadow-md cursor-pointer transition-colors flat-sheen"
              >
                <Check size={16} className="stroke-[3]" />
                <span>{config.confirmButtonText}</span>
                <span className="text-[10px] font-bold text-[#FAF6EE]/70 bg-[#241711] px-1.5 py-0.5 rounded border border-[#FAF6EE]/20 ml-1">
                  [ESC / ENTER]
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </ModalBackdrop>
    </AnimatePresence>
  )
}
