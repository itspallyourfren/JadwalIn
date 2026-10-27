// src/prototypes/DailyPlannerPrototype.tsx - Prototype 1: Unified Morning Binder (Lembar Agenda Pagi)
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Check,
  ChevronRight,
  GraduationCap,
} from 'lucide-react'
import { getCardAsset } from '../data/assetMap'

export interface DailyPlannerPrototypeProps {
  onClose?: () => void
}

export const DailyPlannerPrototype: React.FC<DailyPlannerPrototypeProps> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'BULETIN' | 'KULIAH' | 'CATATAN'>('BULETIN')
  const [selectedLectureChoice, setSelectedLectureChoice] = useState<'ATTEND' | 'SKIP' | null>(null)
  const [selectedDraftCardId, setSelectedDraftCardId] = useState<string | null>('TEK_01')

  const sampleTasks = [
    {
      id: 'TSK-0103',
      name: 'Simulasi Konferensi Pers Krisis',
      course: 'Manajemen PR & Krisis',
      scale: 'Kecil',
      targetProgress: 6,
      targetUnderstanding: 20,
      deadline: '12 Babak (3 Hari)',
      isNew: true,
    },
  ]

  const sampleDraftCards = [
    { id: 'TEK_01', name: 'Pomodoro Technique', energy: -2, joy: 0, progress: 3, understanding: 10, rarity: 'Tinggi' },
    { id: 'TEK_02', name: 'Task Chunking', energy: -2, joy: 1, progress: 2, understanding: 15, rarity: 'Sedang' },
    { id: 'TEK_03', name: 'Temptation Bundling', energy: -3, joy: 2, progress: 2, understanding: 8, rarity: 'Sedang' },
  ]

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 select-none relative font-sans">
      {/* Background scrim */}
      <div className="absolute inset-0 bg-[#26150B]/60 backdrop-blur-none -z-10" />

      {/* Main Binder Book Frame (2-Page Open Academic Planner) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="w-[1240px] max-w-[96vw] h-[720px] max-h-[92vh] bg-[#FAF6EE] border-4 border-[#8C6D53] rounded-3xl shadow-2xl flex flex-col overflow-hidden relative"
      >
        {/* Leather Binder Header Top Bar */}
        <div className="h-14 bg-[#3D2614] text-[#FAF6EE] px-7 flex items-center justify-between border-b-2 border-[#8C6D53] shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#D4AF37] border border-white/40 shadow-xs" />
            <h3 className="text-base font-black tracking-wider uppercase flex items-center gap-2">
              <BookOpen size={18} className="text-[#D4AF37]" />
              AGENDA PAGI MAHASISWA · HARI KE-4 (CHAPTER 2)
            </h3>
          </div>

          {/* Binder Page Tabs */}
          <div className="flex items-center gap-2">
            {[
              { id: 'BULETIN', label: '1. Buletin & Tugas Masuk', badge: '1 Baru' },
              { id: 'KULIAH', label: '2. Jadwal Kuliah', badge: selectedLectureChoice ? 'Selesai' : 'Pilih Aksi' },
              { id: 'CATATAN', label: '3. Evaluasi Catatan', badge: selectedDraftCardId ? '1 Dipilih' : 'Draft' },
            ].map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-black tracking-wide transition-all cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-[#FAF6EE] text-[#3D2614] shadow-sm border border-[#D4AF37]'
                      : 'bg-[#5C3D24] text-[#D4C3A3] hover:text-[#FAF6EE] hover:bg-[#6D492C]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-extrabold ${
                      isActive ? 'bg-[#D4AF37] text-[#26150B]' : 'bg-[#3D2614] text-[#D4C3A3]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Binder Content Pages */}
        <div className="flex-1 p-7 overflow-y-auto flex gap-6 text-[#3D2614]">
          {/* TAB 1: BULETIN & TUGAS MASUK */}
          {activeTab === 'BULETIN' && (
            <div className="w-full grid grid-cols-2 gap-6">
              {/* Kolom Kiri: Notifikasi Tugas Baru Masuk */}
              <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-3 mb-4">
                    <span className="text-xs font-black tracking-widest text-[#B45309] uppercase px-2.5 py-1 rounded bg-[#FEF3C7] border border-[#FDE68A]">
                      📬 TUGAS RESMI MASUK
                    </span>
                    <span className="text-xs font-bold text-[#8C6D52]">Dosen Pengampu: Dr. H. Faisal</span>
                  </div>

                  {sampleTasks.map((task) => (
                    <div key={task.id} className="bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-4 shadow-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-black uppercase text-[#8C6D53] tracking-wide">
                          ◆ SKALA {task.scale.toUpperCase()} · {task.course}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-rose-100 text-rose-700 border border-rose-300">
                          ⏱ {task.deadline}
                        </span>
                      </div>
                      <h4 className="text-lg font-black text-[#3D2614]">{task.name}</h4>
                      <p className="text-xs text-[#5C3D24] mt-1 leading-snug">
                        Tugas ini resmi ditambahkan ke daftar tokomu semester ini. Sematkan ke meja belajar lewat tombol di laci tugas.
                      </p>

                      <div className="mt-3.5 pt-3 border-t border-[#D4C3A3] flex items-center justify-between text-xs font-black text-[#5C3D24]">
                        <span>Target Progres: {task.targetProgress} Babak</span>
                        <span>Min. Pemahaman: {task.targetUnderstanding} Poin</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 p-3 rounded-xl bg-[#FAF6EE] border border-dashed border-[#8C6D52] text-xs text-[#5C3D24]">
                  💡 <strong>Info Beban Mental:</strong> Tugas ini menambah beban pikiran sebanyak +1. Selesaikan tugas tepat waktu agar tidak memicu stres di babak malam.
                </div>
              </div>

              {/* Kolom Kanan: Peristiwa Kampus (Campus Event) */}
              <div className="bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-3 mb-4">
                    <span className="text-xs font-black tracking-widest text-[#2D6A4F] uppercase px-2.5 py-1 rounded bg-[#E8F5E9] border border-[#C8E6C9]">
                      🏛️ EVENT KAMPUS HARI INI
                    </span>
                    <span className="text-xs font-bold text-[#8C6D52]">Peristiwa Pagi</span>
                  </div>

                  <div className="bg-[#FAF6EE] border border-[#D4C3A3] rounded-xl p-4 shadow-xs">
                    <h4 className="text-base font-black text-[#3D2614]">Seminar Dadakan di Aula Utama</h4>
                    <p className="text-xs text-[#5C3D24] mt-1.5 leading-relaxed">
                      BEM Fakultas menyelenggarakan seminar literasi media dengan pembicara praktisi senior. Kehadiran memberi wawasan tambahan namun memotong sedikit waktu istirahat pagimu.
                    </p>

                    <div className="mt-4 space-y-2.5">
                      <button
                        onClick={() => alert('Pilihan Event: Hadiri Seminar')}
                        className="w-full text-left p-3 rounded-lg border-2 border-[#D4C3A3] hover:border-[#2D6A4F] bg-[#FAF6EE] hover:bg-[#E8F5E9] transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-xs font-black text-[#3D2614] group-hover:text-[#2D6A4F]">Opsi A: Hadiri Seminar (Dapat Sertifikat)</div>
                          <div className="text-[11px] text-[#5C3D24] mt-0.5">+10 Pemahaman Komunikasi Massa, -1 Energi</div>
                        </div>
                        <ChevronRight size={16} className="text-[#8C6D52] group-hover:translate-x-1 transition-transform" />
                      </button>

                      <button
                        onClick={() => alert('Pilihan Event: Fokus Nugas di Kos')}
                        className="w-full text-left p-3 rounded-lg border-2 border-[#D4C3A3] hover:border-[#8C6D52] bg-[#FAF6EE] hover:bg-[#F5EFE6] transition-all cursor-pointer flex items-center justify-between group"
                      >
                        <div>
                          <div className="text-xs font-black text-[#3D2614]">Opsi B: Lewatkan & Tetap Nugas Santai</div>
                          <div className="text-[11px] text-[#5C3D24] mt-0.5">Tanpa perubahan stat, fokus pada rencana tugas</div>
                        </div>
                        <ChevronRight size={16} className="text-[#8C6D52] group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => setActiveTab('KULIAH')}
                    className="px-5 py-2.5 rounded-xl bg-[#3D2614] hover:bg-[#5C3D24] text-[#FAF6EE] font-black text-xs cursor-pointer flex items-center gap-2"
                  >
                    <span>Lanjut ke Jadwal Kuliah</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JADWAL KULIAH */}
          {activeTab === 'KULIAH' && (
            <div className="w-full max-w-4xl mx-auto bg-[#F5EFE6] border-2 border-[#D4C3A3] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-3 mb-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#3D2614] text-[#D4AF37] flex items-center justify-center font-black">
                      <GraduationCap size={18} />
                    </span>
                    <div>
                      <h4 className="text-lg font-black text-[#3D2614]">Sesi Kuliah Tatap Muka Terjadwal</h4>
                      <p className="text-xs text-[#5C3D24]">Keputusan kehadiran langsung menentukan sisa kuota bolos semester ini</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-lg text-xs font-black bg-[#FAF6EE] border border-[#D4C3A3] text-[#5C3D24]">
                    Sisa Kuota Bolos: <strong>1 Kali</strong>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-6 my-4">
                  {/* Opsi 1: Masuk Kelas */}
                  <div
                    onClick={() => setSelectedLectureChoice('ATTEND')}
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      selectedLectureChoice === 'ATTEND'
                        ? 'bg-[#E8F5E9] border-[#2D6A4F] shadow-md ring-2 ring-[#2D6A4F]'
                        : 'bg-[#FAF6EE] border-[#D4C3A3] hover:border-[#2D6A4F]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black uppercase text-[#2D6A4F] tracking-wider">PILIHAN RESMI</span>
                        {selectedLectureChoice === 'ATTEND' && (
                          <span className="w-6 h-6 rounded-full bg-[#2D6A4F] text-white flex items-center justify-center">
                            <Check size={14} />
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-black text-[#1B4332]">Hadir Kelas Kuliah</h4>
                      <p className="text-xs text-[#2D6A4F] font-semibold mt-1">Mata Kuliah: Komunikasi Massa (3 SKS)</p>
                      <p className="text-xs text-[#5C3D24] mt-2.5 leading-relaxed">
                        Mendengarkan materi dosen secara penuh. Menambah pemahaman secara signifikan namun menghabiskan energi belajar.
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#C8E6C9] flex items-center justify-between text-xs font-black">
                      <span className="text-[#2D6A4F]">+20 Poin Pemahaman</span>
                      <span className="text-[#B91C1C]">-3 Energi, +1 Stres</span>
                    </div>
                  </div>

                  {/* Opsi 2: Bolos Kuliah */}
                  <div
                    onClick={() => setSelectedLectureChoice('SKIP')}
                    className={`p-5 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${
                      selectedLectureChoice === 'SKIP'
                        ? 'bg-[#FEE2E2] border-[#B91C1C] shadow-md ring-2 ring-[#B91C1C]'
                        : 'bg-[#FAF6EE] border-[#D4C3A3] hover:border-[#B91C1C]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-black uppercase text-[#B91C1C] tracking-wider">TITIP ABSEN / BOLOS</span>
                        {selectedLectureChoice === 'SKIP' && (
                          <span className="w-6 h-6 rounded-full bg-[#B91C1C] text-white flex items-center justify-center">
                            <Check size={14} />
                          </span>
                        )}
                      </div>
                      <h4 className="text-xl font-black text-[#7F1D1D]">Melewati Kuliah</h4>
                      <p className="text-xs text-[#B91C1C] font-semibold mt-1">Gunakan Waktu untuk Istirahat di Kos</p>
                      <p className="text-xs text-[#5C3D24] mt-2.5 leading-relaxed">
                        Melewati sesi kelas tanpa perubahan stat bawaan. Peringatan: jika kuota bolos melebihi 1x, kamu akan terancam sanksi Drop Out (END_09)!
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#FECACA] flex items-center justify-between text-xs font-black">
                      <span className="text-[#5C3D24]">0 Pemahaman (Netral)</span>
                      <span className="text-rose-700">Absensi Terpakai: 1/1</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#D4C3A3]">
                <button
                  onClick={() => setActiveTab('BULETIN')}
                  className="px-4 py-2 rounded-xl border border-[#D4C3A3] bg-[#FAF6EE] text-xs font-bold text-[#5C3D24] cursor-pointer"
                >
                  ◀ Kembali ke Buletin
                </button>
                <button
                  onClick={() => setActiveTab('CATATAN')}
                  disabled={!selectedLectureChoice}
                  className={`px-6 py-2.5 rounded-xl font-black text-xs flex items-center gap-2 cursor-pointer transition-all ${
                    selectedLectureChoice
                      ? 'bg-[#3D2614] text-[#FAF6EE] hover:bg-[#5C3D24]'
                      : 'bg-[#D4C3A3] text-[#8C6D52] cursor-not-allowed'
                  }`}
                >
                  <span>Konfirmasi & Lanjut ke Catatan Belajar</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: EVALUASI CATATAN (DRAFT & THINNING) */}
          {activeTab === 'CATATAN' && (
            <div className="w-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-[#D4C3A3] pb-3 mb-4">
                  <div>
                    <span className="text-xs font-black tracking-widest text-[#6B21A8] uppercase px-2.5 py-1 rounded bg-[#F3E8FF] border border-[#E9D5FF]">
                      💡 PENAMBAHAN TEKNIK BELAJAR (HARI GENAP)
                    </span>
                    <h4 className="text-xl font-black text-[#3D2614] mt-1">Pilih 1 Catatan Teknik untuk Ditambahkan ke Bukumu</h4>
                  </div>
                  <span className="text-xs text-[#8C6D52] font-semibold">Pilih salah satu kartu terbaik</span>
                </div>

                {/* 3 Card Draft Pickers */}
                <div className="grid grid-cols-3 gap-6 my-4">
                  {sampleDraftCards.map((card) => {
                    const isSelected = selectedDraftCardId === card.id
                    return (
                      <div
                        key={card.id}
                        onClick={() => setSelectedDraftCardId(card.id)}
                        className={`rounded-2xl p-4.5 border-2 transition-all cursor-pointer flex flex-col justify-between relative ${
                          isSelected
                            ? 'bg-[#FAF6EE] border-[#D4AF37] shadow-lg ring-2 ring-[#D4AF37] scale-[1.02]'
                            : 'bg-[#F5EFE6] border-[#D4C3A3] hover:border-[#8C6D53]'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-[#D4AF37] text-[#26150B] text-[10px] font-black uppercase tracking-wider">
                            DIPILIH
                          </div>
                        )}
                        <div>
                          <div className="w-full aspect-[3/4] max-h-48 rounded-xl overflow-hidden mb-3 border border-[#D4C3A3] bg-black/10">
                            <img src={getCardAsset(card.id as any)} alt={card.name} className="w-full h-full object-contain" />
                          </div>
                          <h5 className="text-base font-black text-[#3D2614]">{card.name}</h5>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#FAF6EE] border border-[#D4C3A3] text-[#5C3D24]">
                              Rarity: {card.rarity}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-[#D4C3A3] text-xs font-black flex items-center justify-between">
                          <span className="text-emerald-700">+{card.progress} Progres</span>
                          <span className="text-[#B91C1C]">{card.energy} Energi</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Final Confirm Bar */}
              <div className="pt-4 border-t border-[#D4C3A3] flex items-center justify-between">
                <button
                  onClick={() => setActiveTab('KULIAH')}
                  className="px-4 py-2 rounded-xl border border-[#D4C3A3] bg-[#FAF6EE] text-xs font-bold text-[#5C3D24] cursor-pointer"
                >
                  ◀ Kembali ke Jadwal Kuliah
                </button>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#5C3D24]">Seluruh agenda pagi telah lengkap ditinjau!</span>
                  <button
                    onClick={() => {
                      alert('Agenda pagi selesai! Memulai sesi belajar di meja...')
                      onClose?.()
                    }}
                    className="px-7 py-3 rounded-xl bg-[#2D6A4F] hover:bg-[#1B4332] text-white font-black text-sm cursor-pointer shadow-md flex items-center gap-2 flat-sheen"
                  >
                    <Check size={18} />
                    <span>SELESAI & BUKA MEJA BELAJAR</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  )
}
